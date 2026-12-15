import { useTranslation } from "react-i18next";
import { FiAlertTriangle } from "react-icons/fi";
import Modal from "./modal";

const ConfirmDialog = ({
  open,
  title,
  text,
  confirmLabel,
  cancelLabel,
  danger = true,
  loading = false,
  onConfirm,
  onCancel,
}) => {
  const { t } = useTranslation();

  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="h-10 cursor-pointer rounded-lg border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition-colors duration-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {cancelLabel || t("admin.ui.cancel")}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`h-10 cursor-pointer rounded-lg px-5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 ${
              danger ? "bg-red-600" : "bg-[#0f5a2e]"
            }`}
          >
            {confirmLabel || t("admin.ui.confirm")}
          </button>
        </>
      }
    >
      <div className="flex items-start gap-4">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl ${
            danger ? "bg-red-100 text-red-600" : "bg-[#dcfce7] text-[#0f5a2e]"
          }`}
        >
          <FiAlertTriangle />
        </span>
        <p className="text-base leading-7 text-slate-600 rtl:leading-8">
          {text}
        </p>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;