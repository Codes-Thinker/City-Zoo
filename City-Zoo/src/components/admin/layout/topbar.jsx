import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FiMenu,
  FiSearch,
  FiBell,
  FiGlobe,
  FiChevronDown,
  FiSettings,
  FiExternalLink,
  FiLogOut,
} from "react-icons/fi";
import { useAuth } from "../../../context/useauth";
import { ROUTES } from "../../../app/routes";
import {
  countUnread,
  MESSAGES_EVENT,
} from "../../../services/messagesservice";

const languages = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
];

const useDismiss = (setOpen) => {
  const ref = useRef(null);

  useEffect(() => {
    const handleDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, [setOpen]);

  return ref;
};

const menuClass =
  "absolute end-0 top-full z-40 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl";

const menuItemClass =
  "flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-start text-sm font-medium text-slate-700 transition-colors duration-200 hover:bg-[#f0fdf4] hover:text-[#0f5a2e] rtl:leading-6";

const Topbar = ({ onMenu, onLogout }) => {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [term, setTerm] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const langRef = useDismiss(setLangOpen);
  const userRef = useDismiss(setUserOpen);

  const current = languages.find((lang) => lang.code === i18n.resolvedLanguage);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      countUnread().then((count) => {
        if (active) setUnread(count);
      });
    };
    refresh();
    window.addEventListener(MESSAGES_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      active = false;
      window.removeEventListener(MESSAGES_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = term.trim();
    if (!query) return;
    const section = ["animals", "events", "bookings", "messages", "users"].find(
      (name) => pathname === `/admin/${name}`
    );
    navigate(`/admin/${section || "bookings"}?q=${encodeURIComponent(query)}`, {
      replace: true,
    });
  };

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setLangOpen(false);
  };

  const bellLabel = t("admin.layout.unreadMessages", { count: unread });

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
      <button
        type="button"
        onClick={onMenu}
        aria-label={t("admin.layout.toggleMenu")}
        aria-controls="admin-sidebar"
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-2xl text-slate-700 transition-colors duration-300 hover:bg-slate-100"
      >
        <FiMenu />
      </button>

      <form
        role="search"
        onSubmit={handleSearch}
        className="relative hidden w-full max-w-md md:block"
      >
        <FiSearch className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
        <input
          type="search"
          placeholder={t("admin.layout.search")}
          aria-label={t("admin.layout.search")}
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="h-11 w-full rounded-full border border-slate-200 bg-slate-50 ps-11 pe-4 text-base text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-[#0f5a2e] focus:bg-white focus:ring-2 focus:ring-[#0f5a2e]/20"
        />
      </form>

      <div className="ms-auto flex items-center gap-1 sm:gap-3">
        <Link
          to={ROUTES.admin.messages}
          replace
          aria-label={bellLabel}
          title={bellLabel}
          className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-xl text-slate-700 transition-colors duration-300 hover:bg-slate-100"
        >
          <FiBell />
          {unread > 0 && (
            <span
              dir="ltr"
              className="absolute end-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white"
            >
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </Link>

        <div ref={langRef} className="relative">
          <button
            type="button"
            onClick={() => setLangOpen((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={langOpen}
            aria-label={t("admin.layout.language")}
            className="flex h-10 cursor-pointer items-center gap-2 rounded-lg px-2.5 text-sm font-medium text-slate-700 transition-colors duration-300 hover:bg-slate-100 sm:px-3"
          >
            <FiGlobe className="text-xl" />
            <span className="hidden sm:inline">{current?.label}</span>
            <FiChevronDown
              className={`text-base transition-transform duration-300 ${
                langOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {langOpen && (
            <div role="menu" className={menuClass}>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  role="menuitem"
                  onClick={() => changeLanguage(lang.code)}
                  className={`${menuItemClass} ${
                    i18n.resolvedLanguage === lang.code
                      ? "bg-[#f0fdf4] text-[#0f5a2e]"
                      : ""
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div ref={userRef} className="relative">
          <button
            type="button"
            onClick={() => setUserOpen((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={userOpen}
            aria-label={t("admin.layout.account")}
            className="flex h-12 cursor-pointer items-center gap-2.5 rounded-lg px-1.5 transition-colors duration-300 hover:bg-slate-100 sm:px-2"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#dcfce7] text-base font-bold uppercase text-[#0f5a2e]">
              {user?.name?.trim().charAt(0)}
            </span>
            <span className="hidden min-w-0 max-w-[140px] text-start sm:block">
              <span className="block truncate text-sm font-semibold leading-5 text-slate-900">
                {user?.name}
              </span>
              <span className="block truncate text-xs leading-4 text-slate-500 rtl:leading-5">
                {t("admin.layout.roleAdmin")}
              </span>
            </span>
            <FiChevronDown
              className={`hidden text-base text-slate-500 transition-transform duration-300 sm:block ${
                userOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {userOpen && (
            <div role="menu" className={menuClass}>
              <Link
                to={ROUTES.admin.settings}
                replace
                role="menuitem"
                onClick={() => setUserOpen(false)}
                className={menuItemClass}
              >
                <FiSettings className="text-lg" />
                {t("admin.nav.settings")}
              </Link>
              <Link
                to={ROUTES.home}
                role="menuitem"
                className={menuItemClass}
              >
                <FiExternalLink className="text-lg rtl:-scale-x-100" />
                {t("admin.layout.backToSite")}
              </Link>
              <span className="my-1.5 block h-px bg-slate-200" />
              <button
                type="button"
                role="menuitem"
                onClick={onLogout}
                className={`${menuItemClass} hover:!bg-red-50 hover:!text-red-700`}
              >
                <FiLogOut className="text-lg rtl:-scale-x-100" />
                {t("admin.layout.logout")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;