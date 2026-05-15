import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";

const ProtectedRoute = () => {
  const token = Cookies.get("jwt_token");

  // If no token is found, send them back to the login page
  if (token === undefined) {
    return <Navigate to="/login" />;
  }

  // If they have the token, let them through!
  return <Outlet />;
};

export default ProtectedRoute;
