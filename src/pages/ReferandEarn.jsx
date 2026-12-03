// import { useMemo, useState } from "react";

// import {
//   IndianRupee,
//   Plus,
//   RefreshCw,
//   ChevronDown,
//   Info,
//   Mail,
//   Smartphone,
//   Wallet,
//   Coins,
//   Copy,
//   Check,
//   Send,
//   MessageCircle,
//   Facebook,
//   Twitter,
//   Linkedin,
//   Share2,
//   Users,
//   CheckCircle2,
//   AlertCircle,
// } from "lucide-react";

// const BRAND = "#745BE7";

// /* ---------- static data (module scope) ---------- */

// const STEPS = [
//   { icon: Mail, label: "Invite a friend" },
//   { icon: Smartphone, label: "They recharge on Zipit" },
//   { icon: Wallet, label: "They earn referral cash" },
//   { icon: Coins, label: "You earn the same amount" },
// ];

// const STATUS_TONE = {
//   Invited: "bg-slate-100 text-slate-700",
//   Joined: "bg-amber-100 text-amber-800",
//   Recharged: "bg-emerald-100 text-emerald-800",
// };

// const inputBase =
//   "w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]";

// const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// const PHONE_RE = /^[6-9]\d{9}$/;

// /* ---------- small components ---------- */

// function Header({ title }) {
//   return (
//     <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
//       <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
//         {title} <Info size={15} className="text-slate-400" />
//       </h1>

//       <div className="flex flex-wrap items-center gap-3">
//         <div className="flex items-center gap-2 border border-slate-200 px-3 py-2 text-sm">
//           <IndianRupee size={14} style={{ color: BRAND }} />
//           <span className="text-slate-500">Shipping wallet</span>
//           <span className="font-semibold text-slate-900">₹16.55</span>
//           <button aria-label="Add funds" style={{ color: BRAND }}>
//             <Plus size={15} />
//           </button>
//           <button aria-label="Refresh" className="text-slate-400 hover:text-slate-600">
//             <RefreshCw size={14} />
//           </button>
//         </div>

//         <div className="border border-slate-200 px-3 py-2 text-sm">
//           <span className="text-slate-500">Available remittance</span>{" "}
//           <span className="font-semibold text-slate-900">₹0.00</span>
//         </div>

//         <button className="flex items-center gap-2 border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-900">
//           <span
//             style={{ backgroundColor: BRAND }}
//             className="flex h-7 w-7 items-center justify-center text-[10px] font-bold text-white"
//           >
//             TW
//           </span>
//           twm <ChevronDown size={14} className="text-slate-500" />
//         </button>
//       </div>
//     </header>
//   );
// }

// function SectionTitle({ children }) {
//   return (
//     <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: BRAND }}>
//       {children}
//     </h2>
//   );
// }

// function useCopy(text) {
//   const [copied, setCopied] = useState(false);

//   const copy = async () => {
//     let ok = false;

//     try {
//       await navigator.clipboard.writeText(text);
//       ok = true;
//     } catch {
//       // Fallback for non-HTTPS pages and older browsers.
//       try {
//         const ta = document.createElement("textarea");
//         ta.value = text;
//         ta.setAttribute("readonly", "");
//         ta.style.position = "fixed";
//         ta.style.opacity = "0";
//         document.body.appendChild(ta);
//         ta.select();
//         ok = document.execCommand("copy");
//         document.body.removeChild(ta);
//       } catch {
//         ok = false;
//       }
//     }

//     if (ok) {
//       setCopied(true);
//       setTimeout(() => setCopied(false), 1800);
//     }
//   };

//   return [copied, copy];
// }

// function StatusLine({ status }) {
//   if (!status) return null;

//   const ok = status.type === "success";

//   return (
//     <p
//       role={ok ? "status" : "alert"}
//       className={`mt-2 flex items-center gap-1.5 text-xs ${ok ? "text-emerald-700" : "text-red-600"}`}
//     >
//       {ok ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />} {status.message}
//     </p>
//   );
// }

// /* A single "enter value + Send" row used for both email and SMS. */
// function SendBox({ id, label, placeholder, type, inputMode, normalize, validate, errorText, onSend, successText }) {
//   const [value, setValue] = useState("");
//   const [sending, setSending] = useState(false);
//   const [status, setStatus] = useState(null);

