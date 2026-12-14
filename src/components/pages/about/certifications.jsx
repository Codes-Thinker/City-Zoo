import { Fragment } from "react";
import { useTranslation } from "react-i18next";

const images = [
  "/images/certi1.jpeg",
  "/images/certi2.jpeg",
  "/images/certi3.jpeg",
  "/images/certi4.jpeg",
  "/images/certi5.jpeg",
  "/images/certi6.jpeg",
];

const headingStyles = {
  plain: "",
  gradient:
    "bg-gradient-to-r from-[#1d5a2b] to-[#f0c010] bg-clip-text text-transparent rtl:bg-gradient-to-l",
};

const Certifications = () => {
  const { t } = useTranslation();
  const heading = t("about.certifications.heading", { returnObjects: true });
  const items = t("about.certifications.items", { returnObjects: true });

  return (
    <section className="w-full bg-gray-50 pb-14 pt-10 sm:pb-20 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="text-3xl font-bold leading-tight text-slate-900 rtl:leading-normal sm:text-4xl lg:text-5xl"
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
            className="mx-auto mt-4 max-w-[700px] text-[15px] leading-6 text-slate-600 rtl:leading-7 sm:mt-5 sm:text-base sm:leading-7 rtl:sm:leading-8 lg:text-lg"
          >
            {t("about.certifications.text")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:mt-[72px] lg:grid-cols-3 lg:gap-10">
          {items.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
            >
              <div className="group flex h-full flex-col rounded-3xl bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2.5 hover:shadow-[0_22px_45px_rgba(0,0,0,0.16)] sm:p-4">
                <div className="aspect-[3/4] w-full shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src={images[index]}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col items-center px-1 pb-3 pt-5 text-center sm:pb-4 sm:pt-6">
                  <h3 className="text-lg font-bold leading-7 text-slate-900 transition-colors duration-500 group-hover:text-[#0f5a2e] rtl:leading-8 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 rtl:leading-7 sm:text-[15px] sm:leading-[23px] rtl:sm:leading-8">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;