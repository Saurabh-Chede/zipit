import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  Info,
  Eye,
  X,
  Check,
  Mail,
  MessageCircle,
  MessageSquare,
  AlertCircle,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- static data (module scope) ---------- */

const CHANNELS = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    icon: MessageCircle,
    title: "WhatsApp communication",
    text: "Send real-time order updates to your buyers on WhatsApp. Keep customers informed, reduce “where is my order” calls and improve post-purchase satisfaction.",
  },
  {
    key: "email",
    label: "Email",
    icon: Mail,
    title: "Email communication",
    text: "Send order updates to your buyers by email so they always have a record of where their order is.",
  },
  {
    key: "sms",
    label: "SMS",
    icon: MessageSquare,
    title: "SMS communication",
    text: "Send short order updates to your buyers by SMS, even when they are offline or don’t use WhatsApp.",
  },
];

const EVENTS = [
  { key: "placed", label: "Order Placed", message: "Hi {name}, thanks for your order {order}. We’ve received it and will ship it soon." },
  { key: "dispatched", label: "Order Dispatched", message: "Good news {name}! Your order {order} has been dispatched." },
  { key: "pickedUp", label: "Picked Up", message: "Your order {order} has been picked up by our courier partner." },
  { key: "inTransit", label: "In Transit", message: "Your order {order} is in transit and moving towards your city." },
  { key: "outForDelivery", label: "Out For Delivery", message: "Your order {order} is out for delivery today. Our agent will reach you soon." },
  { key: "delayed", label: "Delivery Delayed", message: "Sorry {name}, your order {order} is delayed. We’re working to deliver it as soon as possible." },
  { key: "delivered", label: "Delivered", message: "Your order {order} has been delivered. Thank you for shopping with us!" },
  { key: "failed", label: "Delivery Attempt Failed", message: "We couldn’t deliver your order {order}. Please keep your phone handy for the next attempt." },
  { key: "returnInitiated", label: "Return Initiated", message: "A return has been initiated for your order {order}. We’ll keep you updated." },
  { key: "codConfirmation", label: "COD Confirmation", message: "Please confirm your cash on delivery order {order} by replying YES." },
];

const makeChannel = (enabled = false) => ({
  enabled,
  events: Object.fromEntries(EVENTS.map((e) => [e.key, false])),
});

const DEFAULT_SETTINGS = {
  whatsapp: makeChannel(),
  email: makeChannel(),
  sms: makeChannel(),
};

const fill = (message) => message.replaceAll("{name}", "Customer").replaceAll("{order}", "#1001");

/* ---------- small components ---------- */

function Header({ title }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
      <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
        {title} <Info size={15} className="text-slate-400" />
      </h1>
    </header>
  );
}

const Toggle = memo(function Toggle({ checked, onChange, label, disabled }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      style={checked ? { backgroundColor: BRAND, borderColor: BRAND } : undefined}
      className={`relative h-[22px] w-10 shrink-0 border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-40 ${
        checked ? "" : "border-slate-300 bg-slate-200"
      }`}
    >
      <span className={`absolute top-[2px] h-4 w-4 bg-white transition-all ${checked ? "left-[20px]" : "left-[2px]"}`} />
    </button>
  );
});

const EventRow = memo(function EventRow({ event, on, disabled, onToggle, onPreview }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-6 border-b border-slate-200 px-4 py-3.5 last:border-0 sm:px-6">
      <span className={`text-sm ${disabled ? "text-slate-500" : "text-slate-900"}`}>{event.label}</span>

      <button
        type="button"
        onClick={() => onPreview(event.key)}
        aria-label={`Preview ${event.label} message`}
        className="flex h-8 w-8 items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-[#745BE7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
      >
        <Eye size={17} />
      </button>

      <Toggle checked={on} disabled={disabled} onChange={() => onToggle(event.key)} label={`${event.label} updates`} />
    </li>
  );
});

