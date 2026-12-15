import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiArrowLeft, FiTrash2 } from "react-icons/fi";
import ConfirmDialog from "../ui/confirmdialog";
import { useToast } from "../ui/usetoast";
import useDir from "../../../i18n/usedir";
import { ROUTES } from "../../../app/routes";
import {
  getBooking,
  updateBookingStatus,
  deleteBooking,
} from "../../../services/bookingsservice";

const STATUSES = ["booked", "pending", "cancelled"];

const STATUS_CLASSES = {
  booked: "bg-[#dcfce7] text-[#0f5a2e]",
  pending: "bg-[#fef3c7] text-[#b45309]",
  cancelled: "bg-red-100 text-red-700",
};

const Field = ({ label, children }) => (
  <div className="rounded-xl bg-slate-50 p-4">
    <p className="text-sm text-slate-500 rtl:leading-6">{label}</p>
    <div className="mt-1 break-words text-base font-semibold text-slate-900 rtl:leading-7">
      {children}
    </div>
  </div>
);

const BookingDetail = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const toast = useToast();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    getBooking(id).then((data) => {
      if (!active) return;
      setBooking(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  const handleStatus = async (status) => {
    try {
      const updated = await updateBookingStatus(booking.id, status);
      setBooking(updated);
      toast.success(t("admin.bookings.statusUpdated"));
    } catch {
      toast.error(t("admin.bookings.error"));
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteBooking(booking.id);
      toast.success(t("admin.bookings.deleted"));
      navigate(ROUTES.admin.bookings, { replace: true });
    } catch {
      toast.error(t("admin.bookings.error"));
      setDeleting(false);
    }
  };

  const back = (
    <Link
      to={ROUTES.admin.bookings}
      replace
      className="mb-5 inline-flex items-center gap-2 text-base font-semibold text-[#0f5a2e] hover:underline"
    >
      <FiArrowLeft className="rtl:-scale-x-100" />
      {t("admin.bookings.detail.back")}
    </Link>
  );

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-[#0b6a35]" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div>
        {back}
        <p className="rounded-2xl bg-white p-10 text-center text-base text-slate-500 shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
          {t("admin.bookings.detail.notFound")}
        </p>
      </div>
    );
  }

  const locale = isRtl ? "ar-u-nu-latn" : "en-US";
  const created = new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(booking.createdAt));

  return (
    <div>
      {back}

      <section className="rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(0,0,0,0.06)] sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900 rtl:leading-8 sm:text-xl">
            {t("admin.bookings.detail.title")}
          </h2>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-red-300 px-4 text-sm font-semibold text-red-700 transition-colors duration-300 hover:bg-red-50"
          >
            <FiTrash2 className="text-lg" />
            {t("admin.bookings.delete")}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label={t("admin.bookings.columns.name")}>{booking.name}</Field>
          <Field label={t("admin.bookings.columns.email")}>
            <bdi dir="ltr">{booking.email}</bdi>
          </Field>
          <Field label={t("admin.bookings.columns.visitDate")}>
            <bdi dir="ltr">{booking.date}</bdi>
          </Field>
          <Field label={t("admin.bookings.columns.tickets")}>
            <bdi dir="ltr">{booking.tickets}</bdi>
          </Field>
          <Field label={t("admin.bookings.columns.type")}>
            {t(`admin.overview.types.${booking.type}`)}
          </Field>
          <Field label={t("admin.bookings.columns.amount")}>
            <bdi dir="ltr">
              {booking.amount.toLocaleString("en-US")}{" "}
              {t("admin.overview.currency")}
            </bdi>
          </Field>
          <Field label={t("admin.bookings.columns.status")}>
            <select
              value={booking.status}
              onChange={(e) => handleStatus(e.target.value)}
              className={`cursor-pointer rounded-full py-1 ps-3.5 pe-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#0f5a2e]/30 ${
                STATUS_CLASSES[booking.status]
              }`}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {t(`admin.overview.status.${status}`)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t("admin.bookings.detail.createdAt")}>
            <bdi dir="ltr">{created}</bdi>
          </Field>
          <Field label={t("admin.bookings.detail.id")}>
            <bdi dir="ltr" className="text-sm">
              {booking.id}
            </bdi>
          </Field>
        </div>
      </section>

      <ConfirmDialog
        open={confirmOpen}
        title={t("admin.bookings.deleteTitle")}
        text={t("admin.bookings.deleteText", { name: booking.name })}
        confirmLabel={t("admin.ui.delete")}
        loading={deleting}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default BookingDetail;