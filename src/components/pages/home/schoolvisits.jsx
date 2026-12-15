import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaSchool, FaBus, FaChalkboardTeacher, FaLeaf } from "react-icons/fa";

const icons = [FaSchool, FaBus, FaChalkboardTeacher, FaLeaf];

const images = [
  "/images/visit1.jpeg",
  "/images/visit2.jpeg",
  "/images/visit1.jpeg",
  "/images/visit3.jpeg",
  "/images/visit4.jpeg",
  "/images/visit5.jpeg",
];

const SchoolVisits = () => {
  const { t } = useTranslation();
  const features = t("home.schoolVisits.features", { returnObjects: true });
  const visits = t("home.schoolVisits.visits", { returnObjects: true });

  return (
    <section className="w-full bg-gradient-to-b from-white to-[#f0fdf4] pb-12 pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          data-aos="fade-up"
          className="text-center text-2xl font-bold leading-tight text-[#0b4f27] rtl:leading-snug sm:text-[32px]"
        >
          {t("home.schoolVisits.heading")}
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="mx-auto mt-2 max-w-[600px] text-center text-sm leading-5 text-slate-600 rtl:leading-6"
        >
          {t("home.schoolVisits.text")}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visits.map((visit, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
              className="relative hover:z-10"
            >
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-500 hover:scale-[1.04] hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)]">
                <div className="relative h-52 shrink-0 overflow-hidden">
                  <img
                    src={images[index]}
                    alt={visit.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b4f27]/80 via-[#0b4f27]/25 to-transparent" />
                  <span className="absolute bottom-3 start-3 rounded-full bg-white/95 px-3 py-0.5 text-sm font-medium text-[#0b5a29]">
                    {visit.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold leading-7 text-slate-900 transition-colors duration-500 group-hover:text-[#0b5a29] rtl:leading-8">
                    {visit.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-5 text-slate-600 rtl:leading-6">
                    {visit.text}
                  </p>

                  <ul className="mt-4 flex flex-col gap-2">
                    {features.map((feature, featureIndex) => {
                      const Icon = icons[featureIndex];
                      return (
                        <li
                          key={featureIndex}
                          className="flex items-center gap-2 text-[15px] leading-5 text-slate-700 rtl:leading-6"
                        >
                          <Icon className="shrink-0 text-sm text-[#0b5a29]" />
                          {feature}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div data-aos="fade-up" className="mt-8 flex justify-center">
          <Link
            to="/events"
            className="rounded-lg bg-[#0b5a29] px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {t("home.schoolVisits.exploreMore")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SchoolVisits;