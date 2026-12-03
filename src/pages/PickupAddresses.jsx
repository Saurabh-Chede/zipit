import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

/* Tailwind CSS — brand colour #745BE7 (hover #5F46CC, soft #F1EEFC).
   No rounded utilities; the root also forces square corners. */

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');";

/* ---------- icons ---------- */
const Icon = ({ children, size = 16, className = "text-[#745BE7]" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 ${className}`}
  >
    {children}
  </svg>
);

const SearchIcon = () => (
  <Icon className="text-gray-400">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </Icon>
);
const ChevronIcon = () => (
  <Icon size={14} className="text-gray-500">
    <path d="M6 9l6 6 6-6" />
  </Icon>
);
const UploadIcon = () => (
  <Icon size={18}>
    <path d="M12 16V4M7 9l5-5 5 5M5 20h14" />
  </Icon>
);
const DownloadIcon = () => (
  <Icon size={18}>
    <path d="M12 4v12M7 11l5 5 5-5M5 20h14" />
  </Icon>
);
const DotsIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="text-[#745BE7]"
  >
    <circle cx="5" cy="12" r="1.8" />
    <circle cx="12" cy="12" r="1.8" />
    <circle cx="19" cy="12" r="1.8" />
  </svg>
);
const ArrowLeftIcon = () => (
  <Icon size={15} className="text-current">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Icon>
);
const ArrowRightIcon = () => (
  <Icon size={15} className="text-current">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

/* ---------- helpers ---------- */
const money = (n) => `₹${Number(n).toFixed(2)}`;

const BTN =
  "inline-flex items-center justify-center gap-2 border px-4 py-[9px] text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";
const BTN_OUTLINE = `${BTN} border-[#745BE7] bg-white text-gray-900 hover:bg-[#F1EEFC]`;
const BTN_PRIMARY = `${BTN} border-[#745BE7] bg-[#745BE7] text-white hover:bg-[#5F46CC]`;
const FIELD =
  "w-full border border-gray-200 bg-white px-3.5 py-[10px] text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-[#745BE7] focus:ring-2 focus:ring-[#745BE7]/20";

const Select = ({ children, className = "", ...props }) => (
  <div className={`relative ${className}`}>
    <select
      {...props}
      className={`${FIELD} cursor-pointer appearance-none pr-9`}
    >
      {children}
    </select>
    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
      <ChevronIcon />
    </span>
  </div>
);

const VERIFY_STYLE = {
  Verified: "bg-green-50 text-green-700",
  Pending: "bg-amber-50 text-amber-700",
  Rejected: "bg-red-50 text-red-700",
};
const VerifyBadge = ({ value }) => (
  <span
    className={`inline-block px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${VERIFY_STYLE[value] || "bg-gray-100 text-gray-700"}`}
  >
    {value}
  </span>
);

const Toggle = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={onChange}
    className={`relative h-[22px] w-10 shrink-0 border transition-colors ${
      checked ? "border-[#745BE7] bg-[#745BE7]" : "border-gray-300 bg-gray-200"
    }`}
  >
    <span
      className={`absolute top-[2px] h-4 w-4 bg-white transition-all ${checked ? "left-[20px]" : "left-[2px]"}`}
    />
  </button>
);

/* ---------- defaults ---------- */
const SEARCH_BY = [
  { key: "phone", label: "Phone Number" },
  { key: "nickname", label: "Address Nickname" },
  { key: "pincode", label: "Pincode" },
  { key: "address", label: "Address" },
];

const SAMPLE_ADDRESSES = [
  {
    id: "addr-1",
    nickname: "Primary",
    isPrimary: true,
    verification: "Verified",
    active: true,
    address:
      "Dhanser, shade no.229, Talolja, near sandeep school, talks panvel, navi mumbai, Pune, Maharashtra, India, 410508",
    pincode: "410508",
    spocName: "S.Goody Foods Pvt Ltd.",
    spocPhone: "9004016249",
  },
  {
    id: "addr-2",
    nickname: "Nagpur Warehouse",
    isPrimary: false,
    verification: "Pending",
    active: true,
    address:
      "Opposite city post office, Itwari, Nagpur, Maharashtra, India, 440002",
    pincode: "440002",
    spocName: "The Watch Mania",
    spocPhone: "7499978922",
  },
  {
    id: "addr-3",
    nickname: "Delhi Hub",
    isPrimary: false,
    verification: "Verified",
    active: false,
    address:
      "Plot 14, Okhla Industrial Area Phase 2, New Delhi, Delhi, India, 110020",
    pincode: "110020",
    spocName: "Time Hub",
    spocPhone: "9811122233",
  },
];

/* ---------- row menu ---------- */
function RowMenu({
  open,
  onToggle,
  item,
  onSetPrimary,
  onDuplicate,
  onDelete,
}) {
  const itemCls =
    "block w-full px-4 py-2.5 text-left text-sm text-gray-900 hover:bg-[#F1EEFC]";
  return (
    <div className="relative" data-menu>
      <button
        type="button"
        aria-label="More actions"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={onToggle}
        className="flex h-10 w-10 items-center justify-center bg-[#F1EEFC] transition-colors hover:bg-[#E6E0FA]"
      >
        <DotsIcon />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 z-20 mt-1 w-48 border border-gray-200 bg-white py-1 shadow-lg"
        >
          {!item.isPrimary && (
            <button
              type="button"
              role="menuitem"
              className={itemCls}
              onClick={() => onSetPrimary(item)}
            >
              Set as primary
            </button>
          )}
          <button
            type="button"
            role="menuitem"
            className={itemCls}
            onClick={() => onDuplicate(item)}
          >
            Duplicate
          </button>
          <button
            type="button"
            role="menuitem"
            disabled={item.isPrimary}
            className="block w-full px-4 py-2.5 text-left text-sm text-[#D92D20] hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
            onClick={() => onDelete(item)}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- component ---------- */
export default function PickupAddresses({
  addresses = SAMPLE_ADDRESSES,
  walletBalance = 16.55,
  remittance = 0,
  userName = "twm",
  userInitials = "TW",
  onAdd,
  onEdit,
  onUpload,
  onDownload,
  onToggleStatus,
  onSetPrimary,
  onDuplicate,
  onDelete,
}) {
  const [items, setItems] = useState(addresses);
  const [searchBy, setSearchBy] = useState("phone");
  const [query, setQuery] = useState("");
  const [verification, setVerification] = useState("");
  const [addrStatus, setAddrStatus] = useState("");
  const [kind, setKind] = useState("");
  const [pageSize, setPageSize] = useState(15);
  const [page, setPage] = useState(1);
  const [openMenu, setOpenMenu] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const close = (e) => {
      if (!e.target.closest("[data-menu]")) setOpenMenu(null);
    };
    const esc = (e) => e.key === "Escape" && setOpenMenu(null);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const field = {
      phone: "spocPhone",
      nickname: "nickname",
      pincode: "pincode",
      address: "address",
    }[searchBy];
    return items.filter((a) => {
      if (verification && a.verification !== verification) return false;
      if (addrStatus && (addrStatus === "Active") !== a.active) return false;
      if (kind === "Primary" && !a.isPrimary) return false;
      if (kind === "Secondary" && a.isPrimary) return false;
      if (q && !String(a[field]).toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, searchBy, query, verification, addrStatus, kind]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const upd = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  const toggleStatus = (a) => {
    setItems((list) =>
      list.map((x) => (x.id === a.id ? { ...x, active: !x.active } : x)),
    );
    onToggleStatus?.(a.id, !a.active);
  };
  const setPrimary = (a) => {
    setItems((list) => list.map((x) => ({ ...x, isPrimary: x.id === a.id })));
    setOpenMenu(null);
    onSetPrimary?.(a);
  };
  const duplicate = (a) => {
    setOpenMenu(null);
    onDuplicate?.(a);
  };
  const remove = (a) => {
    setItems((list) => list.filter((x) => x.id !== a.id));
    setOpenMenu(null);
    onDelete?.(a);
  };

  const menu = (a) => (
    <RowMenu
      item={a}
      open={openMenu === a.id}
      onToggle={() => setOpenMenu(openMenu === a.id ? null : a.id)}
      onSetPrimary={setPrimary}
      onDuplicate={duplicate}
      onDelete={remove}
    />
  );

  const Title = ({ a }) => (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="text-[15px] font-semibold text-gray-900">
        {a.nickname}
      </span>
      {a.isPrimary && (
        <span className="bg-[#745BE7] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
          Primary
        </span>
      )}
    </div>
  );
  const Spoc = ({ a }) => (
    <p className="m-0 mt-2 text-sm text-gray-500">
      Warehouse SPOC Details:{" "}
      <strong className="font-semibold text-gray-900">
        {a.spocName} | {a.spocPhone}
      </strong>
    </p>
  );

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-gray-900 [&_*]:!rounded-none">
      <style>{FONT_IMPORT}</style>

      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-[18px] sm:px-10">
        <h1 className="m-0 text-[22px] font-bold text-gray-900">
          Pick Up Addresses
        </h1>
      </header>

      <main className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 pb-14 pt-6 sm:px-10">
        {/* Subtitle + actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="m-0 text-sm text-gray-500">
            Manage all your pickup addresses from here.
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Upload addresses"
              title="Upload"
              onClick={onUpload}
              className="flex h-[38px] w-[38px] items-center justify-center border border-gray-200 bg-white transition-colors hover:border-[#745BE7] hover:bg-[#F1EEFC]"
            >
              <UploadIcon />
            </button>
            <button
              type="button"
              aria-label="Download addresses"
              title="Download"
              onClick={onDownload}
              className="flex h-[38px] w-[38px] items-center justify-center border border-gray-200 bg-white transition-colors hover:border-[#745BE7] hover:bg-[#F1EEFC]"
            >
              <DownloadIcon />
            </button>
            <button
              type="button"
              className={BTN_PRIMARY}
              onClick={() => navigate("/add-addresse")}
            >
              <Icon className="text-white">
                <path d="M12 5v14M5 12h14" />
              </Icon>{" "}
              Add Pickup Address
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid gap-3 md:grid-cols-2 lg:flex">
          <div className="flex md:col-span-2 lg:flex-1">
            <Select
              aria-label="Search by"
              value={searchBy}
              onChange={upd(setSearchBy)}
              className="w-44 shrink-0 sm:w-52"
            >
              {SEARCH_BY.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </Select>
            <div className="relative -ml-px min-w-0 flex-1">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
                <SearchIcon />
              </span>
              <input
                value={query}
                onChange={upd(setQuery)}
                placeholder="Search…"
                aria-label="Search addresses"
                className={`${FIELD} pl-10`}
              />
            </div>
          </div>
          <Select
            aria-label="Verification status"
            value={verification}
            onChange={upd(setVerification)}
            className="lg:w-48"
          >
            <option value="">Verification Status</option>
            <option>Verified</option>
            <option>Pending</option>
            <option>Rejected</option>
          </Select>
          <Select
            aria-label="Address status"
            value={addrStatus}
            onChange={upd(setAddrStatus)}
            className="lg:w-44"
          >
            <option value="">Address Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </Select>
          <Select
            aria-label="Address type"
            value={kind}
            onChange={upd(setKind)}
            className="lg:w-44"
          >
            <option value="">All Addresses</option>
            <option>Primary</option>
            <option>Secondary</option>
          </Select>
        </div>

        <p className="m-0 text-sm text-gray-500">
          {filtered.length} {filtered.length === 1 ? "Address" : "Addresses"}
        </p>

        {/* List */}
        <section className="border border-gray-200 bg-white">
          {rows.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <h2 className="m-0 text-base font-semibold text-gray-900">
                No addresses found
              </h2>
              <p className="m-0 mt-1 text-sm text-gray-500">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile cards */}
              <ul className="m-0 list-none divide-y divide-gray-200 p-0 md:hidden">
                {rows.map((a) => (
                  <li key={a.id} className="px-4 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <Title a={a} />
                      <Toggle
                        checked={a.active}
                        onChange={() => toggleStatus(a)}
                        label={`Toggle ${a.nickname}`}
                      />
                    </div>
                    <p className="m-0 mt-2 text-sm leading-relaxed text-gray-500">
                      {a.address}
                    </p>
                    <Spoc a={a} />
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <VerifyBadge value={a.verification} />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className={BTN_PRIMARY}
                          onClick={() => onEdit?.(a)}
                        >
                          Edit
                        </button>
                        {menu(a)}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Tablet / desktop table */}
              <div className="hidden md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      <th className="px-4 py-3 pl-6 font-semibold">
                        Address Nickname
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        Verification Status
                      </th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 pr-6 text-right font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {rows.map((a) => (
                      <tr key={a.id} className="align-top">
                        <td className="max-w-[460px] px-4 py-5 pl-6">
                          <Title a={a} />
                          <p className="m-0 mt-1.5 leading-relaxed text-gray-500">
                            {a.address}
                          </p>
                          <Spoc a={a} />
                        </td>
                        <td className="px-4 py-5">
                          <VerifyBadge value={a.verification} />
                        </td>
                        <td className="px-4 py-5">
                          <div className="flex items-center gap-2.5">
                            <Toggle
                              checked={a.active}
                              onChange={() => toggleStatus(a)}
                              label={`Toggle ${a.nickname}`}
                            />
                            <span className="text-xs text-gray-500">
                              {a.active ? "Active" : "Inactive"}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-5 pr-6">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              className={BTN_PRIMARY}
                              onClick={() => onEdit?.(a)}
                            >
                              Edit
                            </button>
                            {menu(a)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-4 py-3 sm:px-6">
            <label className="flex items-center gap-2 text-xs font-medium text-gray-900">
              Items per page
              <Select
                aria-label="Items per page"
                value={pageSize}
                className="w-24"
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
              >
                {[15, 30, 50].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </Select>
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={BTN_OUTLINE}
                disabled={safePage <= 1}
                onClick={() => setPage(safePage - 1)}
              >
                <ArrowLeftIcon /> Prev
              </button>
              <span className="flex h-[38px] min-w-[38px] items-center justify-center bg-gray-100 px-2 text-sm font-semibold text-gray-900">
                {safePage}
              </span>
              <button
                type="button"
                className={BTN_OUTLINE}
                disabled={safePage >= totalPages}
                onClick={() => setPage(safePage + 1)}
              >
                Next <ArrowRightIcon />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