//   const submit = async (e) => {
//     e.preventDefault();

//     if (!validate(value)) {
//       setStatus({ type: "error", message: errorText });
//       return;
//     }

//     setSending(true);
//     setStatus(null);

//     try {
//       await onSend?.(value);
//       setValue("");
//       setStatus({ type: "success", message: successText });
//     } catch {
//       setStatus({ type: "error", message: "Couldn't send the invite. Please try again." });
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <form onSubmit={submit} noValidate>
//       <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-900">
//         {label}
//       </label>

//       <div className="flex">
//         <input
//           id={id}
//           type={type}
//           inputMode={inputMode}
//           value={value}
//           onChange={(e) => {
//             setValue(normalize ? normalize(e.target.value) : e.target.value);
//             setStatus(null);
//           }}
//           placeholder={placeholder}
//           aria-invalid={status?.type === "error"}
//           className={`${inputBase} border-r-0`}
//         />

//         <button
//           type="submit"
//           disabled={sending || !value}
//           style={{ backgroundColor: BRAND }}
//           className="inline-flex shrink-0 items-center gap-1.5 px-4 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
//         >
//           {sending ? <RefreshCw size={14} className="animate-spin" /> : <Send size={14} />}
//           Send
//         </button>
//       </div>

//       <StatusLine status={status} />
//     </form>
//   );
// }

// /* ---------- page ---------- */

// export default function ReferandEarn({
//   code = "REF1i05cy",
//   link,
//   stats = { invited: 0, recharged: 0, earned: 0 },
//   referrals = [],
//   onSendEmail,
//   onSendSms,
// }) {
//   const referralLink = link ?? `https://zipit.co.in/signup?ref=${encodeURIComponent(code)}`;

//   const [codeCopied, copyCode] = useCopy(code);
//   const [linkCopied, copyLink] = useCopy(referralLink);

//   const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

//   const shareText = useMemo(
//     () => `Ship smarter with Zipit Logistics. Sign up with my referral code ${code} and we both earn referral cash.`,
//     [code]
//   );

//   const nativeShare = () =>
//     navigator.share({ title: "Zipit Logistics", text: shareText, url: referralLink }).catch(() => {
//       /* user dismissed the share sheet */
//     });

//   const socials = useMemo(() => {
//     const text = encodeURIComponent(shareText);
//     const url = encodeURIComponent(referralLink);

//     return [
//       { key: "whatsapp", label: "Share on WhatsApp", short: "WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=${text}%20${url}` },
//       { key: "facebook", label: "Share on Facebook", short: "Facebook", icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
//       { key: "twitter", label: "Share on X (Twitter)", short: "X", icon: Twitter, href: `https://twitter.com/intent/tweet?text=${text}&url=${url}` },
//       { key: "linkedin", label: "Share on LinkedIn", short: "LinkedIn", icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
//     ];
//   }, [shareText, referralLink]);

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
//         .zipit-refer, .zipit-refer * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
//         .zipit-refer .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
//       `}</style>

//       <div className="zipit-refer min-h-screen w-full bg-slate-50 text-left">
//         <Header title="Refer & Earn" />

//         <main className="w-full space-y-5 p-4 sm:p-6">
//           {/* how it works */}
//           <section className="border border-slate-200 bg-white p-4 sm:p-6">
//             <SectionTitle>How you can earn</SectionTitle>
//             <p className="mt-2 text-sm text-slate-500">Invite friends to Zipit. When they recharge, you both earn referral cash.</p>

//             <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:flex lg:items-start lg:justify-between lg:gap-0">
//               {STEPS.map(({ icon: Icon, label }, i) => (
//                 <li key={label} className="contents">
//                   <div className="flex flex-col items-center text-center lg:w-52">
//                     <span
//                       style={{ color: BRAND }}
//                       className="relative flex h-20 w-20 items-center justify-center bg-[#745BE7]/10"
//                     >
//                       <Icon size={34} strokeWidth={1.5} />
//                       <span
//                         style={{ backgroundColor: BRAND }}
//                         className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center text-xs font-bold text-white"
//                       >
//                         {i + 1}
//                       </span>
//                     </span>
//                     <span className="mt-3 text-sm font-medium text-slate-900">{label}</span>
//                   </div>

