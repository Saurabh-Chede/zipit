import React, { useState } from "react";

/* Tailwind CSS only — brand colour #745BE7 (hover #5F46CC, soft #F1EEFC).
   The <style> below only loads the Inter / JetBrains Mono web fonts;
   all layout and styling is Tailwind utility classes. Square corners are
   forced on the root with [&_*]:!rounded-none. */

const BRAND = "#745BE7";

const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const GST_RE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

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
const InfoIcon = () => (
  <Icon size={15}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 11v5M12 8h.01" />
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
const CheckCircleIcon = ({ stroke = "#067647" }) => (
  <Icon size={15} stroke={stroke}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M8 12l3 3 5-6" />
  </Icon>
);
const ShieldIcon = () => (
  <Icon size={18}>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
    <path d="M8.5 12l2.5 2.5L15.5 10" />
  </Icon>
);

const money = (n) => `₹${Number(n).toFixed(2)}`;

const REASONS = [
  "Verification requires verified identity for bulk contract bookings.",
  "COD settlements are paid only to a verified account.",
  "GST lets us raise tax-compliant invoices.",
];

/* ---------- small building blocks ---------- */
const Pill = ({ children }) => (
  <div className="flex items-center gap-2.5 border border-gray-200 px-3.5 py-2 text-xs text-gray-500">
    {children}
  </div>
);

const MONO = "font-['JetBrains_Mono',monospace] tracking-[0.04em]";

const inputCls = (error, mono) =>
  [
    "w-full border bg-white px-3.5 py-[11px] text-sm text-[#111] outline-none transition",
    "placeholder:text-[#A1A1AA]",
    "focus:border-[#745BE7] focus:ring-[3px] focus:ring-[#745BE7]/15",
    "read-only:cursor-default read-only:bg-gray-50 read-only:focus:border-gray-200 read-only:focus:ring-0",
    error ? "border-[#D92D20]" : "border-gray-200",
    mono ? MONO : "",
  ].join(" ");

const FieldWrap = ({ children }) => (
  <div className="mb-5 flex min-w-0 flex-col gap-2">{children}</div>
);
const Label = ({ htmlFor, children }) => (
  <label
    htmlFor={htmlFor}
    className="flex items-center gap-1.5 text-sm font-medium text-[#111]"
  >
    {children}
  </label>
);
const ErrorText = ({ children }) => (
  <p className="m-0 text-xs text-[#D92D20]">{children}</p>
);

/* ---------- component ---------- */
export default function KycVerification({
  initial = { name: "lokesh makwane", pan: "CMIPM8540F", gst: "" },
  verified = true,
  verifiedAt = "16/9/2026, 9:09:05 pm",
  walletBalance = 16.55,
  remittance = 0,
  userName = "twm",
  userInitials = "TW",
  onSubmit,
}) {
  const [name, setName] = useState(initial.name);
  const [pan, setPan] = useState(initial.pan);
  const [gst, setGst] = useState(initial.gst);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Enter your full legal name as on PAN.";
    if (!PAN_RE.test(pan))
      e.pan = "Enter a valid 10-character PAN (e.g. ABCDE1234F).";
    if (gst && !GST_RE.test(gst)) e.gst = "Enter a valid 15-character GSTIN.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (verified || !validate()) return;
    setSubmitting(true);
    try {
      await onSubmit?.({ name: name.trim(), pan, gst });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-[#111] [&_*]:!rounded-none">
      <style>{FONT_IMPORT}</style>

      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
        <h1 className="m-0 flex items-center gap-2 text-[22px] font-bold text-[#111]">
          KYC verification <InfoIcon />
        </h1>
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
      <main className="mx-auto grid max-w-[1040px] grid-cols-1 items-start gap-6 px-5 pb-14 pt-8 sm:px-10 min-[901px]:grid-cols-[minmax(0,1fr)_320px]">
        {/* Form card */}
        <section className="border border-gray-200 bg-white">
          <div className="flex items-start justify-between gap-4 border-b border-gray-200 px-7 py-[22px]">
            <div>
              <h2 className="m-0 mb-1 text-lg font-semibold text-[#111]">
                Business identity
              </h2>
              <p className="m-0 text-sm text-gray-500">
                Instant online check — no documents to upload.
              </p>
            </div>
            {verified ? (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#ECFDF3] px-2.5 py-[5px] text-xs font-semibold text-[#067647]">
                <CheckCircleIcon /> Verified
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#F1EEFC] px-2.5 py-[5px] text-xs font-semibold text-[#745BE7]">
                Not verified
              </span>
            )}
          </div>

          <form
            className="px-7 pb-7 pt-6"
            onSubmit={handleSubmit}
            noValidate
          >
            <FieldWrap>
              <Label htmlFor="kv-name">
                Full legal name (as on PAN)
                <span className="text-[#D92D20]">*</span> <InfoIcon />
              </Label>
              <input
                id="kv-name"
                className={inputCls(errors.name)}
                value={name}
                readOnly={verified}
                placeholder="e.g. Rahul Sharma"
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <ErrorText>{errors.name}</ErrorText>}
            </FieldWrap>

            <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
              <FieldWrap>
                <Label htmlFor="kv-pan">
                  PAN number<span className="text-[#D92D20]">*</span>{" "}
                  <InfoIcon />
                </Label>
                <input
                  id="kv-pan"
                  className={inputCls(errors.pan, true)}
                  value={pan}
                  readOnly={verified}
                  maxLength={10}
                  placeholder="ABCDE1234F"
                  onChange={(e) => setPan(e.target.value.toUpperCase())}
                />
                {errors.pan && <ErrorText>{errors.pan}</ErrorText>}
              </FieldWrap>

              <FieldWrap>
                <Label htmlFor="kv-gst">
                  GST number{" "}
                  <span className="font-normal text-gray-500">(optional)</span>
                </Label>
                <input
                  id="kv-gst"
                  className={inputCls(errors.gst, true)}
                  value={gst}
                  readOnly={verified}
                  maxLength={15}
                  placeholder="27ABCDE1234F1Z5"
                  onChange={(e) => setGst(e.target.value.toUpperCase())}
                />
                {errors.gst && <ErrorText>{errors.gst}</ErrorText>}
              </FieldWrap>
            </div>

            {verified ? (
              <div className="flex items-center gap-2.5 border border-[#D1FADF] bg-[#F6FEF9] px-4 py-3.5 text-sm text-[#067647]">
                <CheckCircleIcon /> Verified on {verifiedAt}
              </div>
            ) : (
              <div className="mt-1 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting || !name.trim() || !pan}
                  className="inline-flex items-center gap-2 bg-[#745BE7] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5F46CC] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#745BE7]"
                >
                  {submitting ? "Verifying…" : "Verify now"}
                </button>
              </div>
            )}
          </form>
        </section>

        {/* Why KYC */}
        <aside className="border border-gray-200 bg-white px-6 py-[22px]">
          <h2 className="m-0 mb-4 text-base font-semibold text-[#111]">
            Why KYC?
          </h2>
          <ul className="m-0 flex list-none flex-col p-0">
            {REASONS.map((r) => (
              <li
                key={r}
                className="flex gap-3 border-t border-gray-200 py-3.5 text-sm leading-[1.55] text-gray-500 first:border-t-0 first:pt-0 last:pb-0"
              >
                <span className="mt-0.5 shrink-0">
                  <ShieldIcon />
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </div>
  );
}