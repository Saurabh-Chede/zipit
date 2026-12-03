import React, { useState } from "react";

/* Tailwind CSS version — brand colour #745BE7 (hover #5F46CC, soft #F1EEFC).
   No rounded utilities are used; the root also forces square corners. */

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');";

/* ---------- icons ---------- */
const Icon = ({ children, size = 16, className = "text-[#745BE7]" }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
    className={`shrink-0 ${className}`}
  >
    {children}
  </svg>
);
const BackIcon = () => (<Icon className="text-gray-900"><path d="M19 12H5M11 6l-6 6 6 6" /></Icon>);
const DownloadIcon = () => (<Icon><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></Icon>);
const CancelIcon = () => (<Icon className="text-[#D92D20]"><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" /></Icon>);
const RupeeIcon = () => (<Icon><path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6" /></Icon>);
const PlusIcon = () => (<Icon><path d="M12 5v14M5 12h14" /></Icon>);
const RefreshIcon = () => (<Icon><path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5" /></Icon>);
const CopyIcon = () => (<Icon size={15}><rect x="9" y="9" width="11" height="11" /><path d="M5 15V5h10" /></Icon>);

/* ---------- helpers ---------- */
const money = (n) => `₹${Number(n).toFixed(2)}`;

const BTN =
  "inline-flex items-center gap-2 border px-4 py-[9px] text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";

const Row = ({ label, value, mono, strong, fallback = "—" }) => (
  <div className="grid grid-cols-[150px_1fr] gap-4 py-3 text-sm">
    <dt className="text-gray-500">{label}</dt>
    <dd
      className={`break-words text-right ${value ? "text-gray-900" : "text-gray-500"} ${
        mono ? "font-['JetBrains_Mono',monospace] text-[13px]" : ""
      } ${strong ? "font-semibold" : ""}`}
    >
      {value || fallback}
    </dd>
  </div>
);

const TruckIcon = () => (
  <Icon size={20} className="text-gray-900">
    <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" />
  </Icon>
);

const Card = ({ title, icon, badges, children }) => (
  <section className="border border-gray-200 bg-white">
    <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-6 py-4">
      <h2 className="m-0 flex items-center gap-2.5 text-base font-semibold text-gray-900">{icon}{title}</h2>
      {badges}
    </div>
    <dl className="m-0 divide-y divide-gray-200 px-6 py-1">{children}</dl>
  </section>
);

const Party = ({ role, p }) => (
  <Card title={role}>
    <Row label="Name" value={p.name} />
    <Row label="Mobile" value={p.mobile} />
    <Row label="Address" value={p.address} />
    <Row label="Address 2" value={p.address2} />
    <Row label="City" value={p.city} />
    <Row label="State" value={p.state} />
    <Row label="Pincode" value={p.pincode} />
  </Card>
);

const Badge = ({ children, tone = "green" }) => (
  <span
    className={`px-2.5 py-1 text-xs font-semibold ${
      tone === "brand" ? "bg-[#F1EEFC] text-[#745BE7]" : "bg-green-50 text-green-700"
    }`}
  >
    {children}
  </span>
);

/* ---------- default data ---------- */
const DEFAULT_ORDER = {
  barcode: "JI604538321IN",
  status: "Booked",
  payment: "Prepaid",
  orderReference: "",
  service: "Speed Post Air",
  handover: "Doorstep pickup",
  shippingCharge: 61.01,
  alternateNumber: "",
  created: "7/11/2026, 12:37:57 pm",
  bookedAt: "7/11/2026, 12:37:59 pm",
  sender: {
    name: "Yash Jaiswal", mobile: "8604009194", address: "Maa Kalika Sweets",
    address2: "Bahariyabad Bus Stand, Station Road, Saidpur",
    city: "GHAZIPUR", state: "Uttar Pradesh", pincode: "233304",
  },
  receiver: {
    name: "Gaurav Jaiswal", mobile: "9867803143",
    address: "Tower3, 1201, Lodha Casa Maxima, Hatkesh Road, Mira Road East",
    address2: "GCC Club", city: "THANE", state: "Maharashtra", pincode: "401107",
  },
  pkg: {
    weight: "500 g", dimensions: "15 × 12 × 10 cm", pickupDate: "8/11/2026",
    pickupSlot: "10:00-13:00", latestScan: "Pickup Request Raised",
  },
  rates: { totalCharge: 52.0, calculatedCharge: 52.0 },
};

/* ---------- component ---------- */
export default function OrderDetails({
  order = DEFAULT_ORDER,
  walletBalance = 16.55,
  remittance = 0,
  userName = "twm",
  userInitials = "TW",
  onBack, onInvoice, onDownloadLabel, onCancel,
}) {
  const [copied, setCopied] = useState(false);
  const { sender, receiver, pkg, rates } = order;

  const copyBarcode = async () => {
    try {
      await navigator.clipboard.writeText(order.barcode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) { /* clipboard unavailable */ }
  };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-gray-900 [&_*]:!rounded-none">
      <style>{FONT_IMPORT}</style>

      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
        <div className="flex flex-wrap items-center gap-3.5">
          <h1 className="m-0 text-[22px] font-bold tracking-wide text-gray-900">{order.barcode}</h1>
          <button type="button" onClick={copyBarcode}
            className="flex items-center gap-1.5 p-1 text-xs font-medium text-[#745BE7]">
            <CopyIcon /> {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5 border border-gray-200 px-3.5 py-2 text-xs text-gray-500">
            <RupeeIcon />
            <span>Shipping wallet</span>
            <strong className="text-sm font-semibold text-gray-900">{money(walletBalance)}</strong>
            <button type="button" aria-label="Add funds" className="flex"><PlusIcon /></button>
            <button type="button" aria-label="Refresh balance" className="flex"><RefreshIcon /></button>
          </div>
          <div className="flex items-center gap-2.5 border border-gray-200 px-3.5 py-2 text-xs text-gray-500">
            <span>Available remittance</span>
            <strong className="text-sm font-semibold text-gray-900">{money(remittance)}</strong>
          </div>
          <div className="flex items-center gap-2.5 border border-gray-200 px-3.5 py-2">
            <div className="flex h-[26px] w-[26px] items-center justify-center bg-[#F1EEFC] text-[10px] font-bold text-[#745BE7]">
              {userInitials}
            </div>
            <span className="text-sm font-medium text-gray-900">{userName}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 pb-14 pt-7 sm:px-10">
        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 transition-colors hover:text-[#745BE7]">
            <BackIcon /> All orders
          </button>

          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={onInvoice}
              className={`${BTN} border-[#745BE7] bg-white text-gray-900 hover:bg-[#F1EEFC]`}>
              <DownloadIcon /> Invoice
            </button>
            <button type="button" onClick={onDownloadLabel}
              className={`${BTN} border-[#745BE7] bg-[#745BE7] text-white hover:bg-[#5F46CC]`}>
              <Icon className="text-white"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></Icon> Download label
            </button>
            <button type="button" onClick={onCancel}
              className={`${BTN} border-[#D92D20] bg-white text-[#D92D20] hover:bg-red-50`}>
              <CancelIcon /> Cancel
            </button>
          </div>
        </div>

        {/* Booking — full width */}
        <Card
          title="Booking"
          badges={
            <div className="flex gap-2">
              <Badge>{order.status}</Badge>
              <Badge tone="brand">{order.payment}</Badge>
            </div>
          }
        >
          <Row label="Barcode" value={order.barcode} mono />
          <Row label="Order reference" value={order.orderReference} />
          <Row label="Service" value={order.service} />
          <Row label="Handover" value={order.handover} />
          <Row label="Shipping charge" value={money(order.shippingCharge)} strong />
          <Row label="Payment" value={order.payment} />
          <Row label="Alternate number" value={order.alternateNumber} />
          <Row label="Created" value={order.created} />
          <Row label="Booked at" value={order.bookedAt} />
        </Card>

        {/* Sender / Receiver — each full width */}
        <Party role="Sender" p={sender} />
        <Party role="Receiver" p={receiver} />

        {/* Package & pickup */}
        <Card title="Package & pickup">
          <Row label="Weight" value={pkg.weight} />
          <Row label="Dimensions (L×W×H)" value={pkg.dimensions} />
          <Row label="Pickup date" value={pkg.pickupDate} />
          <Row label="Pickup slot" value={pkg.pickupSlot} />
          <Row label="Latest scan" value={pkg.latestScan} />
        </Card>

        {/* Carrier response — rates only */}
        <Card title="Carrier response" icon={<TruckIcon />} badges={<Badge>{order.carrierStatus || "Accepted"}</Badge>}>
          <Row label="Total charge" value={money(rates.totalCharge)} strong />
          <Row label="Calculated charge" value={money(rates.calculatedCharge)} strong />
        </Card>
      </main>
    </div>
  );
}