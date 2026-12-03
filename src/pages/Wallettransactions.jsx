import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
  SlidersHorizontal,
  Wallet,
  X,
} from "lucide-react";

/**
 * Wallet Transactions — 4 stats, tabs, filters, table (lg+) / cards (mobile)
 * Tailwind CSS + lucide-react. Inter font, square corners, theme #745BE7.
 *
 * Usage:
 *   <WalletTransactions
 *     summary={{ usable: 0, onHold: 0, lastRecharge: 0, totalRecharge: 0 }}
 *     rows={{ recharge: [], ledger: [] }}
 *     onDownload={(tab, rows) => ...}
 *   />
 *
 * Row fields (use what each tab needs):
 *   { id, date, txnId, amount, status, mode, description, ref,
 *     type: "credit" | "debit", balance }
 * (renders page content only — keep your <Topbar /> outside.)
 */

const BRAND = "#745BE7";
const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');";

const DATE_RANGES = [
  ["7", "Last 7 days"],
  ["30", "Last 30 days"],
  ["90", "Last 90 days"],
  ["all", "All time"],
];
const STATUSES = ["Success", "Pending", "Failed"];
const MODES = ["UPI", "Card", "Net banking", "Bank transfer"];

const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const STATUS_CLS = {
  Success: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Failed: "bg-red-50 text-red-700",
};

const Badge = ({ value }) => (
  <span
    className={`inline-block whitespace-nowrap px-2 py-1 text-xs font-semibold ${
      STATUS_CLS[value] || "bg-slate-100 text-slate-600"
    }`}
  >
    {value || "—"}
  </span>
);

const Mono = ({ children }) => (
  <span className="font-['JetBrains_Mono',monospace] text-[13px] font-semibold">
    {children || "—"}
  </span>
);

// signed amount: green + for credit, red − for debit
const Signed = ({ r }) =>
  r.type ? (
    <b className={r.type === "credit" ? "text-emerald-600" : "text-red-600"}>
      {r.type === "credit" ? "+" : "−"}
      {money(r.amount)}
    </b>
  ) : (
    <b>{money(r.amount)}</b>
  );

/* kind: date → card header · status → card badge · amount → highlighted row */
const C = {
  date: { key: "date", label: "Date", kind: "date", cell: (r) => r.date },
  txn: { key: "txn", label: "Transaction ID", cell: (r) => <Mono>{r.txnId}</Mono> },
  ref: { key: "ref", label: "Reference", cell: (r) => <Mono>{r.ref}</Mono> },
  amount: {
    key: "amount",
    label: "Amount",
    kind: "amount",
    right: true,
    cell: (r) => <Signed r={r} />,
  },
  status: { key: "status", label: "Status", kind: "status", cell: (r) => <Badge value={r.status} /> },
  mode: { key: "mode", label: "Payment mode", cell: (r) => r.mode || "—" },
  desc: { key: "desc", label: "Description", cell: (r) => r.description || "—" },
  balance: {
    key: "balance",
    label: "Balance",
    right: true,
    cell: (r) => money(r.balance),
  },
};

const TABS = [
  {
    id: "recharge",
    label: "Recharge history",
    filters: ["status", "mode"],
    cols: [C.date, C.txn, C.amount, C.status, C.mode, C.desc],
  },
  {
    id: "ledger",
    label: "Ledger",
    filters: [],
    cols: [C.date, C.ref, C.desc, C.amount, C.balance],
  },
];

