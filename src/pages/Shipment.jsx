// import React from "react";

// /* Tailwind CSS version — no custom CSS except the Inter font import.
//    Brand colour: #745BE7 (hover #5F46CC, soft #F1EEFC). No rounded utilities are used anywhere. */

// const FONT_IMPORT =
//   "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');";

// /* ---------- icons ---------- */
// const Icon = ({ children, size = 16, className = "text-[#745BE7]" }) => (
//   <svg
//     width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
//     strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
//     className={`shrink-0 ${className}`}
//   >
//     {children}
//   </svg>
// );
// const BackIcon = () => (<Icon className="text-gray-900"><path d="M19 12H5M11 6l-6 6 6 6" /></Icon>);
// const DownloadIcon = () => (<Icon><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></Icon>);
// const CancelIcon = () => (<Icon className="text-[#D92D20]"><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" /></Icon>);
// const RupeeIcon = () => (<Icon><path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6" /></Icon>);
// const PlusIcon = () => (<Icon><path d="M12 5v14M5 12h14" /></Icon>);
// const RefreshIcon = () => (<Icon><path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5" /></Icon>);
// const ArrowIcon = () => (<Icon size={20}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>);

// /* ---------- helpers ---------- */
// const money = (n) => `₹${Number(n).toFixed(2)}`;

// const BTN =
//   "inline-flex items-center gap-2 border px-4 py-[9px] text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";

// const Row = ({ label, value, fallback = "—" }) => (
//   <div className="grid grid-cols-[150px_1fr] gap-4 py-3 text-sm">
//     <dt className="text-gray-500">{label}</dt>
//     <dd className={`break-words text-right ${value ? "text-gray-900" : "text-gray-500"}`}>
//       {value || fallback}
//     </dd>
//   </div>
// );

// const Card = ({ title, children }) => (
//   <section className="border border-gray-200 bg-white">
//     <div className="border-b border-gray-200 px-6 py-4">
//       <h2 className="m-0 text-base font-semibold text-gray-900">{title}</h2>
//     </div>
//     <dl className="m-0 divide-y divide-gray-200 px-6 py-1">{children}</dl>
//   </section>
// );

// const Party = ({ role, p }) => (
//   <div className="px-7 py-6">
//     <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">{role}</div>
//     <div className="mb-0.5 text-[17px] font-semibold text-gray-900">{p.name}</div>
//     <p className="m-0 text-sm leading-relaxed text-gray-900">{p.mobile}</p>
//     <p className="m-0 mt-2 text-sm leading-relaxed text-gray-500">
//       {[p.address, p.address2].filter(Boolean).join(", ")}
//     </p>
//     <p className="m-0 text-sm leading-relaxed text-gray-500">
//       {p.city}, {p.state} – {p.pincode}
//     </p>
//   </div>
// );

// const SummaryCell = ({ label, value, sub, children }) => (
//   <div className="min-w-0 bg-white px-6 py-[18px]">
//     <div className="mb-1.5 text-xs text-gray-500">{label}</div>
//     {children ?? <div className="text-base font-semibold text-gray-900">{value}</div>}
//     {sub && <div className="mt-0.5 text-xs text-gray-500">{sub}</div>}
//   </div>
// );

// /* ---------- default data ---------- */
// const DEFAULT_ORDER = {
//   status: "Draft",
//   orderReference: "#1312",
//   barcode: "",
//   service: "Speed Post Air",
//   handover: "Doorstep pickup",
//   paymentMode: "COD",
//   codAmount: 1249,
//   created: "28/10/2026, 10:21:23 pm",
//   sender: {
//     name: "The Watch Mania", mobile: "7499978922",
//     address: "Opposite city post office, Itwari", address2: "",
//     city: "Nagpur", state: "Maharashtra", pincode: "440002",
//   },
//   receiver: {
//     name: "Katoshe Jakha", mobile: "7005798963",
//     address: "Shop No.29 MV Chungajan Naukhuti road KARBI ANGLONG", address2: "",
//     city: "Karbi Anglong", state: "Assam", pincode: "782490",
//   },
//   pkg: { weight: "500 g", dimensions: "15 × 12 × 10 cm", pickupDate: "", pickupSlot: "" },
// };

