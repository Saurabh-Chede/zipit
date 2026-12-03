// import {
//   memo,
//   useCallback,
//   useDeferredValue,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";

// import {
//   IndianRupee,
//   Plus,
//   RefreshCw,
//   ChevronDown,
//   Info,
//   Search,
//   Download,
//   Send,
//   MoreVertical,
//   MapPin,
//   Phone,
//   ChevronLeft,
//   ChevronRight,
//   AlertTriangle,
//   XCircle,
//   PlusCircle,
//   Check,
//   Minus,
//   ChevronUp,
//   Eye,
//   Pencil,
//   Copy,
//   Ban,
//   Trash2,
// } from "lucide-react";

// const BRAND = "#745BE7";

// /* ---------- demo data (replace with the `orders` prop) ---------- */

// const BASE = [
//   [
//     "Katoshe Jakha",
//     "7005798963",
//     "Karbi Anglong, 782490",
//     "Casio Analog Silver Dial",
//     1249,
//     [15, 12, 10],
//   ],
//   [
//     "CLEAVER COLLECTION",
//     "+919967419273",
//     "Mumbai, 400070",
//     "G-Shock Silver",
//     1999,
//     [20, 15, 10],
//   ],
//   [
//     "CLEAVER COLLECTION",
//     "+919967419273",
//     "Mumbai, 400070",
//     "AE 1200 Leather",
//     1699,
//     [15, 12, 10],
//   ],
//   [
//     "Tshering penzo",
//     "+917679644643",
//     "Jorethang, 737121",
//     "Gshock Metal Full Black",
//     2499,
//     [15, 12, 10],
//   ],
//   [
//     "One three",
//     "+917005286480",
//     "Churachandpur, 795128",
//     "G-Shock Golden Black",
//     1999,
//     [15, 12, 10],
//   ],
//   [
//     "Deva -",
//     "+919677922642",
//     "Erode, 638104",
//     "G-Shock Tiffany",
//     1999,
//     [15, 12, 10],
//   ],
//   [
//     "Murshid Ansari",
//     "+919960798268",
//     "Thane, 421302",
//     "Casio Analog Black",
//     1249,
//     [15, 12, 10],
//   ],
//   [
//     "Pankaj Tiwari",
//     "+917500562146",
//     "Kashipur, 244713",
//     "Casio Analog Silver Dial",
//     1249,
//     [15, 12, 10],
//   ],
//   [
//     "Rohit Kumar",
//     "+919910350597",
//     "East Delhi, 110096",
//     "Casio Analog Full Black",
//     1249,
//     [15, 12, 10],
//   ],
//   [
//     "Manikandanw -",
//     "+919790413599",
//     "Villupuram, 606401",
//     "Casio Analog Cool Look",
//     1249,
//     [15, 12, 10],
//   ],
//   [
//     "Shiban Pun",
//     "+916909214137",
//     "Gautam Buddha Nagar, 201301",
//     "Sport Tiffany PU",
//     1999,
//     [15, 12, 10],
//   ],
//   [
//     "Hunny kayat",
//     "+917056556375",
//     "Rewari, 123501",
//     "Casio Analog Cool Look",
//     1249,
//     [15, 12, 10],
//   ],
// ];

// const ISSUES = [
//   "Delivery pincode not serviceable",
//   "Invalid customer phone number",
//   "Address incomplete",
//   "Product weight missing",
// ];

// function makeDemo(total = 99) {
//   const start = new Date(2026, 9, 28, 22, 21).getTime();

//   return Array.from({ length: total }, (_, i) => {
//     const [name, phone, location, product, amount, dims] =
//       BASE[i % BASE.length];

//     return {
//       id: `#${1312 - i}`,
//       store: "My Store",
//       createdAt: start - i * 7 * 36e5,
//       name,
//       phone,
//       location,
//       product,
//       qty: 1,
//       weight: 0.5,
//       dims,
//       payment: i % 6 === 5 ? "Prepaid" : "COD",
//       amount,
//       pickup: "Doorstep pickup",
//       pickupCity: "Nagpur, 440002",
//       service: "Speed Post",
//       status: i < 91 ? "new" : i < 98 ? "attention" : "cancelled",
//       issue: i >= 91 && i < 98 ? ISSUES[(i - 91) % ISSUES.length] : null,
//     };
//   });
// }

// const DEMO = makeDemo();

// /* ---------- helpers (created once, not per render) ---------- */

// const dateFmt = new Intl.DateTimeFormat("en-IN", {
//   day: "2-digit",
//   month: "short",
//   hour: "2-digit",
//   minute: "2-digit",
//   hour12: true,
// });

// const money = (n) => `₹${n.toFixed(2)}`;

// const PAGE_SIZES = [10, 25, 50];

// const TABS = [
//   { key: "new", label: "New", icon: PlusCircle },
//   { key: "attention", label: "Needs attention", icon: AlertTriangle },
//   { key: "cancelled", label: "Cancelled", icon: XCircle },
// ];

// const STATUS = {
//   new: {
//     label: "New",
//     cls: "",
//     style: { backgroundColor: `${BRAND}1A`, color: BRAND },
//   },
//   attention: { label: "Needs attention", cls: "bg-amber-100 text-amber-800" },
//   cancelled: { label: "Cancelled", cls: "bg-slate-200 text-slate-700" },
// };

// const inputBase =
//   "w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]";

// const TH = "sticky top-0 z-10 bg-slate-100 px-3 py-3 font-medium";

// /* row menu items: [key, label, icon, danger?] */
// const MENU_ITEMS = [
//   ["view", "View details", Eye],
//   ["edit", "Edit order", Pencil],
//   ["clone", "Clone order", Copy],
//   ["cancel", "Cancel order", Ban, true],
//   ["delete", "Delete order", Trash2, true],
// ];

// function useMediaQuery(query) {
//   const [matches, setMatches] = useState(
//     () => typeof window !== "undefined" && window.matchMedia(query).matches,
//   );

//   useEffect(() => {
//     const mq = window.matchMedia(query);
//     const onChange = (e) => setMatches(e.matches);

//     setMatches(mq.matches);
//     mq.addEventListener("change", onChange);

//     return () => mq.removeEventListener("change", onChange);
//   }, [query]);

//   return matches;
// }

// function useDebounced(value, ms = 250) {
//   const [debounced, setDebounced] = useState(value);

//   useEffect(() => {
//     const t = setTimeout(() => setDebounced(value), ms);

//     return () => clearTimeout(t);
//   }, [value, ms]);

//   return debounced;
// }

// /* ---------- small components ---------- */

// function Header({ title }) {
//   return (
//     <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
//       <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
//         {title} <Info size={15} className="text-slate-400" />
//       </h1>
//     </header>
//   );
// }

// /* `touch` enlarges the tap area to ~40px (used only in the mobile card layout) */
// const Checkbox = memo(function Checkbox({
//   checked,
//   partial,
//   onChange,
//   label,
//   touch,
// }) {
//   const on = checked || partial;

//   return (
//     <button
//       type="button"
//       role="checkbox"
//       aria-checked={partial ? "mixed" : checked}
//       aria-label={label}
//       onClick={onChange}
//       style={on ? { backgroundColor: BRAND, borderColor: BRAND } : undefined}
//       className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-1 ${
//         touch
//           ? "relative after:absolute after:-inset-2.5 after:content-['']"
//           : ""
//       } ${on ? "" : "border-slate-400 bg-white"}`}
//     >
//       {checked && <Check size={13} strokeWidth={3} className="text-white" />}
//       {partial && !checked && (
//         <Minus size={13} strokeWidth={3} className="text-white" />
//       )}
//     </button>
//   );
// });

// function Toggle({ checked, onChange }) {
//   return (
//     <button
//       type="button"
//       role="switch"
//       aria-checked={checked}
//       onClick={() => onChange(!checked)}
//       style={checked ? { backgroundColor: BRAND } : undefined}
//       className={`relative h-5 w-10 shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 ${
//         checked ? "" : "bg-slate-300"
//       }`}
//     >
//       <span
//         className={`absolute top-0.5 h-4 w-4 bg-white transition-all ${
//           checked ? "left-[22px]" : "left-0.5"
//         }`}
//       />
//     </button>
//   );
// }

// function StatusBadge({ status }) {
//   const s = STATUS[status];

//   return (
//     <span
//       style={s.style}
//       className={`inline-block whitespace-nowrap px-2.5 py-1 text-xs font-medium ${s.cls}`}
//     >
//       {s.label}
//     </span>
//   );
// }

// function PaymentBadge({ payment }) {
//   return (
//     <span
//       className={`inline-block px-2 py-0.5 text-xs font-semibold ${
//         payment === "COD"
//           ? "bg-amber-100 text-amber-800"
//           : "bg-emerald-100 text-emerald-800"
//       }`}
//     >
//       {payment}
//     </span>
//   );
// }

// /* `block` = full-width 44px button (used only in the mobile card) */
// const ShipButton = memo(function ShipButton({ onClick, busy, block }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       disabled={busy}
//       style={{ backgroundColor: BRAND }}
//       className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-1 disabled:cursor-wait disabled:opacity-60 ${
//         block
//           ? "min-h-[44px] flex-1 justify-center px-4 text-sm"
//           : "px-3 py-1.5"
//       }`}
//     >
//       {busy ? (
//         <RefreshCw size={block ? 15 : 13} className="animate-spin" />
//       ) : (
//         <Send size={block ? 15 : 13} />
//       )}
//       {busy ? "Shipping" : "Ship"}
//     </button>
//   );
// });

// /* `large` = bordered 44px touch target (used only in the mobile card) */
// const RowMenu = memo(function RowMenu({ id, onAction, large }) {
//   const [pos, setPos] = useState(null);
//   const open = pos !== null;

//   // Listeners exist only while a menu is open.
//   useEffect(() => {
//     if (!open) return;

//     const close = () => setPos(null);
//     document.addEventListener("click", close);
//     window.addEventListener("scroll", close, true);
//     window.addEventListener("resize", close);

//     return () => {
//       document.removeEventListener("click", close);
//       window.removeEventListener("scroll", close, true);
//       window.removeEventListener("resize", close);
//     };
//   }, [open]);

//   const toggle = (e) => {
//     e.stopPropagation();
//     if (open) return setPos(null);

//     const r = e.currentTarget.getBoundingClientRect();
//     const menuHeight = 196; // 5 items
//     const top =
//       r.bottom + menuHeight + 8 > window.innerHeight
//         ? r.top - menuHeight - 4
//         : r.bottom + 4;

//     setPos({ top, right: window.innerWidth - r.right });
//   };

//   return (
//     <div>
//       <button
//         type="button"
//         aria-label="Order actions"
//         aria-haspopup="menu"
//         aria-expanded={open}
//         onClick={toggle}
//         className={
//           large
//             ? "flex h-11 w-11 items-center justify-center border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
//             : "p-1.5 text-slate-500 hover:bg-slate-100"
//         }
//       >
//         <MoreVertical size={16} />
//       </button>

//       {open && (
//         <div
//           role="menu"
//           style={{ top: pos.top, right: pos.right }}
//           className="fixed z-30 w-44 border border-slate-200 bg-white py-1 shadow-md"
//         >
//           {MENU_ITEMS.map(([key, label, Icon, danger]) => (
//             <button
//               key={key}
//               role="menuitem"
//               onClick={() => onAction(key, id)}
//               className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm ${
//                 danger
//                   ? "text-red-600 hover:bg-red-50"
//                   : "text-slate-700 hover:bg-slate-50"
//               }`}
//             >
//               <Icon size={15} className="shrink-0" />
//               {label}
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// });

// /* ---------- rows (memoized: only re-render when their own props change) ---------- */

// /* Desktop table row: unchanged. */
// const OrderRow = memo(function OrderRow({
//   o,
//   dims,
//   selected,
//   shipping,
//   onSelect,
//   onShip,
//   onMenu,
// }) {
//   return (
//     <tr
//       className={`border-b border-slate-200 align-top ${selected ? "bg-[#745BE7]/5" : "hover:bg-slate-50"}`}
//     >
//       <td className="w-10 px-3 py-4">
//         <Checkbox
//           checked={selected}
//           onChange={() => onSelect(o.id)}
//           label={`Select order ${o.id}`}
//         />
//       </td>

//       <td className="px-3 py-4">
//         <div className="flex items-baseline gap-2">
//           <span
//             className="text-sm font-semibold underline"
//             style={{ color: BRAND }}
//           >
//             {o.id}
//           </span>
//           <span className="text-xs text-slate-500">{o.store}</span>
//         </div>
//         <div className="mt-1 text-xs text-slate-500">
//           {dateFmt.format(o.createdAt)}
//         </div>
//       </td>

//       <td className="px-3 py-4">
//         <div className="text-sm font-medium text-slate-900">{o.name}</div>
//         <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
//           <Phone size={12} /> {o.phone}
//         </div>
//         <div className="mt-1.5 inline-flex items-center gap-1 border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700">
//           <MapPin size={11} style={{ color: BRAND }} /> {o.location}
//         </div>
//       </td>

//       <td className="max-w-[200px] px-3 py-4">
//         <div className="truncate text-sm text-slate-900" title={o.product}>
//           {o.product}
//         </div>
//         <div className="mt-1 text-xs text-slate-500">Qty {o.qty}</div>
//       </td>

//       <td className="whitespace-nowrap px-3 py-4">
//         <div className="text-sm text-slate-900">{o.weight.toFixed(2)} Kg</div>
//         <div className="mt-1 text-xs text-slate-500">{dims}</div>
//       </td>

//       <td className="whitespace-nowrap px-3 py-4">
//         <PaymentBadge payment={o.payment} />
//         <div className="mt-1 text-sm font-semibold text-slate-900">
//           {money(o.amount)}
//         </div>
//       </td>

//       <td className="px-3 py-4">
//         <div className="text-sm text-slate-900">{o.pickup}</div>
//         <div className="mt-1 text-xs text-slate-500">{o.pickupCity}</div>
//       </td>

//       <td className="px-3 py-4">
//         <StatusBadge status={o.status} />
//         {o.issue && (
//           <div className="mt-1.5 max-w-[160px] text-xs leading-snug text-amber-700">
//             {o.issue}
//           </div>
//         )}
//       </td>

//       <td className="px-3 py-4">
//         <div className="flex items-center justify-end gap-1">
//           {o.status !== "cancelled" && (
//             <ShipButton busy={shipping} onClick={() => onShip(o.id)} />
//           )}
//           <RowMenu id={o.id} onAction={onMenu} />
//         </div>
//       </td>
//     </tr>
//   );
// });

// /* Mobile / tablet card (shown below 1024px only): only the essentials.
//    Order ID + date, status, customer, destination, product, payment + amount,
//    and the Ship action. Store, phone, pickup, weight and dimensions live on desktop. */
// const OrderCard = memo(function OrderCard({
//   o,
//   selected,
//   shipping,
//   onSelect,
//   onShip,
//   onMenu,
// }) {
//   return (
//     <li
//       className={`border border-slate-200 ${selected ? "bg-[#745BE7]/5" : "bg-white"}`}
//     >
//       {/* header */}
//       <div className="flex items-start justify-between gap-3 p-4">
//         <div className="flex min-w-0 items-start gap-3">
//           <div className="pt-0.5">
//             <Checkbox
//               touch
//               checked={selected}
//               onChange={() => onSelect(o.id)}
//               label={`Select order ${o.id}`}
//             />
//           </div>
//           <div className="min-w-0">
//             <div className="text-base font-semibold" style={{ color: BRAND }}>
//               {o.id}
//             </div>
//             <div className="mt-0.5 text-xs text-slate-500">
//               {dateFmt.format(o.createdAt)}
//             </div>
//           </div>
//         </div>
//         <StatusBadge status={o.status} />
//       </div>

//       {/* customer, product, payment */}
//       <div className="flex items-start justify-between gap-4 border-t border-slate-200 px-4 py-3.5">
//         <div className="min-w-0">
//           <div className="text-sm font-semibold text-slate-900">{o.name}</div>
//           <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
//             <MapPin size={12} className="shrink-0" />
//             <span className="truncate">{o.location}</span>
//           </div>
//           <div className="mt-2 truncate text-sm text-slate-700">
//             {o.product}
//             {o.qty > 1 ? ` × ${o.qty}` : ""}
//           </div>
//         </div>

//         <div className="shrink-0 space-y-1 text-right">
//           <PaymentBadge payment={o.payment} />
//           <div className="text-base font-semibold text-slate-900">
//             {money(o.amount)}
//           </div>
//         </div>
//       </div>

//       {/* what needs fixing (only for "Needs attention" orders) */}
//       {o.issue && (
//         <div className="border-t border-slate-200 px-4 py-3">
//           <div className="border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs text-amber-800">
//             {o.issue}
//           </div>
//         </div>
//       )}

//       {/* actions */}
//       <div className="flex items-center gap-2 border-t border-slate-200 p-3">
//         {o.status !== "cancelled" ? (
//           <ShipButton block busy={shipping} onClick={() => onShip(o.id)} />
//         ) : (
//           <span className="flex-1 px-1 text-sm text-slate-500">
//             This order was cancelled.
//           </span>
//         )}
//         <RowMenu large id={o.id} onAction={onMenu} />
//       </div>
//     </li>
//   );
// });

