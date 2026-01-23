import Dialog from "@mui/material/Dialog";
import DatePicker from "react-datepicker";
// import FormLabel from "@mui/material/FormLabel";
// import RadioGroup from "@mui/material/RadioGroup";
// import FormControlLabel from "@mui/material/FormControlLabel";
// import Radio from "@mui/material/Radio";
import "./registration.css";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";

function Registration({ openRegistration, onRegister, setOpenRegistration }) {
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
      .required("Mobile number is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    dob: Yup.date()
      .nullable()
      .required("DOB required")
      .test("age", "Must be 18 years or older", (value) => {
        if (!value) return false;
        const today = new Date();
        const age = today.getFullYear() - value.getFullYear();
        return age >= 18;
      }),
    gender: Yup.string().required("Gender is required"),
    terms: Yup.boolean()
      .oneOf([true], "You must accept the terms and conditions")
      .required("You must accept the terms and conditions"),
  });

  return (
    <>
      <Formik
        initialValues={{
          name: "",
          mobile: "",
          email: "",
          dob: "",
          gender: "",
          terms: false,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          onRegister(values);
          console.log(values);
          setOpenRegistration(false);
        }}
      >
        {({ values, setFieldValue }) => (
          <Dialog
            open={openRegistration}
            onClose={() => setOpenRegistration(false)}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">
              {"Create account"}
            </DialogTitle>
            <DialogContent>
              <Form>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 1,
                  }}
                >
                  <div className="form-group">
                    <Field type="text" name="name" placeholder="Name" />
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="error"
                    />
                  </div>
                  <div className="form-group">
                    <Field
                      type="tel"
                      name="mobile"
                      placeholder="Mobile number"
                    />
                    <ErrorMessage
                      name="mobile"
                      component="div"
                      className="error"
                    />
                  </div>
                  <div className="form-group">
                    <Field type="email" name="email" placeholder="Email" />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="error"
                    />
                  </div>
                  <DatePicker
                    selected={values.dob}
                    onChange={(date) => setFieldValue("dob", date)}
                    dateFormat="dd-MM-yyyy"
                    placeholderText="DD-MM-YYYY"
                    showYearDropdown
                    showMonthDropdown
                    dropdownMode="select"
                    className="custom-datepicker"
                  />
                  {/* <Box>
                    <FormLabel id="demo-row-radio-buttons-group-label">
                      Gender
                    </FormLabel>

                    <RadioGroup
                      row
                      aria-labelledby="demo-row-radio-buttons-group-label"
                      name="row-radio-buttons-group"
                      className="gender-selection"
                    >
                      <FormControlLabel
                        value="female"
                        control={<Radio />}
                        label="Female"
                      />
                      <FormControlLabel
                        value="male"
                        control={<Radio />}
                        label="Male"
                      />
                      <FormControlLabel
                        value="other"
                        control={<Radio />}
                        label="Other"
                      />
                    </RadioGroup>
                  </Box> */}
                  <label>Gender</label>
                  <div>
                    <label>
                      <Field type="radio" name="gender" value="Male" /> Male
                    </label>
                    <label>
                      <Field type="radio" name="gender" value="Female" /> Female
                    </label>
                    <label>
                      <Field type="radio" name="gender" value="Other" /> Other
                    </label>
                  </div>
                  <ErrorMessage
                    name="gender"
                    component="div"
                    className="error"
                  />
                </Box>
                <label>
                  <Field type="checkbox" name="terms" /> I agree to the Terms
                  and Conditions
                </label>
                <ErrorMessage name="terms" component="div" className="error" />
                <div>
                  <button type="submit" className="create-account-button">
                    Create Account
                  </button>
                </div>
                <p>
                  New to ICICI Lombard? <b>Login</b>
                </p>
              </Form>
            </DialogContent>
          </Dialog>
        )}
      </Formik>
    </>
  );
}
export default Registration;
