import { memo, useCallback, useMemo, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Info,
  Search,
  X,
  Copy,
  Check,
  Package,
  Truck,
  PackageCheck,
  CheckCircle2,
  AlertCircle,
  MapPin,
  ArrowRight,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- sample data (replace with props) ---------- */

const T = (iso) => new Date(iso).getTime();

// Newest first. Sample events only.
const DEMO_EVENTS = [
  { title: "Item received at Destination", location: "Bokajan C F S.O", at: T("2026-11-12T20:18:28") },
  { title: "Bag Received", location: "Bokajan C F S.O", at: T("2026-11-12T20:15:59") },
  { title: "Item Dispatched", location: "Guwahati TMO", at: T("2026-11-06T21:50:38") },
  { title: "Bag Received for Forwarding", location: "Guwahati TMO", at: T("2026-11-06T20:59:46") },
  { title: "Item Dispatched", location: "Guwahati PH", at: T("2026-11-06T09:13:41") },
  { title: "Item bagged", location: "Guwahati PH", at: T("2026-11-06T07:07:13") },
  { title: "Item Received", location: "Guwahati PH", at: T("2026-11-06T00:52:35") },
  { title: "Item Dispatched", location: "Transshipment Centre Mirza", at: T("2026-11-05T19:31:03") },
  { title: "Item Dispatched", location: "Jorhat TMO", at: T("2026-11-04T05:56:03") },
  { title: "Item Dispatched", location: "New Delhi RS TMO", at: T("2026-10-28T14:20:43") },
  { title: "Item Dispatched", location: "Ghaziabad PH", at: T("2026-10-28T07:10:26") },
  { title: "Item Dispatched", location: "MA Lucknow RMS", at: T("2026-10-26T19:46:45") },
  { title: "Item Redirected", location: "Bokajan C F S.O", at: T("2026-10-17T18:20:12"), note: "Missent" },
  { title: "Item Dispatched", location: "Nagpur PH", at: T("2026-10-13T20:06:07") },
  { title: "Item Booked", location: "Nagpur City H.O", at: T("2026-10-12T22:06:10") },
  { title: "Pickup Request Raised", location: "Nagpur City H.O", at: T("2026-10-12T21:30:55") },
];

const DEMO_PARCELS = [
  {
    awb: "JI604527774IN",
    orderId: "#1291",
    customer: "Katoshe Jakha",
    city: "Karbi Anglong",
    latest: "Item received at Destination",
    status: "transit",
    statusLabel: "In transit",
  },
];

const DEMO_RESULTS = {
  JI604527774IN: {
    awb: "JI604527774IN",
    orderId: "#1291",
    from: "440002",
    to: "782490",
    service: "SP_INLAND_PARCEL",
    status: "notDelivered",
    statusLabel: "Not delivered",
    stage: 1,
    events: DEMO_EVENTS,
  },
};

/* ---------- constants (module scope) ---------- */

const STEPS = [
  { label: "Booked", icon: Package },
  { label: "In transit", icon: Truck },
  { label: "Out for delivery", icon: PackageCheck },
  { label: "Delivered", icon: CheckCircle2 },
];

const TONES = {
  transit: "bg-sky-100 text-sky-800",
  booked: "",
  ofd: "bg-orange-100 text-orange-800",
  delivered: "bg-emerald-100 text-emerald-800",
  notDelivered: "bg-amber-100 text-amber-800",
  rto: "bg-slate-200 text-slate-700",
};

const INITIAL_EVENTS = 8;
const MAX_NUMBERS = 10;

const dayFmt = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
const timeFmt = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });

const inputBase =
  "w-full border bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1";

/* ---------- helpers ---------- */

function parseNumbers(raw) {
  const list = raw
    .split(/[\s,;]+/)
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);

  return [...new Set(list)];
}

const validNumber = (n) => /^[A-Z0-9]{8,20}$/.test(n);

function stageOf(result) {
  if (typeof result.stage === "number") return result.stage;
  if (result.status === "delivered") return 3;
  if (result.status === "ofd") return 2;
  if (result.status === "booked") return 0;
  return 1;
}

