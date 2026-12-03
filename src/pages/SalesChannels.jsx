import { useRef, useState } from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  Info,
  ShoppingCart,
  Store,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- sample data (replace with props) ---------- */

const DEMO_CONNECTED = [
  { id: "12847057", name: "CUSTOM", type: "Custom", syncInfo: "Not Available", connected: true, active: true },
];

const DEMO_AVAILABLE = [
  { key: "shopify", name: "Shopify", help: "How to connect Shopify?", action: "Connect", note: "Clicking “Connect” redirects you to Shopify" },
  { key: "amazon", name: "Amazon", help: "How to connect Amazon?", action: "Connect", note: "Clicking “Connect” redirects you to Amazon" },
  { key: "woocommerce", name: "WooCommerce", help: "How to connect WooCommerce?", action: "Connect", note: "" },
  { key: "manual", name: "Manual", help: "How to use Manual Channel?", action: "Add", note: "", icon: "cart" },
  { key: "magento", name: "Magento", help: "How to connect Magento?", action: "Connect", note: "" },
  { key: "bigcommerce", name: "BigCommerce", help: "How to connect BigCommerce?", action: "Connect", note: "" },
  { key: "wix", name: "Wix", help: "How to connect Wix?", action: "Connect", note: "" },
  { key: "opencart", name: "OpenCart", help: "How to connect OpenCart?", action: "Connect", note: "" },
];

const PREVIEW_COUNT = 4;

/* Logo images — put your files in /public/logos (or import them and use the imported URL).
   A channel can also carry its own `logo` field, which takes priority over this map. */
const LOGOS = {
  shopify: "https://app.shiprocket.in/seller/assets/images/channels/shopify.png",
  amazon: "https://app.shiprocket.in/seller/assets/images/channels/amazon_in.png",
  woocommerce: "https://app.shiprocket.in/seller/assets/images/channels/woocommerce.png",
  manual: "/logos/manual.png"
};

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

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      style={checked ? { backgroundColor: BRAND, borderColor: BRAND } : undefined}
      className={`relative h-[22px] w-10 shrink-0 border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-1 ${
        checked ? "" : "border-slate-300 bg-slate-200"
      }`}
    >
      <span className={`absolute top-[2px] h-4 w-4 bg-white transition-all ${checked ? "left-[20px]" : "left-[2px]"}`} />
    </button>
  );
}

function ConnectionBadge({ connected }) {
  return connected ? (
    <span className="inline-flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
      <CheckCircle2 size={13} /> Connected
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
      <AlertCircle size={13} /> Disconnected
    </span>
  );
}

/* Small square icon: uses the logo image when available, otherwise a letter / cart tile. */
function ChannelTile({ name, logo, icon }) {
  const [failed, setFailed] = useState(false);

  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-11 w-11 shrink-0 border border-slate-200 bg-white object-contain p-1.5"
      />
    );
  }

  return (
    <span
      style={{ backgroundColor: `${BRAND}1A`, color: BRAND }}
      className="flex h-11 w-11 shrink-0 items-center justify-center text-lg font-bold"
    >
      {icon === "cart" ? <ShoppingCart size={20} /> : name.charAt(0)}
    </span>
  );
}

/* Card header: wide logo image on its own; falls back to tile + name if there is no image. */
function ChannelLogo({ name, logo, icon }) {
  const [failed, setFailed] = useState(false);

  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-10 w-auto max-w-[170px] object-contain object-left"
      />
    );
  }

  return (
    <div className="flex items-center gap-3">
      <ChannelTile name={name} icon={icon} />
      <h3 className="m-0 text-base font-semibold text-slate-900">{name}</h3>
    </div>
  );
}

/* ---------- page ---------- */

