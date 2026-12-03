import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Calculator,
  LifeBuoy,
  RefreshCw,
  ArrowRight,
  Store,
  PackagePlus,
  Truck,
  PackageCheck,
  PackageOpen,
  MapPin,
  Info,
  CircleDollarSign,
  Clock,
  Download,
  Landmark,
  Share2,
  X,
} from "lucide-react";

const BRAND = "#745BE7";

const formatTime = (d) =>
  d
    .toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .toUpperCase();

/* ---------- small building blocks ---------- */
const Panel = ({ className = "", children }) => (
  <section className={`border border-slate-200 bg-white ${className}`}>
    {children}
  </section>
);

const PrimaryButton = ({ children, className = "", ...props }) => (
  <button
    {...props}
    style={{ backgroundColor: BRAND }}
    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#745BE7] ${className}`}
  >
    {children}
  </button>
);

const OutlineButton = ({ children, className = "", ...props }) => (
  <button
    {...props}
    style={{ color: BRAND, borderColor: BRAND }}
    className={`inline-flex items-center justify-center gap-2 border bg-white px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#745BE7]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] ${className}`}
  >
    {children}
  </button>
);

const LinkAction = ({ to, children }) => (
  <Link
    to={to}
    style={{ color: BRAND }}
    className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
  >
    {children}
  </Link>
);

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-medium text-slate-700">
      {label}
    </span>
    {children}
  </label>
);

const inputBase =
  "border border-slate-300 bg-white py-2 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]";

function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4">
      <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900">
        Dashboard <Info size={15} className="text-slate-400" />
      </h1>
    </header>
  );
}

