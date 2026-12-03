import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Receipt,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

/**
 * Freight & VAS charges — stats, tabs, filters, table (md+) / cards (mobile)
 * Tailwind CSS + lucide-react. Inter font, square corners, theme #745BE7.
 *
 * Dummy data is generated below. Replace FREIGHT_ROWS / VAS_ROWS with API
 * data (same shape) or pass `freightRows` / `vasRows` as props.
 * Renders page content only — keep your <Topbar /> outside.
 */

const BRAND = "#745BE7";

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');";

/* ---------------- dummy data ---------------- */
const DAY = 86400000;
const COURIERS = ["Speed Post", "Express Parcel", "Business Parcel"];
const REGIONS = ["Within city", "Within zone", "Metro", "Rest of India"];
const SHIP_STATUS = ["Delivered", "In transit", "Out for delivery", "RTO"];
const BILLING = ["Invoiced", "Pending", "On hold"];
const SERVICES = ["COD fee", "Insurance", "RTO charge", "Packaging"];

const pick = (arr, i, step) => arr[(i * step + (i >> 1)) % arr.length];

const FREIGHT_ROWS = Array.from({ length: 34 }, (_, i) => {
  const charges = 60 + ((i * 37) % 240);
  const billing = pick(BILLING, i, 7);
  return {
    id: `ZP${100245 + i * 13}`,
    date: Date.now() - ((i * 2 + (i % 3)) % 88) * DAY,
    awb: `JI6045${38400 + i * 37}IN`,
    courier: pick(COURIERS, i, 5),
    region: pick(REGIONS, i, 3),
    shipStatus: pick(SHIP_STATUS, i, 11),
    charges,
    total: charges + (i % 4 === 0 ? 40 : 18),
    onHold: billing === "On hold" ? charges : 0,
    billing,
  };
});

const VAS_ROWS = Array.from({ length: 16 }, (_, i) => ({
  id: `ZP${100302 + i * 17}`,
  date: Date.now() - ((i * 5) % 80) * DAY,
  awb: `JI6045${39100 + i * 41}IN`,
  service: pick(SERVICES, i, 3),
  amount: 15 + ((i * 23) % 90),
  billing: pick(BILLING, i, 5),
}));

/* ---------------- helpers ---------------- */
const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
const fmtDate = (t) =>
  new Date(t).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const BILLING_CLS = {
  Invoiced: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  "On hold": "bg-red-50 text-red-600",
};
const SHIP_CLS = {
  Delivered: "bg-emerald-50 text-emerald-700",
  "In transit": "bg-sky-50 text-sky-700",
  "Out for delivery": "bg-[#745BE7]/10 text-[#745BE7]",
  RTO: "bg-red-50 text-red-600",
};

