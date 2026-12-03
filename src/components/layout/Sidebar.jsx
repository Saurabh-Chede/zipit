import { NavLink } from "react-router-dom";
import { sidebarItems } from "../../data/navigation.js";

/* Hover-to-expand overlay sidebar (Tailwind) built for your layout CSS:
     .app  { display:flex }   .main { margin-left: var(--sidebar-w) }
   - `fixed` + z-index 1000: expanding on hover floats OVER the page and never moves `.main`.
   - No spacer, no JS state: pure CSS hover / keyboard-focus.
   - Widths come from your CSS variables: --sidebar-w (rail) and --sidebar-expanded-w (panel).
   - Hidden under 720px, same as your old `.sidebar { display:none }` rule.
   - Logo image is shown with its original colours. */

/* gap only exists while expanded, so a collapsed icon sits exactly in the centre (no extra space on its right) */
const ITEM_BASE =
  "flex w-full items-center justify-center gap-0 overflow-hidden whitespace-nowrap px-3 py-3 text-sm font-medium " +
  "!no-underline !border-0 !shadow-none transition-colors " +
  "group-hover:justify-start group-hover:gap-3 group-focus-within:justify-start group-focus-within:gap-3 " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white";

const ITEM_IDLE =
  "!bg-transparent !text-[#D4D0F5] hover:!bg-white/10 hover:!text-white";
const ITEM_ACTIVE = "!bg-white/80 !font-semibold !text-[var(--navy,#0F1647)]";

const LABEL =
  "max-w-0  whitespace-nowrap opacity-0 transition-[opacity,max-width] duration-200 " +
  "group-hover:max-w-[150px] group-hover:opacity-100 group-focus-within:max-w-[150px] group-focus-within:opacity-100";

export default function Sidebar({ items = sidebarItems }) {
  return (
    <nav
      aria-label="Main navigation"
      className={
        "group fixed inset-y-0 left-0 z-[1000] flex flex-col overflow-y-auto overflow-x-hidden " +
        "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
        "bg-[#170a8b] font-['Inter',sans-serif] transition-[width,box-shadow] duration-200 " +
        "w-[var(--sidebar-w,72px)] hover:w-[var(--sidebar-expanded-w,220px)] hover:shadow-2xl " +
        "focus-within:w-[var(--sidebar-expanded-w,220px)] focus-within:shadow-2xl max-[720px]:hidden"
      }
    >
      {/* Logo */}
      <div className="flex items-center justify-center border-b border-white/10 px-3 py-3.5 group-hover:justify-start group-focus-within:justify-start">
        <img
          src="https://zipit.co.in/__l5e/assets-v1/6d8e5991-08e6-475c-a3b1-eba3330e3e98/zipit-vertical-web.png"
          alt="ZIPIT"
          className="h-11 w-11 shrink-0 object-contain"
        />
      </div>

      {/* Navigation Items */}
      <div className="flex flex-1 flex-col gap-1 p-2">
        {items.map(({ id, label, icon: Icon, to }) =>
          to ? (
            <NavLink
              key={id}
              to={to}
              aria-label={label}
              className={({ isActive }) =>
                `${ITEM_BASE} ${isActive ? ITEM_ACTIVE : ITEM_IDLE}`
              }
            >
              <Icon
                size={20}
                strokeWidth={2}
                className="shrink-0 !text-current"
              />
              <span className={LABEL}>{label}</span>
            </NavLink>
          ) : (
            <button
              key={id}
              type="button"
              aria-label={label}
              className={`${ITEM_BASE} ${ITEM_IDLE}`}
            >
              <Icon
                size={20}
                strokeWidth={2}
                className="shrink-0 !text-current"
              />
              <span className={LABEL}>{label}</span>
            </button>
          ),
        )}
      </div>
    </nav>
  );
}