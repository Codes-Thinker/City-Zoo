import { Link } from "react-router-dom";
import {
  FiHeart,
  FiTarget,
  FiZap,
  FiCalendar,
  FiChevronRight,
} from "react-icons/fi";

const timeline = [
  {
    year: "1987",
    icon: FiHeart,
    title: "My Zoo Opens",
    text: "Founded with 40 species and a bold vision for urban conservation.",
    side: "left",
  },
  {
    year: "2016",
    icon: FiTarget,
    title: "Wildlife Rescue Program",
    text: "Expanded rehabilitation facilities for injured native animals.",
    side: "right",
  },
  {
    year: "2024",
    icon: FiZap,
    title: "Net-Zero Initiative",
    text: "Committed to renewable energy and zero-waste operations by 2030.",
    side: "left",
  },
];

const Story = () => {
  return (
    <section className="w-full bg-gradient-to-b from-white via-[#fefcf6] to-[#fff8e6] pb-20 pt-16 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="text-3xl font-bold leading-tight text-[#0b4d32] sm:text-4xl"
          >
            Our Story
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-3 text-base text-[#4a7a68] sm:text-lg"
          >
            A journey of care, curiosity, and conservation spanning decades.
          </p>
        </div>

        <div className="relative mt-16 sm:mt-20">
          <div className="absolute bottom-0 left-5 top-0 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#9bb8aa] via-[#f3dc8a] to-transparent lg:left-1/2" />

          <div className="flex flex-col gap-12 lg:gap-24">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isLeft = item.side === "left";

              return (
                <div
                  key={item.year}
                  data-aos={isLeft ? "fade-right" : "fade-left"}
                  data-aos-delay={index * 100}
                  className="relative flex flex-col pl-12 lg:pl-0"
                >
                  <div
                    className={`peer group relative order-2 w-full rounded-3xl border border-[#fdc200] bg-white px-5 pb-6 pt-12 shadow-[0_12px_30px_rgba(245,197,24,0.20)] transition-all duration-500 hover:scale-[1.03] hover:border-[#0b4d32] hover:shadow-[0_18px_40px_rgba(11,77,50,0.18)] sm:px-6 lg:order-none lg:w-1/2 lg:px-8 lg:pb-8 lg:pt-14 ${
                      isLeft ? "" : "lg:ml-auto"
                    }`}
                  >
                    <span className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[#f6f0c8] to-[#d3e3da] text-xl text-[#0b4d32] shadow-md transition-transform duration-500 before:absolute before:inset-0 before:bg-gradient-to-r before:from-[#d3e3da] before:to-[#f6f0c8] before:opacity-0 before:transition-opacity before:duration-500 group-hover:scale-110 group-hover:before:opacity-100">
                      <Icon className="relative" />
                    </span>

                    <h3 className="text-xl font-bold text-[#0b4d32]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-[#4a7a68] sm:text-lg">
                      {item.text}
                    </p>
                    <Link
                      to="/contact"
                      className="mt-5 inline-flex items-center gap-1.5 text-base font-medium text-[#0b4d32]"
                    >
                      Learn More
                      <FiChevronRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  <span className="absolute left-5 top-5 z-10 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#fdc200] bg-white transition-colors duration-500 peer-hover:border-[#0b4d32] lg:left-1/2 lg:top-1/2" />

                  <div
                    className={`relative order-1 mb-5 flex w-fit items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#fdc200] to-[#0b4d32] px-3.5 py-2 text-base font-bold text-white before:absolute before:inset-0 before:bg-gradient-to-r before:from-[#0b4d32] before:to-[#fdc200] before:opacity-0 before:transition-opacity before:duration-500 peer-hover:before:opacity-100 lg:absolute lg:top-1/2 lg:mb-0 lg:-translate-y-1/2 ${
                      isLeft
                        ? "lg:left-1/2 lg:ml-[65px]"
                        : "lg:right-1/2 lg:mr-[65px]"
                    }`}
                  >
                    <FiCalendar className="relative" />
                    <span className="relative">{item.year}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div data-aos="zoom-in" className="mx-auto mt-24 max-w-7xl px-6 lg:mt-32">
        <div className="relative overflow-hidden rounded-3xl shadow-[0_24px_50px_rgba(0,0,0,0.20)]">
          <img
            src="/images/afox.jpeg"
            alt="Wildlife close-up"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b4d32]/90 via-[#0f5a2e]/70 to-[#0f5a2e]/40" />

          <div className="relative flex flex-col items-center px-5 py-10 text-center sm:px-8 lg:py-12">
            <h3 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              Our Future Vision
            </h3>
            <p className="mt-3.5 max-w-[820px] text-base leading-7 text-white/90 sm:text-lg">
              We’re expanding conservation efforts, pioneering new education
              programs, and designing sustainable habitats to protect wildlife
              for generations.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2.5 rounded-xl bg-[#fdc200] px-6 py-3.5 text-base font-semibold text-[#0b4d32] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:mt-8 sm:px-8 sm:py-4"
            >
              Support Our Mission
              <FiHeart className="text-xl" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
