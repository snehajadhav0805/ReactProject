import { Outlet } from "react-router-dom";
import Header from "../header/Header";
import MainTop from "./main-section/main-top/MainTop";
import Footer from "../footer/footer";

function HealthInsurance() {
  return (
    <>
      <MainTop />

      <Outlet />
      <Footer />
    </>
  );
}
export default HealthInsurance;
