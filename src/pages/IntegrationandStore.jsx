import { memo, useMemo, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  Info,
  ArrowLeft,
  Store,
  ShoppingCart,
  Code2,
  KeyRound,
  Copy,
  Check,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Link2,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- static data (module scope) ---------- */

const DEFAULT_BASE_URL = "https://zipit.co.in/api/public/v1";

const PLATFORMS = [
  { key: "shopify", name: "Shopify", icon: Store, text: "Sync orders from your Shopify store automatically." },
  { key: "woocommerce", name: "WooCommerce", icon: ShoppingCart, text: "Bring in orders from your WordPress / WooCommerce shop." },
];

const STEPS = [
  "Create an API key below.",
  "Send the key and the developer guide to your developer.",
  "New website orders appear in Orders. You review and ship them, just like Shopify.",
];

// Sample data: replace with the `stores` prop.
const DEMO_STORES = [
  { id: "s1", name: "My Store", platform: "shopify", domain: "your-store.myshopify.com", lastSynced: Date.now() - 36e5 },
];

const syncFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

const inputBase =
  "w-full border bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1";

const inputState = (error) =>
  error
    ? "border-red-400 focus:border-red-500 focus:ring-red-500"
    : "border-slate-300 focus:border-[#745BE7] focus:ring-[#745BE7]";

/* ---------- helpers ---------- */

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

function generateKey() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);

  return `zk_live_${[...bytes].map((b) => b.toString(16).padStart(2, "0")).join("")}`;
}

const maskKey = (key) => `${key.slice(0, 8)}••••••••${key.slice(-4)}`;

/* ---------- components ---------- */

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

