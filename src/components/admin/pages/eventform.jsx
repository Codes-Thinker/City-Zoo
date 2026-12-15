import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiArrowLeft } from "react-icons/fi";
import { useToast } from "../ui/usetoast";
import { ROUTES } from "../../../app/routes";
import {
  getEvent,
  createEvent,
  updateEvent,
} from "../../../services/eventsservice";

const CATEGORIES = ["shows", "encounters", "carnivals"];

const REQUIRED = [
  "titleEn",
  "titleAr",
  "subtitleEn",
  "subtitleAr",
  "textEn",
  "textAr",
  "date",
  "image",
];

const emptyForm = {
  titleEn: "",
  titleAr: "",
  subtitleEn: "",
  subtitleAr: "",
  textEn: "",
  textAr: "",
  category: "shows",
  date: "",
  hours: "2",
  image: "",
};

const inputClass = (error) =>
  `w-full rounded-lg border bg-white px-3.5 text-base text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:ring-2 ${
    error
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
      : "border-slate-300 focus:border-[#0f5a2e] focus:ring-[#0f5a2e]/25"
  }`;

const Field = ({ id, label, error, hint, children }) => (
  <div>
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-semibold text-slate-800 rtl:leading-6"
    >
      {label}
    </label>
    {children}
    {hint && !error && (
      <p className="mt-1.5 text-sm text-slate-500 rtl:leading-6">{hint}</p>
    )}
    {error && (
      <p className="mt-1.5 text-sm text-red-600 rtl:leading-6">{error}</p>
    )}
  </div>
);

const EventForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { t } = useTranslation();
  const toast = useToast();
  const navigate = useNavigate();

  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [missing, setMissing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    getEvent(id).then((event) => {
      if (!active) return;
      if (!event) {
        setMissing(true);
      } else {
        setValues({
          titleEn: event.titleEn,
          titleAr: event.titleAr,
          subtitleEn: event.subtitleEn,
          subtitleAr: event.subtitleAr,
          textEn: event.textEn,
          textAr: event.textAr,
          category: event.category,
          date: event.date,
          hours: String(event.hours),
          image: event.image,
        });
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  const goBack = () => navigate(ROUTES.admin.events, { replace: true });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    if (name === "image") setPreviewFailed(false);
  };

  const validate = () => {
    const next = {};
    REQUIRED.forEach((key) => {
      if (!values[key].trim()) next[key] = "required";
    });
    const hours = Number(values.hours);
    if (!Number.isInteger(hours) || hours < 1 || hours > 24) {
      next.hours = "hours";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSaving(true);
    try {
      if (isEdit) {
        await updateEvent(id, values);
        toast.success(t("admin.events.updated"));
      } else {
        await createEvent(values);
        toast.success(t("admin.events.created"));
      }
      goBack();
    } catch {
      toast.error(t("admin.events.error"));
      setSaving(false);
    }
  };

  const message = (field) =>
    errors[field] ? t(`admin.events.errors.${errors[field]}`) : "";

  const back = (
    <Link
      to={ROUTES.admin.events}
      replace
      className="mb-5 inline-flex items-center gap-2 text-base font-semibold text-[#0f5a2e] hover:underline"
    >
      <FiArrowLeft className="rtl:-scale-x-100" />
      {t("admin.events.form.back")}
    </Link>
  );

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-[#0b6a35]" />
      </div>
    );
  }

  if (missing) {
    return (
      <div>
        {back}
        <p className="rounded-2xl bg-white p-10 text-center text-base text-slate-500 shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
          {t("admin.events.form.notFound")}
        </p>
      </div>
    );
  }

  const textField = (name, dir) => (
    <input
      id={`event-${name}`}
      name={name}
      type="text"
      dir={dir}
      value={values[name]}
      onChange={handleChange}
      className={`h-11 ${inputClass(errors[name])}`}
    />
  );

  const areaField = (name, dir) => (
    <textarea
      id={`event-${name}`}
      name={name}
      dir={dir}
      value={values[name]}
      onChange={handleChange}
      className={`h-24 resize-y py-2.5 ${inputClass(errors[name])}`}
    />
  );

  return (
    <div>
      {back}

      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(0,0,0,0.06)] sm:p-6"
      >
        <h2 className="mb-5 text-lg font-bold text-slate-900 rtl:leading-8 sm:text-xl">
          {t(
            isEdit
              ? "admin.events.form.titleEdit"
              : "admin.events.form.titleNew"
          )}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            id="event-titleEn"
            label={t("admin.events.form.titleEn")}
            error={message("titleEn")}
          >
            {textField("titleEn", "ltr")}
          </Field>
          <Field
            id="event-titleAr"
            label={t("admin.events.form.titleAr")}
            error={message("titleAr")}
          >
            {textField("titleAr", "rtl")}
          </Field>

          <Field
            id="event-subtitleEn"
            label={t("admin.events.form.subtitleEn")}
            error={message("subtitleEn")}
          >
            {textField("subtitleEn", "ltr")}
          </Field>
          <Field
            id="event-subtitleAr"
            label={t("admin.events.form.subtitleAr")}
            error={message("subtitleAr")}
          >
            {textField("subtitleAr", "rtl")}
          </Field>

          <Field
            id="event-textEn"
            label={t("admin.events.form.textEn")}
            error={message("textEn")}
          >
            {areaField("textEn", "ltr")}
          </Field>
          <Field
            id="event-textAr"
            label={t("admin.events.form.textAr")}
            error={message("textAr")}
          >
            {areaField("textAr", "rtl")}
          </Field>

          <div className="sm:col-span-2">
            <p className="mb-1.5 text-sm font-semibold text-slate-800 rtl:leading-6">
              {t("admin.events.form.category")}
            </p>
            <div
              role="radiogroup"
              aria-label={t("admin.events.form.category")}
              className="grid grid-cols-1 gap-2 sm:grid-cols-3"
            >
              {CATEGORIES.map((category) => {
                const selected = values.category === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setValues((prev) => ({ ...prev, category }))}
                    className={`h-11 cursor-pointer rounded-lg border text-sm font-semibold transition-colors duration-300 ${
                      selected
                        ? "border-[#0f5a2e] bg-[#0f5a2e] text-white"
                        : "border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {t(`admin.events.categories.${category}`)}
                  </button>
                );
              })}
            </div>
          </div>

          <Field
            id="event-date"
            label={t("admin.events.form.date")}
            error={message("date")}
          >
            <input
              id="event-date"
              name="date"
              type="date"
              dir="ltr"
              value={values.date}
              onChange={handleChange}
              className={`h-11 rtl:text-end ${inputClass(errors.date)}`}
            />
          </Field>

          <Field
            id="event-hours"
            label={t("admin.events.form.hours")}
            error={message("hours")}
          >
            <input
              id="event-hours"
              name="hours"
              type="number"
              min="1"
              max="24"
              dir="ltr"
              value={values.hours}
              onChange={handleChange}
              className={`h-11 rtl:text-end ${inputClass(errors.hours)}`}
            />
          </Field>

          <div className="sm:col-span-2">
            <Field
              id="event-image"
              label={t("admin.events.form.image")}
              hint={t("admin.events.form.imageHint")}
              error={message("image")}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
                  {values.image.trim() && !previewFailed && (
                    <img
                      src={values.image.trim()}
                      alt=""
                      onError={() => setPreviewFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </span>
                <input
                  id="event-image"
                  name="image"
                  type="text"
                  dir="ltr"
                  value={values.image}
                  onChange={handleChange}
                  placeholder="/images/ea1.avif"
                  className={`h-11 rtl:text-end ${inputClass(errors.image)}`}
                />
              </div>
            </Field>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={goBack}
            disabled={saving}
            className="h-10 cursor-pointer rounded-lg border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition-colors duration-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {t("admin.events.form.cancel")}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="h-10 cursor-pointer rounded-lg bg-[#0f5a2e] px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:brightness-100"
          >
            {t("admin.events.form.save")}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventForm;