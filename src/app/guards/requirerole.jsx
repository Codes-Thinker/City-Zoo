import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/useauth";
import { ROUTES } from "../routes";

const RequireRole = ({ role }) => {
  const { user } = useAuth();

  if (user?.role !== role) {
    return <Navigate to={ROUTES.home} replace />;
  }

  return <Outlet />;
};

export default RequireRole;