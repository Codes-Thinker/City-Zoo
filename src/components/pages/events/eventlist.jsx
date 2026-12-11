import { useState, useEffect, useMemo } from "react";
import AOS from "aos";
import { FiArrowRight, FiClock } from "react-icons/fi";
import { useTickets } from "../../common/ticketcontext";

const tabs = ["All", "Shows", "Animal Encounters", "Carnivals"];

const events = [
  {
    id: 1,
    title: "Penguin Feeding Show",
    subtitle: "Live Performance",
    text: "Watch adorable penguins being fed by our zookeepers. Fun for all ages!",
    date: "Sep 15, 2025",
    category: "Shows",
    image: "/images/ea1.avif",
  },
  {
    id: 2,
    title: "Lion Roar Experience",
    subtitle: "Close-Up Adventure",
    text: "Get close to the King of the Jungle in a safe, thrilling environment.",
    date: "Sep 20, 2025",
    category: "Animal Encounters",
    image: "/images/ea2.jpg",
  },
  {
    id: 3,
    title: "Giraffe Meet & Greet",
    subtitle: "Family Fun",
    text: "Feed and interact with our friendly giraffes. A perfect photo opportunity!",
    date: "Sep 25, 2025",
    category: "Animal Encounters",
    image: "/images/ea3.jpg",
  },
  {
    id: 4,
    title: "Aviary Bird Watching",
    subtitle: "Al Khor Park",
    text: "Explore an expansive aviary featuring peacocks, lovebirds, flamingos, parrots, and geese—a birdwatcher’s paradise!",
    date: "Oct 10, 2025",
    category: "Animal Encounters",
    image: "/images/ea4.webp",
  },
  {
    id: 5,
    title: "Panda House Visit",
    subtitle: "Special Exhibit",
    text: "Meet Suhail & Thuraya, Qatar’s first giant pandas at Al Khor—an exclusive and unforgettable experience.",
    date: "Oct 25, 2025",
    category: "Animal Encounters",
    image: "/images/ea5.webp",
  },
  {
    id: 6,
    title: "Zoo Funfair & Carnival",
    subtitle: "Stalls, Rides & Games",
    text: "A full-day festival with food stalls, rides, live music, and clowns!",
    date: "Oct 5, 2025",
    category: "Carnivals",
    image: "/images/ea6.jpg",
  },
  {
    id: 7,
    title: "Miniature Train Ride",
    subtitle: "Family Fun",
    text: "Ride through beautiful green landscapes of Al Khor Park & Zoo on a charming mini train—perfect for families.",
    date: "Oct 12, 2025",
    category: "Carnivals",
    image: "/images/ea7.jpg",
  },
  {
    id: 8,
    title: "Zoo Museum Tour",
    subtitle: "Educational Exhibit",
    text: "Tour the on-site museum at Al Khor Park to learn about local wildlife, conservation efforts, and the region’s ecosystem.",
    date: "Oct 15, 2025",
    category: "Carnivals",
    image: "/images/ea8.jpeg",
  },
  {
    id: 9,
    title: "Baladna Farm Adventure",
    subtitle: "Animal Farm Experience",
    text: "Visit Baladna Park to meet cows, emus, wallabies, peacocks, and enjoy activities like ziplining, go-karts, and archery.",
    date: "Oct 20, 2025",
    category: "Carnivals",
    image: "/images/ea9.jpg",
  },
];

const EventList = () => {
  const [active, setActive] = useState("All");
  const { openTickets } = useTickets();

  const list = useMemo(
    () =>
      active === "All"
        ? events
        : events.filter((event) => event.category === active),
    [active]
  );

  useEffect(() => {
    const timer = setTimeout(() => AOS.refreshHard(), 50);
    return () => clearTimeout(timer);
  }, [active]);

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
              {tab}
            </button>
          </div>
        ))}
      </div>

      <h2
        data-aos="fade-up"
        className="mt-10 px-4 text-center text-[28px] font-bold leading-tight sm:text-[34px] lg:mt-20 lg:text-[40px]"
      >
        <span className="text-[#0f5a2e]">Our</span>{" "}
        <span className="text-[#ff9f00]">Exciting Events</span>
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
                <span className="absolute right-3 top-3 rounded-full bg-[#0f5a2e] px-2 text-sm font-semibold uppercase leading-6 text-[#fdc200]">
                  {event.category}
                </span>
                <span className="absolute bottom-3 left-3 text-[15px] font-bold leading-6 text-[#fdc200]">
                  {event.date}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-4 pb-5 pt-5">
                <h3 className="text-2xl font-bold leading-8 text-[#0b5a29]">
                  {event.title}
                </h3>
                <p className="mt-0.5 text-base leading-6 text-[#00a63e]">
                  {event.subtitle}
                </p>
                <p className="mt-1.5 text-base leading-6 text-slate-600">
                  {event.text}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={openTickets}
                    className="group/btn flex h-11 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#006838] from-40% to-[#e6c200] px-5 text-base font-medium text-white transition-all duration-300 hover:brightness-110"
                  >
                    Get Tickets
                    <FiArrowRight className="text-base transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>

                  <span className="flex items-center gap-1.5 text-[15px] text-slate-500">
                    <FiClock className="text-sm" />
                    2 hours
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