// const SortTh = ({ label, active, dir, onClick }) => (
//   <th
//     aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
//     className={TH}
//   >
//     <button
//       type="button"
//       onClick={onClick}
//       className="inline-flex items-center gap-1.5 font-medium hover:text-slate-900"
//     >
//       {label}
//       <span className="flex flex-col leading-none">
//         <ChevronUp
//           size={10}
//           style={active && dir === "asc" ? { color: BRAND } : undefined}
//           className={active && dir === "asc" ? "" : "text-slate-300"}
//         />
//         <ChevronDown
//           size={10}
//           style={active && dir === "desc" ? { color: BRAND } : undefined}
//           className={active && dir === "desc" ? "" : "text-slate-300"}
//         />
//       </span>
//     </button>
//   </th>
// );

// function Skeleton() {
//   return (
//     <div
//       aria-busy="true"
//       aria-label="Loading orders"
//       className="divide-y divide-slate-200"
//     >
//       {Array.from({ length: 8 }, (_, i) => (
//         <div
//           key={i}
//           className="flex animate-pulse items-center gap-4 px-4 py-5"
//         >
//           <div className="h-5 w-5 bg-slate-200" />
//           <div className="h-4 w-24 bg-slate-200" />
//           <div className="h-4 w-40 bg-slate-200" />
//           <div className="hidden h-4 w-48 bg-slate-200 md:block" />
//           <div className="hidden h-4 w-20 bg-slate-200 lg:block" />
//           <div className="ml-auto h-8 w-16 bg-slate-200" />
//         </div>
//       ))}
//     </div>
//   );
// }

// /* ---------- page ---------- */

// export default function Orders({
//   orders = DEMO,
//   loading = false,
//   onShip,
//   onShipSelected,
//   onAddOrder,
//   onRefresh,
//   onApplyDimensions,
//   onOrderAction, // (action: "view" | "edit" | "clone" | "cancel" | "delete", id) => void
// }) {
//   const isTable = useMediaQuery("(min-width: 1024px)");

