import { useState, useEffect, useMemo, Fragment } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import { FiArrowRight, FiArrowLeft, FiClock } from "react-icons/fi";
import { useTickets } from "../../common/ticketcontext";
import useDir from "../../../i18n/usedir";

const tabs = ["all", "shows", "encounters", "carnivals"];

const events = [
  { id: 1, category: "shows", image: "/images/ea1.avif" },
  { id: 2, category: "encounters", image: "/images/ea2.jpg" },
  { id: 3, category: "encounters", image: "/images/ea3.jpg" },
  { id: 4, category: "encounters", image: "/images/ea4.webp" },
  { id: 5, category: "encounters", image: "/images/ea5.webp" },
  { id: 6, category: "carnivals", image: "/images/ea6.jpg" },
  { id: 7, category: "carnivals", image: "/images/ea7.jpg" },
  { id: 8, category: "carnivals", image: "/images/ea8.jpeg" },
  { id: 9, category: "carnivals", image: "/images/ea9.jpg" },
];

const headingStyles = {
  plain: "text-[#0f5a2e]",
  highlight: "text-[#ff9f00]",
};

const EventList = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const { openTickets } = useTickets();
  const heading = t("events.list.heading", { returnObjects: true });
  const texts = t("events.list.items", { returnObjects: true });
  const [active, setActive] = useState("all");

  const all = useMemo(
    () => events.map((event, index) => ({ ...event, ...texts[index] })),
    [texts]
  );

  const list = useMemo(
    () =>
      active === "all"
        ? all
        : all.filter((event) => event.category === active),
    [all, active]
  );

  useEffect(() => {
    const timer = setTimeout(() => AOS.refreshHard(), 50);
    return () => clearTimeout(timer);
  }, [active]);

  const Arrow = isRtl ? FiArrowLeft : FiArrowRight;
  const arrowMove = isRtl
    ? "group-hover/btn:-translate-x-1"
    : "group-hover/btn:translate-x-1";

  return (
    <section className="w-full bg-[#f0fdf4] pb-12 pt-10 lg:pb-16 lg:pt-12">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-3 px-4 sm:gap-3.5 sm:px-6">
        {tabs.map((tab, index) => (
          <div key={tab} data-aos="fade-up" data-aos-delay={index * 100}>
            <button
              type="button"
              onClick={() => setActive(tab)}
              aria-pressed={active === tab}
              className={`h-[42px] cursor-pointer rounded-full border-[1.5px] border-[#0f5a2e] px-4 text-base font-semibold transition-all duration-300 ${
                active === tab
                  ? "bg-[#0f5a2e] text-white shadow-[0_6px_14px_rgba(15,90,46,0.3)]"
                  : "text-[#0f5a2e] hover:bg-[#d6f8e2]"
              }`}
            >
              {t(`events.list.tabs.${tab}`)}
            </button>
          </div>
        ))}
      </div>

      <h2
        data-aos="fade-up"
        className="mt-10 px-4 text-center text-[28px] font-bold leading-tight rtl:leading-snug sm:text-[34px] lg:mt-20 lg:text-[40px]"
      >
        {heading.map((part, index) => (
          <Fragment key={index}>
            {index > 0 && " "}
            <span className={headingStyles[part.style]}>{part.text}</span>
          </Fragment>
        ))}
      </h2>

      <div className="mx-auto mt-8 grid max-w-screen-2xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:gap-8 sm:px-6 lg:mt-12 lg:grid-cols-3 lg:gap-12 lg:px-12">
        {list.map((event, index) => (
          <div
            key={event.id}
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 100}
          >
            <div className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-green-100 bg-white shadow-[0_8px_24px_rgba(15,90,46,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_44px_rgba(15,90,46,0.2)]">
              <div className="relative h-56 shrink-0 overflow-hidden sm:h-60">
                <img
                  src={event.image}
                  alt={event.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent via-45% to-transparent" />
                <span className="absolute end-3 top-3 rounded-full bg-[#0f5a2e] px-2 text-sm font-semibold uppercase leading-6 text-[#fdc200]">
                  {t(`events.list.tabs.${event.category}`)}
                </span>
                <span className="absolute bottom-3 start-3 text-[15px] font-bold leading-6 text-[#fdc200]">
                  {event.date}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-4 pb-5 pt-5">
                <h3 className="text-2xl font-bold leading-8 text-[#0b5a29] rtl:leading-9">
                  {event.title}
                </h3>
                <p className="mt-0.5 text-base leading-6 text-[#00a63e] rtl:leading-7">
                  {event.subtitle}
                </p>
                <p className="mt-1.5 text-base leading-6 text-slate-600 rtl:leading-7">
                  {event.text}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={openTickets}
                    className="group/btn flex h-11 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#006838] from-40% to-[#e6c200] px-5 text-base font-medium text-white transition-all duration-300 hover:brightness-110 rtl:bg-gradient-to-l"
                  >
                    {t("events.list.getTickets")}
                    <Arrow
                      className={`text-base transition-transform duration-300 ${arrowMove}`}
                    />
                  </button>

                  <span className="flex items-center gap-1.5 text-[15px] text-slate-500">
                    <FiClock className="text-sm" />
                    {t("events.list.duration")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventList;