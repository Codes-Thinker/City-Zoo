import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { FiAlertCircle, FiMapPin } from "react-icons/fi";
import { LuUtensils } from "react-icons/lu";

const visuals = [
  { badgeClass: "bg-[#0f5a2e]", image: "/images/a1.jpeg" },
  { badgeClass: "bg-[#0f5a2e]", image: "/images/a2.jpeg" },
  { badgeClass: "bg-[#0f1f3d]", image: "/images/a3.jpeg" },
  { badgeClass: "bg-[#0f1f3d]", image: "/images/a4.jpeg" },
  { badgeClass: "bg-[#0f5a2e]", image: "/images/a5.jpeg" },
  { badgeClass: "bg-[#0f1f3d]", image: "/images/a6.jpeg" },
  { badgeClass: "bg-[#1d4ed8]", image: "/images/a7.jpeg" },
  { badgeClass: "bg-[#0f1f3d]", image: "/images/a8.jpeg" },
];

const stats = [
  { end: 120, suffix: "+" },
  { end: 15, suffix: "" },
  { end: 98, suffix: "%" },
  { end: 2000, suffix: "+" },
];

const CountUp = ({ end, suffix }) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) {
          setValue(0);
          return;
        }
        const start = performance.now();
        const duration = 2000;
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(end * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return (
    <span ref={ref} dir="ltr" className="inline-block">
      {value}
      {suffix}
    </span>
  );
};

const Animals = () => {
  const { t } = useTranslation();
  const items = t("about.animals.items", { returnObjects: true });
  const labels = t("about.animals.stats", { returnObjects: true });

  return (
    <section className="w-full bg-gradient-to-b from-white to-[#f3f6fa] pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pt-[72px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="text-3xl font-bold leading-tight text-[#0f5a2e] rtl:leading-snug sm:text-4xl"
          >
            {t("about.animals.heading")}
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-[800px] text-[15px] leading-6 text-slate-600 rtl:leading-7 sm:text-base sm:leading-7 rtl:sm:leading-8 lg:text-lg"
          >
            {t("about.animals.text")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:mt-14 xl:grid-cols-4 xl:gap-8">
          {items.map((animal, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100}
              className="relative hover:z-10"
            >
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_6px_20px_rgba(0,0,0,0.07)] transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:border-[#fdc200] hover:shadow-[0_18px_40px_rgba(253,194,0,0.28)]">
                <div className="relative h-48 shrink-0 overflow-hidden xl:h-[212px]">
                  <img
                    src={visuals[index].image}
                    alt={animal.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#0f5a2e]/45 via-[#fdc200]/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span
                    className={`absolute end-3 top-3 z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold leading-4 text-white sm:end-4 sm:top-4 sm:text-sm ${visuals[index].badgeClass}`}
                  >
                    <FiAlertCircle className="text-sm" />
                    {animal.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold leading-7 text-slate-900 transition-colors duration-500 group-hover:text-[#0f5a2e] rtl:leading-8">
                    {animal.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-6 text-slate-600 transition-colors duration-500 group-hover:text-[#0f5a2e] rtl:leading-7">
                    {animal.text}
                  </p>

                  <ul className="mt-auto flex flex-col gap-2 pt-4 text-sm leading-5 text-slate-700 rtl:leading-6">
                    <li className="flex items-center gap-2.5">
                      <FiMapPin className="shrink-0 text-base text-[#fdc200] transition-colors duration-500 group-hover:text-[#0f5a2e]" />
                      {animal.habitat}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <LuUtensils className="shrink-0 text-base text-[#0f5a2e] transition-colors duration-500 group-hover:text-[#fdc200]" />
                      {animal.diet}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-6 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat, index) => (
            <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="group relative flex h-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-white px-3 py-6 text-center shadow-[0_6px_20px_rgba(0,0,0,0.07)] sm:py-8">
                <span className="absolute inset-0 bg-gradient-to-r from-[#0f5a2e] to-[#fdc200] opacity-0 transition-opacity duration-500 group-hover:opacity-100 rtl:bg-gradient-to-l" />
                <p className="relative text-3xl font-extrabold leading-tight text-[#0f5a2e] transition-colors duration-500 group-hover:text-white sm:text-4xl xl:text-[40px]">
                  <CountUp end={stat.end} suffix={stat.suffix} />
                </p>
                <p className="relative mt-2 text-sm text-slate-600 transition-colors duration-500 group-hover:text-white sm:text-base">
                  {labels[index]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Animals;