import { Link } from "react-router-dom";
import { FaLeaf } from "react-icons/fa";

const points = [
  "180 acres area covered",
  "More Than 100 Types of Animals",
  "All Animals are Under Security",
];

const Welcome = () => {
  return (
    <section className="w-full bg-white py-8 sm:py-9">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div
          data-aos="fade-right"
          className="w-fit rounded-full bg-white px-3.5 py-2 shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
        >
          <h2 className="bg-gradient-to-r from-[#1d5a2b] via-[#a39c28] to-[#f0c010] bg-clip-text text-2xl font-bold uppercase leading-none text-transparent sm:text-3xl">
            Welcome to City Zoo
          </h2>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:mt-5 lg:flex-row lg:gap-0">
          <div
            data-aos="fade-right"
            className="relative h-56 overflow-hidden rounded-2xl shadow-[0_18px_30px_-8px_rgba(0,0,0,0.25)] sm:h-72 md:h-80 lg:my-[18px] lg:h-auto lg:w-[46.4%] lg:rounded-r-none"
          >
            <img
              src="/images/hostrich.jpeg"
              alt="City Zoo"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div
            data-aos="fade-left"
            className="relative z-10 rounded-2xl bg-gradient-to-r from-[#0f5a2e] to-[#fdc200] p-[3.5px] lg:w-[53.6%]"
          >
            <div className="h-full rounded-[13px] bg-[#0f5a2e] p-5 sm:p-7 lg:p-[30px]">
              <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl lg:text-[28px]">
                Why You Should Visit Zoofari Park!
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/90 sm:mt-4 sm:text-[15px] lg:leading-[25px]">
                At CityZoo, we are dedicated to creating a space where people of
                all ages can connect with nature and wildlife. Our mission is to
                provide not only entertainment but also education and awareness
                about animal care and conservation. With exciting exhibits, safe
                family facilities, and engaging activities, we strive to make
                every visit a joyful and meaningful experience for our guests.
              </p>

              <ul className="mt-4 flex flex-col text-sm leading-[20.5px] text-white sm:mt-5">
                {points.map((point, index) => (
                  <li
                    key={point}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="flex items-center gap-2.5"
                  >
                    <FaLeaf className="text-sm text-[#fdc200]" />
                    {point}
                  </li>
                ))}
              </ul>

              <Link
                to="/about"
                className="mt-5 inline-block rounded-full bg-gradient-to-b from-[#1f6a2a] to-[#f5c10e] px-7 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:mt-[22px] sm:text-base"
              >
                Read More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;