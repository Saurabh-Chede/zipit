import { useMemo, useState } from "react";

import {
  ArrowLeft,
  Plane,
  Truck,
  Zap,
  Star,
  Send,
  Wallet,
  Plus,
  Check,
  Package,
  MapPin,
  Info,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- sample data (replace with props) ---------- */

const DEMO_ORDER = {
  id: "#1313",

  customer: "Manoj",

  pin: "506169",

  from: "440002",

  weight: 500,

  payment: "COD",

  codAmount: 1999,
};

const DEMO_COURIERS = [
  {
    id: "spa",
    name: "Speed Post Air",
    partner: "India Post",
    mode: "Air",
    rating: 4.3,
    days: 2,
    rtoCharge: "As applicable",
    edd: "Sat, 15 Nov",
    charge: 61.01,
    cod: 1.7,
    tags: ["Fastest"],
  },

  {
    id: "ips",
    name: "India Post Surface",
    partner: "India Post",
    mode: "Surface",
    rating: 4.0,
    days: 5,
    rtoCharge: "As applicable",
    edd: "Tue, 18 Nov",
    charge: 45.43,
    cod: 1.7,
    tags: ["Cheapest"],
  },

  {
    id: "dlv",
    name: "Delhivery Surface",
    partner: "Delhivery",
    mode: "Surface",
    rating: 4.4,
    days: 4,
    rtoCharge: "As applicable",
    edd: "Mon, 17 Nov",
    charge: 68.5,
    cod: 1.7,
    tags: ["Recommended"],
  },

  {
    id: "bdt",
    name: "Blue Dart Air",
    partner: "Blue Dart",
    mode: "Air",
    rating: 4.6,
    days: 2,
    rtoCharge: "As applicable",
    edd: "Sat, 15 Nov",
    charge: 96.2,
    cod: 1.7,
    tags: [],
  },

  {
    id: "xpb",
    name: "Xpressbees Surface",
    partner: "Xpressbees",
    mode: "Surface",
    rating: 3.9,
    days: 5,
    rtoCharge: "As applicable",
    edd: "Tue, 18 Nov",
    charge: 58.9,
    cod: 1.7,
    tags: [],
  },

  {
    id: "ekt",
    name: "Ecom Express",
    partner: "Ecom Express",
    mode: "Surface",
    rating: 4.1,
    days: 4,
    rtoCharge: "As applicable",
    edd: "Mon, 17 Nov",
    charge: 63.7,
    cod: 1.7,
    tags: [],
  },
];

const FILTERS = ["All", "Air", "Surface"];

const SORTS = [
  { key: "recommended", label: "Recommended" },

  { key: "fastest", label: "Fastest" },

  { key: "rating", label: "Top rated" },
];

/* shared footer button: same height, font, padding */

const BTN =
  "inline-flex h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap border px-4 text-sm font-semibold sm:flex-none";

const inr = (n) => `₹${Number(n).toFixed(2)}`;

const TAG_STYLE = {
  Cheapest: "bg-emerald-100 text-emerald-800",

  Fastest: "bg-sky-100 text-sky-800",

  Recommended: "bg-[#745BE7]/10 text-[#745BE7]",
};

/* ---------- small pieces ---------- */

function Tag({ children }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[11px] font-semibold ${TAG_STYLE[children] || "bg-slate-100 text-slate-600"}`}
    >
      {children}
    </span>
  );
}

/* real brand logos (Google favicon service, no download needed). Pass `logo` on a courier to override. */

const LOGO_DOMAIN = {
  "India Post": "indiapost.gov.in",

  Delhivery: "delhivery.com",

  "Blue Dart": "bluedart.com",

  Xpressbees: "xpressbees.com",

  "Ecom Express": "ecomexpress.in",
};

const logoUrl = (c) =>
  c.logo ||
  (LOGO_DOMAIN[c.partner]
    ? `https://www.google.com/s2/favicons?domain=${LOGO_DOMAIN[c.partner]}&sz=128`
    : null);

function CourierLogo({ c, active }) {
  const [failed, setFailed] = useState(false);

  const src = logoUrl(c);

  const Icon = c.mode === "Air" ? Plane : Truck;

  return (
    <div
      style={active ? { borderColor: BRAND } : undefined}
      className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border border-slate-200 bg-white"
    >
      {src && !failed ? (
        <img
          src={src}
          alt={c.partner}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1.5"
        />
      ) : (
        <Icon size={20} className="text-slate-500" />
      )}
    </div>
  );
}

function Rating({ value }) {
  return (
    <span className="inline-flex items-center gap-1 bg-emerald-50 px-1.5 py-0.5 text-xs font-semibold text-emerald-700">
      <Star size={11} fill="currentColor" /> {value.toFixed(1)}
    </span>
  );
}

function Radio({ checked }) {
  return (
    <span
      style={checked ? { borderColor: BRAND } : undefined}
      className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 ${checked ? "" : "border-slate-300"}`}
    >
      {checked && <Check size={12} strokeWidth={3} style={{ color: BRAND }} />}
    </span>
  );
}

function ShipBtn({ c, active, wallet, busy, onShip, full = false }) {
  const low = c.charge > wallet;

  return (
    <button
      type="button"
      disabled={low || busy}
      title={low ? "Add funds to ship with this service" : undefined}
      onClick={(e) => {
        e.stopPropagation();

        onShip(c);
      }}
      style={{ backgroundColor: BRAND, borderColor: BRAND }}
      className={`inline-flex items-center justify-center gap-1.5 border px-3 py-2 text-xs font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 ${
        full ? "mt-3 w-full" : ""
      }`}
    >
      <Send size={13} /> {busy && active ? "Shipping…" : "Ship"}
    </button>
  );
}

/* ---------- page ---------- */

export default function ShipNow({
  order = DEMO_ORDER,

  couriers = DEMO_COURIERS,

  walletBalance = 50.55,

  onBack,

  onCancel,

  onAddFunds,

  onShip,
}) {
  const [filter, setFilter] = useState("All");

  const [sort, setSort] = useState("recommended");

  const [selectedId, setSelectedId] = useState(
    () =>
      (couriers.find((c) => c.tags?.includes("Recommended")) || couriers[0])
        ?.id,
  );

  const [shipping, setShipping] = useState(false);

  const list = useMemo(() => {
    const rows = couriers.filter((c) => filter === "All" || c.mode === filter);

    const rank = (c) => (c.tags?.includes("Recommended") ? 0 : 1);

    const by = {
      recommended: (a, b) => rank(a) - rank(b) || b.rating - a.rating,

      cheapest: (a, b) => a.charge - b.charge,

      fastest: (a, b) => a.days - b.days || a.charge - b.charge,

      rating: (a, b) => b.rating - a.rating,
    }[sort];

    return [...rows].sort(by);
  }, [couriers, filter, sort]);

  const selected = couriers.find((c) => c.id === selectedId);

  const short = selected ? Math.max(0, selected.charge - walletBalance) : 0;

  const canShip = !!selected && short === 0 && !shipping;

  const shipCourier = async (c) => {
    if (shipping || c.charge > walletBalance) return;

    setSelectedId(c.id);

    setShipping(true);

    try {
      await onShip?.(c);
    } finally {
      setShipping(false);
    }
  };

  const ship = () => selected && shipCourier(selected);

  return (
    <>
      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        .zipit-ship, .zipit-ship * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }

      `}</style>

      <div className="zipit-ship min-h-screen w-full bg-slate-50 text-left">
        {/* header */}

        <header className="border-b border-slate-200 bg-white px-3 py-3 sm:px-4 sm:py-4">
          <button
            type="button"
            onClick={onBack}
            className="mb-1 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft size={14} /> Back to orders
          </button>

          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
            Choose shipping service
          </h1>
        </header>

        <main className="mx-auto w-full max-w-7xl space-y-3 px-2 py-2 sm:space-y-4 sm:px-3 sm:py-4">
          {/* order strip + wallet */}

          <section className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-[2fr_1fr]">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 bg-white p-3 sm:grid-cols-4 sm:p-4">
              {[
                ["Order", `${order.id} · ${order.customer}`],

                ["Pickup → Delivery", `${order.from} → ${order.pin}`],

                ["Weight", `${order.weight} g`],

                [
                  "Payment",
                  order.payment === "COD"
                    ? `COD ₹${order.codAmount.toLocaleString("en-IN")}`
                    : "Prepaid",
                ],
              ].map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    {k}
                  </div>

                  <div className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                    {v}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 bg-white p-3 sm:p-4">
              <div className="flex items-center gap-3">
                <span style={{ color: BRAND }}>
                  <Wallet size={20} />
                </span>

                <div>
                  <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    Shipping wallet
                  </div>

                  <div className="text-sm font-bold text-slate-900">
                    {inr(walletBalance)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onAddFunds}
                style={{ color: BRAND, borderColor: BRAND }}
                className="inline-flex items-center gap-1.5 border bg-white px-3 py-1.5 text-xs font-semibold hover:bg-[#745BE7]/5"
              >
                <Plus size={13} /> Add funds
              </button>
            </div>
          </section>

          {/* filters + sort */}

          <section className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-900">
                {list.length} courier{list.length === 1 ? "" : "s"}
              </span>

              <div
                role="tablist"
                className="flex border border-slate-300 bg-white"
              >
                {FILTERS.map((f) => {
                  const on = filter === f;

                  return (
                    <button
                      key={f}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setFilter(f)}
                      style={on ? { backgroundColor: BRAND } : undefined}
                      className={`px-3 py-1.5 text-xs font-semibold ${on ? "text-white" : "text-slate-600 hover:bg-slate-50"}`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-500">
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium text-slate-900 focus:border-[#745BE7] focus:outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </section>

          {/* couriers */}

          <section className="border border-slate-200 bg-white">
            {/* desktop head */}

            <div className="hidden grid-cols-[minmax(0,2.2fr)_90px_1.2fr_1fr_1fr_1fr_110px] gap-4 border-b border-slate-200 bg-slate-100 px-3 py-3 text-xs font-medium text-slate-600 md:grid">
              <span>Courier partner</span>

              <span>Rating</span>

              <span>Expected delivery</span>

              <span>Mode</span>

              <span className="text-right">Charges</span>

              <span className="text-right">RTO Charges</span>

              <span />
            </div>

            {list.length === 0 && (
              <div className="px-4 py-14 text-center text-sm text-slate-500">
                No couriers for this filter.
              </div>
            )}

            <ul>
              {list.map((c) => {
                const active = c.id === selectedId;

                return (
                  <li
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    style={
                      active
                        ? { boxShadow: `inset 3px 0 0 ${BRAND}` }
                        : undefined
                    }
                    className={`cursor-pointer border-b border-slate-200 last:border-b-0 ${active ? "bg-[#745BE7]/5" : "hover:bg-slate-50"}`}
                  >
                    {/* desktop row */}

                    <div className="hidden grid-cols-[minmax(0,2.2fr)_90px_1.2fr_1fr_1fr_1fr_110px] items-center gap-4 px-3 py-4 md:grid">
                      <div className="flex min-w-0 items-center gap-3">
                        <CourierLogo c={c} active={active} />

                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">
                            {c.name}
                          </div>

                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                            {c.partner}

                            {c.tags?.map((t) => (
                              <Tag key={t}>{t}</Tag>
                            ))}
                          </div>
                        </div>
                      </div>

                      <Rating value={c.rating} />

                      <div>
                        <div className="text-sm font-medium text-slate-900">
                          3 to 4 working days
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-sm text-slate-700">
                        {c.mode === "Air" ? (
                          <Plane size={14} />
                        ) : (
                          <Truck size={14} />
                        )}{" "}
                        {c.mode}
                      </div>

                      <div className="text-right">
                        <div className="text-base font-bold text-slate-900">
                          {inr(c.charge)}
                        </div>

                        <div className="text-xs text-slate-500">incl. GST</div>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-semibold text-slate-900">
                          {c.rtoCharge || "As applicable"}
                        </div>
                        <div className="text-xs text-slate-500">RTO fee</div>
                      </div>

                      <ShipBtn
                        c={c}
                        active={active}
                        wallet={walletBalance}
                        busy={shipping}
                        onShip={shipCourier}
                      />
                    </div>

                    {/* mobile card */}

                    <div className="p-3 md:hidden">
                      <div className="flex items-start gap-3">
                        <CourierLogo c={c} active={active} />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-slate-900">
                                {c.name}
                              </div>

                              <div className="text-xs text-slate-500">
                                {c.partner}
                              </div>
                            </div>

                            <Radio checked={active} />
                          </div>

                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            <Rating value={c.rating} />

                            {c.tags?.map((t) => (
                              <Tag key={t}>{t}</Tag>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-end justify-between border-t border-slate-200 pt-3">
                        <div className="text-xs text-slate-500">
                          <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                            Expected delivery
                          </div>

                          <div className="mt-0.5 text-sm font-medium text-slate-900">
                            3 to 4 working days
                          </div>

                          <div>{c.mode}</div>
                        </div>

                        <div className="text-right">
                          <div className="text-lg font-bold text-slate-900">
                            {inr(c.charge)}
                          </div>

                          <div className="text-xs text-slate-500">
                            incl. GST
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
                        <span className="text-slate-500">RTO Charges</span>
                        <span className="font-semibold text-slate-700">
                          {c.rtoCharge || "As applicable"}
                        </span>
                      </div>

                      <ShipBtn
                        c={c}
                        active={active}
                        wallet={walletBalance}
                        busy={shipping}
                        onShip={shipCourier}
                        full
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <p className="flex items-start gap-2 text-xs text-slate-500">
            <Info size={14} className="mt-0.5 shrink-0" />
            COD fee ({selected?.cod ?? 1.7}%) is deducted from remittance only
            on delivered parcels.
          </p>

          {/* action bar (normal flow, inside page) */}

          <section className="border border-slate-200 bg-white">
            <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8">
                <div className="min-w-0">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    Selected
                  </div>

                  <div className="truncate text-sm font-semibold text-slate-900">
                    {selected ? selected.name : "None"}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    Total (incl. GST)
                  </div>

                  <div className="text-sm font-semibold text-slate-900">
                    {selected ? inr(selected.charge) : "—"}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    Wallet
                  </div>

                  <div className="text-sm font-semibold text-slate-900">
                    {inr(walletBalance)}
                  </div>
                </div>

                {short > 0 && (
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-wide text-red-500">
                      Short by
                    </div>

                    <div className="text-sm font-semibold text-red-600">
                      {inr(short)}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex w-full items-center gap-2 border-t border-slate-200 pt-3 sm:w-auto sm:border-0 sm:pt-0">
                <button
                  type="button"
                  onClick={onCancel}
                  className={`${BTN} border-slate-300 bg-white text-slate-700 hover:bg-slate-50`}
                >
                  Cancel
                </button>

                {short > 0 && (
                  <button
                    type="button"
                    onClick={onAddFunds}
                    style={{ color: BRAND, borderColor: BRAND }}
                    className={`${BTN} bg-white hover:bg-[#745BE7]/5`}
                  >
                    <Plus size={15} /> Add funds
                  </button>
                )}

                <button
                  type="button"
                  onClick={ship}
                  disabled={!canShip}
                  title={
                    short > 0
                      ? "Add funds to ship with this service"
                      : undefined
                  }
                  style={{ backgroundColor: BRAND, borderColor: BRAND }}
                  className={`${BTN} text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  <Send size={15} /> {shipping ? "Shipping…" : "Ship now"}
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
