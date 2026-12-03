import { memo, useMemo, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  Info,
  Search,
  Building2,
  MapPin,
  ShieldCheck,
  Landmark,
  Store,
  User,
  Calculator,
  BarChart3,
  LifeBuoy,
  KeyRound,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- static data (module scope: created once) ---------- */

const SECTIONS = [
  {
    title: "Account",
    items: [
      { key: "profile", icon: Building2, title: "Profile Details", href: "/profile", text: "Company name, contact person and phone used on labels and paperwork." },
      { key: "kyc", icon: ShieldCheck, title: "Company KYC", href: "/settings/kyc", text: "Aadhaar, PAN and optional GST verification for your business." },
      { key: "security", icon: User, title: "Account & Security", href: "/account-security", text: "Sign-in email, password reset, policies and sign-out." },
      { key: "privacy", icon: KeyRound, title: "Data Privacy & Security", href: "/settings/privacy", text: "Read how account and shipment data is handled." },
    ],
  },
  {
    title: "Business",
    items: [
      { key: "pickup", icon: MapPin, title: "Pickup Addresses", href: "/pickup-addresses", text: "Warehouses, default pickup location and parcel collection addresses." },
      { key: "bank", icon: Landmark, title: "Bank & Payouts", href: "/payments", text: "Bank accounts where cash-on-delivery collections are settled." },
      { key: "stores", icon: Store, title: "Integrations & Stores", href: "/channels", text: "Connect and manage your online stores and order sync." },
    ],
  },
  {
    title: "Tools & help",
    items: [
      { key: "rates", icon: Calculator, title: "Rate Card & Calculator", href: "/rate-calculator", text: "Check shipping prices for any route." },
      { key: "insights", icon: BarChart3, title: "Insights", href: "/insights", text: "Delivery, RTO and spend analytics." },
      { key: "support", icon: LifeBuoy, title: "Support & Product Guide", href: "/support", text: "Raise a ticket or read FAQs." },
    ],
  },
];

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

const SettingCard = memo(function SettingCard({ item, onNavigate }) {
  const { icon: Icon, title, text, href } = item;

  const handleClick = (e) => {
    if (!onNavigate) return; // fall back to a normal link
    e.preventDefault();
    onNavigate(href, item.key);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="group flex h-[132px] items-start gap-4 overflow-hidden border border-slate-200 bg-white p-5 transition-colors hover:border-[#745BE7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
    >
      <span
        style={{ color: BRAND }}
        className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#745BE7]/10 transition-colors group-hover:text-white"
      >
        <Icon size={21} strokeWidth={1.75} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-slate-900">{title}</span>
        <span title={text} className="mt-1 line-clamp-3 text-sm leading-relaxed text-slate-500">{text}</span>
      </span>

      <ChevronRight
        size={18}
        className="mt-0.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#745BE7]"
      />
    </a>
  );
});

/* ---------- page ---------- */

export default function Settings({ onNavigate }) {
  const [query, setQuery] = useState("");

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SECTIONS;

    return SECTIONS.map((s) => ({
      ...s,
      items: s.items.filter((i) => i.title.toLowerCase().includes(q) || i.text.toLowerCase().includes(q)),
    })).filter((s) => s.items.length > 0);
  }, [query]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-settings, .zipit-settings * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
      `}</style>

      <div className="zipit-settings min-h-screen w-full bg-slate-50 text-left">
        <Header title="Settings" />

        <main className="mx-auto max-w-[1200px] space-y-8 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">Manage your account, business and shipping preferences.</p>

            <div className="relative w-full sm:w-72">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search settings"
                aria-label="Search settings"
                className="w-full border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]"
              />
            </div>
          </div>

          {sections.length === 0 ? (
            <div className="border border-slate-200 bg-white px-4 py-16 text-center">
              <p className="text-sm font-medium text-slate-900">No settings found</p>
              <button onClick={() => setQuery("")} style={{ color: BRAND }} className="mt-2 text-sm font-semibold hover:underline">
                Clear search
              </button>
            </div>
          ) : (
            sections.map((section) => (
              <section key={section.title} aria-labelledby={`set-${section.title}`}>
                <h2
                  id={`set-${section.title}`}
                  className="mb-3 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: BRAND }}
                >
                  {section.title}
                </h2>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {section.items.map((item) => (
                    <SettingCard key={item.key} item={item} onNavigate={onNavigate} />
                  ))}
                </div>
              </section>
            ))
          )}
        </main>
      </div>
    </>
  );
}