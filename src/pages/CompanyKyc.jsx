// import React from "react";

// /* Tailwind CSS only — brand colour #745BE7 (hover #5F46CC, soft #F1EEFC).
//    The <style> below only loads the Inter / JetBrains Mono web fonts;
//    all layout and styling is Tailwind utility classes. Square corners are
//    forced on the root with [&_*]:!rounded-none. */

// const BRAND = "#745BE7";

// const FONT_IMPORT =
//   "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');";

// /* ---------- icons ---------- */
// const Icon = ({ children, size = 16, stroke = BRAND }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke={stroke}
//     strokeWidth="1.8"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     className="shrink-0"
//   >
//     {children}
//   </svg>
// );
// const BackIcon = () => (
//   <Icon stroke="#111">
//     <path d="M19 12H5M11 6l-6 6 6 6" />
//   </Icon>
// );
// const RupeeIcon = () => (
//   <Icon>
//     <path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6" />
//   </Icon>
// );
// const PlusIcon = () => (
//   <Icon>
//     <path d="M12 5v14M5 12h14" />
//   </Icon>
// );
// const RefreshIcon = () => (
//   <Icon>
//     <path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5" />
//   </Icon>
// );
// const ShieldCheckIcon = ({ stroke = "#067647" }) => (
//   <Icon size={20} stroke={stroke}>
//     <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
//     <path d="M8.5 12l2.5 2.5L15.5 10" />
//   </Icon>
// );
// const ArrowIcon = () => (
//   <Icon stroke="#fff">
//     <path d="M5 12h14M13 6l6 6-6 6" />
//   </Icon>
// );

// const money = (n) => `₹${Number(n).toFixed(2)}`;

// const Pill = ({ children, className = "" }) => (
//   <div
//     className={`flex items-center gap-2.5 border border-gray-200 px-3.5 py-2 text-xs text-gray-500 ${className}`}
//   >
//     {children}
//   </div>
// );

// const Field = ({ label, value, mono, tag }) => (
//   <div className="min-w-0 border-b border-gray-200 px-7 py-5 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0">
//     <div className="mb-1.5 flex items-center gap-2 text-xs text-gray-500">
//       {label}
//       {tag && (
//         <span className="bg-gray-100 px-1.5 py-px text-[11px] font-medium text-gray-500">
//           {tag}
//         </span>
//       )}
//     </div>
//     <div
//       className={`break-words text-base ${
//         value ? "font-semibold text-[#111]" : "font-normal text-gray-500"
//       } ${mono ? "font-['JetBrains_Mono',monospace] tracking-[0.04em]" : ""}`}
//     >
//       {value || "Not provided"}
//     </div>
//   </div>
// );

// /* ---------- component ---------- */
// export default function CompanyKyc({
//   kyc = {
//     status: "Verified",
//     legalName: "lokesh makwane",
//     pan: "CMIPM8540F",
//     gst: "",
//   },
//   walletBalance = 16.55,
//   remittance = 0,
//   userName = "twm",
//   userInitials = "TW",
//   onBack,
//   onOpenVerification,
// }) {
//   const verified = kyc.status?.toLowerCase() === "verified";

//   return (
//     <div className="min-h-screen bg-white font-['Inter',sans-serif] text-[#111] [&_*]:!rounded-none">
//       <style>{FONT_IMPORT}</style>

//       {/* Top bar */}
//       <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
//         <h1 className="m-0 text-[22px] font-bold text-[#111]">Company KYC</h1>
//         <div className="flex flex-wrap items-center gap-3">
//           <Pill>
//             <RupeeIcon />
//             <span>Shipping wallet</span>
//             <strong className="text-sm font-semibold text-[#111]">
//               {money(walletBalance)}
//             </strong>
//             <button type="button" aria-label="Add funds" className="flex">
//               <PlusIcon />
//             </button>
//             <button type="button" aria-label="Refresh balance" className="flex">
//               <RefreshIcon />
//             </button>
//           </Pill>
//           <Pill>
//             <span>Available remittance</span>
//             <strong className="text-sm font-semibold text-[#111]">
//               {money(remittance)}
//             </strong>
//           </Pill>
//           <Pill>
//             <div className="flex h-[26px] w-[26px] items-center justify-center bg-[#F1EEFC] text-[10px] font-bold text-[#745BE7]">
//               {userInitials}
//             </div>
//             <span className="text-sm font-medium text-[#111]">{userName}</span>
//           </Pill>
//         </div>
//       </header>

