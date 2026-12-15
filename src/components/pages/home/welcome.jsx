import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaLeaf } from "react-icons/fa";
import useDir from "../../../i18n/usedir";

const Welcome = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const points = t("home.welcome.points", { returnObjects: true });
  const fromStart = isRtl ? "fade-left" : "fade-right";
  const fromEnd = isRtl ? "fade-right" : "fade-left";

  return (
    <section className="w-full bg-white py-8 sm:py-9 lg:py-10">
      <div className="mx-auto max-w-[1666px] px-4 sm:px-8 lg:px-14">
        <div
          data-aos={fromStart}
          className="w-fit rounded-full bg-white px-3.5 py-2 shadow-[0_2px_12px_rgba(0,0,0,0.08)] lg:px-4 lg:py-2.5"
        >
          <h2 className="bg-gradient-to-r from-[#1d5a2b] via-[#a39c28] to-[#f0c010] bg-clip-text text-2xl font-bold uppercase leading-none text-transparent rtl:bg-gradient-to-l rtl:leading-snug sm:text-3xl lg:text-4xl">
            {t("home.welcome.pill")}
          </h2>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:mt-5 lg:mt-6 lg:flex-row lg:gap-0">
          <div
            data-aos={fromStart}
            className="relative h-56 overflow-hidden rounded-2xl shadow-[0_18px_30px_-8px_rgba(0,0,0,0.25)] sm:h-72 md:h-80 lg:my-[22px] lg:h-auto lg:w-[46.4%] lg:rounded-e-none"
          >
            <img
              src="/images/hostrich.jpeg"
              alt={t("brand")}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div
            data-aos={fromEnd}
            className="relative z-10 rounded-2xl bg-gradient-to-r from-[#0f5a2e] to-[#fdc200] p-[3.5px] rtl:bg-gradient-to-l lg:w-[53.6%] lg:p-1"
          >
            <div className="h-full rounded-[13px] bg-[#0f5a2e] p-5 sm:p-7 lg:rounded-[15px] lg:p-9">
              <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl lg:text-[33px]">
                {t("home.welcome.heading")}
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/90 sm:mt-4 sm:text-[15px] lg:mt-5 lg:text-lg lg:leading-[30px]">
                {t("home.welcome.text")}
              </p>

              <ul className="mt-4 flex flex-col text-sm leading-[20.5px] text-white sm:mt-5 lg:mt-6 lg:text-[17px] lg:leading-6">
                {points.map((point, index) => (
                  <li
                    key={index}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="flex items-center gap-2.5 lg:gap-3"
                  >
                    <FaLeaf className="text-sm text-[#fdc200] lg:text-base" />
                    {point}
                  </li>
                ))}
              </ul>

              <Link
                to="/about"
                className="mt-5 inline-block rounded-full bg-gradient-to-b from-[#1f6a2a] to-[#f5c10e] px-7 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:mt-[22px] sm:text-base lg:mt-[26px] lg:px-8 lg:py-2.5 lg:text-lg"
              >
                {t("home.welcome.readMore")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;