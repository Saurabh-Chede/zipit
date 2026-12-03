import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  HelpCircle,
  Info,
  Lightbulb,
  MapPin,
  Minus,
  Plus,
  Search,
  Trash2,
  Upload,
} from "lucide-react";

/**
 * Add Return page
 * Tailwind CSS + lucide-react. Inter font, square corners, theme #745BE7.
 * No sidebar, no top navigation bar. Same padding as the other pages
 * (header px-6 py-4, main p-6).
 */

const BRAND = "#745BE7";

const inputCls =
  "w-full border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#745BE7] focus:ring-1 focus:ring-[#745BE7]";

const STEPS = [
  "Buyer Details",
  "Warehouse Details",
  "Order Details",
  "Package Details",
];

const STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

function Field({ label, optional, info, className = "", as: Tag = "label", children }) {
  return (
    <Tag className={`block ${className}`}>
      <span className="mb-1.5 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
        {label}
        {optional && (
          <span className="font-normal normal-case tracking-normal text-slate-400">
            (optional)
          </span>
        )}
        {info && <Info size={12} className="text-slate-400" />}
      </span>
      {children}
    </Tag>
  );
}

function Stepper({ current, onSelect }) {
  return (
    <ol className="border border-slate-200 bg-white">
      {STEPS.map((s, i) => {
        const done = i < current;
        const on = i === current;
        return (
          <li key={s} className="border-b border-slate-200 last:border-0">
            <button
              type="button"
              onClick={() => onSelect(i)}
              className={`flex w-full items-center gap-3 border-l-2 px-4 py-3.5 text-left text-sm transition ${
                on
                  ? "border-[#745BE7] bg-[#745BE7]/5 font-semibold text-slate-900"
                  : "border-transparent text-slate-500 hover:bg-slate-50"
              }`}
            >
              <span
                style={
                  on || done
                    ? { backgroundColor: BRAND, borderColor: BRAND }
                    : undefined
                }
                className={`flex h-7 w-7 shrink-0 items-center justify-center border text-xs font-semibold ${
                  on || done
                    ? "text-white"
                    : "border-slate-300 bg-white text-slate-500"
                }`}
              >
                {done ? <Check size={14} /> : i + 1}
              </span>
              {s}
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function AutoFill() {
  const [id, setId] = useState("");
  return (
    <section className="border border-[#745BE7]/25 bg-[#745BE7]/5 p-5">
      <h2 className="text-lg font-bold text-slate-900">
        Auto-Fill Complete Order Details in Seconds!
      </h2>

      <div className="mt-4 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-700">
          {[
            "Enter Shiprocket delivered order Id or AWB",
            "Submit the entered ID",
            "Details get auto-filled.",
          ].map((t, i) => (
            <li key={t} className="flex items-center gap-3">
              <span className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: BRAND }}
                  className="flex h-5 w-5 shrink-0 items-center justify-center text-[11px] font-bold text-white"
                >
                  {i + 1}
                </span>
                {t}
              </span>
              {i < 2 && <ArrowRight size={14} className="text-slate-400" />}
            </li>
          ))}
        </ol>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            console.log("Auto-fill", id);
          }}
          className="flex w-full xl:w-auto xl:min-w-[420px]"
        >
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Enter Order Id or AWB Number"
            className={`${inputCls} flex-1`}
          />
          <button
            type="submit"
            style={{ backgroundColor: BRAND }}
            className="px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

function BuyerDetails({ data, set }) {
  return (
    <section className="border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-6">
        <h3 className="mb-4 text-base font-semibold text-slate-900">
          From whom is the return being picked up?{" "}
          <span className="font-normal text-slate-500">(Buyer's Info)</span>
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Field label="Mobile number">
            <div className="flex">
              <span className="flex items-center border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm text-slate-500">
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={data.mobile}
                onChange={(e) =>
                  set("mobile", e.target.value.replace(/\D/g, ""))
                }
                placeholder="Enter buyer's phone number"
                className={inputCls}
              />
            </div>
          </Field>
          <Field label="First name">
            <input
              value={data.first}
              onChange={(e) => set("first", e.target.value)}
              placeholder="Enter first name"
              className={inputCls}
            />
          </Field>
          <Field label="Last name">
            <input
              value={data.last}
              onChange={(e) => set("last", e.target.value)}
              placeholder="Enter last name"
              className={inputCls}
            />
          </Field>
          <Field label="Email Id" optional>
            <input
              type="email"
              value={data.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="i.e abc@gmail.com"
              className={inputCls}
            />
          </Field>
        </div>
      </div>

      <div className="p-6">
        <h3 className="mb-4 text-base font-semibold text-slate-900">
          Where is the return being picked from?{" "}
          <span className="font-normal text-slate-500">(Buyer's Address)</span>
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Complete address" info>
            <input
              value={data.address}
              onChange={(e) => set("address", e.target.value)}
              placeholder="House/Floor No. Building Name or Street, Locality"
              className={inputCls}
            />
          </Field>
          <Field label="Landmark" optional>
            <input
              value={data.landmark}
              onChange={(e) => set("landmark", e.target.value)}
              placeholder="Any nearby post office, market, Hospital as the landmark"
              className={inputCls}
            />
          </Field>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Field label="Pincode">
            <input
              inputMode="numeric"
              maxLength={6}
              value={data.pincode}
              onChange={(e) => set("pincode", e.target.value.replace(/\D/g, ""))}
              placeholder="Enter Buyer's Pincode"
              className={inputCls}
            />
          </Field>
          <Field label="City">
            <input
              value={data.city}
              onChange={(e) => set("city", e.target.value)}
              placeholder="Enter Buyer's City"
              className={inputCls}
            />
          </Field>
          <Field label="State">
            <select
              value={data.state}
              onChange={(e) => set("state", e.target.value)}
              className={`${inputCls} ${data.state ? "" : "text-slate-400"}`}
            >
              <option value="">Please Select State</option>
              {STATES.map((s) => (
                <option key={s} value={s} className="text-slate-900">
                  {s}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Country">
            <select
              value={data.country}
              onChange={(e) => set("country", e.target.value)}
              className={inputCls}
            >
              <option>India</option>
            </select>
          </Field>
        </div>
      </div>
    </section>
  );
}

/* ---------- shared helpers for steps 2-4 ---------- */

const Divider = () => <hr className="my-6 border-slate-200" />;

const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

function Select({ value, children, ...props }) {
  return (
    <div className="relative">
      <select
        value={value}
        {...props}
        className={`${inputCls} appearance-none pr-9 ${
          value ? "" : "text-slate-400"
        }`}
      >
        {children}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
    </div>
  );
}

function Suffixed({ suffix, ...props }) {
  return (
    <div className="flex">
      <input {...props} className={inputCls} />
      <span className="flex min-w-[52px] items-center justify-center border border-l-0 border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-slate-500">
        {suffix}
      </span>
    </div>
  );
}

function ToggleLink({ open, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#745BE7] hover:underline"
    >
      <Plus size={14} />
      {children}
      <ChevronDown
        size={14}
        className={`transition-transform ${open ? "rotate-180" : ""}`}
      />
      <span className="text-xs font-normal text-slate-400">(Optional)</span>
    </button>
  );
}

/* ---------- Step 2: Warehouse ---------- */

function WarehouseDetails({ query, setQuery, onAddAddress }) {
  return (
    <section className="border border-slate-200 bg-white p-6">
      <h3 className="mb-3 text-base font-semibold text-slate-900">
        Where the return is being delivered?{" "}
        <span className="font-normal text-slate-500">(Your Address)</span>
      </h3>
      <div className="relative max-w-2xl">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your RTO address here by nickname or phone number"
          className={`${inputCls} pl-10`}
        />
      </div>

      <Divider />

      <h3 className="text-base font-semibold text-slate-900">
        Recently Used Addresses
      </h3>
      <p className="mt-2 text-sm font-medium text-[#745BE7]">No Recent Found!</p>

      <Divider />

      <h3 className="mb-3 text-base font-semibold text-slate-900">
        Other Addresses
      </h3>
      <button
        type="button"
        onClick={onAddAddress}
        className="flex h-44 w-full max-w-[240px] flex-col items-center justify-center gap-3 border border-dashed border-[#745BE7]/60 bg-[#745BE7]/5 text-sm font-medium text-[#745BE7] transition hover:bg-[#745BE7]/10"
      >
        <span className="relative">
          <MapPin size={32} strokeWidth={1.5} />
          <span
            style={{ backgroundColor: BRAND }}
            className="absolute -bottom-1 -right-2 flex h-4 w-4 items-center justify-center text-white"
          >
            <Plus size={11} />
          </span>
        </span>
        Add New Pickup Address
      </button>
    </section>
  );
}

/* ---------- Step 3: Order ---------- */

function OrderDetails({ order, setOrder, products, setProducts }) {
  const [showNotes, setShowNotes] = useState(false);

  const updateProduct = (id, patch) =>
    setProducts((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  const removeProduct = (id) =>
    setProducts((ps) => (ps.length > 1 ? ps.filter((p) => p.id !== id) : ps));
  const addProduct = () =>
    setProducts((ps) => [...ps, newProduct()]);

  const subtotal = products.reduce(
    (sum, p) => sum + (parseFloat(p.price) || 0) * (p.qty || 0),
    0
  );

  return (
    <section className="border border-slate-200 bg-white p-6">
      {/* Return meta */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Field label="Return ID" optional={false}>
          <input
            readOnly
            value={order.returnId}
            className={`${inputCls} bg-slate-50 text-slate-600`}
          />
          <span className="mt-1 block text-[11px] text-slate-400">
            Auto generated
          </span>
        </Field>
        <Field label="Return date">
          <input
            type="date"
            value={order.date}
            onChange={(e) => setOrder({ ...order, date: e.target.value })}
            className={inputCls}
          />
        </Field>
        <Field label="Channel" info>
          <Select
            value={order.channel}
            onChange={(e) => setOrder({ ...order, channel: e.target.value })}
          >
            <option value="CUSTOM">CUSTOM</option>
          </Select>
        </Field>
      </div>

      <Divider />

      {/* Reason */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Field label="Return reason" info className="sm:col-span-2 xl:col-span-2">
          <Select
            value={order.reason}
            onChange={(e) => setOrder({ ...order, reason: e.target.value })}
          >
            <option value="">Select reason for return</option>
            <option>Damaged product</option>
            <option>Wrong product received</option>
            <option>Size / fit issue</option>
            <option>Quality not as expected</option>
            <option>Changed my mind</option>
            <option>Other</option>
          </Select>
        </Field>
      </div>

      <div className="mt-4">
        <ToggleLink open={showNotes} onClick={() => setShowNotes((v) => !v)}>
          Add Comments and Product images provided by Buyer
        </ToggleLink>
        {showNotes && (
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <textarea
              rows={4}
              value={order.comments}
              onChange={(e) => setOrder({ ...order, comments: e.target.value })}
              placeholder="Buyer's comments"
              className={inputCls}
            />
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-slate-300 bg-slate-50 p-4 text-center transition hover:border-[#745BE7]">
              <Upload size={20} style={{ color: BRAND }} />
              <span className="text-sm text-slate-600">Upload product images</span>
              <input type="file" accept="image/*" multiple className="hidden" />
            </label>
          </div>
        )}
      </div>

      <Divider />

      {/* Products */}
      <h3 className="text-base font-semibold text-slate-900">
        Return Product Details
      </h3>
      <p className="mt-2 text-sm text-slate-600">
        Will this order be applicable for Quality Check?
      </p>
      <div className="mt-2 flex gap-8">
        {["Yes", "No"].map((v) => (
          <label key={v} className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="radio"
              name="qc"
              checked={order.qc === v}
              onChange={() => setOrder({ ...order, qc: v })}
              className="h-4 w-4 accent-[#745BE7]"
            />
            {v}
          </label>
        ))}
      </div>

      <div className="mt-5 space-y-5">
        {products.map((p, i) => (
          <div key={p.id} className="border border-slate-200 p-4">
            <div className="grid items-end gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,1fr)_auto_auto]">
              <Field label={`Product ${i + 1} name`}>
                <input
                  value={p.name}
                  onChange={(e) => updateProduct(p.id, { name: e.target.value })}
                  placeholder="Enter or search your product name"
                  className={inputCls}
                />
              </Field>
              <Field label="SKU">
                <input
                  value={p.sku}
                  onChange={(e) => updateProduct(p.id, { sku: e.target.value })}
                  placeholder="Edit Product SKU"
                  className={inputCls}
                />
              </Field>
              <Field label="Unit price">
                <div className="flex">
                  <span className="flex items-center border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm text-slate-500">
                    ₹
                  </span>
                  <input
                    inputMode="decimal"
                    value={p.price}
                    onChange={(e) =>
                      /^\d*\.?\d{0,2}$/.test(e.target.value) &&
                      updateProduct(p.id, { price: e.target.value })
                    }
                    placeholder="0.00"
                    className={inputCls}
                  />
                </div>
              </Field>
              <Field label="Quantity" as="div">
                <div className="flex">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() =>
                      updateProduct(p.id, { qty: Math.max(1, p.qty - 1) })
                    }
                    className="flex w-10 items-center justify-center border border-slate-300 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  >
                    <Minus size={14} />
                  </button>
                  <input
                    readOnly
                    value={p.qty}
                    className="w-14 border-y border-slate-300 bg-white py-2.5 text-center text-sm"
                  />
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => updateProduct(p.id, { qty: p.qty + 1 })}
                    className="flex w-10 items-center justify-center border border-slate-300 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </Field>
              <button
                type="button"
                aria-label="Remove product"
                onClick={() => removeProduct(p.id)}
                disabled={products.length === 1}
                className="flex h-[42px] w-10 items-center justify-center text-red-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="mt-4">
              <ToggleLink
                open={p.open}
                onClick={() => updateProduct(p.id, { open: !p.open })}
              >
                Add Product category Tax, Discount, Brand, Color and HSN Code
              </ToggleLink>
              {p.open && (
                <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                  {[
                    ["category", "Category"],
                    ["tax", "Tax (%)"],
                    ["discount", "Discount"],
                    ["brand", "Brand"],
                    ["color", "Color"],
                    ["hsn", "HSN code"],
                  ].map(([k, label]) => (
                    <Field key={k} label={label}>
                      <input
                        value={p[k] || ""}
                        onChange={(e) =>
                          updateProduct(p.id, { [k]: e.target.value })
                        }
                        className={inputCls}
                      />
                    </Field>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addProduct}
        className="mt-4 inline-flex items-center gap-1.5 border border-[#745BE7]/30 bg-[#745BE7]/10 px-4 py-2 text-sm font-medium text-[#745BE7] transition hover:bg-[#745BE7]/20"
      >
        <Plus size={14} /> Add Another Product
      </button>

      <Divider />

      <div className="space-y-3 border border-[#745BE7]/20 bg-[#745BE7]/5 p-5 text-sm">
        <div className="flex items-center justify-between text-slate-600">
          <span>Sub-total for Product</span>
          <span>{money(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between font-semibold text-slate-900">
          <span>Total Order Value</span>
          <span>{money(subtotal)}</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Step 4: Package ---------- */

function PackageDetails({ pkg, setPkg }) {
  const num = (v) => parseFloat(v) || 0;
  const dead = num(pkg.weight);
  const vol = (num(pkg.l) * num(pkg.b) * num(pkg.h)) / 5000;
  const applicable = Math.max(dead, vol);
  const tooLight = pkg.weight !== "" && dead > 0 && dead < 0.5;

  const setNum = (k, max) => (e) => {
    const re = new RegExp(`^\\d*\\.?\\d{0,${max}}$`);
    if (re.test(e.target.value)) setPkg({ ...pkg, [k]: e.target.value });
  };

  return (
    <section className="border border-slate-200 bg-white p-6">
      {/* Weight */}
      <div className="max-w-xs">
        <Field label="Package weight" info>
          <Suffixed
            suffix="Kg"
            inputMode="decimal"
            value={pkg.weight}
            onChange={setNum("weight", 3)}
            placeholder="0"
          />
        </Field>
        <p className="mt-2 text-[11px] leading-5 text-slate-400">
          (Max. 3 digits after decimal place)
          <br />
          Note: The minimum chargeable weight is 0.50 Kg
        </p>
        {tooLight && (
          <p className="mt-1 text-xs font-medium text-amber-600">
            Below minimum — it will be charged as 0.50 Kg.
          </p>
        )}
      </div>

      <Divider />

      {/* Dimensions */}
      <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
        Package dimensions <Info size={12} className="text-slate-400" />
      </h3>
      <p className="mt-2 text-sm text-slate-600">
        Enter packages dimensions to calculate Volumetric Weight
      </p>
      <div className="mt-3 grid max-w-2xl gap-4 sm:grid-cols-3">
        {[
          ["l", "Length"],
          ["b", "Breadth"],
          ["h", "Height"],
        ].map(([k, label]) => (
          <div key={k}>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {label}
            </span>
            <Suffixed
              suffix="CM"
              inputMode="decimal"
              value={pkg[k]}
              onChange={setNum(k, 2)}
              placeholder="0.00"
            />
          </div>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-slate-400">
        Note: Dimensions should be in centimeters only &amp; values should be
        greater than 0.50 cm.
      </p>

      {/* Weights summary */}
      <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-1 border border-slate-200 bg-slate-50 px-5 py-4 text-sm">
        <span className="font-medium text-slate-700">Volumetric Weight</span>
        <span className="font-semibold text-slate-900">{vol.toFixed(2)} Kg</span>
      </div>

      <div className="mt-4 border border-[#745BE7]/20 bg-[#745BE7]/5 px-5 py-4">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-1 text-sm">
          <span className="font-semibold text-slate-900">Applicable Weight</span>
          <span style={{ color: BRAND }} className="text-lg font-bold">
            {applicable.toFixed(2)} Kg
          </span>
        </div>
        <ul className="mt-3 space-y-1 text-xs leading-5 text-slate-500">
          <li>
            *Applicable weight is the heavier among the two weights that is Dead
            Weight V/s the Volumetric Weight, basis on which freight charges are
            calculated.
          </li>
          <li>
            *Final chargeable weight will be based on the weight slab of the
            courier selected before shipping
          </li>
        </ul>
      </div>
    </section>
  );
}

let productSeq = 0;
const newProduct = () => ({
  id: ++productSeq,
  name: "",
  sku: "",
  price: "",
  qty: 1,
  open: false,
});

const randomReturnId = () =>
  String(Math.floor(1e9 + Math.random() * 9e9));

const today = () => new Date().toISOString().slice(0, 10);

function BulkOrder() {
  return (
    <section className="border border-slate-200 bg-white p-6">
      <h3 className="mb-1 text-base font-semibold text-slate-900">
        Upload bulk return orders
      </h3>
      <p className="mb-4 text-sm text-slate-500">
        Upload a filled CSV or XLSX file to create many returns at once.
      </p>
      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center transition hover:border-[#745BE7]">
        <Upload size={24} style={{ color: BRAND }} />
        <span className="text-sm font-medium text-slate-700">
          Click to choose a file
        </span>
        <span className="text-xs text-slate-400">CSV or XLSX</span>
        <input type="file" accept=".csv,.xlsx" className="hidden" />
      </label>
    </section>
  );
}

export default function AddReturn({ onBack }) {
  const [mode, setMode] = useState("single");
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    mobile: "",
    first: "",
    last: "",
    email: "",
    address: "",
    landmark: "",
    pincode: "",
    city: "",
    state: "",
    country: "India",
  });
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const [warehouseQuery, setWarehouseQuery] = useState("");
  const [order, setOrder] = useState(() => ({
    returnId: randomReturnId(),
    date: today(),
    channel: "CUSTOM",
    reason: "",
    comments: "",
    qc: "No",
  }));
  const [products, setProducts] = useState(() => [newProduct()]);
  const [pkg, setPkg] = useState({ weight: "", l: "", b: "", h: "" });

  const TITLES = [
    "Buyer Details",
    "Warehouse Address",
    "Order Details",
    "Package Details",
  ];

  const isLast = step === STEPS.length - 1;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-return, .zipit-return * {
          font-family: 'Inter', system-ui, sans-serif;
          border-radius: 0 !important;
        }
      `}</style>

      <div className="zipit-return min-h-screen w-full bg-slate-50 text-slate-900">
        {/* Page header */}
        <header className="border-b border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                aria-label="Back"
                className="flex h-9 w-9 items-center justify-center border border-slate-300 text-slate-700 transition hover:border-[#745BE7] hover:text-[#745BE7]"
              >
                <ArrowLeft size={16} />
              </button>
              <h1 className="text-xl font-bold">Add Return</h1>
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-2 border border-[#745BE7]/30 bg-[#745BE7]/5 px-3.5 py-2 text-sm font-medium text-[#745BE7] transition hover:bg-[#745BE7]/10"
            >
              <Lightbulb size={15} /> Need help with adding an order?
            </button>
          </div>

          {/* Tab */}
          <div className="px-6">
            <span
              style={{ color: BRAND, borderColor: BRAND }}
              className="-mb-px inline-flex items-center gap-1.5 border-b-2 px-1 py-3 text-sm font-semibold"
            >
              Return Order <HelpCircle size={14} className="text-slate-400" />
            </span>
          </div>
        </header>

        <main className="p-6">
          {/* Single / Bulk toggle */}
          <div className="mb-6 inline-flex border border-slate-300 bg-white">
            {[
              ["single", "Single Order"],
              ["bulk", "Bulk Order"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                style={mode === id ? { backgroundColor: BRAND } : undefined}
                className={`px-5 py-2 text-sm font-medium transition ${
                  mode === id
                    ? "text-white"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === "bulk" ? (
            <BulkOrder />
          ) : (
            <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
              <aside className="lg:sticky lg:top-6">
                <Stepper current={step} onSelect={setStep} />
              </aside>

              <div className="min-w-0 space-y-6">
                <AutoFill />

                <h2 className="text-xl font-bold">{TITLES[step]}</h2>

                {step === 0 && <BuyerDetails data={data} set={set} />}
                {step === 1 && (
                  <WarehouseDetails
                    query={warehouseQuery}
                    setQuery={setWarehouseQuery}
                    onAddAddress={() => console.log("Add new pickup address")}
                  />
                )}
                {step === 2 && (
                  <OrderDetails
                    order={order}
                    setOrder={setOrder}
                    products={products}
                    setProducts={setProducts}
                  />
                )}
                {step === 3 && <PackageDetails pkg={pkg} setPkg={setPkg} />}

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className="border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#745BE7] hover:text-[#745BE7] disabled:invisible"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      isLast
                        ? console.log("Add return", {
                            buyer: data,
                            warehouse: warehouseQuery,
                            order,
                            products,
                            package: pkg,
                          })
                        : setStep((s) => s + 1)
                    }
                    style={{ backgroundColor: BRAND }}
                    className="inline-flex items-center gap-2 px-8 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
                  >
                    {isLast ? "Add Return" : "Next"}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

export function AddReturnPage() {
  const navigate = useNavigate();
  return <AddReturn onBack={() => navigate("/returns")} />;
}