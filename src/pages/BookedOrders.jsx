
import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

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
  Package,
  Truck,
  CheckCircle2,
  PackageCheck,
  XCircle,
  AlertTriangle,
  Undo2,
  Check,
  Minus,
  MoreVertical,
  FileText,
  ArrowRight,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- sample data (replace with the `orders` prop) ---------- */

const NAMES = ["Aarav Mehta", "Isha Kapoor", "Rohan Das", "Meera Nair", "Kabir Singh", "Anaya Rao", "Vihaan Joshi", "Diya Menon"];
const PLACES = [
  ["Thane", "401107"], ["Prayagraj", "212303"], ["Darjeeling", "734001"], ["Churachandpur", "795128"],
  ["Mainpuri", "205001"], ["Hyderabad", "500038"], ["North West Delhi", "110089"], ["Kamrup", "781102"],
  ["Mumbai Suburban", "400070"],
];
const AMOUNTS = [1249, 1999, 2499, 1699, 5000];

const STATUS_META = {
  ready: { label: "Booked", sub: "Ready to ship", scan: "Pickup Assigned", tone: "brand" },
  transit: { label: "In transit", sub: "On the way", scan: "Arrived at sorting hub", tone: "blue" },
  delivered: { label: "Delivered", sub: "Completed", scan: "Delivered to customer", tone: "green" },
  ofd: { label: "Out for delivery", sub: "With delivery agent", scan: "Out for delivery", tone: "orange" },
  cancelled: { label: "Cancelled", sub: "Shipment cancelled", scan: "Cancelled by seller", tone: "slate" },
  attention: { label: "Needs attention", sub: "Delivery failed", scan: "Customer not available", tone: "red" },
  rto: { label: "RTO", sub: "Returning to origin", scan: "RTO initiated", tone: "amber" },
};

const DEMO_COUNTS = { ready: 11, transit: 3, delivered: 15, ofd: 2, cancelled: 1, attention: 1, rto: 6 };

function makeDemo() {
  const start = new Date(2026, 10, 7, 12, 37).getTime();
  const list = [];
  let n = 0;

  for (const [status, count] of Object.entries(DEMO_COUNTS)) {
    for (let k = 0; k < count; k += 1, n += 1) {
      const [city, to] = PLACES[n % PLACES.length];
      const meta = STATUS_META[status];
      const cod = n % 3 !== 0;

      list.push({
        id: n % 4 === 0 ? `#${(5000 + n).toString(16)}` : `#${1307 - n}`,
        store: n % 4 === 0 ? null : "My Store",
        awb: `JI6045${(38321 - n * 137).toString().padStart(5, "0")}IN`,
        bookedAt: start - n * 11 * 36e5,
        customer: NAMES[n % NAMES.length],
        city,
        from: "440002",
        to,
        service: "Speed Post Air",
        weight: n % 5 === 3 ? 300 : 500,
        payment: cod ? "COD" : "Prepaid",
        codAmount: cod ? AMOUNTS[n % AMOUNTS.length] : 0,
        charges: 52 + ((n * 17) % 90) + 0.01 * (n % 50),
        status,
        statusLabel: meta.label,
        subStatus: meta.sub,
        latestScan: n === 0 ? "Pickup Request Raised" : meta.scan,
      });
    }
  }

  return list;
}

const DEMO = makeDemo();

/* ---------- constants (module scope) ---------- */

const TABS = [
  { key: "ready", label: "Ready to ship", icon: Package },
  { key: "transit", label: "In transit", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle2 },
  { key: "ofd", label: "Out for delivery", icon: PackageCheck },
  { key: "cancelled", label: "Cancelled", icon: XCircle },
  { key: "attention", label: "Needs attention", icon: AlertTriangle },
  { key: "rto", label: "RTO", icon: Undo2 },
];

const TONES = {
  blue: "bg-sky-100 text-sky-800",
  green: "bg-emerald-100 text-emerald-800",
  orange: "bg-orange-100 text-orange-800",
  slate: "bg-slate-200 text-slate-700",
  red: "bg-red-100 text-red-700",
  amber: "bg-amber-100 text-amber-800",
  brand: "",
};

