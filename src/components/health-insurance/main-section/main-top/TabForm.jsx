import "./tabform.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";

const validationSchema = Yup.object({
  adults: Yup.number()
    .min(1, "At least 1 adult is required")
    .required("Required"),

  kids: Yup.number().min(0).required(),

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
  return (
    <div>
      <Formik
        initialValues={{
          adults: 0,
          kids: 0,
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
              <div className="counter-group adult-container">
                <label>Adult(s) (18 years & above)</label>
                <div className="counter">
                  <button
                    type="button"
                    onClick={() =>
                      setFieldValue("adults", Math.max(0, values.adults - 1))
                    }
                  >
                    -
                  </button>

                  <span>{values.adults}</span>

                  <button
                    type="button"
                    disabled={values.adults >= 2}
                    onClick={() => setFieldValue("adults", values.adults + 1)}
                  >
                    +
                  </button>
                </div>
                <ErrorMessage name="adults" component="div" className="error" />
              </div>
              <div className="counter-group child-container">
                <label>Kid(s) (3 months - 30 years)</label>
                <div className="counter">
                  <button
                    type="button"
                    onClick={() =>
                      setFieldValue("kids", Math.max(0, values.kids - 1))
                    }
                  >
                    -
                  </button>

                  <span>{values.kids}</span>

                  <button
                    type="button"
                    onClick={() => setFieldValue("kids", values.kids + 1)}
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

            {/* <p className="offer">
            Get NRI health insurance at <strong>25% off</strong>
          </p> */}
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
