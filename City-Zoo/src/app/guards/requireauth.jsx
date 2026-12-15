import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/useauth";
import { ROUTES } from "../routes";

export const GuardLoader = () => (
  <div className="flex min-h-screen items-center justify-center">
    <span className="h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-[#0b6a35]" />
  </div>
);

const RequireAuth = () => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") return <GuardLoader />;

  if (status === "anonymous") {
    return <Navigate to={ROUTES.login} replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default RequireAuth;