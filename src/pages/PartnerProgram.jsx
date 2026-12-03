import React, { useState } from "react";
import {
  Handshake,
  Info,
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

/**
 * Partner dashboard — "Become a Zipit partner"
 * Tailwind CSS + lucide-react. Inter font, square corners, theme #745BE7.
 * Same header / main padding as Dashboard & Branding pages (px-6 py-4 / p-6).
 */

const BRAND = "#745BE7";

const inputCls =
  "w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#745BE7] focus:ring-1 focus:ring-[#745BE7]";

function Field({ label, optional, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
        {label}
        {optional && (
          <span className="ml-1 font-normal normal-case tracking-normal text-slate-400">
            (optional)
          </span>
        )}
      </span>
      {children}
    </label>
  );
}

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
        <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          Partner dashboard <Info size={15} className="text-slate-400" />
        </h1>
      </div>
    </header>
  );
}

export default function PartnerProgram() {
  const [form, setForm] = useState({
    name: "",
    agency: "",
    mobile: "",
    code: "",
  });

  const set = (k, v) => setForm({ ...form, [k]: v });

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("Activate partner account", form);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-partner, .zipit-partner * {
          font-family: 'Inter', system-ui, sans-serif;
          border-radius: 0 !important;
        }
      `}</style>

      <div className="zipit-partner min-h-screen w-full bg-slate-50 text-slate-900">
        <Header />

        <main className="p-6">
          <section className="mx-auto w-full max-w-lg border border-slate-200 bg-white">
            {/* accent bar */}
            <div style={{ backgroundColor: BRAND }} className="h-1 w-full" />

            <form onSubmit={onSubmit} className="p-6 sm:p-8">
              <span
                style={{ color: BRAND }}
                className="mb-5 flex h-12 w-12 items-center justify-center bg-[#745BE7]/10"
              >
                <Handshake size={26} strokeWidth={1.75} />
              </span>

              <h2 className="text-2xl font-bold text-slate-900">
                Become a Zipit partner
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                Pick your referral code. Sellers who enter it at signup join your
                network.
              </p>

              <div className="mt-6 space-y-5">
                <Field label="Your name">
                  <input
                    required
                    className={inputCls}
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                  />
                </Field>

                <Field label="Agency / business" optional>
                  <input
                    className={inputCls}
                    value={form.agency}
                    onChange={(e) => set("agency", e.target.value)}
                  />
                </Field>

                <Field label="Mobile" optional>
                  <input
                    type="tel"
                    inputMode="numeric"
                    className={inputCls}
                    value={form.mobile}
                    onChange={(e) => set("mobile", e.target.value)}
                  />
                </Field>

                <Field label="Referral code">
                  <input
                    required
                    placeholder="e.g. RAHUL25"
                    className={`${inputCls} font-medium uppercase tracking-wider placeholder:normal-case placeholder:font-normal placeholder:tracking-normal`}
                    value={form.code}
                    onChange={(e) =>
                      set("code", e.target.value.replace(/\s/g, "").toUpperCase())
                    }
                  />
                </Field>
              </div>

              <button
                type="submit"
                style={{ backgroundColor: BRAND }}
                className="mt-7 flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
              >
                Activate partner account <ArrowRight size={15} />
              </button>
            </form>
          </section>
        </main>
      </div>
    </>
  );
}