async function defaultTrack(numbers) {
  // Demo only: replace with the `onTrack` prop.
  await new Promise((r) => setTimeout(r, 400));

  return numbers.map((n) => DEMO_RESULTS[n] ?? { awb: n, error: "We couldn’t find this article number under your account." });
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

function StatusBadge({ status, label }) {
  return (
    <span
      style={status === "booked" ? { backgroundColor: `${BRAND}1A`, color: BRAND } : undefined}
      className={`inline-block whitespace-nowrap px-2.5 py-1 text-xs font-medium ${TONES[status] ?? TONES.rto}`}
    >
      {label}
    </span>
  );
}

function Stepper({ stage }) {
  return (
    <ol className="grid grid-cols-4 gap-2" aria-label="Delivery progress">
      {STEPS.map(({ label, icon: Icon }, i) => {
        const done = i <= stage;

        return (
          <li key={label} className="min-w-0">
            <div
              style={done ? { backgroundColor: BRAND } : undefined}
              className={`h-1 ${done ? "" : "bg-slate-200"}`}
            />
            <div
              className={`mt-2 flex items-center gap-1.5 text-xs font-medium ${done ? "text-slate-900" : "text-slate-400"}`}
              aria-current={i === stage ? "step" : undefined}
            >
              <Icon size={14} style={done ? { color: BRAND } : undefined} className="shrink-0" />
              <span className="truncate">{label}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const Timeline = memo(function Timeline({ events }) {
  // Group consecutive events by day (events are newest first).
  const groups = useMemo(() => {
    const out = [];

    events.forEach((e, i) => {
      const day = dayFmt.format(e.at);
      const last = out[out.length - 1];

      if (last && last.day === day) last.items.push({ ...e, first: i === 0 });
      else out.push({ day, items: [{ ...e, first: i === 0 }] });
    });

    return out;
  }, [events]);

  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.day}>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">{g.day}</h4>

          <ol className="relative ml-1.5 space-y-5 border-l-2 border-slate-200 pl-6">
            {g.items.map((e) => (
              <li key={`${e.at}-${e.title}`} className="relative">
                <span
                  aria-hidden="true"
                  style={e.first ? { backgroundColor: BRAND, borderColor: BRAND } : undefined}
                  className={`absolute -left-[31px] top-1 h-2.5 w-2.5 border-2 ${e.first ? "" : "border-slate-300 bg-white"}`}
                />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <span className={`text-sm ${e.first ? "font-semibold text-slate-900" : "font-medium text-slate-800"}`}>
                    {e.title}
                    {e.note && <span className="ml-2 bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-800">{e.note}</span>}
                  </span>
                  <span className="text-xs text-slate-500">{timeFmt.format(e.at)}</span>
                </div>

                <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin size={11} /> {e.location}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
});

function CopyAwb({ text }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy article number"
      className="p-1.5 text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
    >
      {copied ? <Check size={15} style={{ color: BRAND }} /> : <Copy size={15} />}
    </button>
  );
}

const ResultCard = memo(function ResultCard({ result }) {
  const [expanded, setExpanded] = useState(false);

  if (result.error) {
    return (
      <section className="border border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex items-start gap-3">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" />
          <div>
            <h3 className="text-base font-semibold text-slate-900">{result.awb}</h3>
            <p className="mt-1 text-sm text-slate-600">{result.error}</p>
          </div>
        </div>
      </section>
    );
  }

  const events = result.events ?? [];
  const visible = expanded ? events : events.slice(0, INITIAL_EVENTS);
  const hidden = events.length - visible.length;
  const latest = events[0];

  return (
    <section className="border border-slate-200 bg-white">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 p-4 sm:p-6">
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <h3 className="text-lg font-bold text-slate-900">{result.awb}</h3>
            <CopyAwb text={result.awb} />
          </div>

          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-slate-500">
            {result.orderId && <span className="font-medium text-slate-700">{result.orderId}</span>}
            {result.from && result.to && (
              <span className="inline-flex items-center gap-1">
                {result.from} <ArrowRight size={12} /> {result.to}
              </span>
            )}
            {result.service && <span>{result.service}</span>}
          </p>
        </div>

        <StatusBadge status={result.status} label={result.statusLabel} />
      </div>

      <div className="space-y-6 p-4 sm:p-6">
        <Stepper stage={stageOf(result)} />

        {latest && (
          <div style={{ borderLeftColor: BRAND }} className="border border-l-4 border-slate-200 bg-slate-50 px-4 py-3">
            <div className="text-xs text-slate-500">Latest update</div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900">{latest.title}</div>
            <div className="mt-0.5 text-xs text-slate-500">
              {latest.location} · {dayFmt.format(latest.at)}, {timeFmt.format(latest.at)}
            </div>
          </div>
        )}

        {events.length === 0 ? (
          <p className="m-0 text-sm text-slate-500">No tracking events yet. Check again once the parcel is scanned.</p>
        ) : (
          <Timeline events={visible} />
        )}

        {events.length > INITIAL_EVENTS && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            style={{ color: BRAND, borderColor: BRAND }}
            className="inline-flex items-center gap-2 border bg-white px-4 py-2 text-sm font-semibold hover:bg-[#745BE7]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
          >
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            {expanded ? "Show fewer events" : `Show ${hidden} more ${hidden === 1 ? "event" : "events"}`}
          </button>
        )}
      </div>
    </section>
  );
});

const ParcelRow = memo(function ParcelRow({ p, onTrack, disabled }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 last:border-0 sm:px-6">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-slate-900">{p.awb}</div>
        <div className="mt-0.5 text-sm text-slate-500">
          {[p.orderId, p.customer, p.city, p.latest].filter(Boolean).join(" · ")}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <StatusBadge status={p.status} label={p.statusLabel} />
        <button
          type="button"
          onClick={() => onTrack(p.awb)}
          disabled={disabled}
          className="border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] disabled:cursor-wait disabled:opacity-60"
        >
          Track
        </button>
      </div>
    </li>
  );
});

/* ---------- page ---------- */

export default function Tracking({ parcels = DEMO_PARCELS, onTrack = defaultTrack }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null); // null = nothing searched yet

  const run = useCallback(
    async (numbers) => {
      const bad = numbers.filter((n) => !validNumber(n));

      if (numbers.length === 0) {
        setError("Enter at least one article number.");
        return;
      }
      if (bad.length > 0) {
        setError(`These don’t look like valid article numbers: ${bad.join(", ")}`);
        return;
      }
      if (numbers.length > MAX_NUMBERS) {
        setError(`You can track up to ${MAX_NUMBERS} articles at a time.`);
        return;
      }

      setError("");
      setLoading(true);

      try {
        setResults(await onTrack(numbers));
      } catch {
        setError("Couldn’t fetch tracking details. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [onTrack]
  );

  const submit = (e) => {
    e.preventDefault();
    run(parseNumbers(value));
  };

  const trackParcel = useCallback(
    (awb) => {
      setValue(awb);
      run([awb]);
      window.scrollTo?.({ top: 0, behavior: "smooth" });
    },
    [run]
  );

  const clear = () => {
    setValue("");
    setError("");
    setResults(null);
  };

  const count = useMemo(() => parseNumbers(value).length, [value]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-tracking, .zipit-tracking * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
      `}</style>

      <div className="zipit-tracking min-h-screen w-full bg-slate-50 text-left">
        <Header title="Tracking" />

        <main className="w-full space-y-5 p-4 sm:p-6">
          {/* search */}
          <form onSubmit={submit} noValidate className="border border-slate-200 bg-white p-4 sm:p-6">
            <label htmlFor="articles" className="mb-1.5 block text-sm font-medium text-slate-900">
              Article numbers
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="articles"
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value);
                    setError("");
                  }}
                  placeholder="EK000001955IN, EK000001916IN"
                  autoComplete="off"
                  spellCheck={false}
                  aria-invalid={!!error}
                  aria-describedby="articles-help"
                  className={`${inputBase} pl-9 pr-10 ${
                    error
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500"
                      : "border-slate-300 focus:border-[#745BE7] focus:ring-[#745BE7]"
                  }`}
                />
                {value && (
                  <button
                    type="button"
                    onClick={clear}
                    aria-label="Clear"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{ backgroundColor: BRAND }}
                className="inline-flex min-w-[110px] items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
              >
                {loading && <RefreshCw size={14} className="animate-spin" />}
                {loading ? "Tracking" : "Track"}
              </button>
            </div>

            {error ? (
              <p id="articles-help" role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-red-600">
                <AlertCircle size={12} /> {error}
              </p>
            ) : (
              <p id="articles-help" className="mt-2 text-xs text-slate-500">
                Separate multiple article numbers with commas. Only articles booked under your account can be tracked.
                {count > 1 && ` · ${count} entered`}
              </p>
            )}
          </form>

          {/* results */}
          {loading && (
            <div aria-busy="true" className="animate-pulse space-y-4 border border-slate-200 bg-white p-6">
              <div className="h-5 w-48 bg-slate-200" />
              <div className="h-1 w-full bg-slate-200" />
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-4 w-2/3 bg-slate-200" />
              ))}
            </div>
          )}

          {!loading && results && (
            <div className="space-y-5">
              {results.map((r) => (
                <ResultCard key={r.awb} result={r} />
              ))}
            </div>
          )}

          {/* in-transit parcels */}
          {!results && !loading && (
            <section className="border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
                <h2 className="text-base font-semibold text-slate-900">In-transit parcels</h2>
                <p className="m-0 mt-1 text-sm text-slate-500">Parcels currently moving through the India Post network.</p>
              </div>

              {parcels.length === 0 ? (
                <p className="m-0 px-4 py-12 text-center text-sm text-slate-500">No parcels are in transit right now.</p>
              ) : (
                <ul>
                  {parcels.map((p) => (
                    <ParcelRow key={p.awb} p={p} onTrack={trackParcel} disabled={loading} />
                  ))}
                </ul>
              )}
            </section>
          )}
        </main>
      </div>
    </>
  );
}