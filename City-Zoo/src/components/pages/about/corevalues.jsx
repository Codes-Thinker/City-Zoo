import { Fragment } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiUsers, FiShield, FiHeart } from "react-icons/fi";
import { LuLeaf, LuSparkles } from "react-icons/lu";
import { IoTicketOutline } from "react-icons/io5";
import { useTickets } from "../../common/ticketcontext";

const icons = [LuLeaf, FiUsers, FiShield];

const headingStyles = {
  plain: "",
  gradient:
    "bg-gradient-to-r from-[#1d5a2b] to-[#f0c010] bg-clip-text text-transparent rtl:bg-gradient-to-l",
};

const CoreValues = () => {
  const { t } = useTranslation();
  const { openTickets } = useTickets();
  const heading = t("about.coreValues.heading", { returnObjects: true });
  const items = t("about.coreValues.items", { returnObjects: true });

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white pb-16 pt-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl font-bold leading-tight text-slate-900 rtl:leading-normal sm:text-3xl"
          >
            {heading.map((part, index) => (
              <Fragment key={index}>
                {index > 0 && " "}
                <span className={headingStyles[part.style]}>{part.text}</span>
              </Fragment>
            ))}
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 text-sm leading-6 text-slate-600 rtl:leading-7 sm:text-[15px]"
          >
            {t("about.coreValues.text")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
          {items.map((item, index) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.10)] lg:p-8">
                  <span className="absolute inset-0 bg-[linear-gradient(75deg,#0f5a2e_5%,#fdc200_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 rtl:bg-[linear-gradient(285deg,#0f5a2e_5%,#fdc200_100%)]" />

                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0f5a2e] text-2xl text-white lg:h-16 lg:w-16 lg:text-3xl">
                    <Icon />
                  </span>

                  <h3 className="relative mt-5 text-lg font-bold text-slate-900 transition-colors duration-500 group-hover:text-white rtl:leading-8 lg:mt-6 lg:text-xl">
                    {item.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-6 text-slate-600 transition-colors duration-500 group-hover:text-white/95 rtl:leading-7 lg:mt-4 lg:text-base rtl:lg:leading-8">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div data-aos="zoom-in" className="mt-12 lg:mt-16">
          <div className="relative overflow-hidden rounded-3xl bg-[#0f5a2e]">
            <img
              src="/images/alion.jpeg"
              alt={t("about.coreValues.banner.imageAlt")}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f5a2e]/90 via-[#0f5a2e]/60 to-[#d9ac0c]/90 rtl:bg-gradient-to-l" />

            <LuSparkles className="spin-slow absolute end-3 top-4 text-xl text-white/40 sm:end-4 sm:top-5 sm:text-2xl" />
            <LuSparkles className="spin-slow absolute bottom-3 start-2.5 text-base text-white/30 sm:bottom-3.5 sm:text-lg" />

            <div className="relative flex flex-col items-center px-5 pb-8 pt-10 text-center sm:px-8 sm:pb-10 sm:pt-12">
              <FiHeart className="heart-tilt text-4xl text-white sm:text-5xl" />

              <h3 className="mt-3 text-2xl font-bold text-white rtl:leading-snug sm:mt-4 sm:text-3xl">
                {t("about.coreValues.banner.heading")}
              </h3>

              <p className="mt-3 max-w-4xl text-base leading-7 text-white/90 rtl:leading-8 sm:mt-4 sm:text-lg rtl:sm:leading-9">
                {t("about.coreValues.banner.text")}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0f5a2e] to-[#fdc200] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg rtl:bg-gradient-to-l sm:px-6 sm:py-3.5 sm:text-base"
                >
                  <FiHeart className="text-xl" />
                  {t("about.coreValues.banner.adopt")}
                </Link>
                <button
                  type="button"
                  onClick={openTickets}
                  className="flex cursor-pointer items-center gap-2.5 rounded-xl border-2 border-white px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 sm:px-6 sm:py-3 sm:text-base"
                >
                  <IoTicketOutline className="text-xl" />
                  {t("about.coreValues.banner.buyTickets")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;