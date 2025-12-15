import { Outlet } from "react-router-dom";
import Header from "../header/Header";
import MainTop from "./main-section/main-top/MainTop";
import Content from "./main-section/content/Content"

function HealthInsurance() {
    return (<>
    <MainTop/>
    <Content/>
 
    <Outlet/>
    </>


    )
}
export default HealthInsurance;