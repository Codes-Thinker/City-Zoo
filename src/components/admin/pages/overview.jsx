import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { FiUsers, FiCreditCard } from "react-icons/fi";
import { FaPaw } from "react-icons/fa";
import { IoTicketOutline } from "react-icons/io5";
import StatCard from "../ui/statcard";
import ChartCard from "../ui/chartcard";
import DataTable from "../ui/table";
import useDir from "../../../i18n/usedir";
import { ROUTES } from "../../../app/routes";
import { listBookings } from "../../../services/bookingsservice";
import { listAnimals } from "../../../services/animalsservice";
import { computeOverview, percentChange } from "../../../services/statsservice";

const TYPE_COLORS = {
  adult: "#0f5a2e",
  child: "#fdc200",
  foreign: "#34d399",
};

const STATUS_CLASSES = {
  booked: "bg-[#dcfce7] text-[#0f5a2e]",
  pending: "bg-[#fef3c7] text-[#b45309]",
  cancelled: "bg-red-100 text-red-700",
};

const tick = { fontSize: 12, fill: "#64748b" };

const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid #e2e8f0",
  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
  fontSize: 13,
};

const format = (value) => value.toLocaleString("en-US");

const compact = (value) =>
  value >= 1000 ? `${(value / 1000).toFixed(1)}K` : String(value);

