import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaPaw, FaLeaf, FaUser, FaCalendarAlt } from "react-icons/fa";

const stats = [
  { icon: FaPaw, value: "200+" },
  { icon: FaLeaf, value: "50+" },
  { icon: FaUser, value: "1M+" },
];

const Hero = () => {
  const { t } = useTranslation();
  const labels = t("contact.hero.stats", { returnObjects: true });

  return (
    <section className="relative flex w-full items-center justify-center overflow-hidden bg-black px-4 py-10 sm:px-6 sm:py-14 lg:h-[679px] lg:items-start lg:pb-0 lg:pt-[104px]">
      <img
        src="/images/ch.jpeg"
        alt={t("contact.hero.imageAlt")}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f5a2e]/85 via-[#0f5a2e]/70 to-[#0f5a2e]/80 lg:from-[#0f5a2e]/55 lg:via-[#0f5a2e]/35 lg:to-[#0f5a2e]/25" />

      <span className="pointer-events-none absolute start-9 top-5 hidden rotate-[-10deg] rtl:rotate-[10deg] sm:block">
        <FaPaw className="animate-paw text-[48px] text-[#fdc200]" />
      </span>
      <span className="pointer-events-none absolute bottom-[83px] end-10 hidden rotate-[-15deg] rtl:rotate-[15deg] sm:block">
        <FaPaw className="animate-paw text-[48px] text-[#fdc200]" />
      </span>

      <div className="relative z-10 flex w-full flex-col items-center text-center">
        <h1
          data-aos="fade-up"
          className="font-['Times_New_Roman',Times,serif] text-[32px] font-bold leading-[1.15] text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] rtl:leading-snug sm:text-5xl lg:text-[70px] lg:leading-[1.1] rtl:lg:leading-[1.3]"
        >
          {t("contact.hero.title")}
        </h1>

        <span
          data-aos="zoom-in"
          data-aos-delay="100"
          className="mt-4 block h-1 w-20 rounded-full bg-[#fdc200] sm:mt-5 sm:h-1.5 sm:w-24 lg:mt-9 lg:w-[129px] lg:bg-[#14663a]"
        />

        <p
          data-aos="fade-up"
          data-aos-delay="150"
          className="mt-4 max-w-[650px] text-[15px] leading-6 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] rtl:leading-7 sm:mt-6 sm:text-xl sm:leading-8 rtl:sm:leading-9 lg:mt-8 lg:text-2xl lg:leading-[39px] rtl:lg:leading-[44px]"
        >
          {t("contact.hero.text")}
        </p>

        <p
          data-aos="fade-up"
          data-aos-delay="250"
          className="mt-2 flex items-center gap-2 text-base font-semibold leading-7 text-[#6ee7b7] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] sm:mt-1.5 sm:gap-2.5 sm:text-xl sm:leading-9 lg:text-2xl"
        >
          {t("contact.hero.tagline")}
          <FaPaw className="text-lg text-[#fdc200] sm:text-xl lg:text-2xl" />
        </p>

        <div
          data-aos="fade-up"
          data-aos-delay="350"
          className="mt-5 flex w-full max-w-[340px] items-center gap-3 sm:mt-7 sm:w-auto sm:max-w-none sm:gap-6 lg:mt-10"
        >
          <Link
            to="/services"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-transparent bg-[#0f5a2e] text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#13703a] sm:h-14 sm:w-[210px] sm:flex-none sm:justify-start sm:gap-3 sm:ps-[18px] sm:text-base"
          >
            <FaPaw className="text-sm sm:text-base" />
            {t("contact.hero.explore")}
          </Link>
          <Link
            to="/events"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-white text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#0f5a2e] sm:h-14 sm:w-[210px] sm:flex-none sm:justify-start sm:gap-3 sm:ps-[18px] sm:text-base"
          >
            <FaCalendarAlt className="text-sm sm:text-base" />
            {t("contact.hero.plan")}
          </Link>
        </div>

        <div className="mt-6 grid w-full max-w-[420px] grid-cols-3 gap-2 sm:mt-8 sm:max-w-xl sm:gap-4 lg:mt-11 lg:max-w-[874px] lg:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={450 + index * 100}
                className="min-w-0"
              >
                <div className="group relative flex h-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#1f8a4c]/70 bg-gradient-to-br from-[#0e3f40]/85 to-[#0a2b27]/85 px-1.5 py-3 backdrop-blur-md sm:rounded-2xl sm:px-3 sm:py-4 lg:h-[90px] lg:flex-row lg:px-5 lg:py-0">
                  <span className="absolute inset-0 bg-gradient-to-r from-[#c9a30c] to-[#1f8f45] opacity-0 transition-opacity duration-500 group-hover:opacity-100 rtl:bg-gradient-to-l" />
                  <div className="relative flex w-full flex-col items-center justify-center gap-0.5 lg:flex-row lg:gap-2.5">
                    <Icon className="shrink-0 text-lg text-[#fdc200] transition-transform duration-500 group-hover:scale-105 sm:text-xl lg:text-2xl" />
                    <span
                      dir="ltr"
                      className="shrink-0 origin-center text-xl font-bold leading-7 text-[#fdc200] transition-transform duration-500 group-hover:scale-110 sm:text-2xl lg:text-[28px] lg:leading-none"
                    >
                      {stat.value}
                    </span>
                    <span className="text-center text-[11px] leading-4 text-white rtl:leading-5 sm:text-sm sm:leading-5 rtl:sm:leading-6 lg:text-base lg:leading-6 rtl:lg:leading-7">
                      {labels[index]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;