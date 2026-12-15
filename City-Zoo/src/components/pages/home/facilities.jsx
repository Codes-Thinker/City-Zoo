import { useTranslation } from "react-i18next";
import {
  FaParking,
  FaShoppingBag,
  FaCamera,
  FaWifi,
  FaMapMarkedAlt,
  FaFutbol,
  FaUtensils,
  FaBuilding,
} from "react-icons/fa";
import useDir from "../../../i18n/usedir";

const services = [
  {
    icon: FaParking,
    side: "left",
    position:
      "lg:col-start-1 lg:row-start-1 lg:ms-[50px] lg:-me-[50px] xl:ms-[90px] xl:-me-[90px]",
  },
  {
    icon: FaShoppingBag,
    side: "right",
    position:
      "lg:col-start-3 lg:row-start-1 lg:me-[50px] lg:-ms-[50px] xl:me-[90px] xl:-ms-[90px]",
  },
  {
    icon: FaCamera,
    side: "left",
    position: "lg:col-start-1 lg:row-start-2",
  },
  {
    icon: FaWifi,
    side: "right",
    position: "lg:col-start-3 lg:row-start-2",
  },
  {
    icon: FaMapMarkedAlt,
    side: "left",
    position: "lg:col-start-1 lg:row-start-3",
  },
  {
    icon: FaFutbol,
    side: "right",
    position: "lg:col-start-3 lg:row-start-3",
  },
  {
    icon: FaUtensils,
    side: "left",
    position:
      "lg:col-start-1 lg:row-start-4 lg:ms-[50px] lg:-me-[50px] xl:ms-[90px] xl:-me-[90px]",
  },
  {
    icon: FaBuilding,
    side: "right",
    position:
      "lg:col-start-3 lg:row-start-4 lg:me-[50px] lg:-ms-[50px] xl:me-[90px] xl:-ms-[90px]",
  },
];

const Facilities = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const items = t("home.facilities.items", { returnObjects: true });
  const fromStart = isRtl ? "fade-left" : "fade-right";
  const fromEnd = isRtl ? "fade-right" : "fade-left";

  return (
    <section className="w-full bg-gray-50 py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="w-fit rounded-full bg-[#d9f9e4] px-3.5 py-2 text-sm font-semibold uppercase tracking-wider text-[#0a6a30] rtl:tracking-normal lg:px-4 lg:py-2.5 lg:text-base"
        >
          {t("home.facilities.pill")}
        </div>

        <h2
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-3 text-2xl font-bold leading-tight text-[#0b4f27] rtl:leading-snug sm:text-3xl lg:text-[33px]"
        >
          {t("home.facilities.heading")}
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-3 max-w-[640px] text-sm leading-5 text-gray-600 rtl:leading-6 lg:mt-4 lg:text-[17px] lg:leading-6 rtl:lg:leading-7"
        >
          {t("home.facilities.text")}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:mt-[50px] lg:grid-cols-[1fr_324px_1fr] lg:gap-x-8 lg:gap-y-5">
          <div
            data-aos="zoom-in"
            data-aos-delay="200"
            className="order-2 flex items-center justify-center py-2 sm:col-span-2 sm:py-3 lg:order-none lg:col-span-1 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:py-0"
          >
            <div className="h-44 w-44 overflow-hidden rounded-full border-[6px] border-white bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_rgba(34,197,94,0.45)] sm:h-60 sm:w-60 lg:h-[324px] lg:w-[324px] lg:border-8">
              <img
                src="/images/hostrichlarge.jpeg"
                alt={t("home.facilities.imageAlt")}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {services.map((service, index) => {
            const Icon = service.icon;
            const isLeft = service.side === "left";
            const mobileOrder = index < 4 ? "order-1" : "order-3";

            return (
              <div
                key={index}
                data-aos={isLeft ? fromStart : fromEnd}
                data-aos-delay={Math.floor(index / 2) * 100}
                className={`${mobileOrder} lg:order-none ${service.position}`}
              >
                <div
                  className={`group relative h-full overflow-hidden bg-white p-3.5 shadow-[0_4px_14px_rgba(0,0,0,0.10)] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-[18px] lg:p-5 ${
                    isLeft
                      ? "rounded-e-[50px] lg:rounded-e-[60px]"
                      : "rounded-s-[50px] lg:rounded-s-[60px]"
                  }`}
                >
                  <span
                    className={`absolute inset-0 from-[#0e5a2d] from-35% to-[#e8bd10] opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                      isLeft
                        ? "bg-gradient-to-r rtl:bg-gradient-to-l"
                        : "bg-gradient-to-l rtl:bg-gradient-to-r"
                    }`}
                  />

                  <div className="relative flex items-center gap-3.5 lg:gap-4">
                    <span className="flex h-[37px] w-[37px] shrink-0 items-center justify-center rounded-full bg-[#d6f8e2] text-base text-[#0a7d3a] transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-[#0e5a2d] group-hover:to-[#f0c010] group-hover:text-white lg:h-11 lg:w-11 lg:text-lg">
                      <Icon />
                    </span>
                    <h3 className="text-base font-semibold text-[#0b5a29] transition-colors duration-500 group-hover:text-[#fdc200] lg:text-[19px]">
                      {items[index].title}
                    </h3>
                  </div>

                  <p
                    className={`relative mt-1 text-sm leading-5 text-gray-600 transition-colors duration-500 group-hover:text-white lg:mt-2 lg:text-[17px] lg:leading-6 ${
                      isLeft ? "" : "ps-[34px] lg:ps-10"
                    }`}
                  >
                    {items[index].text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Facilities;