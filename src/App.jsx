import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/header/Header";
import HealthInsurance from "./components/health-insurance/HealthInsurance";
import Home from "./pages/Home";
import Elevate from "./pages/Elevate/Elevate"
import ActivateBoosterCombo from "./pages/activate-booster-combo/ActivateBoosterCombo";
import ActivateBooster from "./pages/activate-Booster/ActivateBooster";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/health-insurance" element={<HealthInsurance />}>
            <Route path="elevate" element={<Elevate />} />
            <Route path="activate-booster" element={<ActivateBooster />} />
            <Route path="activate-booster-combo" element={<ActivateBoosterCombo />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