function Select({ value, onChange, placeholder, options, icon: Icon, label }) {
  const opts = options.map((o) => (Array.isArray(o) ? o : [o, o]));
  return (
    <div className="relative">
      {Icon && (
        <Icon
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
      )}
      <select
        aria-label={label || placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none border bg-white py-2.5 pr-8 text-sm text-slate-700 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7] ${
          Icon ? "pl-9" : "pl-3"
        } ${
          value && !Icon ? "border-[#745BE7] bg-[#745BE7]/5" : "border-slate-300"
        }`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {opts.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      <ChevronRight
        size={14}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-slate-400"
      />
    </div>
  );
}

/* ---------- DUMMY DATA (remove once the API is connected) ---------- */
const fmt = (d) =>
  d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const daysAgo = (n) => fmt(new Date(Date.now() - n * 86400000));

const AMOUNTS = [500, 1000, 5000, 2000, 10000, 1500, 3000, 750, 2500];
const RECHARGE_ROWS = Array.from({ length: 18 }, (_, i) => ({
  id: `rc${i}`,
  date: daysAgo(i * 1.5),
  txnId: `TXN${24081200 + i * 37}`,
  amount: AMOUNTS[i % AMOUNTS.length],
  status: i % 7 === 3 ? "Failed" : i % 5 === 4 ? "Pending" : "Success",
  mode: ["UPI", "Card", "Net banking", "Bank transfer"][i % 4],
  description: i % 7 === 3 ? "Payment declined by bank" : "Wallet recharge",
}));

const LEDGER_BASE = [
  ["Recharge", 5000, "credit", "TXN24081200"],
  ["Freight charge", 280.25, "debit", "JI604538485IN"],
  ["Freight charge", 280.25, "debit", "JI604539432IN"],
  ["COD remittance", 1840, "credit", "CRF88231"],
  ["Weight discrepancy", 236, "debit", "JI604538508IN"],
  ["Cashback", 500, "credit", "CB10021"],
  ["RTO charge", 150, "debit", "JI604540011IN"],
  ["Recharge", 2000, "credit", "TXN24081237"],
];
let bal = 0;
const LEDGER_ROWS = LEDGER_BASE.map(([description, amount, type, ref], i) => {
  bal += type === "credit" ? amount : -amount;
  return { id: `lg${i}`, date: daysAgo(14 - i * 2), txnId: ref, ref, description, amount, type, balance: bal };
}).reverse();

const SAMPLE_ROWS = {
  recharge: RECHARGE_ROWS,
  ledger: LEDGER_ROWS,
};
const SAMPLE_SUMMARY = {
  usable: 2289.02,
  onHold: 236,
  lastRecharge: 5000,
  totalRecharge: 28750,
};

export default function WalletTransactions({
  summary = SAMPLE_SUMMARY,
  rows = SAMPLE_ROWS,
  onDownload,
}) {
  const [tabId, setTabId] = useState("recharge");
  const [query, setQuery] = useState("");
  const [range, setRange] = useState("30");
  const [status, setStatus] = useState("");
  const [mode, setMode] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [pageSize, setPageSize] = useState(15);
  const [page, setPage] = useState(1);

  const tab = TABS.find((t) => t.id === tabId);
  const all = rows[tabId] || [];
  const hasStatus = tab.filters.includes("status");
  const hasMode = tab.filters.includes("mode");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((r) => {
      const hay = `${r.txnId || ""} ${r.ref || ""} ${r.description || ""}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (hasStatus && status && r.status !== status) return false;
      if (hasMode && mode && r.mode !== mode) return false;
      return true;
    });
  }, [all, query, status, mode, hasStatus, hasMode]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const cur = Math.min(page, pages);
  const start = (cur - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);

  const activeFilters = [hasStatus && status, hasMode && mode].filter(Boolean).length;
  const hasFilters = activeFilters > 0 || query;
  const reset = () => {
    setStatus("");
    setMode("");
    setQuery("");
    setPage(1);
  };
  const upd = (fn) => (v) => {
    fn(v);
    setPage(1);
  };

  const stats = [
    ["Current usable balance", summary.usable],
    ["Balance on hold", summary.onHold],
    ["Last successful recharge", summary.lastRecharge],
    ["Total recharge amount", summary.totalRecharge, "Last 30 days"],
  ];

  const filterControls = (
    <>
      <Select
        icon={CalendarDays}
        value={range}
        onChange={upd(setRange)}
        options={DATE_RANGES}
        label="Date range"
      />
      {hasStatus && (
        <Select
          value={status}
          onChange={upd(setStatus)}
          placeholder="Status"
          options={STATUSES}
        />
      )}
      {hasMode && (
        <Select
          value={mode}
          onChange={upd(setMode)}
          placeholder="Payment mode"
          options={MODES}
        />
      )}
    </>
  );

  return (
    <>
      <style>{FONT_IMPORT}</style>

      <div className="min-h-screen w-full bg-slate-50 font-['Inter',sans-serif] text-slate-900 [&_*]:!rounded-none">
        <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
          <h1 className="text-xl font-bold">Wallet transactions</h1>
        </header>

        <main className="space-y-5 p-4 max-[720px]:pb-28 sm:p-6">
          {/* Stats */}
          <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map(([label, value, note]) => (
              <div
                key={label}
                className="border border-slate-200 border-l-[3px] border-l-[#745BE7] bg-white p-4"
              >
                <p className="text-xs text-slate-500">{label}</p>
                <p className="mt-1.5 text-lg font-bold sm:text-xl">{money(value)}</p>
                {note && <p className="mt-0.5 text-[11px] text-slate-400">{note}</p>}
              </div>
            ))}
          </section>

          <section className="border border-slate-200 bg-white">
            {/* Tabs (scroll sideways on small screens) */}
            <div
              role="tablist"
              className="flex overflow-x-auto border-b border-slate-200 px-2 sm:px-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tabId === t.id}
                  type="button"
                  onClick={() => {
                    setTabId(t.id);
                    setPage(1);
                    setStatus("");
                    setMode("");
                  }}
                  className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition ${
                    tabId === t.id
                      ? "border-[#745BE7] text-[#745BE7]"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Toolbar */}
            <div className="space-y-3 border-b border-slate-200 p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative min-w-0 flex-1 sm:max-w-xs sm:flex-none sm:basis-72">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search ID, reference or note"
                    aria-label="Search transactions"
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

                {/* Desktop filters inline */}
                <div className="hidden items-center gap-3 lg:flex [&>div]:w-44">
                  {filterControls}
                </div>

                {/* Mobile filter toggle */}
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
                  onClick={() => onDownload?.(tabId, filtered)}
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center border border-slate-300 text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] lg:ml-auto"
                >
                  <Download size={16} />
                </button>
              </div>

              {filtersOpen && (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:hidden">
                  {filterControls}
                </div>
              )}

              {hasFilters && (
                <button
                  type="button"
                  onClick={reset}
                  className="text-xs font-semibold text-[#745BE7] hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {/* Results */}
            {visible.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-16 text-center">
                <span className="flex h-14 w-14 items-center justify-center bg-[#745BE7]/10 text-[#745BE7]">
                  <Wallet size={26} />
                </span>
                <p className="mt-4 text-sm font-semibold">
                  {all.length ? "No results match your filters" : "No transactions yet"}
                </p>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  {all.length
                    ? "Try changing or clearing the filters."
                    : "Your wallet activity will appear here."}
                </p>
              </div>
            ) : (
              <>
                {/* Table — lg+ */}
                <div className="hidden overflow-x-auto lg:block [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <table className="w-full min-w-[800px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        {tab.cols.map((c) => (
                          <th key={c.key} className={`px-4 py-3 ${c.right ? "text-right" : ""}`}>
                            {c.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {visible.map((r, i) => (
                        <tr key={r.id ?? i} className="hover:bg-slate-50">
                          {tab.cols.map((c) => (
                            <td
                              key={c.key}
                              className={`px-4 py-3.5 text-slate-700 ${
                                c.right ? "whitespace-nowrap text-right tabular-nums" : ""
                              }`}
                            >
                              {c.cell(r)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Cards — below lg */}
                <ul className="divide-y divide-slate-100 lg:hidden">
                  {visible.map((r, i) => {
                    const statusCol = tab.cols.find((c) => c.kind === "status");
                    const amountCol = tab.cols.find((c) => c.kind === "amount");
                    const body = tab.cols.filter((c) => !c.kind);
                    return (
                      <li key={r.id ?? i} className="px-4 py-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold">{r.date}</p>
                          {statusCol && statusCol.cell(r)}
                        </div>

                        <dl className="mt-3 divide-y divide-slate-100 border border-slate-200 text-sm tabular-nums">
                          {body.map((c) => (
                            <div key={c.key} className="flex justify-between gap-3 px-3 py-2">
                              <dt className="shrink-0 text-slate-500">{c.label}</dt>
                              <dd className="min-w-0 break-words text-right font-semibold">
                                {c.cell(r)}
                              </dd>
                            </div>
                          ))}
                          {amountCol && (
                            <div className="flex justify-between gap-3 bg-[#745BE7]/5 px-3 py-2.5">
                              <dt className="font-semibold text-[#745BE7]">Amount</dt>
                              <dd>{amountCol.cell(r)}</dd>
                            </div>
                          )}
                        </dl>
                      </li>
                    );
                  })}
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
                  <button
                    type="button"
                    aria-label="Previous page"
                    disabled={cur <= 1}
                    onClick={() => setPage(cur - 1)}
                    className="flex h-9 w-9 items-center justify-center border border-slate-300 text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next page"
                    disabled={cur >= pages}
                    onClick={() => setPage(cur + 1)}
                    className="flex h-9 w-9 items-center justify-center border border-slate-300 text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </section>
        </main>
      </div>
    </>
  );
}