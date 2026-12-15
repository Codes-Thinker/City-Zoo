import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { FiMapPin, FiTool, FiZap, FiX } from "react-icons/fi";
import { LuUtensils } from "react-icons/lu";

const details = [
  { key: "habitat", icon: FiMapPin },
  { key: "diet", icon: LuUtensils },
  { key: "use", icon: FiTool },
  { key: "skill", icon: FiZap },
];

const AnimalModal = ({ animal, onClose }) => {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(null);
  const [show, setShow] = useState(false);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (animal) {
      setCurrent(animal);
      const timer = setTimeout(() => setShow(true), 20);
      return () => clearTimeout(timer);
    }
    setShow(false);
    const timer = setTimeout(() => setCurrent(null), 300);
    return () => clearTimeout(timer);
  }, [animal]);

  useEffect(() => {
    if (!animal) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [animal, onClose]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!current || !overlay) return;
    const blockScroll = (e) => {
      if (overlay.scrollHeight <= overlay.clientHeight) e.preventDefault();
    };
    overlay.addEventListener("wheel", blockScroll, { passive: false });
    overlay.addEventListener("touchmove", blockScroll, { passive: false });
    return () => {
      overlay.removeEventListener("wheel", blockScroll);
      overlay.removeEventListener("touchmove", blockScroll);
    };
  }, [current]);

  if (!current) return null;

  return createPortal(
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
      className={`fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
        show ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-[340px] overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_rgba(0,0,0,0.35)] transition-all duration-300 sm:max-w-[520px] sm:rounded-3xl ${
            show
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-4 scale-95 opacity-0"
          }`}
        >
          <div className="relative h-36 sm:h-[260px]">
            <img
              src={current.image}
              alt={current.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            <button
              type="button"
              onClick={onClose}
              aria-label={t("services.modal.close")}
              className="absolute end-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-lg text-slate-800 shadow-md transition-all duration-300 hover:rotate-90 hover:bg-[#fdc200] sm:end-4 sm:top-4"
            >
              <FiX />
            </button>
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-bold leading-7 text-[#0f5a2e] rtl:leading-8 sm:text-2xl sm:leading-8 rtl:sm:leading-9">
                {current.title}
              </h3>
              <span
                dir="ltr"
                className="shrink-0 rounded-full bg-[#fdc200] px-3 py-1 text-xs font-bold text-[#0b3d1e] sm:px-4 sm:py-1.5 sm:text-sm"
              >
                ${current.price}
              </span>
            </div>

            <p className="mt-2 text-sm leading-6 text-slate-600 rtl:leading-7 sm:mt-3 sm:text-base sm:leading-7 rtl:sm:leading-8">
              {current.text}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.key}
                    className="flex items-center gap-2 rounded-xl bg-[#f0fdf4] px-2.5 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:gap-3 sm:rounded-2xl sm:px-3.5 sm:py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d6f8e2] text-base text-[#0a7d3a] sm:h-10 sm:w-10 sm:text-lg">
                      <Icon />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500 rtl:tracking-normal sm:text-xs">
                        {t(`services.modal.${item.key}`)}
                      </p>
                      <p className="break-words text-xs font-semibold leading-4 text-slate-900 rtl:leading-5 sm:text-sm sm:leading-5 rtl:sm:leading-6">
                        {current[item.key]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AnimalModal;