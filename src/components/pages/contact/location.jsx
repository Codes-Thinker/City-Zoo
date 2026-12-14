import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  FaMap,
  FaMapMarkerAlt,
  FaDirections,
  FaCopy,
  FaCheck,
  FaCar,
  FaBus,
  FaPaw,
  FaLeaf,
} from "react-icons/fa";
import { FiWifiOff, FiRefreshCw } from "react-icons/fi";
import useDir from "../../../i18n/usedir";

const mapBase = "https://maps.google.com/maps?q=Melbourne%20Zoo&z=15&output=embed";

const englishAddress = "123 Wildlife Avenue, Melbourne, VIC 3000";
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  englishAddress
)}`;

const icons = [FaCar, FaBus];

const retryClass =
  "mt-2 flex cursor-pointer items-center gap-2 rounded-xl bg-[#0f5a2e] px-5 py-2.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110";

const Location = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const addressLines = t("contact.location.addressLines", {
    returnObjects: true,
  });
  const transport = t("contact.location.transport", { returnObjects: true });
  const address = addressLines.join(isRtl ? "، " : ", ");
  const mapSrc = isRtl ? `${mapBase}&hl=ar` : mapBase;
  const fromStart = isRtl ? "fade-left" : "fade-right";
  const fromEnd = isRtl ? "fade-right" : "fade-left";

  const [online, setOnline] = useState(() => navigator.onLine);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const goOnline = () => {
      setOnline(true);
      setStatus("loading");
      setAttempt((prev) => prev + 1);
    };
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  useEffect(() => {
    if (!online || status !== "loading") return;
    const timer = setTimeout(() => setStatus("slow"), 12000);
    return () => clearTimeout(timer);
  }, [online, status, attempt]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleRetry = () => {
    setOnline(navigator.onLine);
    setStatus("loading");
    setAttempt((prev) => prev + 1);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const showOverlay = !online || status !== "loaded";

  return (
    <section className="relative w-full overflow-hidden bg-[#ecfdf5] pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pt-[88px]">
      <FaPaw className="pointer-events-none absolute start-4 top-6 rotate-[-10deg] text-[40px] text-green-200/70 rtl:rotate-[10deg] sm:start-10 sm:top-[50px] sm:text-[60px]" />
      <FaLeaf className="pointer-events-none absolute bottom-8 end-4 text-[40px] text-green-200/70 rtl:-scale-x-100 sm:end-[38px] sm:text-[60px]" />

      <div className="relative z-10 mx-auto max-w-screen-2xl px-4 sm:px-8 lg:px-16">
        <div className="flex flex-col items-center text-center">
          <div
            data-aos="fade-up"
            className="flex items-center gap-3 sm:gap-[17px]"
          >
            <span className="h-[3px] w-8 rounded-full bg-gradient-to-r from-transparent to-[#0b6a35] rtl:bg-gradient-to-l sm:w-16" />
            <span className="flex items-center gap-2.5 rounded-full bg-[#d9f9e4] px-4 py-2 text-sm font-bold uppercase leading-7 tracking-wider text-[#0b6a35] rtl:tracking-normal sm:text-lg">
              <FaMap />
              {t("contact.location.pill")}
            </span>
            <span className="h-[3px] w-8 rounded-full bg-gradient-to-l from-transparent to-[#0b6a35] rtl:bg-gradient-to-r sm:w-16" />
          </div>

          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-1 font-['Georgia',serif] text-[32px] font-bold leading-tight text-[#0b6a35] rtl:leading-snug sm:text-[44px] lg:text-[60px]"
          >
            {t("contact.location.heading")}
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-2.5 max-w-3xl text-base leading-7 text-slate-600 rtl:leading-8 sm:mt-3 sm:text-lg sm:leading-8 rtl:sm:leading-9 lg:text-xl lg:leading-[33px] rtl:lg:leading-[38px]"
          >
            {t("contact.location.text")}
          </p>
        </div>

        <div data-aos="fade-up" className="mt-10 lg:mt-16">
          <div className="overflow-hidden rounded-[28px] border-2 border-green-200/70 bg-[#ecfdf5] shadow-[0_30px_60px_-15px_rgba(15,90,46,0.25)]">
            <div className="relative h-[260px] bg-[#d1fae5] sm:h-[320px] lg:h-[390px]">
              {online && (
                <iframe
                  key={attempt}
                  title={t("contact.location.mapTitle")}
                  src={mapSrc}
                  onLoad={() => setStatus("loaded")}
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${
                    status === "loaded" ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}

              {showOverlay && (
                <div
                  role="status"
                  aria-live="polite"
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-[#d1fae5] to-[#ecfdf5] px-6 text-center"
                >
                  {online && (
                    <span className="absolute inset-0 animate-pulse bg-[#bbf7d0]/40" />
                  )}

                  {!online && (
                    <>
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl text-[#0b6a35] shadow-md">
                        <FiWifiOff />
                      </span>
                      <p className="relative mt-1 text-xl font-bold text-[#0b6a35] rtl:leading-8">
                        {t("contact.location.offlineTitle")}
                      </p>
                      <p className="relative max-w-md text-sm leading-6 text-slate-600 rtl:leading-7 sm:text-base rtl:sm:leading-8">
                        {t("contact.location.offlineText")}
                      </p>
                      <button
                        type="button"
                        onClick={handleRetry}
                        className={`relative ${retryClass}`}
                      >
                        <FiRefreshCw />
                        {t("contact.location.retry")}
                      </button>
                    </>
                  )}

                  {online && status === "loading" && (
                    <>
                      <span className="relative h-12 w-12 animate-spin rounded-full border-4 border-green-200 border-t-[#0b6a35]" />
                      <p className="relative mt-1 text-base font-semibold text-[#0b6a35] rtl:leading-7">
                        {t("contact.location.loading")}
                      </p>
                    </>
                  )}

                  {online && status === "slow" && (
                    <>
                      <span className="relative h-12 w-12 animate-spin rounded-full border-4 border-green-200 border-t-[#0b6a35]" />
                      <p className="relative mt-1 text-xl font-bold text-[#0b6a35] rtl:leading-8">
                        {t("contact.location.slowTitle")}
                      </p>
                      <p className="relative max-w-md text-sm leading-6 text-slate-600 rtl:leading-7 sm:text-base rtl:sm:leading-8">
                        {t("contact.location.slowText")}
                      </p>
                      <button
                        type="button"
                        onClick={handleRetry}
                        className={`relative ${retryClass}`}
                      >
                        <FiRefreshCw />
                        {t("contact.location.retry")}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b4a28] text-2xl text-white shadow-md">
                  <FaMapMarkerAlt />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-8 text-slate-900 rtl:leading-9 sm:text-2xl">
                    {t("contact.location.name")}
                  </h3>
                  <ul className="mt-2">
                    {addressLines.map((line, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2.5 text-base leading-6 text-slate-600 rtl:leading-7"
                      >
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#0b6a35]" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#0f5a2e] px-6 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:w-auto sm:min-w-[183px]"
                >
                  <FaDirections className="text-xl text-[#fdc200] rtl:-scale-x-100" />
                  {t("contact.location.directions")}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 border-[#0f5a2e] px-6 text-base font-semibold text-[#0f5a2e] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0f5a2e] hover:text-white sm:w-auto sm:min-w-[187px]"
                >
                  {copied ? (
                    <FaCheck className="text-xl" />
                  ) : (
                    <FaCopy className="text-xl" />
                  )}
                  {copied
                    ? t("contact.location.copied")
                    : t("contact.location.copy")}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:mt-12">
          {transport.map((item, index) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                data-aos={index === 0 ? fromStart : fromEnd}
              >
                <div className="h-full rounded-[20px] bg-white p-6 shadow-[0_10px_30px_rgba(15,90,46,0.10)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_44px_rgba(15,90,46,0.18)]">
                  <h3 className="flex items-center gap-2.5 text-xl font-bold leading-7 text-slate-900 rtl:leading-8">
                    <Icon className="text-xl text-[#0b6a35]" />
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-6 text-slate-600 rtl:leading-7">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Location;