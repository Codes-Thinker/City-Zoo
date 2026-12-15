import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiTrash2, FiPlus } from "react-icons/fi";
import DataTable from "../ui/table";
import Modal from "../ui/modal";
import ConfirmDialog from "../ui/confirmdialog";
import { useToast } from "../ui/usetoast";
import useDir from "../../../i18n/usedir";
import { useAuth } from "../../../context/useauth";
import {
  listUsers,
  createUser,
  updateUserRole,
  deleteUser,
} from "../../../services/usersservice";

const ROLES = ["admin", "visitor"];

const ROLE_CLASSES = {
  admin: "bg-[#dcfce7] text-[#0f5a2e]",
  visitor: "bg-slate-100 text-slate-700",
};

const emptyForm = { name: "", email: "", password: "", role: "visitor" };

const stop = (e) => e.stopPropagation();

const inputClass = (error) =>
  `h-11 w-full rounded-lg border bg-white px-3.5 text-base text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:ring-2 ${
    error
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
      : "border-slate-300 focus:border-[#0f5a2e] focus:ring-[#0f5a2e]/25"
  }`;

const FormField = ({ id, label, error, children }) => (
  <div>
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-semibold text-slate-800 rtl:leading-6"
    >
      {label}
    </label>
    {children}
    {error && <p className="mt-1.5 text-sm text-red-600 rtl:leading-6">{error}</p>}
  </div>
);

