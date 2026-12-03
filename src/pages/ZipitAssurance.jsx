
// this page for NDR RTO

import { memo, useCallback, useEffect, useMemo, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  Search,
  Download,
  SlidersHorizontal,
  AlertTriangle,
  Hourglass,
  Phone,
  MapPin,
  RotateCcw,
  Undo2,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- sample data (replace with the `orders` prop) ---------- */

const DAY = 864e5;
const now = Date.now();

const DEMO = [
  { id: "ORD-1312", awb: "JI604538321IN", courier: "Speed Post", product: "Casio Analog Silver", amount: 1249, payment: "COD", customer: "Katoshe Jakha", phone: "9000000011", address: "House 12, Main Road", city: "Karbi Anglong", state: "Assam", pincode: "782490", attempts: 2, reason: "Customer not available", attemptAt: now - 1 * DAY, inputRequired: true, critical: false, lastActionBy: null, status: "ndr" },
  { id: "ORD-1311", awb: "JI604528593IN", courier: "Speed Post", product: "G-Shock Silver", amount: 1999, payment: "COD", customer: "Lokesh Makwane", phone: "9000000012", address: "Plot 4, Shivaji Nagar", city: "Raigad", state: "Maharashtra", pincode: "402201", attempts: 3, reason: "Address incomplete", attemptAt: now - 2 * DAY, inputRequired: true, critical: true, lastActionBy: "Courier", lastActionAt: now - 1 * DAY, status: "ndr" },
  { id: "ORD-1298", awb: "JI604528222IN", courier: "Speed Post", product: "AE 1200 Leather", amount: 1699, payment: "Prepaid", customer: "Jitendra Singh", phone: "9000000013", address: "Near Post Office, Itwari", city: "Bijnor", state: "Uttar Pradesh", pincode: "246701", attempts: 1, reason: "Refused by customer", attemptAt: now - 5 * DAY, inputRequired: false, critical: true, lastActionBy: "Seller", lastActionAt: now - 4 * DAY, status: "ndr" },
  { id: "ORD-1285", awb: "JI604527995IN", courier: "Speed Post", product: "G-Shock Tiffany", amount: 1999, payment: "COD", customer: "Mohan", phone: "9000000014", address: "Ward 7, Station Road", city: "Sonitpur", state: "Assam", pincode: "784103", attempts: 2, reason: "Phone unreachable", attemptAt: now - 9 * DAY, inputRequired: true, critical: false, lastActionBy: null, status: "ndr" },
  { id: "ORD-1277", awb: "JI604527023IN", courier: "Speed Post", product: "Casio Analog Black", amount: 1249, payment: "COD", customer: "Mrs Siddiquee", phone: "9000000015", address: "Gali 3, Old Market", city: "Araria", state: "Bihar", pincode: "854311", attempts: 1, reason: "Customer not available", attemptAt: now - 14 * DAY, inputRequired: false, critical: false, lastActionBy: "System", lastActionAt: now - 13 * DAY, status: "ndr" },
  { id: "ORD-1260", awb: "JI604527010IN", courier: "Speed Post", product: "Sport Tiffany PU", amount: 1999, payment: "Prepaid", customer: "Shiban Pun", phone: "9000000016", address: "Sector 18", city: "Noida", state: "Uttar Pradesh", pincode: "201301", attempts: 2, reason: "Delivered after reattempt", attemptAt: now - 6 * DAY, inputRequired: false, critical: false, lastActionBy: "Courier", lastActionAt: now - 6 * DAY, status: "delivered" },
  { id: "ORD-1244", awb: "JI604526901IN", courier: "Speed Post", product: "Casio Analog Cool Look", amount: 1249, payment: "COD", customer: "Hunny Kayat", phone: "9000000017", address: "Model Town", city: "Rewari", state: "Haryana", pincode: "123501", attempts: 3, reason: "Refused by customer", attemptAt: now - 20 * DAY, inputRequired: false, critical: false, lastActionBy: "Seller", lastActionAt: now - 19 * DAY, status: "rto" },
];

/* ---------- constants (module scope) ---------- */

const TABS = [
  { key: "ndr", label: "Unsuccessful Deliveries" },
  { key: "delivered", label: "Delivered" },
  { key: "rto", label: "RTO" },
];

const RANGES = [
  { value: 7, label: "Last 7 days" },
  { value: 30, label: "Last 30 days" },
  { value: 90, label: "Last 90 days" },
];

const PAGE_SIZES = [15, 30, 50];

const EMPTY_METRICS = {
  extraRevenue: 0,
  rtoSaved: 0,
  totalValue: 0,
  positiveResponses: 0,
  delivered: 0,
};

const METRICS = [
  { key: "extraRevenue", label: "Extra Revenue Realised", money: true, tip: "Revenue from orders that were delivered after a Delivery Boost reattempt." },
  { key: "rtoSaved", label: "RTO Cost Saved", money: true, tip: "Return shipping cost avoided by getting orders delivered." },
  { key: "totalValue", label: "Total Value Added", money: true, tip: "Extra revenue realised plus RTO cost saved." },
  { key: "positiveResponses", label: "Buyer Positive Responses", tip: "Buyers who confirmed they want the delivery." },
  { key: "delivered", label: "Shipments Delivered", tip: "Shipments delivered through Delivery Boost." },
];

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" });

const inputBase =
  "w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]";

/* ---------- hooks ---------- */

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);

    setMatches(mq.matches);
    mq.addEventListener("change", onChange);

    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

