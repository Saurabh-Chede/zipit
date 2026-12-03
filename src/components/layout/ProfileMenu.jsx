// import { useEffect, useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   Check,
//   ChevronDown,
//   Copy,
//   Download,
//   LogOut,
//   Settings,
//   User,
// } from 'lucide-react';

// /**
//  * Profile menu — trigger + dropdown, wired to your AuthContext.
//  * Tailwind CSS + lucide-react. Inter font, square corners, theme #745BE7.
//  *
//  * variant="chip"   -> "TW twm ▾" button (as on the dashboard)   [default]
//  * variant="avatar" -> round icon-only button (your old topbar avatar)
//  */

// const BRAND = '#745BE7';

// // TEMPORARY placeholder shown until the real merchant id comes from the API.
// const DUMMY_ID = 'ZIPIT100004';

// const isStandalone = () =>
//   typeof window !== 'undefined' &&
//   (window.matchMedia?.('(display-mode: standalone)').matches ||
//     window.navigator.standalone === true);

// // Finds the ZIPIT (merchant) id on the user object, whatever the field is called.
// // 1) merchantId first, then other common field names,
// // 2) any string value that starts with "zip",
// // 3) the same scan one level deep (e.g. user.profile.xxx).
// const findZipitId = (u) => {
//   if (!u || typeof u !== 'object') return '';
//   const named =
//     u.merchantId ||
//     u.merchant_id ||
//     u.merchantCode ||
//     u.merchant_code ||
//     u.merchant?.merchantId ||
//     u.merchant?.merchant_id ||
//     u.merchant?.code ||
//     u.merchant?.id ||
//     u.userId ||
//     u.zipitId ||
//     u.zipit_id ||
//     u.zipId ||
//     u.publicId ||
//     u.public_id ||
//     u.accountId ||
//     u.account_id ||
//     u.sellerId ||
//     u.seller_id ||
//     u.customerId ||
//     u.customer_id ||
//     u.uid;
//   if (named) return String(named);

//   const looksLikeId = (v) => typeof v === 'string' && /^zip/i.test(v);
//   const top = Object.values(u).find(looksLikeId);
//   if (top) return top;

//   for (const v of Object.values(u)) {
//     if (v && typeof v === 'object' && !Array.isArray(v)) {
//       const nested = Object.values(v).find(looksLikeId);
//       if (nested) return nested;
//     }
//   }
//   return u.id ? String(u.id) : '';
// };

// export default function ProfileMenu({ variant = 'chip', userId: userIdProp }) {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [open, setOpen] = useState(false);
//   const [copied, setCopied] = useState(false);
//   const [installHint, setInstallHint] = useState(false);
//   const [installed, setInstalled] = useState(isStandalone());
//   const deferredPrompt = useRef(null);
//   const ref = useRef(null);

//   // Smooth open / close: keep the dropdown mounted while it animates out
//   const [mounted, setMounted] = useState(false);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     if (open) {
//       setMounted(true);
//       // two frames so the browser paints the "closed" state before animating in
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
//     const t = setTimeout(() => setMounted(false), 150);
//     return () => clearTimeout(t);
//   }, [open]);

//   const name = user?.name || 'Account';
//   const email = user?.email || '';
//   // Priority: `userId` prop -> id found on the user object -> DUMMY_ID.
//   // TODO(api): once the merchant API is ready, pass the real id via the
//   // `userId` prop (or add it to `user` in AuthContext) and delete DUMMY_ID.
//   const userId = userIdProp || findZipitId(user) || DUMMY_ID;
//   const letters = name.slice(0, 2).toUpperCase();

//   // Close on outside click / Escape
//   useEffect(() => {
//     if (!open) return undefined;
//     const onClick = (e) => !ref.current?.contains(e.target) && setOpen(false);
//     const onKey = (e) => e.key === 'Escape' && setOpen(false);
//     document.addEventListener('mousedown', onClick);
//     document.addEventListener('keydown', onKey);
//     return () => {
//       document.removeEventListener('mousedown', onClick);
//       document.removeEventListener('keydown', onKey);
//     };
//   }, [open]);