export default function SalesChannels({
  channels: initial = DEMO_CONNECTED,
  available = DEMO_AVAILABLE,
  onConnectNew,
  onEdit,
  onToggleChannel,
  onConnect,
  onHowTo,
}) {
  const [channels, setChannels] = useState(initial);
  const [showAll, setShowAll] = useState(false);
  const availableRef = useRef(null);

  const visible = showAll ? available : available.slice(0, PREVIEW_COUNT);

  const toggleChannel = (c) => {
    setChannels((list) => list.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)));
    onToggleChannel?.(c.id, !c.active);
  };

  const connectNew = () => {
    onConnectNew?.();
    availableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-channels, .zipit-channels * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
      `}</style>

      <div className="zipit-channels min-h-screen w-full bg-white text-left">
        <Header title="Sales Channels" />

        <main className="mx-auto w-full max-w-[1240px] space-y-6 px-4 py-6 sm:px-6 lg:px-10">
          {/* heading + action */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="m-0 text-sm text-slate-500">
              Connect &amp; manage your sales channels to automate order syncing with Zipit.
            </p>

            <button
              type="button"
              onClick={connectNew}
              style={{ backgroundColor: BRAND }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
            >
              <Plus size={15} /> Connect New Channel
            </button>
          </div>

          {/* connected channels */}
          <section className="border border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-6">
              <h2 className="text-base font-semibold text-slate-900">Connected channels</h2>
              <span style={{ backgroundColor: `${BRAND}1A`, color: BRAND }} className="px-2.5 py-1 text-xs font-semibold">
                {channels.length}
              </span>
            </div>

            {channels.length === 0 ? (
              <div className="px-4 py-14 text-center">
                <Store size={28} className="mx-auto text-slate-300" />
                <p className="mt-3 text-sm font-medium text-slate-900">No channels connected yet</p>
                <p className="mt-1 text-sm text-slate-500">Connect your first sales channel to start syncing orders.</p>
              </div>
            ) : (
              <>
                {/* mobile cards */}
                <ul className="m-0 list-none divide-y divide-slate-200 p-0 md:hidden">
                  {channels.map((c) => (
                    <li key={c.id} className="px-4 py-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <ChannelTile name={c.name} logo={c.logo} icon="cart" />
                          <div>
                            <div className="text-sm font-semibold text-slate-900">{c.name}</div>
                            <div className="text-xs text-slate-500">{c.id}</div>
                          </div>
                        </div>
                        <Toggle checked={c.active} onChange={() => toggleChannel(c)} label={`Toggle ${c.name}`} />
                      </div>

                      <dl className="m-0 mt-3 grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <dt className="text-slate-500">Sync info</dt>
                          <dd className="m-0 mt-0.5 text-sm text-slate-900">{c.syncInfo}</dd>
                        </div>
                        <div>
                          <dt className="text-slate-500">Connection</dt>
                          <dd className="m-0 mt-0.5"><ConnectionBadge connected={c.connected} /></dd>
                        </div>
                      </dl>

                      <button
                        type="button"
                        onClick={() => onEdit?.(c)}
                        style={{ color: BRAND, borderColor: BRAND }}
                        className="mt-3 border bg-white px-4 py-1.5 text-xs font-semibold hover:bg-[#745BE7]/5"
                      >
                        Edit
                      </button>
                    </li>
                  ))}
                </ul>

                {/* desktop table */}
                <div className="hidden md:block">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <th className="px-4 py-3 pl-6 font-semibold">Store name / Channel ID</th>
                        <th className="px-4 py-3 font-semibold">Sales channel</th>
                        <th className="px-4 py-3 font-semibold">Sync info</th>
                        <th className="px-4 py-3 font-semibold">Connection status</th>
                        <th className="px-4 py-3 font-semibold">Channel status</th>
                        <th className="px-4 py-3 pr-6 text-right font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {channels.map((c) => (
                        <tr key={c.id} className="align-middle hover:bg-slate-50">
                          <td className="px-4 py-4 pl-6">
                            <div className="font-semibold text-slate-900">{c.name}</div>
                            <div className="mt-0.5 text-xs text-slate-500">{c.id}</div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <ChannelTile name={c.name} logo={c.logo} icon="cart" />
                              <span className="text-slate-700">{c.type}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-slate-600">{c.syncInfo}</td>
                          <td className="px-4 py-4"><ConnectionBadge connected={c.connected} /></td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2.5">
                              <Toggle checked={c.active} onChange={() => toggleChannel(c)} label={`Toggle ${c.name}`} />
                              <span className="text-xs text-slate-500">{c.active ? "Active" : "Inactive"}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 pr-6 text-right">
                            <button
                              type="button"
                              onClick={() => onEdit?.(c)}
                              style={{ color: BRAND, borderColor: BRAND }}
                              className="border bg-white px-4 py-1.5 text-xs font-semibold hover:bg-[#745BE7]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>

          {/* available channels */}
          <section ref={availableRef} className="scroll-mt-4 border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
              <h2 className="text-base font-semibold text-slate-900">Connect a sales channel</h2>
              <p className="m-0 mt-1 text-sm text-slate-500">
                Most popularly connected e-commerce platforms, shopping carts and marketplaces.
              </p>
            </div>

            <ul className="m-0 grid list-none grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-4">
              {visible.map((ch) => (
                <li key={ch.key} className="flex flex-col border border-slate-200 bg-white p-5">
                  <ChannelLogo name={ch.name} logo={ch.logo ?? LOGOS[ch.key]} icon={ch.icon} />

                  <button
                    type="button"
                    onClick={() => onHowTo?.(ch)}
                    style={{ color: BRAND }}
                    className="mt-4 self-start text-left text-sm font-medium underline-offset-2 hover:underline"
                  >
                    {ch.help}
                  </button>

                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() => onConnect?.(ch)}
                      style={{ color: BRAND, borderColor: BRAND }}
                      className="inline-flex items-center gap-2 border bg-white px-5 py-2 text-sm font-semibold hover:bg-[#745BE7]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7]"
                    >
                      {ch.action}
                    </button>
                    {ch.note && <p className="m-0 mt-3 text-xs text-slate-500">{ch.note}</p>}
                  </div>
                </li>
              ))}
            </ul>

            {/* {available.length > PREVIEW_COUNT && (
              <div className="border-t border-slate-200 px-4 py-3 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  style={{ color: BRAND }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
                >
                  {showAll ? "Show fewer channels" : "View all channels"}
                  {!showAll && <ArrowRight size={14} />}
                </button>
              </div>
            )} */}
          </section>
        </main>
      </div>
    </>
  );
}