function useDebounced(value, ms = 250) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms);

    return () => clearTimeout(t);
  }, [value, ms]);

  return debounced;
}

/* ---------- small components ---------- */

function Header({ title }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
      <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
        {title} <Info size={15} className="text-slate-400" />
      </h1>
    </header>
  );
}

function Tip({ text }) {
  return (
    <span className="group relative inline-flex align-middle">
      <Info size={13} className="cursor-help text-slate-400" />
      <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden w-56 -translate-x-1/2 bg-slate-900 px-3 py-2 text-xs font-normal leading-snug text-white group-hover:block">
        {text}
      </span>
    </span>
  );
}

const Metric = memo(function Metric({ label, value, tip }) {
  return (
    <div style={{ borderLeftColor: BRAND }} className="border border-l-4 border-slate-200 bg-white p-4">
      <div className="flex items-center gap-1.5 text-xs text-slate-500">
        {label} <Tip text={tip} />
      </div>
      <div className="mt-2 text-2xl font-bold text-slate-900">{value}</div>
    </div>
  );
});

function Select({ value, onChange, label, children, className = "" }) {
  return (
    <select
      value={value}
      onChange={onChange}
      aria-label={label}
      className={`${inputBase} ${className}`}
    >
      {children}
    </select>
  );
}

