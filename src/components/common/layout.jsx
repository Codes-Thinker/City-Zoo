import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AOS from "aos";
import Navbar from "./navbar";
import Footer from "./footer";

const Layout = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);

    const timer = setTimeout(() => {
      if (hash) {
        const target = document.getElementById(
          decodeURIComponent(hash.slice(1))
        );
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo(0, 0);
        }
      }
      AOS.refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;