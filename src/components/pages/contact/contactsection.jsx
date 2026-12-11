import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiHelpCircle,
  FiDownload,
  FiMessageCircle,
  FiUser,
  FiFileText,
  FiSend,
} from "react-icons/fi";
import { FaPaw, FaHeading } from "react-icons/fa";

const topics = [
  "General Inquiry",
  "Tickets & Booking",
  "Animal Information",
  "Events & Carnivals",
  "School Visits",
  "Other",
];

const fields = [
  { name: "name", type: "text", placeholder: "Your Full Name", icon: FiUser },
  {
    name: "email",
    type: "email",
    placeholder: "Your Email Address",
    icon: FiMail,
  },
  {
    name: "topic",
    type: "select",
    placeholder: "Choose a Topic",
    icon: FiFileText,
  },
  { name: "subject", type: "text", placeholder: "Subject", icon: FaHeading },
];

const contacts = [
  {
    icon: FiMail,
    label: "Email",
    value: "info@wildlifezoo.com",
    note: "We'll reply within 24 hours",
    href: "mailto:info@wildlifezoo.com",
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: "+974 4400 0000",
    note: "Daily 9:00 AM - 6:00 PM",
    href: "tel:+97444000000",
  },
  {
    icon: FiMapPin,
    label: "Visit Us",
    value: "Al Khor Park, Qatar",
    note: "Open every day",
  },
];

const support = [
  {
    icon: FiDownload,
    label: "Download Tickets",
    value: "Access your zoo tickets",
    button: true,
  },
  {
    icon: FiMessageCircle,
    label: "Visit FAQs",
    value: "Find answers about zoo timings & events",
    to: "/",
  },
];

const initial = { name: "", email: "", topic: "", subject: "", message: "" };

const validate = (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!values.topic) errors.topic = "Please choose a topic.";
  if (!values.subject.trim()) errors.subject = "Please enter a subject.";
  if (!values.message.trim()) errors.message = "Please write your message.";
  return errors;
};

const inputClass =
  "h-[58px] w-full rounded-xl border border-[#b9d3c4] bg-white pl-12 pr-4 text-base text-slate-800 outline-none transition-shadow duration-300 placeholder:text-slate-400 hover:shadow-[0_6px_16px_rgba(15,90,46,0.15)] focus:shadow-[0_6px_16px_rgba(15,90,46,0.15)]";

const cardClass =
  "rounded-[22px] border border-green-200/70 bg-[#f0fdf4] p-5 shadow-[0_20px_50px_rgba(15,90,46,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(15,90,46,0.22)] sm:p-8";

const CardHeader = ({ icon: Icon, title }) => (
  <div>
    <div className="flex items-center gap-3">
      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#0f3d2a] text-base text-white">
        <Icon />
      </span>
      <h3 className="text-xl font-bold leading-8 text-black sm:text-2xl">
        {title}
      </h3>
    </div>
    <span className="mt-3 block h-px w-full bg-[#b6d1c1]" />
  </div>
);

const Row = ({ item, padding, showNote }) => {
  const Icon = item.icon;
  const rowClass = `group relative flex w-full items-center gap-4 rounded-xl text-left ${padding}`;

  const content = (
    <>
      <span className="absolute inset-0 rounded-xl bg-[#b6d1c1] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="relative flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#3f7a5d] text-lg text-white transition-all duration-500 group-hover:scale-110 group-hover:bg-[#fdc200]">
        <Icon />
      </span>
      <span className="relative block min-w-0">
        <span className="block text-base font-medium leading-6 text-black">
          {item.label}
        </span>
        <span
          className={`block break-words leading-6 text-[#43a773] ${
            showNote ? "text-base" : "text-sm"
          }`}
        >
          {item.value}
        </span>
        {showNote && (
          <span className="block text-sm leading-5 text-[#fdc200]">
            {item.note}
          </span>
        )}
      </span>
    </>
  );

  if (item.to) {
    return (
      <Link to={item.to} className={rowClass}>
        {content}
      </Link>
    );
  }
  if (item.href) {
    return (
      <a href={item.href} className={rowClass}>
        {content}
      </a>
    );
  }
  if (item.button) {
    return (
      <button type="button" className={`${rowClass} cursor-pointer`}>
        {content}
      </button>
    );
  }
  return <div className={rowClass}>{content}</div>;
};

