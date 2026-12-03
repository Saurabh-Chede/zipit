import React, { useState } from "react";

/**
 * Branding page — Logo, label & invoice
 * Requires Tailwind CSS. Inter font is loaded via the <style> import below
 * (or add the Inter <link> to your index.html and delete the @import).
 * Theme color: #745BE7
 */

const THEME = "#745BE7";

const TABS = [
  { id: "brand", label: "Logo & brand" },
  { id: "label", label: "Label & invoice" },
  { id: "invoice", label: "Invoice" },
];

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-xs font-semibold uppercase tracking-wide text-slate-600">
        {label}
        {hint && (
          <span className="text-[11px] font-normal normal-case tracking-normal text-slate-400">
            {hint}
          </span>
        )}
      </span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#745BE7] focus:ring-1 focus:ring-[#745BE7]";

function Toggle({ checked, onChange, label }) {
  return (
    <div className="flex items-center justify-between border border-slate-200 bg-white px-4 py-3.5">
      <span className="text-sm text-slate-800">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 transition-colors ${
          checked ? "bg-[#745BE7]" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 bg-white transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function Card({ title, description, children }) {
  return (
    <section className="border border-slate-200 bg-white">
      <header className="border-b border-slate-200 px-6 py-4">
        <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-0.5 text-xs text-slate-500">{description}</p>
        )}
      </header>
      <div className="p-6">{children}</div>
    </section>
  );
}

function BrandTab({ data, setData }) {
  const [preview, setPreview] = useState(null);

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 300 * 1024) {
      alert("Logo must be under 300 KB");
      e.target.value = "";
      return;
    }
    setPreview(URL.createObjectURL(file));
  };

  return (
    <Card
      title="Logo & brand"
      description="Shown on shipping labels, invoices and tracking pages."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <Field label="Logo" hint="PNG / JPG, under 300 KB">
            <div className="flex h-44 items-center justify-center border border-dashed border-slate-300 bg-slate-50">
              {preview ? (
                <img src={preview} alt="Logo preview" className="max-h-36 max-w-[80%] object-contain" />
              ) : (
                <span className="text-sm text-slate-400">No logo yet</span>
              )}
            </div>
          </Field>
          <label className="mt-3 flex cursor-pointer items-center gap-3 border border-slate-300 bg-white px-3 py-2.5 text-sm transition hover:border-[#745BE7]">
            <span className="bg-[#745BE7] px-3 py-1 text-xs font-medium text-white">
              Choose file
            </span>
            <span className="text-slate-500">PNG or JPG</span>
            <input type="file" accept="image/png,image/jpeg" className="hidden" onChange={onFile} />
          </label>
        </div>

        <div className="space-y-5">
          <Field label="Brand name">
            <input className={inputCls} value={data.brandName} onChange={(e) => setData({ ...data, brandName: e.target.value })} />
          </Field>
          <Field label="GSTIN" hint="Optional">
            <input className={inputCls} value={data.gstin} onChange={(e) => setData({ ...data, gstin: e.target.value })} placeholder="22AAAAA0000A1Z5" />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Support phone">
              <input className={inputCls} value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} />
            </Field>
            <Field label="Support email">
              <input type="email" className={inputCls} value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
            </Field>
          </div>
        </div>
      </div>
    </Card>
  );
}

