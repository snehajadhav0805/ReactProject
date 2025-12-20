import "./tabform.css";
import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import Popper from "@mui/material/Popper";
import Paper from "@mui/material/Paper";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import { useRef, useState } from "react";
import { DatePicker } from "@mui/x-date-pickers";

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

  kids: Yup.array().min(0),

  mobile: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Enter valid mobile number")
    .required("Mobile number is required"),

  email: Yup.string().email("Invalid email").required("Email is required"),

  pincode: Yup.string()
    .matches(/^\d{6}$/, "Enter valid pincode")
    .required("Pincode is required"),

  terms: Yup.boolean().oneOf([true], "You must accept terms"),
});

export default function TabForm() {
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
                      (values.adults.length== 0 && values.kids.length == 1)
                    }
                    onClick={() => {
                      setFieldValue("kids", [...values.kids, null]);
                      setChildOpen(true);
                    }}
                  >
                    +
                  </button>
                </div>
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
                onClickAway={() => handleClose(values.adults.lenth)}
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
                          <div key={index} style={{ marginBottom: 12 }}>
                            <DatePicker
                              label={`Adult ${index + 1} DOB`}
                              value={values.adults[index]}
                              onChange={(newValue) =>
                                setFieldValue(`adults.${index}`, newValue)
                              }
                              disableFuture
                              slotProps={{
                                textField: {
                                  size: "small",
                                  fullWidth: true,
                                },
                              }}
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
                        <div>
                          <button
                            onClick={() => handleClose(values.adults.length)}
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
              open={childOpen}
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
                          <div key={index} style={{ marginBottom: 12 }}>
                            <DatePicker
                              label={`kids ${index + 1} DOB`}
                              value={values.kids[index]}
                              onChange={(newValue) =>
                                setFieldValue(`kids.${index}`, newValue)
                              }
                              disableFuture
                              slotProps={{
                                textField: {
                                  size: "small",
                                  fullWidth: true,
                                },
                              }}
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
                        <div>
                          <button
                            onClick={() => handleClose(values.kids.length)}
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
      <div className="links-container">
        <label className="link">
          <div className="link-btn">Port existing policy</div>
          <InfoOutlineIcon />
        </label>

        <label className="link">
          <div className="link-btn">
            Get NRI health insurance at <strong>25% off</strong>
          </div>
          <InfoOutlineIcon />
        </label>
      </div>
    </div>
  );
}
