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
    <section className="w-full bg-gradient-to-b from-white via-[#fefcf6] to-[#fff8e6] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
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

        <div className="relative mt-12 sm:mt-14 lg:mt-16">
          <div className="absolute bottom-0 left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#9bb8aa] via-[#f3dc8a] to-transparent" />

          <div className="flex flex-col gap-[72px] lg:gap-24">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isLeft = item.side === "left";

              return (
                <div
                  key={item.year}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="relative pt-11 lg:pt-0"
                >
                  <div
                    className={`peer group relative w-full rounded-3xl border border-[#fdc200] bg-white px-4 pb-5 pt-12 shadow-[0_12px_30px_rgba(245,197,24,0.20)] transition-all duration-500 hover:scale-[1.03] hover:border-[#0b4d32] hover:shadow-[0_18px_40px_rgba(11,77,50,0.18)] sm:px-6 sm:pb-6 lg:w-1/2 lg:px-8 lg:pb-8 lg:pt-14 ${
                      isLeft ? "" : "lg:ml-auto"
                    }`}
                  >
                    <span className="absolute -top-6 left-5 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[#f6f0c8] to-[#d3e3da] text-xl text-[#0b4d32] shadow-md transition-transform duration-500 before:absolute before:inset-0 before:bg-gradient-to-r before:from-[#d3e3da] before:to-[#f6f0c8] before:opacity-0 before:transition-opacity before:duration-500 group-hover:scale-110 group-hover:before:opacity-100 sm:left-6">
                      <Icon className="relative" />
                    </span>

                    <h3 className="text-lg font-bold text-[#0b4d32] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#4a7a68] sm:mt-3 sm:text-base sm:leading-7 lg:text-lg">
                      {item.text}
                    </p>
                    <Link
                      to="/contact"
                      className="mt-4 inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[#0b4d32] sm:mt-5 sm:text-base"
                    >
                      Learn More
                      <FiChevronRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  <span className="absolute left-1/2 top-0 z-10 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#fdc200] bg-white transition-colors duration-500 peer-hover:border-[#0b4d32] lg:top-1/2" />

                  <div
                    className={`absolute top-0 flex w-fit -translate-y-1/2 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#fdc200] to-[#0b4d32] px-3 py-1.5 text-sm font-bold text-white before:absolute before:inset-0 before:bg-gradient-to-r before:from-[#0b4d32] before:to-[#fdc200] before:opacity-0 before:transition-opacity before:duration-500 peer-hover:before:opacity-100 sm:px-3.5 sm:py-2 sm:text-base lg:top-1/2 ${
                      isLeft
                        ? "left-0 lg:left-1/2 lg:ml-[65px]"
                        : "right-0 lg:right-1/2 lg:mr-[65px]"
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

      <div
        data-aos="zoom-in"
        className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:mt-16 lg:px-8"
      >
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