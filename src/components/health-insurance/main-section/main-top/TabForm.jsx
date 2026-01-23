import "./tabform.css";
import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import Popper from "@mui/material/Popper";
import Paper from "@mui/material/Paper";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import { useRef, useState } from "react";

const validationSchema = Yup.object({
  adults: Yup.array()
    .of(
      Yup.date()
        .nullable()
        .required("Date of birth is required")
        .test("age", "Adult must be at least 18 years old", (value) => {
          if (!value) return false;
          const today = new Date();
          const age =
            today.getFullYear() -
            value.getFullYear() -
            (today <
            new Date(today.getFullYear(), value.getMonth(), value.getDate())
              ? 1
              : 0);
          return age >= 18;
        })
    )
    .min(1, "At least 1 adult is required"),

  kids: Yup.array().of(
    Yup.date()
      .nullable()
      .required("Date of birth is required")
      .test(
        "kid-age-range",
        "Kid age must be between 3 months and 30 years",
        (value) => {
          if (!value) return false;

          const today = new Date();
          const ageInMonths =
            (today.getFullYear() - value.getFullYear()) * 12 +
            (today.getMonth() - value.getMonth());

          return ageInMonths >= 3 && ageInMonths <= 360;
        }
      )
  ),

  mobile: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Enter valid mobile number")
    .required("Mobile number is required"),

  email: Yup.string().email("Invalid email").required("Email is required"),

  pincode: Yup.string()
    .matches(/^\d{6}$/, "Enter valid pincode")
    .required("Pincode is required"),

  terms: Yup.boolean().oneOf([true], "You must accept terms"),
});

