import { useNavigate } from "react-router-dom";
import React, { useEffect, useMemo, useState } from "react";

/* Tailwind CSS — brand colour #745BE7 (hover #5F46CC, soft #F1EEFC).
   No rounded utilities; the root also forces square corners. */

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');";

/* ---------- icons ---------- */
const Icon = ({ children, size = 16, className = "text-[#745BE7]" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 ${className}`}
  >
    {children}
  </svg>
);
const RupeeIcon = () => (
  <Icon>
    <path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6" />
  </Icon>
);
const PlusIcon = () => (
  <Icon>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);
const RefreshIcon = () => (
  <Icon>
    <path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5" />
  </Icon>
);
const SearchIcon = () => (
  <Icon className="text-gray-400">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </Icon>
);
const CalendarIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="16" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </Icon>
);
const FilterIcon = () => (
  <Icon>
    <path d="M3 5h18l-7 8v6l-4-2v-4z" />
  </Icon>
);
const CloseIcon = () => (
  <Icon size={20} className="text-gray-900">
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
);
const ChevronIcon = () => (
  <Icon size={14} className="text-gray-500">
    <path d="M6 9l6 6 6-6" />
  </Icon>
);
const HelpIcon = () => (
  <Icon size={15}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01" />
  </Icon>
);
const DocIcon = () => (
  <Icon size={15}>
    <path d="M6 3h9l4 4v14H6z" />
    <path d="M14 3v5h5M9 13h7M9 17h7" />
  </Icon>
);
const ArrowLeftIcon = () => (
  <Icon size={15} className="text-current">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Icon>
);
const ArrowRightIcon = () => (
  <Icon size={15} className="text-current">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);
const BoxIcon = () => (
  <svg
    width="64"
    height="64"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#745BE7"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3l8 4v10l-8 4-8-4V7z" />
    <path d="M4 7l8 4 8-4M12 11v10" />
  </svg>
);

/* ---------- helpers ---------- */
const money = (n, d = 2) =>
  `₹${Number(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: 2 })}`;
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();

const BTN =
  "inline-flex items-center justify-center gap-2 border px-4 py-[9px] text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";
const BTN_OUTLINE = `${BTN} border-[#745BE7] bg-white text-gray-900 hover:bg-[#F1EEFC]`;
const BTN_PRIMARY = `${BTN} border-[#745BE7] bg-[#745BE7] text-white hover:bg-[#5F46CC]`;
const FIELD =
  "w-full border border-gray-200 bg-white px-3.5 py-[10px] text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-[#745BE7] focus:ring-2 focus:ring-[#745BE7]/20";

const Select = ({ icon, children, className = "", ...props }) => (
  <div className={`relative ${className}`}>
    {icon && (
      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
        {icon}
      </span>
    )}
    <select
      {...props}
      className={`${FIELD} cursor-pointer appearance-none pr-9 ${icon ? "pl-10" : ""}`}
    >
      {children}
    </select>
    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
      <ChevronIcon />
    </span>
  </div>
);

const STATUS_STYLE = {
  Pending: "bg-amber-50 text-amber-700",
  New: "bg-[#F1EEFC] text-[#745BE7]",
  "Pickup Scheduled": "bg-blue-50 text-blue-700",
  "In Transit": "bg-sky-50 text-sky-700",
  "Return Received": "bg-green-50 text-green-700",
  Undelivered: "bg-red-50 text-red-700",
};

const Badge = ({ status }) => (
  <span
    className={`inline-block whitespace-nowrap px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[status] || "bg-gray-100 text-gray-700"}`}
  >
    {status}
  </span>
);

/* ---------- tabs ---------- */
const TABS = [
  {
    key: "pending",
    label: "Pending Requests",
    match: (r) => r.status === "Pending",
  },
  { key: "new", label: "New", match: (r) => r.status === "New" },
  {
    key: "pickup",
    label: "Pickup Scheduled",
    match: (r) => r.status === "Pickup Scheduled",
  },
  {
    key: "transit",
    label: "In Transit",
    match: (r) => r.status === "In Transit",
  },
  {
    key: "received",
    label: "Return Received",
    match: (r) => r.status === "Return Received",
  },
  {
    key: "undelivered",
    label: "Undelivered Returns",
    match: (r) => r.status === "Undelivered",
  },
  { key: "all", label: "All", match: () => true },
  {
    key: "refund",
    label: "Pending Refund",
    match: (r) => r.refundStatus === "Pending",
  },
];
const SHIPPING_TABS = new Set(["pickup", "transit", "received", "undelivered"]);

const DATE_RANGES = [
  { label: "Last 7 days", days: 7 },
  { label: "Last 30 days", days: 30 },
  { label: "Last 90 days", days: 90 },
  { label: "All time", days: null },
];

const ACTION_LABEL = {
  Pending: "Approve",
  New: "Schedule pickup",
  "Pickup Scheduled": "Track",
  "In Transit": "Track",
  "Return Received": "View",
  Undelivered: "Re-attempt",
};

/* ---------- sample data (replace with the `returns` prop) ---------- */
const WAREHOUSE = "Opposite city post office, Itwari, Nagpur 440002";
const SAMPLE_RETURNS = [
  {
    id: "RET-10231",
    date: daysAgo(1),
    status: "Pending",
    refundStatus: "Pending",
    buyer: { name: "Aarav Mehta", phone: "9876543210", city: "Pune" },
    product: { name: "Classic Analog Watch", sku: "WCH-101", qty: 1 },
    reason: "Product damaged",
    refund: { amount: 1249, mode: "Bank transfer" },
    courier: "India Post",
    awb: "",
    store: "The Watch Mania",
    warehouse: WAREHOUSE,
  },
  {
    id: "RET-10228",
    date: daysAgo(2),
    status: "New",
    refundStatus: "Pending",
    buyer: { name: "Sneha Kulkarni", phone: "9822011223", city: "Mumbai" },
    product: { name: "Leather Strap Watch", sku: "WCH-204", qty: 1 },
    reason: "Incorrect or incomplete address",
    refund: { amount: 1899, mode: "Wallet" },
    courier: "India Post",
    awb: "",
    store: "The Watch Mania",
    warehouse: WAREHOUSE,
  },
  {
    id: "RET-10215",
    date: daysAgo(4),
    status: "Pickup Scheduled",
    refundStatus: "Pending",
    buyer: { name: "Rohit Sharma", phone: "9988776655", city: "Delhi" },
    product: { name: "Smart Band Pro", sku: "BND-310", qty: 2 },
    reason: "Customer refused delivery",
    refund: { amount: 2498, mode: "Bank transfer" },
    courier: "Speed Post",
    awb: "JI604529011IN",
    store: "The Watch Mania",
    warehouse: WAREHOUSE,
  },
  {
    id: "RET-10199",
    date: daysAgo(6),
    status: "In Transit",
    refundStatus: "Pending",
    buyer: { name: "Priya Nair", phone: "9745012345", city: "Kochi" },
    product: { name: "Classic Analog Watch", sku: "WCH-101", qty: 1 },
    reason: "Customer not available",
    refund: { amount: 1249, mode: "Wallet" },
    courier: "Speed Post",
    awb: "JI604528977IN",
    store: "The Watch Mania",
    warehouse: WAREHOUSE,
  },
  {
    id: "RET-10170",
    date: daysAgo(9),
    status: "In Transit",
    refundStatus: "Pending",
    buyer: { name: "Imran Khan", phone: "9811122233", city: "Lucknow" },
    product: { name: "Digital Sports Watch", sku: "WCH-415", qty: 1 },
    reason: "Phone unreachable",
    refund: { amount: 999, mode: "Bank transfer" },
    courier: "India Post",
    awb: "JI604528640IN",
    store: "Time Hub",
    warehouse: WAREHOUSE,
  },
  {
    id: "RET-10142",
    date: daysAgo(14),
    status: "Return Received",
    refundStatus: "Pending",
    buyer: { name: "Kavita Joshi", phone: "9890098900", city: "Nashik" },
    product: { name: "Leather Strap Watch", sku: "WCH-204", qty: 1 },
    reason: "Customer requested future date",
    refund: { amount: 1899, mode: "Bank transfer" },
    courier: "Speed Post",
    awb: "JI604528233IN",
    store: "The Watch Mania",
    warehouse: WAREHOUSE,
  },
  {
    id: "RET-10098",
    date: daysAgo(21),
    status: "Return Received",
    refundStatus: "Processed",
    buyer: { name: "Manish Gupta", phone: "9300112233", city: "Bhopal" },
    product: { name: "Smart Band Pro", sku: "BND-310", qty: 1 },
    reason: "Payment not ready (COD)",
    refund: { amount: 1249, mode: "Wallet" },
    courier: "India Post",
    awb: "JI604527811IN",
    store: "Time Hub",
    warehouse: WAREHOUSE,
  },
  {
    id: "RET-10066",
    date: daysAgo(27),
    status: "Undelivered",
    refundStatus: "—",
    buyer: { name: "Divya Rao", phone: "9448123456", city: "Mysuru" },
    product: { name: "Digital Sports Watch", sku: "WCH-415", qty: 1 },
    reason: "Out of delivery area",
    refund: { amount: 999, mode: "Bank transfer" },
    courier: "Speed Post",
    awb: "JI604527402IN",
    store: "The Watch Mania",
    warehouse: WAREHOUSE,
  },
  {
    id: "RET-09944",
    date: daysAgo(55),
    status: "Return Received",
    refundStatus: "Processed",
    buyer: { name: "Ankit Verma", phone: "9123409876", city: "Jaipur" },
    product: { name: "Classic Analog Watch", sku: "WCH-101", qty: 1 },
    reason: "Office/premises closed",
    refund: { amount: 1249, mode: "Bank transfer" },
    courier: "India Post",
    awb: "JI604525199IN",
    store: "Time Hub",
    warehouse: WAREHOUSE,
  },
];

/* ---------- table cells ---------- */
const Mono = ({ children }) => (
  <span className="font-['JetBrains_Mono',monospace] text-[13px] text-gray-900">
    {children}
  </span>
);
const Sub = ({ children }) => (
  <div className="mt-0.5 text-xs text-gray-500">{children}</div>
);

const CELLS = {
  request: {
    label: "Request ID & Date",
    render: (r) => (
      <>
        <Mono>{r.id}</Mono>
        <Sub>{fmtDate(r.date)}</Sub>
      </>
    ),
  },
  returnDetails: {
    label: "Return Details",
    render: (r) => (
      <>
        <Mono>{r.id}</Mono>
        <Sub>{fmtDate(r.date)}</Sub>
      </>
    ),
  },
  buyer: {
    label: "Buyer Details",
    render: (r) => (
      <>
        <div className="font-medium text-gray-900">{r.buyer.name}</div>
        <Sub>
          {r.buyer.phone} · {r.buyer.city}
        </Sub>
      </>
    ),
  },
  product: {
    label: "Product Details",
    render: (r) => (
      <>
        <div className="font-medium text-gray-900">{r.product.name}</div>
        <Sub>
          {r.product.sku} · Qty {r.product.qty}
        </Sub>
      </>
    ),
  },
  reason: {
    label: "Return Reason",
    render: (r) => <span className="text-gray-900">{r.reason}</span>,
  },
  shipping: {
    label: "Shipping Details",
    render: (r) => (
      <>
        <div className="font-medium text-gray-900">{r.courier}</div>
        <Sub>{r.awb ? <Mono>{r.awb}</Mono> : "AWB not assigned"}</Sub>
      </>
    ),
  },
  warehouse: {
    label: "Warehouse Address",
    render: (r) => <span className="text-gray-500">{r.warehouse}</span>,
  },
  refund: {
    label: "Refund Details",
    render: (r) => (
      <>
        <div className="font-semibold text-gray-900">
          {money(r.refund.amount)}
        </div>
        <Sub>
          {r.refund.mode} ·{" "}
          {r.refundStatus === "—" ? "No refund" : r.refundStatus}
        </Sub>
      </>
    ),
  },
  status: { label: "Status", render: (r) => <Badge status={r.status} /> },
};
const REQUEST_COLS = [
  "request",
  "buyer",
  "product",
  "reason",
  "refund",
  "status",
];
const SHIPPING_COLS = [
  "returnDetails",
  "product",
  "shipping",
  "warehouse",
  "refund",
  "status",
];

/* ---------- component ---------- */
export default function Returns({
  returns = SAMPLE_RETURNS,
  walletBalance = 16.55,
  remittance = 0,
  userName = "twm",
  userInitials = "TW",
  onAddReturn,
  onAction,
  onOpenFaqs,
  onOpenApiDocs,
}) {
  const [tab, setTab] = useState("pending");
  const [query, setQuery] = useState("");
  const [rangeIdx, setRangeIdx] = useState(1);
  const [status, setStatus] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const EMPTY_FILTERS = { reason: "", store: "", courier: "" };
  const [applied, setApplied] = useState(EMPTY_FILTERS);
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [pageSize, setPageSize] = useState(15);
  const [page, setPage] = useState(1);

  const range = DATE_RANGES[rangeIdx];
  const uniq = (key) => [
    ...new Set(returns.map((r) => r[key]).filter(Boolean)),
  ];
  const reasons = uniq("reason"),
    stores = uniq("store"),
    couriers = uniq("courier");
  const statuses = uniq("status");
  const activeFilters = Object.values(applied).filter(Boolean).length;

  const navigate = useNavigate();
  const handleAddReturn = () =>
  onAddReturn ? onAddReturn() : navigate("/returns/new");

  /* everything except the tab */
  const base = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cutoff = range.days ? Date.now() - range.days * 86400000 : 0;
    return returns.filter((r) => {
      if (cutoff && new Date(r.date).getTime() < cutoff) return false;
      if (status && r.status !== status) return false;
      if (applied.reason && r.reason !== applied.reason) return false;
      if (applied.store && r.store !== applied.store) return false;
      if (applied.courier && r.courier !== applied.courier) return false;
      if (q) {
        const hay = [
          r.id,
          r.awb,
          r.product.sku,
          r.product.name,
          r.buyer.name,
          r.buyer.phone,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [returns, query, range, status, applied]);

  const counts = useMemo(
    () =>
      Object.fromEntries(TABS.map((t) => [t.key, base.filter(t.match).length])),
    [base],
  );

  const currentTab = TABS.find((t) => t.key === tab);
  const rows = base.filter(currentTab.match);
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = rows.slice((safePage - 1) * pageSize, safePage * pageSize);
  const startIdx = rows.length ? (safePage - 1) * pageSize + 1 : 0;
  const endIdx = Math.min(safePage * pageSize, rows.length);

  const cols = (SHIPPING_TABS.has(tab) ? SHIPPING_COLS : REQUEST_COLS).map(
    (k) => CELLS[k],
  );

  const resetPage = (fn) => (v) => {
    fn(v);
    setPage(1);
  };

  const openDrawer = () => {
    setDraft(applied);
    setDrawerOpen(true);
  };
  const closeDrawer = () => setDrawerOpen(false);
  const applyFilters = () => {
    setApplied(draft);
    setPage(1);
    setDrawerOpen(false);
  };
  const resetAll = () => {
    setDraft(EMPTY_FILTERS);
    setApplied(EMPTY_FILTERS);
    setPage(1);
  };

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const actionBtn = (r) => (
    <button type="button" className={BTN_OUTLINE} onClick={() => onAction?.(r)}>
      {ACTION_LABEL[r.status] || "View"}
    </button>
  );

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-gray-900 [&_*]:!rounded-none">
      <style>{FONT_IMPORT}</style>

      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
        <h1 className="m-0 text-[22px] font-bold text-gray-900">Returns</h1>
      </header>

      <main className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 pb-14 pt-6 sm:px-10">
        {/* Links / search / add */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-5 text-sm font-medium text-[#745BE7]">
            <button
              type="button"
              onClick={onOpenFaqs}
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <HelpIcon /> FAQs
            </button>
            <button
              type="button"
              onClick={onOpenApiDocs}
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <DocIcon /> API Help Doc
            </button>
          </div>
          <div className="relative order-3 w-full md:order-none md:ml-auto md:w-auto md:flex-1 md:max-w-md">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
              <SearchIcon />
            </span>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search via order ID, Product SKU, AWB…"
              aria-label="Search returns"
              className={`${FIELD} pl-10`}
            />
          </div>
          <button
            type="button"
            className={`${BTN_PRIMARY} ml-auto md:ml-0`}
            onClick={handleAddReturn}
          >
            <Icon className="text-white">
              <path d="M12 5v14M5 12h14" />
            </Icon>{" "}
            Add Return
          </button>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          className="flex overflow-x-auto overflow-y-hidden border-b border-gray-200 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setTab(t.key);
                  setPage(1);
                }}
                className={`shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#745BE7] shadow-[inset_0_-2px_0_#745BE7]"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {t.label}
                <span
                  className={`ml-2 px-1.5 py-0.5 text-xs ${active ? "bg-[#F1EEFC] text-[#745BE7]" : "bg-gray-100 text-gray-500"}`}
                >
                  {counts[t.key]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap">
          <Select
            icon={<CalendarIcon />}
            aria-label="Date range"
            value={rangeIdx}
            className="lg:w-56"
            onChange={(e) => {
              setRangeIdx(Number(e.target.value));
              setPage(1);
            }}
          >
            {DATE_RANGES.map((d, i) => (
              <option key={d.label} value={i}>
                {d.label}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Status"
            value={status}
            onChange={(e) => resetPage(setStatus)(e.target.value)}
            className="lg:w-56"
          >
            <option value="">Select Status</option>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
          <button
            type="button"
            onClick={openDrawer}
            className={`${BTN_OUTLINE} relative sm:col-span-2 lg:col-span-1`}
          >
            <FilterIcon /> More Filters
            {activeFilters > 0 && (
              <span className="bg-[#745BE7] px-1.5 text-xs font-semibold text-white">
                {activeFilters}
              </span>
            )}
          </button>
        </div>

        <p className="m-0 text-sm text-gray-500">
          {rows.length} {rows.length === 1 ? "order" : "orders"} for{" "}
          {range.label}
        </p>

        {/* Table */}
        <section className="border border-gray-200 bg-white">
          {rows.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <div className="flex h-24 w-24 items-center justify-center bg-[#F1EEFC]">
                <BoxIcon />
              </div>
              <h2 className="m-0 mt-5 text-base font-semibold text-gray-900">
                No orders found
              </h2>
              <p className="m-0 mt-1 text-sm text-gray-500">
                Try a different tab, date range or filter.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile cards */}
              <ul className="m-0 list-none divide-y divide-gray-200 p-0 md:hidden">
                {pageRows.map((r) => (
                  <li key={r.id} className="px-4 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Mono>{r.id}</Mono>
                        <Sub>{fmtDate(r.date)}</Sub>
                      </div>
                      <Badge status={r.status} />
                    </div>
                    <div className="mt-3 text-sm">
                      <div className="font-medium text-gray-900">
                        {r.product.name}
                      </div>
                      <Sub>
                        {r.product.sku} · Qty {r.product.qty}
                      </Sub>
                    </div>
                    <div className="mt-2 text-sm text-gray-500">
                      {r.buyer.name} · {r.buyer.city}
                    </div>
                    <div className="mt-1 text-sm text-gray-500">{r.reason}</div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-gray-900">
                        {money(r.refund.amount)}
                      </span>
                      {actionBtn(r)}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Tablet / desktop table */}
              <div className="hidden overflow-x-auto md:block [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      {cols.map((c) => (
                        <th
                          key={c.label}
                          className="px-4 py-3 font-semibold first:pl-6"
                        >
                          {c.label}
                        </th>
                      ))}
                      <th className="px-4 py-3 pr-6 text-right font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {pageRows.map((r) => (
                      <tr key={r.id} className="align-top">
                        {cols.map((c) => (
                          <td key={c.label} className="px-4 py-4 first:pl-6">
                            {c.render(r)}
                          </td>
                        ))}
                        <td className="px-4 py-4 pr-6 text-right">
                          {actionBtn(r)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-4 py-3 sm:px-6">
            <label className="flex items-center gap-2 text-xs font-medium text-gray-900">
              Items per page
              <Select
                aria-label="Items per page"
                value={pageSize}
                className="w-24"
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
              >
                {[15, 30, 50].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </Select>
            </label>
            <span className="text-xs text-gray-500">
              {startIdx}–{endIdx} of {rows.length}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                className={BTN_OUTLINE}
                disabled={safePage <= 1}
                onClick={() => setPage(safePage - 1)}
              >
                <ArrowLeftIcon /> Prev
              </button>
              <button
                type="button"
                className={BTN_OUTLINE}
                disabled={safePage >= totalPages}
                onClick={() => setPage(safePage + 1)}
              >
                Next <ArrowRightIcon />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Filters drawer (right side) */}
      <div
        className={`fixed inset-0 z-50 ${drawerOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!drawerOpen}
      >
        <div
          onClick={closeDrawer}
          className={`absolute inset-0 bg-black/30 transition-opacity duration-200 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          role="dialog"
          aria-label="Filters"
          className={`absolute right-0 top-0 flex h-full w-full flex-col border-l border-gray-200 bg-white transition-transform duration-200 sm:w-[380px] ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <h2 className="m-0 text-lg font-semibold text-gray-900">Filters</h2>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close filters"
              className="p-1"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            {[
              {
                key: "reason",
                label: "Reason",
                placeholder: "Select Reason",
                options: reasons,
              },
              {
                key: "store",
                label: "Store Name",
                placeholder: "Select Store Name",
                options: stores,
              },
              {
                key: "courier",
                label: "Couriers",
                placeholder: "Select Couriers",
                options: couriers,
              },
            ].map((f) => (
              <div key={f.key}>
                <label
                  htmlFor={`f-${f.key}`}
                  className="mb-2 block text-sm font-medium text-gray-900"
                >
                  {f.label}
                </label>
                <Select
                  id={`f-${f.key}`}
                  value={draft[f.key]}
                  onChange={(e) =>
                    setDraft({ ...draft, [f.key]: e.target.value })
                  }
                >
                  <option value="">{f.placeholder}</option>
                  {f.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </Select>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-4 border-t border-gray-200 px-6 py-4">
            <button
              type="button"
              onClick={resetAll}
              className="text-sm font-semibold text-[#745BE7] hover:underline"
            >
              Reset All
            </button>
            <button
              type="button"
              onClick={applyFilters}
              className={BTN_PRIMARY}
            >
              Apply Filters
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
