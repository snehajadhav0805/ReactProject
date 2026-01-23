import { Navigate, Outlet, useNavigate } from "react-router-dom";

function PrivateRoute() {
  const navigate = useNavigate();

  const isRegistered = () => {
    const isValidate = Boolean(sessionStorage.getItem("token"));
    if (isValidate) {
      return true;
    } else {
      navigate("/");
    }
  };
  return isRegistered() ? <Outlet /> : <Navigate to="/" replace />;
}
export default PrivateRoute;
