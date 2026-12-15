import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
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
import useDir from "../../../i18n/usedir";
import { useTickets } from "../../common/ticketcontext";
import { addMessage } from "../../../services/messagesservice";

const topicIds = ["general", "tickets", "animals", "events", "school", "other"];

const fields = [
  { name: "name", type: "text", icon: FiUser },
  { name: "email", type: "email", icon: FiMail },
  { name: "topic", type: "select", icon: FiFileText },
  { name: "subject", type: "text", icon: FaHeading },
];

const contacts = [
  { icon: FiMail, ltr: true, href: "mailto:info@wildlifezoo.com" },
  { icon: FiPhone, ltr: true, href: "tel:+97444000000" },
  { icon: FiMapPin, ltr: false },
];

const support = [
  { icon: FiDownload, button: true },
  { icon: FiMessageCircle, to: "/#faq" },
];

const initial = { name: "", email: "", topic: "", subject: "", message: "" };

const validate = (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = true;
  if (!values.topic) errors.topic = true;
  if (!values.subject.trim()) errors.subject = true;
  if (!values.message.trim()) errors.message = true;
  return errors;
};

const inputClass =
  "h-[58px] w-full rounded-xl border border-[#b9d3c4] bg-white ps-12 pe-4 text-base text-slate-800 outline-none transition-shadow duration-300 placeholder:text-slate-400 hover:shadow-[0_6px_16px_rgba(15,90,46,0.15)] focus:shadow-[0_6px_16px_rgba(15,90,46,0.15)]";

const cardClass =
  "rounded-[22px] border border-green-200/70 bg-[#f0fdf4] p-5 shadow-[0_20px_50px_rgba(15,90,46,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(15,90,46,0.22)] sm:p-8";

const CardHeader = ({ icon: Icon, title }) => (
  <div>
    <div className="flex items-center gap-3">
      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#0f3d2a] text-base text-white">
        <Icon />
      </span>
      <h3 className="text-xl font-bold leading-8 text-black rtl:leading-9 sm:text-2xl">
        {title}
      </h3>
    </div>
    <span className="mt-3 block h-px w-full bg-[#b6d1c1]" />
  </div>
);

