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
const DownloadIcon = () => (<Icon><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></Icon>);

/* ---------- helpers ---------- */
const money = (n, d = 2) =>
  `₹${Number(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: 2 })}`;

const BTN =
  "inline-flex items-center justify-center gap-2 border px-4 py-[9px] text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";
const BTN_OUTLINE = `${BTN} border-[#745BE7] bg-white text-gray-900 hover:bg-[#F1EEFC]`;
const BTN_PRIMARY = `${BTN} border-[#745BE7] bg-[#745BE7] text-white hover:bg-[#5F46CC]`;

const Card = ({ title, subtitle, action, children }) => (
  <section className="flex flex-col border border-gray-200 bg-white">
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-200 px-4 py-4 sm:px-6">
      <div>
        <h2 className="m-0 text-base font-semibold text-gray-900">{title}</h2>
        {subtitle && <p className="m-0 mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      {action}
    </div>
    <div className="flex-1 px-4 py-5 sm:px-6">{children}</div>
  </section>
);

const DateField = ({ label, value, onChange }) => (
  <label className="flex flex-1 items-center gap-2 text-sm text-gray-500">
    {label}
    <input
      type="date" value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full min-w-0 border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-[#745BE7] focus:ring-2 focus:ring-[#745BE7]/20"
    />
  </label>
);

/* ---------- default data ---------- */
const DEFAULT_DATA = {
  wallet: 16.55,
  remittance: 0,
  settled: 20757.07,
  latest: { amount: 1227.77, date: "05 Nov 2026", parcels: 1, utr: "IDFB6309M5319932" },
  topups: [
    { date: "7/11/2026", ref: "RZP pay_TxCHoZQgzoD54J", amount: 50 },
    { date: "14/10/2026", ref: "RZP pay_TnknDryKIs7J6c", amount: 100 },
    { date: "14/10/2026", ref: "RZP pay_Tnkm4QDM0Ua1Vk", amount: 500 },
    { date: "4/10/2026", ref: "RZP pay_Tjuq30Kt3pfexD", amount: 100 },
    { date: "3/10/2026", ref: "RZP pay_TjQVT0KphNPJBD", amount: 1000 },
    { date: "1/10/2026", ref: "RZP pay_Tict2H0NtzooYw", amount: 400 },
    { date: "30/9/2026", ref: "PROMO WELCOME250 pay_TiCNIWHNEF70Ck", amount: 250 },
    { date: "30/9/2026", ref: "RZP pay_TiCNIWHNEF70Ck", amount: 500 },
  ],
  bank: {
    name: "M K WATCH", isDefault: true, bank: "BOB", last4: "3408", ifsc: "BARB0KURLAX",
    type: "Current Account", confirmedName: "M K WATCH",
  },
  ledger: [
    { shipment: "JI604528196IN", amount: 1227.77, date: "2026-11-05", utr: "IDFB6309M5319932", status: "Paid" },
    { shipment: "JI604528182IN", amount: 1227.77, date: "2026-10-20", utr: "IDFB6293M0569029", status: "Paid" },
    { shipment: "JI604527995IN", amount: 1965.02, date: "2026-10-20", utr: "IDFB6293M0569029", status: "Paid" },
    { shipment: "JI604527023IN", amount: 1965.02, date: "2026-10-20", utr: "IDFB6293M0569029", status: "Paid" },
    { shipment: "JI604527010IN", amount: 1227.77, date: "2026-10-20", utr: "IDFB6293M0569029", status: "Paid" },
    { shipment: "JI604526632IN", amount: 1847.06, date: "2026-10-20", utr: "IDFB6293M0569029", status: "Paid" },
    { shipment: "JI604525645IN", amount: 1965.02, date: "2026-10-20", utr: "IDFB6293M0569029", status: "Paid" },
    { shipment: "JI604526439IN", amount: 1227.77, date: "2026-10-10", utr: "IDFB6283M7806850", status: "Paid" },
    { shipment: "JI604526399IN", amount: 1227.77, date: "2026-10-10", utr: "IDFB6283M7806850", status: "Paid" },
    { shipment: "JI604526371IN", amount: 1227.77, date: "2026-10-10", utr: "IDFB6283M7806850", status: "Paid" },
    { shipment: "JI604526368IN", amount: 1965.02, date: "2026-10-10", utr: "IDFB6283M7806850", status: "Paid" },
    { shipment: "JI604526337IN", amount: 1227.77, date: "2026-10-10", utr: "IDFB6283M7806850", status: "Paid" },
    { shipment: "JI604526028IN", amount: 1227.77, date: "2026-10-10", utr: "IDFB6283M7806850", status: "Paid" },
    { shipment: "JI604526014IN", amount: 1227.77, date: "2026-10-10", utr: "IDFB6283M7806850", status: "Paid" },
  ],
};

const QUICK_AMOUNTS = [500, 1000, 2000, 5000];
const TOPUP_PREVIEW = 5;
const LEDGER_PREVIEW = 8;

/* ---------- component ---------- */
export default function Payments({
  data = DEFAULT_DATA,
  userName = "twm",
  userInitials = "TW",
  onPay, onCheckPayments, onWalletStatement, onRemittanceStatement,
  onCodLedger, onDownloadRemittanceReport, onDownloadCsv,
}) {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("2026-10-12");
  const [to, setTo] = useState("2026-11-10");
  const [showAllTopups, setShowAllTopups] = useState(false);
  const [showAllLedger, setShowAllLedger] = useState(false);

  const { latest, bank, topups, ledger } = data;
  const topupRows = showAllTopups ? topups : topups.slice(0, TOPUP_PREVIEW);
  const ledgerRows = showAllLedger ? ledger : ledger.slice(0, LEDGER_PREVIEW);
  const range = { from, to };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-gray-900 [&_*]:!rounded-none">
      <style>{FONT_IMPORT}</style>

      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
        <h1 className="m-0 flex items-center gap-2 text-[22px] font-bold text-gray-900">
          Payments <InfoIcon />
        </h1>
      </header>

      <main className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 pb-14 pt-7 sm:px-10">
        {/* Summary */}
        <div className="grid gap-px border border-gray-200 bg-gray-200 sm:grid-cols-2">
          <div className="bg-white px-6 py-5">
            <div className="text-xs font-medium uppercase tracking-wider text-gray-500">Settled to bank</div>
            <div className="mt-1 text-2xl font-bold text-gray-900">{money(data.settled)}</div>
          </div>
          <div className="bg-white px-6 py-5">
            <div className="text-xs font-medium uppercase tracking-wider text-gray-500">Latest remittance paid</div>
            <div className="mt-1 text-2xl font-bold text-gray-900">{money(latest.amount)}</div>
            <div className="mt-1 text-xs text-gray-500">
              {latest.date} · {latest.parcels} parcels · UTR{" "}
              <span className="break-all font-['JetBrains_Mono',monospace]">{latest.utr}</span>
            </div>
          </div>
        </div>

        {/* Add money | Reports + Bank */}
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <Card title="Add money to shipping wallet" subtitle="Pay securely by UPI, card or netbanking.">
            <label htmlFor="pm-amount" className="mb-2 block text-sm font-medium text-gray-900">Amount (₹)</label>
            <input
              id="pm-amount" type="number" min="1" inputMode="numeric" value={amount}
              onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount"
              className="w-full border border-gray-200 bg-white px-3.5 py-[11px] text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#745BE7] focus:ring-2 focus:ring-[#745BE7]/20"
            />
            <div className="mt-3 grid grid-cols-4 gap-2 sm:flex sm:flex-wrap">
              {QUICK_AMOUNTS.map((a) => (
                <button
                  key={a} type="button" onClick={() => setAmount(String(a))}
                  className={`border px-2 py-1.5 text-[13px] sm:px-3.5 font-medium transition-colors ${
                    Number(amount) === a
                      ? "border-[#745BE7] bg-[#F1EEFC] text-[#745BE7]"
                      : "border-gray-200 text-gray-900 hover:border-[#745BE7]"
                  }`}
                >
                  {money(a, 0)}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" disabled={!(Number(amount) > 0)} className={`${BTN_PRIMARY} flex-1 sm:flex-none`} onClick={() => onPay?.(Number(amount))}>
                Pay & add money
              </button>
              <button type="button" className={`${BTN_OUTLINE} flex-1 sm:flex-none`} onClick={onCheckPayments}>
                <RefreshIcon /> Check payments
              </button>
            </div>

            <div className="mt-5 border-t border-gray-200 pt-4">
              <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">Recent top-ups</div>
              <ul className="m-0 list-none divide-y divide-gray-200 p-0">
                {topupRows.map((t) => (
                  <li key={t.date + t.ref} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                    <span className="min-w-0 truncate text-gray-500">
                      <span className="text-gray-900">{t.date}</span> · {t.ref}
                    </span>
                    <strong className="shrink-0 font-semibold text-gray-900">{money(t.amount, 0)}</strong>
                  </li>
                ))}
              </ul>
              {topups.length > TOPUP_PREVIEW && (
                <button
                  type="button" onClick={() => setShowAllTopups((v) => !v)}
                  className="mt-2 text-[13px] font-semibold text-[#745BE7] hover:underline"
                >
                  {showAllTopups ? "Show less" : `View all ${topups.length}`}
                </button>
              )}
            </div>
          </Card>

          <div className="flex flex-col gap-6">
            <Card title="Statements & reports">
              <div className="flex flex-col gap-3 sm:flex-row">
                <DateField label="From" value={from} onChange={setFrom} />
                <DateField label="To" value={to} onChange={setTo} />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap">
                <button type="button" className={BTN_OUTLINE} onClick={() => onWalletStatement?.(range)}>Wallet statement</button>
                <button type="button" className={BTN_OUTLINE} onClick={() => onRemittanceStatement?.(range)}>Remittance statement</button>
                <button type="button" className={BTN_OUTLINE} onClick={() => onCodLedger?.(range)}>COD ledger</button>
                <button type="button" className={BTN_PRIMARY} onClick={() => onDownloadRemittanceReport?.(range)}>
                  <DownloadIcon /> Remittance report
                </button>
              </div>
            </Card>

            <Card
              title="Settlement bank account"
              subtitle="Added once for security. Contact support@zipit.co.in to change it."
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-[15px] font-semibold text-gray-900">{bank.name}</span>
                    {bank.isDefault && (
                      <span className="bg-[#F1EEFC] px-2 py-0.5 text-xs font-semibold text-[#745BE7]">Default</span>
                    )}
                  </div>
                  <div className="mt-1 text-sm text-gray-500">
                    {bank.bank} · ****{bank.last4} ·{" "}
                    <span className="font-['JetBrains_Mono',monospace] text-[13px]">{bank.ifsc}</span>
                  </div>
                  <div className="mt-0.5 text-sm text-gray-500">{bank.type} · Verified</div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Remittance ledger */}
        <Card
          title="Remittance ledger"
          subtitle="Available at 12:00 noon, two days after delivery, less the 1.7% COD fee and Pay Later dues."
          action={
            <button type="button" className={BTN_OUTLINE} onClick={onDownloadCsv}>
              <DownloadIcon /> Download CSV
            </button>
          }
        >
          {/* Mobile: stacked list */}
          <ul className="m-0 list-none divide-y divide-gray-200 p-0 md:hidden">
            {ledgerRows.map((r) => (
              <li key={r.shipment} className="py-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-gray-900">{r.shipment}</span>
                  <strong className="text-sm font-semibold text-gray-900">{money(r.amount)}</strong>
                </div>
                <div className="mt-1 flex items-center justify-between gap-3 text-xs text-gray-500">
                  <span className="min-w-0 break-all">
                    <span className="text-gray-900">{r.date}</span> ·{" "}
                    <span className="font-['JetBrains_Mono',monospace]">{r.utr}</span>
                  </span>
                  <span className="shrink-0 text-gray-900">{r.status}</span>
                </div>
              </li>
            ))}
          </ul>

          {/* Tablet / desktop: table */}
          <div className="hidden md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <th className="py-3 pr-4 font-semibold">Shipment</th>
                  <th className="py-3 pr-4 font-semibold">Amount</th>
                  <th className="py-3 pr-4 font-semibold">Paid / Expected</th>
                  <th className="py-3 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {ledgerRows.map((r) => (
                  <tr key={r.shipment}>
                    <td className="py-3 pr-4 font-medium text-gray-900">{r.shipment}</td>
                    <td className="py-3 pr-4 font-semibold text-gray-900">{money(r.amount)}</td>
                    <td className="py-3 pr-4 text-gray-500">
                      <span className="text-gray-900">{r.date}</span> ·{" "}
                      <span className="font-['JetBrains_Mono',monospace] text-xs">{r.utr}</span>
                    </td>
                    <td className="py-3 text-right text-gray-900">{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {ledger.length > LEDGER_PREVIEW && (
            <button
              type="button" onClick={() => setShowAllLedger((v) => !v)}
              className="mt-3 text-[13px] font-semibold text-[#745BE7] hover:underline"
            >
              {showAllLedger ? "Show less" : `View all ${ledger.length} shipments`}
            </button>
          )}
        </Card>
      </main>
    </div>
  );
}