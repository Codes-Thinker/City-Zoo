import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import DataTable from "../ui/table";
import ConfirmDialog from "../ui/confirmdialog";
import { useToast } from "../ui/usetoast";
import useDir from "../../../i18n/usedir";
import { ROUTES, animalEdit } from "../../../app/routes";
import {
  listAnimals,
  setAnimalActive,
  deleteAnimal,
} from "../../../services/animalsservice";

const TYPES = ["wild", "farm"];

const TYPE_CLASSES = {
  wild: "bg-[#dcfce7] text-[#0f5a2e]",
  farm: "bg-[#fef3c7] text-[#b45309]",
};

const stop = (e) => e.stopPropagation();

const Animals = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const toast = useToast();
  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    listAnimals().then((data) => {
      if (!active) return;
      setRows(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(
    () =>
      filter === "all" ? rows : rows.filter((row) => row.type === filter),
    [rows, filter]
  );

  const openForm = (path) => navigate(path, { replace: true });

  const handleToggle = async (row) => {
    const next = !row.active;
    try {
      await setAnimalActive(row.id, next);
      setRows((prev) =>
        prev.map((item) =>
          item.id === row.id ? { ...item, active: next } : item
        )
      );
      toast.success(t("admin.animals.statusUpdated"));
    } catch {
      toast.error(t("admin.animals.error"));
    }
  };

  const handleDelete = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await deleteAnimal(target.id);
      setRows((prev) => prev.filter((item) => item.id !== target.id));
      toast.success(t("admin.animals.deleted"));
      setTarget(null);
    } catch {
      toast.error(t("admin.animals.error"));
    } finally {
      setDeleting(false);
    }
  };

  const displayName = (row) => (isRtl ? row.nameAr : row.nameEn);

  const columns = [
    {
      key: "image",
      header: t("admin.animals.columns.photo"),
      render: (row) => (
        <span className="block h-12 w-12 overflow-hidden rounded-lg bg-slate-100">
          <img
            src={row.image}
            alt={displayName(row)}
            className="h-full w-full object-cover"
          />
        </span>
      ),
    },
    {
      key: "nameEn",
      header: t("admin.animals.columns.name"),
      sortable: true,
      render: (row) => (
        <span className="font-semibold text-slate-900">{displayName(row)}</span>
      ),
    },
    {
      key: "type",
      hideOnMobile: true,
      header: t("admin.animals.columns.type"),
      render: (row) => (
        <span
          className={`inline-flex rounded-full px-3.5 py-1 text-sm font-semibold ${
            TYPE_CLASSES[row.type]
          }`}
        >
          {t(`admin.animals.types.${row.type}`)}
        </span>
      ),
    },
    {
      key: "price",
      hideOnMobile: true,
      header: t("admin.animals.columns.price"),
      sortable: true,
      render: (row) => <bdi dir="ltr">${row.price.toLocaleString("en-US")}</bdi>,
    },
    {
      key: "active",
      header: t("admin.animals.columns.status"),
      render: (row) => (
        <div onClick={stop} onKeyDown={stop} className="flex items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={row.active}
            aria-label={t("admin.animals.toggleLabel")}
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
            {t(row.active ? "admin.animals.status.active" : "admin.animals.status.hidden")}
          </span>
        </div>
      ),
    },
    {
      key: "actions",
      header: t("admin.animals.columns.actions"),
      render: (row) => (
        <div onClick={stop} onKeyDown={stop} className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => openForm(animalEdit(row.id))}
            aria-label={t("admin.animals.edit")}
            title={t("admin.animals.edit")}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-lg text-slate-600 transition-colors duration-300 hover:bg-[#f0fdf4] hover:text-[#0f5a2e]"
          >
            <FiEdit2 />
          </button>
          <button
            type="button"
            onClick={() => setTarget(row)}
            aria-label={t("admin.animals.delete")}
            title={t("admin.animals.delete")}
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
        searchKeys={["nameEn", "nameAr", "type"]}
        pageSize={8}
        emptyText={t("admin.animals.empty")}
        onRowClick={(row) => openForm(animalEdit(row.id))}
        toolbar={
          <>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label={t("admin.animals.columns.type")}
              className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-[#0f5a2e] focus:ring-2 focus:ring-[#0f5a2e]/20"
            >
              <option value="all">{t("admin.animals.allTypes")}</option>
              {TYPES.map((type) => (
                <option key={type} value={type}>
                  {t(`admin.animals.types.${type}`)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => openForm(ROUTES.admin.animalNew)}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#0f5a2e] px-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              <FiPlus className="text-lg" />
              {t("admin.animals.add")}
            </button>
          </>
        }
      />

      <ConfirmDialog
        open={Boolean(target)}
        title={t("admin.animals.deleteTitle")}
        text={t("admin.animals.deleteText", {
          name: target ? displayName(target) : "",
        })}
        confirmLabel={t("admin.ui.delete")}
        loading={deleting}
        onCancel={() => setTarget(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default Animals;