//                   {i < STEPS.length - 1 && (
//                     <span aria-hidden="true" className="mt-10 hidden flex-1 border-t-2 border-dashed border-slate-300 lg:block" />
//                   )}
//                 </li>
//               ))}
//             </ol>
//           </section>

//           <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
//             {/* referral code */}
//             <section className="border border-slate-200 bg-white p-4 sm:p-6">
//               <SectionTitle>Your referral code</SectionTitle>

//               <div className="mt-4 border border-slate-300 bg-slate-50 px-4 py-5 text-center">
//                 <div className="text-xs text-slate-500">Share this code with friends</div>
//                 <div className="mono mt-1 select-all break-all text-2xl font-bold tracking-wider text-slate-900">{code}</div>
//                 <span aria-live="polite" className="sr-only">{codeCopied ? "Code copied" : ""}</span>
//               </div>

//               <div className="mt-3 flex gap-2">
//                 <button
//                   type="button"
//                   onClick={copyCode}
//                   style={{ backgroundColor: BRAND }}
//                   className="inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
//                 >
//                   {codeCopied ? <Check size={15} /> : <Copy size={15} />}
//                   {codeCopied ? "Copied" : "Copy code"}
//                 </button>

//                 {canShare && (
//                   <button
//                     type="button"
//                     onClick={nativeShare}
//                     style={{ color: BRAND, borderColor: BRAND }}
//                     className="inline-flex flex-1 items-center justify-center gap-2 border bg-white px-4 py-2.5 text-sm font-semibold hover:bg-[#745BE7]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
//                   >
//                     <Share2 size={15} /> Share
//                   </button>
//                 )}
//               </div>

//               <div className="mt-4">
//                 <span className="mb-1.5 block text-sm font-medium text-slate-900">Your referral link</span>
//                 <div className="flex items-stretch border border-slate-300">
//                   <span className="min-w-0 flex-1 truncate px-3 py-2.5 text-sm text-slate-600">{referralLink}</span>
//                   <button
//                     type="button"
//                     onClick={copyLink}
//                     aria-label="Copy referral link"
//                     className="border-l border-slate-300 px-3 text-slate-600 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
//                   >
//                     {linkCopied ? <Check size={15} style={{ color: BRAND }} /> : <Copy size={15} />}
//                   </button>
//                 </div>
//               </div>

//               <p className="mt-4 text-xs leading-relaxed text-slate-500">
//                 When your friend recharges on Zipit, they earn referral cash and you earn the same amount.
//               </p>
//             </section>

//             {/* share */}
//             <section className="border border-slate-200 bg-white p-4 sm:p-6">
//               <SectionTitle>Share invite via email, SMS &amp; social platforms</SectionTitle>

//               <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
//                 <SendBox
//                   id="invite-email"
//                   label="Send email"
//                   type="email"
//                   inputMode="email"
//                   placeholder="Enter email"
//                   validate={(v) => EMAIL_RE.test(v.trim())}
//                   errorText="Enter a valid email address."
//                   successText="Invite sent by email."
//                   onSend={(v) => onSendEmail?.(v.trim())}
//                 />

//                 <SendBox
//                   id="invite-sms"
//                   label="Send it as SMS"
//                   type="tel"
//                   inputMode="numeric"
//                   placeholder="Enter phone number"
//                   normalize={(v) => v.replace(/\D/g, "").slice(0, 10)}
//                   validate={(v) => PHONE_RE.test(v)}
//                   errorText="Enter a valid 10-digit mobile number."
//                   successText="Invite sent by SMS."
//                   onSend={onSendSms}
//                 />

//                 <div>
//                   <span className="mb-1.5 block text-sm font-medium text-slate-900">Share directly on social platforms</span>
//                   <div className="grid grid-cols-2 gap-2">
//                     {socials.map(({ key, label, icon: Icon, href, short }) => (
//                       <a
//                         key={key}
//                         href={href}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         aria-label={label}
//                         className="flex items-center justify-center gap-2 border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-[#745BE7] hover:bg-[#745BE7] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
//                       >
//                         <Icon size={16} /> {short}
//                       </a>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </section>
//           </div>

//           {/* your referrals */}
//           <section className="border border-slate-200 bg-white">
//             <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
//               <SectionTitle>Your referrals</SectionTitle>
//             </div>

