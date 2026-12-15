import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const AuthField = ({
  label,
  name,
  type = "text",
  placeholder,
  icon: Icon,
  value,
  onChange,
  error,
  autoComplete,
}) => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && visible ? "text" : type;

  return (
    <div>
      <label
        htmlFor={name}
        className="block text-base font-semibold leading-6 text-slate-900 rtl:leading-7 sm:text-[17px]"
      >
        {label}
      </label>

      <div className="relative mt-2">
        <Icon className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-lg text-slate-900" />
        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          className={`h-[42px] w-full rounded-lg border bg-white ps-[42px] text-base text-slate-900 transition-all duration-300 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
            isPassword ? "pe-11" : "pe-3"
          } ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
              : "border-slate-900 focus:border-[#0a7d3a] focus:ring-[#0a7d3a]/25"
          }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? t("auth.field.hide") : t("auth.field.show")}
            className="absolute end-3 top-1/2 -translate-y-1/2 cursor-pointer text-lg text-[#0a7d3a] transition-colors duration-300 hover:text-[#0b4f27]"
          >
            {visible ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>

      {error && (
        <p className="mt-1.5 text-sm text-red-600 rtl:leading-6">{error}</p>
      )}
    </div>
  );
};

export default AuthField;