//   // Capture the browser's PWA install prompt
//   useEffect(() => {
//     const onBeforeInstall = (e) => {
//       e.preventDefault();
//       deferredPrompt.current = e;
//     };
//     const onInstalled = () => {
//       deferredPrompt.current = null;
//       setInstalled(true);
//     };
//     window.addEventListener('beforeinstallprompt', onBeforeInstall);
//     window.addEventListener('appinstalled', onInstalled);
//     return () => {
//       window.removeEventListener('beforeinstallprompt', onBeforeInstall);
//       window.removeEventListener('appinstalled', onInstalled);
//     };
//   }, []);

//   useEffect(() => {
//     if (!open) setInstallHint(false);
//   }, [open]);

//   const go = (path) => () => {
//     setOpen(false);
//     navigate(path);
//   };

//   const handleLogout = () => {
//     setOpen(false);
//     logout();
//     navigate('/', { replace: true });
//   };

//   const copyId = async () => {
//     try {
//       await navigator.clipboard.writeText(userId);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 1500);
//     } catch {
//       /* clipboard unavailable */
//     }
//   };

//   const handleInstall = async () => {
//     const evt = deferredPrompt.current;
//     if (evt) {
//       evt.prompt();
//       await evt.userChoice;
//       deferredPrompt.current = null;
//       setOpen(false);
//     } else {
//       setInstallHint(true); // iOS Safari / browsers without an install prompt
//     }
//   };

//   const itemCls =
//     'flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-[#745BE7]/5 hover:text-[#745BE7] focus:outline-none focus-visible:bg-[#745BE7]/5';

//   return (
//     <div
//       ref={ref}
//       className="relative inline-block font-['Inter',sans-serif] [&_*]:!rounded-none"
//     >
//       {/* Trigger */}
//       {variant === 'avatar' ? (
//         <button
//           type="button"
//           aria-label="Profile menu"
//           aria-haspopup="menu"
//           aria-expanded={open}
//           onClick={() => setOpen((o) => !o)}
//           className={`flex h-9 w-9 items-center justify-center border transition ${
//             open
//               ? 'border-[#745BE7] bg-[#745BE7]/5 text-[#745BE7]'
//               : 'border-slate-200 bg-white text-slate-600 hover:border-[#745BE7] hover:text-[#745BE7]'
//           }`}
//         >
//           <User size={18} />
//         </button>
//       ) : (
//         <button
//           type="button"
//           aria-label="Profile menu"
//           aria-haspopup="menu"
//           aria-expanded={open}
//           onClick={() => setOpen((o) => !o)}
//           className={`flex items-center border-0 p-0 text-sm font-medium text-slate-900 transition sm:gap-2 sm:border sm:px-3 sm:py-1.5 ${
//             open
//               ? 'border-[#745BE7] bg-[#745BE7]/5'
//               : 'border-slate-200 bg-white hover:border-[#745BE7]'
//           }`}
//         >
//           <span
//             style={{ backgroundColor: BRAND }}
//             className="flex h-[34px] w-[34px] items-center justify-center text-xs font-bold text-white sm:h-7 sm:w-7 sm:text-[10px]"
//           >
//             {letters}
//           </span>
//           <span className="hidden sm:inline">{name}</span>
//           <ChevronDown
//             size={14}
//             className={`hidden text-slate-500 transition-transform sm:block ${
//               open ? 'rotate-180' : ''
//             }`}
//           />
//         </button>
//       )}

//       {/* Dropdown */}
//       {mounted && (
//         <div
//           role="menu"
//           className={`absolute right-0 top-full z-50 mt-2 max-h-[calc(100vh-6rem)] w-72 max-w-[calc(100vw-2rem)] origin-top-right overflow-y-auto border border-slate-200 bg-white shadow-xl transition duration-200 ease-out motion-reduce:transition-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
//             visible
//               ? 'translate-y-0 scale-100 opacity-100'
//               : 'pointer-events-none -translate-y-2 scale-95 opacity-0'
//           }`}
//         >
//           {/* Identity */}
//           <div className="border-b border-slate-200 px-4 py-4">
//             <div className="flex items-center gap-3">
//               <span
//                 style={{ backgroundColor: BRAND }}
//                 className="flex h-10 w-10 shrink-0 items-center justify-center text-sm font-bold text-white"
//               >
//                 {letters}
//               </span>
//               <div className="min-w-0">
//                 <p className="truncate text-sm font-bold text-slate-900">
//                   {name}
//                 </p>
//                 <p className="truncate text-xs text-slate-500" title={email}>
//                   {email}
//                 </p>
//               </div>
//             </div>

