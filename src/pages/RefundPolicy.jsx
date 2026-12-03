import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, RotateCcw } from "lucide-react";

/**
 * Refund & Cancellation Policy page
 * Tailwind CSS + lucide-react + react-router. Inter font, square corners,
 * theme #745BE7. Same padding as the other pages (header px-6 py-4, main p-6).
 * Route suggestion: <Route path="/refund-policy" element={<RefundPolicy />} />
 */

const BRAND = "#745BE7";

const LOGO_URL =
  "https://zipit.co.in/__l5e/assets-v1/fcd52a27-9bc8-4c27-84b3-8484ebfce3f6/zipit-horizontal.png";

const SECTIONS = [
  {
    id: "before-pickup",
    title: "Cancellation before pickup",
    text: "Customers may cancel an order before shipment pickup without penalty. Any payment made through the shipping wallet will be refunded or reversed within three business days.",
  },
  {
    id: "after-pickup",
    title: "Cancellation after pickup",
    text: "Once a shipment has been picked up, normal delivery charges apply.",
  },
  {
    id: "rebooking",
    title: "Order changes and re-booking",
    text: "Shipment details cannot be changed after booking. If a correction is needed before handover, the shipment must be cancelled where available and booked again.",
  },
  {
    id: "rto",
    title: "Non-delivery and return to origin",
    text: "If a shipment cannot be delivered due to address issues, refusal, or another delivery exception, it may be returned to the Merchant. No RTO charge applies when the shipment is returned to the original pickup address. If a different return address is specified, a 50% RTO charge may apply. COD that was not successfully collected is not due for remittance to the merchant.",
  },
];

export default function RefundPolicy({ onBack }) {
  const navigate = useNavigate();
  const goBack = onBack ?? (() => navigate("/dashboard"));
  const [active, setActive] = useState(SECTIONS[0].id);

  // Highlight the current section in the contents list while scrolling
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        html { scroll-behavior: smooth; }
        .zipit-legal, .zipit-legal * {
          font-family: 'Inter', system-ui, sans-serif;
          border-radius: 0 !important;
        }
        .zipit-legal section[id] { scroll-margin-top: 96px; }
      `}</style>

      <div className="zipit-legal min-h-screen w-full bg-slate-50 text-slate-900">
        {/* Top bar */}
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-3 px-6 py-4">
            <a href="/" aria-label="Zipit Logistics home">
              <img
                src={LOGO_URL}
                alt="Zipit Logistics"
                className="h-9 w-auto sm:h-10"
              />
            </a>

            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 transition hover:border-[#745BE7] hover:text-[#745BE7]"
            >
              <ArrowLeft size={15} /> Dashboard
            </button>
          </div>
        </header>

        <main className="p-6">
          <div className="mx-auto max-w-6xl">
            {/* Title block */}
            <div className="mb-6 border border-slate-200 bg-white">
              <div style={{ backgroundColor: BRAND }} className="h-1 w-full" />
              <div className="flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
                <div>
                  <span
                    style={{ color: BRAND }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest"
                  >
                    <RotateCcw size={14} /> Legal
                  </span>
                  <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                    Refund &amp; Cancellation Policy
                  </h1>
                  <p className="mt-2 text-sm text-slate-500">
                    Last updated: 28 September 2026
                  </p>
                </div>
                <Link
                  to="/terms"
                  className="inline-flex items-center gap-2 border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-[#745BE7] hover:text-[#745BE7]"
                >
                  <FileText size={15} /> Terms &amp; conditions
                </Link>
              </div>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
              {/* Contents */}
              <nav
                aria-label="Contents"
                className="hidden border border-slate-200 bg-white lg:sticky lg:top-24 lg:block"
              >
                <div className="border-b border-slate-200 px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                  Contents
                </div>
                <ol className="py-1">
                  {SECTIONS.map((s, i) => {
                    const on = active === s.id;
                    return (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className={`flex items-start gap-3 border-l-2 px-4 py-2 text-[13px] leading-5 transition ${
                            on
                              ? "border-[#745BE7] bg-[#745BE7]/5 font-semibold text-[#745BE7]"
                              : "border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                          }`}
                        >
                          <span className="w-5 shrink-0 tabular-nums text-slate-400">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {s.title}
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              {/* Content */}
              <div className="min-w-0 space-y-4">
                {SECTIONS.map((s, i) => (
                  <section
                    key={s.id}
                    id={s.id}
                    className="border border-slate-200 bg-white p-6 sm:p-8"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span
                        style={{ color: BRAND }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#745BE7]/10 text-xs font-bold tabular-nums"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-lg font-bold text-slate-900">
                        {s.title}
                      </h2>
                    </div>
                    <p className="text-[15px] leading-7 text-slate-600">
                      {s.text}
                    </p>
                  </section>
                ))}

                <p className="px-1 pb-2 pt-2 text-xs text-slate-400">
                  © {new Date().getFullYear()} ZIPIT LOGISTICS LLP. All rights
                  reserved.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}