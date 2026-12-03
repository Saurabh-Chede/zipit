import React, { useEffect, useState } from "react";
import { ArrowLeft, Cookie, Mail, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * Privacy Policy page
 * Tailwind CSS + lucide-react. Inter font, square corners, theme #745BE7.
 * Same padding as the other pages (header px-6 py-4, main p-6).
 */

const BRAND = "#745BE7";

const linkCls =
  "font-medium text-[#745BE7] underline decoration-[#745BE7]/40 underline-offset-2 hover:decoration-[#745BE7]";

const P = ({ children }) => (
  <p className="text-[15px] leading-7 text-slate-600">{children}</p>
);

export default function PrivacyPolicy({ onBack, onOpenCookieSettings }) {
  const navigate = useNavigate();
  const goBack = onBack ?? (() => navigate("/dashboard"));
  const SECTIONS = [
    {
      id: "scope",
      title: "Scope and purpose",
      body: (
        <P>
          This policy explains how ZIPIT LOGISTICS LLP (“ZIPIT”, “we”, “us”)
          collects, uses, discloses and protects personal data of shoppers,
          merchants, visitors and users of our website, applications and related
          services. It covers shipment booking, tracking, cash-on-delivery
          handling and related services. We process personal data in accordance
          with applicable Indian law, including the Information Technology Act,
          2000 and the Digital Personal Data Protection Act, 2023 and applicable
          rules.
        </P>
      ),
    },
    {
      id: "definitions",
      title: "Parties and definitions",
      body: (
        <P>
          “User” means a customer or merchant using the platform. “Personal
          Data” means data about an identifiable individual. ZIPIT acts as the
          data fiduciary and users act as data principals where those terms
          apply. Our processors may include delivery partners, payment services,
          messaging providers, analytics providers and cloud services.
        </P>
      ),
    },
    {
      id: "collect",
      title: "Data we collect",
      body: (
        <ul className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
          {[
            "Identity and contact details, including name, email, phone, address and company name.",
            "Order, shipment, tracking and package information.",
            "Payment method, bank account, COD and settlement records.",
            "Device, browser, IP address and delivery-location data.",
            "Platform activity, support requests and communication preferences.",
            "Merchant business details, including GSTIN, verification documents and pickup locations.",
          ].map((t) => (
            <li
              key={t}
              className="flex gap-3 bg-white p-4 text-sm leading-6 text-slate-600"
            >
              <span
                style={{ backgroundColor: BRAND }}
                className="mt-2 h-1.5 w-1.5 shrink-0"
              />
              {t}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "why",
      title: "Why we process data",
      body: (
        <P>
          We process data to fulfil delivery contracts, complete shipments and
          payments, comply with legal and tax obligations, prevent fraud,
          improve our services and send communications for which consent is
          required. You may withdraw consent for optional processing at any
          time.
        </P>
      ),
    },
    {
      id: "advertising",
      title: "Advertising measurement and choices",
      body: (
        <div className="space-y-4">
          <P>
            Meta Pixel and Meta Conversions API report successful new Zipit
            account creation (CompleteRegistration) to Meta Platforms for
            advertising measurement and ad optimization. Shared data includes
            the event time, a random event identifier, browser information and
            IP address; Meta Pixel may set advertising cookies. We do not send
            email, phone, merchant identifiers, shipment details, payment
            information or verification documents for advertising matching. Meta
            may process this information internationally under its privacy
            policy and Business Tools Terms.
          </P>
          <P>
            We do not show an automatic consent banner. Advertising is blocked
            in regions requiring consent, and where the region cannot be
            determined, unless you explicitly accept advertising in Cookie
            settings. In other regions, ordinary advertising measurement is
            enabled while respecting saved refusals and applicable browser
            opt-outs, including Global Privacy Control. Agreement to our Terms
            or Privacy Policy is not advertising consent. We record a random
            visitor reference, region, choice, choice time and notice version
            (zipit-meta-2026-10-19), retaining acceptance evidence if you later
            withdraw. Blocked past events are never replayed following
            acceptance.
          </P>
          <P>
            You can reject or withdraw advertising permission through Cookie
            settings below; opening the settings does not change your choice.
            Changes apply to new browser and server reports and other open tabs.
            Withdrawal does not recall information already received by Meta. You
            may also contact{" "}
            <a href="mailto:support@zipit.co.in" className={linkCls}>
              support@zipit.co.in
            </a>{" "}
            for privacy requests. See{" "}
            <a
              href="https://www.facebook.com/privacy/policy/"
              target="_blank"
              rel="noreferrer"
              className={linkCls}
            >
              Meta’s Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="https://www.facebook.com/legal/technology_terms"
              target="_blank"
              rel="noreferrer"
              className={linkCls}
            >
              Business Tools Terms
            </a>
            .
          </P>

          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="inline-flex items-center gap-2 border border-[#745BE7] bg-white px-4 py-2.5 text-sm font-semibold text-[#745BE7] transition hover:bg-[#745BE7] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
          >
            <Cookie size={16} /> Cookie settings
          </button>
        </div>
      ),
    },
    {
      id: "retention",
      title: "Retention and security",
      body: (
        <P>
          We keep personal data only as long as necessary for the purpose
          collected and for legal, tax, settlement and service obligations. We
          use reasonable safeguards including encryption, access controls,
          monitoring, backups and contractual protections with processors. No
          system can guarantee absolute security.
        </P>
      ),
    },
    {
      id: "sharing",
      title: "Sharing",
      body: (
        <P>
          We share only the data needed with delivery partners, payment
          processors, banks, insurers, government authorities where legally
          required, and service providers supporting the platform. We require
          processors to protect confidentiality and security. Data is currently
          intended to be processed in India; any international transfer will
          follow applicable legal conditions.
        </P>
      ),
    },
    {
      id: "ndr-rto",
      title: "NDR and RTO",
      body: (
        <P>
          If a shipment cannot be delivered due to address issues, refusal, or
          another delivery exception, it may be returned to the Merchant. No RTO
          charge applies when the shipment is returned to the original pickup
          address. If a different return address is specified, a 50% RTO charge
          may apply. COD that was not successfully collected is not due for
          remittance to the merchant.
        </P>
      ),
    },
    {
      id: "rights",
      title: "Your rights",
      body: (
        <P>
          Subject to applicable law, you may request access, correction or
          erasure, withdraw consent, restrict optional processing and raise a
          grievance. Contact{" "}
          <a href="mailto:info@zipit.co.in" className={linkCls}>
            info@zipit.co.in
          </a>{" "}
          or{" "}
          <a href="mailto:support@zipit.co.in" className={linkCls}>
            support@zipit.co.in
          </a>
          . Grievance officer details will be added when appointed; privacy
          requests will be addressed within applicable timelines.
        </P>
      ),
    },
    {
      id: "children",
      title: "Children and sensitive data",
      body: (
        <P>
          We do not knowingly permit account creation by people under 18.
          Sensitive data, including verification and financial information, is
          processed only where required and with appropriate safeguards.
        </P>
      ),
    },
    {
      id: "changes",
      title: "Changes",
      body: (
        <P>
          We may update this policy for service or regulatory changes. Material
          changes will be posted on the website or communicated to registered
          users.
        </P>
      ),
    },
  ];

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
      { rootMargin: "-20% 0px -70% 0px" },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
                src="https://zipit.co.in/__l5e/assets-v1/fcd52a27-9bc8-4c27-84b3-8484ebfce3f6/zipit-horizontal.png"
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
                    <ShieldCheck size={14} /> Legal
                  </span>
                  <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                    Privacy Policy
                  </h1>
                  <p className="mt-2 text-sm text-slate-500">
                    Last updated: 28 September 2026
                  </p>
                </div>
                <a
                  href="mailto:support@zipit.co.in"
                  className="inline-flex items-center gap-2 border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-[#745BE7] hover:text-[#745BE7]"
                >
                  <Mail size={15} /> Privacy requests
                </a>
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
                    {s.body}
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
