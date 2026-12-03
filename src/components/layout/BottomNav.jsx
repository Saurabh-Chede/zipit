// import { useEffect, useState } from "react";
// import { NavLink, useLocation, useNavigate } from "react-router-dom";
// import {
//   Home,
//   MoreHorizontal,
//   Package,
//   PlusCircle,
//   Search,
//   X,
// } from "lucide-react";
// import { sidebarItems } from "../../data/navigation.js";

// /**
//  * Mobile bottom navigation (Tailwind) — shown only under 720px, the same
//  * breakpoint where your <Sidebar /> hides itself.
//  *
//  *   [ Home | Orders | Add Order | More ]  (  Search  )
//  *
//  * - "More" opens a bottom sheet with every item from `sidebarItems`.
//  * - Theme #745BE7. Corners are square by default (matches the rest of the
//  *   app); pass `rounded` for the floating pill look of the reference.
//  *
//  * Usage (next to <Sidebar /> in your layout):
//  *   <Sidebar />
//  *   <BottomNav />
//  * and give your page content `max-[720px]:pb-28` so the bar never covers it.
//  */

// const BRAND = "#745BE7";

// const PRIMARY = [
//   { id: "home", label: "Home", icon: Home, to: "/dashboard" },
//   { id: "orders", label: "Orders", icon: Package, to: "/orders" },
//   { id: "add-order", label: "Add Order", icon: PlusCircle, to: "/add-order" },
// ];

// export default function BottomNav({
//   items = sidebarItems,
//   searchTo = "/orders",
//   onSearch,
//   rounded = false,
// }) {
//   const navigate = useNavigate();
//   const { pathname } = useLocation();

//   const [sheetOpen, setSheetOpen] = useState(false);
//   const [mounted, setMounted] = useState(false);
//   const [visible, setVisible] = useState(false);

//   // corner styles: square by default, pill/circle when `rounded`
//   const R = rounded
//     ? {
//         bar: "rounded-[28px]",
//         circle: "rounded-full",
//         tab: "rounded-3xl",
//         sheet: "rounded-t-3xl",
//         tile: "rounded-2xl",
//       }
//     : { bar: "", circle: "", tab: "", sheet: "", tile: "" };

//   // close the sheet whenever the route changes
//   useEffect(() => {
//     setSheetOpen(false);
//   }, [pathname]);

//   // smooth open / close: stay mounted while sliding out
//   useEffect(() => {
//     if (sheetOpen) {
//       setMounted(true);
//       let id2;
//       const id1 = requestAnimationFrame(() => {
//         id2 = requestAnimationFrame(() => setVisible(true));
//       });
//       return () => {
//         cancelAnimationFrame(id1);
//         cancelAnimationFrame(id2);
//       };
//     }
//     setVisible(false);
//     const t = setTimeout(() => setMounted(false), 200);
//     return () => clearTimeout(t);
//   }, [sheetOpen]);

//   // Escape to close + lock page scroll while the sheet is open
//   useEffect(() => {
//     if (!sheetOpen) return undefined;
//     const onKey = (e) => e.key === "Escape" && setSheetOpen(false);
//     window.addEventListener("keydown", onKey);
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = prev;
//     };
//   }, [sheetOpen]);

//   const tabCls = (active) =>
//     `flex min-w-[64px] flex-1 flex-col items-center gap-0.5 px-2 py-2 text-[11px] font-medium transition-colors ${R.tab} ${
//       active
//         ? "bg-[#745BE7]/10 text-[#745BE7]"
//         : "text-slate-500 hover:text-slate-800"
//     }`;

//   // everything that is not already a primary tab goes into the "More" sheet
//   const moreItems = items.filter((i) => !PRIMARY.some((p) => p.to === i.to));

//   return (
//     <>
//       {/* Bar */}
//       <nav
//         aria-label="Bottom navigation"
//         className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-3 font-['Inter',sans-serif] min-[721px]:hidden"
//       >
//         <div
//           className={`flex flex-1 items-center justify-between gap-1 border border-slate-200 bg-white p-1.5 shadow-lg ${R.bar}`}
//         >
//           {PRIMARY.map(({ id, label, icon: Icon, to }) => (
//             <NavLink
//               key={id}
//               to={to}
//               className={({ isActive }) => tabCls(isActive)}
//             >
//               <Icon size={20} strokeWidth={1.8} />
//               {label}
//             </NavLink>
//           ))}

