import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AOS from "aos";
import Navbar from "./navbar";

const Layout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => AOS.refresh(), 100);
  }, [pathname]);

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <Outlet />
      
    </div>
  );
};

export default Layout;