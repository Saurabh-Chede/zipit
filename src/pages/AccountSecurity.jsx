import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  IndianRupee,
  Info,
  KeyRound,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

/**
 * Account & Security page
 * Tailwind CSS + lucide-react + react-router. Inter font, square corners,
 * theme #745BE7. No sidebar. Same padding as the other pages
 * (header px-6 py-4, main p-6).
 */

const BRAND = "#745BE7";

const POLICY_LINKS = [
  { label: "Privacy policy", hint: "How we collect and use your data", to: "/privacy-policy" },
  { label: "Terms & conditions", hint: "Rules for using Zipit", to: "/terms" },
  { label: "Refund & cancellation", hint: "Refunds, cancellations and wallet credits", to: "/refund-policy" },
];

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
        <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          Account &amp; Security <Info size={15} className="text-slate-400" />
        </h1>
      </div>
    </header>
  );
}

export default function AccountSecurity({
  email = "cleavercollection@gmail.com",
  onBack,
  onResetPassword,
  onSignOut,
}) {
  const navigate = useNavigate();
  const [reset, setReset] = useState("idle"); // idle | sending | sent | error

  const goBack = onBack ?? (() => navigate("/settings"));

  const handleReset = async () => {
    setReset("sending");
    try {
      await onResetPassword?.(email);
      setReset("sent");
    } catch {
      setReset("error");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-account, .zipit-account * {
          font-family: 'Inter', system-ui, sans-serif;
          border-radius: 0 !important;
        }
      `}</style>

      <div className="zipit-account min-h-screen w-full bg-slate-50 text-slate-900">
        <Header />

        <main className="p-6">
          <button
            type="button"
            onClick={goBack}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-[#745BE7]"
          >
            <ArrowLeft size={16} /> Back to settings
          </button>

          <div className="grid items-start gap-6 lg:grid-cols-2">
            {/* Account access */}
            <section className="border border-slate-200 bg-white">
              <div style={{ backgroundColor: BRAND }} className="h-1 w-full" />
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <span
                    style={{ color: BRAND }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#745BE7]/10"
                  >
                    <ShieldCheck size={22} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Account access
                    </h2>
                    <p className="mt-0.5 text-sm text-slate-500">
                      Manage your sign-in and review account policies.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Sign-in email
                  </span>
                  <div className="flex items-center gap-3 border border-slate-200 bg-slate-50 px-4 py-3">
                    <Mail size={16} className="shrink-0 text-slate-400" />
                    <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-slate-900">
                      {email}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={reset === "sending" || reset === "sent"}
                    style={{ backgroundColor: BRAND }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {reset === "sent" ? (
                      <>
                        <Check size={16} /> Reset link sent
                      </>
                    ) : (
                      <>
                        <KeyRound size={16} />
                        {reset === "sending" ? "Sending…" : "Send password reset link"}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onSignOut}
                    className="inline-flex items-center gap-2 border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                  >
                    <LogOut size={16} /> Sign out
                  </button>
                </div>

                {reset === "sent" && (
                  <p className="mt-3 text-xs text-slate-500">
                    We've emailed a reset link to{" "}
                    <span className="font-medium text-slate-700">{email}</span>.
                    Check your inbox and spam folder.
                  </p>
                )}
                {reset === "error" && (
                  <p className="mt-3 text-xs font-medium text-red-600">
                    Couldn't send the link. Please try again.
                  </p>
                )}
              </div>
            </section>

            {/* Policies */}
            <section className="border border-slate-200 bg-white">
              <header className="border-b border-slate-200 px-6 py-4">
                <h2 className="text-sm font-semibold text-slate-900">
                  Policies
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Review the documents that apply to your account.
                </p>
              </header>
              <ul className="divide-y divide-slate-200">
                {POLICY_LINKS.map(({ label, hint, to }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="group flex items-center gap-4 px-6 py-4 transition hover:bg-[#745BE7]/5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-slate-100 text-slate-500 transition group-hover:bg-[#745BE7]/10 group-hover:text-[#745BE7]">
                        <FileText size={17} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-slate-900 group-hover:text-[#745BE7]">
                          {label}
                        </span>
                        <span className="block text-xs text-slate-500">{hint}</span>
                      </span>
                      <ChevronRight
                        size={16}
                        className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#745BE7]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}