const Users = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const toast = useToast();
  const { user: me } = useAuth();
  const locale = isRtl ? "ar-u-nu-latn" : "en-US";

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    listUsers().then((data) => {
      if (!active) return;
      setRows(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const dateFormat = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    [locale]
  );

  const visible = useMemo(
    () => (filter === "all" ? rows : rows.filter((row) => row.role === filter)),
    [rows, filter]
  );

  const failText = (error) =>
    t(
      error?.code === "lastAdmin"
        ? "admin.users.errors.lastAdmin"
        : "admin.users.errors.generic"
    );

  const handleRole = async (row, role) => {
    try {
      const updated = await updateUserRole(row.id, role);
      setRows((prev) => prev.map((item) => (item.id === row.id ? updated : item)));
      toast.success(t("admin.users.roleUpdated"));
    } catch (error) {
      toast.error(failText(error));
    }
  };

  const handleDelete = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await deleteUser(target.id);
      setRows((prev) => prev.filter((item) => item.id !== target.id));
      toast.success(t("admin.users.deleted"));
      setTarget(null);
    } catch (error) {
      toast.error(failText(error));
    } finally {
      setDeleting(false);
    }
  };

  const openAdd = () => {
    setForm(emptyForm);
    setErrors({});
    setAddOpen(true);
  };

  const closeAdd = () => {
    if (!submitting) setAddOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "name";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "email";
    if (form.password.length < 6) next.password = "password";
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const created = await createUser(form);
      setRows((prev) => [created, ...prev]);
      setAddOpen(false);
      toast.success(t("admin.users.created"));
    } catch (error) {
      if (error.code === "emailTaken") {
        setErrors({ email: "emailTaken" });
      } else {
        toast.error(t("admin.users.errors.generic"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const message = (field) =>
    errors[field] ? t(`admin.users.errors.${errors[field]}`) : "";

  const columns = [
    {
      key: "name",
      header: t("admin.users.columns.name"),
      sortable: true,
      render: (row) => (
        <span className="flex items-center gap-3">
          <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#dcfce7] sm:flex text-sm font-bold uppercase text-[#0f5a2e]">
            {row.name.trim().charAt(0)}
          </span>
          <span className="max-w-[110px] truncate font-semibold text-slate-900 sm:max-w-none">
            {row.name}
          </span>
          {row.id === me?.id && (
            <span className="hidden rounded-full bg-[#fef3c7] px-2.5 py-0.5 sm:inline text-xs font-semibold text-[#b45309]">
              {t("admin.users.you")}
            </span>
          )}
        </span>
      ),
    },
    {
      key: "email",
      hideOnMobile: true,
      header: t("admin.users.columns.email"),
      sortable: true,
      render: (row) => <bdi dir="ltr">{row.email}</bdi>,
    },
    {
      key: "role",
      header: t("admin.users.columns.role"),
      render: (row) => {
        const self = row.id === me?.id;
        return (
          <div onClick={stop} onKeyDown={stop}>
            <select
              value={row.role}
              disabled={self}
              onChange={(e) => handleRole(row, e.target.value)}
              aria-label={t("admin.users.columns.role")}
              title={self ? t("admin.users.cannotChangeSelf") : undefined}
              className={`cursor-pointer rounded-full py-1.5 ps-3.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#0f5a2e]/30 disabled:cursor-not-allowed disabled:opacity-70 ${
                ROLE_CLASSES[row.role]
              }`}
            >
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {t(`admin.users.roles.${role}`)}
                </option>
              ))}
            </select>
          </div>
        );
      },
    },
    {
      key: "createdAt",
      hideOnMobile: true,
      header: t("admin.users.columns.joined"),
      sortable: true,
      render: (row) => (
        <bdi dir="ltr">{dateFormat.format(new Date(row.createdAt))}</bdi>
      ),
    },
    {
      key: "actions",
      header: t("admin.users.columns.actions"),
      render: (row) => {
        const self = row.id === me?.id;
        return (
          <div onClick={stop} onKeyDown={stop}>
            <button
              type="button"
              onClick={() => setTarget(row)}
              disabled={self}
              aria-label={t("admin.users.delete")}
              title={
                self ? t("admin.users.cannotDeleteSelf") : t("admin.users.delete")
              }
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-lg text-slate-600 transition-colors duration-300 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-600"
            >
              <FiTrash2 />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        rows={visible}
        loading={loading}
        searchKeys={["name", "email"]}
        pageSize={8}
        emptyText={t("admin.users.empty")}
        toolbar={
          <>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label={t("admin.users.columns.role")}
              className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-[#0f5a2e] focus:ring-2 focus:ring-[#0f5a2e]/20"
            >
              <option value="all">{t("admin.users.allRoles")}</option>
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {t(`admin.users.roles.${role}`)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={openAdd}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#0f5a2e] px-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              <FiPlus className="text-lg" />
              {t("admin.users.add")}
            </button>
          </>
        }
      />

      <Modal
        open={addOpen}
        onClose={closeAdd}
        title={t("admin.users.form.title")}
        footer={
          <>
            <button
              type="button"
              onClick={closeAdd}
              disabled={submitting}
              className="h-10 cursor-pointer rounded-lg border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition-colors duration-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t("admin.ui.cancel")}
            </button>
            <button
              type="submit"
              form="add-user-form"
              disabled={submitting}
              className="h-10 cursor-pointer rounded-lg bg-[#0f5a2e] px-5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t("admin.users.form.submit")}
            </button>
          </>
        }
      >
        <form
          id="add-user-form"
          noValidate
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <FormField
            id="user-name"
            label={t("admin.users.form.name")}
            error={message("name")}
          >
            <input
              id="user-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder={t("admin.users.form.namePlaceholder")}
              autoComplete="off"
              className={inputClass(errors.name)}
            />
          </FormField>

          <FormField
            id="user-email"
            label={t("admin.users.form.email")}
            error={message("email")}
          >
            <input
              id="user-email"
              name="email"
              type="email"
              dir="ltr"
              value={form.email}
              onChange={handleChange}
              placeholder={t("admin.users.form.emailPlaceholder")}
              autoComplete="off"
              className={`${inputClass(errors.email)} rtl:text-end`}
            />
          </FormField>

          <FormField
            id="user-password"
            label={t("admin.users.form.password")}
            error={message("password")}
          >
            <input
              id="user-password"
              name="password"
              type="password"
              dir="ltr"
              value={form.password}
              onChange={handleChange}
              placeholder={t("admin.users.form.passwordPlaceholder")}
              autoComplete="new-password"
              className={`${inputClass(errors.password)} rtl:text-end`}
            />
          </FormField>

          <div>
            <p className="mb-1.5 text-sm font-semibold text-slate-800 rtl:leading-6">
              {t("admin.users.form.role")}
            </p>
            <div
              role="radiogroup"
              aria-label={t("admin.users.form.role")}
              className="grid grid-cols-2 gap-2"
            >
              {ROLES.map((role) => {
                const selected = form.role === role;
                return (
                  <button
                    key={role}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setForm((prev) => ({ ...prev, role }))}
                    className={`h-10 cursor-pointer rounded-lg border text-sm font-semibold transition-colors duration-300 ${
                      selected
                        ? "border-[#0f5a2e] bg-[#0f5a2e] text-white"
                        : "border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {t(`admin.users.roles.${role}`)}
                  </button>
                );
              })}
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(target)}
        title={t("admin.users.deleteTitle")}
        text={t("admin.users.deleteText", { name: target?.name })}
        confirmLabel={t("admin.ui.delete")}
        loading={deleting}
        onCancel={() => setTarget(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default Users;