import React, { useState } from "react";

const BRAND = "#745BE7";

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

.sp-root {
  --brand: ${BRAND};
  --brand-soft: #F1EEFC;
  --border: #E3E0F0;
  --muted: #6B7280;
  --ink: #111111;
  --bg: #FFFFFF;
  font-family: 'Inter', sans-serif;
  color: var(--ink);
  background: var(--bg);
  min-height: 100vh;
}
.sp-root *, .sp-root *::before, .sp-root *::after {
  box-sizing: border-box;
  border-radius: 0 !important;
  font-family: inherit;
}

/* Header */
.sp-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 40px; border-bottom: 1px solid var(--border); flex-wrap: wrap; gap: 12px;
}
.sp-title { display: flex; align-items: center; gap: 8px; font-size: 22px; font-weight: 700; margin: 0; color: var(--ink); }
.sp-header-right { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.sp-pill {
  display: flex; align-items: center; gap: 10px; padding: 8px 14px;
  border: 1px solid var(--border); font-size: 12px; color: var(--muted); background: #fff;
}
.sp-pill strong { font-size: 14px; font-weight: 600; color: var(--ink); }
.sp-pill button { background: none; border: 0; padding: 0; cursor: pointer; color: var(--brand); display: flex; }
.sp-avatar {
  width: 26px; height: 26px; background: var(--brand-soft); color: var(--brand);
  font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center;
}
.sp-user { font-size: 14px; font-weight: 500; color: var(--ink); }

/* Layout */
.sp-main { max-width: 1240px; margin: 0 auto; padding: 32px 40px 48px; display: flex; flex-direction: column; gap: 24px; }
.sp-grid { display: grid; grid-template-columns: 1fr 400px; gap: 24px; }
@media (max-width: 960px) { .sp-grid { grid-template-columns: 1fr; } .sp-main, .sp-header { padding-left: 20px; padding-right: 20px; } }

.sp-card { border: 1px solid var(--border); padding: 24px; background: #fff; }
.sp-card-title { display: flex; align-items: center; gap: 10px; font-size: 17px; font-weight: 600; margin: 0 0 4px; color: var(--ink); }
.sp-card-sub { margin: 0 0 22px; font-size: 14px; color: var(--muted); }

/* Form */
.sp-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
@media (max-width: 600px) { .sp-row { grid-template-columns: 1fr; } }
.sp-field { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
.sp-row .sp-field { margin-bottom: 0; }
.sp-label { display: flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 500; color: var(--ink); }
.sp-label svg { stroke: var(--brand); }
.sp-req { color: #D92D20; }
.sp-input, .sp-select, .sp-textarea {
  width: 100%; border: 1px solid var(--border); background: #fff; padding: 11px 14px;
  font-size: 14px; color: var(--ink); outline: none; transition: border-color .15s, box-shadow .15s;
}
.sp-input::placeholder, .sp-textarea::placeholder { color: #A29FB5; }
.sp-input:focus, .sp-select:focus, .sp-textarea:focus { border-color: var(--brand); box-shadow: 0 0 0 3px rgba(116, 91, 231, .15); }
.sp-select { appearance: none; cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23745BE7' stroke-width='2'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 14px center; padding-right: 36px; }
.sp-textarea { min-height: 120px; resize: vertical; }

.sp-btn {
  display: inline-flex; align-items: center; gap: 10px; background: var(--brand); color: #fff;
  border: 0; padding: 12px 22px; font-size: 14px; font-weight: 600; cursor: pointer; transition: background .15s, opacity .15s;
}
.sp-btn:hover:not(:disabled) { background: #5F46CC; }
.sp-btn:disabled { opacity: .5; cursor: not-allowed; }

/* Contact */
.sp-contact { display: flex; flex-direction: column; gap: 14px; }
.sp-contact-item { display: flex; gap: 14px; align-items: flex-start; border: 1px solid var(--border); padding: 14px 16px; }
.sp-contact-item svg { flex: none; margin-top: 2px; }
.sp-contact-label { font-size: 14px; font-weight: 600; color: var(--ink); margin-bottom: 4px; }
.sp-contact-text { font-size: 14px; color: var(--muted); line-height: 1.55; }

/* Tickets */
.sp-empty { font-size: 14px; color: var(--muted); margin: 18px 0 0; }
.sp-tickets { list-style: none; padding: 0; margin: 18px 0 0; display: flex; flex-direction: column; gap: 10px; }
.sp-ticket { border: 1px solid var(--border); padding: 14px 16px; display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; }
.sp-ticket-subject { font-size: 14px; font-weight: 600; color: var(--ink); margin-bottom: 4px; }
.sp-ticket-meta { font-size: 13px; color: var(--muted); }
.sp-badge { font-size: 12px; font-weight: 600; background: var(--brand-soft); color: var(--brand); padding: 4px 10px; white-space: nowrap; }

/* FAQ */
.sp-faq-list { display: flex; flex-direction: column; gap: 14px; margin-top: 20px; }
.sp-faq { border: 1px solid var(--border); padding: 16px 20px; }
.sp-faq-q { font-size: 15px; font-weight: 600; color: var(--ink); margin: 0 0 6px; }
.sp-faq-a { font-size: 14px; color: var(--muted); margin: 0; line-height: 1.55; }
`;

/* ---------- icons ---------- */
const Icon = ({ children, size = 18, stroke = BRAND }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={stroke}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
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
const LifebuoyIcon = () => (
  <Icon size={22}>
    <circle cx="12" cy="12" r="9.5" />
    <circle cx="12" cy="12" r="3.5" />
    <path d="M5.2 5.2l4.3 4.3M14.5 14.5l4.3 4.3M18.8 5.2l-4.3 4.3M9.5 14.5l-4.3 4.3" />
  </Icon>
);
const TicketsIcon = () => (
  <Icon size={22}>
    <path d="M4 5h16v11H9l-5 4z" />
    <path d="M8 9h8M8 12h5" />
  </Icon>
);
const MailIcon = () => (
  <Icon size={20}>
    <rect x="3" y="5" width="18" height="14" />
    <path d="M3 7l9 7 9-7" />
  </Icon>
);
const PhoneIcon = () => (
  <Icon size={20}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
  </Icon>
);
const ClockIcon = () => (
  <Icon size={20}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Icon>
);
const SendIcon = () => (
  <Icon size={18} stroke="#fff">
    <path d="M21 3L3 10l7 3 3 7z" />
    <path d="M21 3L10 13" />
  </Icon>
);
const RupeeIcon = () => (
  <Icon size={16}>
    <path d="M7 5h10M7 9h10M7 5c5 0 7 2 7 4s-2 4-7 4l7 6" />
  </Icon>
);
const PlusIcon = () => (
  <Icon size={16}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);
const RefreshIcon = () => (
  <Icon size={16}>
    <path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5" />
  </Icon>
);

/* ---------- data ---------- */
const CATEGORIES = [
  "General question",
  "Pickup & delivery",
  "Tracking",
  "COD & payouts",
  "KYC verification",
  "Billing & wallet",
  "Other",
];

const FAQS = [
  {
    q: "When will my parcel be picked up?",
    a: "Pickups are scheduled for the next working day in your chosen slot (10 AM–1 PM or 1 PM–4 PM). The pickup agent collects from your saved pickup address.",
  },
  {
    q: "Why does my shipment show no tracking yet?",
    a: "Tracking starts once the parcel is physically scanned at the booking office. Until then the order shows as booked / ready to ship.",
  },
  {
    q: "When do I receive my COD amount?",
    a: "COD amounts are settled after delivery. Check the Payouts page for expected payout dates and settlement status.",
  },
  {
    q: "How long does KYC verification take?",
    a: "Verification is usually completed within one working day after you submit Aadhaar and PAN. You can book shipments as soon as it is approved.",
  },
];

/* ---------- component ---------- */
export default function Support({
  walletBalance = 16.55,
  remittance = 0,
  userName = "twm",
  userInitials = "TW",
  onSubmitTicket,
}) {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [reference, setReference] = useState("");
  const [description, setDescription] = useState("");
  const [tickets, setTickets] = useState([]);

  const canSubmit = subject.trim() && description.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    const ticket = {
      id: `TKT-${Date.now().toString().slice(-6)}`,
      subject: subject.trim(),
      category,
      reference: reference.trim(),
      description: description.trim(),
      status: "Open",
      createdAt: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };
    setTickets((prev) => [ticket, ...prev]);
    onSubmitTicket?.(ticket);
    setSubject("");
    setCategory(CATEGORIES[0]);
    setReference("");
    setDescription("");
  };

  return (
    <div className="sp-root">
      <style>{styles}</style>

      {/* Header */}
      <header className="sp-header">
        <h1 className="sp-title">
          Support <InfoIcon />
        </h1>
      </header>

      <main className="sp-main">
        <div className="sp-grid">
          {/* Raise ticket */}
          <section className="sp-card">
            <h2 className="sp-card-title">
              <LifebuoyIcon /> Raise a support ticket
            </h2>
            <p className="sp-card-sub">
              Tell us what you need help with and we will respond on this page.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="sp-row">
                <div className="sp-field">
                  <label className="sp-label" htmlFor="sp-subject">
                    Subject<span className="sp-req">*</span> <InfoIcon />
                  </label>
                  <input
                    id="sp-subject"
                    className="sp-input"
                    placeholder="Short summary"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div className="sp-field">
                  <label className="sp-label" htmlFor="sp-category">
                    Category<span className="sp-req">*</span> <InfoIcon />
                  </label>
                  <select
                    id="sp-category"
                    className="sp-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="sp-field">
                <label className="sp-label" htmlFor="sp-ref">
                  Order / tracking reference (optional) <InfoIcon />
                </label>
                <input
                  id="sp-ref"
                  className="sp-input"
                  placeholder="e.g. JI604523052IN"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                />
              </div>

              <div className="sp-field">
                <label className="sp-label" htmlFor="sp-desc">
                  Describe the issue<span className="sp-req">*</span>{" "}
                  <InfoIcon />
                </label>
                <textarea
                  id="sp-desc"
                  className="sp-textarea"
                  placeholder="Share as much detail as you can…"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <button type="submit" className="sp-btn" disabled={!canSubmit}>
                <SendIcon /> Submit ticket
              </button>
            </form>
          </section>

          {/* Contact us */}
          <aside className="sp-card">
            <h2 className="sp-card-title" style={{ fontSize: 17 }}>
              Contact us
            </h2>
            <p className="sp-card-sub">Other ways to reach the Zipit team.</p>
            <div className="sp-contact">
              <div className="sp-contact-item">
                <MailIcon />
                <div>
                  <div className="sp-contact-label">Email</div>
                  <div className="sp-contact-text">
                    info@zipit.co.in
                    <br />
                    support@zipit.co.in
                  </div>
                </div>
              </div>
              <div className="sp-contact-item">
                <PhoneIcon />
                <div>
                  <div className="sp-contact-label">Phone / WhatsApp</div>
                  <div className="sp-contact-text">
                    +91 74999 78922 (Mon–Sat, 10 AM–7 PM)
                  </div>
                </div>
              </div>
              <div className="sp-contact-item">
                <ClockIcon />
                <div>
                  <div className="sp-contact-label">Response time</div>
                  <div className="sp-contact-text">Within one working day</div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Your tickets */}
        <section className="sp-card">
          <h2 className="sp-card-title">
            <TicketsIcon /> Your tickets
          </h2>
          {tickets.length === 0 ? (
            <p className="sp-empty">
              No tickets yet. Raise one above and it will appear here.
            </p>
          ) : (
            <ul className="sp-tickets">
              {tickets.map((t) => (
                <li key={t.id} className="sp-ticket">
                  <div>
                    <div className="sp-ticket-subject">{t.subject}</div>
                    <div className="sp-ticket-meta">
                      {t.id} · {t.category}
                      {t.reference ? ` · ${t.reference}` : ""} · {t.createdAt}
                    </div>
                  </div>
                  <span className="sp-badge">{t.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* FAQ */}
        <section className="sp-card">
          <h2 className="sp-card-title">Frequently asked questions</h2>
          <div className="sp-faq-list">
            {FAQS.map((f) => (
              <div key={f.q} className="sp-faq">
                <h3 className="sp-faq-q">{f.q}</h3>
                <p className="sp-faq-a">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
