import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/useauth";
import { ROUTES } from "../routes";
import { GuardLoader } from "./requireauth";

const GuestOnly = () => {
  const { status, isAdmin } = useAuth();
  const location = useLocation();

  if (status === "loading") return <GuardLoader />;

  if (status === "authenticated") {
    const from = location.state?.from?.pathname;
    const target = isAdmin ? from || ROUTES.admin.root : ROUTES.home;
    return <Navigate to={target} replace />;
  }

  return <Outlet />;
};

export default GuestOnly;