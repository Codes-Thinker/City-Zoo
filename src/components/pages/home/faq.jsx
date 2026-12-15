import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaChevronDown } from "react-icons/fa";

const Faq = () => {
  const { t } = useTranslation();
  const faqs = t("home.faq.items", { returnObjects: true });
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="w-full scroll-mt-16 bg-gradient-to-b from-[#f0fdf4] to-white py-10 sm:scroll-mt-20 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          data-aos="fade-up"
          className="text-2xl font-bold leading-tight tracking-tight text-[#0b4f27] rtl:leading-snug rtl:tracking-normal sm:text-3xl lg:text-4xl"
        >
          {t("home.faq.heading")}
        </h2>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:mt-10 lg:mt-12 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-3 px-1 py-1 sm:gap-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                >
                  <div className="overflow-hidden rounded-2xl border border-slate-900 bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                    <button
                      type="button"
                      onClick={() => handleToggle(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start sm:px-6"
                    >
                      <span className="min-w-0 flex-1 text-base font-medium leading-6 text-slate-800 rtl:leading-7 lg:text-lg lg:leading-7 rtl:lg:leading-8">
                        {faq.question}
                      </span>
                      <FaChevronDown
                        className={`shrink-0 text-sm text-[#16a34a] transition-transform duration-300 lg:text-base ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={`faq-answer-${index}`}
                      className={`grid transition-[grid-template-rows] duration-300 ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-4 text-sm leading-6 text-slate-600 rtl:leading-7 sm:px-6 lg:text-base rtl:lg:leading-8">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <div className="group relative h-56 overflow-hidden rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] sm:h-72 lg:h-[440px]">
              <img
                src="/images/hdove.jpeg"
                alt={t("home.faq.imageAlt")}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-[#0f5a2e]/60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;