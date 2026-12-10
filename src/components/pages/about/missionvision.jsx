import { FiTarget, FiEye } from "react-icons/fi";

const cards = [
  {
    icon: FiTarget,
    title: "Our Mission",
    text: "To protect endangered species, advance scientific research, and inspire communities to actively participate in conservation efforts through education and engaging experiences.",
    aos: "fade-right",
  },
  {
    icon: FiEye,
    title: "Our Vision",
    text: "A world where wildlife thrives in healthy habitats, and people live in harmony with nature, valuing biodiversity as essential to our collective future.",
    aos: "fade-left",
  },
];

const MissionVision = () => {
  return (
    <section className="w-full bg-gray-50 pb-10 pt-6 sm:pb-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-[#2a6a33] to-[#d9b81c] bg-clip-text text-transparent">
              Mission
            </span>{" "}
            &{" "}
            <span className="bg-gradient-to-r from-[#e6b818] to-[#6e8a2c] bg-clip-text text-transparent">
              Vision
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3.5 max-w-3xl text-base leading-7 text-slate-600 lg:text-lg"
          >
            Dedicated to wildlife conservation, education, and ethical animal
            care for a sustainable future.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                data-aos={card.aos}
                data-aos-delay={index * 100}
              >
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.10)] sm:p-8">
                  <span className="absolute inset-0 bg-[linear-gradient(75deg,#0f5a2e_5%,#fdc200_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0f5a2e] text-2xl text-white sm:h-14 sm:w-14 sm:text-3xl">
                      <Icon />
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 transition-colors duration-500 group-hover:text-white sm:text-2xl">
                      {card.title}
                    </h3>
                  </div>

                  <p className="relative mt-5 text-sm leading-6 text-slate-700 transition-colors duration-500 group-hover:text-white/95 sm:mt-6 sm:text-base">
                    {card.text}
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

export default MissionVision;