const Overview = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const locale = isRtl ? "ar-u-nu-latn" : "en-US";

  const [bookings, setBookings] = useState([]);
  const [animalCount, setAnimalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear());
  const [activeType, setActiveType] = useState(null);

  useEffect(() => {
    let active = true;
    listBookings().then((data) => {
      if (!active) return;
      setBookings(data);
      setLoading(false);
    });
    listAnimals().then((data) => {
      if (active) setAnimalCount(data.length);
    });
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => computeOverview(bookings, year), [bookings, year]);

  const weekday = useMemo(
    () => new Intl.DateTimeFormat(locale, { weekday: "short" }),
    [locale]
  );
  const monthName = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: "short" }),
    [locale]
  );
  const dateTime = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    [locale]
  );

  const money = (value) => `${format(value)} ${t("admin.overview.currency")}`;

  const trendOf = (now, before) => {
    const change = percentChange(now, before);
    if (change === null) return undefined;
    const up = change >= 0;
    return {
      direction: up ? "up" : "down",
      value: `${Math.abs(change).toFixed(1)}%`,
      label: t(
        up
          ? "admin.overview.upFromYesterday"
          : "admin.overview.downFromYesterday"
      ),
    };
  };

  const weekData = stats.week.map((day) => ({
    name: weekday.format(day.date),
    tickets: day.tickets,
    today: day.isToday,
  }));

  const monthData = stats.months.map((item) => ({
    name: monthName.format(new Date(2026, item.month, 1)),
    tickets: item.tickets,
  }));

  const splitData = stats.split.map((item) => ({
    ...item,
    name: t(`admin.overview.types.${item.type}`),
  }));

  const columns = [
    { key: "name", header: t("admin.overview.columns.name") },
    {
      key: "createdAt",
      header: t("admin.overview.columns.date"),
      render: (row) => (
        <bdi dir="ltr">{dateTime.format(new Date(row.createdAt))}</bdi>
      ),
    },
    {
      key: "tickets",
      header: t("admin.overview.columns.tickets"),
      render: (row) => <bdi dir="ltr">{row.tickets}</bdi>,
    },
    {
      key: "amount",
      header: t("admin.overview.columns.amount"),
      render: (row) => <bdi dir="ltr">{money(row.amount)}</bdi>,
    },
    {
      key: "status",
      header: t("admin.overview.columns.status"),
      render: (row) => (
        <span
          className={`inline-flex rounded-full px-3.5 py-1 text-sm font-semibold ${
            STATUS_CLASSES[row.status]
          }`}
        >
          {t(`admin.overview.status.${row.status}`)}
        </span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-[#0b6a35]" />
      </div>
    );
  }

  const chartMargin = {
    top: 8,
    right: isRtl ? -16 : 8,
    left: isRtl ? 8 : -16,
    bottom: 0,
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:col-span-3">
          <StatCard
            icon={IoTicketOutline}
            label={t("admin.overview.stats.tickets")}
            value={format(stats.ticketsBooked)}
            tone="rose"
          />
          <StatCard
            icon={FaPaw}
            label={t("admin.overview.stats.animals")}
            value={format(animalCount)}
            tone="gold"
          />
          <StatCard
            icon={FiUsers}
            label={t("admin.overview.stats.visitors")}
            value={format(stats.todayVisitors)}
            tone="blue"
            trend={trendOf(stats.todayVisitors, stats.yesterdayVisitors)}
          />
          <StatCard
            icon={FiCreditCard}
            label={t("admin.overview.stats.revenue")}
            value={money(stats.todayRevenue)}
            tone="green"
            trend={trendOf(stats.todayRevenue, stats.yesterdayRevenue)}
          />
        </div>

        <ChartCard
          title={t("admin.overview.weekly")}
          className="xl:col-span-2"
        >
          <div dir="ltr" className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekData} margin={chartMargin}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="name"
                  reversed={isRtl}
                  tickLine={false}
                  axisLine={false}
                  tick={tick}
                />
                <YAxis
                  orientation={isRtl ? "right" : "left"}
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={tick}
                />
                <Tooltip
                  cursor={{ fill: "rgba(15,90,46,0.06)" }}
                  contentStyle={tooltipStyle}
                  formatter={(value) => [value, t("admin.overview.tickets")]}
                />
                <Bar dataKey="tickets" radius={[6, 6, 0, 0]} maxBarSize={32}>
                  {weekData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={entry.today ? "#fdc200" : "#0f5a2e"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <ChartCard
          title={t("admin.overview.monthly")}
          className="xl:col-span-3"
          action={
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              aria-label={t("admin.overview.year")}
              className="h-9 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-[#0f5a2e] focus:ring-2 focus:ring-[#0f5a2e]/20"
            >
              {stats.years.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          }
        >
          <div dir="ltr" className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthData} margin={chartMargin}>
                <defs>
                  <linearGradient id="visitorsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f5a2e" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#0f5a2e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="name"
                  reversed={isRtl}
                  tickLine={false}
                  axisLine={false}
                  tick={tick}
                />
                <YAxis
                  orientation={isRtl ? "right" : "left"}
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={tick}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [value, t("admin.overview.tickets")]}
                />
                <Area
                  type="monotone"
                  dataKey="tickets"
                  stroke="#0f5a2e"
                  strokeWidth={2.5}
                  fill="url(#visitorsFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title={t("admin.overview.revenue")}
          className="xl:col-span-2"
        >
          <div dir="ltr" className="relative mx-auto h-56 w-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={splitData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="72%"
                  outerRadius="100%"
                  paddingAngle={2}
                  stroke="none"
                  startAngle={90}
                  endAngle={-270}
                  onMouseEnter={(_, index) =>
                    setActiveType(splitData[index].type)
                  }
                  onMouseLeave={() => setActiveType(null)}
                >
                  {splitData.map((entry) => (
                    <Cell
                      key={entry.type}
                      fill={TYPE_COLORS[entry.type]}
                      fillOpacity={
                        activeType === null || activeType === entry.type
                          ? 1
                          : 0.35
                      }
                      style={{ transition: "fill-opacity 200ms" }}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-bold leading-tight text-slate-900">
                {compact(stats.splitTotal)}
              </span>
              <span className="text-base text-slate-500">
                {t("admin.overview.currency")}
              </span>
            </div>
          </div>

          <ul className="mt-6 flex flex-col gap-2">
            {splitData.map((item) => {
              const percent =
                stats.splitTotal > 0
                  ? Math.round((item.value / stats.splitTotal) * 100)
                  : 0;
              return (
                <li
                  key={item.type}
                  onMouseEnter={() => setActiveType(item.type)}
                  onMouseLeave={() => setActiveType(null)}
                  className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-200 rtl:leading-6 ${
                    activeType === item.type ? "bg-[#f0fdf4]" : ""
                  }`}
                >
                  <span className="flex items-center gap-2 text-slate-700">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: TYPE_COLORS[item.type] }}
                    />
                    {item.name}
                  </span>
                  <span className="flex items-center gap-3">
                    <bdi dir="ltr" className="font-semibold text-slate-900">
                      {money(item.value)}
                    </bdi>
                    <bdi dir="ltr" className="w-10 text-end text-slate-500">
                      {percent}%
                    </bdi>
                  </span>
                </li>
              );
            })}
          </ul>
        </ChartCard>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900 rtl:leading-8 sm:text-xl">
            {t("admin.overview.latest")}
          </h2>
          <Link
            to={ROUTES.admin.bookings}
            className="text-base font-semibold text-[#0f5a2e] hover:underline"
          >
            {t("admin.overview.viewAll")}
          </Link>
        </div>
        <DataTable
          columns={columns}
          rows={stats.latest}
          pageSize={6}
          showFooter={false}
        />
      </section>
    </div>
  );
};

export default Overview;