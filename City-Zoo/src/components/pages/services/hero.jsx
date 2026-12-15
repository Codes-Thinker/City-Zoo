import { Fragment } from "react";
import { useTranslation } from "react-i18next";

const titleStyles = {
  plain: "",
  highlight: "text-[#00b140]",
};

const Hero = () => {
  const { t } = useTranslation();
  const title = t("services.hero.title", { returnObjects: true });

  return (
    <section className="relative flex h-[320px] w-full items-center justify-center overflow-hidden sm:h-[420px] lg:h-[527px]">
      <img
        src="/images/sostrich.jpeg"
        alt={t("services.hero.imageAlt")}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 mx-auto max-w-[1190px] px-4 pt-16 text-center sm:px-6 lg:pb-14 lg:pt-0">
        <h1
          data-aos="fade-up"
          className="text-3xl font-bold leading-tight text-white rtl:leading-snug sm:text-5xl lg:text-[68px]"
        >
          {title.map((part, index) => (
            <Fragment key={index}>
              {index > 0 && " "}
              <span className={titleStyles[part.style]}>{part.text}</span>
            </Fragment>
          ))}
        </h1>
        <p
          data-aos="fade-up"
          data-aos-delay="150"
          className="mt-3 text-base text-white rtl:leading-7 sm:mt-4 sm:text-xl rtl:sm:leading-8 lg:mt-6 lg:text-[28px] lg:leading-9 rtl:lg:leading-[44px]"
        >
          {t("services.hero.text")}
        </p>
      </div>
    </section>
  );
};

export default Hero;