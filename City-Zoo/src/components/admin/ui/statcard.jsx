import { FiTrendingUp, FiTrendingDown } from "react-icons/fi";

const tones = {
  green: "bg-[#dcfce7] text-[#0f5a2e]",
  gold: "bg-[#fef3c7] text-[#b45309]",
  blue: "bg-[#dbeafe] text-[#1d4ed8]",
  rose: "bg-[#fce7f3] text-[#be185d]",
};

const StatCard = ({ icon: Icon, label, value, tone = "green", trend }) => (
  <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(15,90,46,0.12)]">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="truncate text-base text-slate-500 rtl:leading-7">
          {label}
        </p>
        <p
          dir="ltr"
          className="mt-2 text-start text-3xl font-bold leading-tight text-slate-900 rtl:text-end"
        >
          {value}
        </p>
      </div>
      <span
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl ${tones[tone]}`}
      >
        <Icon />
      </span>
    </div>

    {trend && (
      <p
        className={`mt-4 flex items-center gap-2 text-sm font-medium rtl:leading-6 ${
          trend.direction === "up" ? "text-emerald-600" : "text-red-600"
        }`}
      >
        {trend.direction === "up" ? (
          <FiTrendingUp className="shrink-0 text-lg" />
        ) : (
          <FiTrendingDown className="shrink-0 text-lg" />
        )}
        <span dir="ltr">{trend.value}</span>
        <span className="text-slate-500">{trend.label}</span>
      </p>
    )}
  </div>
);

export default StatCard;