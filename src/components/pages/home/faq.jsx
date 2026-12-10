import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "What animals can I see at the zoo?",
    answer:
      "Our zoo is home to a wide variety of animals including lions, elephants, giraffes, pandas, monkeys, and exotic birds.",
  },
  {
    question: "What are the zoo's opening hours?",
    answer:
      "The zoo is open daily from 9:00 AM to 6:00 PM, including weekends and public holidays.",
  },
  {
    question: "Are there any discounts available?",
    answer:
      "Yes! We offer discounts for students, children under 12, senior citizens, and group bookings.",
  },
  {
    question: "Can I bring outside food into the zoo?",
    answer:
      "Outside food is not allowed inside the zoo, but we have multiple food courts and cafes with family-friendly options.",
  },
  {
    question: "Is there parking available?",
    answer:
      "Yes, we provide ample parking space with both standard and VIP parking options near the entrance.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-gradient-to-b from-[#f0fdf4] to-white pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pt-[88px]">
      <div className="mx-auto max-w-[1168px] px-4 sm:px-6 lg:px-0">
        <h2
          data-aos="fade-up"
          className="text-2xl font-bold leading-tight tracking-tight text-[#0b4f27] sm:text-3xl lg:text-4xl"
        >
          Frequently Asked Questions
        </h2>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:mt-10 lg:mt-[60px] lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-3 sm:gap-5">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                data-aos="fade-right"
                data-aos-delay={index * 100}
              >
                <div className="overflow-hidden rounded-2xl border border-slate-900 bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                  <button
                    onClick={() => handleToggle(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 lg:py-5"
                  >
                    <span className="text-base font-medium leading-6 text-slate-800 lg:text-lg lg:leading-7">
                      {faq.question}
                    </span>
                    <FaChevronDown
                      className={`shrink-0 text-sm text-[#16a34a] transition-transform duration-300 lg:text-base ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-sm leading-6 text-slate-600 sm:px-6 lg:pb-5 lg:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div data-aos="fade-left" data-aos-delay="200">
            <div className="group relative h-64 overflow-hidden rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] sm:h-96 lg:h-[608px]">
              <img
                src="/images/hdove.jpeg"
                alt="Egret perched on a bare tree"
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