//           <button
//             type="button"
//             aria-label="More"
//             aria-expanded={sheetOpen}
//             onClick={() => setSheetOpen((v) => !v)}
//             className={tabCls(sheetOpen)}
//           >
//             <MoreHorizontal size={20} strokeWidth={1.8} />
//             More
//           </button>
//         </div>

//         <button
//           type="button"
//           aria-label="Search"
//           onClick={() => (onSearch ? onSearch() : navigate(searchTo))}
//           className={`flex h-14 w-14 shrink-0 items-center justify-center border border-slate-200 bg-white text-slate-600 shadow-lg transition active:scale-95 ${R.circle}`}
//         >
//           <Search size={20} strokeWidth={1.8} />
//         </button>
//       </nav>

//       {/* "More" bottom sheet */}
//       {mounted && (
//         <div
//           className="fixed inset-0 z-[60] font-['Inter',sans-serif] min-[721px]:hidden"
//           role="dialog"
//           aria-modal="true"
//           aria-label="More navigation"
//         >
//           <div
//             onClick={() => setSheetOpen(false)}
//             className={`absolute inset-0 bg-slate-900/50 transition-opacity duration-200 motion-reduce:transition-none ${
//               visible ? "opacity-100" : "opacity-0"
//             }`}
//           />

//           <div
//             className={`absolute inset-x-0 bottom-0 max-h-[75vh] overflow-y-auto border-t border-slate-200 bg-white pb-[calc(1rem+env(safe-area-inset-bottom))] transition-transform duration-200 ease-out motion-reduce:transition-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${R.sheet} ${
//               visible ? "translate-y-0" : "translate-y-full"
//             }`}
//           >
//             <div
//               style={{ backgroundColor: BRAND }}
//               className="h-1 w-full"
//               aria-hidden="true"
//             />
//             <div className="flex items-center justify-between px-4 py-3">
//               <h2 className="text-base font-bold text-slate-900">Menu</h2>
//               <button
//                 type="button"
//                 aria-label="Close"
//                 onClick={() => setSheetOpen(false)}
//                 className="flex h-8 w-8 items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="grid grid-cols-3 gap-2 px-4">
//               {moreItems.map(({ id, label, icon: Icon, to }) => {
//                 const base = `flex flex-col items-center gap-2 border px-2 py-4 text-center text-xs font-medium transition-colors ${R.tile}`;
//                 const inner = (
//                   <>
//                     <Icon size={22} strokeWidth={1.8} />
//                     <span className="leading-tight">{label}</span>
//                   </>
//                 );
//                 return to ? (
//                   <NavLink
//                     key={id}
//                     to={to}
//                     className={({ isActive }) =>
//                       `${base} ${
//                         isActive
//                           ? "border-[#745BE7] bg-[#745BE7]/10 text-[#745BE7]"
//                           : "border-slate-200 text-slate-600 hover:border-[#745BE7] hover:text-[#745BE7]"
//                       }`
//                     }
//                   >
//                     {inner}
//                   </NavLink>
//                 ) : (
//                   <button
//                     key={id}
//                     type="button"
//                     className={`${base} border-slate-200 text-slate-600 hover:border-[#745BE7] hover:text-[#745BE7]`}
//                   >
//                     {inner}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Home, MoreHorizontal, Package, PlusCircle, X } from "lucide-react";
import { sidebarItems } from "../../data/navigation.js";

/**
 * Mobile bottom navigation (Tailwind) — shown only under 720px, the same
 * breakpoint where your <Sidebar /> hides itself.
 *
 *   [ Home | Orders | Add Order | More ]
 *
 * - "More" opens a bottom sheet with every item from `sidebarItems`.
 * - Theme #745BE7. Corners are square by default (matches the rest of the
 *   app); pass `rounded` for the floating pill look of the reference.
 *
 * Usage (next to <Sidebar /> in your layout):
 *   <Sidebar />
 *   <BottomNav />
 * and give your page content `max-[720px]:pb-28` so the bar never covers it.
 */

const BRAND = "#745BE7";

const PRIMARY = [
  { id: "home", label: "Home", icon: Home, to: "/dashboard" },
  { id: "orders", label: "Orders", icon: Package, to: "/orders" },
  { id: "add-order", label: "Add Order", icon: PlusCircle, to: "/add-order" },
];

