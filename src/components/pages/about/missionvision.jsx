import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { FiTarget, FiEye } from "react-icons/fi";
import useDir from "../../../i18n/usedir";

const icons = [FiTarget, FiEye];

const headingStyles = {
  plain: "",
  mission:
    "bg-gradient-to-r from-[#2a6a33] to-[#d9b81c] bg-clip-text text-transparent rtl:bg-gradient-to-l",
  vision:
    "bg-gradient-to-r from-[#e6b818] to-[#6e8a2c] bg-clip-text text-transparent rtl:bg-gradient-to-l",
};

const MissionVision = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const heading = t("about.missionVision.heading", { returnObjects: true });
  const cards = t("about.missionVision.cards", { returnObjects: true });
  const fromStart = isRtl ? "fade-left" : "fade-right";
  const fromEnd = isRtl ? "fade-right" : "fade-left";

  return (
    <section className="w-full bg-gray-50 pb-10 pt-6 sm:pb-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl font-bold leading-tight text-slate-900 rtl:leading-normal sm:text-3xl lg:text-4xl"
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
            className="mx-auto mt-3.5 max-w-3xl text-base leading-7 text-slate-600 rtl:leading-8 lg:text-lg lg:leading-7 rtl:lg:leading-8"
          >
            {t("about.missionVision.text")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          {cards.map((card, index) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                data-aos={index === 0 ? fromStart : fromEnd}
                data-aos-delay={index * 100}
              >
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.10)] sm:p-8">
                  <span className="absolute inset-0 bg-[linear-gradient(75deg,#0f5a2e_5%,#fdc200_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 rtl:bg-[linear-gradient(285deg,#0f5a2e_5%,#fdc200_100%)]" />

                  <div className="relative flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0f5a2e] text-2xl text-white sm:h-14 sm:w-14 sm:text-3xl">
                      <Icon />
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 transition-colors duration-500 group-hover:text-white sm:text-2xl">
                      {card.title}
                    </h3>
                  </div>

                  <p className="relative mt-5 text-sm leading-6 text-slate-700 transition-colors duration-500 group-hover:text-white/95 rtl:leading-7 sm:mt-6 sm:text-base rtl:sm:leading-8">
                    {card.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;