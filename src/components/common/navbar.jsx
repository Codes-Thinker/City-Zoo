import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
// import { switchLanguage } from "../../i18n/switchlanguage";
import { FaPaw } from "react-icons/fa";
import {
  FiChevronDown,
  FiMenu,
  FiX,
  FiUser,
  FiGrid,
  FiLogOut,
} from "react-icons/fi";
import { RiLoginCircleLine } from "react-icons/ri";
import { useAuth } from "../../context/useauth";
import { ROUTES } from "../../app/routes";

const links = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "events", path: "/events" },
  { key: "contact", path: "/contact" },
];

const languages = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
];

const pillClass =
  "w-fit rounded-lg px-3 py-1.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#fdc200] hover:text-[#004d28] sm:px-3.5 sm:text-base lg:px-4 lg:py-2 lg:text-lg";

const desktopLinkClass = ({ isActive }) =>
  `${pillClass} ${isActive ? "bg-white/15" : ""}`;

const mobileLinkClass = ({ isActive }) =>
  `block w-full rounded-lg py-3.5 text-center text-base font-medium text-white transition-colors duration-300 hover:bg-[#fdc200] hover:text-[#004d28] ${
    isActive ? "bg-white/15" : ""
  }`;

const whiteButtonClass =
  "flex cursor-pointer items-center gap-2 rounded-md bg-white px-3.5 py-1.5 text-base font-medium text-[#006838] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:px-4 lg:py-2 lg:text-lg";

const goldButtonClass =
  "flex items-center gap-2 rounded-md bg-[#fdc200] px-3.5 py-1.5 text-base font-medium text-[#004d28] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:px-4 lg:py-2 lg:text-lg";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { user, status, isAdmin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const loggedIn = status === "authenticated";
  const anonymous = status === "anonymous";

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
  };

  const handleLogout = async () => {
    closeMenu();
    await logout();
    navigate(ROUTES.home);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#006838] shadow-md">
      <nav className="mx-auto flex h-16 max-w-[1920px] items-center justify-between px-4 sm:px-6 lg:h-[72px]">
        <Link viewTransition to="/" onClick={closeMenu} className="group flex items-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-[#00a550] to-[#00793a] text-white shadow transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:scale-110 rtl:group-hover:translate-x-1.5">
            <FaPaw className="text-2xl" />
          </span>
          <span className="ms-2.5 text-2xl font-bold text-[#fdc200] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:scale-105 rtl:group-hover:-translate-x-1.5 lg:ms-3 lg:text-[26px]">
            {t("brand")}
          </span>
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          {links.map((link) => (
            <NavLink viewTransition
              key={link.key}
              to={link.path}
              end={link.path === "/"}
              className={desktopLinkClass}
            >
              {t(`nav.${link.key}`)}
            </NavLink>
          ))}

          <div className="group relative">
            <button
              type="button"
              className={`flex cursor-pointer items-center gap-1.5 group-hover:bg-[#fdc200] group-hover:text-[#004d28] ${pillClass}`}
            >
              {t("nav.languages")}
              <FiChevronDown className="text-lg transition-transform duration-300 group-hover:rotate-180" />
            </button>
            <div className="invisible absolute start-0 top-full w-44 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="overflow-hidden rounded-lg bg-white shadow-xl">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => changeLanguage(lang.code)}
                    className={`block w-full cursor-pointer px-4 py-2.5 text-start text-base font-medium transition-colors duration-200 hover:bg-[#006838] hover:text-white ${
                      i18n.resolvedLanguage === lang.code
                        ? "bg-green-50 text-[#006838]"
                        : "text-gray-700"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {anonymous && (
            <Link viewTransition
              to="/login"
              className={`hidden sm:flex ${whiteButtonClass}`}
            >
              <RiLoginCircleLine className="text-base rtl:-scale-x-100 lg:text-xl" />
              {t("nav.login")}
            </Link>
          )}

          {loggedIn && (
            <div className="hidden items-center gap-3 sm:flex">
              <span className="hidden max-w-[160px] items-center gap-2 truncate text-base font-medium text-white xl:flex">
                <FiUser className="shrink-0 text-lg" />
                <span className="truncate">{user?.name}</span>
              </span>
              {isAdmin && (
                <Link viewTransition to={ROUTES.admin.root} className={goldButtonClass}>
                  <FiGrid className="text-base lg:text-xl" />
                  {t("nav.dashboard")}
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className={whiteButtonClass}
              >
                <FiLogOut className="text-base rtl:-scale-x-100 lg:text-xl" />
                {t("nav.logout")}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center text-2xl text-white sm:text-[26px] lg:hidden"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`grid bg-[#007d3e] transition-[grid-template-rows,visibility] duration-300 lg:hidden ${
          menuOpen
            ? "visible grid-rows-[1fr] border-t border-white/10"
            : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mx-auto max-h-[calc(100svh-4rem)] max-w-md overflow-y-auto px-4 pb-6 pt-2 sm:px-6">
            {links.map((link) => (
              <NavLink viewTransition
                key={link.key}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                {t(`nav.${link.key}`)}
              </NavLink>
            ))}

            <div className="flex flex-col items-center gap-2.5 py-3.5">
              <p className="text-base font-medium text-white">
                {t("nav.languages")}
              </p>
              <div className="flex items-center gap-3">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => changeLanguage(lang.code)}
                    aria-pressed={i18n.resolvedLanguage === lang.code}
                    className={`cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-colors duration-300 hover:bg-[#fdc200] hover:text-[#004d28] ${
                      i18n.resolvedLanguage === lang.code
                        ? "bg-[#fdc200] text-[#004d28]"
                        : "bg-white text-[#006838]"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {anonymous && (
              <div className="mt-2 border-t border-white/15 pt-5 sm:hidden">
                <Link viewTransition
                  to="/login"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-white py-3.5 text-base font-medium text-[#006838] transition-colors duration-300 hover:bg-[#fdc200] hover:text-[#004d28]"
                >
                  <RiLoginCircleLine className="text-lg rtl:-scale-x-100" />
                  {t("nav.login")}
                </Link>
              </div>
            )}

            {loggedIn && (
              <div className="mt-2 flex flex-col gap-3 border-t border-white/15 pt-5 sm:hidden">
                <p className="flex items-center justify-center gap-2 text-base font-medium text-white">
                  <FiUser className="shrink-0 text-lg" />
                  <span className="truncate">{user?.name}</span>
                </p>
                {isAdmin && (
                  <Link viewTransition
                    to={ROUTES.admin.root}
                    onClick={closeMenu}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-[#fdc200] py-3.5 text-base font-medium text-[#004d28] transition-colors duration-300 hover:brightness-110"
                  >
                    <FiGrid className="text-lg" />
                    {t("nav.dashboard")}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-white py-3.5 text-base font-medium text-[#006838] transition-colors duration-300 hover:bg-[#fdc200] hover:text-[#004d28]"
                >
                  <FiLogOut className="text-lg rtl:-scale-x-100" />
                  {t("nav.logout")}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;