function CopyButton({ text, label = "Copy", className = "" }) {
  const [copied, setCopied] = useState(false);

  const onClick = async () => {
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] ${className}`}
    >
      {copied ? <Check size={14} style={{ color: BRAND }} /> : <Copy size={14} />}
      {copied ? "Copied" : label}
    </button>
  );
}

function CardHeader({ icon: Icon, title, text }) {
  return (
    <div className="flex items-start gap-4 border-b border-slate-200 px-4 py-4 sm:px-6">
      <span style={{ color: BRAND }} className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#745BE7]/10">
        <Icon size={21} strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-500">{text}</p>
      </div>
    </div>
  );
}

const StoreRow = memo(function StoreRow({ store, onManage }) {
  const platform = PLATFORMS.find((p) => p.key === store.platform);
  const Icon = platform?.icon ?? Store;

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 border border-slate-200 p-4">
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-slate-100 text-slate-600">
          <Icon size={19} strokeWidth={1.75} />
        </span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-slate-900">{store.name}</span>
            <span className="bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">Connected</span>
          </div>
          <div className="mt-0.5 truncate text-sm text-slate-600">{store.domain}</div>
          <div className="mt-0.5 text-xs text-slate-500">Last synced {syncFmt.format(store.lastSynced)}</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onManage(store.platform, store.id)}
        className="border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
      >
        Manage
      </button>
    </li>
  );
});

/* ---------- page ---------- */

export default function IntegrationsandStore({
  stores = DEMO_STORES,
  keys: initialKeys = [],
  baseUrl = DEFAULT_BASE_URL,
  onManagePlatform,
  onCreateKey,
  onRevokeKey,
  onDownloadGuide,
  onBack,
}) {
  const [keys, setKeys] = useState(initialKeys);
  const [keyName, setKeyName] = useState("");
  const [keyError, setKeyError] = useState("");
  const [creating, setCreating] = useState(false);
  const [newKey, setNewKey] = useState(null); // full key, shown once
  const [confirmId, setConfirmId] = useState(null);
  const [status, setStatus] = useState(null);

  const connected = useMemo(() => new Set(stores.map((s) => s.platform)), [stores]);

  const guideText = useMemo(
    () =>
      [
        "Zipit custom website integration",
        "",
        `API base URL: ${baseUrl}`,
        "",
        ...STEPS.map((s, i) => `${i + 1}. ${s}`),
      ].join("\n"),
    [baseUrl]
  );

  const manage = (platform, id) => onManagePlatform?.(platform, id);

  const createKey = async (e) => {
    e.preventDefault();

    const name = keyName.trim();

    if (name.length < 2) {
      setKeyError("Give the key a name, e.g. My website.");
      return;
    }

    if (keys.some((k) => k.name.toLowerCase() === name.toLowerCase())) {
      setKeyError("You already have a key with this name.");
      return;
    }

    setCreating(true);
    setKeyError("");
    setStatus(null);

    try {
      const created = (await onCreateKey?.(name)) ?? { id: `k-${Date.now()}`, name, key: generateKey() };
      const record = { id: created.id, name: created.name ?? name, masked: maskKey(created.key), createdAt: created.createdAt ?? Date.now() };

      setKeys((prev) => [record, ...prev]);
      setNewKey({ name: record.name, key: created.key });
      setKeyName("");
    } catch {
      setStatus({ type: "error", message: "Couldn't create the API key. Please try again." });
    } finally {
      setCreating(false);
    }
  };

  const revoke = async (id) => {
    try {
      await onRevokeKey?.(id);
      setKeys((prev) => prev.filter((k) => k.id !== id));
      setConfirmId(null);
      setStatus({ type: "success", message: "API key revoked." });
    } catch {
      setStatus({ type: "error", message: "Couldn't revoke the key. Please try again." });
    }
  };

  const downloadGuide = () => {
    if (onDownloadGuide) return onDownloadGuide();

    const blob = new Blob([guideText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "zipit-developer-guide.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const goBack = (e) => {
    if (!onBack) return;
    e.preventDefault();
    onBack();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-integrations, .zipit-integrations * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
        .zipit-integrations .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
      `}</style>

      <div className="zipit-integrations min-h-screen w-full bg-slate-50 text-left">
        <Header title="Integrations & Stores" />

        <main className="w-full space-y-5 p-4 sm:p-6">
          <a
            href="/settings"
            onClick={goBack}
            style={{ color: BRAND }}
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
          >
            <ArrowLeft size={15} /> Back to settings
          </a>

          <div aria-live="polite" className="empty:hidden">
            {status?.type === "success" && (
              <p className="flex items-center gap-2 border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <CheckCircle2 size={16} /> {status.message}
              </p>
            )}
            {status?.type === "error" && (
              <p className="flex items-center gap-2 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle size={16} /> {status.message}
              </p>
            )}
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-2">
            {/* store integrations */}
            <section className="border border-slate-200 bg-white">
              <CardHeader
                icon={Link2}
                title="Store integrations"
                text="Connect Shopify, WooCommerce or a custom-built website to bring orders in automatically."
              />

              <div className="space-y-6 p-4 sm:p-6">
                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: BRAND }}>
                    Connected stores
                  </h3>

                  {stores.length === 0 ? (
                    <p className="border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500">
                      No store connected yet. Pick a platform below to get started.
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {stores.map((s) => (
                        <StoreRow key={s.id} store={s} onManage={manage} />
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: BRAND }}>
                    Platforms
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {PLATFORMS.map(({ key, name, icon: Icon, text }) => {
                      const isConnected = connected.has(key);

                      return (
                        <div key={key} className="flex flex-col border border-slate-200 p-4">
                          <div className="flex items-center gap-3">
                            <span style={{ color: BRAND }} className="flex h-10 w-10 items-center justify-center bg-[#745BE7]/10">
                              <Icon size={19} strokeWidth={1.75} />
                            </span>
                            <span className="text-sm font-semibold text-slate-900">{name}</span>
                          </div>

                          <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">{text}</p>

                          <button
                            type="button"
                            onClick={() => manage(key)}
                            style={isConnected ? { color: BRAND, borderColor: BRAND } : { backgroundColor: BRAND }}
                            className={`mt-4 px-4 py-2 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 ${
                              isConnected ? "border bg-white hover:bg-[#745BE7]/5" : "text-white hover:opacity-90"
                            }`}
                          >
                            {isConnected ? `Manage ${name}` : `Connect ${name}`}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* custom website API */}
            <section className="border border-slate-200 bg-white">
              <CardHeader
                icon={Code2}
                title="Custom website (API)"
                text="Built your own website? Your developer connects it once using your Zipit API key. New orders then show up on your Orders page, ready for you to ship."
              />

              <div className="space-y-6 p-4 sm:p-6">
                <ol className="space-y-3">
                  {STEPS.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-slate-600">
                      <span
                        style={{ backgroundColor: `${BRAND}1A`, color: BRAND }}
                        className="flex h-6 w-6 shrink-0 items-center justify-center text-xs font-bold"
                      >
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>

                <div>
                  <span className="mb-1.5 block text-sm font-medium text-slate-900">API base URL</span>
                  <div className="flex items-stretch border border-slate-300 bg-slate-50">
                    <code className="mono min-w-0 flex-1 truncate px-3 py-2.5 text-xs text-slate-800">{baseUrl}</code>
                    <CopyButton
                      text={baseUrl}
                      className="border-l border-slate-300 bg-white px-3 text-slate-700 hover:bg-slate-50"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <KeyRound size={16} style={{ color: BRAND }} /> Your API keys
                  </h3>

                  <form onSubmit={createKey} noValidate>
                    <label htmlFor="key-name" className="sr-only">Key name</label>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        id="key-name"
                        value={keyName}
                        onChange={(e) => {
                          setKeyName(e.target.value.slice(0, 40));
                          setKeyError("");
                        }}
                        placeholder="Key name, e.g. My website"
                        aria-invalid={!!keyError}
                        aria-describedby={keyError ? "key-name-msg" : undefined}
                        className={`${inputBase} ${inputState(keyError)}`}
                      />

                      <button
                        type="submit"
                        disabled={creating}
                        style={{ backgroundColor: BRAND }}
                        className="inline-flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
                      >
                        {creating && <RefreshCw size={14} className="animate-spin" />}
                        Create API key
                      </button>
                    </div>

                    {keyError && (
                      <p id="key-name-msg" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                        <AlertCircle size={12} /> {keyError}
                      </p>
                    )}
                  </form>

                  {newKey && (
                    <div className="mt-4 border border-amber-300 bg-amber-50 p-4">
                      <p className="text-sm font-medium text-slate-900">
                        Copy your new key “{newKey.name}” now. For security, you won’t be able to see it again.
                      </p>
                      <div className="mt-3 flex items-stretch border border-slate-300 bg-white">
                        <code className="mono min-w-0 flex-1 select-all break-all px-3 py-2.5 text-xs text-slate-800">{newKey.key}</code>
                        <CopyButton text={newKey.key} className="border-l border-slate-300 px-3 text-slate-700 hover:bg-slate-50" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setNewKey(null)}
                        style={{ color: BRAND }}
                        className="mt-3 text-xs font-semibold hover:underline"
                      >
                        I’ve saved it
                      </button>
                    </div>
                  )}

                  {keys.length === 0 ? (
                    <p className="mt-4 text-sm text-slate-500">No API key yet.</p>
                  ) : (
                    <ul className="mt-4 space-y-2">
                      {keys.map((k) => (
                        <li key={k.id} className="border border-slate-200 px-4 py-3">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-slate-900">{k.name}</div>
                              <div className="mono mt-0.5 truncate text-xs text-slate-500">{k.masked}</div>
                              <div className="mt-0.5 text-xs text-slate-400">Created {syncFmt.format(k.createdAt)}</div>
                            </div>

                            <button
                              type="button"
                              onClick={() => setConfirmId(k.id)}
                              aria-label={`Revoke ${k.name}`}
                              className="p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          {confirmId === k.id && (
                            <div role="alertdialog" className="mt-3 flex flex-wrap items-center justify-between gap-3 border border-red-200 bg-red-50 px-3 py-2.5">
                              <span className="text-sm text-red-800">Revoke this key? Websites using it will stop working.</span>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => setConfirmId(null)}
                                  className="border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                  Keep
                                </button>
                                <button
                                  type="button"
                                  onClick={() => revoke(k.id)}
                                  className="bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                                >
                                  Revoke
                                </button>
                              </div>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
                  <button
                    type="button"
                    onClick={downloadGuide}
                    className="inline-flex items-center gap-2 border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
                  >
                    <Download size={15} /> Download developer guide
                  </button>

                  <CopyButton
                    text={guideText}
                    label="Copy guide"
                    className="border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                  />
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}