function PreviewDialog({ channel, event, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();

    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);

    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const text = fill(event.message);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${event.label} preview`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md border border-slate-200 bg-white"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">{event.label}</h3>
            <p className="mt-0.5 text-xs text-slate-500">Sample {channel.label} preview</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="p-1.5 text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="bg-slate-50 p-5">
          {channel.key === "whatsapp" && (
            <div className="max-w-[85%] border border-slate-200 bg-white p-3 text-sm text-slate-900">
              {text}
              <div className="mt-1 text-right text-[10px] text-slate-400">10:24 AM</div>
            </div>
          )}

          {channel.key === "email" && (
            <div className="border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-4 py-2.5 text-xs text-slate-500">
                Subject: <span className="font-medium text-slate-900">{event.label} · Order #1001</span>
              </div>
              <div className="space-y-3 p-4 text-sm text-slate-900">
                <p className="m-0">{text}</p>
                <p className="m-0 text-slate-500">Zipit Logistics</p>
              </div>
            </div>
          )}

          {channel.key === "sms" && (
            <div className="border border-slate-200 bg-white p-3 text-sm text-slate-900">
              {text}
              <div className="mt-1 text-right text-[10px] text-slate-400">{text.length} characters</div>
            </div>
          )}
        </div>

        <p className="m-0 border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          This is a sample. The final wording may differ slightly.
        </p>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function CustomerNotifications({ settings: initial = DEFAULT_SETTINGS, onChange }) {
  const [settings, setSettings] = useState(initial);
  const [tab, setTab] = useState("whatsapp");
  const [preview, setPreview] = useState(null); // event key
  const [error, setError] = useState(null);

  const channel = CHANNELS.find((c) => c.key === tab);
  const current = settings[tab];

  const onCount = useMemo(() => EVENTS.filter((e) => current.events[e.key]).length, [current]);

  /* optimistic update; roll back if the save fails */
  const commit = useCallback(
    async (channelKey, next) => {
      const previous = settings[channelKey];

      setSettings((s) => ({ ...s, [channelKey]: next }));
      setError(null);

      try {
        await onChange?.(channelKey, next);
      } catch {
        setSettings((s) => ({ ...s, [channelKey]: previous }));
        setError("Couldn’t save your change. Please try again.");
      }
    },
    [settings, onChange]
  );

  const toggleChannel = () => commit(tab, { ...current, enabled: !current.enabled });

  const toggleEvent = useCallback(
    (key) => commit(tab, { ...current, events: { ...current.events, [key]: !current.events[key] } }),
    [commit, tab, current]
  );

  const setAll = (value) =>
    commit(tab, { ...current, events: Object.fromEntries(EVENTS.map((e) => [e.key, value])) });

  const openPreview = useCallback((key) => setPreview(key), []);
  const closePreview = useCallback(() => setPreview(null), []);

  const previewEvent = EVENTS.find((e) => e.key === preview);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-notify, .zipit-notify * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
        .zipit-notify .no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
        .zipit-notify .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="zipit-notify min-h-screen w-full bg-slate-50 text-left">
        <Header title="Customer notifications" />

        <main className="w-full space-y-5 p-4 sm:p-6">
          {/* intro */}
          <section className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border border-slate-200 bg-white p-4 sm:p-6">
            <div className="min-w-0">
              <span style={{ color: BRAND }} className="text-xs font-semibold uppercase tracking-wider">
                Customer communication
              </span>
              <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Keep your buyers updated at every step.</h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500">
                Send timely updates from order confirmation to delivery, so buyers always know where their order is.
              </p>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
              {["Automatic updates", "Fewer support calls"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check size={16} style={{ color: BRAND }} /> {t}
                </li>
              ))}
            </ul>
          </section>

          {/* channel tabs */}
          <div role="tablist" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-slate-200">
            {CHANNELS.map(({ key, label, icon: Icon }) => {
              const active = tab === key;

              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(key)}
                  style={active ? { color: BRAND, borderColor: BRAND } : undefined}
                  className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    active ? "" : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon size={16} />
                  {label}
                  {settings[key].enabled && (
                    <span aria-label="On" style={{ backgroundColor: BRAND }} className="h-1.5 w-1.5" />
                  )}
                </button>
              );
            })}
          </div>

          {error && (
            <p role="alert" className="flex items-center gap-2 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle size={16} /> {error}
            </p>
          )}

          {/* channel switch */}
          <section className="flex flex-wrap items-start justify-between gap-4 border border-slate-200 bg-white p-4 sm:p-6">
            <div className="min-w-0 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-lg font-semibold text-slate-900">{channel.title}</h2>
                <Toggle checked={current.enabled} onChange={toggleChannel} label={`${channel.label} communication`} />
                <span
                  className={`text-xs font-semibold ${current.enabled ? "" : "text-slate-500"}`}
                  style={current.enabled ? { color: BRAND } : undefined}
                >
                  {current.enabled ? "On" : "Off"}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{channel.text}</p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setAll(true)}
                disabled={!current.enabled}
                className="border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Enable all
              </button>
              <button
                type="button"
                onClick={() => setAll(false)}
                disabled={!current.enabled}
                className="border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Disable all
              </button>
            </div>
          </section>

          {/* shipment updates */}
          <section className="border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-4 sm:px-6">
              <p className="m-0 text-sm text-slate-600">
                Select the shipment updates your customers receive on {channel.label}.
              </p>
              <span className="text-xs font-medium text-slate-500">
                {onCount} of {EVENTS.length} updates on
              </span>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-6 bg-slate-100 px-4 py-3 text-xs font-medium text-slate-600 sm:px-6">
              <span>Status</span>
              <span className="w-8 text-center">Preview</span>
              <span className="w-10 text-center">Action</span>
            </div>

            <ul className={current.enabled ? "" : "bg-slate-50/60"}>
              {EVENTS.map((event) => (
                <EventRow
                  key={event.key}
                  event={event}
                  on={current.events[event.key]}
                  disabled={!current.enabled}
                  onToggle={toggleEvent}
                  onPreview={openPreview}
                />
              ))}
            </ul>

            {!current.enabled && (
              <p className="m-0 border-t border-slate-200 px-4 py-3 text-xs text-slate-500 sm:px-6">
                Turn on {channel.label} communication above to start sending the selected updates.
              </p>
            )}
          </section>
        </main>

        {previewEvent && <PreviewDialog channel={channel} event={previewEvent} onClose={closePreview} />}
      </div>
    </>
  );
}