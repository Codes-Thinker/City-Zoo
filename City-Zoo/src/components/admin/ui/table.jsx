import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FiSearch,
  FiChevronUp,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const CHEVRON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23475569' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`;

const DataTable = ({
  columns,
  rows,
  rowKey = "id",
  searchKeys = [],
  pageSize = 8,
  loading = false,
  emptyText,
  toolbar,
  onRowClick,
  showFooter = true,
}) => {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const urlQuery = params.get("q") || "";
  const [query, setQuery] = useState(urlQuery);
  const [seenUrlQuery, setSeenUrlQuery] = useState(urlQuery);
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [page, setPage] = useState(1);

  if (urlQuery !== seenUrlQuery) {
    setSeenUrlQuery(urlQuery);
    setQuery(urlQuery);
    setPage(1);
  }

  const hasHidden = columns.some((column) => column.hideOnMobile);
  const mobileHide = (column) =>
    column.hideOnMobile ? "hidden md:table-cell" : "";

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term || searchKeys.length === 0) return rows;
    return rows.filter((row) =>
      searchKeys.some((key) =>
        String(row[key] ?? "")
          .toLowerCase()
          .includes(term)
      )
    );
  }, [rows, query, searchKeys]);

  const sorted = useMemo(() => {
    if (!sort.key) return filtered;
    const list = [...filtered];
    list.sort((a, b) => {
      const x = a[sort.key];
      const y = b[sort.key];
      const result =
        typeof x === "number" && typeof y === "number"
          ? x - y
          : String(x ?? "").localeCompare(String(y ?? ""), undefined, {
              numeric: true,
            });
      return sort.dir === "asc" ? result : -result;
    });
    return list;
  }, [filtered, sort]);

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * pageSize;
  const visible = sorted.slice(start, start + pageSize);

  const handleSearch = (e) => {
    setQuery(e.target.value);
    setPage(1);
  };

  const handleSort = (key) => {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );
  };

  return (
    <div
      style={{ "--select-chevron": CHEVRON }}
      className="rounded-2xl bg-white shadow-[0_6px_20px_rgba(0,0,0,0.06)] [&_select]:appearance-none [&_select]:bg-[image:var(--select-chevron)] [&_select]:bg-[length:1rem] [&_select]:bg-[position:right_0.75rem_center] [&_select]:bg-no-repeat [&_select]:pe-9 rtl:[&_select]:bg-[position:left_0.75rem_center]"
    >
      {(searchKeys.length > 0 || toolbar) && (
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          {searchKeys.length > 0 ? (
            <div className="relative w-full sm:max-w-xs">
              <FiSearch className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={handleSearch}
                placeholder={t("admin.ui.search")}
                aria-label={t("admin.ui.search")}
                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 ps-10 pe-3 text-base text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-[#0f5a2e] focus:bg-white focus:ring-2 focus:ring-[#0f5a2e]/20"
              />
            </div>
          ) : (
            <span />
          )}
          {toolbar && (
            <div className="flex flex-wrap items-center gap-3">{toolbar}</div>
          )}
        </div>
      )}

      <div className="overflow-x-auto">
        <table
          className={`w-full text-start ${
            hasHidden ? "md:min-w-[640px]" : "min-w-[640px]"
          }`}
        >
          <thead>
            <tr className="bg-[#f0fdf4]">
              {columns.map((column) => {
                const active = sort.key === column.key;
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={
                      active
                        ? sort.dir === "asc"
                          ? "ascending"
                          : "descending"
                        : undefined
                    }
                    className={`px-2.5 py-3.5 text-start text-sm font-bold text-slate-800 sm:px-5 ${mobileHide(
                      column
                    )} ${column.headerClassName || ""}`}
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleSort(column.key)}
                        className="flex cursor-pointer items-center gap-1.5 font-bold transition-colors duration-300 hover:text-[#0f5a2e]"
                      >
                        {column.header}
                        <span className="flex flex-col text-xs leading-none">
                          <FiChevronUp
                            className={
                              active && sort.dir === "asc"
                                ? "text-[#0f5a2e]"
                                : "text-slate-400"
                            }
                          />
                          <FiChevronDown
                            className={
                              active && sort.dir === "desc"
                                ? "text-[#0f5a2e]"
                                : "text-slate-400"
                            }
                          />
                        </span>
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-14 text-center text-base text-slate-500"
                >
                  {t("admin.ui.loading")}
                </td>
              </tr>
            )}

            {!loading && visible.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-14 text-center text-base text-slate-500"
                >
                  {emptyText || t("admin.ui.noResults")}
                </td>
              </tr>
            )}

            {!loading &&
              visible.map((row) => (
                <tr
                  key={row[rowKey]}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  onKeyDown={
                    onRowClick
                      ? (e) => {
                          if (e.key === "Enter") onRowClick(row);
                        }
                      : undefined
                  }
                  tabIndex={onRowClick ? 0 : undefined}
                  className={`border-t border-slate-100 transition-colors duration-200 hover:bg-slate-50 ${
                    onRowClick ? "cursor-pointer" : ""
                  }`}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`px-2.5 py-3.5 text-base text-slate-700 rtl:leading-7 sm:px-5 ${mobileHide(
                        column
                      )} ${column.className || ""}`}
                    >
                      {column.render ? column.render(row) : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {showFooter && !loading && total > 0 && (
        <div className="flex flex-col gap-3 border-t border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <p className="text-sm text-slate-500 rtl:leading-6">
            {t("admin.ui.showing", {
              from: start + 1,
              to: start + visible.length,
              total,
            })}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage(current - 1)}
              disabled={current <= 1}
              className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 transition-colors duration-300 hover:bg-[#f0fdf4] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
            >
              <FiChevronLeft className="rtl:-scale-x-100" />
              {t("admin.ui.previous")}
            </button>
            <button
              type="button"
              onClick={() => setPage(current + 1)}
              disabled={current >= totalPages}
              className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 transition-colors duration-300 hover:bg-[#f0fdf4] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
            >
              {t("admin.ui.next")}
              <FiChevronRight className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;