//   const [tab, setTab] = useState("new");
//   const [search, setSearch] = useState("");
//   const [payment, setPayment] = useState("all");
//   const [service, setService] = useState("all");
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [pageSize, setPageSize] = useState(() => {
//     try {
//       const v = +localStorage.getItem("zipit-orders-page-size");
//       return PAGE_SIZES.includes(v) ? v : 25;
//     } catch {
//       return 25;
//     }
//   });
//   const [page, setPage] = useState(1);
//   const [selected, setSelected] = useState(() => new Set());

//   const [dims, setDims] = useState({ l: "15", w: "12", h: "10" });
//   const [applyAll, setApplyAll] = useState(true);

//   const [sort, setSort] = useState({ key: "date", dir: "desc" });
//   const [shipping, setShipping] = useState(() => new Set());
//   const firstRun = useRef(true);

//   const debouncedSearch = useDebounced(search);
//   const deferredDims = useDeferredValue(dims);

//   const resetView = () => {
//     setPage(1);
//     setSelected(new Set());
//   };

//   const withReset = (setter) => (value) => {
//     setter(value);
//     resetView();
//   };

//   /* counts per tab: one pass */
//   const counts = useMemo(() => {
//     const c = { new: 0, attention: 0, cancelled: 0 };
//     for (const o of orders) c[o.status] += 1;
//     return c;
//   }, [orders]);

//   const services = useMemo(
//     () => [...new Set(orders.map((o) => o.service))],
//     [orders],
//   );

//   /* filtering: one pass, only when inputs change */
//   const filtered = useMemo(() => {
//     const q = debouncedSearch.trim().toLowerCase();
//     const fromMs = from ? new Date(`${from}T00:00:00`).getTime() : -Infinity;
//     const toMs = to ? new Date(`${to}T23:59:59`).getTime() : Infinity;

//     return orders.filter((o) => {
//       if (o.status !== tab) return false;
//       if (payment !== "all" && o.payment !== payment) return false;
//       if (service !== "all" && o.service !== service) return false;
//       if (o.createdAt < fromMs || o.createdAt > toMs) return false;
//       if (!q) return true;

//       return (
//         o.id.toLowerCase().includes(q) ||
//         o.name.toLowerCase().includes(q) ||
//         o.phone.includes(q) ||
//         o.product.toLowerCase().includes(q) ||
//         o.location.toLowerCase().includes(q)
//       );
//     });
//   }, [orders, tab, payment, service, from, to, debouncedSearch]);

//   /* sorting: copy + sort only when the filtered list or sort changes */
//   const sorted = useMemo(() => {
//     const m = sort.dir === "asc" ? 1 : -1;
//     const get = sort.key === "amount" ? (o) => o.amount : (o) => o.createdAt;

//     return [...filtered].sort((a, b) => (get(a) - get(b)) * m);
//   }, [filtered, sort]);

//   const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
//   const safePage = Math.min(page, totalPages);

//   /* only the current page is ever rendered */
//   const pageRows = useMemo(
//     () => sorted.slice((safePage - 1) * pageSize, safePage * pageSize),
//     [sorted, safePage, pageSize],
//   );

//   const overrideDims = useMemo(() => {
//     const { l, w, h } = deferredDims;
//     return applyAll && +l > 0 && +w > 0 && +h > 0 ? `${l}x${w}x${h}` : null;
//   }, [deferredDims, applyAll]);

//   /* tell the parent when the default dimensions change (debounced) */
//   const debouncedDims = useDebounced(deferredDims, 600);
//   useEffect(() => {
//     if (firstRun.current) {
//       firstRun.current = false;
//       return;
//     }

//     onApplyDimensions?.({ enabled: applyAll, dims: debouncedDims });
//   }, [debouncedDims, applyAll]); // eslint-disable-line react-hooks/exhaustive-deps

//   /* stable handlers so memoized rows don't re-render needlessly */
//   const toggleSelect = useCallback((id) => {
//     setSelected((prev) => {
//       const next = new Set(prev);
//       next.has(id) ? next.delete(id) : next.add(id);
//       return next;
//     });
//   }, []);

//   const handleShip = useCallback(
//     async (id) => {
//       setShipping((prev) => new Set(prev).add(id));

//       try {
//         await onShip?.(id);
//       } finally {
//         setShipping((prev) => {
//           const next = new Set(prev);
//           next.delete(id);
//           return next;
//         });
//       }
//     },
//     [onShip],
//   );
//   const handleMenu = useCallback(
//     (action, id) => onOrderAction?.(action, id),
//     [onOrderAction],
//   );

//   const pageIds = useMemo(() => pageRows.map((o) => o.id), [pageRows]);
//   const selectedOnPage = pageIds.filter((id) => selected.has(id)).length;
//   const allOnPage = pageIds.length > 0 && selectedOnPage === pageIds.length;

//   const toggleAllOnPage = () =>
//     setSelected((prev) => {
//       const next = new Set(prev);
//       pageIds.forEach((id) => (allOnPage ? next.delete(id) : next.add(id)));
//       return next;
//     });

//   const setDim = (k) => (e) =>
//     setDims((d) => ({ ...d, [k]: e.target.value.replace(/[^\d.]/g, "") }));

//   const toggleSort = (key) => {
//     setSort((s) =>
//       s.key === key
//         ? { key, dir: s.dir === "asc" ? "desc" : "asc" }
//         : { key, dir: "desc" },
//     );
//     setPage(1);
//   };

//   const clearFilters = () => {
//     setSearch("");
//     setPayment("all");
//     setService("all");
//     setFrom("");
//     setTo("");
//     resetView();
//   };

//   const downloadCsv = () => {
//     const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
//     const head = [
//       "Order ID",
//       "Customer",
//       "Phone",
//       "Location",
//       "Product",
//       "Weight",
//       "Payment",
//       "Amount",
//       "Status",
//     ];
//     const rows = sorted.map((o) =>
//       [
//         o.id,
//         o.name,
//         o.phone,
//         o.location,
//         o.product,
//         o.weight,
//         o.payment,
//         o.amount,
//         o.status,
//       ]
//         .map(esc)
//         .join(","),
//     );

//     const blob = new Blob([[head.map(esc).join(","), ...rows].join("\n")], {
//       type: "text/csv",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");

//     a.href = url;
//     a.download = `orders-${tab}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const hasFilters =
//     search || payment !== "all" || service !== "all" || from || to;
//   const rangeStart = filtered.length ? (safePage - 1) * pageSize + 1 : 0;
//   const rangeEnd = Math.min(safePage * pageSize, filtered.length);

//   const rowProps = (o) => ({
//     o,
//     dims:
//       overrideDims && o.status !== "cancelled"
//         ? overrideDims
//         : o.dims.join("x"),
//     selected: selected.has(o.id),
//     shipping: shipping.has(o.id),
//     onSelect: toggleSelect,
//     onShip: handleShip,
//     onMenu: handleMenu,
//   });

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
//         .zipit-orders, .zipit-orders * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
//       `}</style>

//       <div className="zipit-orders min-h-screen w-full bg-slate-50 text-left">
//         <Header title="Orders" />

//         {/* pb-28 only on mobile while the floating bulk bar is showing; sm and up is the original p-6 */}
//         <main
//           className={`mx-auto max-w-[1400px] space-y-3 p-2 sm:space-y-5 sm:p-6 ${
//             selected.size > 0 ? "pb-24 sm:pb-6" : ""
//           }`}
//         >
//           {/* tabs */}
//           <div
//             role="tablist"
//             className="flex gap-1 overflow-x-auto border-b border-slate-200 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
//           >
//             {TABS.map(({ key, label, icon: Icon }) => {
//               const active = tab === key;

//               return (
//                 <button
//                   key={key}
//                   role="tab"
//                   aria-selected={active}
//                   onClick={() => withReset(setTab)(key)}
//                   style={
//                     active ? { color: BRAND, borderColor: BRAND } : undefined
//                   }
//                   className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
//                     active
//                       ? ""
//                       : "border-transparent text-slate-600 hover:text-slate-900"
//                   }`}
//                 >
//                   <Icon size={15} /> {label} ({counts[key]})
//                 </button>
//               );
//             })}
//           </div>

//           {/* default parcel dimensions */}
//           {/* <section className="border border-slate-200 bg-white p-4">
//             <h2 className="mb-3 text-sm font-semibold text-slate-900">
//               Default parcel dimensions
//             </h2>

//             <div className="flex flex-wrap items-end gap-3">
//               {[
//                 ["l", "Length (cm)"],
//                 ["w", "Width (cm)"],
//                 ["h", "Height (cm)"],
//               ].map(([k, name]) => (
//                 <label key={k} className="block w-28">
//                   <span className="mb-1 block text-xs font-medium text-slate-700">
//                     {name}
//                   </span>
//                   <input
//                     inputMode="decimal"
//                     value={dims[k]}
//                     onChange={setDim(k)}
//                     className={inputBase}
//                   />
//                 </label>
//               ))}

//               <label className="flex items-center gap-3 py-2 text-sm text-slate-700">
//                 <Toggle checked={applyAll} onChange={setApplyAll} />
//                 Apply to all unshipped orders
//               </label>
//             </div>
//           </section> */}

//           {/* toolbar */}
//           <section className="flex flex-wrap items-center gap-3">
//             {/* actions: on mobile this group goes first (search + CSV + refresh; Add order is hidden);
//                 from sm up it is last in the row, right-aligned, exactly as before (CSV, refresh, Add order) */}
//             <div className="order-first flex w-full items-center gap-2 sm:order-last sm:ml-auto sm:w-auto">
//               {/* mobile only: search sits where the Add order button used to be */}
//               <div className="relative order-1 min-w-0 flex-1 sm:hidden">
//                 <Search
//                   size={15}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//                 <input
//                   value={search}
//                   onChange={(e) => withReset(setSearch)(e.target.value)}
//                   placeholder="Search order, customer, phone"
//                   aria-label="Search orders"
//                   className={`${inputBase} min-h-[44px] pl-9`}
//                 />
//               </div>

//               <button
//                 onClick={downloadCsv}
//                 aria-label="Download CSV"
//                 className="order-2 inline-flex h-11 w-11 items-center justify-center gap-2 border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:order-none sm:h-auto sm:w-auto sm:justify-start"
//               >
//                 <Download size={14} />{" "}
//                 <span className="hidden sm:inline">Download CSV</span>
//               </button>
//               <button
//                 onClick={onRefresh}
//                 aria-label="Refresh orders"
//                 className="order-3 flex h-11 w-11 items-center justify-center border border-slate-300 bg-white p-2.5 text-slate-600 hover:bg-slate-50 sm:order-none sm:inline-block sm:h-auto sm:w-auto"
//               >
//                 <RefreshCw size={15} />
//               </button>
//               <button
//                 onClick={onAddOrder}
//                 style={{ backgroundColor: BRAND }}
//                 className="hidden items-center gap-2 px-4 py-2 text-sm font-semibold uppercase text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 sm:inline-flex"
//               >
//                 <Plus size={15} /> Add order
//               </button>
//             </div>

//             {/* <span className="mr-1 text-sm font-medium text-slate-700">
//               {filtered.length} Orders
//             </span> */}

//             <div className="relative hidden sm:block sm:w-64">
//               <Search
//                 size={15}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />
//               <input
//                 value={search}
//                 onChange={(e) => withReset(setSearch)(e.target.value)}
//                 placeholder="Search order, customer, phone"
//                 aria-label="Search orders"
//                 className={`${inputBase} pl-9`}
//               />
//             </div>

//             {/* <select
//               value={payment}
//               onChange={(e) => withReset(setPayment)(e.target.value)}
//               aria-label="Filter by payment"
//               className={`${inputBase} w-auto`}
//             >
//               <option value="all">All payments</option>
//               <option value="COD">COD</option>
//               <option value="Prepaid">Prepaid</option>
//             </select> */}

//             {/* <select
//               value={service}
//               onChange={(e) => withReset(setService)(e.target.value)}
//               aria-label="Filter by service"
//               className={`${inputBase} w-auto`}
//             >
//               <option value="all">All services</option>
//               {services.map((s) => (
//                 <option key={s} value={s}>
//                   {s}
//                 </option>
//               ))}
//             </select> */}

//             {/* dates, mobile only: two equal columns with small labels */}
//             <div className="grid w-full grid-cols-2 gap-3 sm:hidden">
//               {[
//                 ["From", from, setFrom],
//                 ["To", to, setTo],
//               ].map(([label, value, setter]) => (
//                 <label key={label} className="block min-w-0">
//                   <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
//                     {label}
//                   </span>
//                   <input
//                     type="date"
//                     value={value}
//                     onChange={(e) => withReset(setter)(e.target.value)}
//                     aria-label={`${label} date`}
//                     className={`${inputBase} min-h-[44px]`}
//                   />
//                 </label>
//               ))}
//             </div>

//             {/* dates, sm and up: the original inline pair */}
//             <div className="hidden items-center gap-2 sm:flex">
//               <input
//                 type="date"
//                 value={from}
//                 onChange={(e) => withReset(setFrom)(e.target.value)}
//                 aria-label="From date"
//                 className={`${inputBase} w-auto`}
//               />
//               <span className="text-xs text-slate-500">to</span>
//               <input
//                 type="date"
//                 value={to}
//                 onChange={(e) => withReset(setTo)(e.target.value)}
//                 aria-label="To date"
//                 className={`${inputBase} w-auto`}
//               />
//             </div>

//             {hasFilters && (
//               <button
//                 onClick={clearFilters}
//                 style={{ color: BRAND }}
//                 className="w-full py-1 text-left text-sm font-medium hover:underline sm:w-auto sm:py-0 sm:text-center"
//               >
//                 Clear filters
//               </button>
//             )}
//           </section>

//           {/* bulk bar: floats at the bottom on mobile, inline (original) from sm up */}
//           {selected.size > 0 && (
//             <div
//               style={{ borderColor: BRAND }}
//               className="fixed inset-x-3 bottom-3 z-30 flex flex-wrap items-center justify-between gap-3 border bg-white px-4 py-3 text-sm shadow-lg sm:static sm:z-auto sm:bg-[#745BE7]/5 sm:shadow-none"
//             >
//               <span className="font-medium text-slate-900">
//                 {selected.size} selected
//               </span>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => setSelected(new Set())}
//                   className="min-h-[40px] border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50 sm:min-h-0"
//                 >
//                   Clear
//                 </button>
//                 <button
//                   onClick={() => onShipSelected?.([...selected])}
//                   style={{ backgroundColor: BRAND }}
//                   className="inline-flex min-h-[40px] items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase text-white hover:opacity-90 sm:min-h-0"
//                 >
//                   <Send size={13} /> Ship selected
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* list */}
//           <section className="border border-slate-200 bg-white">
//             {/* empty strip above the table: kept on desktop, hidden on mobile/tablet */}
//             <div className="hidden justify-end border-b border-slate-200 px-4 py-2.5 lg:flex">
//               {/* <button
//                 onClick={downloadCsv}
//                 className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
//               >
//                 <Download size={14} /> Download CSV
//               </button> */}
//             </div>

//             {loading ? (
//               <Skeleton />
//             ) : pageRows.length === 0 ? (
//               <div className="px-4 py-16 text-center">
//                 <p className="text-sm font-medium text-slate-900">
//                   No orders found
//                 </p>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Try a different tab or adjust your filters.
//                 </p>
//                 {hasFilters && (
//                   <button
//                     onClick={clearFilters}
//                     style={{ color: BRAND }}
//                     className="mt-3 text-sm font-semibold hover:underline"
//                   >
//                     Clear filters
//                   </button>
//                 )}
//               </div>
//             ) : isTable ? (
//               <div className="max-h-[calc(100vh-220px)] overflow-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//                 <table className="w-full min-w-[1000px] text-left">
//                   <thead>
//                     <tr className="text-xs text-slate-600">
//                       <th className={`${TH} w-10`}>
//                         <Checkbox
//                           checked={allOnPage}
//                           partial={selectedOnPage > 0 && !allOnPage}
//                           onChange={toggleAllOnPage}
//                           label="Select all orders on this page"
//                         />
//                       </th>
//                       <SortTh
//                         label="Order"
//                         active={sort.key === "date"}
//                         dir={sort.dir}
//                         onClick={() => toggleSort("date")}
//                       />
//                       {["Customer", "Product", "Package"].map((h) => (
//                         <th key={h} className={TH}>
//                           {h}
//                         </th>
//                       ))}
//                       <SortTh
//                         label="Payment"
//                         active={sort.key === "amount"}
//                         dir={sort.dir}
//                         onClick={() => toggleSort("amount")}
//                       />
//                       {["Pickup", "Status"].map((h) => (
//                         <th key={h} className={TH}>
//                           {h}
//                         </th>
//                       ))}
//                       <th className={TH}>
//                         <span className="sr-only">Actions</span>
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {pageRows.map((o) => (
//                       <OrderRow key={o.id} {...rowProps(o)} />
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             ) : (
//               <>
//                 {/* select-all for the cards view (there is no table header here) */}
//                 <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 text-sm text-slate-600">
//                   <Checkbox
//                     touch
//                     checked={allOnPage}
//                     partial={selectedOnPage > 0 && !allOnPage}
//                     onChange={toggleAllOnPage}
//                     label="Select all orders on this page"
//                   />
//                   <span>
//                     {allOnPage
//                       ? "Deselect all on this page"
//                       : "Select all on this page"}
//                   </span>
//                 </div>

//                 <ul className="grid gap-4 bg-slate-50 p-2 sm:p-4 md:grid-cols-2">
//                   {pageRows.map((o) => (
//                     <OrderCard key={o.id} {...rowProps(o)} />
//                   ))}
//                 </ul>
//               </>
//             )}

//             {/* pagination */}
//             <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
//               <div className="flex items-center gap-3">
//                 <span>
//                   {rangeStart}–{rangeEnd} of {filtered.length}
//                 </span>
//                 <label className="flex items-center gap-2">
//                   Rows
//                   <select
//                     value={pageSize}
//                     onChange={(e) => {
//                       setPageSize(+e.target.value);
//                       try {
//                         localStorage.setItem(
//                           "zipit-orders-page-size",
//                           e.target.value,
//                         );
//                       } catch {
//                         /* storage unavailable */
//                       }
//                       resetView();
//                     }}
//                     className="border border-slate-300 bg-white px-2 py-1.5 text-xs focus:border-[#745BE7] focus:outline-none sm:py-1"
//                   >
//                     {PAGE_SIZES.map((n) => (
//                       <option key={n} value={n}>
//                         {n}
//                       </option>
//                     ))}
//                   </select>
//                 </label>
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   onClick={() => setPage(Math.max(1, safePage - 1))}
//                   disabled={safePage === 1}
//                   aria-label="Previous page"
//                   className="border border-slate-300 p-2 disabled:opacity-40 sm:p-1.5"
//                 >
//                   <ChevronLeft size={14} />
//                 </button>
//                 <span>
//                   {safePage} / {totalPages}
//                 </span>
//                 <button
//                   onClick={() => setPage(Math.min(totalPages, safePage + 1))}
//                   disabled={safePage === totalPages}
//                   aria-label="Next page"
//                   className="border border-slate-300 p-2 disabled:opacity-40 sm:p-1.5"
//                 >
//                   <ChevronRight size={14} />
//                 </button>
//               </div>
//             </div>
//           </section>
//         </main>
//       </div>
//     </>
//   );
// }


import {
  memo,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  IndianRupee,
  Plus,
  RefreshCw,
  ChevronDown,
  Info,
  Search,
  Download,
  Send,
  MoreVertical,
  MapPin,
  Phone,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  XCircle,
  PlusCircle,
  Check,
  Minus,
  ChevronUp,
  Eye,
  Pencil,
  Copy,
  Ban,
  Trash2,
} from "lucide-react";

const BRAND = "#745BE7";

/* ---------- demo data (replace with the `orders` prop) ---------- */

const BASE = [
  [
    "Katoshe Jakha",
    "7005798963",
    "Karbi Anglong, 782490",
    "Casio Analog Silver Dial",
    1249,
    [15, 12, 10],
  ],
  [
    "CLEAVER COLLECTION",
    "+919967419273",
    "Mumbai, 400070",
    "G-Shock Silver",
    1999,
    [20, 15, 10],
  ],
  [
    "CLEAVER COLLECTION",
    "+919967419273",
    "Mumbai, 400070",
    "AE 1200 Leather",
    1699,
    [15, 12, 10],
  ],
  [
    "Tshering penzo",
    "+917679644643",
    "Jorethang, 737121",
    "Gshock Metal Full Black",
    2499,
    [15, 12, 10],
  ],
  [
    "One three",
    "+917005286480",
    "Churachandpur, 795128",
    "G-Shock Golden Black",
    1999,
    [15, 12, 10],
  ],
  [
    "Deva -",
    "+919677922642",
    "Erode, 638104",
    "G-Shock Tiffany",
    1999,
    [15, 12, 10],
  ],
  [
    "Murshid Ansari",
    "+919960798268",
    "Thane, 421302",
    "Casio Analog Black",
    1249,
    [15, 12, 10],
  ],
  [
    "Pankaj Tiwari",
    "+917500562146",
    "Kashipur, 244713",
    "Casio Analog Silver Dial",
    1249,
    [15, 12, 10],
  ],
  [
    "Rohit Kumar",
    "+919910350597",
    "East Delhi, 110096",
    "Casio Analog Full Black",
    1249,
    [15, 12, 10],
  ],
  [
    "Manikandanw -",
    "+919790413599",
    "Villupuram, 606401",
    "Casio Analog Cool Look",
    1249,
    [15, 12, 10],
  ],
  [
    "Shiban Pun",
    "+916909214137",
    "Gautam Buddha Nagar, 201301",
    "Sport Tiffany PU",
    1999,
    [15, 12, 10],
  ],
  [
    "Hunny kayat",
    "+917056556375",
    "Rewari, 123501",
    "Casio Analog Cool Look",
    1249,
    [15, 12, 10],
  ],
];

const ISSUES = [
  "Delivery pincode not serviceable",
  "Invalid customer phone number",
  "Address incomplete",
  "Product weight missing",
];

function makeDemo(total = 99) {
  const start = new Date(2026, 9, 28, 22, 21).getTime();

  return Array.from({ length: total }, (_, i) => {
    const [name, phone, location, product, amount, dims] =
      BASE[i % BASE.length];

    return {
      id: `#${1312 - i}`,
      store: "My Store",
      createdAt: start - i * 7 * 36e5,
      name,
      phone,
      location,
      product,
      qty: 1,
      weight: 0.5,
      dims,
      payment: i % 6 === 5 ? "Prepaid" : "COD",
      amount,
      pickup: "Doorstep pickup",
      pickupCity: "Nagpur, 440002",
      service: "Speed Post",
      status: i < 91 ? "new" : i < 98 ? "attention" : "cancelled",
      issue: i >= 91 && i < 98 ? ISSUES[(i - 91) % ISSUES.length] : null,
    };
  });
}

const DEMO = makeDemo();

/* ---------- helpers (created once, not per render) ---------- */

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

const money = (n) => `₹${n.toFixed(2)}`;

const PAGE_SIZES = [10, 25, 50];

const TABS = [
  { key: "new", label: "New", icon: PlusCircle },
  { key: "attention", label: "Needs attention", icon: AlertTriangle },
  { key: "cancelled", label: "Cancelled", icon: XCircle },
];

const STATUS = {
  new: {
    label: "New",
    cls: "",
    style: { backgroundColor: `${BRAND}1A`, color: BRAND },
  },
  attention: { label: "Needs attention", cls: "bg-amber-100 text-amber-800" },
  cancelled: { label: "Cancelled", cls: "bg-slate-200 text-slate-700" },
};

const inputBase =
  "w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]";

const TH = "sticky top-0 z-10 bg-slate-100 px-3 py-3 font-medium";

/* row menu items: [key, label, icon, danger?] */
const MENU_ITEMS = [
  ["view", "View details", Eye],
  ["edit", "Edit order", Pencil],
  ["clone", "Clone order", Copy],
  ["cancel", "Cancel order", Ban, true],
  ["delete", "Delete order", Trash2, true],
];

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);

    setMatches(mq.matches);
    mq.addEventListener("change", onChange);

    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

function useDebounced(value, ms = 250) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms);

    return () => clearTimeout(t);
  }, [value, ms]);

  return debounced;
}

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

