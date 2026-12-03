import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  Landmark,
  Search,
  SlidersHorizontal,
  Wallet,
  X,
} from "lucide-react";

/**
 * COD Remittance — stats, tabs, filters, table (lg+) / cards (mobile)
 * Tailwind CSS + lucide-react. Inter font, square corners, theme #745BE7.
 *
 * Uses DUMMY DATA by default. Pass real data with:
 *   <CodRemittance remitted={[...]} upcoming={[...]} pendingRto={0} onView={fn} />
 *
 * remitted item: { id, date(ISO), crf, utr, available, deductions, method, status }
 * upcoming item: { id, expected(ISO), awb, orderId, courier, amount, status }
 * (page content only — keep your <Topbar /> outside.)
 */

const BRAND = "#745BE7";
const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');";

/* ---------------- dummy data ---------------- */
const daysAgo = (n) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

const METHODS = ["Bank transfer", "Wallet", "Bank transfer", "Bank transfer"];
const DUMMY_REMITTED = Array.from({ length: 18 }, (_, i) => {
  const available = 2400 + ((i * 1370) % 9100);
  const deductions = Math.round(available * (0.02 + (i % 4) * 0.005));
  return {
    id: `r${i}`,
    date: daysAgo(i * 2 + 1),
    crf: `CRF${48210 + i * 7}`,
    utr: `UTR${(5090413320 + i * 91357).toString()}`,
    available,
    deductions,
    method: METHODS[i % METHODS.length],
    status: i === 0 ? "Processing" : i === 5 ? "On hold" : "Completed",
  };
});

const COURIERS = ["India Post", "Speed Post", "Zipit Express"];
const DUMMY_UPCOMING = Array.from({ length: 9 }, (_, i) => ({
  id: `u${i}`,
  expected: daysAgo(-(i + 1)),
  awb: `JI60454${1200 + i * 13}IN`,
  orderId: `ZP-${20450 + i * 3}`,
  courier: COURIERS[i % COURIERS.length],
  amount: 599 + ((i * 411) % 2400),
  status: i % 3 === 0 ? "Awaiting delivery" : "Scheduled",
}));

/* ---------------- helpers ---------------- */
const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const RANGES = [
  ["7", "Last 7 days"],
  ["30", "Last 30 days"],
  ["90", "Last 90 days"],
  ["all", "All time"],
];

const STATUS_CLS = {
  Completed: "bg-emerald-50 text-emerald-700",
  Processing: "bg-blue-50 text-blue-700",
  "On hold": "bg-amber-50 text-amber-700",
  Scheduled: "bg-[#745BE7]/10 text-[#745BE7]",
  "Awaiting delivery": "bg-slate-100 text-slate-600",
};

const Badge = ({ value }) => (
  <span
    className={`inline-block whitespace-nowrap px-2 py-1 text-xs font-semibold ${
      STATUS_CLS[value] || "bg-slate-100 text-slate-600"
    }`}
  >
    {value}
  </span>
);

const Mono = ({ children }) => (
  <span className="font-['JetBrains_Mono',monospace] text-[12px] font-semibold">
    {children}
  </span>
);

const selectCls =
  "w-full appearance-none border border-slate-300 bg-white py-2.5 pr-8 text-sm text-slate-700 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]";

