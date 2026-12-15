const ChartCard = ({ title, action, children, className = "" }) => (
  <section
    className={`flex flex-col rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(0,0,0,0.06)] sm:p-6 ${className}`}
  >
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-bold text-slate-900 rtl:leading-8 sm:text-xl">
        {title}
      </h2>
      {action}
    </div>
    <div className="min-h-0 flex-1">{children}</div>
  </section>
);

export default ChartCard;