//             {userId && (
//               <button
//                 type="button"
//                 onClick={copyId}
//                 title="Copy ID"
//                 className="mt-3 flex w-full items-center justify-between gap-2 border border-slate-200 bg-slate-50 px-3 py-1.5 text-left transition hover:border-[#745BE7]"
//               >
//                 <span className="text-[11px] text-slate-500">
//                   ID:{' '}
//                   <span className="font-['JetBrains_Mono',monospace] font-semibold tracking-wide text-[#745BE7]">
//                     {userId}
//                   </span>
//                 </span>
//                 {copied ? (
//                   <Check size={13} className="text-emerald-600" />
//                 ) : (
//                   <Copy size={13} className="text-slate-400" />
//                 )}
//               </button>
//             )}
//           </div>

//           {/* Links */}
//           <div className="py-1">
//             <button
//               type="button"
//               role="menuitem"
//               onClick={go('/profile')}
//               className={itemCls}
//             >
//               <User size={16} /> Profile
//             </button>
//             <button
//               type="button"
//               role="menuitem"
//               onClick={go('/settings')}
//               className={itemCls}
//             >
//               <Settings size={16} /> Settings
//             </button>
//           </div>

//           {/* Install app */}
//           {!installed && (
//             <div className="border-t border-slate-200 p-3">
//               <button
//                 type="button"
//                 role="menuitem"
//                 onClick={handleInstall}
//                 style={{ backgroundColor: BRAND }}
//                 className="flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
//               >
//                 <Download size={16} /> Install app
//               </button>
//               {installHint && (
//                 <p className="mt-2 text-[11px] leading-4 text-slate-500">
//                   Open your browser menu and choose{' '}
//                   <span className="font-semibold text-slate-700">
//                     Install app
//                   </span>{' '}
//                   or{' '}
//                   <span className="font-semibold text-slate-700">
//                     Add to Home Screen
//                   </span>
//                   .
//                 </p>
//               )}
//             </div>
//           )}

//           {/* Log out */}
//           <div className="border-t border-slate-200 py-1">
//             <button
//               type="button"
//               role="menuitem"
//               onClick={handleLogout}
//               className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 focus:outline-none focus-visible:bg-red-50"
//             >
//               <LogOut size={16} /> Log out
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Check,
  ChevronDown,
  Copy,
  Download,
  Settings,
  User,
} from 'lucide-react';

const BRAND = '#745BE7';

// Dummy user data
const DUMMY_USER = {
  name: 'Saurabh Chede',
  email: 'saurabh@example.com',
  merchantId: 'ZIPIT100004',
};

const isStandalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches ||
    window.navigator.standalone === true);