//       {/* Page */}
//       <main className="mx-auto max-w-[880px] px-5 pb-14 pt-7 sm:px-10">
//         <button
//           type="button"
//           onClick={onBack}
//           className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#111] hover:text-[#745BE7]"
//         >
//           <BackIcon /> Back to settings
//         </button>

//         <section className="border border-gray-200 bg-white">
//           <div className="border-b border-gray-200 px-7 py-[22px]">
//             <h2 className="m-0 mb-1 text-lg font-semibold text-[#111]">
//               Verification
//             </h2>
//             <p className="m-0 text-sm text-gray-500">
//               Aadhaar and PAN are required before you can create shipments. GST
//               is optional.
//             </p>
//           </div>

//           {/* Status banner */}
//           <div
//             className={`flex items-center gap-3.5 border-b border-gray-200 px-7 py-[18px] ${
//               verified ? "bg-[#F6FEF9]" : "bg-[#F1EEFC]"
//             }`}
//           >
//             <div
//               className={`flex h-9 w-9 shrink-0 items-center justify-center ${
//                 verified ? "bg-[#ECFDF3]" : "bg-white"
//               }`}
//             >
//               <ShieldCheckIcon stroke={verified ? "#067647" : BRAND} />
//             </div>
//             <div>
//               <p className="m-0 mb-0.5 text-[15px] font-semibold text-[#111]">
//                 {kyc.status}
//               </p>
//               <p className="m-0 text-[13px] text-gray-500">
//                 {verified
//                   ? "Your KYC is approved. You can create and book shipments."
//                   : "Complete verification to start creating shipments."}
//               </p>
//             </div>
//           </div>

//           {/* Details */}
//           <div className="grid grid-cols-1 sm:grid-cols-2">
//             <Field label="Legal name" value={kyc.legalName} />
//             <Field label="PAN" value={kyc.pan} mono />
//             <Field label="GST" value={kyc.gst} tag="Optional" />
//             <Field label="Status" value={kyc.status} />
//           </div>

//           {/* Footer */}
//           <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 px-7 py-[18px]">
//             <p className="m-0 text-[13px] text-gray-500">
//               Need to update your details? Reopen the verification form.
//             </p>
//             <button
//               type="button"
//               onClick={onOpenVerification}
//               className="inline-flex items-center gap-2 bg-[#745BE7] px-[22px] py-[11px] text-sm font-semibold text-white transition-colors hover:bg-[#5F46CC]"
//             >
//               Open verification <ArrowIcon />
//             </button>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }

import React from "react";
import { useNavigate } from "react-router-dom";

/* Tailwind CSS only — brand colour #745BE7 (hover #5F46CC, soft #F1EEFC).
   The <style> below only loads the Inter / JetBrains Mono web fonts;
   all layout and styling is Tailwind utility classes. Square corners are
   forced on the root with [&_*]:!rounded-none. */

const BRAND = "#745BE7";

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');";

/* ---------- icons ---------- */
const Icon = ({ children, size = 16, stroke = BRAND }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={stroke}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    {children}
  </svg>
);
const BackIcon = () => (
  <Icon stroke="#111">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Icon>
);
const RupeeIcon = () => (
  <Icon>
    <path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6" />
  </Icon>
);
const PlusIcon = () => (
  <Icon>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);