//             <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-6">
//               {[
//                 { icon: Users, label: "Friends invited", value: stats.invited },
//                 { icon: CheckCircle2, label: "Friends who recharged", value: stats.recharged },
//                 { icon: IndianRupee, label: "Total earned", value: `₹${stats.earned.toLocaleString("en-IN")}` },
//               ].map(({ icon: Icon, label, value }) => (
//                 <div key={label} style={{ borderLeftColor: BRAND }} className="flex items-center gap-4 border border-l-4 border-slate-200 p-4">
//                   <span style={{ color: BRAND }} className="flex h-10 w-10 items-center justify-center bg-[#745BE7]/10">
//                     <Icon size={20} strokeWidth={1.75} />
//                   </span>
//                   <div>
//                     <div className="text-xl font-bold text-slate-900">{value}</div>
//                     <div className="text-xs text-slate-500">{label}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {referrals.length === 0 ? (
//               <div className="border-t border-slate-200 px-4 py-12 text-center">
//                 <p className="text-sm font-medium text-slate-900">No referrals yet</p>
//                 <p className="mt-1 text-sm text-slate-500">Share your code above and your invited friends will show up here.</p>
//               </div>
//             ) : (
//               <>
//               <div className="hidden overflow-x-auto border-t border-slate-200 sm:block">
//                 <table className="w-full min-w-[520px] text-left">
//                   <thead>
//                     <tr className="bg-slate-100 text-xs text-slate-600">
//                       {["Friend", "Invited on", "Status", "You earned"].map((h) => (
//                         <th key={h} className="px-4 py-3 font-medium">{h}</th>
//                       ))}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {referrals.map((r) => (
//                       <tr key={r.id} className="border-b border-slate-200 last:border-0">
//                         <td className="px-4 py-3.5 text-sm text-slate-900">{r.name}</td>
//                         <td className="px-4 py-3.5 text-sm text-slate-500">{r.invitedOn}</td>
//                         <td className="px-4 py-3.5">
//                           <span className={`inline-block px-2.5 py-1 text-xs font-medium ${STATUS_TONE[r.status] ?? STATUS_TONE.Invited}`}>
//                             {r.status}
//                           </span>
//                         </td>
//                         <td className="px-4 py-3.5 text-sm font-semibold text-slate-900">
//                           {r.earned ? `₹${r.earned.toLocaleString("en-IN")}` : "—"}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               <ul className="divide-y divide-slate-200 border-t border-slate-200 sm:hidden">
//                 {referrals.map((r) => (
//                   <li key={r.id} className="flex items-start justify-between gap-3 px-4 py-4">
//                     <div className="min-w-0">
//                       <div className="truncate text-sm font-medium text-slate-900">{r.name}</div>
//                       <div className="mt-0.5 text-xs text-slate-500">Invited {r.invitedOn}</div>
//                     </div>
//                     <div className="shrink-0 text-right">
//                       <span className={`inline-block px-2.5 py-1 text-xs font-medium ${STATUS_TONE[r.status] ?? STATUS_TONE.Invited}`}>
//                         {r.status}
//                       </span>
//                       <div className="mt-1 text-sm font-semibold text-slate-900">{r.earned ? `₹${r.earned.toLocaleString("en-IN")}` : "—"}</div>
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//               </>
//             )}
//           </section>
//         </main>
//       </div>
//     </>
//   );
// }


