import { Link } from "react-router-dom";
import { FiUsers, FiStar, FiHeart } from "react-icons/fi";
import { IoTicketOutline } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
import { useTickets } from "../../common/ticketcontext";

const stats = [
  { icon: FiUsers, value: "200+", label: "Animal Species" },
  { icon: FiStar, value: "37", label: "Years of Care" },
  { icon: FiHeart, value: "98%", label: "Visitor Satisfaction" },
];

const Hero = () => {
  const { openTickets } = useTickets();

  return (
    <section className="relative flex min-h-[calc(100svh-56px)] w-full items-center justify-center overflow-hidden bg-black px-4 py-14 sm:min-h-[calc(100svh-64px)] sm:px-6 lg:min-h-[calc(100svh-72px)] lg:pb-24">
      <img
        src="/images/ahero.jpeg"
        alt="Children enjoying a visit to the zoo"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b4f27]/60 via-black/30 to-black/10" />

      <div className="relative flex flex-col items-center text-center">
        <h1
          data-aos="fade-up"
          className="text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          Welcome to{" "}
          <span className="relative text-[#fdc200]">
            Wildlife
            <FaHeart className="absolute -right-3 -top-3 text-base sm:-right-4 sm:-top-4 sm:text-xl lg:-right-[22px] lg:-top-5 lg:text-[27px]" />
          </span>{" "}
          <span className="text-[#d9f9e4]">Zoo</span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-5 max-w-[690px] text-base leading-7 text-white/90 sm:mt-6 sm:text-lg lg:mt-8 lg:text-xl lg:leading-8"
        >
          Discover the wonder of wildlife, conservation, and family adventure in
          the heart of the city.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                data-aos="fade-up"
                data-aos-delay={200 + index * 100}
              >
                <div className="flex items-center gap-2 rounded-xl bg-white/90 px-3 py-1.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg sm:gap-2.5 sm:px-4 sm:py-2">
                  <Icon className="text-lg text-[#0b5a29] sm:text-xl" />
                  <span className="flex items-baseline gap-1.5">
                    <span className="text-sm font-bold text-slate-900 sm:text-base">
                      {stat.value}
                    </span>
                    <span className="text-xs text-slate-600 sm:text-sm">
                      {stat.label}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="500"
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4"
        >
          <button
            type="button"
            onClick={openTickets}
            className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#0f5a2e] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-7 sm:py-4 sm:text-base"
          >
            <IoTicketOutline className="text-xl" />
            Buy Tickets
          </button>
          <Link
            to="/contact"
            className="flex items-center gap-2.5 rounded-xl bg-[#fdc200] px-5 py-3 text-sm font-semibold text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-7 sm:py-4 sm:text-base"
          >
            <FiHeart className="text-xl" />
            Adopt an Animal
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;