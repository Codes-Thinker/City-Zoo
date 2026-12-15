import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiEye, FiTrash2 } from "react-icons/fi";
import DataTable from "../ui/table";
import ConfirmDialog from "../ui/confirmdialog";
import { useToast } from "../ui/usetoast";
import { bookingDetail } from "../../../app/routes";
import {
  listBookings,
  updateBookingStatus,
  deleteBooking,
} from "../../../services/bookingsservice";

const STATUSES = ["booked", "pending", "cancelled"];

const STATUS_CLASSES = {
  booked: "bg-[#dcfce7] text-[#0f5a2e]",
  pending: "bg-[#fef3c7] text-[#b45309]",
  cancelled: "bg-red-100 text-red-700",
};

const stop = (e) => e.stopPropagation();

const Bookings = () => {
  const { t } = useTranslation();
  const toast = useToast();
  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    listBookings().then((data) => {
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
      filter === "all" ? rows : rows.filter((row) => row.status === filter),
    [rows, filter]
  );

  const money = (value) =>
    `${value.toLocaleString("en-US")} ${t("admin.overview.currency")}`;

  const openBooking = (row) =>
    navigate(bookingDetail(row.id), { replace: true });

  const handleStatus = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      setRows((prev) =>
        prev.map((row) => (row.id === id ? { ...row, status } : row))
      );
      toast.success(t("admin.bookings.statusUpdated"));
    } catch {
      toast.error(t("admin.bookings.error"));
    }
  };

  const handleDelete = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await deleteBooking(target.id);
      setRows((prev) => prev.filter((row) => row.id !== target.id));
      toast.success(t("admin.bookings.deleted"));
      setTarget(null);
    } catch {
      toast.error(t("admin.bookings.error"));
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: "name",
      header: t("admin.bookings.columns.name"),
      sortable: true,
    },
    {
      key: "email",
      hideOnMobile: true,
      header: t("admin.bookings.columns.email"),
      render: (row) => <bdi dir="ltr">{row.email}</bdi>,
    },
    {
      key: "date",
      hideOnMobile: true,
      header: t("admin.bookings.columns.visitDate"),
      sortable: true,
      render: (row) => <bdi dir="ltr">{row.date}</bdi>,
    },
    {
      key: "tickets",
      hideOnMobile: true,
      header: t("admin.bookings.columns.tickets"),
      sortable: true,
      render: (row) => <bdi dir="ltr">{row.tickets}</bdi>,
    },
    {
      key: "type",
      hideOnMobile: true,
      header: t("admin.bookings.columns.type"),
      render: (row) => t(`admin.overview.types.${row.type}`),
    },
    {
      key: "amount",
      hideOnMobile: true,
      header: t("admin.bookings.columns.amount"),
      sortable: true,
      render: (row) => <bdi dir="ltr">{money(row.amount)}</bdi>,
    },
    {
      key: "status",
      header: t("admin.bookings.columns.status"),
      render: (row) => (
        <div onClick={stop} onKeyDown={stop}>
          <select
            value={row.status}
            onChange={(e) => handleStatus(row.id, e.target.value)}
            aria-label={t("admin.bookings.columns.status")}
            className={`cursor-pointer rounded-full py-1 ps-3.5 pe-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#0f5a2e]/30 ${
              STATUS_CLASSES[row.status]
            }`}
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {t(`admin.overview.status.${status}`)}
              </option>
            ))}
          </select>
        </div>
      ),
    },
    {
      key: "actions",
      header: t("admin.bookings.columns.actions"),
      render: (row) => (
        <div
          onClick={stop}
          onKeyDown={stop}
          className="flex items-center gap-1"
        >
          <button
            type="button"
            onClick={() => openBooking(row)}
            aria-label={t("admin.bookings.view")}
            title={t("admin.bookings.view")}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-lg text-slate-600 transition-colors duration-300 hover:bg-[#f0fdf4] hover:text-[#0f5a2e]"
          >
            <FiEye />
          </button>
          <button
            type="button"
            onClick={() => setTarget(row)}
            aria-label={t("admin.bookings.delete")}
            title={t("admin.bookings.delete")}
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
        searchKeys={["name", "email", "date"]}
        pageSize={8}
        emptyText={t("admin.bookings.empty")}
        onRowClick={openBooking}
        toolbar={
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label={t("admin.bookings.columns.status")}
            className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-[#0f5a2e] focus:ring-2 focus:ring-[#0f5a2e]/20"
          >
            <option value="all">{t("admin.bookings.allStatuses")}</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {t(`admin.overview.status.${status}`)}
              </option>
            ))}
          </select>
        }
      />

      <ConfirmDialog
        open={Boolean(target)}
        title={t("admin.bookings.deleteTitle")}
        text={t("admin.bookings.deleteText", { name: target?.name })}
        confirmLabel={t("admin.ui.delete")}
        loading={deleting}
        onCancel={() => setTarget(null)}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default Bookings;