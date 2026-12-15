import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { FiX } from "react-icons/fi";

const sizes = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-3xl",
};

const Modal = ({ open, onClose, title, children, footer, size = "md" }) => {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(open);
  const [show, setShow] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const timer = setTimeout(() => setShow(true), 20);
      return () => clearTimeout(timer);
    }
    setShow(false);
    const timer = setTimeout(() => setMounted(false), 300);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] overflow-y-auto bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
        show ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        onMouseDown={handleBackdrop}
        className="flex min-h-full items-center justify-center p-4"
      >
        <div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={`w-full ${sizes[size]} rounded-2xl bg-white shadow-2xl outline-none transition-all duration-300 ${
            show ? "translate-y-0 scale-100" : "translate-y-4 scale-95"
          }`}
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
            <h2 className="text-xl font-bold text-slate-900 rtl:leading-8">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("admin.ui.close")}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-xl text-slate-500 transition-colors duration-300 hover:bg-slate-100 hover:text-slate-900"
            >
              <FiX />
            </button>
          </div>

          <div className="px-5 py-5 sm:px-6">{children}</div>

          {footer && (
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 px-5 py-4 sm:px-6">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;