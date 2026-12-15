import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaPaw } from "react-icons/fa";
import { FiHome, FiMail } from "react-icons/fi";

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <main className="flex min-h-[calc(100svh-56px-320px)] w-full items-center justify-center bg-gradient-to-b from-[#f0fdf4] to-white px-4 py-14 sm:py-20">
      <div className="flex max-w-xl flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0f5a2e] text-3xl text-[#fdc200] sm:h-20 sm:w-20 sm:text-4xl">
          <FaPaw />
        </span>
        <p
          dir="ltr"
          className="mt-5 text-6xl font-extrabold leading-none text-[#0f5a2e] sm:text-7xl"
        >
          {t("notFound.code")}
        </p>
        <h1 className="mt-3 text-2xl font-bold text-slate-900 rtl:leading-snug sm:text-3xl">
          {t("notFound.title")}
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600 rtl:leading-8">
          {t("notFound.text")}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl bg-[#0f5a2e] px-6 py-3 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <FiHome />
            {t("notFound.home")}
          </Link>
          <Link
            to="/contact"
            className="flex items-center gap-2 rounded-xl border-2 border-[#0f5a2e] px-6 py-2.5 text-base font-semibold text-[#0f5a2e] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0f5a2e] hover:text-white"
          >
            <FiMail />
            {t("notFound.contact")}
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;