import { Link } from "react-router-dom";
import { FiUsers, FiShield, FiHeart } from "react-icons/fi";
import { LuLeaf, LuSparkles } from "react-icons/lu";
import { IoTicketOutline } from "react-icons/io5";
import { useTickets } from "../../common/ticketcontext";

const values = [
  {
    icon: LuLeaf,
    title: "Conservation First",
    text: "We safeguard endangered species through research and habitat restoration.",
  },
  {
    icon: FiUsers,
    title: "Education & Community",
    text: "Hands-on learning, school programs, and inclusive experiences for all ages.",
  },
  {
    icon: FiShield,
    title: "Ethical Care",
    text: "World-class veterinary care and welfare standards lead everything we do.",
  },
];

const CoreValues = () => {
  const { openTickets } = useTickets();

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white pb-16 pt-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-[#1d5a2b] to-[#f0c010] bg-clip-text text-transparent">
              Core Values
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 text-sm leading-6 text-slate-600 sm:text-[15px]"
          >
            These principles guide everything we do at Wildlife Sanctuary
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.10)] lg:p-8">
                  <span className="absolute inset-0 bg-[linear-gradient(75deg,#0f5a2e_5%,#fdc200_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0f5a2e] text-2xl text-white lg:h-16 lg:w-16 lg:text-3xl">
                    <Icon />
                  </span>

                  <h3 className="relative mt-5 text-lg font-bold text-slate-900 transition-colors duration-500 group-hover:text-white lg:mt-6 lg:text-xl">
                    {item.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-6 text-slate-600 transition-colors duration-500 group-hover:text-white/95 lg:mt-4 lg:text-base">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div data-aos="zoom-in" className="mt-12 lg:mt-16">
          <div className="relative overflow-hidden rounded-3xl bg-[#0f5a2e]">
            <img
              src="/images/alion.jpeg"
              alt="Lion at City Zoo"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f5a2e]/90 via-[#0f5a2e]/60 to-[#d9ac0c]/90" />

            <LuSparkles className="spin-slow absolute right-3 top-4 text-xl text-white/40 sm:right-4 sm:top-5 sm:text-2xl" />
            <LuSparkles className="spin-slow absolute bottom-3 left-2.5 text-base text-white/30 sm:bottom-3.5 sm:text-lg" />

            <div className="relative flex flex-col items-center px-5 pb-8 pt-10 text-center sm:px-8 sm:pb-10 sm:pt-12">
              <FiHeart className="heart-tilt text-4xl text-white sm:text-5xl" />

              <h3 className="mt-3 text-2xl font-bold text-white sm:mt-4 sm:text-3xl">
                Join Our Conservation Efforts
              </h3>

              <p className="mt-3 max-w-4xl text-base leading-7 text-white/90 sm:mt-4 sm:text-lg">
                Your support helps us continue our vital work in animal care,
                conservation, and education.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0f5a2e] to-[#fdc200] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-6 sm:py-3.5 sm:text-base"
                >
                  <FiHeart className="text-xl" />
                  Adopt an Animal
                </Link>
                <button
                  type="button"
                  onClick={openTickets}
                  className="flex cursor-pointer items-center gap-2.5 rounded-xl border-2 border-white px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 sm:px-6 sm:py-3 sm:text-base"
                >
                  <IoTicketOutline className="text-xl" />
                  Buy Tickets
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;