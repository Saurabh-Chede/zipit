import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, ShieldCheck } from "lucide-react";

/**
 * Terms & Conditions page
 * Tailwind CSS + lucide-react + react-router. Inter font, square corners,
 * theme #745BE7. Same padding as the other pages (header px-6 py-4, main p-6).
 * Route suggestion: <Route path="/terms" element={<TermsAndConditions />} />
 */

const BRAND = "#745BE7";

const LOGO_URL =
  "https://zipit.co.in/__l5e/assets-v1/fcd52a27-9bc8-4c27-84b3-8484ebfce3f6/zipit-horizontal.png";

const SECTIONS = [
  {
    id: "scope",
    title: "Scope and parties",
    text: "These terms govern use of the ZIPIT platform by customers and merchants. They form an agreement with ZIPIT LOGISTICS LLP, registered at 176, NR City Post Office, Itwari, Nagpur, Maharashtra 440002, GSTIN 27AAZFD2612C1ZI.",
  },
  {
    id: "services",
    title: "Services",
    text: "ZIPIT provides shipment booking, pickup or drop-off scheduling, tracking, COD collection and optional insurance through postal and courier networks. Applicable delivery-partner conditions also apply to each shipment.",
  },
  {
    id: "preparation",
    title: "Shipment preparation and delivery",
    text: "Merchants must provide accurate details and prepare, pack and label parcels properly. Delivery attempts and return handling follow the selected carrier’s rules. ZIPIT is not responsible for delivery failure caused by incomplete addresses or an unavailable recipient.",
  },
  {
    id: "prohibited",
    title: "Prohibited goods",
    text: "Shipments must not contain currency, flammable or explosive materials, narcotics, unpermitted perishables, uninsured valuable jewellery, live animals, obscene material, protected-species products or any item prohibited by Indian law or carrier rules.",
  },
  {
    id: "pricing",
    title: "Pricing and payment",
    text: "Shipping charges are based on actual or volumetric weight, distance, selected service and applicable taxes. Undercharges found after reweighing remain payable; verified overcharges are refunded or credited. Applicable statutory taxes and collections may apply.",
  },
  {
    id: "cod",
    title: "COD handling",
    text: "ZIPIT collects COD after successful delivery and remits the full collected COD amount to the merchant according to the displayed settlement cycle. Shipping charges are paid separately from the shipping wallet and are not deducted again from COD remittance. If COD is not collected, no remittance is due.",
  },
  {
    id: "insurance",
    title: "Insurance and claims",
    text: "Optional shipment insurance is subject to declared value and carrier terms. Claims should be raised within seven days of delivery or return with proof of value and supporting evidence.",
  },
  {
    id: "obligations",
    title: "User obligations",
    text: "Merchants must provide accurate product, value, sender and recipient details; comply with law; pay applicable charges; and protect ZIPIT from claims caused by prohibited goods or inaccurate information. Customers must provide accurate details, receive shipments promptly and pay COD where applicable.",
  },
  {
    id: "ndr-rto",
    title: "NDR and RTO",
    text: "If a shipment cannot be delivered due to address issues, refusal, or another delivery exception, it may be returned to the Merchant. No RTO charge applies when the shipment is returned to the original pickup address. If a different return address is specified, a 50% RTO charge may apply. COD that was not successfully collected is not due for remittance to the merchant.",
  },
  {
    id: "liability",
    title: "Liability",
    text: "Carrier rules, declared value and applicable law govern compensation for loss or damage. ZIPIT is not liable for indirect or consequential losses. Any shipment-specific liability cap will be communicated in the applicable service or commercial terms before it is relied upon.",
  },
  {
    id: "disputes",
    title: "Disputes, suspension and force majeure",
    text: "Indian law governs these terms. Disputes are subject to arbitration in Nagpur under the Arbitration and Conciliation Act, 1996, and courts in Nagpur have exclusive jurisdiction. ZIPIT may suspend service for fraud, prohibited shipments, non-payment or safety concerns. ZIPIT and its delivery partners are not responsible for failures caused by events beyond reasonable control.",
  },
  {
    id: "changes",
    title: "Changes",
    text: "We may update these terms for service or regulatory changes. Material updates will be posted on the website or communicated to registered users.",
  },
];

export default function TermsAndConditions({ onBack }) {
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
                    <FileText size={14} /> Legal
                  </span>
                  <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                    Terms &amp; Conditions
                  </h1>
                  <p className="mt-2 text-sm text-slate-500">
                    Last updated: 28 September 2026
                  </p>
                </div>
                <Link
                  to="/privacy-policy"
                  className="inline-flex items-center gap-2 border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-[#745BE7] hover:text-[#745BE7]"
                >
                  <ShieldCheck size={15} /> Privacy policy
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