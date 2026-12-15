import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ROUTES } from "../../../app/routes";

const AdminNotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="rounded-2xl bg-white p-10 text-center shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
      <p className="text-base text-slate-500 rtl:leading-7">
        {t("admin.notFound.text")}
      </p>
      <Link
        to={ROUTES.admin.root}
        replace
        className="mt-5 inline-flex h-10 items-center rounded-lg bg-[#0f5a2e] px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
      >
        {t("admin.notFound.back")}
      </Link>
    </div>
  );
};

export default AdminNotFound;