const ContactSection = () => {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(timer);
  }, [sent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setValues(initial);
      setSent(true);
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-white pb-12 pt-10">
      <FaPaw className="pointer-events-none absolute left-[38px] top-[83px] hidden rotate-[-15deg] text-[60px] text-[#fdc200]/25 lg:block" />

      <div className="relative mx-auto max-w-screen-2xl px-4">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="font-['Times_New_Roman',Times,serif] text-[32px] font-bold leading-tight text-[#0b6a35] sm:text-[44px] lg:text-[56px]"
          >
            Contact Our Zoo Team
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-[680px] text-base leading-7 text-black lg:text-lg lg:leading-[29px]"
          >
            Have a question, feedback, or a visit to plan? Our friendly team is
            here to help and will get back to you as soon as possible.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-12">
          <div data-aos="fade-right" className="h-full">
            <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-green-200/70 bg-[#f0fdf4] shadow-[0_20px_50px_rgba(15,90,46,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(15,90,46,0.22)]">
              <div className="flex items-center gap-4 bg-gradient-to-r from-[#0f5a2e] to-[#2f8f4e] px-5 py-6 sm:px-8 lg:h-[110px] lg:py-0">
                <FiSend className="shrink-0 text-2xl text-[#b8c93a]" />
                <div>
                  <h3 className="text-xl font-bold leading-7 text-white sm:text-2xl sm:leading-8">
                    Send us a Message
                  </h3>
                  <p className="text-sm leading-6 text-[#a7f3d0] sm:text-base">
                    Fill out the form below and we'll get back to you.
                  </p>
                </div>
              </div>

              <div className="flex-1 p-5 sm:p-8">
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  {fields.map((field) => {
                    const Icon = field.icon;
                    return (
                      <div key={field.name}>
                        <div className="group relative">
                          <Icon className="pointer-events-none absolute left-[14px] top-1/2 z-10 -translate-y-1/2 text-xl text-[#0f5a2e] transition-colors duration-300 group-focus-within:text-[#fdc200] group-hover:text-[#fdc200]" />
                          {field.type === "select" ? (
                            <select
                              name={field.name}
                              value={values[field.name]}
                              onChange={handleChange}
                              aria-label={field.placeholder}
                              aria-invalid={Boolean(errors[field.name])}
                              className={`${inputClass} cursor-pointer appearance-none ${
                                values[field.name] ? "" : "text-slate-400"
                              }`}
                            >
                              <option value="" disabled hidden>
                                {field.placeholder}
                              </option>
                              {topics.map((topic) => (
                                <option
                                  key={topic}
                                  value={topic}
                                  className="text-slate-800"
                                >
                                  {topic}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={field.type}
                              name={field.name}
                              value={values[field.name]}
                              onChange={handleChange}
                              placeholder={field.placeholder}
                              aria-label={field.placeholder}
                              aria-invalid={Boolean(errors[field.name])}
                              className={inputClass}
                            />
                          )}
                        </div>
                        {errors[field.name] && (
                          <p className="mt-1.5 text-sm text-red-600">
                            {errors[field.name]}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  <div>
                    <textarea
                      name="message"
                      value={values.message}
                      onChange={handleChange}
                      placeholder="Your Message"
                      aria-label="Your Message"
                      aria-invalid={Boolean(errors.message)}
                      className="h-[155px] w-full resize-y rounded-xl border border-[#b9d3c4] bg-white p-4 text-base text-slate-800 outline-none transition-shadow duration-300 placeholder:text-slate-400 hover:shadow-[0_6px_16px_rgba(15,90,46,0.15)] focus:shadow-[0_6px_16px_rgba(15,90,46,0.15)]"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-sm text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#10552e] text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <FiSend className="text-lg" />
                    Send Message
                  </button>

                  {sent && (
                    <p
                      role="status"
                      className="text-center text-base font-medium text-[#0f5a2e]"
                    >
                      Message sent. Thank you for contacting us!
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div data-aos="fade-left">
              <div className={cardClass}>
                <CardHeader icon={FiMapPin} title="Contact Information" />
                <div className="mt-6 flex flex-col gap-6">
                  {contacts.map((item) => (
                    <Row
                      key={item.label}
                      item={item}
                      padding="min-h-[96px] p-3"
                      showNote
                    />
                  ))}
                </div>
              </div>
            </div>

            <div data-aos="fade-left" data-aos-delay="150">
              <div className={cardClass}>
                <CardHeader icon={FiHelpCircle} title="Quick Support" />
                <div className="mt-6 flex flex-col gap-5">
                  {support.map((item) => (
                    <Row
                      key={item.label}
                      item={item}
                      padding="p-4"
                      showNote={false}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;