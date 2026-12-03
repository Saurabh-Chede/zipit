import { useMemo, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  Info,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- static data (module scope) ---------- */

const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh",
  "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal",
];

const EMPTY = {
  label: "",
  contact: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
};

const inputBase =
  "w-full border bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1";

const inputState = (error) =>
  error
    ? "border-red-400 focus:border-red-500 focus:ring-red-500"
    : "border-slate-300 focus:border-[#745BE7] focus:ring-[#745BE7]";

/* ---------- validation ---------- */

function validate(v) {
  const e = {};

  if (!v.label.trim()) e.label = "Give this address a label.";
  if (v.contact.trim().length < 2) e.contact = "Enter the contact name.";
  if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = "Enter a valid 10-digit mobile number.";
  if (v.line1.trim().length < 3) e.line1 = "Enter the address.";
  if (!v.city.trim()) e.city = "Enter the city.";
  if (!v.state) e.state = "Select a state.";
  if (!/^[1-9]\d{5}$/.test(v.pincode)) e.pincode = "Enter a valid 6-digit pincode.";

  return e;
}

/* ---------- components ---------- */

function Header({ title }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
      <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
        {title} <Info size={15} className="text-slate-400" />
      </h1>

      <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
        <div className="flex w-full items-center gap-2 border border-slate-200 px-3 py-2 text-sm sm:w-auto">
          <IndianRupee size={14} style={{ color: BRAND }} />
          <span className="text-slate-500">Shipping wallet</span>
          <span className="font-semibold text-slate-900">₹16.55</span>
          <button aria-label="Add funds" style={{ color: BRAND }}>
            <Plus size={15} />
          </button>
          <button aria-label="Refresh" className="text-slate-400 hover:text-slate-600">
            <RefreshCw size={14} />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-between gap-2 border border-slate-200 px-3 py-2 text-sm sm:flex-none sm:justify-start">
          <span className="text-slate-500">Available remittance</span>
          <span className="font-semibold text-slate-900">₹0.00</span>
        </div>

        <button className="flex shrink-0 items-center gap-2 border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-900">
          <span
            style={{ backgroundColor: BRAND }}
            className="flex h-7 w-7 items-center justify-center text-[10px] font-bold text-white"
          >
            TW
          </span>
          twm <ChevronDown size={14} className="text-slate-500" />
        </button>
      </div>
    </header>
  );
}

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-900">
        {label}
        {optional && <span className="ml-1 font-normal text-slate-400">(optional)</span>}
      </label>

      {children}

      {error && (
        <p id={`${id}-msg`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  );
}

/* ---------- page ---------- */

export default function AddAddress({ onSave, onBack }) {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  const errors = useMemo(() => validate(values), [values]);
  const show = (k) => (touched[k] ? errors[k] : undefined);

  const resetForm = () => {
    setValues(EMPTY);
    setTouched({});
  };

  const set = (key) => (e) => {
    const raw = e.target.value;
    const value =
      key === "phone" ? raw.replace(/\D/g, "").slice(0, 10) : key === "pincode" ? raw.replace(/\D/g, "").slice(0, 6) : raw;

    setValues((v) => ({ ...v, [key]: value }));
    setStatus(null);
  };

  const blur = (key) => () => setTouched((t) => ({ ...t, [key]: true }));

  const submit = async (e) => {
    e.preventDefault();

    if (Object.keys(errors).length > 0) {
      setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])));
      return;
    }

    setSaving(true);
    setStatus(null);

    try {
      const payload = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v]));
      await onSave?.(payload);

      setStatus({ type: "success", message: "Address added." });
      resetForm();
    } catch {
      setStatus({ type: "error", message: "Couldn't save the address. Please try again." });
    } finally {
      setSaving(false);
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
        .zipit-pickup, .zipit-pickup * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
      `}</style>

      <div className="zipit-pickup min-h-screen w-full bg-white text-left">
        <Header title="Add Address" />

        <main className="mx-auto w-full max-w-5xl space-y-5 p-4 sm:p-6">
          <a
            href="/settings"
            onClick={goBack}
            style={{ color: BRAND }}
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
          >
            <ArrowLeft size={15} /> Back to settings
          </a>

          <div aria-live="polite" className="empty:hidden">
            {status?.type === "success" && (
              <p className="flex items-center gap-2 border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <CheckCircle2 size={16} /> {status.message}
              </p>
            )}
            {status?.type === "error" && (
              <p className="flex items-center gap-2 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle size={16} /> {status.message}
              </p>
            )}
          </div>

          <section className="border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
              <h2 className="text-base font-semibold text-slate-900">Pickup address details</h2>
              <p className="mt-1 text-sm text-slate-500">Add a warehouse or collection location for your shipments.</p>
            </div>

            <form onSubmit={submit} noValidate>
              <div className="grid gap-5 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
                <Field id="label" label="Label" error={show("label")}>
                  <input
                    id="label"
                    value={values.label}
                    onChange={set("label")}
                    onBlur={blur("label")}
                    placeholder="e.g. Main Warehouse"
                    aria-invalid={!!show("label")}
                    aria-describedby={show("label") ? "label-msg" : undefined}
                    className={`${inputBase} ${inputState(show("label"))}`}
                  />
                </Field>

                <Field id="contact" label="Contact name" error={show("contact")}>
                  <input
                    id="contact"
                    value={values.contact}
                    onChange={set("contact")}
                    onBlur={blur("contact")}
                    autoComplete="name"
                    aria-invalid={!!show("contact")}
                    aria-describedby={show("contact") ? "contact-msg" : undefined}
                    className={`${inputBase} ${inputState(show("contact"))}`}
                  />
                </Field>

                <Field id="phone" label="Phone" error={show("phone")}>
                  <div className="flex">
                    <span className="flex items-center border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm text-slate-600">
                      +91
                    </span>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="numeric"
                      value={values.phone}
                      onChange={set("phone")}
                      onBlur={blur("phone")}
                      autoComplete="tel-national"
                      aria-invalid={!!show("phone")}
                      aria-describedby={show("phone") ? "phone-msg" : undefined}
                      className={`${inputBase} ${inputState(show("phone"))}`}
                    />
                  </div>
                </Field>

                <Field id="pincode" label="Pincode" error={show("pincode")}>
                  <input
                    id="pincode"
                    inputMode="numeric"
                    value={values.pincode}
                    onChange={set("pincode")}
                    onBlur={blur("pincode")}
                    autoComplete="postal-code"
                    aria-invalid={!!show("pincode")}
                    aria-describedby={show("pincode") ? "pincode-msg" : undefined}
                    className={`${inputBase} ${inputState(show("pincode"))}`}
                  />
                </Field>

                <Field id="city" label="City" error={show("city")}>
                  <input
                    id="city"
                    value={values.city}
                    onChange={set("city")}
                    onBlur={blur("city")}
                    autoComplete="address-level2"
                    aria-invalid={!!show("city")}
                    aria-describedby={show("city") ? "city-msg" : undefined}
                    className={`${inputBase} ${inputState(show("city"))}`}
                  />
                </Field>

                <Field id="state" label="State" error={show("state")}>
                  <select
                    id="state"
                    value={values.state}
                    onChange={set("state")}
                    onBlur={blur("state")}
                    autoComplete="address-level1"
                    aria-invalid={!!show("state")}
                    aria-describedby={show("state") ? "state-msg" : undefined}
                    className={`${inputBase} ${inputState(show("state"))}`}
                  >
                    <option value="">Select state</option>
                    {STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <Field id="line1" label="Address line 1" error={show("line1")}>
                    <input
                      id="line1"
                      value={values.line1}
                      onChange={set("line1")}
                      onBlur={blur("line1")}
                      autoComplete="address-line1"
                      placeholder="House / building, street"
                      aria-invalid={!!show("line1")}
                      aria-describedby={show("line1") ? "line1-msg" : undefined}
                      className={`${inputBase} ${inputState(show("line1"))}`}
                    />
                  </Field>
                </div>

                <div className="sm:col-span-2 lg:col-span-1">
                  <Field id="line2" label="Address line 2" optional>
                    <input
                      id="line2"
                      value={values.line2}
                      onChange={set("line2")}
                      autoComplete="address-line2"
                      placeholder="Area, landmark"
                      className={`${inputBase} ${inputState()}`}
                    />
                  </Field>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 px-4 py-4 sm:px-6">
                <button
                  type="submit"
                  disabled={saving}
                  style={{ backgroundColor: BRAND }}
                  className="inline-flex min-w-[140px] items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
                >
                  {saving && <RefreshCw size={14} className="animate-spin" />}
                  {saving ? "Saving" : "Add address"}
                </button>

                {Object.values(values).some(Boolean) && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>
        </main>
      </div>
    </>
  );
}