import { useMemo, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  Info,
  Mail,
  Smartphone,
  Wallet,
  Coins,
  Copy,
  Check,
  Send,
  MessageCircle,
  Facebook,
  Twitter,
  Linkedin,
  Share2,
  Users,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- static data (module scope) ---------- */

const STEPS = [
  { icon: Mail, label: "Invite a friend" },
  { icon: Smartphone, label: "They recharge on Zipit" },
  { icon: Wallet, label: "They earn referral cash" },
  { icon: Coins, label: "You earn the same amount" },
];

const STATUS_TONE = {
  Invited: "bg-slate-100 text-slate-700",
  Joined: "bg-amber-100 text-amber-800",
  Recharged: "bg-emerald-100 text-emerald-800",
};

const inputBase =
  "w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[6-9]\d{9}$/;

/* ---------- small components ---------- */

function Header({ title }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
      <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
        {title} <Info size={15} className="text-slate-400" />
      </h1>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 border border-slate-200 px-3 py-2 text-sm">
          <IndianRupee size={14} style={{ color: BRAND }} />
          <span className="text-slate-500">Shipping wallet</span>
          <span className="font-semibold text-slate-900">₹16.55</span>
          <button aria-label="Add funds" style={{ color: BRAND }}>
            <Plus size={15} />
          </button>
          <button aria-label="Refresh" className="text-slate-400 hover:text-slate-600">
            <RefreshCw size={14} />
          </button>
        </div>

        <div className="border border-slate-200 px-3 py-2 text-sm">
          <span className="text-slate-500">Available remittance</span>{" "}
          <span className="font-semibold text-slate-900">₹0.00</span>
        </div>

        <button className="flex items-center gap-2 border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-900">
          <span
            style={{ backgroundColor: BRAND }}
            className="flex h-7 w-7 items-center justify-center text-[10px] font-bold text-white"
          >
            TW
          </span>
          twm <ChevronDown size={14} className="text-slate-500" />
        </button>
      </div>
    </header>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: BRAND }}>
      {children}
    </h2>
  );
}

function InfoTip({ text }) {
  const [open, setOpen] = useState(false);

  return (
    <span className="group relative inline-flex align-middle">
      <button
        type="button"
        aria-label="More info"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
        className="text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
      >
        <Info size={14} />
      </button>

      <span
        role="tooltip"
        className={`absolute bottom-full left-1/2 z-10 mb-2 w-60 -translate-x-1/2 bg-slate-900 px-3 py-2 text-xs font-normal normal-case leading-snug tracking-normal text-white group-focus-within:block group-hover:block ${
          open ? "block" : "hidden"
        }`}
      >
        {text}
      </span>
    </span>
  );
}

function useCopy(text) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    let ok = false;

    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Fallback for non-HTTPS pages and older browsers.
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return [copied, copy];
}

function StatusLine({ status }) {
  if (!status) return null;

  const ok = status.type === "success";

  return (
    <p
      role={ok ? "status" : "alert"}
      className={`mt-2 flex items-center gap-1.5 text-xs ${ok ? "text-emerald-700" : "text-red-600"}`}
    >
      {ok ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />} {status.message}
    </p>
  );
}