function Badge({ children, tone }) {
  const tones = {
    amber: "bg-amber-100 text-amber-800",
    red: "bg-red-100 text-red-700",
    slate: "bg-slate-100 text-slate-700",
    green: "bg-emerald-100 text-emerald-800",
    brand: "",
  };

  return (
    <span
      style={tone === "brand" ? { backgroundColor: `${BRAND}1A`, color: BRAND } : undefined}
      className={`inline-block whitespace-nowrap px-2 py-0.5 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function EmptyState({ onClear, hasFilters }) {
  return (
    <div className="flex flex-col items-center px-4 py-14 text-center">
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
        <ellipse cx="48" cy="82" rx="30" ry="6" fill="#E2E8F0" />
        <path d="M48 22 76 36v28L48 78 20 64V36z" fill={BRAND} fillOpacity="0.12" stroke={BRAND} strokeWidth="2" />
        <path d="M20 36 48 50 76 36M48 50v28" stroke={BRAND} strokeWidth="2" />
        <path d="M34 29l28 14" stroke={BRAND} strokeWidth="2" />
      </svg>

      <p className="mt-3 text-sm font-semibold text-slate-900">No orders found</p>
      <p className="mt-1 text-sm text-slate-500">
        {hasFilters ? "Try changing or clearing your filters." : "Orders will appear here when a delivery attempt fails."}
      </p>

      {hasFilters && (
        <button onClick={onClear} style={{ color: BRAND }} className="mt-3 text-sm font-semibold hover:underline">
          Clear filters
        </button>
      )}
    </div>
  );
}

/* ---------- rows (memoized) ---------- */

const ActionButtons = memo(function ActionButtons({ id, onAction }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onAction("reattempt", id)}
        style={{ backgroundColor: BRAND }}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-1"
      >
        <RotateCcw size={13} /> Reattempt
      </button>
      <button
        type="button"
        onClick={() => onAction("rto", id)}
        className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
      >
        <Undo2 size={13} /> Return
      </button>
    </div>
  );
});

function Flags({ o }) {
  return (
    <div className="mt-1.5 flex flex-wrap gap-1.5">
      {o.inputRequired && <Badge tone="amber">Input required</Badge>}
      {o.critical && <Badge tone="red">Critical</Badge>}
    </div>
  );
}

function LastAction({ o }) {
  return o.lastActionBy ? (
    <>
      <div className="text-sm text-slate-900">{o.lastActionBy}</div>
      <div className="mt-0.5 text-xs text-slate-500">{dateFmt.format(o.lastActionAt)}</div>
    </>
  ) : (
    <span className="text-sm text-slate-400">No action yet</span>
  );
}

const OrderRow = memo(function OrderRow({ o, onAction }) {
  return (
    <tr className="border-b border-slate-200 align-top hover:bg-slate-50">
      <td className="px-3 py-4">
        <Badge tone="brand">Attempt {o.attempts}</Badge>
        <div className="mt-1.5 text-sm text-slate-900">{o.reason}</div>
        <div className="mt-0.5 text-xs text-slate-500">{dateFmt.format(o.attemptAt)}</div>
        {o.status === "ndr" && <Flags o={o} />}
      </td>

      <td className="max-w-[200px] px-3 py-4">
        <div className="text-sm font-semibold" style={{ color: BRAND }}>{o.id}</div>
        <div className="mt-1 truncate text-sm text-slate-900" title={o.product}>{o.product}</div>
        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
          ₹{o.amount.toFixed(2)} <Badge tone={o.payment === "COD" ? "amber" : "green"}>{o.payment}</Badge>
        </div>
      </td>

      <td className="px-3 py-4">
        <div className="text-sm font-medium text-slate-900">{o.customer}</div>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500"><Phone size={12} /> {o.phone}</div>
      </td>

      <td className="max-w-[220px] px-3 py-4">
        <div className="flex items-start gap-1.5 text-sm text-slate-600">
          <MapPin size={13} className="mt-0.5 shrink-0 text-slate-400" />
          <span className="line-clamp-3">{o.address}, {o.city}, {o.state} {o.pincode}</span>
        </div>
      </td>

      <td className="px-3 py-4">
        <div className="text-sm text-slate-900">{o.awb}</div>
        <div className="mt-0.5 text-xs text-slate-500">{o.courier}</div>
      </td>

      <td className="px-3 py-4"><LastAction o={o} /></td>

      <td className="px-3 py-4">
        {o.status === "ndr" ? (
          <ActionButtons id={o.id} onAction={onAction} />
        ) : (
          <Badge tone={o.status === "delivered" ? "green" : "slate"}>{o.status === "delivered" ? "Delivered" : "Returned"}</Badge>
        )}
      </td>
    </tr>
  );
});

const OrderCard = memo(function OrderCard({ o, onAction }) {
  return (
    <li className="border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="text-sm font-semibold" style={{ color: BRAND }}>{o.id}</div>
          <div className="text-xs text-slate-500">{o.awb} · {o.courier}</div>
        </div>
        <Badge tone="brand">Attempt {o.attempts}</Badge>
      </div>

      <div className="mt-3 text-sm text-slate-900">{o.reason}</div>
      <div className="mt-0.5 text-xs text-slate-500">{dateFmt.format(o.attemptAt)}</div>
      {o.status === "ndr" && <Flags o={o} />}

      <div className="mt-3 border-t border-slate-200 pt-3 text-sm">
        <div className="font-medium text-slate-900">{o.customer}</div>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500"><Phone size={12} /> {o.phone}</div>
        <div className="mt-1 flex items-start gap-1.5 text-xs text-slate-500">
          <MapPin size={12} className="mt-0.5 shrink-0" /> {o.address}, {o.city}, {o.state} {o.pincode}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3">
        <div className="min-w-0 text-xs text-slate-500">
          <span className="block truncate text-sm text-slate-900">{o.product}</span>
          ₹{o.amount.toFixed(2)} · {o.payment}
        </div>
        {o.status === "ndr" ? (
          <ActionButtons id={o.id} onAction={onAction} />
        ) : (
          <Badge tone={o.status === "delivered" ? "green" : "slate"}>{o.status === "delivered" ? "Delivered" : "Returned"}</Badge>
        )}
      </div>
    </li>
  );
});

/* ---------- page ---------- */

export default function ZipitAssurance({
  orders = DEMO,
  metrics = EMPTY_METRICS,
  trial = true,
  onActivate,
  onAction,
  onExport,
  onRangeChange,
}) {
  const isTable = useMediaQuery("(min-width: 1024px)");

  const [tab, setTab] = useState("ndr");
  const [search, setSearch] = useState("");
  const [valueRange, setValueRange] = useState(30);
  const [range, setRange] = useState(30);
  const [reason, setReason] = useState("all");
  const [input, setInput] = useState("all");
  const [critical, setCritical] = useState("all");
  const [payment, setPayment] = useState("all");
  const [courier, setCourier] = useState("all");
  const [moreOpen, setMoreOpen] = useState(false);
  const [pageSize, setPageSize] = useState(15);
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounced(search);

  const withReset = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  /* option lists derived once per data change */
  const { reasons, couriers, tabCounts, attention } = useMemo(() => {
    const counts = { ndr: 0, delivered: 0, rto: 0 };
    const att = { input: 0, critical: 0 };

    for (const o of orders) {
      counts[o.status] += 1;
      if (o.status === "ndr") {
        if (o.inputRequired) att.input += 1;
        if (o.critical) att.critical += 1;
      }
    }

    return {
      reasons: [...new Set(orders.map((o) => o.reason))],
      couriers: [...new Set(orders.map((o) => o.courier))],
      tabCounts: counts,
      attention: att,
    };
  }, [orders]);

  const filtered = useMemo(() => {
    const cutoff = Date.now() - range * DAY;
    const q = debouncedSearch.trim().toLowerCase();

    return orders
      .filter((o) => {
        if (o.status !== tab || o.attemptAt < cutoff) return false;
        if (reason !== "all" && o.reason !== reason) return false;
        if (input !== "all" && o.inputRequired !== (input === "yes")) return false;
        if (critical !== "all" && o.critical !== (critical === "yes")) return false;
        if (payment !== "all" && o.payment !== payment) return false;
        if (courier !== "all" && o.courier !== courier) return false;
        if (!q) return true;

        return (
          o.id.toLowerCase().includes(q) ||
          o.awb.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.phone.includes(q) ||
          (o.email ?? "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.attemptAt - a.attemptAt);
  }, [orders, tab, range, reason, input, critical, payment, courier, debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const pageRows = useMemo(
    () => filtered.slice((safePage - 1) * pageSize, safePage * pageSize),
    [filtered, safePage, pageSize]
  );

  const handleAction = useCallback((type, id) => onAction?.(type, id), [onAction]);

  const moreActive = (payment !== "all" ? 1 : 0) + (courier !== "all" ? 1 : 0);
  const hasFilters =
    reason !== "all" || input !== "all" || critical !== "all" || payment !== "all" || courier !== "all" || search;

  const clearFilters = () => {
    setReason("all");
    setInput("all");
    setCritical("all");
    setPayment("all");
    setCourier("all");
    setSearch("");
    setPage(1);
  };

  const showBanner = tab === "ndr" && (attention.input > 0 || attention.critical > 0);

  const rangeStart = filtered.length ? (safePage - 1) * pageSize + 1 : 0;
  const rangeEnd = Math.min(safePage * pageSize, filtered.length);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-boost, .zipit-boost * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
      `}</style>

      <div className="zipit-boost min-h-screen w-full bg-slate-50 text-left">
        <Header title="Zipit Assurance" />

        <main className="w-full space-y-5 p-4 sm:p-6">
          {/* search + export */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:max-w-md sm:flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => withReset(setSearch)(e.target.value)}
                placeholder="Search using Order ID, AWB, Email ID, Phone Number"
                aria-label="Search orders"
                className={`${inputBase} pl-9`}
              />
            </div>

            <button
              onClick={() => onExport?.(filtered)}
              className="ml-auto inline-flex items-center gap-2 border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
            >
              <Download size={15} /> Export
            </button>
          </div>

          {/* value created */}
          <section className="border border-slate-200 bg-white p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-base font-semibold text-slate-900">Value created with Zipit Assurance</h2>
                {trial && (
                  <span className="inline-flex items-center gap-1 bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                    <Hourglass size={12} /> Trial mode
                  </span>
                )}
              </div>

              <Select
                value={valueRange}
                onChange={(e) => {
                  const v = +e.target.value;
                  setValueRange(v);
                  onRangeChange?.(v);
                }}
                label="Value date range"
                className="w-full sm:w-44"
              >
                {RANGES.map((r) => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </Select>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {METRICS.map((m) => (
                <Metric
                  key={m.key}
                  label={m.label}
                  tip={m.tip}
                  value={m.money ? `₹${(metrics[m.key] ?? 0).toLocaleString("en-IN")}` : (metrics[m.key] ?? 0).toLocaleString("en-IN")}
                />
              ))}
            </div>

            {/* {trial && (
              <button
                onClick={onActivate}
                style={{ backgroundColor: BRAND }}
                className="mt-5 px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
              >
                Activate today
              </button>
            )} */}
          </section>

          {/* tabs */}
          <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-slate-200">
            {TABS.map(({ key, label }) => {
              const active = tab === key;

              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => withReset(setTab)(key)}
                  style={active ? { color: BRAND, borderColor: BRAND } : undefined}
                  className={`-mb-px shrink-0 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    active ? "" : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {label} ({tabCounts[key]})
                </button>
              );
            })}
          </div>

          {/* filters */}
          <section className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
              <Select value={range} onChange={(e) => withReset(setRange)(+e.target.value)} label="Date range">
                {RANGES.map((r) => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </Select>

              <Select value={reason} onChange={(e) => withReset(setReason)(e.target.value)} label="Filter by reason">
                <option value="all">All reasons</option>
                {reasons.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </Select>

              <Select value={input} onChange={(e) => withReset(setInput)(e.target.value)} label="Filter by input required">
                <option value="all">Input required: all</option>
                <option value="yes">Seller input required</option>
                <option value="no">No input required</option>
              </Select>

              <Select value={critical} onChange={(e) => withReset(setCritical)(e.target.value)} label="Filter by critical action">
                <option value="all">Critical action: all</option>
                <option value="yes">Critical action required</option>
                <option value="no">Not critical</option>
              </Select>

              <button
                type="button"
                onClick={() => setMoreOpen((o) => !o)}
                aria-expanded={moreOpen}
                style={moreOpen || moreActive ? { borderColor: BRAND, color: BRAND } : undefined}
                className="inline-flex items-center justify-center gap-2 border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
              >
                <SlidersHorizontal size={15} /> More filters{moreActive ? ` (${moreActive})` : ""}
              </button>
            </div>

            {moreOpen && (
              <div className="grid gap-3 border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:max-w-xl">
                <Select value={payment} onChange={(e) => withReset(setPayment)(e.target.value)} label="Filter by payment">
                  <option value="all">All payments</option>
                  <option value="COD">COD</option>
                  <option value="Prepaid">Prepaid</option>
                </Select>

                <Select value={courier} onChange={(e) => withReset(setCourier)(e.target.value)} label="Filter by courier">
                  <option value="all">All couriers</option>
                  {couriers.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </Select>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span>
                {filtered.length} {filtered.length === 1 ? "order" : "orders"} for last {range} days
              </span>
              {hasFilters && (
                <button onClick={clearFilters} style={{ color: BRAND }} className="font-medium hover:underline">
                  Clear filters
                </button>
              )}
            </div>
          </section>

          {/* action banner */}
          {showBanner && (
            <div role="status" className="flex flex-wrap items-center gap-x-3 gap-y-1 border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-slate-700">
              <AlertTriangle size={16} className="shrink-0 text-amber-600" />
              <span>
                <strong className="text-slate-900">Action needed:</strong> {attention.input} {attention.input === 1 ? "order requires" : "orders require"} seller input
                {attention.critical > 0 && `, ${attention.critical} may need urgent action`}.
              </span>

              <span className="flex flex-wrap gap-x-4">
                {attention.input > 0 && (
                  <button
                    onClick={() => {
                      setCritical("all");
                      withReset(setInput)("yes");
                    }}
                    style={{ color: BRAND }}
                    className="font-semibold hover:underline"
                  >
                    View seller input required
                  </button>
                )}
                {attention.critical > 0 && (
                  <button
                    onClick={() => {
                      setInput("all");
                      withReset(setCritical)("yes");
                    }}
                    style={{ color: BRAND }}
                    className="font-semibold hover:underline"
                  >
                    View critical action required
                  </button>
                )}
              </span>
            </div>
          )}

          {/* list */}
          <section className="border border-slate-200 bg-white">
            {pageRows.length === 0 ? (
              <EmptyState onClear={clearFilters} hasFilters={!!hasFilters} />
            ) : isTable ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px] text-left">
                  <thead>
                    <tr className="bg-slate-100 text-xs text-slate-600">
                      {["Delivery attempt", "Order", "Customer", "Delivery address", "Shipment", "Last action by", "Action"].map((h) => (
                        <th key={h} className="px-3 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map((o) => (
                      <OrderRow key={o.id} o={o} onAction={handleAction} />
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <ul className="space-y-3 p-3">
                {pageRows.map((o) => (
                  <OrderCard key={o.id} o={o} onAction={handleAction} />
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
              <div className="flex items-center gap-3">
                <span>{rangeStart}–{rangeEnd} of {filtered.length}</span>
                <label className="flex items-center gap-2">
                  Items per page
                  <select
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(+e.target.value);
                      setPage(1);
                    }}
                    className="border border-slate-300 bg-white px-2 py-1 text-xs focus:border-[#745BE7] focus:outline-none"
                  >
                    {PAGE_SIZES.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(Math.max(1, safePage - 1))}
                  disabled={safePage === 1}
                  aria-label="Previous page"
                  className="inline-flex items-center gap-1 border border-slate-300 px-2.5 py-1.5 font-medium uppercase disabled:opacity-40"
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <span>{safePage} / {totalPages}</span>
                <button
                  onClick={() => setPage(Math.min(totalPages, safePage + 1))}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="inline-flex items-center gap-1 border border-slate-300 px-2.5 py-1.5 font-medium uppercase disabled:opacity-40"
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}