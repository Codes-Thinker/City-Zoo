import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import DataTable from "../ui/table";
import ConfirmDialog from "../ui/confirmdialog";
import { useToast } from "../ui/usetoast";
import useDir from "../../../i18n/usedir";
import { ROUTES, eventEdit } from "../../../app/routes";
import {
  listEvents,
  setEventActive,
  deleteEvent,
} from "../../../services/eventsservice";

const CATEGORIES = ["shows", "encounters", "carnivals"];

const CATEGORY_CLASSES = {
  shows: "bg-[#dbeafe] text-[#1d4ed8]",
  encounters: "bg-[#dcfce7] text-[#0f5a2e]",
  carnivals: "bg-[#fef3c7] text-[#b45309]",
};

const stop = (e) => e.stopPropagation();

const AdminEvents = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const toast = useToast();
  const navigate = useNavigate();
  const locale = isRtl ? "ar-u-nu-latn" : "en-US";

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    listEvents().then((data) => {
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
    () =>
      filter === "all" ? rows : rows.filter((row) => row.category === filter),
    [rows, filter]
  );

  const openForm = (path) => navigate(path, { replace: true });

  const displayTitle = (row) => (isRtl ? row.titleAr : row.titleEn);

  const handleToggle = async (row) => {
    const next = !row.active;
    try {
      await setEventActive(row.id, next);
      setRows((prev) =>
        prev.map((item) =>
          item.id === row.id ? { ...item, active: next } : item
        )
      );
      toast.success(t("admin.events.statusUpdated"));
    } catch {
      toast.error(t("admin.events.error"));
    }
  };

  const handleDelete = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await deleteEvent(target.id);
      setRows((prev) => prev.filter((item) => item.id !== target.id));
      toast.success(t("admin.events.deleted"));
      setTarget(null);
    } catch {
      toast.error(t("admin.events.error"));
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: "image",
      header: t("admin.events.columns.photo"),
      render: (row) => (
        <span className="block h-12 w-12 overflow-hidden rounded-lg bg-slate-100">
          <img
            src={row.image}
            alt={displayTitle(row)}
            className="h-full w-full object-cover"
          />
        </span>
      ),
    },
    {
      key: "titleEn",
      header: t("admin.events.columns.title"),
      sortable: true,
      render: (row) => (
        <span className="block max-w-[80px] sm:max-w-[260px] truncate font-semibold text-slate-900">
          {displayTitle(row)}
        </span>
      ),
    },
    {
      key: "category",
      hideOnMobile: true,
      header: t("admin.events.columns.category"),
      render: (row) => (
        <span
          className={`inline-flex whitespace-nowrap rounded-full px-3.5 py-1 text-sm font-semibold ${
            CATEGORY_CLASSES[row.category]
          }`}
        >
          {t(`admin.events.categories.${row.category}`)}
        </span>
      ),
    },
    {
      key: "date",
      hideOnMobile: true,
      header: t("admin.events.columns.date"),
      sortable: true,
      render: (row) => (
        <bdi dir="ltr">{dateFormat.format(new Date(`${row.date}T00:00:00`))}</bdi>
      ),
    },
    {
      key: "active",
      header: t("admin.events.columns.status"),
      render: (row) => (
        <div onClick={stop} onKeyDown={stop} className="flex items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={row.active}
            aria-label={t("admin.events.toggleLabel")}
            onClick={() => handleToggle(row)}
            className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-300 ${
              row.active ? "bg-[#0f5a2e]" : "bg-slate-300"
            }`}
          >
            <span
              className={`absolute start-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${
                row.active ? "translate-x-5 rtl:-translate-x-5" : ""
              }`}
            />
          </button>
          <span className="hidden text-sm font-medium text-slate-600 rtl:leading-6 sm:inline">
            {t(
              row.active
                ? "admin.events.status.active"
                : "admin.events.status.hidden"
            )}
          </span>
        </div>
      ),
    },
    {
      key: "actions",
      header: t("admin.events.columns.actions"),
      render: (row) => (
        <div onClick={stop} onKeyDown={stop} className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => openForm(eventEdit(row.id))}
            aria-label={t("admin.events.edit")}
            title={t("admin.events.edit")}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-lg text-slate-600 transition-colors duration-300 hover:bg-[#f0fdf4] hover:text-[#0f5a2e]"
          >
            <FiEdit2 />
          </button>
          <button
            type="button"
            onClick={() => setTarget(row)}
            aria-label={t("admin.events.delete")}
            title={t("admin.events.delete")}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-lg text-slate-600 transition-colors duration-300 hover:bg-red-50 hover:text-red-700"
          >
            <FiTrash2 />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        rows={visible}
        loading={loading}
        searchKeys={["titleEn", "titleAr", "subtitleEn", "subtitleAr"]}
        pageSize={8}
        emptyText={t("admin.events.empty")}
        onRowClick={(row) => openForm(eventEdit(row.id))}
        toolbar={
          <>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label={t("admin.events.columns.category")}
              className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-[#0f5a2e] focus:ring-2 focus:ring-[#0f5a2e]/20"
            >
              <option value="all">{t("admin.events.allCategories")}</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {t(`admin.events.categories.${category}`)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => openForm(ROUTES.admin.eventNew)}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#0f5a2e] px-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              <FiPlus className="text-lg" />
              {t("admin.events.add")}
            </button>
          </>
        }
      />

      <ConfirmDialog
        open={Boolean(target)}
        title={t("admin.events.deleteTitle")}
        text={t("admin.events.deleteText", {
          name: target ? displayTitle(target) : "",
        })}
        confirmLabel={t("admin.ui.delete")}
        loading={deleting}
        onCancel={() => setTarget(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default AdminEvents;