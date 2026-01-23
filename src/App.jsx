import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/header/Header";
import HealthInsurance from "./components/health-insurance/HealthInsurance";
import Home from "./pages/Home";
import Elevate from "./pages/Elevate/Elevate";
import ActivateBoosterCombo from "./pages/activate-booster-combo/ActivateBoosterCombo";
import ActivateBooster from "./pages/activate-Booster/ActivateBooster";
import { store } from "./redux/store/tabStore";
import { Provider } from "react-redux";
import HealthInsurancePage from "./pages/health-insurance/HealthInsurance";
import PrivateRoute from "./routes/PrivateRoute";
import Dashboard from "./pages/dashboard";

function App() {
  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/" element={<PrivateRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
            </Route>

            <Route path="/health-insurance" element={<HealthInsurance />}>
              <Route path="" element={<HealthInsurancePage />} />
              <Route path="elevate" element={<Elevate />} />
              <Route path="activate-booster" element={<ActivateBooster />} />
              <Route
                path="activate-booster-combo"
                element={<ActivateBoosterCombo />}
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