// /* ---------- component ---------- */
// export default function Shipment({
//   order = DEFAULT_ORDER,
//   walletBalance = 16.55,
//   remittance = 0,
//   userName = "twm",
//   userInitials = "TW",
//   onBack, onBook, onInvoice, onDownloadLabel, onCancel,
// }) {
//   const { sender, receiver, pkg } = order;
//   const isDraft = order.status?.toLowerCase() === "draft";
//   const isCod = order.paymentMode === "COD";

//   return (
//     <div className="min-h-screen bg-white font-['Inter',sans-serif] text-gray-900 [&_*]:!rounded-none">
//       <style>{FONT_IMPORT}</style>

//       {/* Top bar */}
//       <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
//         <div className="flex flex-wrap items-center gap-3.5">
//           <h1 className="m-0 text-[22px] font-bold text-gray-900">Shipment</h1>
//           <div className="flex gap-2">
//             <span className={`px-2.5 py-1 text-xs font-semibold ${isDraft ? "bg-gray-100 text-gray-500" : "bg-green-50 text-green-700"}`}>
//               {order.status}
//             </span>
//             {isCod && (
//               <span className="bg-[#F1EEFC] px-2.5 py-1 text-xs font-semibold text-[#745BE7]">
//                 COD ₹{order.codAmount}
//               </span>
//             )}
//           </div>
//         </div>

//         <div className="flex flex-wrap items-center gap-3">
//           <div className="flex items-center gap-2.5 border border-gray-200 px-3.5 py-2 text-xs text-gray-500">
//             <RupeeIcon />
//             <span>Shipping wallet</span>
//             <strong className="text-sm font-semibold text-gray-900">{money(walletBalance)}</strong>
//             <button type="button" aria-label="Add funds" className="flex"><PlusIcon /></button>
//             <button type="button" aria-label="Refresh balance" className="flex"><RefreshIcon /></button>
//           </div>
//           <div className="flex items-center gap-2.5 border border-gray-200 px-3.5 py-2 text-xs text-gray-500">
//             <span>Available remittance</span>
//             <strong className="text-sm font-semibold text-gray-900">{money(remittance)}</strong>
//           </div>
//           <div className="flex items-center gap-2.5 border border-gray-200 px-3.5 py-2">
//             <div className="flex h-[26px] w-[26px] items-center justify-center bg-[#F1EEFC] text-[10px] font-bold text-[#745BE7]">
//               {userInitials}
//             </div>
//             <span className="text-sm font-medium text-gray-900">{userName}</span>
//           </div>
//         </div>
//       </header>

//       <main className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 pb-14 pt-7 sm:px-10">
//         {/* Actions */}
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <button type="button" onClick={onBack}
//             className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 transition-colors hover:text-[#745BE7]">
//             <BackIcon /> All orders
//           </button>

//           <div className="flex flex-wrap gap-2.5">
//             {isDraft && (
//               <button type="button" onClick={onBook}
//                 className={`${BTN} border-[#745BE7] bg-[#745BE7] text-white hover:bg-[#5F46CC]`}>
//                 Book shipment
//               </button>
//             )}
//             <button type="button" onClick={onInvoice}
//               className={`${BTN} border-[#745BE7] bg-white text-gray-900 hover:bg-[#F1EEFC]`}>
//               <DownloadIcon /> Invoice
//             </button>
//             <button type="button" onClick={onDownloadLabel} disabled={!order.barcode}
//               className={`${BTN} border-[#745BE7] bg-white text-gray-900 hover:bg-[#F1EEFC] disabled:hover:bg-white`}>
//               <DownloadIcon /> Download label
//             </button>
//             <button type="button" onClick={onCancel}
//               className={`${BTN} border-[#D92D20] bg-white text-[#D92D20] hover:bg-red-50`}>
//               <CancelIcon /> Cancel
//             </button>
//           </div>
//         </div>

