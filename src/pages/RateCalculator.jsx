import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Info, KeyRound, MapPin, Plane, RefreshCw, ShieldCheck, Truck, X } from "lucide-react";

/* ---------- Result popup ---------- */

const money = (n) => (typeof n === "number" ? `₹${n.toFixed(2)}` : "—");
// mobile: card layout, md se upar: table
const COLS = "md:grid-cols-[2.6fr_1fr_1fr_1.2fr] md:items-center md:gap-3 md:px-3";
const CELL_LABEL = "text-xs font-normal text-slate-500 md:hidden";

function Logo({ src, name, className = "" }) {
  return src ? (
    <img src={src} alt={name} className={`w-16 md:w-[76px] shrink-0 object-contain ${className}`} />
  ) : (
    <span className={`w-16 md:w-[76px] shrink-0 truncate text-[11px] font-bold uppercase ${className}`}>{name}</span>
  );
}

// sabhi carriers ek hi table me
function RatesTable({ options, carriers }) {
  // India Post / Speed Post options bhi isi table ki rows ban jate hain
  const indiaPost = {
    name: "India Post",
    services: options.map((o) => ({
      name: o.name,
      mode: o.mode || (/air/i.test(o.name) ? "Air" : "Surface"),
      charge: o.total,
      badge: o.badge,
    })),
  };
  const rows = [indiaPost, ...carriers].flatMap((carrier) => carrier.services.map((s) => ({ carrier, s })));
  const notes = carriers.filter((c) => c.note);

  return (
    <section className="border border-slate-200 bg-white">
      <div>
        <div className="space-y-3 p-3 md:space-y-0 md:p-0">
          <div className={`${COLS} hidden border-b border-slate-200 bg-slate-50 py-3 text-xs text-slate-500 md:grid`}>
            <span>Courier partner</span>
            <span>Mode</span>
            <span className="text-right">Charges</span>
            <span className="text-right">RTO Charges</span>
          </div>

          {rows.map(({ carrier, s }) => {
            const ModeIcon = s.mode === "Air" ? Plane : Truck;
            return (
              <div
                key={`${carrier.name}-${s.name}`}
                className="border border-slate-200 md:border-0 md:border-b md:last:border-b-0"
              >
                <div className={`${COLS} grid grid-cols-1 text-sm md:py-4`}>
                  <div className="flex items-center gap-3 md:gap-2 border-b border-slate-200 bg-slate-50 p-3 md:border-0 md:bg-transparent md:p-0">
                    <Logo src={carrier.logo} name={carrier.name} />
                    <div>
                      <p className="font-medium">
                        {s.name}
                        {s.badge && (
                          <span className="ml-2 inline-block bg-[#735ae5] px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase text-white">
                            {s.badge}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-slate-500">{carrier.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-3 py-2.5 md:block md:border-0 md:p-0">
                    <span className={CELL_LABEL}>Mode</span>
                    <span className="flex items-center gap-1.5 leading-6">
                      <ModeIcon size={14} /> {s.mode}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-3 py-2.5 md:block md:border-0 md:p-0 md:text-right">
                    <span className={CELL_LABEL}>Charges</span>
                    <div className="flex items-baseline gap-1.5 md:block">
                      <p className="text-base font-semibold leading-6">{money(s.charge)}</p>
                      <p className="text-xs text-slate-500">incl. GST</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-3 py-2.5 md:block md:border-0 md:p-0 md:text-right">
                    <span className={CELL_LABEL}>RTO Charges</span>
                    <p className="font-medium leading-6">{s.rto || "As applicable"}</p>
                    <p className="hidden text-xs text-slate-500 md:block">RTO Charges</p>
                  </div>
                </div>
                {s.error && (
                  <p className="border-t border-slate-200 p-3 text-xs leading-5 text-red-600 md:border-0 md:pt-0 md:text-[13px]">
                    {s.error}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {notes.length > 0 && (
        <div className="space-y-1 px-3 pb-3 text-xs leading-5 text-slate-500 md:border-t md:border-slate-200 md:py-3">
          {notes.map((c) => (
            <p key={c.name}>{c.note}</p>
          ))}
        </div>
      )}
    </section>
  );
}

const MODAL_CSS = `
@keyframes rate-fade-in { from { opacity: 0 } to { opacity: 1 } }
@keyframes rate-fade-out { from { opacity: 1 } to { opacity: 0 } }
@keyframes rate-pop-in { from { opacity: 0; transform: translateY(24px) scale(.97) } to { opacity: 1; transform: none } }
@keyframes rate-pop-out { from { opacity: 1; transform: none } to { opacity: 0; transform: translateY(16px) scale(.98) } }
.rate-fade-in { animation: rate-fade-in .25s ease-out both }
.rate-fade-out { animation: rate-fade-out .25s ease-in both }
.rate-pop-in { animation: rate-pop-in .3s cubic-bezier(.22,1,.36,1) both }
.rate-pop-out { animation: rate-pop-out .25s ease-in both }
@media (prefers-reduced-motion: reduce) {
  .rate-fade-in, .rate-fade-out, .rate-pop-in, .rate-pop-out { animation-duration: 1ms }
}
`;

function RateResultsModal({ open, onClose, options = [], carriers = [], onRefresh }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  // close hone par bhi popup tab tak render rahega jab tak exit animation khatam na ho
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const onKey = (e) => e.key === "Escape" && closeRef.current();
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      previousFocus?.focus?.();
    };
  }, [open]);

  if (!present) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
      onAnimationEnd={(e) => !open && e.animationName === "rate-fade-out" && setPresent(false)}
    >
      <style>{MODAL_CSS}</style>
      <div
        className={`${open ? "rate-fade-in" : "rate-fade-out"} absolute inset-0 flex items-center justify-center bg-slate-900/50 p-3 sm:p-6`}
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="rate-results-title"
          tabIndex={-1}
          className={`${open ? "rate-pop-in" : "rate-pop-out"} flex max-h-full w-full max-w-6xl xl:ml-16 xl:max-w-[1200px] flex-col bg-[#f9fafb] text-[#17152e] shadow-2xl outline-none`}
        >
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:px-5 md:py-4">
            <h3 id="rate-results-title" className="flex items-center gap-2 text-base font-semibold">
              Available options <Info size={14} className="text-slate-500" />
            </h3>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Refresh rates"
                onClick={() => onRefresh?.()}
                className="p-1 text-slate-500 hover:text-[#735ae5]"
              >
                <RefreshCw size={18} />
              </button>
              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="p-1 text-slate-500 hover:text-[#735ae5]"
              >
                <X size={20} />
              </button>
            </div>
          </header>

          <div className="space-y-3 overflow-y-auto p-3 md:space-y-5 md:p-5">
            {(options.length > 0 || carriers.length > 0) && <RatesTable options={options} carriers={carriers} />}
            {!options.length && !carriers.length && (
              <p className="py-8 text-center text-sm text-slate-500">No rates available.</p>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/* ---------- Rate calculator page ---------- */

// Sample data (screenshot se). onCalculate prop dene par ye use nahi hota.
const SAMPLE = {
  options: ["Speed Post Air", "India Post Surface"].map((name) => ({
    name,
    badge: "Cheapest",
    total: 40.24,
    deliveryCharge: 34.1,
    gst: 6.14,
  })),
  carriers: [
    {
      name: "Delhivery",
      note: "Carrier estimates may differ from final invoices. Pickup eligibility requires a registered warehouse.",
      services: [
        { name: "Delhivery Express", rating: 4.3, mode: "Air", charge: 84.59 },
        { name: "Delhivery Surface", rating: 4.0, mode: "Surface", charge: 82 },
      ],
    },
    {
      name: "Shree Maruti",
      note: "Live carrier rates. COD fee (1.7%) is deducted from remittance only on delivered parcels.",
      services: [
        {
          name: "Shree Maruti Surface",
          rating: 4.0,
          mode: "Surface",
          eta: "2–3 days after pickup",
          charge: null,
          error: "Shree Maruti does not deliver to PIN 401501 (Courier partner not serviceable).",
        },
      ],
    },
  ],
};

const INITIAL = {
  shipmentType: "Forward",
  paymentType: "Prepaid",
  pickup: "",
  delivery: "",
  weight: "",
  length: "",
  width: "",
  height: "",
  insurance: false,
  otp: false,
};

const inputCls = "h-9 w-full border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#735ae5]";

const Hint = () => <Info size={13} className="text-slate-500" />;

function Label({ children, required }) {
  return (
    <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium">
      <span>
        {children}
        {required && <span className="text-red-600"> *</span>}
      </span>
      <Hint />
    </span>
  );
}

function Choice({ name, values, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-4">
      {values.map((v) => (
        <label
          key={v}
          className={`flex cursor-pointer items-center gap-2 border px-4 py-2 text-sm ${
            value === v ? "border-[#735ae5] bg-[#f3f1fd] text-[#735ae5]" : "border-slate-300 bg-white"
          }`}
        >
          <input
            type="radio"
            name={name}
            checked={value === v}
            onChange={() => onChange(v)}
            className="size-4 appearance-none border-2 border-slate-400 bg-white checked:border-[#735ae5] checked:bg-[#735ae5] checked:shadow-[inset_0_0_0_2px_white]"
          />
          {v}
        </label>
      ))}
    </div>
  );
}

export default function RateCalculator({ onCalculate }) {
  const [form, setForm] = useState(INITIAL);
  const [results, setResults] = useState(SAMPLE);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const bind = (key) => ({ value: form[key], onChange: (e) => set(key, e.target.value) });

  const handleCalculate = async (e) => {
    e?.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (onCalculate) setResults(await onCalculate(form));
      setShowResults(true);
    } catch (err) {
      setError(err?.message || "Rate calculation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] text-[#17152e]">
      <main className="p-6">
        <form onSubmit={handleCalculate} className="border border-slate-200 bg-white">
          <h2 className="flex items-center gap-2 border-b border-slate-200 px-6 py-5 text-base font-semibold">
            Provide the required inputs for rate calculation <Hint />
          </h2>

          <div className="grid gap-x-6 gap-y-5 p-6 md:grid-cols-2">
            <div>
              <Label>Shipment Type</Label>
              <Choice
                name="shipmentType"
                values={["Forward", "Return"]}
                value={form.shipmentType}
                onChange={(v) => set("shipmentType", v)}
              />
            </div>
            <div>
              <Label>Payment Type</Label>
              <Choice
                name="paymentType"
                values={["Prepaid", "Cash on delivery"]}
                value={form.paymentType}
                onChange={(v) => set("paymentType", v)}
              />
            </div>

            {[
              ["pickup", "Pickup Pincode"],
              ["delivery", "Delivery Pincode"],
            ].map(([key, label]) => (
              <label key={key}>
                <Label required>{label}</Label>
                <input
                  className={inputCls}
                  required
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  {...bind(key)}
                />
                {/^40150[12]$/.test(form[key]) && (
                  <span className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin size={12} /> PALGHAR, Maharashtra
                  </span>
                )}
              </label>
            ))}

            <label>
              <Label required>Actual Weight (Kg)</Label>
              <input className={inputCls} required type="number" min="0.01" step="any" {...bind("weight")} />
            </label>
            <div>
              <Label required>Dimensions (cm)</Label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  ["length", "Length", "20"],
                  ["width", "Width", "15"],
                  ["height", "Height", "10"],
                ].map(([key, label, ph]) => (
                  <label key={key} className="text-xs text-slate-500">
                    {label} (cm)
                    <input
                      className={`${inputCls} text-[#17152e]`}
                      required
                      type="number"
                      min="1"
                      step="any"
                      placeholder={ph}
                      {...bind(key)}
                    />
                  </label>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3 self-stretch border border-slate-200 p-4 text-sm">
              <input
                type="checkbox"
                className="size-5 accent-[#735ae5]"
                checked={form.insurance}
                onChange={(e) => set("insurance", e.target.checked)}
              />
              <ShieldCheck size={15} className="text-[#735ae5]" /> Add insurance cover
            </label>
            <div className="border border-slate-200 p-4 text-sm">
              <div className="flex items-center gap-2">
                <KeyRound size={15} className="text-[#735ae5]" /> OTP delivery
                <button
                  type="button"
                  role="switch"
                  aria-checked={form.otp}
                  aria-label="OTP delivery"
                  onClick={() => set("otp", !form.otp)}
                  className={`ml-1 h-5 w-9 p-0.5 ${form.otp ? "bg-[#735ae5]" : "bg-slate-200"}`}
                >
                  <span
                    className={`block h-4 w-4 bg-white shadow transition-transform ${form.otp ? "translate-x-4" : ""}`}
                  />
                </button>
              </div>
              <p className="mt-2 text-xs text-slate-500">₹5 + ₹0.90 GST per parcel</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-6 py-4">
            <p className={`text-xs ${error ? "text-red-600" : "text-slate-500"}`} role={error ? "alert" : undefined}>
              {error || "Fields marked * are required. Hover the ⓘ icon for a quick explanation."}
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL);
                  setError("");
                }}
                className="border border-slate-300 px-5 py-2.5 text-sm font-semibold"
              >
                RESET
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-[#735ae5] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
              >
                {loading ? "CALCULATING..." : "CALCULATE"}
              </button>
            </div>
          </div>
        </form>
      </main>

      <RateResultsModal
        open={showResults}
        onClose={() => setShowResults(false)}
        options={results.options}
        carriers={results.carriers}
        onRefresh={() => handleCalculate()}
      />
    </div>
  );
}