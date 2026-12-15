import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import AuthField from "./authfield";
import { useAuth } from "../../../context/useauth";

const SignupForm = () => {
  const { t } = useTranslation();
  const { register } = useAuth();
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const message = (field) =>
    errors[field] ? t(`auth.signup.errors.${errors[field]}`) : "";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setFormError("");
  };

  const validate = () => {
    const next = {};
    if (!values.fullName.trim()) {
      next.fullName = "fullName";
    }
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      next.email = "email";
    }
    if (!values.password) {
      next.password = "password";
    }
    if (!values.confirmPassword) {
      next.confirmPassword = "confirmPassword";
    } else if (values.confirmPassword !== values.password) {
      next.confirmPassword = "mismatch";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      await register({
        name: values.fullName,
        email: values.email,
        password: values.password,
      });
    } catch (error) {
      setFormError(error.code === "emailTaken" ? "emailTaken" : "generic");
      setSubmitting(false);
    }
  };

  return (
    <section className="flex min-h-[calc(100vh-72px)] w-full items-center justify-center bg-white px-4 py-6">
      <div
        data-aos="fade-up"
        className="w-full max-w-[581px] overflow-hidden rounded-xl border border-slate-900 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
      >
        <div className="flex h-[68px] items-center justify-center bg-[#dcfce7] px-4 sm:h-[85px]">
          <h1 className="text-center text-2xl font-bold text-slate-900 rtl:leading-snug sm:text-3xl">
            {t("auth.signup.title")}
          </h1>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="px-5 pb-8 pt-7 sm:px-8 sm:pb-8 sm:pt-8"
        >
          {formError && (
            <p
              role="alert"
              className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 rtl:leading-6"
            >
              {t(`auth.signup.errors.${formError}`)}
            </p>
          )}

          <div className="flex flex-col gap-4">
            <AuthField
              label={t("auth.signup.fields.fullName")}
              name="fullName"
              placeholder={t("auth.signup.placeholders.fullName")}
              icon={FaUser}
              value={values.fullName}
              onChange={handleChange}
              error={message("fullName")}
              autoComplete="name"
            />
            <AuthField
              label={t("auth.signup.fields.email")}
              name="email"
              type="email"
              placeholder={t("auth.signup.placeholders.email")}
              icon={FaEnvelope}
              value={values.email}
              onChange={handleChange}
              error={message("email")}
              autoComplete="email"
            />
            <AuthField
              label={t("auth.signup.fields.password")}
              name="password"
              type="password"
              placeholder={t("auth.signup.placeholders.password")}
              icon={FaLock}
              value={values.password}
              onChange={handleChange}
              error={message("password")}
              autoComplete="new-password"
            />
            <AuthField
              label={t("auth.signup.fields.confirmPassword")}
              name="confirmPassword"
              type="password"
              placeholder={t("auth.signup.placeholders.confirmPassword")}
              icon={FaLock}
              value={values.confirmPassword}
              onChange={handleChange}
              error={message("confirmPassword")}
              autoComplete="new-password"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 h-10 w-full cursor-pointer rounded bg-gradient-to-r from-[#008438] to-[#006837] text-base font-bold text-white shadow-[0_8px_18px_rgba(0,104,55,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 rtl:bg-gradient-to-l"
          >
            {t("auth.signup.submit")}
          </button>

          <p className="mt-6 text-center text-base text-slate-900 rtl:leading-7">
            {t("auth.signup.haveAccount")}{" "}
            <Link to="/login" className="text-[#0a7d3a] hover:underline">
              {t("auth.signup.login")}
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default SignupForm;