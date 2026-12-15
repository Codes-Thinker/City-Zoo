import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiArrowLeft } from "react-icons/fi";
import { useToast } from "../ui/usetoast";
import { ROUTES } from "../../../app/routes";
import {
  getAnimal,
  createAnimal,
  updateAnimal,
} from "../../../services/animalsservice";

const TYPES = ["wild", "farm"];

const REQUIRED = [
  "nameEn",
  "nameAr",
  "textEn",
  "textAr",
  "image",
  "habitat",
  "diet",
  "use",
  "skill",
];

const emptyForm = {
  nameEn: "",
  nameAr: "",
  textEn: "",
  textAr: "",
  type: "wild",
  price: "",
  image: "",
  habitat: "",
  habitatAr: "",
  diet: "",
  dietAr: "",
  use: "",
  useAr: "",
  skill: "",
  skillAr: "",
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

const AnimalForm = () => {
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
    getAnimal(id).then((animal) => {
      if (!active) return;
      if (!animal) {
        setMissing(true);
      } else {
        setValues({
          nameEn: animal.nameEn,
          nameAr: animal.nameAr,
          textEn: animal.textEn,
          textAr: animal.textAr,
          type: animal.type,
          price: String(animal.price),
          image: animal.image,
          habitat: animal.habitat,
          habitatAr: animal.habitatAr || "",
          diet: animal.diet,
          dietAr: animal.dietAr || "",
          use: animal.use,
          useAr: animal.useAr || "",
          skill: animal.skill,
          skillAr: animal.skillAr || "",
        });
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  const goBack = () => navigate(ROUTES.admin.animals, { replace: true });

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
    const price = Number(values.price);
    if (values.price.trim() === "" || Number.isNaN(price) || price < 0) {
      next.price = "price";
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
        await updateAnimal(id, values);
        toast.success(t("admin.animals.updated"));
      } else {
        await createAnimal(values);
        toast.success(t("admin.animals.created"));
      }
      goBack();
    } catch {
      toast.error(t("admin.animals.error"));
      setSaving(false);
    }
  };

  const message = (field) =>
    errors[field] ? t(`admin.animals.errors.${errors[field]}`) : "";

  const back = (
    <Link
      to={ROUTES.admin.animals}
      replace
      className="mb-5 inline-flex items-center gap-2 text-base font-semibold text-[#0f5a2e] hover:underline"
    >
      <FiArrowLeft className="rtl:-scale-x-100" />
      {t("admin.animals.form.back")}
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
          {t("admin.animals.form.notFound")}
        </p>
      </div>
    );
  }

  const textField = (name, dir) => (
    <input
      id={`animal-${name}`}
      name={name}
      type="text"
      dir={dir}
      value={values[name]}
      onChange={handleChange}
      className={`h-11 ${inputClass(errors[name])}`}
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
          {t(isEdit ? "admin.animals.form.titleEdit" : "admin.animals.form.titleNew")}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            id="animal-nameEn"
            label={t("admin.animals.form.nameEn")}
            error={message("nameEn")}
          >
            {textField("nameEn", "ltr")}
          </Field>
          <Field
            id="animal-nameAr"
            label={t("admin.animals.form.nameAr")}
            error={message("nameAr")}
          >
            {textField("nameAr", "rtl")}
          </Field>

          <Field
            id="animal-textEn"
            label={t("admin.animals.form.textEn")}
            error={message("textEn")}
          >
            <textarea
              id="animal-textEn"
              name="textEn"
              dir="ltr"
              value={values.textEn}
              onChange={handleChange}
              className={`h-24 resize-y py-2.5 ${inputClass(errors.textEn)}`}
            />
          </Field>
          <Field
            id="animal-textAr"
            label={t("admin.animals.form.textAr")}
            error={message("textAr")}
          >
            <textarea
              id="animal-textAr"
              name="textAr"
              dir="rtl"
              value={values.textAr}
              onChange={handleChange}
              className={`h-24 resize-y py-2.5 ${inputClass(errors.textAr)}`}
            />
          </Field>

          <div>
            <p className="mb-1.5 text-sm font-semibold text-slate-800 rtl:leading-6">
              {t("admin.animals.form.type")}
            </p>
            <div
              role="radiogroup"
              aria-label={t("admin.animals.form.type")}
              className="grid grid-cols-2 gap-2"
            >
              {TYPES.map((type) => {
                const selected = values.type === type;
                return (
                  <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setValues((prev) => ({ ...prev, type }))}
                    className={`h-11 cursor-pointer rounded-lg border text-sm font-semibold transition-colors duration-300 ${
                      selected
                        ? "border-[#0f5a2e] bg-[#0f5a2e] text-white"
                        : "border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {t(`admin.animals.types.${type}`)}
                  </button>
                );
              })}
            </div>
          </div>

          <Field
            id="animal-price"
            label={t("admin.animals.form.price")}
            error={message("price")}
          >
            <input
              id="animal-price"
              name="price"
              type="number"
              min="0"
              dir="ltr"
              value={values.price}
              onChange={handleChange}
              className={`h-11 rtl:text-end ${inputClass(errors.price)}`}
            />
          </Field>

          <div className="sm:col-span-2">
            <Field
              id="animal-image"
              label={t("admin.animals.form.image")}
              hint={t("admin.animals.form.imageHint")}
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
                  id="animal-image"
                  name="image"
                  type="text"
                  dir="ltr"
                  value={values.image}
                  onChange={handleChange}
                  placeholder="/images/c1.jpeg"
                  className={`h-11 rtl:text-end ${inputClass(errors.image)}`}
                />
              </div>
            </Field>
          </div>

          <Field
            id="animal-habitat"
            label={t("admin.animals.form.habitat")}
            error={message("habitat")}
          >
            {textField("habitat", "ltr")}
          </Field>
          <Field
            id="animal-habitatAr"
            label={t("admin.animals.form.habitatAr")}
            hint={t("admin.animals.form.arabicHint")}
          >
            {textField("habitatAr", "rtl")}
          </Field>

          <Field
            id="animal-diet"
            label={t("admin.animals.form.diet")}
            error={message("diet")}
          >
            {textField("diet", "ltr")}
          </Field>
          <Field
            id="animal-dietAr"
            label={t("admin.animals.form.dietAr")}
            hint={t("admin.animals.form.arabicHint")}
          >
            {textField("dietAr", "rtl")}
          </Field>

          <Field
            id="animal-use"
            label={t("admin.animals.form.use")}
            error={message("use")}
          >
            {textField("use", "ltr")}
          </Field>
          <Field
            id="animal-useAr"
            label={t("admin.animals.form.useAr")}
            hint={t("admin.animals.form.arabicHint")}
          >
            {textField("useAr", "rtl")}
          </Field>

          <Field
            id="animal-skill"
            label={t("admin.animals.form.skill")}
            error={message("skill")}
          >
            {textField("skill", "ltr")}
          </Field>
          <Field
            id="animal-skillAr"
            label={t("admin.animals.form.skillAr")}
            hint={t("admin.animals.form.arabicHint")}
          >
            {textField("skillAr", "rtl")}
          </Field>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={goBack}
            disabled={saving}
            className="h-10 cursor-pointer rounded-lg border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition-colors duration-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {t("admin.animals.form.cancel")}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="h-10 cursor-pointer rounded-lg bg-[#0f5a2e] px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:brightness-100"
          >
            {t("admin.animals.form.save")}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AnimalForm;