/* `touch` enlarges the tap area to ~40px (used only in the mobile card layout) */
const Checkbox = memo(function Checkbox({
  checked,
  partial,
  onChange,
  label,
  touch,
}) {
  const on = checked || partial;

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={partial ? "mixed" : checked}
      aria-label={label}
      onClick={onChange}
      style={on ? { backgroundColor: BRAND, borderColor: BRAND } : undefined}
      className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-1 ${
        touch
          ? "relative after:absolute after:-inset-2.5 after:content-['']"
          : ""
      } ${on ? "" : "border-slate-400 bg-white"}`}
    >
      {checked && <Check size={13} strokeWidth={3} className="text-white" />}
      {partial && !checked && (
        <Minus size={13} strokeWidth={3} className="text-white" />
      )}
    </button>
  );
});

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={checked ? { backgroundColor: BRAND } : undefined}
      className={`relative h-5 w-10 shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 ${
        checked ? "" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 bg-white transition-all ${
          checked ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );
}

function StatusBadge({ status }) {
  const s = STATUS[status];

  return (
    <span
      style={s.style}
      className={`inline-block whitespace-nowrap px-2.5 py-1 text-xs font-medium ${s.cls}`}
    >
      {s.label}
    </span>
  );
}

function PaymentBadge({ payment }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-semibold ${
        payment === "COD"
          ? "bg-amber-100 text-amber-800"
          : "bg-emerald-100 text-emerald-800"
      }`}
    >
      {payment}
    </span>
  );
}

/* `block` = full-width 44px button (used only in the mobile card) */
const ShipButton = memo(function ShipButton({ onClick, busy, block }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      style={{ backgroundColor: BRAND }}
      className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-1 disabled:cursor-wait disabled:opacity-60 ${
        block
          ? "min-h-[44px] flex-1 justify-center px-4 text-sm"
          : "px-3 py-1.5"
      }`}
    >
      {busy ? (
        <RefreshCw size={block ? 15 : 13} className="animate-spin" />
      ) : (
        <Send size={block ? 15 : 13} />
      )}
      {busy ? "Shipping" : "Ship"}
    </button>
  );
});

