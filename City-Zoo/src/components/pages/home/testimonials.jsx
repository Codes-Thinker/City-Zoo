import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FaStar } from "react-icons/fa";

const photos = [
  { image: "/images/testimonial1.png", fit: "object-contain" },
  { image: "/images/testimonial2.jpg", fit: "object-cover" },
  { image: "/images/testimonial3.webp", fit: "object-cover" },
];

const Testimonials = () => {
  const { t } = useTranslation();
  const items = t("home.testimonials.items", { returnObjects: true });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, items.length]);

  return (
    <section className="w-full bg-[linear-gradient(160deg,#0f5a2e_55%,#f5c10e_100%)] pb-10 pt-12 rtl:bg-[linear-gradient(200deg,#0f5a2e_55%,#f5c10e_100%)] sm:pb-12 sm:pt-14 lg:pt-16">
      <div className="mx-auto max-w-[1008px] px-4 sm:px-6 lg:px-0">
        <div
          data-aos="fade-up"
          className="w-fit rounded-full bg-[#d9f9e4] px-3.5 py-2 text-sm font-semibold uppercase tracking-wider text-[#0a6a30] rtl:tracking-normal lg:px-4 lg:py-2.5 lg:text-[17px]"
        >
          {t("home.testimonials.pill")}
        </div>

        <h2
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white rtl:leading-snug rtl:tracking-normal sm:text-3xl lg:mt-4 lg:text-4xl"
        >
          {t("home.testimonials.heading")}
        </h2>

        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-8 sm:mt-10 lg:mt-12"
        >
          <div className="grid rounded-2xl bg-white shadow-[0_18px_40px_rgba(0,0,0,0.2)]">
            {items.map((item, index) => (
              <div
                key={index}
                className={`col-start-1 row-start-1 flex flex-col items-center gap-4 p-5 text-center transition-opacity duration-700 sm:flex-row sm:gap-6 sm:p-6 sm:text-start lg:p-8 ${
                  current === index
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                }`}
              >
                <div className="group h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-[#0f5a2e] bg-[#eaf6ee] sm:h-32 sm:w-32 lg:h-40 lg:w-40">
                  <img
                    src={photos[index].image}
                    alt={item.name}
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-110 ${photos[index].fit}`}
                  />
                </div>

                <div>
                  <div className="flex justify-center gap-1 text-lg text-[#fdc200] sm:justify-start sm:text-xl">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <FaStar key={star} />
                    ))}
                  </div>

                  <p className="mt-3 max-w-[620px] text-sm italic leading-6 text-slate-600 rtl:not-italic rtl:leading-7 sm:text-base sm:leading-relaxed rtl:sm:leading-8">
                    {t("home.testimonials.quote", { text: item.text })}
                  </p>

                  <h3 className="mt-4 text-lg font-semibold leading-7 text-[#0b5a29] lg:mt-5">
                    {item.name}
                  </h3>
                  <p className="text-sm leading-5 text-[#0a7d3a] rtl:leading-6">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          data-aos="fade-up"
          className="mt-5 flex items-center justify-center gap-4 lg:mt-6"
        >
          {items.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={t("home.testimonials.goTo", { number: index + 1 })}
              className={`h-3 cursor-pointer rounded-full bg-gradient-to-b from-[#0f5a2e] to-[#fdc200] transition-all duration-200 ${
                current === index ? "w-6" : "w-3 opacity-60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;