//         {/* Summary strip */}
//         <div className="grid grid-cols-2 gap-px border border-gray-200 bg-gray-200 lg:grid-cols-[2fr_1fr_1fr_1fr]">
//           <SummaryCell label="Route">
//             <div className="flex items-center gap-4">
//               <div>
//                 <div className="text-base font-semibold text-gray-900">{sender.city}</div>
//                 <div className="mt-0.5 text-xs text-gray-500">{sender.pincode}</div>
//               </div>
//               <ArrowIcon />
//               <div>
//                 <div className="text-base font-semibold text-gray-900">{receiver.city}</div>
//                 <div className="mt-0.5 text-xs text-gray-500">{receiver.pincode}</div>
//               </div>
//             </div>
//           </SummaryCell>
//           <SummaryCell label="Order reference" value={order.orderReference}
//             sub={`Created ${order.created.split(",")[0]}`} />
//           <SummaryCell label="Service" value={order.service} sub={order.handover} />
//           <SummaryCell label="Payment"
//             value={isCod ? `COD · ₹${order.codAmount}` : "Prepaid"}
//             sub={isCod ? "Cash on delivery" : "Paid in advance"} />
//         </div>

//         {/* Sender / Receiver — full width */}
//         <section className="border border-gray-200 bg-white">
//           <div className="grid divide-y divide-gray-200 md:grid-cols-2 md:divide-x md:divide-y-0">
//             <Party role="Sender" p={sender} />
//             <Party role="Receiver" p={receiver} />
//           </div>
//         </section>

//         {/* Package / Pickup */}
//         <div className="grid gap-6 md:grid-cols-2">
//           <Card title="Package">
//             <Row label="Weight" value={pkg.weight} />
//             <Row label="Dimensions (L×W×H)" value={pkg.dimensions} />
//           </Card>
//           <Card title="Pickup">
//             <Row label="Pickup date" value={pkg.pickupDate} fallback="Not scheduled" />
//             <Row label="Pickup slot" value={pkg.pickupSlot} fallback="Not scheduled" />
//           </Card>
//         </div>
//       </main>
//     </div>
//   );
// }



import React from "react";

/* Tailwind CSS version — no custom CSS except the Inter font import.
   Brand colour: #745BE7 (hover #5F46CC, soft #F1EEFC). No rounded utilities are used anywhere. */

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');";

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
const ArrowIcon = () => (<Icon size={20}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>);

/* ---------- helpers ---------- */
const money = (n) => `₹${Number(n).toFixed(2)}`;

const BTN =
  "inline-flex items-center gap-2 border px-4 py-[9px] text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";

const Row = ({ label, value, fallback = "—" }) => (
  <div className="grid grid-cols-[150px_1fr] gap-4 py-3 text-sm">
    <dt className="text-gray-500">{label}</dt>
    <dd className={`break-words text-right ${value ? "text-gray-900" : "text-gray-500"}`}>
      {value || fallback}
    </dd>
  </div>
);