/* A single "enter value + Send" row used for both email and SMS. */
function SendBox({ id, label, placeholder, type, inputMode, normalize, validate, errorText, onSend, successText }) {
  const [value, setValue] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    if (!validate(value)) {
      setStatus({ type: "error", message: errorText });
      return;
    }

    setSending(true);
    setStatus(null);

    try {
      await onSend?.(value);
      setValue("");
      setStatus({ type: "success", message: successText });
    } catch {
      setStatus({ type: "error", message: "Couldn't send the invite. Please try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-900">
        {label}
      </label>

      <div className="flex">
        <input
          id={id}
          type={type}
          inputMode={inputMode}
          value={value}
          onChange={(e) => {
            setValue(normalize ? normalize(e.target.value) : e.target.value);
            setStatus(null);
          }}
          placeholder={placeholder}
          aria-invalid={status?.type === "error"}
          className={`${inputBase} border-r-0`}
        />

        <button
          type="submit"
          disabled={sending || !value}
          style={{ backgroundColor: BRAND }}
          className="inline-flex shrink-0 items-center gap-1.5 px-4 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {sending ? <RefreshCw size={14} className="animate-spin" /> : <Send size={14} />}
          Send
        </button>
      </div>

      <StatusLine status={status} />
    </form>
  );
}

/* ---------- page ---------- */

export default function ReferandEarn({
  code = "REF1i05cy",
  link,
  stats = { invited: 0, recharged: 0, earned: 0 },
  referrals = [],
  onSendEmail,
  onSendSms,
}) {
  const referralLink = link ?? `https://zipit.co.in/signup?ref=${encodeURIComponent(code)}`;

  const [codeCopied, copyCode] = useCopy(code);
  const [linkCopied, copyLink] = useCopy(referralLink);

  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  const shareText = useMemo(
    () => `Ship smarter with Zipit Logistics. Sign up with my referral code ${code} and we both earn referral cash.`,
    [code]
  );

  const nativeShare = () =>
    navigator.share({ title: "Zipit Logistics", text: shareText, url: referralLink }).catch(() => {
      /* user dismissed the share sheet */
    });

  const socials = useMemo(() => {
    const text = encodeURIComponent(shareText);
    const url = encodeURIComponent(referralLink);

    return [
      { key: "whatsapp", label: "Share on WhatsApp", short: "WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=${text}%20${url}` },
      { key: "facebook", label: "Share on Facebook", short: "Facebook", icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
      { key: "twitter", label: "Share on X (Twitter)", short: "X", icon: Twitter, href: `https://twitter.com/intent/tweet?text=${text}&url=${url}` },
      { key: "linkedin", label: "Share on LinkedIn", short: "LinkedIn", icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    ];
  }, [shareText, referralLink]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-refer, .zipit-refer * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
        .zipit-refer .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
      `}</style>

      <div className="zipit-refer min-h-screen w-full bg-slate-50 text-left">
        <Header title="Refer & Earn" />

        <main className="w-full space-y-5 p-4 sm:p-6">
          {/* how it works */}
          <section className="border border-slate-200 bg-white p-4 sm:p-6">
            <SectionTitle>How you can earn</SectionTitle>
            <p className="mt-2 text-sm text-slate-500">Invite friends to Zipit. When they recharge, you both earn referral cash.</p>

            <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:flex lg:items-start lg:justify-between lg:gap-0">
              {STEPS.map(({ icon: Icon, label }, i) => (
                <li key={label} className="contents">
                  <div className="flex flex-col items-center text-center lg:w-52">
                    <span
                      style={{ color: BRAND }}
                      className="relative flex h-20 w-20 items-center justify-center bg-[#745BE7]/10"
                    >
                      <Icon size={34} strokeWidth={1.5} />
                      <span
                        style={{ backgroundColor: BRAND }}
                        className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center text-xs font-bold text-white"
                      >
                        {i + 1}
                      </span>
                    </span>
                    <span className="mt-3 text-sm font-medium text-slate-900">{label}</span>
                  </div>

                  {i < STEPS.length - 1 && (
                    <span aria-hidden="true" className="mt-10 hidden flex-1 border-t-2 border-dashed border-slate-300 lg:block" />
                  )}
                </li>
              ))}
            </ol>
          </section>

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            {/* referral code */}
            <section className="border border-slate-200 bg-white p-4 sm:p-6">
              <div className="flex items-center gap-2">
                <SectionTitle>Your referral code</SectionTitle>
                <InfoTip text="When your friend recharges on Zipit, they earn referral cash and you earn the same amount." />
              </div>

              <div className="mt-4 border border-slate-300 bg-slate-50 px-4 py-5 text-center">
                <div className="text-xs text-slate-500">Share this code with friends</div>
                <div className="mono mt-1 select-all break-all text-2xl font-bold tracking-wider text-slate-900">{code}</div>
                <span aria-live="polite" className="sr-only">{codeCopied ? "Code copied" : ""}</span>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={copyCode}
                  style={{ backgroundColor: BRAND }}
                  className="inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
                >
                  {codeCopied ? <Check size={15} /> : <Copy size={15} />}
                  {codeCopied ? "Copied" : "Copy code"}
                </button>

                {canShare && (
                  <button
                    type="button"
                    onClick={nativeShare}
                    style={{ color: BRAND, borderColor: BRAND }}
                    className="inline-flex flex-1 items-center justify-center gap-2 border bg-white px-4 py-2.5 text-sm font-semibold hover:bg-[#745BE7]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
                  >
                    <Share2 size={15} /> Share
                  </button>
                )}
              </div>

              <div className="mt-4">
                <span className="mb-1.5 block text-sm font-medium text-slate-900">Your referral link</span>
                <div className="flex items-stretch border border-slate-300">
                  <span className="min-w-0 flex-1 truncate px-3 py-2.5 text-sm text-slate-600">{referralLink}</span>
                  <button
                    type="button"
                    onClick={copyLink}
                    aria-label="Copy referral link"
                    className="border-l border-slate-300 px-3 text-slate-600 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
                  >
                    {linkCopied ? <Check size={15} style={{ color: BRAND }} /> : <Copy size={15} />}
                  </button>
                </div>
              </div>

            </section>

            {/* share */}
            <section className="border border-slate-200 bg-white p-4 sm:p-6">
              <SectionTitle>Share invite via email, SMS &amp; social platforms</SectionTitle>

              <div className="mt-4 grid gap-6 md:grid-cols-2">
                <SendBox
                  id="invite-email"
                  label="Send email"
                  type="email"
                  inputMode="email"
                  placeholder="Enter email"
                  validate={(v) => EMAIL_RE.test(v.trim())}
                  errorText="Enter a valid email address."
                  successText="Invite sent by email."
                  onSend={(v) => onSendEmail?.(v.trim())}
                />

                <SendBox
                  id="invite-sms"
                  label="Send it as SMS"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Enter phone number"
                  normalize={(v) => v.replace(/\D/g, "").slice(0, 10)}
                  validate={(v) => PHONE_RE.test(v)}
                  errorText="Enter a valid 10-digit mobile number."
                  successText="Invite sent by SMS."
                  onSend={onSendSms}
                />

                <div className="border-t border-slate-200 pt-6 md:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-slate-900">Share directly on social platforms</span>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {socials.map(({ key, label, icon: Icon, href, short }) => (
                      <a
                        key={key}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="flex items-center justify-center gap-2 border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-[#745BE7] hover:bg-[#745BE7] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
                      >
                        <Icon size={16} /> {short}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* your referrals */}
          <section className="border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
              <SectionTitle>Your referrals</SectionTitle>
            </div>

            <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-6">
              {[
                { icon: Users, label: "Friends invited", value: stats.invited },
                { icon: CheckCircle2, label: "Friends who recharged", value: stats.recharged },
                { icon: IndianRupee, label: "Total earned", value: `₹${stats.earned.toLocaleString("en-IN")}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{ borderLeftColor: BRAND }} className="flex items-center gap-4 border border-l-4 border-slate-200 p-4">
                  <span style={{ color: BRAND }} className="flex h-10 w-10 items-center justify-center bg-[#745BE7]/10">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <div className="text-xl font-bold text-slate-900">{value}</div>
                    <div className="text-xs text-slate-500">{label}</div>
                  </div>
                </div>
              ))}
            </div>

            {referrals.length === 0 ? (
              <div className="border-t border-slate-200 px-4 py-12 text-center">
                <p className="text-sm font-medium text-slate-900">No referrals yet</p>
                <p className="mt-1 text-sm text-slate-500">Share your code above and your invited friends will show up here.</p>
              </div>
            ) : (
              <>
              <div className="hidden overflow-x-auto border-t border-slate-200 sm:block">
                <table className="w-full min-w-[520px] text-left">
                  <thead>
                    <tr className="bg-slate-100 text-xs text-slate-600">
                      {["Friend", "Invited on", "Status", "You earned"].map((h) => (
                        <th key={h} className="px-4 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {referrals.map((r) => (
                      <tr key={r.id} className="border-b border-slate-200 last:border-0">
                        <td className="px-4 py-3.5 text-sm text-slate-900">{r.name}</td>
                        <td className="px-4 py-3.5 text-sm text-slate-500">{r.invitedOn}</td>
                        <td className="px-4 py-3.5">
                          <span className={`inline-block px-2.5 py-1 text-xs font-medium ${STATUS_TONE[r.status] ?? STATUS_TONE.Invited}`}>
                            {r.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-sm font-semibold text-slate-900">
                          {r.earned ? `₹${r.earned.toLocaleString("en-IN")}` : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="divide-y divide-slate-200 border-t border-slate-200 sm:hidden">
                {referrals.map((r) => (
                  <li key={r.id} className="flex items-start justify-between gap-3 px-4 py-4">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-slate-900">{r.name}</div>
                      <div className="mt-0.5 text-xs text-slate-500">Invited {r.invitedOn}</div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className={`inline-block px-2.5 py-1 text-xs font-medium ${STATUS_TONE[r.status] ?? STATUS_TONE.Invited}`}>
                        {r.status}
                      </span>
                      <div className="mt-1 text-sm font-semibold text-slate-900">{r.earned ? `₹${r.earned.toLocaleString("en-IN")}` : "—"}</div>
                    </div>
                  </li>
                ))}
              </ul>
              </>
            )}
          </section>
        </main>
      </div>
    </>
  );
}