const Row = ({ item, text, padding, showNote, onAction }) => {
  const Icon = item.icon;
  const rowClass = `group relative flex w-full items-center gap-4 rounded-xl text-start ${padding}`;

  const content = (
    <>
      <span className="absolute inset-0 rounded-xl bg-[#b6d1c1] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="relative flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#3f7a5d] text-lg text-white transition-all duration-500 group-hover:scale-110 group-hover:bg-[#fdc200]">
        <Icon />
      </span>
      <span className="relative block min-w-0">
        <span className="block text-base font-medium leading-6 text-black rtl:leading-7">
          {text.label}
        </span>
        <span
          className={`block break-words leading-6 text-[#43a773] rtl:leading-7 ${
            showNote ? "text-base" : "text-sm"
          }`}
        >
          {item.ltr ? <bdi dir="ltr">{text.value}</bdi> : text.value}
        </span>
        {showNote && (
          <span className="block text-sm leading-5 text-[#fdc200] rtl:leading-6">
            {text.note}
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
      <button
        type="button"
        onClick={onAction}
        className={`${rowClass} cursor-pointer`}
      >
        {content}
      </button>
    );
  }
  return <div className={rowClass}>{content}</div>;
};

const ContactSection = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const { openTickets } = useTickets();
  const topics = t("contact.team.form.topics", { returnObjects: true });
  const infoItems = t("contact.team.info.items", { returnObjects: true });
  const supportItems = t("contact.team.support.items", { returnObjects: true });
  const fromStart = isRtl ? "fade-left" : "fade-right";
  const fromEnd = isRtl ? "fade-right" : "fade-left";

  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(timer);
  }, [sent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setFailed(false);
    setSent(false);
    try {
      await addMessage({
        name: values.name,
        email: values.email,
        topic: values.topic,
        subject: values.subject,
        message: values.message,
      });
      setValues(initial);
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-white pb-12 pt-10">
      <FaPaw className="pointer-events-none absolute start-[38px] top-[83px] hidden rotate-[-15deg] text-[60px] text-[#fdc200]/25 rtl:rotate-[15deg] lg:block" />

      <div className="relative mx-auto max-w-screen-2xl px-4">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="font-['Times_New_Roman',Times,serif] text-[32px] font-bold leading-tight text-[#0b6a35] rtl:leading-snug sm:text-[44px] lg:text-[56px]"
          >
            {t("contact.team.heading")}
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-[680px] text-base leading-7 text-black rtl:leading-8 lg:text-lg lg:leading-[29px] rtl:lg:leading-8"
          >
            {t("contact.team.text")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-12">
          <div data-aos={fromStart} className="h-full">
            <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-green-200/70 bg-[#f0fdf4] shadow-[0_20px_50px_rgba(15,90,46,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(15,90,46,0.22)]">
              <div className="flex items-center gap-4 bg-gradient-to-r from-[#0f5a2e] to-[#2f8f4e] px-5 py-6 rtl:bg-gradient-to-l sm:px-8 lg:h-[110px] lg:py-0">
                <FiSend className="shrink-0 text-2xl text-[#b8c93a] rtl:-scale-x-100" />
                <div>
                  <h3 className="text-xl font-bold leading-7 text-white rtl:leading-8 sm:text-2xl sm:leading-8 rtl:sm:leading-9">
                    {t("contact.team.form.title")}
                  </h3>
                  <p className="text-sm leading-6 text-[#a7f3d0] rtl:leading-7 sm:text-base">
                    {t("contact.team.form.subtitle")}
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
                    const label = t(`contact.team.form.fields.${field.name}`);
                    return (
                      <div key={field.name}>
                        <div className="group relative">
                          <Icon className="pointer-events-none absolute start-[14px] top-1/2 z-10 -translate-y-1/2 text-xl text-[#0f5a2e] transition-colors duration-300 group-focus-within:text-[#fdc200] group-hover:text-[#fdc200]" />
                          {field.type === "select" ? (
                            <select
                              name={field.name}
                              value={values[field.name]}
                              onChange={handleChange}
                              aria-label={label}
                              aria-invalid={Boolean(errors[field.name])}
                              className={`${inputClass} cursor-pointer appearance-none ${
                                values[field.name] ? "" : "text-slate-400"
                              }`}
                            >
                              <option value="" disabled hidden>
                                {label}
                              </option>
                              {topicIds.map((id, index) => (
                                <option
                                  key={id}
                                  value={id}
                                  className="text-slate-800"
                                >
                                  {topics[index]}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={field.type}
                              name={field.name}
                              value={values[field.name]}
                              onChange={handleChange}
                              placeholder={label}
                              aria-label={label}
                              aria-invalid={Boolean(errors[field.name])}
                              className={inputClass}
                            />
                          )}
                        </div>
                        {errors[field.name] && (
                          <p className="mt-1.5 text-sm text-red-600 rtl:leading-6">
                            {t(`contact.team.form.errors.${field.name}`)}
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
                      placeholder={t("contact.team.form.fields.message")}
                      aria-label={t("contact.team.form.fields.message")}
                      aria-invalid={Boolean(errors.message)}
                      className="h-[155px] w-full resize-y rounded-xl border border-[#b9d3c4] bg-white p-4 text-base text-slate-800 outline-none transition-shadow duration-300 placeholder:text-slate-400 hover:shadow-[0_6px_16px_rgba(15,90,46,0.15)] focus:shadow-[0_6px_16px_rgba(15,90,46,0.15)]"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-sm text-red-600 rtl:leading-6">
                        {t("contact.team.form.errors.message")}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#10552e] text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:brightness-100"
                  >
                    <FiSend className="text-lg rtl:-scale-x-100" />
                    {t("contact.team.form.send")}
                  </button>

                  {sent && (
                    <p
                      role="status"
                      className="text-center text-base font-medium text-[#0f5a2e] rtl:leading-7"
                    >
                      {t("contact.team.form.sent")}
                    </p>
                  )}

                  {failed && (
                    <p
                      role="alert"
                      className="text-center text-base font-medium text-red-600 rtl:leading-7"
                    >
                      {t("contact.team.form.error")}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div data-aos={fromEnd}>
              <div className={cardClass}>
                <CardHeader
                  icon={FiMapPin}
                  title={t("contact.team.info.title")}
                />
                <div className="mt-6 flex flex-col gap-6">
                  {contacts.map((item, index) => (
                    <Row
                      key={index}
                      item={item}
                      text={infoItems[index]}
                      padding="min-h-[96px] p-3"
                      showNote
                    />
                  ))}
                </div>
              </div>
            </div>

            <div data-aos={fromEnd} data-aos-delay="150">
              <div className={cardClass}>
                <CardHeader
                  icon={FiHelpCircle}
                  title={t("contact.team.support.title")}
                />
                <div className="mt-6 flex flex-col gap-5">
                  {support.map((item, index) => (
                    <Row
                      key={index}
                      item={item}
                      text={supportItems[index]}
                      padding="p-4"
                      showNote={false}
                      onAction={openTickets}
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