function LabelTab({ data, setData }) {
  const sizes = [
    { id: "4x6", label: "4 × 6 inch thermal" },
    { id: "a6", label: "A6 thermal (105 × 148 mm)" },
  ];
  const set = (k, v) => setData({ ...data, [k]: v });

  return (
    <Card title="Label & invoice" description="Control what appears on your shipping labels.">
      <div className="space-y-6">
        <div>
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Label size
          </span>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => set("labelSize", s.id)}
                className={`border px-4 py-2.5 text-sm font-medium transition ${
                  data.labelSize === s.id
                    ? "border-[#745BE7] bg-[#745BE7] text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-[#745BE7]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <Toggle label="Show my logo at the top right" checked={data.showLogo} onChange={(v) => set("showLogo", v)} />
          <Toggle label="Show product name and quantity" checked={data.showProduct} onChange={(v) => set("showProduct", v)} />
          <Toggle label="Show product value" checked={data.showValue} onChange={(v) => set("showValue", v)} />
          <Toggle label="Show my phone number in return address" checked={data.showPhone} onChange={(v) => set("showPhone", v)} />
        </div>

        <Field label="Footer message">
          <input className={inputCls} value={data.footer} onChange={(e) => set("footer", e.target.value)} placeholder="Thank you for shopping with us!" />
        </Field>

        <button type="button" className="border border-[#745BE7] px-4 py-2.5 text-sm font-medium text-[#745BE7] transition hover:bg-[#745BE7] hover:text-white">
          Save &amp; download sample label &amp; invoice
        </button>
      </div>
    </Card>
  );
}

function InvoiceTab({ data, setData }) {
  const set = (k, v) => setData({ ...data, [k]: v });
  return (
    <Card title="Invoice" description="Defaults used when generating customer invoices.">
      <div className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Invoice number prefix">
            <input className={inputCls} value={data.invPrefix} onChange={(e) => set("invPrefix", e.target.value)} />
          </Field>
          <Field label="GST included in product price (%)">
            <input type="number" min="0" className={inputCls} value={data.gstPct} onChange={(e) => set("gstPct", e.target.value)} />
          </Field>
        </div>
        <Field label="Business address on invoice" hint="Leave blank to use pickup address">
          <textarea rows={3} className={inputCls} value={data.address} onChange={(e) => set("address", e.target.value)} />
        </Field>
        <Field label="Terms / notes">
          <textarea rows={3} className={inputCls} value={data.terms} onChange={(e) => set("terms", e.target.value)} placeholder="Goods once sold can be returned within 7 days." />
        </Field>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Field label="Signatory name">
              <input className={inputCls} value={data.signatory} onChange={(e) => set("signatory", e.target.value)} />
            </Field>
          </div>
          <button type="button" className="border border-[#745BE7] px-4 py-2.5 text-sm font-medium text-[#745BE7] transition hover:bg-[#745BE7] hover:text-white">
            Save &amp; download sample invoice
          </button>
        </div>
      </div>
    </Card>
  );
}

export default function BrandingPage() {
  const [tab, setTab] = useState("brand");
  const [data, setData] = useState({
    brandName: "TWM",
    gstin: "",
    phone: "9004016249",
    email: "cleavercollection@gmail.com",
    labelSize: "a6",
    showLogo: true,
    showProduct: true,
    showValue: true,
    showPhone: true,
    footer: "",
    invPrefix: "INV",
    gstPct: "0",
    address: "",
    terms: "",
    signatory: "",
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');`}</style>

      {/* Top bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="flex items-center gap-3">
    
            <div>
              <h1 className="text-lg font-semibold leading-tight">Logo, label &amp; invoice</h1>
              <p className="text-xs text-slate-500">Customise how your brand appears on shipments</p>
            </div>
          </div>
        </div>
      </header>

      <main className="p-6">
        {/* Tabs */}
        <nav className="mb-6 flex border-b border-slate-200" aria-label="Branding sections">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`-mb-px border-b-2 px-5 py-3 text-sm font-medium transition ${
                tab === t.id
                  ? "border-[#745BE7] text-[#745BE7]"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {tab === "brand" && <BrandTab data={data} setData={setData} />}
        {tab === "label" && <LabelTab data={data} setData={setData} />}
        {tab === "invoice" && <InvoiceTab data={data} setData={setData} />}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => console.log("Saving branding", data)}
            className="bg-[#745BE7] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#634ad1] focus:outline-none focus:ring-2 focus:ring-[#745BE7] focus:ring-offset-2"
          >
            Save branding
          </button>
        </div>
      </main>
    </div>
  );
}