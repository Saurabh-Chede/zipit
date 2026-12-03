import { useEffect, useMemo, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  Info,
  ArrowLeft,
  Pencil,
  MapPin,
  Minus,
  Package,
  ShieldCheck,
  KeyRound,
  Truck,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- sample data (replace with props) ---------- */

const DEMO_PICKUPS = [
  {
    id: "p1",
    label: "Primary",
    name: "The Watch Mania",
    phone: "7499978922",
    address: "Opposite city post office, Itwari, Nagpur, Maharashtra – 440002",
    isDefault: true,
  },
];

const EMPTY = {
  pickupId: "",
  mobile: "",
  fullName: "",
  address: "",
  landmark: "",
  pincode: "",
  city: "",
  state: "",
  paymentMode: "Prepaid",
  orderId: "",
  productName: "",
  productValue: "",
  quantity: 1,
  applyToNew: true,
  weight: "500",
  length: "15",
  width: "12",
  height: "10",
  remarks: "",
  insurance: "",
  otpDelivery: false,
};

const REQUIRED = ["mobile", "fullName", "address", "pincode", "city", "state", "weight", "length", "width", "height"];

// Field order on the page: used to focus the first invalid field.
const FIELD_ORDER = [...REQUIRED, "insurance"];

/* ---------- helpers ---------- */

const digits = (v, max) => v.replace(/\D/g, "").slice(0, max);
const decimal = (v) => v.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1");

function validate(v) {
  const e = {};

  if (!/^[6-9]\d{9}$/.test(v.mobile)) e.mobile = "Enter a valid 10-digit mobile number.";
  if (v.fullName.trim().length < 2) e.fullName = "Enter the customer's full name.";
  if (v.address.trim().length < 3) e.address = "Enter the delivery address.";
  if (!/^[1-9]\d{5}$/.test(v.pincode)) e.pincode = "Enter a valid 6-digit pincode.";
  if (!v.city.trim()) e.city = "Enter the city.";
  if (!v.state.trim()) e.state = "Enter the state.";

  const w = Number(v.weight);
  if (!(w > 0)) e.weight = "Enter the weight in grams.";
  else if (w > 35000) e.weight = "Maximum weight is 35 kg.";

  for (const k of ["length", "width", "height"]) {
    if (!(Number(v[k]) > 0)) e[k] = "Required.";
  }

  if (v.insurance && Number(v.insurance) > 100000) e.insurance = "Maximum cover is ₹1,00,000.";

  return e;
}

const inputBase =
  "w-full border bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 read-only:bg-slate-50";

const inputState = (error) =>
  error
    ? "border-red-400 focus:border-red-500 focus:ring-red-500"
    : "border-slate-300 focus:border-[#745BE7] focus:ring-[#745BE7]";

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

function Section({ title, hint, children }) {
  return (
    <section className="border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        {hint && <p className="m-0 mt-1 text-sm text-slate-500">{hint}</p>}
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  );
}

function Field({ id, label, required, optional, error, hint, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-900">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
        {optional && <span className="ml-1 font-normal text-slate-400">(optional)</span>}
      </label>

      {children}

      {error ? (
        <p id={`${id}-msg`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle size={12} /> {error}
        </p>
      ) : (
        hint && <p className="m-0 mt-1.5 text-xs text-slate-500">{hint}</p>
      )}
    </div>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      style={checked ? { backgroundColor: BRAND, borderColor: BRAND } : undefined}
      className={`relative h-[22px] w-10 shrink-0 border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-1 ${
        checked ? "" : "border-slate-300 bg-slate-200"
      }`}
    >
      <span className={`absolute top-[2px] h-4 w-4 bg-white transition-all ${checked ? "left-[20px]" : "left-[2px]"}`} />
    </button>
  );
}

/* ---------- page ---------- */

export default function AddOrder({
  pickupAddresses = DEMO_PICKUPS,
  onBack,
  onEditPickup,
  onAddPickup,
  onPincodeLookup, // async (pincode) => ({ city, state }) — optional auto-fill
  onShipNow,
  onAddOrder,
}) {
  const [values, setValues] = useState(() => ({
    ...EMPTY,
    pickupId: (pickupAddresses.find((p) => p.isDefault) || pickupAddresses[0] || {}).id || "",
  }));
  const [touched, setTouched] = useState({});
  const [showOther, setShowOther] = useState(false);
  const [busy, setBusy] = useState(null); // "ship" | "add" | null
  const [status, setStatus] = useState(null);

  const errors = useMemo(() => validate(values), [values]);
  const show = (k) => (touched[k] ? errors[k] : undefined);

  const pickup = pickupAddresses.find((p) => p.id === values.pickupId);

  const set = (key, transform) => (e) => {
    const raw = e.target.value;
    setValues((v) => ({ ...v, [key]: transform ? transform(raw) : raw }));
    setStatus(null);
  };
  const blur = (key) => () => setTouched((t) => ({ ...t, [key]: true }));
  const patch = (obj) => setValues((v) => ({ ...v, ...obj }));

  /* pincode -> city/state auto-fill (when a lookup is provided) */
  useEffect(() => {
    if (!onPincodeLookup || !/^[1-9]\d{5}$/.test(values.pincode)) return undefined;

    let cancelled = false;

    Promise.resolve(onPincodeLookup(values.pincode))
      .then((res) => {
        if (!cancelled && res) setValues((v) => ({ ...v, city: res.city ?? v.city, state: res.state ?? v.state }));
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [values.pincode, onPincodeLookup]);

  /* derived numbers */
  const calc = useMemo(() => {
    const value = Number(values.productValue) || 0;
    const total = value * values.quantity;

    const volumetric = ((Number(values.length) || 0) * (Number(values.width) || 0) * (Number(values.height) || 0)) / 5000;
    const actualKg = (Number(values.weight) || 0) / 1000;
    const chargeable = Math.max(actualKg, volumetric, 0.5);

    return { total, volumetric, chargeable };
  }, [values]);

  const submit = (kind) => async () => {
    const invalid = FIELD_ORDER.filter((k) => errors[k]);

    if (invalid.length > 0) {
      setTouched(Object.fromEntries(FIELD_ORDER.map((k) => [k, true])));
      setStatus({ type: "error", message: "Please fix the highlighted fields." });

      // The buttons sit at the bottom, so bring the first problem into view.
      requestAnimationFrame(() => document.getElementById(invalid[0])?.focus());
      return;
    }

    setBusy(kind);
    setStatus(null);

    try {
      const payload = { ...values, totalOrderValue: calc.total, chargeableWeightKg: calc.chargeable };
      await (kind === "ship" ? onShipNow : onAddOrder)?.(payload);

      setStatus({ type: "success", message: kind === "ship" ? "Shipment created." : "Order added." });
    } catch {
      setStatus({ type: "error", message: "Something went wrong. Please try again." });
    } finally {
      setBusy(null);
    }
  };

  const goBack = (e) => {
    if (!onBack) return;
    e.preventDefault();
    onBack();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-order, .zipit-order * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
        .zipit-order input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      `}</style>

      <div className="zipit-order min-h-screen w-full bg-white text-left">
        <Header title="Add order" />

        <main className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6 lg:px-10">
          {/* back + order type */}
          <div className="mb-5 flex flex-wrap items-center gap-4">
            <a
              href="/orders"
              onClick={goBack}
              aria-label="Back"
              className="flex h-9 w-9 items-center justify-center border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft size={16} />
            </a>
            <span style={{ color: BRAND, boxShadow: `inset 0 -2px 0 ${BRAND}` }} className="py-2 text-sm font-semibold">
              Domestic order
            </span>
            <span style={{ backgroundColor: `${BRAND}1A`, color: BRAND }} className="px-3 py-1 text-xs font-semibold">
              Single order
            </span>
          </div>

          <div className="space-y-6">
            {/* pickup */}
            <Section title="Pickup address">
              <div className="flex items-center gap-2">
                <div className="relative min-w-0 flex-1">
                  <select
                    id="pickupId"
                    value={values.pickupId}
                    onChange={set("pickupId")}
                    aria-label="Pickup address"
                    className={`${inputBase} ${inputState()} cursor-pointer appearance-none pr-9`}
                  >
                    {pickupAddresses.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label} | {p.name}, {p.address}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>

                <button
                  type="button"
                  onClick={() => onEditPickup?.(pickup)}
                  aria-label="Edit pickup address"
                  style={{ color: BRAND }}
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center border border-slate-200 hover:bg-[#745BE7]/5"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => onAddPickup?.()}
                  aria-label="Add pickup address"
                  style={{ color: BRAND }}
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center border border-slate-200 hover:bg-[#745BE7]/5"
                >
                  <Plus size={16} />
                </button>
              </div>

              {pickup && (
                <p className="m-0 mt-2.5 flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin size={13} className="shrink-0" />
                  {pickup.name} · {pickup.phone}
                  {pickup.isDefault ? " · Default pickup address" : ""}
                </p>
              )}
            </Section>

            {/* delivery */}
            <Section title="Delivery details">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <Field id="mobile" label="Mobile number" required error={show("mobile")}>
                  <input
                    id="mobile" type="tel" inputMode="numeric" value={values.mobile}
                    onChange={set("mobile", (v) => digits(v, 10))} onBlur={blur("mobile")}
                    placeholder="10-digit mobile number" autoComplete="tel-national"
                    aria-invalid={!!show("mobile")} aria-describedby={show("mobile") ? "mobile-msg" : undefined}
                    className={`${inputBase} ${inputState(show("mobile"))}`}
                  />
                </Field>

                <Field id="fullName" label="Full name" required error={show("fullName")}>
                  <input
                    id="fullName" value={values.fullName} onChange={set("fullName")} onBlur={blur("fullName")}
                    placeholder="Enter full name" autoComplete="name"
                    aria-invalid={!!show("fullName")} aria-describedby={show("fullName") ? "fullName-msg" : undefined}
                    className={`${inputBase} ${inputState(show("fullName"))}`}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field id="address" label="Complete address" required error={show("address")}>
                    <input
                      id="address" value={values.address} onChange={set("address")} onBlur={blur("address")}
                      placeholder="House / building, street and area" autoComplete="street-address"
                      aria-invalid={!!show("address")} aria-describedby={show("address") ? "address-msg" : undefined}
                      className={`${inputBase} ${inputState(show("address"))}`}
                    />
                  </Field>
                </div>

                <div className="sm:col-span-2">
                  <Field id="landmark" label="Landmark" optional>
                    <input
                      id="landmark" value={values.landmark} onChange={set("landmark")}
                      placeholder="Nearby landmark or address line 2"
                      className={`${inputBase} ${inputState()}`}
                    />
                  </Field>
                </div>

                <Field id="pincode" label="Pincode" required error={show("pincode")}>
                  <input
                    id="pincode" inputMode="numeric" value={values.pincode}
                    onChange={set("pincode", (v) => digits(v, 6))} onBlur={blur("pincode")}
                    placeholder="Enter pincode" autoComplete="postal-code"
                    aria-invalid={!!show("pincode")} aria-describedby={show("pincode") ? "pincode-msg" : undefined}
                    className={`${inputBase} ${inputState(show("pincode"))}`}
                  />
                </Field>

                <Field id="city" label="City" required error={show("city")}>
                  <input
                    id="city" value={values.city} onChange={set("city")} onBlur={blur("city")}
                    placeholder="City" autoComplete="address-level2"
                    aria-invalid={!!show("city")} aria-describedby={show("city") ? "city-msg" : undefined}
                    className={`${inputBase} ${inputState(show("city"))}`}
                  />
                </Field>

                <Field id="state" label="State" required error={show("state")}>
                  <input
                    id="state" value={values.state} onChange={set("state")} onBlur={blur("state")}
                    placeholder="State" autoComplete="address-level1"
                    aria-invalid={!!show("state")} aria-describedby={show("state") ? "state-msg" : undefined}
                    className={`${inputBase} ${inputState(show("state"))}`}
                  />
                </Field>
              </div>
            </Section>

            {/* payment */}
            <Section title="Payment method">
              <div role="radiogroup" aria-label="Payment method" className="grid gap-3 sm:grid-cols-2">
                {["Cash on delivery", "Prepaid"].map((label) => {
                  const mode = label === "Prepaid" ? "Prepaid" : "COD";
                  const active = values.paymentMode === mode;

                  return (
                    <button
                      key={mode}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => patch({ paymentMode: mode })}
                      style={active ? { borderColor: BRAND, backgroundColor: `${BRAND}0D` } : undefined}
                      className={`flex items-center gap-3 border px-4 py-3.5 text-left text-sm font-medium text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] ${
                        active ? "" : "border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        style={active ? { borderColor: BRAND } : undefined}
                        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center border-2 ${active ? "" : "border-slate-400"}`}
                      >
                        {active && <span style={{ backgroundColor: BRAND }} className="h-2 w-2" />}
                      </span>
                      {label}
                    </button>
                  );
                })}
              </div>
              {values.paymentMode === "COD" && (
                <p className="m-0 mt-3 text-xs text-slate-500">The total order value is collected from the customer on delivery.</p>
              )}
            </Section>

            {/* product */}
            <Section title="Product details">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <Field id="orderId" label="Order ID" optional>
                  <input
                    id="orderId" value={values.orderId} onChange={set("orderId")}
                    placeholder="Your own order number, e.g. #1001"
                    className={`${inputBase} ${inputState()}`}
                  />
                </Field>

                <Field id="productName" label="Product name">
                  <input
                    id="productName" value={values.productName} onChange={set("productName")}
                    placeholder="Enter product name"
                    className={`${inputBase} ${inputState()}`}
                  />
                </Field>

                <Field id="productValue" label="Product value (₹)">
                  <input
                    id="productValue" inputMode="decimal" value={values.productValue}
                    onChange={set("productValue", decimal)} placeholder="0.00"
                    className={`${inputBase} ${inputState()}`}
                  />
                </Field>

                <Field id="quantity" label="Quantity" required>
                  <div className="flex w-full max-w-[200px]">
                    <button
                      type="button" aria-label="Decrease quantity"
                      onClick={() => patch({ quantity: Math.max(1, values.quantity - 1) })}
                      className="flex w-10 shrink-0 items-center justify-center border border-r-0 border-slate-300 text-slate-700 hover:bg-slate-50"
                    >
                      <Minus size={14} />
                    </button>
                    <input
                      id="quantity" inputMode="numeric" value={values.quantity} aria-label="Quantity"
                      onChange={(e) => patch({ quantity: Math.max(1, Number(digits(e.target.value, 4)) || 1) })}
                      className={`${inputBase} ${inputState()} text-center`}
                    />
                    <button
                      type="button" aria-label="Increase quantity"
                      onClick={() => patch({ quantity: Math.min(9999, values.quantity + 1) })}
                      className="flex w-10 shrink-0 items-center justify-center border border-l-0 border-slate-300 text-slate-700 hover:bg-slate-50"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </Field>
              </div>
            </Section>

            {/* package */}
            <Section title="Package details">
              <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <Toggle checked={values.applyToNew} onChange={() => patch({ applyToNew: !values.applyToNew })} label="Apply to new orders" />
                <span className="text-sm font-medium text-slate-900">Apply to new orders</span>
                <span className="text-xs text-slate-500">Turned on, this parcel size is saved and used for every new order.</span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                <Field id="weight" label="Actual weight (grams)" required error={show("weight")}>
                  <input
                    id="weight" inputMode="numeric" value={values.weight}
                    onChange={set("weight", (v) => digits(v, 5))} onBlur={blur("weight")}
                    aria-invalid={!!show("weight")} aria-describedby={show("weight") ? "weight-msg" : undefined}
                    className={`${inputBase} ${inputState(show("weight"))}`}
                  />
                </Field>

                {[["length", "Length (cm)"], ["width", "Width (cm)"], ["height", "Height (cm)"]].map(([k, label]) => (
                  <Field key={k} id={k} label={label} required error={show(k)}>
                    <input
                      id={k} inputMode="decimal" value={values[k]}
                      onChange={set(k, decimal)} onBlur={blur(k)}
                      aria-invalid={!!show(k)} aria-describedby={show(k) ? `${k}-msg` : undefined}
                      className={`${inputBase} ${inputState(show(k))}`}
                    />
                  </Field>
                ))}

                <Field id="volumetric" label="Volumetric weight">
                  <input
                    id="volumetric" readOnly value={`${calc.volumetric.toFixed(2)} kg`}
                    className={`${inputBase} ${inputState()}`}
                  />
                </Field>
              </div>

              <p className="m-0 mt-2 text-xs text-slate-500">
                Minimum chargeable weight: 500 g · Maximum 35 kg · Enter the dimensions of the packed parcel.
              </p>

              <div className="mt-5 flex items-start gap-3 border border-emerald-200 bg-emerald-50 px-4 py-3.5">
                <Package size={20} className="mt-0.5 shrink-0 text-emerald-700" />
                <div>
                  <p className="m-0 text-sm font-semibold text-slate-900">
                    Chargeable weight: <span className="text-emerald-700">{calc.chargeable.toFixed(2)} kg</span>
                  </p>
                  <p className="m-0 mt-0.5 text-xs text-slate-600">
                    Higher of actual and volumetric weight (L × W × H ÷ 5,000), with a 500 g minimum.
                  </p>
                </div>
              </div>
            </Section>

            {/* other details */}
            <section className="border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => setShowOther((s) => !s)}
                aria-expanded={showOther}
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-6"
              >
                <span className="text-base font-semibold text-slate-900">Other details</span>
                <ChevronDown size={16} className={`text-slate-500 transition-transform ${showOther ? "rotate-180" : ""}`} />
              </button>

              {showOther && (
                <div className="border-t border-slate-200 p-4 sm:p-6">
                  <Field id="remarks" label="Remarks" optional>
                    <textarea
                      id="remarks" rows={3} value={values.remarks} onChange={set("remarks")}
                      placeholder="Anything the delivery team should know"
                      className={`${inputBase} ${inputState()} resize-y`}
                    />
                  </Field>
                </div>
              )}
            </section>

            {/* VAS */}
            <Section title="Value-added services">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-900">
                    <ShieldCheck size={16} style={{ color: BRAND }} />
                    <label htmlFor="insurance">Insurance cover (₹)</label>
                  </div>
                  <input
                    id="insurance" inputMode="numeric" value={values.insurance}
                    onChange={set("insurance", (v) => digits(v, 7))} onBlur={blur("insurance")} placeholder="0"
                    aria-invalid={!!show("insurance")} aria-describedby={show("insurance") ? "insurance-msg" : undefined}
                    className={`${inputBase} ${inputState(show("insurance"))}`}
                  />
                  {show("insurance") ? (
                    <p id="insurance-msg" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle size={12} /> {show("insurance")}
                    </p>
                  ) : (
                    <p className="m-0 mt-1.5 text-xs text-slate-500">
                      Optional · Maximum ₹1,00,000. ₹5 up to ₹200; then 1.6% of the value above ₹200. GST extra.
                    </p>
                  )}
                </div>

                <div>
                  <div className="mb-1.5 flex items-center gap-3 text-sm font-medium text-slate-900">
                    <KeyRound size={16} style={{ color: BRAND }} />
                    OTP delivery
                    <Toggle checked={values.otpDelivery} onChange={() => patch({ otpDelivery: !values.otpDelivery })} label="OTP delivery" />
                  </div>
                  <p className="m-0 text-xs text-slate-500">₹5 + ₹0.90 GST per parcel</p>
                </div>
              </div>
            </Section>

            {/* actions: end of page */}
            <div className="flex flex-col-reverse gap-3 border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-end sm:px-6">
              <div aria-live="polite" className="min-h-5 text-sm sm:mr-auto">
                {status?.type === "success" && (
                  <span className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 size={16} /> {status.message}
                  </span>
                )}
                {status?.type === "error" && (
                  <span className="flex items-center gap-1.5 text-red-600">
                    <AlertCircle size={16} /> {status.message}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={submit("add")}
                disabled={busy !== null}
                style={{ color: BRAND, borderColor: BRAND }}
                className="flex items-center justify-center gap-2 border bg-white px-6 py-3 text-sm font-semibold hover:bg-[#745BE7]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] disabled:cursor-wait disabled:opacity-60"
              >
                {busy === "add" ? <RefreshCw size={15} className="animate-spin" /> : <Plus size={16} />}
                {busy === "add" ? "Adding" : "Add order"}
              </button>

              <button
                type="button"
                onClick={submit("ship")}
                disabled={busy !== null}
                style={{ backgroundColor: BRAND }}
                className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
              >
                {busy === "ship" ? <RefreshCw size={15} className="animate-spin" /> : <Truck size={16} />}
                {busy === "ship" ? "Creating shipment" : "Ship now"}
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}