import { useTranslation } from "react-i18next";
import { FaPaw, FaUsers, FaCertificate } from "react-icons/fa";
import { FaShieldHalved } from "react-icons/fa6";

const stats = [
  { icon: FaPaw, value: "12,345" },
  { icon: FaUsers, value: "6,789" },
  { icon: FaCertificate, value: "2,345" },
  { icon: FaShieldHalved, value: "4,567" },
];

const Stats = () => {
  const { t } = useTranslation();
  const labels = t("home.stats.items", { returnObjects: true });

  return (
    <section className="relative w-full overflow-hidden bg-black py-10 sm:py-12 lg:py-16">
      <img
        src="/images/hsheep.jpeg"
        alt={t("home.stats.imageAlt")}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative mx-auto grid max-w-screen-2xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 lg:grid-cols-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="group flex h-[150px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-transparent transition-all duration-500 hover:scale-105 hover:border-[#fdc200]/60 hover:bg-black/30 hover:shadow-[0_0_30px_rgba(253,194,0,0.5)] sm:h-[170px] lg:h-[190px]">
                <Icon className="text-4xl text-[#2fbf71] transition-colors duration-500 group-hover:text-white lg:text-5xl" />
                <p className="mt-3 text-2xl font-extrabold text-white transition-colors duration-500 group-hover:text-[#fdc200] sm:text-3xl lg:mt-4 lg:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/90 sm:text-base lg:text-lg">
                  {labels[index]}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Stats;