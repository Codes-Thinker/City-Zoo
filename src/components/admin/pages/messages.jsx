import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FiEye,
  FiEyeOff,
  FiTrash2,
  FiMail,
  FiCheckCircle,
} from "react-icons/fi";
import DataTable from "../ui/table";
import Modal from "../ui/modal";
import ConfirmDialog from "../ui/confirmdialog";
import { useToast } from "../ui/usetoast";
import useDir from "../../../i18n/usedir";
import {
  listMessages,
  setMessageRead,
  markAllRead,
  deleteMessage,
} from "../../../services/messagesservice";

const stop = (e) => e.stopPropagation();

// Phones: one compact row per field. Larger screens: separate tiles.
const Info = ({ label, children }) => (
  <div className="flex items-start justify-between gap-4 px-3 py-1.5 sm:block sm:rounded-xl sm:bg-slate-50 sm:p-3.5">
    <dt className="shrink-0 text-xs text-slate-500 sm:text-sm rtl:leading-6">{label}</dt>
    <dd className="min-w-0 text-end text-xs font-semibold text-slate-900 [overflow-wrap:anywhere] rtl:leading-7 sm:mt-0.5 sm:text-start sm:text-base">
      {children}
    </dd>
  </div>
);

const Messages = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const toast = useToast();
  const locale = isRtl ? "ar-u-nu-latn" : "en-US";

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [viewing, setViewing] = useState(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    listMessages().then((data) => {
      if (!active) return;
      setRows(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const dateTime = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    [locale]
  );

  const visible = useMemo(() => {
    if (filter === "unread") return rows.filter((row) => !row.read);
    if (filter === "read") return rows.filter((row) => row.read);
    return rows;
  }, [rows, filter]);

  const unreadCount = rows.filter((row) => !row.read).length;

  const patch = (id, changes) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...changes } : row))
    );
    setViewing((prev) =>
      prev && prev.id === id ? { ...prev, ...changes } : prev
    );
  };

  const closeView = useCallback(() => setViewOpen(false), []);

  const openMessage = async (row) => {
    setViewing(row);
    setViewOpen(true);
    if (row.read) return;
    try {
      await setMessageRead(row.id, true);
      patch(row.id, { read: true });
    } catch {
      toast.error(t("admin.messages.error"));
    }
  };

  const handleMarkUnread = async () => {
    try {
      await setMessageRead(viewing.id, false);
      patch(viewing.id, { read: false });
      setViewOpen(false);
      toast.success(t("admin.messages.markedUnread"));
    } catch {
      toast.error(t("admin.messages.error"));
    }
  };

  const handleMarkAll = async () => {
    try {
      await markAllRead();
      setRows((prev) => prev.map((row) => ({ ...row, read: true })));
      setViewing((prev) => (prev ? { ...prev, read: true } : prev));
      toast.success(t("admin.messages.allMarked"));
    } catch {
      toast.error(t("admin.messages.error"));
    }
  };

  const askDelete = (row) => {
    setViewOpen(false);
    setTarget(row);
  };

  const handleDelete = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await deleteMessage(target.id);
      setRows((prev) => prev.filter((row) => row.id !== target.id));
      toast.success(t("admin.messages.deleted"));
      setTarget(null);
    } catch {
      toast.error(t("admin.messages.error"));
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: "name",
      header: t("admin.messages.columns.name"),
      sortable: true,
      render: (row) => (
        <span className="flex items-center gap-2.5">
          <span
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${
              row.read ? "bg-transparent" : "bg-[#0f5a2e]"
            }`}
          />
          <span className={row.read ? "" : "font-bold text-slate-900"}>
            {row.name}
          </span>
        </span>
      ),
    },
    {
      key: "email",
      hideOnMobile: true,
      header: t("admin.messages.columns.email"),
      render: (row) => <bdi dir="ltr">{row.email}</bdi>,
    },
    {
      key: "subject",
      header: t("admin.messages.columns.subject"),
      render: (row) => (
        <span
          className={`block max-w-[90px] sm:max-w-[240px] truncate ${
            row.read ? "" : "font-semibold text-slate-900"
          }`}
        >
          {row.subject || row.message}
        </span>
      ),
    },
    {
      key: "createdAt",
      hideOnMobile: true,
      header: t("admin.messages.columns.date"),
      sortable: true,
      render: (row) => (
        <bdi dir="ltr">{dateTime.format(new Date(row.createdAt))}</bdi>
      ),
    },
    {
      key: "read",
      hideOnMobile: true,
      header: t("admin.messages.columns.status"),
      render: (row) => (
        <span
          className={`inline-flex rounded-full px-3.5 py-1 text-sm font-semibold ${
            row.read
              ? "bg-slate-100 text-slate-600"
              : "bg-[#dcfce7] text-[#0f5a2e]"
          }`}
        >
          {t(row.read ? "admin.messages.status.read" : "admin.messages.status.new")}
        </span>
      ),
    },
    {
      key: "actions",
      header: t("admin.messages.columns.actions"),
      render: (row) => (
        <div
          onClick={stop}
          onKeyDown={stop}
          className="flex items-center gap-1"
        >
          <button
            type="button"
            onClick={() => openMessage(row)}
            aria-label={t("admin.messages.view")}
            title={t("admin.messages.view")}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-lg text-slate-600 transition-colors duration-300 hover:bg-[#f0fdf4] hover:text-[#0f5a2e]"
          >
            <FiEye />
          </button>
          <button
            type="button"
            onClick={() => askDelete(row)}
            aria-label={t("admin.messages.delete")}
            title={t("admin.messages.delete")}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-lg text-slate-600 transition-colors duration-300 hover:bg-red-50 hover:text-red-700"
          >
            <FiTrash2 />
          </button>
        </div>
      ),
    },
  ];

  const replyHref = viewing
    ? `mailto:${viewing.email}${
        viewing.subject
          ? `?subject=${encodeURIComponent(`Re: ${viewing.subject}`)}`
          : ""
      }`
    : "#";

  return (
    <>
      <DataTable
        columns={columns}
        rows={visible}
        loading={loading}
        searchKeys={["name", "email", "subject", "message"]}
        pageSize={8}
        emptyText={t("admin.messages.empty")}
        onRowClick={openMessage}
        toolbar={
          <>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label={t("admin.messages.columns.status")}
              className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-[#0f5a2e] focus:ring-2 focus:ring-[#0f5a2e]/20"
            >
              <option value="all">{t("admin.messages.filters.all")}</option>
              <option value="unread">
                {t("admin.messages.filters.unread")}
              </option>
              <option value="read">{t("admin.messages.filters.read")}</option>
            </select>
            <button
              type="button"
              onClick={handleMarkAll}
              disabled={unreadCount === 0}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#0f5a2e] px-4 text-sm font-semibold text-[#0f5a2e] transition-colors duration-300 hover:bg-[#0f5a2e] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-[#0f5a2e]"
            >
              <FiCheckCircle className="text-lg" />
              {t("admin.messages.markAllRead")}
            </button>
          </>
        }
      />

      {viewing && (
        <Modal
          open={viewOpen}
          onClose={closeView}
          title={viewing.subject || t("admin.messages.noSubject")}
          size="lg"
          footer={
            <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:justify-end">
              <button
                type="button"
                onClick={() => askDelete(viewing)}
                className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-red-300 px-3 text-sm font-semibold text-red-700 transition-colors duration-300 hover:bg-red-50"
              >
                <FiTrash2 className="text-lg" />
                {t("admin.messages.delete")}
              </button>
              <button
                type="button"
                onClick={handleMarkUnread}
                className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-700 transition-colors duration-300 hover:bg-slate-100"
              >
                <FiEyeOff className="text-lg" />
                {t("admin.messages.markUnread")}
              </button>
              <a
                href={replyHref}
                className="order-first col-span-2 flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0f5a2e] px-5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110 sm:order-last"
              >
                <FiMail className="text-lg" />
                {t("admin.messages.detail.reply")}
              </a>
            </div>
          }
        >
          <dl className="divide-y divide-slate-200 rounded-xl bg-slate-50 sm:grid sm:grid-cols-2 sm:gap-3 sm:divide-y-0 sm:bg-transparent">
            <Info label={t("admin.messages.detail.from")}>{viewing.name}</Info>
            <Info label={t("admin.messages.detail.email")}>
              <bdi dir="ltr">{viewing.email}</bdi>
            </Info>
            {viewing.phone && (
              <Info label={t("admin.messages.detail.phone")}>
                <bdi dir="ltr">{viewing.phone}</bdi>
              </Info>
            )}
            {viewing.topic && (
              <Info label={t("admin.messages.detail.topic")}>
                {t(`admin.messages.topics.${viewing.topic}`)}
              </Info>
            )}
            <Info label={t("admin.messages.detail.received")}>
              <bdi dir="ltr">
                {dateTime.format(new Date(viewing.createdAt))}
              </bdi>
            </Info>
          </dl>

          <div className="mt-4">
            <p className="mb-2 text-sm font-semibold text-slate-500 rtl:leading-6">
              {t("admin.messages.detail.message")}
            </p>
            <p className="max-h-[30dvh] overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 p-3 text-[13px] leading-5 text-slate-800 rtl:leading-7 sm:max-h-none sm:p-4 sm:text-base sm:leading-7">
              {viewing.message}
            </p>
          </div>
        </Modal>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title={t("admin.messages.deleteTitle")}
        text={t("admin.messages.deleteText", { name: target?.name })}
        confirmLabel={t("admin.ui.delete")}
        loading={deleting}
        onCancel={() => setTarget(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default Messages;