export default function ProfileMenu({
  variant = 'chip',
  userId: userIdProp,
}) {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [installHint, setInstallHint] = useState(false);
  const [installed, setInstalled] = useState(isStandalone());

  const deferredPrompt = useRef(null);
  const ref = useRef(null);

  // Dropdown animation
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  // Dummy user
  const user = DUMMY_USER;

  const name = user.name;
  const email = user.email;
  const userId = userIdProp || user.merchantId;
  const letters = name.slice(0, 2).toUpperCase();

  // Open / close animation
  useEffect(() => {
    if (open) {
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

    const timer = setTimeout(() => setMounted(false), 150);

    return () => clearTimeout(timer);
  }, [open]);

  // Outside click and Escape
  useEffect(() => {
    if (!open) return;

    const onClick = (e) => {
      if (!ref.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // PWA install prompt
  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      deferredPrompt.current = e;
    };

    const onInstalled = () => {
      deferredPrompt.current = null;
      setInstalled(true);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  useEffect(() => {
    if (!open) setInstallHint(false);
  }, [open]);

  // Navigation
  const go = (path) => () => {
    setOpen(false);
    navigate(path);
  };

  // Copy merchant ID
  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(userId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  // Install PWA
  const handleInstall = async () => {
    const evt = deferredPrompt.current;

    if (evt) {
      evt.prompt();
      await evt.userChoice;
      deferredPrompt.current = null;
      setOpen(false);
    } else {
      setInstallHint(true);
    }
  };

  const itemCls =
    'flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-[#745BE7]/5 hover:text-[#745BE7] focus:outline-none focus-visible:bg-[#745BE7]/5';

  return (
    <div
      ref={ref}
      className="relative inline-block font-['Inter',sans-serif] [&_*]:!rounded-none"
    >
      {/* Trigger */}
      {variant === 'avatar' ? (
        <button
          type="button"
          aria-label="Profile menu"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={`flex h-9 w-9 items-center justify-center border transition ${
            open
              ? 'border-[#745BE7] bg-[#745BE7]/5 text-[#745BE7]'
              : 'border-slate-200 bg-white text-slate-600 hover:border-[#745BE7] hover:text-[#745BE7]'
          }`}
        >
          <User size={18} />
        </button>
      ) : (
        <button
          type="button"
          aria-label="Profile menu"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={`flex items-center border-0 p-0 text-sm font-medium text-slate-900 transition sm:gap-2 sm:border sm:px-3 sm:py-1.5 ${
            open
              ? 'border-[#745BE7] bg-[#745BE7]/5'
              : 'border-slate-200 bg-white hover:border-[#745BE7]'
          }`}
        >
          <span
            style={{ backgroundColor: BRAND }}
            className="flex h-[34px] w-[34px] items-center justify-center text-xs font-bold text-white sm:h-7 sm:w-7 sm:text-[10px]"
          >
            {letters}
          </span>

          <span className="hidden sm:inline">{name}</span>

          <ChevronDown
            size={14}
            className={`hidden text-slate-500 transition-transform sm:block ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>
      )}

      {/* Dropdown */}
      {mounted && (
        <div
          role="menu"
          className={`absolute right-0 top-full z-50 mt-2 max-h-[calc(100vh-6rem)] w-72 max-w-[calc(100vw-2rem)] origin-top-right overflow-y-auto border border-slate-200 bg-white shadow-xl transition duration-200 ease-out motion-reduce:transition-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            visible
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none -translate-y-2 scale-95 opacity-0'
          }`}
        >
          {/* User Identity */}
          <div className="border-b border-slate-200 px-4 py-4">
            <div className="flex items-center gap-3">
              <span
                style={{ backgroundColor: BRAND }}
                className="flex h-10 w-10 shrink-0 items-center justify-center text-sm font-bold text-white"
              >
                {letters}
              </span>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {name}
                </p>

                <p
                  className="truncate text-xs text-slate-500"
                  title={email}
                >
                  {email}
                </p>
              </div>
            </div>

            {/* Merchant ID */}
            <button
              type="button"
              onClick={copyId}
              title="Copy ID"
              className="mt-3 flex w-full items-center justify-between gap-2 border border-slate-200 bg-slate-50 px-3 py-1.5 text-left transition hover:border-[#745BE7]"
            >
              <span className="text-[11px] text-slate-500">
                ID:{' '}
                <span className="font-mono font-semibold tracking-wide text-[#745BE7]">
                  {userId}
                </span>
              </span>

              {copied ? (
                <Check size={13} className="text-emerald-600" />
              ) : (
                <Copy size={13} className="text-slate-400" />
              )}
            </button>
          </div>

          {/* Navigation Links */}
          <div className="py-1">
            <button
              type="button"
              role="menuitem"
              onClick={go('/profile')}
              className={itemCls}
            >
              <User size={16} />
              Profile
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={go('/settings')}
              className={itemCls}
            >
              <Settings size={16} />
              Settings
            </button>
          </div>

          {/* PWA Install */}
          {!installed && (
            <div className="border-t border-slate-200 p-3">
              <button
                type="button"
                role="menuitem"
                onClick={handleInstall}
                style={{ backgroundColor: BRAND }}
                className="flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2"
              >
                <Download size={16} />
                Install app
              </button>

              {installHint && (
                <p className="mt-2 text-[11px] leading-4 text-slate-500">
                  Open your browser menu and choose{' '}
                  <span className="font-semibold text-slate-700">
                    Install app
                  </span>{' '}
                  or{' '}
                  <span className="font-semibold text-slate-700">
                    Add to Home Screen
                  </span>.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