const Badge = ({ cls, children }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap px-2 py-1 text-xs font-semibold ${cls}`}
  >
    {children}
  </span>
);

const DATE_RANGES = [
  { v: 7, label: "Last 7 days" },
  { v: 30, label: "Last 30 days" },
  { v: 90, label: "Last 90 days" },
];

function Select({ value, onChange, label, options }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className={`w-full appearance-none border bg-white py-2.5 pl-3 pr-8 text-sm outline-none transition focus:border-[#745BE7] focus:ring-1 focus:ring-[#745BE7] ${
          value === "all" ? "border-slate-300 text-slate-500" : "border-[#745BE7] text-slate-900"
        }`}
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
      />
    </div>
  );
}

const opts = (all, list) => [
  { v: "all", label: all },
  ...list.map((x) => ({ v: x, label: x })),
];

/* ---------------- page ---------------- */
export default function FreightCharges({
  freightRows = FREIGHT_ROWS,
  vasRows = VAS_ROWS,
}) {
  const [tab, setTab] = useState("freight");
  const [query, setQuery] = useState("");
  const [days, setDays] = useState("30");
  const [region, setRegion] = useState("all");
  const [courier, setCourier] = useState("all");
  const [shipStatus, setShipStatus] = useState("all");
  const [billing, setBilling] = useState("all");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const isFreight = tab === "freight";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const since = Date.now() - Number(days) * DAY;
    const base = isFreight ? freightRows : vasRows;
    return base
      .filter((r) => r.date >= since)
      .filter((r) => billing === "all" || r.billing === billing)
      .filter(
        (r) =>
          !isFreight ||
          ((region === "all" || r.region === region) &&
            (courier === "all" || r.courier === courier) &&
            (shipStatus === "all" || r.shipStatus === shipStatus))
      )
      .filter(
        (r) =>
          !q || r.id.toLowerCase().includes(q) || r.awb.toLowerCase().includes(q)
      )
      .sort((a, b) => b.date - a.date);
  }, [isFreight, freightRows, vasRows, query, days, region, courier, shipStatus, billing]);

  // stats follow the date range + search, across both tabs
  const stats = useMemo(() => {
    const since = Date.now() - Number(days) * DAY;
    const f = freightRows.filter((r) => r.date >= since);
    const v = vasRows.filter((r) => r.date >= since);
    const sum = (arr, k) => arr.reduce((s, r) => s + r[k], 0);
    return [
      { label: "Total freight charges", value: sum(f, "total") },
      {
        label: "Uninvoiced freight charges",
        value: f.filter((r) => r.billing === "Pending").reduce((s, r) => s + r.total, 0),
      },
      { label: "Total on-hold amount", value: sum(f, "onHold") },
      { label: "VAS charges", value: sum(v, "amount") },
    ];
  }, [freightRows, vasRows, days]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  useEffect(() => setPage(1), [tab, query, days, region, courier, shipStatus, billing, pageSize]);
  const current = Math.min(page, pages);
  const start = (current - 1) * pageSize;
  const rows = filtered.slice(start, start + pageSize);

  const hasFilters =
    query || region !== "all" || courier !== "all" || shipStatus !== "all" || billing !== "all" || days !== "30";
  const activeFilters = [
    days !== "30",
    isFreight && region !== "all",
    isFreight && courier !== "all",
    isFreight && shipStatus !== "all",
    billing !== "all",
  ].filter(Boolean).length;
  const clearAll = () => {
    setQuery("");
    setRegion("all");
    setCourier("all");
    setShipStatus("all");
    setBilling("all");
    setDays("30");
  };

  const downloadCsv = () => {
    const head = isFreight
      ? ["Order ID", "AWB date", "AWB", "Courier", "Region", "Shipment status", "Charges", "Total freight", "On hold", "Billing status"]
      : ["Order ID", "Date", "AWB", "Service", "Amount", "Billing status"];
    const lines = filtered.map((r) =>
      (isFreight
        ? [r.id, new Date(r.date).toISOString().slice(0, 10), r.awb, r.courier, r.region, r.shipStatus, r.charges, r.total, r.onHold, r.billing]
        : [r.id, new Date(r.date).toISOString().slice(0, 10), r.awb, r.service, r.amount, r.billing]
      ).join(",")
    );
    const blob = new Blob([[head.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${isFreight ? "freight" : "vas"}-charges-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filterControls = (
    <>
      <Select
        value={days}
        onChange={setDays}
        label="Date range"
        options={DATE_RANGES.map((d) => ({ v: String(d.v), label: d.label }))}
      />
      {isFreight && (
        <>
          <Select value={region} onChange={setRegion} label="Region type" options={opts("Region type", REGIONS)} />
          <Select value={courier} onChange={setCourier} label="Courier" options={opts("Courier", COURIERS)} />
          <Select value={shipStatus} onChange={setShipStatus} label="Shipping status" options={opts("Shipping status", SHIP_STATUS)} />
        </>
      )}
      <Select value={billing} onChange={setBilling} label="Billing status" options={opts("Billing status", BILLING)} />
    </>
  );

  const th = "px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500";

  return (
    <>
      <style>{FONT_IMPORT}</style>

      <div className="min-h-screen w-full bg-slate-50 font-['Inter',sans-serif] text-slate-900 [&_*]:!rounded-none">
        <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
          <h1 className="text-xl font-bold">Freight &amp; VAS charges</h1>
        </header>

        <main className="mx-auto max-w-[1400px] space-y-4 p-4 max-[720px]:pb-28 sm:space-y-5 sm:p-6">
          {/* Stats */}
          <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="border border-slate-200 border-l-[3px] border-l-[#745BE7] bg-white p-3 sm:p-4">
                <p className="text-xs text-slate-500">{s.label}</p>
                <p className="mt-1.5 text-lg font-bold tabular-nums sm:text-xl">{money(s.value)}</p>
              </div>
            ))}
          </section>

          <section className="border border-slate-200 bg-white">
            {/* Tabs */}
            <div className="flex border-b border-slate-200 px-2 sm:px-4">
              {[
                ["freight", "Freight charges"],
                ["vas", "VAS charges"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`-mb-px border-b-2 px-4 py-3 text-sm font-semibold transition ${
                    tab === id
                      ? "border-[#745BE7] text-[#745BE7]"
                      : "border-transparent text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Filters */}
            <div className="space-y-3 border-b border-slate-200 p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative min-w-0 flex-1 sm:max-w-xs sm:flex-none sm:basis-72">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search AWB or Order ID"
                    aria-label="Search AWB or Order ID"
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
                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="hidden items-center gap-1 px-2 py-2 text-sm font-medium text-[#745BE7] hover:underline sm:inline-flex"
                  >
                    <X size={14} /> Clear
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Filters"
                  aria-expanded={filtersOpen}
                  onClick={() => setFiltersOpen((v) => !v)}
                  className={`relative ml-auto flex h-[42px] w-[42px] shrink-0 items-center justify-center border transition lg:hidden ${
                    filtersOpen || activeFilters
                      ? "border-[#745BE7] bg-[#745BE7]/5 text-[#745BE7]"
                      : "border-slate-300 bg-white text-slate-600"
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
                  onClick={downloadCsv}
                  disabled={!filtered.length}
                  aria-label="Download CSV"
                  title="Download CSV"
                  className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center border border-slate-300 bg-white text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] lg:ml-auto disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Download size={16} />
                </button>
              </div>

              {/* Desktop: inline */}
              <div className="hidden grid-cols-5 gap-3 lg:grid">{filterControls}</div>
              {/* Mobile / tablet: opened by the filter icon */}
              {filtersOpen && (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:hidden">
                  {filterControls}
                </div>
              )}
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#745BE7] hover:underline sm:hidden"
                >
                  <X size={14} /> Clear filters
                </button>
              )}
            </div>

            {/* Empty */}
            {rows.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-16 text-center">
                <Receipt size={28} className="text-slate-300" />
                <p className="mt-3 text-sm font-semibold">No charges found</p>
                <p className="mt-1 text-xs text-slate-500">Try changing the filters or search.</p>
              </div>
            ) : (
              <>
                {/* Table — md+ */}
                <div className="hidden overflow-x-auto md:block [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {isFreight ? (
                    <table className="w-full min-w-[980px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50">
                          <th className={th}>Order ID</th>
                          <th className={th}>AWB date</th>
                          <th className={th}>Shipping details</th>
                          <th className={th}>Status</th>
                          <th className={`${th} text-right`}>Charges</th>
                          <th className={`${th} text-right`}>Total freight</th>
                          <th className={`${th} text-right`}>On hold</th>
                          <th className={th}>Billing</th>
                          <th className={`${th} text-right`}>Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 tabular-nums">
                        {rows.map((r) => (
                          <tr key={r.id} className="hover:bg-slate-50">
                            <td className="whitespace-nowrap px-4 py-3.5 font-semibold">{r.id}</td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">{fmtDate(r.date)}</td>
                            <td className="px-4 py-3.5">
                              <p className="font-['JetBrains_Mono',monospace] text-[13px] font-semibold">{r.awb}</p>
                              <p className="mt-0.5 text-xs text-slate-500">{r.courier} · {r.region}</p>
                            </td>
                            <td className="px-4 py-3.5"><Badge cls={SHIP_CLS[r.shipStatus]}>{r.shipStatus}</Badge></td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-right">{money(r.charges)}</td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold">{money(r.total)}</td>
                            <td className={`whitespace-nowrap px-4 py-3.5 text-right ${r.onHold ? "font-semibold text-red-600" : "text-slate-400"}`}>
                              {r.onHold ? money(r.onHold) : "—"}
                            </td>
                            <td className="px-4 py-3.5"><Badge cls={BILLING_CLS[r.billing]}>{r.billing}</Badge></td>
                            <td className="px-4 py-3.5 text-right">
                              <button type="button" aria-label={`View ${r.id}`} title="View details" className="inline-flex p-1.5 text-slate-500 transition hover:bg-[#745BE7]/10 hover:text-[#745BE7]">
                                <Eye size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <table className="w-full min-w-[700px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50">
                          <th className={th}>Order ID</th>
                          <th className={th}>Date</th>
                          <th className={th}>AWB</th>
                          <th className={th}>Service</th>
                          <th className={`${th} text-right`}>Amount</th>
                          <th className={th}>Billing</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 tabular-nums">
                        {rows.map((r) => (
                          <tr key={r.id} className="hover:bg-slate-50">
                            <td className="whitespace-nowrap px-4 py-3.5 font-semibold">{r.id}</td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">{fmtDate(r.date)}</td>
                            <td className="px-4 py-3.5 font-['JetBrains_Mono',monospace] text-[13px] font-semibold">{r.awb}</td>
                            <td className="px-4 py-3.5">{r.service}</td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold">{money(r.amount)}</td>
                            <td className="px-4 py-3.5"><Badge cls={BILLING_CLS[r.billing]}>{r.billing}</Badge></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                {/* Cards — below md */}
                <ul className="divide-y divide-slate-100 md:hidden">
                  {rows.map((r) => (
                    <li key={r.id} className="px-4 py-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-bold">{r.id}</p>
                          <p className="mt-0.5 truncate font-['JetBrains_Mono',monospace] text-xs text-slate-500">{r.awb}</p>
                        </div>
                        <Badge cls={BILLING_CLS[r.billing]}>{r.billing}</Badge>
                      </div>
                      <dl className="mt-3 divide-y divide-slate-100 border border-slate-200 text-sm tabular-nums">
                        {(isFreight
                          ? [
                              ["Date", fmtDate(r.date)],
                              ["Courier", `${r.courier} · ${r.region}`],
                              ["Status", r.shipStatus],
                              ["Charges", money(r.charges)],
                              ["On hold", r.onHold ? money(r.onHold) : "—"],
                            ]
                          : [
                              ["Date", fmtDate(r.date)],
                              ["Service", r.service],
                            ]
                        ).map(([k, v]) => (
                          <div key={k} className="flex items-center justify-between gap-3 px-3 py-2">
                            <dt className="text-slate-500">{k}</dt>
                            <dd className="text-right font-semibold">{v}</dd>
                          </div>
                        ))}
                        <div className="flex items-center justify-between gap-3 bg-[#745BE7]/5 px-3 py-2.5">
                          <dt className="font-semibold text-[#745BE7]">{isFreight ? "Total freight" : "Amount"}</dt>
                          <dd className="text-base font-bold">{money(isFreight ? r.total : r.amount)}</dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ul>

                {/* Pagination */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-sm">
                  <label className="hidden items-center gap-2 text-slate-500 sm:flex">
                    Items per page
                    <select
                      value={pageSize}
                      onChange={(e) => setPageSize(Number(e.target.value))}
                      className="border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none focus:border-[#745BE7]"
                    >
                      {[10, 15, 25, 50].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {start + 1}–{start + rows.length} of {filtered.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPage(current - 1)}
                      disabled={current === 1}
                      aria-label="Previous page"
                      className="inline-flex h-9 w-9 items-center justify-center border border-slate-300 text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-300 disabled:hover:text-slate-600"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPage(current + 1)}
                      disabled={current === pages}
                      aria-label="Next page"
                      className="inline-flex h-9 w-9 items-center justify-center border border-slate-300 text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-300 disabled:hover:text-slate-600"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>
        </main>
      </div>
    </>
  );
}