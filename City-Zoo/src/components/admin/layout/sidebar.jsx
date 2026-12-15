import { NavLink, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaPaw } from "react-icons/fa";
import {
  FiGrid,
  FiCalendar,
  FiMail,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiX,
} from "react-icons/fi";
import { IoTicketOutline } from "react-icons/io5";
import { ROUTES } from "../../../app/routes";

const items = [
  { key: "overview", to: ROUTES.admin.root, icon: FiGrid, end: true },
  { key: "animals", to: ROUTES.admin.animals, icon: FaPaw },
  { key: "bookings", to: ROUTES.admin.bookings, icon: IoTicketOutline },
  { key: "events", to: ROUTES.admin.events, icon: FiCalendar },
  { key: "messages", to: ROUTES.admin.messages, icon: FiMail },
  { key: "users", to: ROUTES.admin.users, icon: FiUsers },
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-3.5 rounded-xl px-4 py-3 text-base font-medium transition-all duration-300 ${
    isActive
      ? "bg-[#0f5a2e] text-white shadow-[0_8px_18px_rgba(15,90,46,0.3)]"
      : "text-slate-600 hover:bg-[#f0fdf4] hover:text-[#0f5a2e]"
  }`;

const Sidebar = ({ open, desktopOpen, onClose, onLogout }) => {
  const { t } = useTranslation();

  const mobileState = open
    ? "visible translate-x-0"
    : "invisible -translate-x-full rtl:translate-x-full";
  const desktopState = desktopOpen
    ? "lg:visible lg:translate-x-0 rtl:lg:translate-x-0"
    : "lg:invisible lg:-translate-x-full rtl:lg:translate-x-full";

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      <aside
        id="admin-sidebar"
        className={`fixed inset-y-0 start-0 z-50 flex w-64 flex-col border-e border-slate-200 bg-white transition-[transform,visibility] duration-300 ${mobileState} ${desktopState}`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <Link
            to={ROUTES.admin.root}
            replace
            onClick={onClose}
            className="flex min-w-0 items-center gap-2.5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#00a550] to-[#00793a] text-xl text-white">
              <FaPaw />
            </span>
            <span className="truncate text-xl font-bold text-[#0f5a2e]">
              {t("brand")}
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("admin.layout.closeMenu")}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-xl text-slate-600 hover:bg-slate-100 lg:hidden"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="flex flex-col gap-1.5">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.key}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    replace
                    onClick={onClose}
                    className={linkClass}
                  >
                    <Icon className="shrink-0 text-xl" />
                    <span className="truncate rtl:leading-7">
                      {t(`admin.nav.${item.key}`)}
                    </span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-slate-200 px-4 py-4">
          <ul className="flex flex-col gap-1.5">
            <li>
              <NavLink
                to={ROUTES.admin.settings}
                replace
                onClick={onClose}
                className={linkClass}
              >
                <FiSettings className="shrink-0 text-xl" />
                <span className="truncate rtl:leading-7">
                  {t("admin.nav.settings")}
                </span>
              </NavLink>
            </li>
            <li>
              <button
                type="button"
                onClick={onLogout}
                className="flex w-full cursor-pointer items-center gap-3.5 rounded-xl px-4 py-3 text-start text-base font-medium text-slate-600 transition-all duration-300 hover:bg-red-50 hover:text-red-700"
              >
                <FiLogOut className="shrink-0 text-xl rtl:-scale-x-100" />
                <span className="truncate rtl:leading-7">
                  {t("admin.layout.logout")}
                </span>
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;