const Card = ({ title, children }) => (
  <section className="border border-gray-200 bg-white">
    <div className="border-b border-gray-200 px-6 py-4">
      <h2 className="m-0 text-base font-semibold text-gray-900">{title}</h2>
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

const SummaryCell = ({ label, value, sub, children }) => (
  <div className="min-w-0 bg-white px-6 py-[18px]">
    <div className="mb-1.5 text-xs text-gray-500">{label}</div>
    {children ?? <div className="text-base font-semibold text-gray-900">{value}</div>}
    {sub && <div className="mt-0.5 text-xs text-gray-500">{sub}</div>}
  </div>
);

/* ---------- default data ---------- */
const DEFAULT_ORDER = {
  status: "Draft",
  orderReference: "#1312",
  barcode: "",
  service: "Speed Post Air",
  handover: "Doorstep pickup",
  paymentMode: "COD",
  codAmount: 1249,
  created: "28/10/2026, 10:21:23 pm",
  sender: {
    name: "The Watch Mania", mobile: "7499978922",
    address: "Opposite city post office, Itwari", address2: "",
    city: "Nagpur", state: "Maharashtra", pincode: "440002",
  },
  receiver: {
    name: "Katoshe Jakha", mobile: "7005798963",
    address: "Shop No.29 MV Chungajan Naukhuti road KARBI ANGLONG", address2: "",
    city: "Karbi Anglong", state: "Assam", pincode: "782490",
  },
  pkg: { weight: "500 g", dimensions: "15 × 12 × 10 cm", pickupDate: "", pickupSlot: "", latestScan: "" },
};

/* ---------- component ---------- */
export default function Shipment({
  order = DEFAULT_ORDER,
  walletBalance = 16.55,
  remittance = 0,
  userName = "twm",
  userInitials = "TW",
  onBack, onBook, onInvoice, onDownloadLabel, onCancel,
}) {
  const { sender, receiver, pkg } = order;
  const isDraft = order.status?.toLowerCase() === "draft";
  const isCod = order.paymentMode === "COD";

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-gray-900 [&_*]:!rounded-none">
      <style>{FONT_IMPORT}</style>

      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
        <div className="flex flex-wrap items-center gap-3.5">
          <h1 className="m-0 text-[22px] font-bold text-gray-900">Shipment</h1>
          <div className="flex gap-2">
            <span className={`px-2.5 py-1 text-xs font-semibold ${isDraft ? "bg-gray-100 text-gray-500" : "bg-green-50 text-green-700"}`}>
              {order.status}
            </span>
            {isCod && (
              <span className="bg-[#F1EEFC] px-2.5 py-1 text-xs font-semibold text-[#745BE7]">
                COD ₹{order.codAmount}
              </span>
            )}
          </div>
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
            {isDraft && (
              <button type="button" onClick={onBook}
                className={`${BTN} border-[#745BE7] bg-[#745BE7] text-white hover:bg-[#5F46CC]`}>
                Book shipment
              </button>
            )}
            <button type="button" onClick={onInvoice}
              className={`${BTN} border-[#745BE7] bg-white text-gray-900 hover:bg-[#F1EEFC]`}>
              <DownloadIcon /> Invoice
            </button>
            <button type="button" onClick={onDownloadLabel} disabled={!order.barcode}
              className={`${BTN} border-[#745BE7] bg-white text-gray-900 hover:bg-[#F1EEFC] disabled:hover:bg-white`}>
              <DownloadIcon /> Download label
            </button>
            <button type="button" onClick={onCancel}
              className={`${BTN} border-[#D92D20] bg-white text-[#D92D20] hover:bg-red-50`}>
              <CancelIcon /> Cancel
            </button>
          </div>
        </div>

        {/* Summary strip */}
        <div className="grid grid-cols-2 gap-px border border-gray-200 bg-gray-200 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <SummaryCell label="Route">
            <div className="flex items-center gap-4">
              <div>
                <div className="text-base font-semibold text-gray-900">{sender.city}</div>
                <div className="mt-0.5 text-xs text-gray-500">{sender.pincode}</div>
              </div>
              <ArrowIcon />
              <div>
                <div className="text-base font-semibold text-gray-900">{receiver.city}</div>
                <div className="mt-0.5 text-xs text-gray-500">{receiver.pincode}</div>
              </div>
            </div>
          </SummaryCell>
          <SummaryCell label="Order reference" value={order.orderReference}
            sub={`Created ${order.created.split(",")[0]}`} />
          <SummaryCell label="Service" value={order.service} sub={order.handover} />
          <SummaryCell label="Payment"
            value={isCod ? `COD · ₹${order.codAmount}` : "Prepaid"}
            sub={isCod ? "Cash on delivery" : "Paid in advance"} />
        </div>

        {/* Sender / Receiver — full width */}
        <div className="grid gap-6 md:grid-cols-1">
          <Party role="Sender" p={sender} />
          <Party role="Receiver" p={receiver} />
        </div>

        {/* Package / Pickup */}
        <Card title="Package & pickup">
          <Row label="Weight" value={pkg.weight} />
          <Row label="Dimensions (L×W×H)" value={pkg.dimensions} />
          <Row label="Pickup date" value={pkg.pickupDate} />
          <Row label="Pickup slot" value={pkg.pickupSlot} />
          <Row label="Latest scan" value={pkg.latestScan} />
        </Card>
      </main>
    </div>
  );
}