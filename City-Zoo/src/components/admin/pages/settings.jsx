import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useToast } from "../ui/usetoast";
import { useAuth } from "../../../context/useauth";

const inputClass = (error) =>
  `h-11 w-full rounded-lg border bg-white px-3.5 text-base text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:ring-2 ${
    error
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
      : "border-slate-300 focus:border-[#0f5a2e] focus:ring-[#0f5a2e]/25"
  }`;

const buttonClass =
  "h-10 w-full cursor-pointer rounded-lg bg-[#0f5a2e] px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:brightness-100 sm:w-auto";

const Field = ({ id, label, error, children }) => (
  <div>
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-semibold text-slate-800 rtl:leading-6"
    >
      {label}
    </label>
    {children}
    {error && (
      <p className="mt-1.5 text-sm text-red-600 rtl:leading-6">{error}</p>
    )}
  </div>
);

const PasswordInput = ({
  id,
  name,
  value,
  onChange,
  placeholder,
  error,
  autoComplete,
  showLabel,
  hideLabel,
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <div dir="ltr" className="relative">
      <input
        id={id}
        name={name}
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`${inputClass(error)} pr-11 rtl:text-end`}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? hideLabel : showLabel}
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-lg text-slate-500 transition-colors duration-300 hover:text-[#0f5a2e]"
      >
        {visible ? <FiEyeOff /> : <FiEye />}
      </button>
    </div>
  );
};

const Card = ({ title, tag, children }) => (
  <section className="rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(0,0,0,0.06)] sm:p-6">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-bold text-slate-900 rtl:leading-8 sm:text-xl">
        {title}
      </h2>
      {tag}
    </div>
    {children}
  </section>
);

const emptyPasswords = { current: "", next: "", confirm: "" };

const Settings = () => {
  const { t } = useTranslation();
  const toast = useToast();
  const { user, updateProfile, changePassword } = useAuth();

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState(emptyPasswords);
  const [passwordErrors, setPasswordErrors] = useState({});
  const [savingPassword, setSavingPassword] = useState(false);

  const dirty =
    profile.name.trim() !== (user?.name || "") ||
    profile.email.trim().toLowerCase() !== (user?.email || "");

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    setProfileErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
    setPasswordErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!profile.name.trim()) next.name = "name";
    if (!/^\S+@\S+\.\S+$/.test(profile.email.trim())) next.email = "email";
    setProfileErrors(next);
    if (Object.keys(next).length > 0) return;

    setSavingProfile(true);
    try {
      const updated = await updateProfile(profile);
      setProfile({ name: updated.name, email: updated.email });
      toast.success(t("admin.settings.profile.saved"));
    } catch (error) {
      if (error.code === "emailTaken") {
        setProfileErrors({ email: "emailTaken" });
      } else {
        toast.error(t("admin.settings.errors.generic"));
      }
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!passwords.current) next.current = "currentRequired";
    if (passwords.next.length < 6) next.next = "password";
    if (passwords.confirm !== passwords.next) next.confirm = "mismatch";
    setPasswordErrors(next);
    if (Object.keys(next).length > 0) return;

    setSavingPassword(true);
    try {
      await changePassword({
        currentPassword: passwords.current,
        newPassword: passwords.next,
      });
      setPasswords(emptyPasswords);
      toast.success(t("admin.settings.password.updated"));
    } catch (error) {
      if (error.code === "wrongPassword") {
        setPasswordErrors({ current: "wrongPassword" });
      } else {
        toast.error(t("admin.settings.errors.generic"));
      }
    } finally {
      setSavingPassword(false);
    }
  };

  const profileMessage = (field) =>
    profileErrors[field] ? t(`admin.settings.errors.${profileErrors[field]}`) : "";

  const passwordMessage = (field) =>
    passwordErrors[field]
      ? t(`admin.settings.errors.${passwordErrors[field]}`)
      : "";

  const roleTag = (
    <span className="rounded-full bg-[#fef3c7] px-3 py-1 text-xs font-semibold text-[#b45309]">
      {t(`admin.users.roles.${user?.role}`)}
    </span>
  );

  const passwordProps = {
    onChange: handlePasswordChange,
    showLabel: t("admin.settings.password.show"),
    hideLabel: t("admin.settings.password.hide"),
  };

  return (
    <div className="mx-auto flex max-w-[720px] flex-col gap-6">
      <Card title={t("admin.settings.profile.title")} tag={roleTag}>
        <div className="mb-5 flex items-center gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#dcfce7] text-2xl font-bold uppercase text-[#0f5a2e]">
            {user?.name?.trim().charAt(0)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-slate-900">
              {user?.name}
            </p>
            <p dir="ltr" className="truncate text-sm text-slate-500 rtl:text-end">
              {user?.email}
            </p>
          </div>
        </div>

        <form
          noValidate
          onSubmit={handleProfileSubmit}
          className="flex flex-col gap-4"
        >
          <Field
            id="settings-name"
            label={t("admin.settings.profile.name")}
            error={profileMessage("name")}
          >
            <input
              id="settings-name"
              name="name"
              type="text"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder={t("admin.settings.profile.namePlaceholder")}
              autoComplete="name"
              className={inputClass(profileErrors.name)}
            />
          </Field>

          <Field
            id="settings-email"
            label={t("admin.settings.profile.email")}
            error={profileMessage("email")}
          >
            <input
              id="settings-email"
              name="email"
              type="email"
              dir="ltr"
              value={profile.email}
              onChange={handleProfileChange}
              placeholder={t("admin.settings.profile.emailPlaceholder")}
              autoComplete="email"
              className={`${inputClass(profileErrors.email)} rtl:text-end`}
            />
          </Field>

          <div className="flex sm:justify-end">
            <button
              type="submit"
              disabled={!dirty || savingProfile}
              className={buttonClass}
            >
              {t("admin.settings.profile.save")}
            </button>
          </div>
        </form>
      </Card>

      <Card title={t("admin.settings.password.title")}>
        <form
          noValidate
          onSubmit={handlePasswordSubmit}
          className="flex flex-col gap-4"
        >
          <Field
            id="settings-current"
            label={t("admin.settings.password.current")}
            error={passwordMessage("current")}
          >
            <PasswordInput
              {...passwordProps}
              id="settings-current"
              name="current"
              value={passwords.current}
              placeholder={t("admin.settings.password.currentPlaceholder")}
              error={passwordErrors.current}
              autoComplete="current-password"
            />
          </Field>

          <Field
            id="settings-new"
            label={t("admin.settings.password.new")}
            error={passwordMessage("next")}
          >
            <PasswordInput
              {...passwordProps}
              id="settings-new"
              name="next"
              value={passwords.next}
              placeholder={t("admin.settings.password.newPlaceholder")}
              error={passwordErrors.next}
              autoComplete="new-password"
            />
          </Field>

          <Field
            id="settings-confirm"
            label={t("admin.settings.password.confirm")}
            error={passwordMessage("confirm")}
          >
            <PasswordInput
              {...passwordProps}
              id="settings-confirm"
              name="confirm"
              value={passwords.confirm}
              placeholder={t("admin.settings.password.confirmPlaceholder")}
              error={passwordErrors.confirm}
              autoComplete="new-password"
            />
          </Field>

          <div className="flex sm:justify-end">
            <button
              type="submit"
              disabled={savingPassword}
              className={buttonClass}
            >
              {t("admin.settings.password.update")}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Settings;