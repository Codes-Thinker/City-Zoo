import { useState, useEffect, useRef } from "react";
import { FiAlertCircle, FiMapPin } from "react-icons/fi";
import { LuUtensils } from "react-icons/lu";

const animals = [
  {
    title: "Dear",
    text: "Dear are desert-adapted animals known for their ability to survive long periods without water and carry heavy loads across harsh terrains.",
    badge: "Least Concern",
    badgeClass: "bg-[#0f5a2e]",
    habitat: "Deserts and arid regions",
    diet: "Herbivore",
    image: "/images/a1.jpeg",
  },
  {
    title: "Ostrich",
    text: "Ostrich are graceful animals recognized for their speed and agility, often found grazing peacefully in forests and open fields.",
    badge: "Least Concern",
    badgeClass: "bg-[#0f5a2e]",
    habitat: "Forests and grasslands",
    diet: "Herbivore",
    image: "/images/a2.jpeg",
  },
  {
    title: "Dear",
    text: "Dear are strong and intelligent animals widely used for transportation, farming, and sports, known for their loyalty and endurance.",
    badge: "Domesticated",
    badgeClass: "bg-[#0f1f3d]",
    habitat: "Grasslands and farms",
    diet: "Herbivore",
    image: "/images/a3.jpeg",
  },
  {
    title: "Peacock",
    text: "Peacocks are essential livestock animals providing milk and meat, playing a major role in agriculture and rural  economies.",
    badge: "Domesticated",
    badgeClass: "bg-[#0f1f3d]",
    habitat: "Farms and rural areas",
    diet: "Herbivore",
    image: "/images/a4.jpeg",
  },
  {
    title: "Dear",
    text: "Dear are highly adaptable animals known for their climbing ability and are commonly raised for milk, meat, and fiber.",
    badge: "Least Concern",
    badgeClass: "bg-[#0f5a2e]",
    habitat: "Mountains and farms",
    diet: "Herbivore",
    image: "/images/a5.jpeg",
  },
  {
    title: "Dear",
    text: "Dear are gentle animals raised for wool, meat, and milk, known for their flocking behavior and calm nature.",
    badge: "Domesticated",
    badgeClass: "bg-[#0f1f3d]",
    habitat: "Grasslands and farms",
    diet: "Herbivore",
    image: "/images/a6.jpeg",
  },
  {
    title: "Dear",
    text: "Dear are powerful animals often found near water sources, widely used in farming and valued for their strength and milk production.",
    badge: "Near Threatened",
    badgeClass: "bg-[#1d4ed8]",
    habitat: "Wetlands and farms",
    diet: "Herbivore",
    image: "/images/a7.jpeg",
  },
  {
    title: "Ox",
    text: "Ox are trained cattle used for plowing and transport, known for their strength, endurance, and importance in traditional farming.",
    badge: "Domesticated",
    badgeClass: "bg-[#0f1f3d]",
    habitat: "Farms and agricultural lands",
    diet: "Herbivore",
    image: "/images/a8.jpeg",
  },
];

const stats = [
  { end: 120, suffix: "+", label: "Animal Species" },
  { end: 15, suffix: "", label: "Conservation Programs" },
  { end: 98, suffix: "%", label: "Visitor Satisfaction" },
  { end: 2000, suffix: "+", label: "Animals Rescued" },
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
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};

const Animals = () => {
  return (
    <section className="w-full bg-gradient-to-b from-white to-[#f3f6fa] pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pt-[72px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="text-3xl font-bold leading-tight text-[#0f5a2e] sm:text-4xl"
          >
            Meet Our Animals
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-[800px] text-[15px] leading-6 text-slate-600 sm:text-base sm:leading-7 lg:text-lg"
          >
            From majestic animals to friendly farm species—get to know our
            residents and learn how we're protecting their future.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:mt-14 xl:grid-cols-4 xl:gap-8">
          {animals.map((animal, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100}
              className="relative hover:z-10"
            >
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_6px_20px_rgba(0,0,0,0.07)] transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:border-[#fdc200] hover:shadow-[0_18px_40px_rgba(253,194,0,0.28)]">
                <div className="relative h-48 shrink-0 overflow-hidden xl:h-[212px]">
                  <img
                    src={animal.image}
                    alt={animal.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#0f5a2e]/45 via-[#fdc200]/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span
                    className={`absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold leading-4 text-white sm:right-4 sm:top-4 sm:text-sm ${animal.badgeClass}`}
                  >
                    <FiAlertCircle className="text-sm" />
                    {animal.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold leading-7 text-slate-900 transition-colors duration-500 group-hover:text-[#0f5a2e]">
                    {animal.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-6 text-slate-600 transition-colors duration-500 group-hover:text-[#0f5a2e]">
                    {animal.text}
                  </p>

                  <ul className="mt-auto flex flex-col gap-2 pt-4 text-sm leading-5 text-slate-700">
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
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="group relative flex h-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-white px-3 py-6 text-center shadow-[0_6px_20px_rgba(0,0,0,0.07)] sm:py-8">
                <span className="absolute inset-0 bg-gradient-to-r from-[#0f5a2e] to-[#fdc200] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <p className="relative text-3xl font-extrabold leading-tight text-[#0f5a2e] transition-colors duration-500 group-hover:text-white sm:text-4xl xl:text-[40px]">
                  <CountUp end={stat.end} suffix={stat.suffix} />
                </p>
                <p className="relative mt-2 text-sm text-slate-600 transition-colors duration-500 group-hover:text-white sm:text-base">
                  {stat.label}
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