const PAGE_SIZES = [15, 25, 50];

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

const inr = (n) => `₹${n.toFixed(2)}`;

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
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-3 py-3 sm:px-6 sm:py-4">
      <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
        {title} <Info size={15} className="text-slate-400" />
      </h1>
    </header>
  );
}

const Checkbox = memo(function Checkbox({ checked, partial, onChange, label }) {
  const on = checked || partial;

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={partial ? "mixed" : checked}
      aria-label={label}
      onClick={onChange}
      style={on ? { backgroundColor: BRAND, borderColor: BRAND } : undefined}
      className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-1 ${
        on ? "" : "border-slate-400 bg-white"
      }`}
    >
      {checked && <Check size={13} strokeWidth={3} className="text-white" />}
      {partial && !checked && <Minus size={13} strokeWidth={3} className="text-white" />}
    </button>
  );
});

function StatusBadge({ o }) {
  const tone = STATUS_META[o.status].tone;

  return (
    <span
      style={tone === "brand" ? { backgroundColor: `${BRAND}1A`, color: BRAND } : undefined}
      className={`inline-block whitespace-nowrap px-2.5 py-1 text-xs font-medium ${TONES[tone]}`}
    >
      {o.statusLabel}
    </span>
  );
}

function PaymentCell({ o }) {
  return o.payment === "COD" ? (
    <>
      <span className="inline-block bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">COD</span>
      <div className="mt-1 text-sm font-semibold text-slate-900">₹{o.codAmount.toLocaleString("en-IN")}</div>
    </>
  ) : (
    <span className="inline-block bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">Prepaid</span>
  );
}

const RowMenu = memo(function RowMenu({ id, canCancel, onAction }) {
  const [pos, setPos] = useState(null);
  const open = pos !== null;

  useEffect(() => {
    if (!open) return;

    const close = () => setPos(null);
    document.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);

    return () => {
      document.removeEventListener("click", close);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const toggle = (e) => {
    e.stopPropagation();
    if (open) return setPos(null);

    const r = e.currentTarget.getBoundingClientRect();
    const h = 90;
    const top = r.bottom + h + 8 > window.innerHeight ? r.top - h - 4 : r.bottom + 4;

    setPos({ top, right: window.innerWidth - r.right });
  };

  return (
    <div>
      <button
        type="button"
        aria-label="More actions"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggle}
        className="p-1.5 text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
      >
        <MoreVertical size={16} />
      </button>

      {open && (
        <div role="menu" style={{ top: pos.top, right: pos.right }} className="fixed z-30 w-44 border border-slate-200 bg-white py-1 shadow-md">
          <button role="menuitem" onClick={() => onAction("track", id)} className="block w-full px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50">
            Track shipment
          </button>
          {canCancel && (
            <button role="menuitem" onClick={() => onAction("cancel", id)} className="block w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-slate-50">
              Cancel shipment
            </button>
          )}
        </div>
      )}
    </div>
  );
});

const Actions = memo(function Actions({ o, onAction, fill = false }) {
  const btn = fill ? " flex-1 justify-center py-2" : "";
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onAction("label", o.id)}
        className={"inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]" + btn}
      >
        <Download size={13} /> Label
      </button>
      <button
        type="button"
        onClick={() => onAction("invoice", o.id)}
        className={"inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]" + btn}
      >
        <FileText size={13} /> Invoice
      </button>
      <RowMenu id={o.id} canCancel={o.status === "ready"} onAction={onAction} />
    </div>
  );
});

/* ---------- rows (memoized) ---------- */

const OrderRow = memo(function OrderRow({ o, selected, onSelect, onAction }) {
  return (
    <tr className={`border-b border-slate-200 align-top ${selected ? "bg-[#745BE7]/5" : "hover:bg-slate-50"}`}>
      <td className="w-10 px-3 py-4">
        <Checkbox checked={selected} onChange={() => onSelect(o.id)} label={`Select ${o.id}`} />
      </td>

      <td className="px-3 py-4">
        <div className="text-sm font-semibold underline" style={{ color: BRAND }}>{o.id}</div>
        {o.store && <div className="mt-0.5 text-xs text-slate-500">{o.store}</div>}
      </td>

      <td className="px-3 py-4">
        <div className="text-sm font-medium" style={{ color: BRAND }}>{o.awb}</div>
        <div className="mt-0.5 text-xs text-slate-500">{dateFmt.format(o.bookedAt)}</div>
      </td>

      <td className="px-3 py-4">
        <div className="text-sm font-medium text-slate-900">{o.customer}</div>
        <div className="mt-0.5 text-xs text-slate-500">{o.city}</div>
      </td>

      <td className="whitespace-nowrap px-3 py-4">
        <div className="flex items-center gap-1.5 text-sm text-slate-900">
          {o.from} <ArrowRight size={12} className="text-slate-400" /> {o.to}
        </div>
        <div className="mt-0.5 text-xs text-slate-500">{o.service} · {o.weight} g</div>
      </td>

      <td className="px-3 py-4"><PaymentCell o={o} /></td>

      <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-slate-900">{inr(o.charges)}</td>

      <td className="px-3 py-4">
        <StatusBadge o={o} />
        <div className="mt-1 text-xs text-slate-500">{o.subStatus}</div>
      </td>

      <td className="max-w-[160px] px-3 py-4 text-sm text-slate-600">{o.latestScan}</td>

      <td className="px-3 py-4"><Actions o={o} onAction={onAction} /></td>
    </tr>
  );
});

const Field = ({ label, children, className = "" }) => (
  <div className={`min-w-0 ${className}`}>
    <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">{label}</div>
    <div className="mt-0.5 text-sm text-slate-900">{children}</div>
  </div>
);

const OrderCard = memo(function OrderCard({ o, selected, onSelect, onAction }) {
  return (
    <li className={`border border-slate-200 p-3 sm:p-4 ${selected ? "bg-[#745BE7]/5" : "bg-white"}`}>
      {/* head: order id + status */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <Checkbox checked={selected} onChange={() => onSelect(o.id)} label={`Select ${o.id}`} />
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold" style={{ color: BRAND }}>{o.id}</span>
              {o.store && <span className="text-xs text-slate-500">{o.store}</span>}
            </div>
            <div className="mt-0.5 break-all text-xs font-medium" style={{ color: BRAND }}>{o.awb}</div>
            <div className="text-xs text-slate-500">{dateFmt.format(o.bookedAt)}</div>
          </div>
        </div>
        <StatusBadge o={o} />
      </div>

      {/* details */}
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-200 pt-3">
        <Field label="Customer">
          <div className="truncate font-medium">{o.customer}</div>
          <div className="truncate text-xs text-slate-500">{o.city}</div>
        </Field>

        <Field label="Payment">
          <PaymentCell o={o} />
        </Field>

        <Field label="Route">
          <span className="flex items-center gap-1">
            {o.from} <ArrowRight size={12} className="shrink-0 text-slate-400" /> {o.to}
          </span>
        </Field>

        <Field label="Charges">
          <span className="font-semibold">{inr(o.charges)}</span>
        </Field>

        <Field label="Service">
          <div className="truncate">{o.service}</div>
          <div className="text-xs text-slate-500">{o.weight} g</div>
        </Field>

        <Field label="Latest scan">
          <span className="text-slate-600">{o.latestScan}</span>
        </Field>
      </div>

      <div className="mt-3 border-t border-slate-200 pt-3">
        <Actions o={o} onAction={onAction} fill />
      </div>
    </li>
  );
});

/* ---------- page ---------- */

export default function BookedOrders({
  orders = DEMO,
  onAction,
  onDownloadSelected,
  onExportCsv,
  onRefresh,
}) {
  const isTable = useMediaQuery("(min-width: 1280px)");

  const [tab, setTab] = useState("ready");
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(() => new Set());
  const [refreshing, setRefreshing] = useState(false);

  const debouncedSearch = useDebounced(search);

  const resetView = () => {
    setPage(1);
    setSelected(new Set());
  };

  const withReset = (setter) => (value) => {
    setter(value);
    resetView();
  };

  const counts = useMemo(() => {
    const c = {};
    for (const t of TABS) c[t.key] = 0;
    for (const o of orders) c[o.status] += 1;
    return c;
  }, [orders]);

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    const fromMs = from ? new Date(`${from}T00:00:00`).getTime() : -Infinity;
    const toMs = to ? new Date(`${to}T23:59:59`).getTime() : Infinity;

    return orders
      .filter((o) => {
        if (o.status !== tab) return false;
        if (o.bookedAt < fromMs || o.bookedAt > toMs) return false;
        if (!q) return true;

        return (
          o.id.toLowerCase().includes(q) ||
          o.awb.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.city.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.bookedAt - a.bookedAt);
  }, [orders, tab, from, to, debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const pageRows = useMemo(
    () => filtered.slice((safePage - 1) * pageSize, safePage * pageSize),
    [filtered, safePage, pageSize]
  );

  const toggleSelect = useCallback((id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const handleAction = useCallback((type, id) => onAction?.(type, id), [onAction]);

  const pageIds = useMemo(() => pageRows.map((o) => o.id), [pageRows]);
  const selectedOnPage = pageIds.filter((id) => selected.has(id)).length;
  const allOnPage = pageIds.length > 0 && selectedOnPage === pageIds.length;

  const toggleAllOnPage = () =>
    setSelected((prev) => {
      const next = new Set(prev);
      pageIds.forEach((id) => (allOnPage ? next.delete(id) : next.add(id)));
      return next;
    });

  const hasFilters = search || from || to;

  const clearFilters = () => {
    setSearch("");
    setFrom("");
    setTo("");
    resetView();
  };

  const refresh = async () => {
    setRefreshing(true);
    try {
      await onRefresh?.();
    } finally {
      setRefreshing(false);
    }
  };

  const downloadCsv = () => {
    if (onExportCsv) return onExportCsv(filtered);

    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const head = ["Order ID", "AWB", "Customer", "City", "From", "To", "Service", "Weight (g)", "Payment", "COD amount", "Charges", "Status", "Latest scan"];
    const rows = filtered.map((o) =>
      [o.id, o.awb, o.customer, o.city, o.from, o.to, o.service, o.weight, o.payment, o.codAmount, o.charges.toFixed(2), o.statusLabel, o.latestScan]
        .map(esc)
        .join(",")
    );

    const blob = new Blob([[head.map(esc).join(","), ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `booked-orders-${tab}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const rangeStart = filtered.length ? (safePage - 1) * pageSize + 1 : 0;
  const rangeEnd = Math.min(safePage * pageSize, filtered.length);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-booked, .zipit-booked * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
        .zipit-booked .no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
        .zipit-booked .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="zipit-booked min-h-screen w-full bg-slate-50 text-left">
        <Header title="Booked orders" />

        <main className="w-full space-y-3 p-2 sm:space-y-5 sm:p-6">
          {/* status tabs */}
          <div role="tablist" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-slate-200">
            {TABS.map(({ key, label, icon: Icon }) => {
              const active = tab === key;

              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => withReset(setTab)(key)}
                  style={active ? { color: BRAND, borderColor: BRAND } : undefined}
                  className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-sm sm:px-4 sm:py-3 font-medium transition-colors ${
                    active ? "" : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon size={15} />
                  {label}
                  <span
                    style={active ? { backgroundColor: `${BRAND}1A`, color: BRAND } : undefined}
                    className={`px-1.5 py-0.5 text-xs font-semibold ${active ? "" : "bg-slate-100 text-slate-600"}`}
                  >
                    {counts[key]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* toolbar — one line */}
          <section className="flex flex-wrap items-center gap-3 lg:flex-nowrap [&>button]:shrink-0 [&>button]:whitespace-nowrap">
            <div className="relative w-full min-w-0 sm:w-72 lg:w-auto lg:max-w-xs lg:flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => withReset(setSearch)(e.target.value)}
                placeholder="Search barcode, order, customer"
                aria-label="Search booked orders"
                className={`${inputBase} pl-9`}
              />
            </div>

            <div className="grid w-full grid-cols-2 gap-3 sm:hidden">
              {[
                ["From", from, setFrom],
                ["To", to, setTo],
              ].map(([label, value, setter]) => (
                <label key={label} className="block min-w-0">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {label}
                  </span>
                  <input
                    type="date"
                    value={value}
                    onChange={(e) => withReset(setter)(e.target.value)}
                    aria-label={`${label} date`}
                    className={`${inputBase} min-h-[44px]`}
                  />
                </label>
              ))}
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <input type="date" value={from} onChange={(e) => withReset(setFrom)(e.target.value)} aria-label="From date" className={`${inputBase} w-auto`} />
              <span className="text-xs text-slate-500">to</span>
              <input type="date" value={to} onChange={(e) => withReset(setTo)(e.target.value)} aria-label="To date" className={`${inputBase} w-auto`} />
            </div>

            {hasFilters && (
              <button onClick={clearFilters} style={{ color: BRAND }} className="text-sm font-medium hover:underline">
                Clear filters
              </button>
            )}

            <div className="grid w-full grid-cols-[1fr_auto_auto] gap-2 [&>button]:min-w-0 sm:contents">
            <button
              onClick={() => onDownloadSelected?.([...selected])}
              disabled={selected.size === 0}
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 sm:ml-auto hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download size={15} /> <span className="sm:hidden">Selected</span><span className="hidden sm:inline">Download selected</span>{selected.size ? ` (${selected.size})` : ""}
            </button>

            <button
              onClick={downloadCsv}
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
            >
              <Download size={15} /> CSV
            </button>

            <button
              onClick={refresh}
              aria-label="Refresh"
              disabled={refreshing}
              style={{ backgroundColor: BRAND }}
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:opacity-70"
            >
              <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} /> <span className="hidden sm:inline">Refresh</span>
            </button>
            </div>
          </section>

          {/* list */}
          <section className="border border-slate-200 bg-white">
            {pageRows.length === 0 ? (
              <div className="px-4 py-16 text-center">
                <p className="text-sm font-medium text-slate-900">No orders found</p>
                <p className="mt-1 text-sm text-slate-500">
                  {hasFilters ? "Try changing or clearing your filters." : "Orders in this status will appear here."}
                </p>
                {hasFilters && (
                  <button onClick={clearFilters} style={{ color: BRAND }} className="mt-3 text-sm font-semibold hover:underline">
                    Clear filters
                  </button>
                )}
              </div>
            ) : isTable ? (
              <div className="no-scrollbar max-h-[calc(100vh-260px)] overflow-auto">
                <table className="w-full min-w-[1100px] text-left">
                  <thead>
                    <tr className="text-xs text-slate-600">
                      <th className="sticky top-0 z-10 w-10 bg-slate-100 px-3 py-3">
                        <Checkbox
                          checked={allOnPage}
                          partial={selectedOnPage > 0 && !allOnPage}
                          onChange={toggleAllOnPage}
                          label="Select all orders on this page"
                        />
                      </th>
                      {["Order ID", "Barcode", "Customer", "Route & service", "Payment", "Charges", "Status", "Latest scan", "Actions"].map((h) => (
                        <th key={h} className="sticky top-0 z-10 bg-slate-100 px-3 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map((o) => (
                      <OrderRow key={o.id} o={o} selected={selected.has(o.id)} onSelect={toggleSelect} onAction={handleAction} />
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <ul className="grid gap-2 p-2 sm:gap-3 sm:p-3 md:grid-cols-2">
                {pageRows.map((o) => (
                  <OrderCard key={o.id} o={o} selected={selected.has(o.id)} onSelect={toggleSelect} onAction={handleAction} />
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-3 py-2 text-xs sm:gap-3 sm:px-4 sm:py-3 text-slate-600">
              <div className="flex items-center gap-3">
                <span>{rangeStart}–{rangeEnd} of {filtered.length}</span>
                <label className="flex items-center gap-2">
                  Rows
                  <select
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(+e.target.value);
                      resetView();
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
                  className="border border-slate-300 p-1.5 disabled:opacity-40"
                >
                  <ChevronLeft size={14} />
                </button>
                <span>{safePage} / {totalPages}</span>
                <button
                  onClick={() => setPage(Math.min(totalPages, safePage + 1))}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="border border-slate-300 p-1.5 disabled:opacity-40"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}