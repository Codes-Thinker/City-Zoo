import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    title: "Penguin Feeding Show",
    accent: "Live Performance",
    text: "WatcH adorable penguins being fed up by our zookeepers.Fun for all ages!",
    date: "Sep 15, 2025",
    image: "/images/e1.avif",
  },
  {
    title: "Lion Roar Experience",
    accent: "Close-Up Adventure",
    text: "Get close to the King of the Jungle in a safe, thrilling environment.",
    date: "Sep 20, 2025",
    image: "/images/elion.jpg",
  },
  {
    title: "Giraffe Meet &amp; Greet",
    accent: "Family Fun",
    text: "Feed and interact with our friendly giraffes.A perfect photo opportunity!",
    date: "Sep 25, 2025",
    image: "/images/e3.jpg",
  },
  {
    title: "Zoo Funfair & Carnival",
    accent: "Stalls, Rides & Games",
    text: "A full day festival with food stalls, rides, live music, and clowns!",
    date: "Oct 5, 2025",
    image: "/images/e4.jpg",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <section className="relative h-[460px] w-full overflow-hidden bg-black sm:h-[500px] lg:h-[530px]">
      {slides.map((slide, index) => (
        <img
          key={slide.image}
          src={slide.image}
          alt={`${slide.title} ${slide.accent}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[800ms] ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 grid h-full place-items-center px-4 pb-10 text-center sm:px-6 lg:pb-9">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            aria-hidden={index !== current}
            className={`col-start-1 row-start-1 flex w-full max-w-[1100px] flex-col items-center transition-all duration-700 ease-out ${
              index === current
                ? "visible translate-y-0 opacity-100"
                : "invisible translate-y-4 opacity-0"
            }`}
          >
            <h1 className="text-[28px] font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {slide.title} <span className="text-[#00b140]">{slide.accent}</span>
            </h1>

            <p className="mt-2 max-w-[760px] text-[15px] leading-6 text-white sm:text-lg sm:leading-7 lg:text-[22px] lg:leading-8">
              {slide.text}
            </p>

            <p className="mt-4 text-base font-semibold text-[#fdc200] sm:text-xl lg:mt-6">
              {slide.date}
            </p>

            <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row lg:mt-5">
              <button
                type="button"
                className="cursor-pointer whitespace-nowrap rounded-full bg-gradient-to-r from-[#00843d] from-40% to-[#fdc200] px-5 py-3 text-base font-semibold leading-6 text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:py-4 sm:text-lg"
              >
                Get Tickets
              </button>
              <Link
                to="/contact"
                className="whitespace-nowrap rounded-full border-2 border-white bg-black/50 px-5 py-2.5 text-base font-semibold leading-6 text-white transition-all duration-300 hover:bg-white hover:text-slate-900 sm:py-3.5 sm:text-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-3 cursor-pointer rounded-full bg-gradient-to-r from-[#00843d] to-[#fdc200] transition-all duration-500 ${
              index === current
                ? "w-6 opacity-100"
                : "w-3 opacity-50 hover:opacity-80"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;