export default function TabForm({ onFormSubmit }) {
  const parentRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [childOpen, setChildOpen] = useState(false);
  const childRef = useRef(null);

  // const handleClick = () => {
  //   setOpen(true);
  // };

  const handleClose = (count) => {
    if (count === 0) {
      setOpen(false);
    }
  };

  return (
    <div>
      <Formik
        initialValues={{
          adults: [],
          kids: [],
          mobile: "",
          email: "",
          pincode: "",
          name: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log("Form Data:", values);
          onFormSubmit(values);
        }}
      >
        {({ values, setFieldValue }) => (
          <Form className="form-container">
            <div className="item-container">
              <div ref={parentRef} className="counter-group adult-container">
                <label>Adult(s) (18 years & above)</label>
                <div className="counter">
                  <button
                    type="button"
                    onClick={() => {
                      if (values.adults.length >= 1) {
                        setFieldValue("adults", values.adults.slice(0, -1));
                        setFieldValue("kids", []);
                      }
                    }}
                  >
                    -
                  </button>

                  <span>{values.adults.length}</span>

                  <button
                    type="button"
                    disabled={values.adults.length >= 2}
                    onClick={() => {
                      setFieldValue("adults", [...values.adults, null]);
                      setOpen(true);
                      setFieldValue("kids", []);
                    }}
                  >
                    +
                  </button>
                </div>
                <ErrorMessage name="adults" component="div" className="error" />
              </div>

              <div ref={childRef} className="counter-group child-container">
                <label>Kid(s) (3 months - 30 years)</label>
                <div className="counter">
                  <button
                    type="button"
                    onClick={() => {
                      if (values.kids.length >= 1) {
                        setFieldValue("kids", values.kids.slice(0, -1));
                      }
                    }}
                  >
                    -
                  </button>

                  <span>{values.kids.length}</span>

                  <button
                    type="button"
                    disabled={
                      values.kids.length >= 3 ||
                      (values.adults.length == 0 && values.kids.length == 1)
                    }
                    onClick={() => {
                      setFieldValue("kids", [...values.kids, null]);
                      setChildOpen(true);
                    }}
                  >
                    +
                  </button>
                </div>
                <ErrorMessage name="kids" component="div" className="error" />
              </div>
            </div>
            <div className="item-container">
              <div className="form-group">
                <Field name="mobile" placeholder="Mobile number" />
                <ErrorMessage name="mobile" component="div" className="error" />
              </div>

              <div className="form-group">
                <Field name="email" placeholder="Email" />
                <ErrorMessage name="email" component="div" className="error" />
              </div>

              <div className="form-group">
                <Field name="pincode" placeholder="Pincode" />
                <ErrorMessage
                  name="pincode"
                  component="div"
                  className="error"
                />
              </div>

              <div className="form-group">
                <Field name="name" placeholder="Name (Optional)" />
              </div>
              <div className="form-group">
                <button type="submit" className="submit-btn">
                  Get quote
                </button>
              </div>
            </div>

            <ErrorMessage name="terms" component="div" className="error" />

            <Popper
              open={open && values.adults.length > 0}
              anchorEl={parentRef.current}
              placement="bottom-start"
              modifiers={[
                {
                  name: "offset",
                  options: {
                    offset: [0, 8], // spacing below parent
                  },
                },
              ]}
              style={{ zIndex: 1300 }}
            >
              <ClickAwayListener
                onClickAway={() => handleClose(values.adults.length)}
              >
                <Paper
                  sx={{
                    width: parentRef.current?.offsetWidth,
                    p: 2,
                  }}
                >
                  <FieldArray name="adults">
                    {({ remove }) => (
                      <>
                        {values.adults.map((dob, index) => (
                          <div key={index} className="d-flex mb-3 gap-5">
                            <DatePicker
                              selected={values.adults[index]}
                              onChange={(date) =>
                                setFieldValue(`adults.${index}`, date)
                              }
                              dateFormat="dd-MM-yyyy"
                              placeholderText="DD-MM-YYYY"
                              showYearDropdown
                              showMonthDropdown
                              dropdownMode="select"
                              className="custom-datepicker"
                            />

                            {/* {touched.dob && errors.dob && (
                              <div style={{ color: "red" }}>{errors.dob}</div>
                            )} */}

                            {/* <ErrorMessage
                              name={`adults.${index}`}
                              component="div"
                              className="error"
                            /> */}

                            <button
                              type="button"
                              onClick={() =>{ remove(index)
                                setFieldValue("kids", []);
                              }

                              }
                              style={{ marginLeft: 5 }}
                            >
                              ❌
                            </button>
                          </div>
                        ))}
                        <div className="d-flex justify-content-end pe-2">
                          <button
                          onClick={() => setOpen(false)}
                          >
                            Add
                          </button>
                        </div>
                      </>
                    )}
                  </FieldArray>
                </Paper>
              </ClickAwayListener>
            </Popper>
            <Popper
              open={childOpen && values.kids.length > 0}
              anchorEl={childRef.current}
              placement="bottom-start"
              modifiers={[
                {
                  name: "offset",
                  options: {
                    offset: [0, 8], // spacing below parent
                  },
                },
              ]}
              style={{ zIndex: 1300 }}
            >
              <ClickAwayListener
                onClickAway={() => {
                  values.kids.length === 0 && setChildOpen(false);
                }}
              >
                <Paper
                  sx={{
                    width: childRef.current?.offsetWidth,
                    p: 2,
                  }}
                >
                  <FieldArray name="kids">
                    {({ remove }) => (
                      <>
                        {values.kids.map((dob, index) => (
                          <div key={index} className="d-flex mb-3 gap-5">
                            <DatePicker
                              selected={values.kids[index]}
                              onChange={(date) =>
                                setFieldValue(`kids.${index}`, date)
                              }
                              dateFormat="dd-MM-yyyy"
                              placeholderText="DD-MM-YYYY"
                              showYearDropdown
                              showMonthDropdown
                              dropdownMode="select"
                              className="custom-datepicker"
                            />

                            {/* <ErrorMessage
                              name={`adults.${index}`}
                              component="div"
                              className="error"
                            /> */}

                            <button
                              type="button"
                              onClick={() => remove(index)}
                              style={{ marginLeft: 5 }}
                            >
                              ❌
                            </button>
                          </div>
                        ))}
                        <div className="d-flex justify-content-end pe-2">
                          <button
                            onClick={() => setChildOpen(false)}
                          >
                            Add
                          </button>
                        </div>
                      </>
                    )}
                  </FieldArray>
                </Paper>
              </ClickAwayListener>
            </Popper>
          </Form>
        )}
      </Formik>
    </div>
  );
}
