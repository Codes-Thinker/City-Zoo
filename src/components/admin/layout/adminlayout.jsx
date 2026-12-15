import { Suspense, useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Sidebar from "./sidebar";
import Topbar from "./topbar";
import ToastProvider from "../ui/toast";
import { useAuth } from "../../../context/useauth";
import { ROUTES } from "../../../app/routes";

const known = [
  "animals",
  "events",
  "bookings",
  "messages",
  "users",
  "settings",
];

const PageLoader = () => (
  <div className="flex justify-center py-20">
    <span className="h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-[#0b6a35]" />
  </div>
);

const AdminLayout = () => {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);

  const segment = pathname.split("/")[2];
  const titleKey = known.includes(segment)
    ? segment
    : segment
    ? "notFound"
    : "overview";

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage;
    document.documentElement.dir = i18n.dir();
  }, [i18n, i18n.resolvedLanguage]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", handleKey);
    };
  }, [drawerOpen]);

  const handleMenu = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setDesktopOpen((prev) => !prev);
    } else {
      setDrawerOpen((prev) => !prev);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.login, { replace: true });
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#f5f7fa]">
        <Sidebar
          open={drawerOpen}
          desktopOpen={desktopOpen}
          onClose={() => setDrawerOpen(false)}
          onLogout={handleLogout}
        />

        <div
          className={`flex min-h-screen min-w-0 flex-col transition-[margin] duration-300 ${
            desktopOpen ? "lg:ms-64" : "lg:ms-0"
          }`}
        >
          <Topbar onMenu={handleMenu} onLogout={handleLogout} />
          <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
            <h1 className="mb-6 text-2xl font-bold text-slate-900 rtl:leading-9 sm:text-3xl">
              {t(`admin.nav.${titleKey}`)}
            </h1>
            <Suspense fallback={<PageLoader />}>
              <div key={pathname} className="page-enter">
                <Outlet />
              </div>
            </Suspense>
          </main>
        </div>
      </div>
    </ToastProvider>
  );
};

export default AdminLayout; 