import { useState, useEffect, Fragment } from "react";
import { useTranslation } from "react-i18next";
import { useTickets } from "../../common/ticketcontext";

const targetDate = new Date("2025-12-20T10:00:00").getTime();

const titleStyles = {
  plain: "",
  highlight: "text-[#fdc200]",
};

const getTimeLeft = () => {
  const diff = Math.max(targetDate - Date.now(), 0);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const Countdown = () => {
  const { t } = useTranslation();
  const { openTickets } = useTickets();
  const title = t("events.countdown.title", { returnObjects: true });
  const units = t("events.countdown.units", { returnObjects: true });
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const values = [
    timeLeft.days,
    timeLeft.hours,
    timeLeft.minutes,
    timeLeft.seconds,
  ];

  return (
    <section className="w-full bg-white pt-4">
      <div className="relative flex min-h-[440px] items-center justify-center overflow-hidden px-4 py-12 sm:px-6 lg:h-[504px] lg:py-0">
        <img
          src="/images/event.jpeg"
          alt={t("events.countdown.imageAlt")}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div data-aos="fade-up">
            <span className="block animate-bounce rounded-full bg-[#fdc200] px-3 py-1 text-xs font-semibold uppercase leading-5 text-[#0b5a29] sm:text-sm">
              {t("events.countdown.badge")}
            </span>
          </div>

          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-3 text-[28px] font-bold leading-tight text-white rtl:leading-snug sm:text-4xl lg:text-[46px]"
          >
            {title.map((part, index) => (
              <Fragment key={index}>
                {index > 0 && " "}
                <span className={titleStyles[part.style]}>{part.text}</span>
              </Fragment>
            ))}
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-3 max-w-[720px] text-[15px] leading-6 text-[#d1fae5] rtl:leading-7 sm:text-base lg:text-[17px] lg:leading-7 rtl:lg:leading-8"
          >
            {t("events.countdown.text")}
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-5 flex items-center justify-center gap-2 sm:gap-4"
          >
            {values.map((value, index) => (
              <div
                key={index}
                className="flex min-w-[62px] flex-col items-center rounded-lg border border-white/30 bg-white/15 px-3 py-1 backdrop-blur-sm sm:min-w-[70px]"
              >
                <span className="text-2xl font-bold leading-9 tabular-nums text-white sm:text-3xl">
                  {value}
                </span>
                <span className="text-[11px] uppercase leading-5 text-white sm:text-sm">
                  {units[index]}
                </span>
              </div>
            ))}
          </div>

          <div data-aos="fade-up" data-aos-delay="400" className="mt-6">
            <button
              type="button"
              onClick={openTickets}
              className="cursor-pointer rounded-full bg-gradient-to-r from-[#fdc200] to-[#ff9f00] px-6 py-3 text-base font-bold leading-6 text-[#0b5a29] shadow-[0_8px_20px_rgba(253,194,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 rtl:bg-gradient-to-l sm:px-8 sm:py-3.5 sm:text-lg"
            >
              {t("events.countdown.button")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Countdown;