function QuickActions() {
  const items = [
    {
      icon: CircleDollarSign,
      title: "Add Funds",
      text: "Add shipping funds to create COD shipments and more.",
      to: "/payments",
    },
    {
      icon: Store,
      title: "Connect Store",
      text: "Connect your store to import orders automatically.",
      to: "/channels",
    },
    {
      icon: PackagePlus,
      title: "Create Shipment",
      text: "Manually create a shipment and schedule pickup.",
      to: "/add-order",
    },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map(({ icon: Icon, title, text, to }) => (
        <Link
          key={title}
          to={to}
          className="group block border border-slate-200 bg-white p-4 text-left transition-colors hover:border-[#745BE7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
        >
          <div className="flex items-start gap-3">
            <span
              style={{ color: BRAND }}
              className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#745BE7]/10"
            >
              <Icon size={22} strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  {title}
                </h3>
                <ArrowRight
                  size={14}
                  style={{ color: BRAND }}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {text}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

// function LiveTracker({ onRefresh }) {
//   const [refreshing, setRefreshing] = useState(false);
//   const [updatedAt, setUpdatedAt] = useState(() => formatTime(new Date()));

//   const handleRefresh = async () => {
//     if (refreshing) return;
//     setRefreshing(true);
//     try {
//       // Keep the icon spinning for at least 800ms, so the click always gives
//       // visible feedback even when the refresh finishes instantly.
//       await Promise.all([
//         onRefresh?.(),
//         new Promise((resolve) => setTimeout(resolve, 800)),
//       ]);
//       setUpdatedAt(formatTime(new Date()));
//     } finally {
//       setRefreshing(false);
//     }
//   };

//   const stats = [
//     {
//       n: 63,
//       label: "Ready To Ship",
//       icon: Package,
//       tone: "bg-emerald-50 border-emerald-200 text-emerald-700",
//     },
//     {
//       n: 1,
//       label: "In Transit",
//       icon: Truck,
//       tone: "bg-orange-50 border-orange-200 text-orange-600",
//     },
//     {
//       n: 0,
//       label: "Out For Delivery",
//       icon: PackageOpen,
//       tone: "bg-amber-50 border-amber-200 text-amber-600",
//     },
//     {
//       n: 7,
//       label: "Delivered Today",
//       icon: PackageCheck,
//       tone: "bg-emerald-50 border-emerald-200 text-emerald-700",
//     },
//   ];
//   return (
//     <Panel className="p-5">
//       <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//         <div className="flex items-center gap-3">
//           <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
//             <Package size={18} style={{ color: BRAND }} /> Live Tracker
//           </h2>
//           <span className="flex items-center gap-1.5 text-xs text-slate-500">
//             <span className="h-1.5 w-1.5 bg-emerald-500" /> Last updated:{" "}
//             {updatedAt}
//           </span>
//           <button
//             type="button"
//             aria-label="Refresh tracker"
//             title="Refresh tracker"
//             onClick={handleRefresh}
//             className="inline-flex border border-slate-300 p-1.5 text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] active:scale-90"
//           >
//             <RefreshCw
//               size={14}
//               className={refreshing ? "animate-spin text-[#745BE7]" : ""}
//             />
//           </button>
//         </div>
//         <LinkAction to="/booked-orders">
//           View all shipments <ArrowRight size={12} />
//         </LinkAction>
//       </div>
//       <div className="grid gap-3 sm:grid-cols-2">
//         {stats.map(({ n, label, icon: Icon, tone }) => (
//           <Link
//             key={label}
//             to="/booked-orders"
//             className={`group flex items-center gap-4 border p-4 transition hover:shadow-sm hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] ${tone}`}
//           >
//             <span className="flex h-10 w-10 items-center justify-center bg-white">
//               <Icon size={20} strokeWidth={1.75} />
//             </span>
//             <div>
//               <div className="text-2xl font-bold leading-none text-slate-900">
//                 {n}
//               </div>
//               <div className="mt-1 text-xs text-slate-600">{label}</div>
//             </div>
//             <ArrowRight
//               size={14}
//               className="ml-auto opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
//             />
//           </Link>
//         ))}
//       </div>
//     </Panel>
//   );
// }

function LiveTracker({ onRefresh }) {
  const [refreshing, setRefreshing] = useState(false);
  const [updatedAt, setUpdatedAt] = useState(() => formatTime(new Date()));

  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      // Keep the icon spinning for at least 800ms, so the click always gives
      // visible feedback even when the refresh finishes instantly.
      await Promise.all([
        onRefresh?.(),
        new Promise((resolve) => setTimeout(resolve, 800)),
      ]);
      setUpdatedAt(formatTime(new Date()));
    } finally {
      setRefreshing(false);
    }
  };

  const stats = [
    {
      n: 63,
      label: "Ready To Ship",
      icon: Package,
      tone: "bg-emerald-50 border-emerald-200 text-emerald-700",
    },
    {
      n: 1,
      label: "In Transit",
      icon: Truck,
      tone: "bg-orange-50 border-orange-200 text-orange-600",
    },
    {
      n: 0,
      label: "Out For Delivery",
      icon: PackageOpen,
      tone: "bg-amber-50 border-amber-200 text-amber-600",
    },
    {
      n: 7,
      label: "Delivered Today",
      icon: PackageCheck,
      tone: "bg-emerald-50 border-emerald-200 text-emerald-700",
    },
  ];
  return (
    <Panel className="flex flex-1 flex-col p-3 sm:p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h2 className="order-1 flex items-center gap-2 text-base font-bold text-slate-900 sm:text-lg">
            <Package size={18} style={{ color: BRAND }} /> Live Tracker
          </h2>
          <button
            type="button"
            aria-label="Refresh tracker"
            title="Refresh tracker"
            onClick={handleRefresh}
            className="order-2 inline-flex border border-slate-300 p-2 text-slate-600 transition hover:border-[#745BE7] hover:text-[#745BE7] active:scale-90 sm:order-3 sm:p-1.5"
          >
            <RefreshCw
              size={14}
              className={refreshing ? "animate-spin text-[#745BE7]" : ""}
            />
          </button>
          <span className="order-3 flex basis-full items-center gap-1.5 text-xs text-slate-500 sm:order-2 sm:basis-auto">
            <span className="h-1.5 w-1.5 shrink-0 bg-emerald-500" /> Last
            updated: {updatedAt}
          </span>
        </div>
        <LinkAction to="/booked-orders">
          View all shipments <ArrowRight size={12} />
        </LinkAction>
      </div>
      <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-2 sm:gap-3">
        {stats.map(({ n, label, icon: Icon, tone }) => (
          <Link
            key={label}
            to="/booked-orders"
            className={`group flex min-w-0 flex-col items-start gap-2 border p-3 transition hover:shadow-sm hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] sm:flex-row sm:items-center sm:gap-4 sm:p-4 ${tone}`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-white sm:h-10 sm:w-10">
              <Icon size={20} strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <div className="text-xl font-bold leading-none text-slate-900 sm:text-2xl">
                {n}
              </div>
              <div className="mt-1 text-xs leading-tight text-slate-600">
                {label}
              </div>
            </div>
            <ArrowRight
              size={14}
              className="ml-auto hidden shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 sm:block"
            />
          </Link>
        ))}
      </div>
    </Panel>
  );
}

function NextBestActions() {
  // TODO: change the `to` routes if your paths differ
  const all = [
    {
      id: "ship",
      icon: Truck,
      title: "Ship Orders",
      text: "Start shipping your synced orders with just one click.",
      cta: "Ship order",
      to: "/orders",
    },
    {
      id: "invoice",
      icon: Download,
      title: "Download Invoice",
      text: "Keep your invoices handy and packages ready for pickup.",
      cta: "Download",
      to: "/invoices",
    },
    {
      id: "bank",
      icon: Landmark,
      title: "Setup Bank Details",
      text: "Add your account info to receive COD remittances without delay.",
      cta: "Add details",
      to: "/settings",
    },
    {
      id: "social",
      icon: Share2,
      title: "Connect Social Handles",
      text: "Link your social profiles to complete your brand setup.",
      cta: "Connect",
      to: "/branding",
    },
  ];
  const [hidden, setHidden] = useState([]);
  const items = all.filter((a) => !hidden.includes(a.id));
  if (!items.length) return null;

  return (
    <Panel className="p-3 sm:p-5">
      <div className="mb-4">
        <h2 className="text-base font-bold text-slate-900 sm:text-lg">
          Next best actions for you
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Get your account ready with these simple actions.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ id, icon: Icon, title, text, cta, to }) => (
          <div
            key={id}
            className="group relative flex flex-col border border-slate-200 bg-white p-4 transition-colors hover:border-[#745BE7]"
          >
            <button
              type="button"
              aria-label={`Dismiss ${title}`}
              title="Dismiss"
              onClick={() => setHidden((h) => [...h, id])}
              className="absolute right-2 top-2 p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={14} />
            </button>
            <span
              style={{ color: BRAND }}
              className="flex h-10 w-10 items-center justify-center bg-[#745BE7]/10"
            >
              <Icon size={20} strokeWidth={1.75} />
            </span>
            <h3 className="mt-3 text-sm font-semibold text-slate-900">
              {title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {text}
            </p>
            <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
              <Clock size={12} /> Takes less than a min
            </p>
            <Link
              to={to}
              style={{ color: BRAND }}
              className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold hover:underline"
            >
              {cta} <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function RateCalculator() {
  return (
    <Panel className="p-8">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
        <Calculator size={18} style={{ color: BRAND }} /> Quick Rate Calculator
      </h2>
      <div className="mb-4 border-b border-slate-200">
        <span
          style={{ color: BRAND, borderColor: BRAND }}
          className="inline-block border-b-2 px-4 py-2 text-sm font-semibold"
        >
          Domestic
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Pickup pincode">
          <div className="relative">
            <MapPin
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              defaultValue="440002"
              className={`w-full ${inputBase} pl-9`}
            />
          </div>
        </Field>
        <Field label="Delivery pincode">
          <div className="relative">
            <MapPin
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              placeholder="e.g. 400001"
              className={`w-full ${inputBase} pl-9`}
            />
          </div>
        </Field>
        <p className="col-span-2 -mt-1 flex items-center gap-1.5 text-xs text-slate-500">
          <MapPin size={12} /> Nagpur, Maharashtra
        </p>
        <Field label="Parcel weight (kg)">
          <div className="relative">
            <Package
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input defaultValue="0.5" className={`w-full ${inputBase} pl-9`} />
          </div>
        </Field>
        <Field label="Shipment type">
          <select className={`w-full ${inputBase} pl-3`}>
            <option>Forward shipment</option>
            <option>Reverse shipment</option>
          </select>
        </Field>
      </div>
      <PrimaryButton className="mt-4 w-full">
        Calculate Rate <ArrowRight size={15} />
      </PrimaryButton>
    </Panel>
  );
}

function NeedHelp() {
  return (
    <Panel className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="mb-1 flex items-center gap-2 text-lg font-bold text-slate-900">
          <LifeBuoy size={18} style={{ color: BRAND }} /> Need Help?
        </h2>
        <p className="text-sm leading-relaxed text-slate-500">
          Our support team is here to help with shipments, tracking, NDR and
          more.
        </p>
      </div>
      <OutlineButton className="shrink-0 self-start sm:self-auto">
        Contact Support <ArrowRight size={14} />
      </OutlineButton>
    </Panel>
  );
}

/* ---------- page ---------- */

export default function Dashboard({ onRefreshTracker }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        .zipit-dashboard,
        .zipit-dashboard * {
          font-family: 'Inter', system-ui, sans-serif;
          border-radius: 0 !important;
        }

        .zipit-dashboard .font-mono {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }
      `}</style>

      <div className="zipit-dashboard min-h-screen w-full bg-slate-50 text-left">
        {/* Main content - No Sidebar */}
        <div className="min-w-0 w-full">
          <Header />

          <main className="space-y-3 sm:space-y-5 sm:p-6 p-3">
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
              {/* Left Column */}
              <div className="flex min-w-0 flex-col gap-5">
                <QuickActions />
                <LiveTracker onRefresh={onRefreshTracker} />
              </div>

              {/* Right Column */}
              <div className="min-w-0 space-y-5">
                <RateCalculator />
              </div>
            </div>

            {/* Full width cards, then Need help */}
            <NextBestActions />
            <NeedHelp />
          </main>
        </div>
      </div>
    </>
  );
}