/* `large` = bordered 44px touch target (used only in the mobile card) */
const RowMenu = memo(function RowMenu({ id, onAction, large }) {
  const [pos, setPos] = useState(null);
  const open = pos !== null;

  // Listeners exist only while a menu is open.
  useEffect(() => {
    if (!open) return;

    const close = () => setPos(null);
    document.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);

    return () => {
      document.removeEventListener("click", close);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const toggle = (e) => {
    e.stopPropagation();
    if (open) return setPos(null);

    const r = e.currentTarget.getBoundingClientRect();
    const menuHeight = 196; // 5 items
    const top =
      r.bottom + menuHeight + 8 > window.innerHeight
        ? r.top - menuHeight - 4
        : r.bottom + 4;

    setPos({ top, right: window.innerWidth - r.right });
  };

  return (
    <div>
      <button
        type="button"
        aria-label="Order actions"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggle}
        className={
          large
            ? "flex h-11 w-11 items-center justify-center border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
            : "p-1.5 text-slate-500 hover:bg-slate-100"
        }
      >
        <MoreVertical size={16} />
      </button>

      {open && (
        <div
          role="menu"
          style={{ top: pos.top, right: pos.right }}
          className="fixed z-30 w-44 border border-slate-200 bg-white py-1 shadow-md"
        >
          {MENU_ITEMS.map(([key, label, Icon, danger]) => (
            <button
              key={key}
              role="menuitem"
              onClick={() => onAction(key, id)}
              className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm ${
                danger
                  ? "text-red-600 hover:bg-red-50"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Icon size={15} className="shrink-0" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
});

/* ---------- rows (memoized: only re-render when their own props change) ---------- */

/* Desktop table row: unchanged. */
const OrderRow = memo(function OrderRow({
  o,
  dims,
  selected,
  shipping,
  onSelect,
  onShip,
  onMenu,
}) {
  return (
    <tr
      className={`border-b border-slate-200 align-top ${selected ? "bg-[#745BE7]/5" : "hover:bg-slate-50"}`}
    >
      <td className="w-10 px-3 py-4">
        <Checkbox
          checked={selected}
          onChange={() => onSelect(o.id)}
          label={`Select order ${o.id}`}
        />
      </td>

      <td className="px-3 py-4">
        <div className="flex items-baseline gap-2">
          <span
            className="text-sm font-semibold underline"
            style={{ color: BRAND }}
          >
            {o.id}
          </span>
          <span className="text-xs text-slate-500">{o.store}</span>
        </div>
        <div className="mt-1 text-xs text-slate-500">
          {dateFmt.format(o.createdAt)}
        </div>
      </td>

      <td className="px-3 py-4">
        <div className="text-sm font-medium text-slate-900">{o.name}</div>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
          <Phone size={12} /> {o.phone}
        </div>
        <div className="mt-1.5 inline-flex items-center gap-1 border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700">
          <MapPin size={11} style={{ color: BRAND }} /> {o.location}
        </div>
      </td>

      <td className="max-w-[200px] px-3 py-4">
        <div className="truncate text-sm text-slate-900" title={o.product}>
          {o.product}
        </div>
        <div className="mt-1 text-xs text-slate-500">Qty {o.qty}</div>
      </td>

      <td className="whitespace-nowrap px-3 py-4">
        <div className="text-sm text-slate-900">{o.weight.toFixed(2)} Kg</div>
        <div className="mt-1 text-xs text-slate-500">{dims}</div>
      </td>

      <td className="whitespace-nowrap px-3 py-4">
        <PaymentBadge payment={o.payment} />
        <div className="mt-1 text-sm font-semibold text-slate-900">
          {money(o.amount)}
        </div>
      </td>

      <td className="px-3 py-4">
        <div className="text-sm text-slate-900">{o.pickup}</div>
        <div className="mt-1 text-xs text-slate-500">{o.pickupCity}</div>
      </td>

      <td className="px-3 py-4">
        <StatusBadge status={o.status} />
        {o.issue && (
          <div className="mt-1.5 max-w-[160px] text-xs leading-snug text-amber-700">
            {o.issue}
          </div>
        )}
      </td>

      <td className="px-3 py-4">
        <div className="flex items-center justify-end gap-1">
          {o.status !== "cancelled" && (
            <ShipButton busy={shipping} onClick={() => onShip(o.id)} />
          )}
          <RowMenu id={o.id} onAction={onMenu} />
        </div>
      </td>
    </tr>
  );
});

/* Mobile / tablet card (shown below 1024px only): only the essentials.
   Order ID + date, status, customer, destination, product, payment + amount,
   and the Ship action. Store, phone, pickup, weight and dimensions live on desktop. */
const OrderCard = memo(function OrderCard({
  o,
  selected,
  shipping,
  onSelect,
  onShip,
  onMenu,
}) {
  return (
    <li
      className={`border border-slate-200 ${selected ? "bg-[#745BE7]/5" : "bg-white"}`}
    >
      {/* header */}
      <div className="flex items-start justify-between gap-3 p-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="pt-0.5">
            <Checkbox
              touch
              checked={selected}
              onChange={() => onSelect(o.id)}
              label={`Select order ${o.id}`}
            />
          </div>
          <div className="min-w-0">
            <div className="text-base font-semibold" style={{ color: BRAND }}>
              {o.id}
            </div>
            <div className="mt-0.5 text-xs text-slate-500">
              {dateFmt.format(o.createdAt)}
            </div>
          </div>
        </div>
        <StatusBadge status={o.status} />
      </div>

      {/* customer, product, payment */}
      <div className="flex items-start justify-between gap-4 border-t border-slate-200 px-4 py-3.5">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-slate-900">{o.name}</div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin size={12} className="shrink-0" />
            <span className="truncate">{o.location}</span>
          </div>
          <div className="mt-2 truncate text-sm text-slate-700">
            {o.product}
            {o.qty > 1 ? ` × ${o.qty}` : ""}
          </div>
        </div>

        <div className="shrink-0 space-y-1 text-right">
          <PaymentBadge payment={o.payment} />
          <div className="text-base font-semibold text-slate-900">
            {money(o.amount)}
          </div>
        </div>
      </div>

      {/* what needs fixing (only for "Needs attention" orders) */}
      {o.issue && (
        <div className="border-t border-slate-200 px-4 py-3">
          <div className="border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs text-amber-800">
            {o.issue}
          </div>
        </div>
      )}

      {/* actions */}
      <div className="flex items-center gap-2 border-t border-slate-200 p-3">
        {o.status !== "cancelled" ? (
          <ShipButton block busy={shipping} onClick={() => onShip(o.id)} />
        ) : (
          <span className="flex-1 px-1 text-sm text-slate-500">
            This order was cancelled.
          </span>
        )}
        <RowMenu large id={o.id} onAction={onMenu} />
      </div>
    </li>
  );
});

const SortTh = ({ label, active, dir, onClick }) => (
  <th
    aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
    className={TH}
  >
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 font-medium hover:text-slate-900"
    >
      {label}
      <span className="flex flex-col leading-none">
        <ChevronUp
          size={10}
          style={active && dir === "asc" ? { color: BRAND } : undefined}
          className={active && dir === "asc" ? "" : "text-slate-300"}
        />
        <ChevronDown
          size={10}
          style={active && dir === "desc" ? { color: BRAND } : undefined}
          className={active && dir === "desc" ? "" : "text-slate-300"}
        />
      </span>
    </button>
  </th>
);

function Skeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading orders"
      className="divide-y divide-slate-200"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          className="flex animate-pulse items-center gap-4 px-4 py-5"
        >
          <div className="h-5 w-5 bg-slate-200" />
          <div className="h-4 w-24 bg-slate-200" />
          <div className="h-4 w-40 bg-slate-200" />
          <div className="hidden h-4 w-48 bg-slate-200 md:block" />
          <div className="hidden h-4 w-20 bg-slate-200 lg:block" />
          <div className="ml-auto h-8 w-16 bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

/* ---------- page ---------- */

export default function Orders({
  orders = DEMO,
  loading = false,
  onShip,
  onShipSelected,
  onAddOrder,
  onRefresh,
  onApplyDimensions,
  onOrderAction, // (action: "view" | "edit" | "clone" | "cancel" | "delete", id) => void
}) {
  const isTable = useMediaQuery("(min-width: 1024px)");

  const [tab, setTab] = useState("new");
  const [search, setSearch] = useState("");
  const [payment, setPayment] = useState("all");
  const [service, setService] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [pageSize, setPageSize] = useState(() => {
    try {
      const v = +localStorage.getItem("zipit-orders-page-size");
      return PAGE_SIZES.includes(v) ? v : 25;
    } catch {
      return 25;
    }
  });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(() => new Set());

  const [dims, setDims] = useState({ l: "15", w: "12", h: "10" });
  const [applyAll, setApplyAll] = useState(true);

  const [sort, setSort] = useState({ key: "date", dir: "desc" });
  const [shipping, setShipping] = useState(() => new Set());
  const firstRun = useRef(true);

  const debouncedSearch = useDebounced(search);
  const deferredDims = useDeferredValue(dims);

  const resetView = () => {
    setPage(1);
    setSelected(new Set());
  };

  const withReset = (setter) => (value) => {
    setter(value);
    resetView();
  };

  /* counts per tab: one pass */
  const counts = useMemo(() => {
    const c = { new: 0, attention: 0, cancelled: 0 };
    for (const o of orders) c[o.status] += 1;
    return c;
  }, [orders]);

  const services = useMemo(
    () => [...new Set(orders.map((o) => o.service))],
    [orders],
  );

  /* filtering: one pass, only when inputs change */
  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    const fromMs = from ? new Date(`${from}T00:00:00`).getTime() : -Infinity;
    const toMs = to ? new Date(`${to}T23:59:59`).getTime() : Infinity;

    return orders.filter((o) => {
      if (o.status !== tab) return false;
      if (payment !== "all" && o.payment !== payment) return false;
      if (service !== "all" && o.service !== service) return false;
      if (o.createdAt < fromMs || o.createdAt > toMs) return false;
      if (!q) return true;

      return (
        o.id.toLowerCase().includes(q) ||
        o.name.toLowerCase().includes(q) ||
        o.phone.includes(q) ||
        o.product.toLowerCase().includes(q) ||
        o.location.toLowerCase().includes(q)
      );
    });
  }, [orders, tab, payment, service, from, to, debouncedSearch]);

  /* sorting: copy + sort only when the filtered list or sort changes */
  const sorted = useMemo(() => {
    const m = sort.dir === "asc" ? 1 : -1;
    const get = sort.key === "amount" ? (o) => o.amount : (o) => o.createdAt;

    return [...filtered].sort((a, b) => (get(a) - get(b)) * m);
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);

  /* only the current page is ever rendered */
  const pageRows = useMemo(
    () => sorted.slice((safePage - 1) * pageSize, safePage * pageSize),
    [sorted, safePage, pageSize],
  );

  const overrideDims = useMemo(() => {
    const { l, w, h } = deferredDims;
    return applyAll && +l > 0 && +w > 0 && +h > 0 ? `${l}x${w}x${h}` : null;
  }, [deferredDims, applyAll]);

  /* tell the parent when the default dimensions change (debounced) */
  const debouncedDims = useDebounced(deferredDims, 600);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }

    onApplyDimensions?.({ enabled: applyAll, dims: debouncedDims });
  }, [debouncedDims, applyAll]); // eslint-disable-line react-hooks/exhaustive-deps

  /* stable handlers so memoized rows don't re-render needlessly */
  const toggleSelect = useCallback((id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const handleShip = useCallback(
    async (id) => {
      setShipping((prev) => new Set(prev).add(id));

      try {
        await onShip?.(id);
      } finally {
        setShipping((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }
    },
    [onShip],
  );
  const handleMenu = useCallback(
    (action, id) => onOrderAction?.(action, id),
    [onOrderAction],
  );

  const pageIds = useMemo(() => pageRows.map((o) => o.id), [pageRows]);
  const selectedOnPage = pageIds.filter((id) => selected.has(id)).length;
  const allOnPage = pageIds.length > 0 && selectedOnPage === pageIds.length;

  const toggleAllOnPage = () =>
    setSelected((prev) => {
      const next = new Set(prev);
      pageIds.forEach((id) => (allOnPage ? next.delete(id) : next.add(id)));
      return next;
    });

  const setDim = (k) => (e) =>
    setDims((d) => ({ ...d, [k]: e.target.value.replace(/[^\d.]/g, "") }));

  const toggleSort = (key) => {
    setSort((s) =>
      s.key === key
        ? { key, dir: s.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "desc" },
    );
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setPayment("all");
    setService("all");
    setFrom("");
    setTo("");
    resetView();
  };

  const downloadCsv = () => {
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const head = [
      "Order ID",
      "Customer",
      "Phone",
      "Location",
      "Product",
      "Weight",
      "Payment",
      "Amount",
      "Status",
    ];
    const rows = sorted.map((o) =>
      [
        o.id,
        o.name,
        o.phone,
        o.location,
        o.product,
        o.weight,
        o.payment,
        o.amount,
        o.status,
      ]
        .map(esc)
        .join(","),
    );

    const blob = new Blob([[head.map(esc).join(","), ...rows].join("\n")], {
      type: "text/csv",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `orders-${tab}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const hasFilters =
    search || payment !== "all" || service !== "all" || from || to;
  const rangeStart = filtered.length ? (safePage - 1) * pageSize + 1 : 0;
  const rangeEnd = Math.min(safePage * pageSize, filtered.length);

  const rowProps = (o) => ({
    o,
    dims:
      overrideDims && o.status !== "cancelled"
        ? overrideDims
        : o.dims.join("x"),
    selected: selected.has(o.id),
    shipping: shipping.has(o.id),
    onSelect: toggleSelect,
    onShip: handleShip,
    onMenu: handleMenu,
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .zipit-orders, .zipit-orders * { font-family: 'Inter', system-ui, sans-serif; border-radius: 0 !important; }
      `}</style>

      <div className="zipit-orders min-h-screen w-full bg-slate-50 text-left">
        <Header title="Orders" />

        {/* pb-28 only on mobile while the floating bulk bar is showing; sm and up is the original p-6 */}
        <main
          className={`mx-auto max-w-[1400px] space-y-3 p-2 sm:space-y-5 sm:p-6 ${
            selected.size > 0 ? "pb-24 sm:pb-6" : ""
          }`}
        >
          {/* tabs */}
          <div
            role="tablist"
            className="flex gap-1 overflow-x-auto border-b border-slate-200 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {TABS.map(({ key, label, icon: Icon }) => {
              const active = tab === key;

              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => withReset(setTab)(key)}
                  style={
                    active ? { color: BRAND, borderColor: BRAND } : undefined
                  }
                  className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? ""
                      : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon size={15} /> {label} ({counts[key]})
                </button>
              );
            })}
          </div>

          {/* default parcel dimensions */}
          {/* <section className="border border-slate-200 bg-white p-4">
            <h2 className="mb-3 text-sm font-semibold text-slate-900">
              Default parcel dimensions
            </h2>

            <div className="flex flex-wrap items-end gap-3">
              {[
                ["l", "Length (cm)"],
                ["w", "Width (cm)"],
                ["h", "Height (cm)"],
              ].map(([k, name]) => (
                <label key={k} className="block w-28">
                  <span className="mb-1 block text-xs font-medium text-slate-700">
                    {name}
                  </span>
                  <input
                    inputMode="decimal"
                    value={dims[k]}
                    onChange={setDim(k)}
                    className={inputBase}
                  />
                </label>
              ))}

              <label className="flex items-center gap-3 py-2 text-sm text-slate-700">
                <Toggle checked={applyAll} onChange={setApplyAll} />
                Apply to all unshipped orders
              </label>
            </div>
          </section> */}

          {/* toolbar */}
          <section className="flex flex-wrap items-center gap-3">
            {/* actions: on mobile this group goes first (search + CSV + refresh; Add order is hidden);
                from sm up it is last in the row, right-aligned, exactly as before (CSV, refresh, Add order) */}
            <div className="order-first flex w-full items-center gap-2 sm:order-last sm:ml-auto sm:w-auto">
              {/* mobile only: search sits where the Add order button used to be */}
              <div className="relative order-1 min-w-0 flex-1 sm:hidden">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => withReset(setSearch)(e.target.value)}
                  placeholder="Search order, customer, phone"
                  aria-label="Search orders"
                  className={`${inputBase} min-h-[44px] pl-9`}
                />
              </div>

              <button
                onClick={downloadCsv}
                aria-label="Download CSV"
                className="order-2 inline-flex h-11 w-11 items-center justify-center gap-2 border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:order-none sm:h-auto sm:w-auto sm:justify-start"
              >
                <Download size={14} />{" "}
                <span className="hidden sm:inline">Download CSV</span>
              </button>
              <button
                onClick={onRefresh}
                aria-label="Refresh orders"
                className="order-3 flex h-11 w-11 items-center justify-center border border-slate-300 bg-white p-2.5 text-slate-600 hover:bg-slate-50 sm:order-none sm:inline-block sm:h-auto sm:w-auto"
              >
                <RefreshCw size={15} />
              </button>
              <button
                onClick={onAddOrder}
                style={{ backgroundColor: BRAND }}
                className="hidden items-center gap-2 px-4 py-2 text-sm font-semibold uppercase text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 sm:inline-flex"
              >
                <Plus size={15} /> Add order
              </button>
            </div>

            {/* <span className="mr-1 text-sm font-medium text-slate-700">
              {filtered.length} Orders
            </span> */}

            <div className="relative hidden sm:block sm:w-64">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => withReset(setSearch)(e.target.value)}
                placeholder="Search order, customer, phone"
                aria-label="Search orders"
                className={`${inputBase} pl-9`}
              />
            </div>

            {/* <select
              value={payment}
              onChange={(e) => withReset(setPayment)(e.target.value)}
              aria-label="Filter by payment"
              className={`${inputBase} w-auto`}
            >
              <option value="all">All payments</option>
              <option value="COD">COD</option>
              <option value="Prepaid">Prepaid</option>
            </select> */}

            {/* <select
              value={service}
              onChange={(e) => withReset(setService)(e.target.value)}
              aria-label="Filter by service"
              className={`${inputBase} w-auto`}
            >
              <option value="all">All services</option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select> */}

            {/* dates, mobile only: two equal columns with small labels */}
            <div className="grid w-full grid-cols-2 gap-3 sm:hidden">
              {[
                ["From", from, setFrom],
                ["To", to, setTo],
              ].map(([label, value, setter]) => (
                <label key={label} className="block min-w-0">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {label}
                  </span>
                  <input
                    type="date"
                    value={value}
                    onChange={(e) => withReset(setter)(e.target.value)}
                    aria-label={`${label} date`}
                    className={`${inputBase} min-h-[44px]`}
                  />
                </label>
              ))}
            </div>

            {/* dates, sm and up: the original inline pair */}
            <div className="hidden items-center gap-2 sm:flex">
              <input
                type="date"
                value={from}
                onChange={(e) => withReset(setFrom)(e.target.value)}
                aria-label="From date"
                className={`${inputBase} w-auto`}
              />
              <span className="text-xs text-slate-500">to</span>
              <input
                type="date"
                value={to}
                onChange={(e) => withReset(setTo)(e.target.value)}
                aria-label="To date"
                className={`${inputBase} w-auto`}
              />
            </div>

            {hasFilters && (
              <button
                onClick={clearFilters}
                style={{ color: BRAND }}
                className="w-full py-1 text-left text-sm font-medium hover:underline sm:w-auto sm:py-0 sm:text-center"
              >
                Clear filters
              </button>
            )}
          </section>

          {/* bulk bar: floats at the bottom on mobile, inline (original) from sm up */}
          {selected.size > 0 && (
            <div
              style={{ borderColor: BRAND }}
              className="fixed inset-x-3 bottom-3 z-30 flex flex-wrap items-center justify-between gap-3 border bg-white px-4 py-3 text-sm shadow-lg sm:static sm:z-auto sm:bg-[#745BE7]/5 sm:shadow-none"
            >
              <span className="font-medium text-slate-900">
                {selected.size} selected
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelected(new Set())}
                  className="min-h-[40px] border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50 sm:min-h-0"
                >
                  Clear
                </button>
                <button
                  onClick={() => onShipSelected?.([...selected])}
                  style={{ backgroundColor: BRAND }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase text-white hover:opacity-90 sm:min-h-0"
                >
                  <Send size={13} /> Ship selected
                </button>
              </div>
            </div>
          )}

          {/* list */}
          <section className="border border-slate-200 bg-white">
            {loading ? (
              <Skeleton />
            ) : pageRows.length === 0 ? (
              <div className="px-4 py-16 text-center">
                <p className="text-sm font-medium text-slate-900">
                  No orders found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Try a different tab or adjust your filters.
                </p>
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    style={{ color: BRAND }}
                    className="mt-3 text-sm font-semibold hover:underline"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            ) : isTable ? (
              <div className="max-h-[calc(100vh-220px)] overflow-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                <table className="w-full min-w-[1000px] text-left">
                  <thead>
                    <tr className="text-xs text-slate-600">
                      <th className={`${TH} w-10`}>
                        <Checkbox
                          checked={allOnPage}
                          partial={selectedOnPage > 0 && !allOnPage}
                          onChange={toggleAllOnPage}
                          label="Select all orders on this page"
                        />
                      </th>
                      <th className={TH}>Order</th>
                      {["Customer", "Product", "Package"].map((h) => (
                        <th key={h} className={TH}>
                          {h}
                        </th>
                      ))}
                      <th className={TH}>Payment</th>
                      {["Pickup", "Status"].map((h) => (
                        <th key={h} className={TH}>
                          {h}
                        </th>
                      ))}
                      <th className={TH}>
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map((o) => (
                      <OrderRow key={o.id} {...rowProps(o)} />
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <>
                {/* select-all for the cards view (there is no table header here) */}
                <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 text-sm text-slate-600">
                  <Checkbox
                    touch
                    checked={allOnPage}
                    partial={selectedOnPage > 0 && !allOnPage}
                    onChange={toggleAllOnPage}
                    label="Select all orders on this page"
                  />
                  <span>
                    {allOnPage
                      ? "Deselect all on this page"
                      : "Select all on this page"}
                  </span>
                </div>

                <ul className="grid gap-4 bg-slate-50 p-2 sm:p-4 md:grid-cols-2">
                  {pageRows.map((o) => (
                    <OrderCard key={o.id} {...rowProps(o)} />
                  ))}
                </ul>
              </>
            )}

            {/* pagination */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
              <div className="flex items-center gap-3">
                <span>
                  {rangeStart}–{rangeEnd} of {filtered.length}
                </span>
                <label className="flex items-center gap-2">
                  Rows
                  <select
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(+e.target.value);
                      try {
                        localStorage.setItem(
                          "zipit-orders-page-size",
                          e.target.value,
                        );
                      } catch {
                        /* storage unavailable */
                      }
                      resetView();
                    }}
                    className="border border-slate-300 bg-white px-2 py-1.5 text-xs focus:border-[#745BE7] focus:outline-none sm:py-1"
                  >
                    {PAGE_SIZES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(Math.max(1, safePage - 1))}
                  disabled={safePage === 1}
                  aria-label="Previous page"
                  className="border border-slate-300 p-2 disabled:opacity-40 sm:p-1.5"
                >
                  <ChevronLeft size={14} />
                </button>
                <span>
                  {safePage} / {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, safePage + 1))}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="border border-slate-300 p-2 disabled:opacity-40 sm:p-1.5"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}