export default function BottomNav({ items = sidebarItems, rounded = false }) {
  const { pathname } = useLocation();

  const [sheetOpen, setSheetOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  // corner styles: square by default, pill/circle when `rounded`
  const R = rounded
    ? {
        bar: "rounded-[28px]",
        tab: "rounded-3xl",
        sheet: "rounded-t-3xl",
        tile: "rounded-2xl",
      }
    : { bar: "", tab: "", sheet: "", tile: "" };

  // close the sheet whenever the route changes
  useEffect(() => {
    setSheetOpen(false);
  }, [pathname]);

  // smooth open / close: stay mounted while sliding out
  useEffect(() => {
    if (sheetOpen) {
      setMounted(true);
      let id2;
      const id1 = requestAnimationFrame(() => {
        id2 = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(id1);
        cancelAnimationFrame(id2);
      };
    }
    setVisible(false);
    const t = setTimeout(() => setMounted(false), 200);
    return () => clearTimeout(t);
  }, [sheetOpen]);

  // Escape to close + lock page scroll while the sheet is open
  useEffect(() => {
    if (!sheetOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setSheetOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [sheetOpen]);

  const tabCls = (active) =>
    `flex min-w-[64px] flex-1 flex-col items-center gap-0.5 px-2 py-2 text-[11px] font-medium transition-colors ${R.tab} ${
      active
        ? "bg-[#745BE7]/10 text-[#745BE7]"
        : "text-slate-500 hover:text-slate-800"
    }`;

  // everything that is not already a primary tab goes into the "More" sheet
  const moreItems = items.filter((i) => !PRIMARY.some((p) => p.to === i.to));

  return (
    <>
      {/* Bar */}
      <nav
        aria-label="Bottom navigation"
        className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-3 font-['Inter',sans-serif] min-[721px]:hidden"
      >
        <div
          className={`flex flex-1 items-center justify-between gap-1 border border-slate-200 bg-white p-1.5 shadow-lg ${R.bar}`}
        >
          {PRIMARY.map(({ id, label, icon: Icon, to }) => (
            <NavLink
              key={id}
              to={to}
              className={({ isActive }) => tabCls(isActive)}
            >
              <Icon size={20} strokeWidth={1.8} />
              {label}
            </NavLink>
          ))}

          <button
            type="button"
            aria-label="More"
            aria-expanded={sheetOpen}
            onClick={() => setSheetOpen((v) => !v)}
            className={tabCls(sheetOpen)}
          >
            <MoreHorizontal size={20} strokeWidth={1.8} />
            More
          </button>
        </div>

      </nav>

      {/* "More" bottom sheet */}
      {mounted && (
        <div
          className="fixed inset-0 z-[60] font-['Inter',sans-serif] min-[721px]:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="More navigation"
        >
          <div
            onClick={() => setSheetOpen(false)}
            className={`absolute inset-0 bg-slate-900/50 transition-opacity duration-200 motion-reduce:transition-none ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            className={`absolute inset-x-0 bottom-0 max-h-[75vh] overflow-y-auto border-t border-slate-200 bg-white pb-[calc(1rem+env(safe-area-inset-bottom))] transition-transform duration-200 ease-out motion-reduce:transition-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${R.sheet} ${
              visible ? "translate-y-0" : "translate-y-full"
            }`}
          >
            <div
              style={{ backgroundColor: BRAND }}
              className="h-1 w-full"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between px-4 py-3">
              <h2 className="text-base font-bold text-slate-900">Menu</h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSheetOpen(false)}
                className="flex h-8 w-8 items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 px-4">
              {moreItems.map(({ id, label, icon: Icon, to }) => {
                const base = `flex flex-col items-center gap-2 border px-2 py-4 text-center text-xs font-medium transition-colors ${R.tile}`;
                const inner = (
                  <>
                    <Icon size={22} strokeWidth={1.8} />
                    <span className="leading-tight">{label}</span>
                  </>
                );
                return to ? (
                  <NavLink
                    key={id}
                    to={to}
                    className={({ isActive }) =>
                      `${base} ${
                        isActive
                          ? "border-[#745BE7] bg-[#745BE7]/10 text-[#745BE7]"
                          : "border-slate-200 text-slate-600 hover:border-[#745BE7] hover:text-[#745BE7]"
                      }`
                    }
                  >
                    {inner}
                  </NavLink>
                ) : (
                  <button
                    key={id}
                    type="button"
                    className={`${base} border-slate-200 text-slate-600 hover:border-[#745BE7] hover:text-[#745BE7]`}
                  >
                    {inner}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}