import { useEffect, useMemo, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  Info,
  ArrowLeft,
  Copy,
  Check,
  Lock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const BRAND = "#745BE7";

const DEFAULT_PROFILE = {
  merchantId: "ZIPT100004",
  company: "twm",
  contact: "lokesh",
  phone: "9004016249",
  gst: "",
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

  if (v.company.trim().length < 2) e.company = "Enter your company name.";
  if (v.contact.trim().length < 2) e.contact = "Enter the contact person's name.";
  if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = "Enter a valid 10-digit mobile number.";

  return e;
}

/* ---------- components ---------- */

function Header({ title }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
      <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
        {title} <Info size={15} className="text-slate-400" />
      </h1>
    </header>
  );
}

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-900">
        {label}
      </label>

      {children}

      {error ? (
        <p id={`${id}-msg`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle size={12} /> {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-msg`} className="mt-1.5 text-xs text-slate-500">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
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
      aria-label="Copy merchant ID"
      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
    >
      {copied ? <Check size={14} style={{ color: BRAND }} /> : <Copy size={14} />}
    </button>
  );
}

/* ---------- page ---------- */

export default function ProfileDetails({ profile = DEFAULT_PROFILE, onSave, onBack }) {
  const [saved, setSaved] = useState(profile); // last saved baseline
  const [values, setValues] = useState(profile);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null); // { type: "success" | "error", message }
  const [saving, setSaving] = useState(false);

  const errors = useMemo(() => validate(values), [values]);

  const dirty =
    values.company !== saved.company || values.contact !== saved.contact || values.phone !== saved.phone;

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!dirty) return;

    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };

    window.addEventListener("beforeunload", warn);

    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (key) => (e) => {
    const raw = e.target.value;
    const value = key === "phone" ? raw.replace(/\D/g, "").slice(0, 10) : raw;

    setValues((v) => ({ ...v, [key]: value }));
    setStatus(null);
  };

  const blur = (key) => () => setTouched((t) => ({ ...t, [key]: true }));

  const show = (key) => (touched[key] ? errors[key] : undefined);

  const discard = () => {
    setValues(saved);
    setTouched({});
    setStatus(null);
  };

  const submit = async (e) => {
    e.preventDefault();

    if (Object.keys(errors).length > 0) {
      setTouched({ company: true, contact: true, phone: true });
      return;
    }

    setSaving(true);
    setStatus(null);

    try {
      const next = {
        ...values,
        company: values.company.trim(),
        contact: values.contact.trim(),
      };

      await onSave?.(next);

      setValues(next);
      setSaved(next);
      setStatus({ type: "success", message: "Details saved." });
    } catch {
      setStatus({ type: "error", message: "Couldn't save your details. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  const goBack = (e) => {
    if (!onBack) return; // normal link
    e.preventDefault();
    onBack();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-profile, .zipit-profile * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
        .zipit-profile .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
      `}</style>

      <div className="zipit-profile min-h-screen w-full bg-slate-50 text-left">
        <Header title="Profile Details" />

        <main className="w-full space-y-5 p-4 sm:p-6">
          <a
            href="/settings"
            onClick={goBack}
            style={{ color: BRAND }}
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
          >
            <ArrowLeft size={15} /> Back to settings
          </a>

          <form onSubmit={submit} noValidate className="space-y-5">
            <div className="grid items-start gap-5 lg:grid-cols-2">
              <section className="border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
                  <h2 className="text-base font-semibold text-slate-900">Business details</h2>
                  <p className="mt-1 text-sm text-slate-500">These details appear as the sender on labels and paperwork.</p>
                </div>

                <div className="space-y-5 p-4 sm:p-6">
                  <Field id="merchant-id" label="Merchant ID">
                    <div className="relative">
                      <input
                        id="merchant-id"
                        value={values.merchantId}
                        readOnly
                        aria-readonly="true"
                        className={`${inputBase} mono cursor-default border-slate-200 bg-slate-50 pr-10 text-slate-600`}
                      />
                      <CopyButton value={values.merchantId} />
                    </div>
                  </Field>

                  <Field id="company" label="Company name" error={show("company")}>
                    <input
                      id="company"
                      value={values.company}
                      onChange={set("company")}
                      onBlur={blur("company")}
                      autoComplete="organization"
                      aria-invalid={!!show("company")}
                      aria-describedby={show("company") ? "company-msg" : undefined}
                      className={`${inputBase} ${inputState(show("company"))}`}
                    />
                  </Field>

                  <Field id="gst" label="GST number" hint="GST is captured on the verification page.">
                    <div className="relative">
                      <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        id="gst"
                        value={values.gst}
                        readOnly
                        aria-readonly="true"
                        aria-describedby="gst-msg"
                        placeholder="Added during verification"
                        className={`${inputBase} cursor-default border-slate-200 bg-slate-50 pl-9 text-slate-600`}
                      />
                    </div>
                  </Field>
                </div>
              </section>

              <section className="border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
                  <h2 className="text-base font-semibold text-slate-900">Contact details</h2>
                  <p className="mt-1 text-sm text-slate-500">Who we contact about pickups and delivery issues.</p>
                </div>

                <div className="space-y-5 p-4 sm:p-6">
                  <Field id="contact" label="Contact person" error={show("contact")}>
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
                </div>
              </section>
            </div>

            <div className="flex flex-wrap items-center gap-3 border border-slate-200 bg-white px-4 py-4 sm:px-6">
              <button
                type="submit"
                disabled={!dirty || saving}
                style={{ backgroundColor: BRAND }}
                className="inline-flex min-w-[130px] items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {saving && <RefreshCw size={14} className="animate-spin" />}
                {saving ? "Saving" : "Save details"}
              </button>

              {dirty && !saving && (
                <button
                  type="button"
                  onClick={discard}
                  className="border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
                >
                  Discard changes
                </button>
              )}

              <div aria-live="polite" className="min-h-5 text-sm">
                {status?.type === "success" && (
                  <span className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 size={15} /> {status.message}
                  </span>
                )}
                {status?.type === "error" && (
                  <span className="flex items-center gap-1.5 text-red-600">
                    <AlertCircle size={15} /> {status.message}
                  </span>
                )}
                {!status && dirty && <span className="text-slate-500">You have unsaved changes.</span>}
              </div>
            </div>
          </form>
        </main>
      </div>
    </>
  );
}