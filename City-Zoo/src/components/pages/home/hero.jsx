import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaTicketAlt, FaInfoCircle } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useTickets } from "../../common/ticketcontext";
import useDir from "../../../i18n/usedir";

const Hero = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const slides = t("home.hero.slides", { returnObjects: true });
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const { openTickets } = useTickets();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, slides.length]);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    const swipe = isRtl ? -diff : diff;
    if (swipe > 50) handleNext();
    if (swipe < -50) handlePrev();
    setTouchStart(null);
  };

  return (
    <section
      data-aos="fade-in"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[calc(100svh-56px)] min-h-[480px] w-full overflow-hidden bg-black sm:h-[calc(100svh-64px)] sm:min-h-[520px] lg:h-[calc(100svh-72px)] lg:min-h-[620px]"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/tiger.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-black/45" />

      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 flex items-center justify-center px-5 pb-14 text-center transition-opacity duration-700 sm:px-8 sm:pb-20 md:px-20 md:pb-24 lg:pb-28 ${
            current === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div
            className={`flex flex-col items-center transition-transform duration-700 ${
              current === index ? "translate-y-0" : "translate-y-5"
            }`}
          >
            <h1 className="inline-block bg-gradient-to-r from-[#1fe06a] via-[#8be04a] to-[#ffe62e] bg-clip-text pb-1 text-2xl font-bold text-transparent rtl:bg-gradient-to-l rtl:leading-normal sm:text-4xl lg:pb-2 lg:text-[57px] lg:leading-tight rtl:lg:leading-normal">
              {slide.title}
            </h1>
            <p className="mt-3 max-w-[540px] text-sm leading-6 text-white/90 sm:mt-5 sm:text-base sm:leading-7 lg:mt-6 lg:max-w-[640px] lg:text-xl lg:leading-8">
              {slide.text}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-3.5 lg:mt-8 lg:gap-4">
              <button
                type="button"
                onClick={openTickets}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#006838] px-3 py-1.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:gap-2 sm:px-3.5 sm:text-base lg:px-4 lg:py-2 lg:text-lg"
              >
                <FaTicketAlt className="text-sm sm:text-base lg:text-lg" />
                {t("home.hero.buyTickets")}
              </button>
              <Link
                to="/about"
                className="flex items-center gap-1.5 rounded-lg bg-[#fdc200] px-3 py-1.5 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:gap-2 sm:px-3.5 sm:text-base lg:px-4 lg:py-2 lg:text-lg"
              >
                <FaInfoCircle className="text-sm sm:text-base lg:text-lg" />
                {t("home.hero.exploreMore")}
              </Link>
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={handlePrev}
        aria-label={t("home.hero.prev")}
        className="absolute start-1 top-[46%] hidden h-[50px] w-[50px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/25 text-2xl text-[#fdc200] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white/40 md:flex lg:start-2 lg:h-[60px] lg:w-[60px] lg:text-3xl"
      >
        <FiChevronLeft className="rtl:rotate-180" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label={t("home.hero.next")}
        className="absolute end-1 top-[46%] hidden h-[50px] w-[50px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/25 text-2xl text-[#fdc200] backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white/40 md:flex lg:end-2 lg:h-[60px] lg:w-[60px] lg:text-3xl"
      >
        <FiChevronRight className="rtl:rotate-180" />
      </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 sm:bottom-4 lg:bottom-5">
        {slides.map((slide, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={t("home.hero.goTo", { number: index + 1 })}
            className={`h-2 cursor-pointer rounded-full transition-all duration-300 sm:h-2.5 lg:h-3 ${
              current === index
                ? "w-4 bg-gradient-to-r from-[#006838] to-[#fdc200] sm:w-5 lg:w-6"
                : "w-2 bg-[#006838] ring-1 ring-[#fdc200]/50 sm:w-2.5 lg:w-3"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;