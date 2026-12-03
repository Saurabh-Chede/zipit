import React, { useState } from "react";

/* Tailwind CSS — brand colour #745BE7 (hover #5F46CC, soft #F1EEFC).
   No rounded utilities; the root also forces square corners. */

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
const InfoIcon = () => (<Icon size={15}><circle cx="12" cy="12" r="9.5" /><path d="M12 11v5M12 8h.01" /></Icon>);
const RupeeIcon = () => (<Icon><path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6" /></Icon>);
const PlusIcon = () => (<Icon><path d="M12 5v14M5 12h14" /></Icon>);
const RefreshIcon = () => (<Icon><path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5" /></Icon>);
const AlertIcon = () => (<Icon size={20}><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18h.01" /></Icon>);
const ActionIcon = () => (<Icon size={20}><path d="M4 12a8 8 0 108-8M4 4v5h5" /></Icon>);
const CheckIcon = () => (<Icon size={20}><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></Icon>);
const ReturnIcon = () => (<Icon size={20}><path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 010 12h-3" /></Icon>);
const ChevronIcon = () => (<Icon size={14} className="text-gray-500"><path d="M6 9l6 6 6-6" /></Icon>);
const PhoneIcon = () => (<Icon size={14} className="text-gray-500"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></Icon>);

/* ---------- helpers ---------- */
const money = (n) => `₹${Number(n).toFixed(2)}`;

const BTN =
  "inline-flex items-center justify-center gap-2 border px-4 py-[9px] text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";
const BTN_OUTLINE = `${BTN} border-[#745BE7] bg-white text-gray-900 hover:bg-[#F1EEFC]`;
const BTN_PRIMARY = `${BTN} border-[#745BE7] bg-[#745BE7] text-white hover:bg-[#5F46CC]`;

const FIELD =
  "w-full border border-gray-200 bg-white px-3.5 py-[11px] text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-[#745BE7] focus:ring-2 focus:ring-[#745BE7]/20";

const Select = ({ children, ...props }) => (
  <div className="relative">
    <select {...props} className={`${FIELD} cursor-pointer appearance-none pr-9`}>{children}</select>
    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"><ChevronIcon /></span>
  </div>
);

const Label = ({ htmlFor, children, optional }) => (
  <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-gray-900">
    {children} {optional && <span className="font-normal text-gray-500">(optional)</span>}
  </label>
);

const Card = ({ title, subtitle, count, children, className = "" }) => (
  <section className={`border border-gray-200 bg-white ${className}`}>
    <div className="flex items-start justify-between gap-3 border-b border-gray-200 px-4 py-4 sm:px-6">
      <div>
        <h2 className="m-0 text-base font-semibold text-gray-900">{title}</h2>
        {subtitle && <p className="m-0 mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      {count !== undefined && (
        <span className="bg-[#F1EEFC] px-2.5 py-1 text-xs font-semibold text-[#745BE7]">{count}</span>
      )}
    </div>
    {children}
  </section>
);

const STATUS_STYLE = {
  Open: "bg-amber-50 text-amber-700",
  "Action taken": "bg-[#F1EEFC] text-[#745BE7]",
  Resolved: "bg-green-50 text-green-700",
  "Marked RTO": "bg-gray-100 text-gray-700",
};

const Stat = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 bg-white px-5 py-5 sm:px-6">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F1EEFC]">{icon}</div>
    <div>
      <div className="text-xs font-medium uppercase tracking-wider text-gray-500">{label}</div>
      <div className="mt-0.5 text-2xl font-bold text-gray-900">{value}</div>
    </div>
  </div>
);

/* ---------- defaults ---------- */
const ACTIONS = [
  "Re-attempt delivery",
  "Reschedule to a date",
  "Change address / phone",
  "Return to origin (RTO)",
  "Cancel shipment",
];
const REASONS = [
  "Customer not available",
  "Customer refused delivery",
  "Incorrect or incomplete address",
  "Phone unreachable",
  "Customer requested future date",
  "Payment not ready (COD)",
  "Office/premises closed",
  "Out of delivery area",
];

const DEFAULT_NDRS = [
  {
    id: "ndr-1", barcode: "JI604528797IN", attempt: 1, status: "Open",
    customer: "Shubham", city: "Prayagraj", phone: "8303925894",
    reason: "Office/premises closed",
  },
];
const DEFAULT_SHIPMENTS = ["JI604528797IN", "JI604528196IN", "JI604528182IN"];

/* ---------- queue item ---------- */
function NdrItem({ item, onSaveAction, onResolve }) {
  const [action, setAction] = useState(ACTIONS[0]);
  const [date, setDate] = useState("");
  const [remarks, setRemarks] = useState("");
  const closed = item.status === "Resolved" || item.status === "Marked RTO";

  return (
    <li className="px-4 py-5 sm:px-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-['JetBrains_Mono',monospace] text-[15px] font-semibold text-gray-900">
              {item.barcode}
            </span>
            <span className="text-xs text-gray-500">Attempt {item.attempt}</span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
            <span className="text-gray-900">{item.customer}</span>
            <span>{item.city}</span>
            <span className="inline-flex items-center gap-1.5"><PhoneIcon />{item.phone}</span>
          </div>
        </div>
        <span className={`shrink-0 px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[item.status]}`}>
          {item.status}
        </span>
      </div>

      <p className="m-0 mt-3 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900">
        <span className="text-gray-500">Reason: </span>{item.reason}
      </p>

      {!closed && (
        <div className="mt-4 grid gap-3">
          <div className="grid gap-3 sm:grid-cols-[1fr_190px]">
            <Select aria-label="Action" value={action} onChange={(e) => setAction(e.target.value)}>
              {ACTIONS.map((a) => <option key={a}>{a}</option>)}
            </Select>
            <input
              type="date" aria-label="Re-attempt date" value={date}
              onChange={(e) => setDate(e.target.value)} className={FIELD}
            />
          </div>
          <input
            aria-label="Remarks" value={remarks} onChange={(e) => setRemarks(e.target.value)}
            placeholder="Remarks (new address, instructions…)" className={FIELD}
          />
          <div className="flex flex-wrap gap-3">
            <button type="button" className={`${BTN_PRIMARY} flex-1 sm:flex-none`}
              onClick={() => onSaveAction?.(item.id, { action, date, remarks })}>
              Save action
            </button>
            <button type="button" className={`${BTN_OUTLINE} flex-1 sm:flex-none`}
              onClick={() => onResolve?.(item.id)}>
              Mark resolved
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

/* ---------- component ---------- */
export default function NdrRto({
  ndrs = DEFAULT_NDRS,
  shipments = DEFAULT_SHIPMENTS,
  walletBalance = 16.55,
  remittance = 0,
  userName = "twm",
  userInitials = "TW",
  onLogNdr, onSaveAction, onResolve,
}) {
  const [shipment, setShipment] = useState("");
  const [reason, setReason] = useState(REASONS[0]);
  const [response, setResponse] = useState("");

  const count = (s) => ndrs.filter((n) => n.status === s).length;

  const submit = (e) => {
    e.preventDefault();
    if (!shipment) return;
    onLogNdr?.({ shipment, reason, response: response.trim() });
    setShipment(""); setReason(REASONS[0]); setResponse("");
  };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-gray-900 [&_*]:!rounded-none">
      <style>{FONT_IMPORT}</style>

      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
        <h1 className="m-0 flex items-center gap-2 text-[22px] font-bold text-gray-900">
          NDR & RTO <InfoIcon />
        </h1>
        <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
          <div className="flex w-full items-center gap-2.5 border border-gray-200 px-3.5 py-2 text-xs text-gray-500 sm:w-auto">
            <RupeeIcon />
            <span>Shipping wallet</span>
            <strong className="text-sm font-semibold text-gray-900">{money(walletBalance)}</strong>
            <button type="button" aria-label="Add funds" className="flex"><PlusIcon /></button>
            <button type="button" aria-label="Refresh balance" className="flex"><RefreshIcon /></button>
          </div>
          <div className="flex flex-1 items-center justify-between gap-2.5 border border-gray-200 px-3.5 py-2 text-xs text-gray-500 sm:flex-none sm:justify-start">
            <span>Available remittance</span>
            <strong className="text-sm font-semibold text-gray-900">{money(remittance)}</strong>
          </div>
          <div className="flex shrink-0 items-center gap-2.5 border border-gray-200 px-3.5 py-2">
            <div className="flex h-[26px] w-[26px] items-center justify-center bg-[#F1EEFC] text-[10px] font-bold text-[#745BE7]">
              {userInitials}
            </div>
            <span className="text-sm font-medium text-gray-900">{userName}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 pb-14 pt-7 sm:px-10">
        {/* Stats */}
        <div className="grid grid-cols-1 gap-px border border-gray-200 bg-gray-200 min-[480px]:grid-cols-2 lg:grid-cols-4">
          <Stat icon={<AlertIcon />} label="Open NDRs" value={count("Open")} />
          <Stat icon={<ActionIcon />} label="Action taken" value={count("Action taken")} />
          <Stat icon={<CheckIcon />} label="Resolved" value={count("Resolved")} />
          <Stat icon={<ReturnIcon />} label="Marked RTO" value={count("Marked RTO")} />
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
          {/* Queue — right side on desktop */}
          <Card title="NDR & RTO queue" count={ndrs.length} className="lg:order-2">
            {ndrs.length === 0 ? (
              <p className="m-0 px-4 py-6 text-sm text-gray-500 sm:px-6">No NDRs in the queue.</p>
            ) : (
              <ul className="m-0 list-none divide-y divide-gray-200 p-0">
                {ndrs.map((n) => (
                  <NdrItem key={n.id} item={n} onSaveAction={onSaveAction} onResolve={onResolve} />
                ))}
              </ul>
            )}
          </Card>

          {/* Log a non-delivery */}
          <Card title="Log a non-delivery" subtitle="Record what the delivery staff reported so you can act on it." className="lg:order-1">
            <form onSubmit={submit} className="grid gap-4 px-4 py-5 sm:px-6">
              <div>
                <Label htmlFor="ndr-shipment">Shipment</Label>
                <Select id="ndr-shipment" value={shipment} onChange={(e) => setShipment(e.target.value)}>
                  <option value="">Select a booked shipment</option>
                  {shipments.map((s) => <option key={s}>{s}</option>)}
                </Select>
              </div>
              <div>
                <Label htmlFor="ndr-reason">Reason</Label>
                <Select id="ndr-reason" value={reason} onChange={(e) => setReason(e.target.value)}>
                  {REASONS.map((r) => <option key={r}>{r}</option>)}
                </Select>
              </div>
              <div>
                <Label htmlFor="ndr-response" optional>Customer response</Label>
                <textarea
                  id="ndr-response" rows={3} value={response} onChange={(e) => setResponse(e.target.value)}
                  placeholder="What the buyer said when you called" className={`${FIELD} resize-y`}
                />
              </div>
              <button type="submit" disabled={!shipment} className={`${BTN_PRIMARY} w-full sm:w-auto sm:justify-self-start`}>
                Log NDR
              </button>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
}