function Select({ value, onChange, options, placeholder, icon: Icon }) {
  return (
    <div className="relative">
      {Icon && (
        <Icon
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={placeholder || "Date range"}
        className={`${selectCls} ${Icon ? "pl-9" : "pl-3"} ${
          value && !Icon ? "border-[#745BE7] bg-[#745BE7]/5" : ""
        }`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => {
          const [v, l] = Array.isArray(o) ? o : [o, o];
          return (
            <option key={v} value={v}>
              {l}
            </option>
          );
        })}
      </select>
      <ChevronRight
        size={14}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-slate-400"
      />
    </div>
  );
};

/* ---------------- page ---------------- */
export default function CodRemittance({
  remitted = DUMMY_REMITTED,
  upcoming = DUMMY_UPCOMING,
  pendingRto = 450,
  onView,
}) {
  const [tab, setTab] = useState("remitted");
  const [query, setQuery] = useState("");
  const [range, setRange] = useState("30");
  const [status, setStatus] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [pageSize, setPageSize] = useState(15);
  const [page, setPage] = useState(1);

  const isRem = tab === "remitted";

  const net = (r) => r.available - r.deductions;
  const done = remitted.filter((r) => r.status === "Completed");
  const stats = [
    ["Last COD remitted", done[0] ? net(done[0]) : 0],
    [
      "Remittance initiated",
      remitted.filter((r) => r.status === "Processing").reduce((s, r) => s + net(r), 0),
    ],
    ["COD to be remitted", upcoming.reduce((s, r) => s + r.amount, 0)],
    ["Total COD remitted", done.reduce((s, r) => s + net(r), 0)],
    ["Total deductions", remitted.reduce((s, r) => s + r.deductions, 0)],
    ["Pending RTO adjustment", pendingRto],
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cutoff =
      range === "all" ? null : new Date(Date.now() - Number(range) * 864e5);
    if (isRem) {
      return remitted.filter((r) => {
        if (cutoff && new Date(r.date) < cutoff) return false;
        if (status && r.status !== status) return false;
        if (q && !`${r.crf} ${r.utr}`.toLowerCase().includes(q)) return false;
        return true;
      });
    }
    return upcoming.filter((r) => {
      if (status && r.status !== status) return false;
      if (q && !`${r.awb} ${r.orderId}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [isRem, remitted, upcoming, query, range, status]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const cur = Math.min(page, pages);
  const start = (cur - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);

  const statusOptions = isRem
    ? ["Completed", "Processing", "On hold"]
    : ["Scheduled", "Awaiting delivery"];
  const activeFilters = (status ? 1 : 0) + (isRem && range !== "30" ? 1 : 0);

  const reset = (fn) => (v) => {
    fn(v);
    setPage(1);
  };

  const downloadCsv = () => {
    const head = isRem
      ? ["Date", "CRF", "UTR", "COD available", "Deductions", "Remitted", "Method", "Status"]
      : ["Expected date", "AWB", "Order ID", "Courier", "COD amount", "Status"];
    const lines = filtered.map((r) =>
      (isRem
        ? [r.date, r.crf, r.utr, r.available, r.deductions, net(r), r.method, r.status]
        : [r.expected, r.awb, r.orderId, r.courier, r.amount, r.status]
      ).join(",")
    );
    const blob = new Blob([[head.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cod-${tab}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const th = "px-4 py-3";
  const td = "px-4 py-3.5 text-slate-700";

  return (
    <>
      <style>{FONT_IMPORT}</style>

      <div className="min-h-screen w-full bg-slate-50 font-['Inter',sans-serif] text-slate-900 [&_*]:!rounded-none">
        <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
          <h1 className="text-xl font-bold">COD remittance</h1>
        </header>

        <main className="space-y-5 p-4 max-[720px]:pb-28 sm:p-6">
          {/* Stats */}
          <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {stats.map(([label, value]) => (
              <div
                key={label}
                className="border border-l-[3px] border-slate-200 border-l-[#745BE7] bg-white p-4"
              >
                <p className="text-xs text-slate-500">{label}</p>
                <p className="mt-1.5 text-lg font-bold tabular-nums">{money(value)}</p>
              </div>
            ))}
          </section>

          <section className="border border-slate-200 bg-white">
            {/* Tabs */}
            <div role="tablist" className="flex border-b border-slate-200 px-2 sm:px-4">
              {[
                ["remitted", "COD remitted"],
                ["upcoming", "Upcoming COD"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => {
                    setTab(id);
                    setStatus("");
                    setQuery("");
                    setPage(1);
                  }}
                  className={`-mb-px border-b-2 px-4 py-3 text-sm font-semibold transition ${
                    tab === id
                      ? "border-[#745BE7] text-[#745BE7]"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Toolbar */}
            <div className="space-y-3 border-b border-slate-200 p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative min-w-0 flex-1 sm:max-w-sm">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={query}
                    onChange={(e) => reset(setQuery)(e.target.value)}
                    placeholder={isRem ? "Search CRF or UTR" : "Search AWB or Order ID"}
                    aria-label="Search"
                    className="w-full border border-slate-300 bg-white py-2.5 pl-9 pr-9 text-sm placeholder:text-slate-400 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]"
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setQuery("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div className="hidden w-44 lg:block">
                  {isRem && (
                    <Select
                      icon={CalendarDays}
                      value={range}
                      onChange={reset(setRange)}
                      options={RANGES}
                    />
                  )}
                </div>
                <div className="hidden w-44 lg:block">
                  <Select
                    value={status}
                    onChange={reset(setStatus)}
                    placeholder="Status"
                    options={statusOptions}
                  />
                </div>

                <button
                  type="button"
                  aria-label="Filters"
                  aria-expanded={filtersOpen}
                  onClick={() => setFiltersOpen((v) => !v)}
                  className={`relative flex h-[42px] w-[42px] shrink-0 items-center justify-center border transition lg:hidden ${
                    filtersOpen || activeFilters
                      ? "border-[#745BE7] bg-[#745BE7]/5 text-[#745BE7]"
                      : "border-slate-300 text-slate-600"
                  }`}
                >
                  <SlidersHorizontal size={16} />
                  {activeFilters > 0 && (
                    <span
                      style={{ backgroundColor: BRAND }}
                      className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center px-1 text-[10px] font-bold text-white"
                    >
                      {activeFilters}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  aria-label="Download report"
                  title="Download report"
                  onClick={downloadCsv}
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center border border-slate-300 text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] lg:ml-auto"
                >
                  <Download size={16} />
                </button>
              </div>

              {/* mobile filters */}
              {filtersOpen && (
                <div className="grid grid-cols-2 gap-2 lg:hidden">
                  {isRem && (
                    <Select
                      icon={CalendarDays}
                      value={range}
                      onChange={reset(setRange)}
                      options={RANGES}
                    />
                  )}
                  <Select
                    value={status}
                    onChange={reset(setStatus)}
                    placeholder="Status"
                    options={statusOptions}
                  />
                </div>
              )}
            </div>

            {/* Results */}
            {visible.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-16 text-center">
                <span className="flex h-14 w-14 items-center justify-center bg-[#745BE7]/10 text-[#745BE7]">
                  <Wallet size={26} />
                </span>
                <p className="mt-4 text-sm font-semibold">No data found</p>
                <p className="mt-1 text-xs text-slate-500">
                  Try changing the search or filters.
                </p>
              </div>
            ) : (
              <>
                {/* Table — lg+ */}
                <div className="hidden overflow-x-auto lg:block [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {isRem ? (
                    <table className="w-full min-w-[960px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          <th className={th}>Date</th>
                          <th className={th}>CRF</th>
                          <th className={th}>UTR</th>
                          <th className={`${th} text-right`}>COD available</th>
                          <th className={`${th} text-right`}>Deductions</th>
                          <th className={`${th} text-right`}>Remitted</th>
                          <th className={th}>Method</th>
                          <th className={th}>Status</th>
                          <th className={`${th} text-right`}>Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {visible.map((r) => (
                          <tr key={r.id} className="hover:bg-slate-50">
                            <td className={`${td} whitespace-nowrap`}>{fmtDate(r.date)}</td>
                            <td className={td}><Mono>{r.crf}</Mono></td>
                            <td className={td}><Mono>{r.utr}</Mono></td>
                            <td className={`${td} text-right tabular-nums`}>{money(r.available)}</td>
                            <td className={`${td} text-right tabular-nums text-red-600`}>
                              −{money(r.deductions)}
                            </td>
                            <td className={`${td} text-right font-bold tabular-nums`}>
                              {money(net(r))}
                            </td>
                            <td className={td}>
                              <span className="inline-flex items-center gap-1.5">
                                {r.method === "Wallet" ? (
                                  <Wallet size={14} className="text-slate-400" />
                                ) : (
                                  <Landmark size={14} className="text-slate-400" />
                                )}
                                {r.method}
                              </span>
                            </td>
                            <td className={td}><Badge value={r.status} /></td>
                            <td className={`${td} text-right`}>
                              <button
                                type="button"
                                onClick={() => onView?.(r)}
                                className="font-semibold text-[#745BE7] hover:underline"
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <table className="w-full min-w-[800px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          <th className={th}>Expected date</th>
                          <th className={th}>AWB</th>
                          <th className={th}>Order ID</th>
                          <th className={th}>Courier</th>
                          <th className={`${th} text-right`}>COD amount</th>
                          <th className={th}>Status</th>
                          <th className={`${th} text-right`}>Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {visible.map((r) => (
                          <tr key={r.id} className="hover:bg-slate-50">
                            <td className={`${td} whitespace-nowrap`}>{fmtDate(r.expected)}</td>
                            <td className={td}><Mono>{r.awb}</Mono></td>
                            <td className={td}><Mono>{r.orderId}</Mono></td>
                            <td className={td}>{r.courier}</td>
                            <td className={`${td} text-right font-bold tabular-nums`}>
                              {money(r.amount)}
                            </td>
                            <td className={td}><Badge value={r.status} /></td>
                            <td className={`${td} text-right`}>
                              <button
                                type="button"
                                onClick={() => onView?.(r)}
                                className="font-semibold text-[#745BE7] hover:underline"
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                {/* Cards — below lg */}
                <ul className="divide-y divide-slate-100 lg:hidden">
                  {visible.map((r) => (
                    <li key={r.id} className="px-4 py-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate">
                            <Mono>{isRem ? r.crf : r.awb}</Mono>
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {fmtDate(isRem ? r.date : r.expected)}
                            {!isRem && " (expected)"}
                          </p>
                        </div>
                        <Badge value={r.status} />
                      </div>

                      <dl className="mt-3 divide-y divide-slate-100 border border-slate-200 text-sm tabular-nums">
                        {(isRem
                          ? [
                              ["UTR", <Mono key="u">{r.utr}</Mono>],
                              ["COD available", money(r.available)],
                              ["Deductions", `−${money(r.deductions)}`],
                              ["Method", r.method],
                            ]
                          : [
                              ["Order ID", <Mono key="o">{r.orderId}</Mono>],
                              ["Courier", r.courier],
                            ]
                        ).map(([l, v]) => (
                          <div key={l} className="flex justify-between gap-3 px-3 py-2">
                            <dt className="text-slate-500">{l}</dt>
                            <dd className="text-right font-semibold">{v}</dd>
                          </div>
                        ))}
                        <div className="flex justify-between gap-3 bg-[#745BE7]/5 px-3 py-2.5">
                          <dt className="font-semibold text-[#745BE7]">
                            {isRem ? "Remitted" : "COD amount"}
                          </dt>
                          <dd className="font-bold">{money(isRem ? net(r) : r.amount)}</dd>
                        </div>
                      </dl>

                      <button
                        type="button"
                        onClick={() => onView?.(r)}
                        className="mt-3 w-full border border-slate-300 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#745BE7] hover:text-[#745BE7]"
                      >
                        View details
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {/* Pagination */}
            {filtered.length > 0 && (
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-3 py-3 text-sm sm:px-4">
                <label className="hidden items-center gap-2 text-slate-500 sm:flex">
                  Items per page
                  <select
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value));
                      setPage(1);
                    }}
                    className="border border-slate-300 bg-white px-2 py-1.5 text-slate-800 focus:border-[#745BE7] focus:outline-none"
                  >
                    {[15, 30, 50].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <span className="text-xs text-slate-500 sm:ml-auto sm:mr-3">
                  {start + 1}–{Math.min(start + pageSize, filtered.length)} of{" "}
                  {filtered.length}
                </span>
                <div className="flex items-center gap-2">
                  {[
                    ["Previous page", ChevronLeft, cur <= 1, () => setPage(cur - 1)],
                    ["Next page", ChevronRight, cur >= pages, () => setPage(cur + 1)],
                  ].map(([label, Icon, disabled, onClick]) => (
                    <button
                      key={label}
                      type="button"
                      aria-label={label}
                      disabled={disabled}
                      onClick={onClick}
                      className="flex h-9 w-9 items-center justify-center border border-slate-300 text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Icon size={16} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        </main>
      </div>
    </>
  );
}