const RefreshIcon = () => (
  <Icon>
    <path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5" />
  </Icon>
);
const ShieldCheckIcon = ({ stroke = "#067647" }) => (
  <Icon size={20} stroke={stroke}>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
    <path d="M8.5 12l2.5 2.5L15.5 10" />
  </Icon>
);
const ArrowIcon = () => (
  <Icon stroke="#fff">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

const money = (n) => `₹${Number(n).toFixed(2)}`;

const Pill = ({ children, className = "" }) => (
  <div
    className={`flex items-center gap-2.5 border border-gray-200 px-3.5 py-2 text-xs text-gray-500 ${className}`}
  >
    {children}
  </div>
);

const Field = ({ label, value, mono, tag }) => (
  <div className="min-w-0 border-b border-gray-200 px-7 py-5 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0">
    <div className="mb-1.5 flex items-center gap-2 text-xs text-gray-500">
      {label}
      {tag && (
        <span className="bg-gray-100 px-1.5 py-px text-[11px] font-medium text-gray-500">
          {tag}
        </span>
      )}
    </div>
    <div
      className={`break-words text-base ${
        value ? "font-semibold text-[#111]" : "font-normal text-gray-500"
      } ${mono ? "font-['JetBrains_Mono',monospace] tracking-[0.04em]" : ""}`}
    >
      {value || "Not provided"}
    </div>
  </div>
);

/* ---------- component ---------- */
export default function CompanyKyc({
  kyc = {
    status: "Verified",
    legalName: "lokesh makwane",
    pan: "CMIPM8540F",
    gst: "",
  },
  walletBalance = 16.55,
  remittance = 0,
  userName = "twm",
  userInitials = "TW",
  onBack,
  onOpenVerification,
}) {
  const navigate = useNavigate();
  const verified = kyc.status?.toLowerCase() === "verified";

  // Props still win if a parent passes them; otherwise navigate by default.
  const handleBack = onBack ?? (() => navigate("/settings"));
  const handleOpenVerification =
    onOpenVerification ?? (() => navigate("/kyc"));

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-[#111] [&_*]:!rounded-none">
      <style>{FONT_IMPORT}</style>

      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
        <h1 className="m-0 text-[22px] font-bold text-[#111]">Company KYC</h1>
        <div className="flex flex-wrap items-center gap-3">
          <Pill>
            <RupeeIcon />
            <span>Shipping wallet</span>
            <strong className="text-sm font-semibold text-[#111]">
              {money(walletBalance)}
            </strong>
            <button type="button" aria-label="Add funds" className="flex">
              <PlusIcon />
            </button>
            <button type="button" aria-label="Refresh balance" className="flex">
              <RefreshIcon />
            </button>
          </Pill>
          <Pill>
            <span>Available remittance</span>
            <strong className="text-sm font-semibold text-[#111]">
              {money(remittance)}
            </strong>
          </Pill>
          <Pill>
            <div className="flex h-[26px] w-[26px] items-center justify-center bg-[#F1EEFC] text-[10px] font-bold text-[#745BE7]">
              {userInitials}
            </div>
            <span className="text-sm font-medium text-[#111]">{userName}</span>
          </Pill>
        </div>
      </header>

      {/* Page */}
      <main className="mx-auto max-w-[880px] px-5 pb-14 pt-7 sm:px-10">
        <button
          type="button"
          onClick={handleBack}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#111] hover:text-[#745BE7]"
        >
          <BackIcon /> Back to settings
        </button>

        <section className="border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-7 py-[22px]">
            <h2 className="m-0 mb-1 text-lg font-semibold text-[#111]">
              Verification
            </h2>
            <p className="m-0 text-sm text-gray-500">
              Aadhaar and PAN are required before you can create shipments. GST
              is optional.
            </p>
          </div>

          {/* Status banner */}
          <div
            className={`flex items-center gap-3.5 border-b border-gray-200 px-7 py-[18px] ${
              verified ? "bg-[#F6FEF9]" : "bg-[#F1EEFC]"
            }`}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center ${
                verified ? "bg-[#ECFDF3]" : "bg-white"
              }`}
            >
              <ShieldCheckIcon stroke={verified ? "#067647" : BRAND} />
            </div>
            <div>
              <p className="m-0 mb-0.5 text-[15px] font-semibold text-[#111]">
                {kyc.status}
              </p>
              <p className="m-0 text-[13px] text-gray-500">
                {verified
                  ? "Your KYC is approved. You can create and book shipments."
                  : "Complete verification to start creating shipments."}
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <Field label="Legal name" value={kyc.legalName} />
            <Field label="PAN" value={kyc.pan} mono />
            <Field label="GST" value={kyc.gst} tag="Optional" />
            <Field label="Status" value={kyc.status} />
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 px-7 py-[18px]">
            <p className="m-0 text-[13px] text-gray-500">
              Need to update your details? Reopen the verification form.
            </p>
            <button
              type="button"
              onClick={handleOpenVerification}
              className="inline-flex items-center gap-2 bg-[#745BE7] px-[22px] py-[11px] text-sm font-semibold text-white transition-colors hover:bg-[#5F46CC]"
            >
              Open verification <ArrowIcon />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}