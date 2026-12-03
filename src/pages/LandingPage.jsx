// import { useEffect, useRef, useState } from "react";
// import {
//   ArrowRight,
//   BadgeCheck,
//   BadgePercent,
//   Bell,
//   Check,
//   ChevronDown,
//   Cloud,
//   FileCheck2,
//   Headset,
//   MapPin,
//   Megaphone,
//   Menu,
//   Package,
//   ScanLine,
//   ShieldCheck,
//   Sparkles,
//   Timer,
//   Truck,
//   Users,
//   Wallet,
//   X,
//   Zap,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// /* ---------- Data ---------- */

// const partners = [
//   "boat",
//   "mamaearth",
//   "BEWAKOOF",
//   "NYKAA",
//   "noise",
//   "Minimalist",
// ];

// const stats = [
//   { value: "3 Lakh+", label: "Shipments / day" },
//   { value: "1 Lakh+", label: "Happy businesses" },
//   { value: "24/7", label: "Tracking & support" },
//   { value: "29,000+", label: "Pin codes covered" },
// ];

// const capabilities = [
//   {
//     icon: <Package />,
//     title: "Unified Order Shipping",
//     text: "Single dashboard to sync, manage & ship orders from all sales channels.",
//   },
//   {
//     icon: <ShieldCheck />,
//     title: "Flexible Delivery Services",
//     text: "Choose from multiple delivery options that fit your business.",
//   },
//   {
//     icon: <Cloud />,
//     title: "COD Operations",
//     text: "Streamline COD collection, reconciliation & settlements.",
//   },
//   {
//     icon: <ScanLine />,
//     title: "Store Sync",
//     text: "Connect your store & import orders in one click.",
//   },
//   {
//     icon: <Truck />,
//     title: "Service Choice",
//     text: "Choose the right shipping service at the best price.",
//   },
//   {
//     icon: <MapPin />,
//     title: "Scan-level Tracking",
//     text: "Track every scan from pickup to delivery.",
//   },
//   {
//     icon: <FileCheck2 />,
//     title: "RTO & Returns",
//     text: "Automate returns & reduce return-to-origin time.",
//   },
//   {
//     icon: <Users />,
//     title: "Multi & COD",
//     text: "Support multiple shipments & COD orders seamlessly.",
//   },
//   {
//     icon: <Sparkles />,
//     title: "Live Analytics",
//     text: "Real-time insights to improve your delivery.",
//   },
// ];

// // Per-card look for the stacked (sticky) capability cards.
// // Full class strings are written out so Tailwind can detect them.
// const capabilityStyles = [
//   {
//     wrap: "top-[108px]",
//     card: "bg-[linear-gradient(120deg,#eee8ff,#d8c9ff)] -rotate-1",
//   },
//   {
//     wrap: "top-[124px]",
//     card: "bg-[linear-gradient(120deg,#e5fbf0,#bdeed6)] rotate-[.7deg]",
//   },
//   {
//     wrap: "top-[140px]",
//     card: "bg-[linear-gradient(120deg,#e3f8ff,#bce9f4)] -rotate-[.5deg]",
//   },
//   {
//     wrap: "top-[156px]",
//     card: "bg-[linear-gradient(120deg,#fff2dc,#ffd7a7)] rotate-[.8deg]",
//   },
//   {
//     wrap: "top-[172px]",
//     card: "bg-[linear-gradient(120deg,#ffe8f2,#ffc8df)] -rotate-[.7deg]",
//   },
//   {
//     wrap: "top-[188px]",
//     card: "bg-[linear-gradient(120deg,#e9e6ff,#cfc9ff)] rotate-[.5deg]",
//   },
//   {
//     wrap: "top-[204px]",
//     card: "bg-[linear-gradient(120deg,#fff6d8,#ffe3a1)] -rotate-[.5deg]",
//   },
//   {
//     wrap: "top-[220px]",
//     card: "bg-[linear-gradient(120deg,#e6f8ee,#c1e9d2)] rotate-[.7deg]",
//   },
//   {
//     wrap: "top-[236px]",
//     card: "bg-[linear-gradient(120deg,#e9f5ff,#c9e4ff)] -rotate-[.4deg]",
//   },
// ];

// const heroPoints = [
//   { Icon: BadgePercent, label: "Lowest RTO Charges*" },
//   { Icon: Zap, label: "Faster Deliveries" },
//   { Icon: Headset, label: "Best Support" },
// ];

// const scalePoints = [
//   ["Manage everything from a single dashboard", "One place for every shipment"],
//   ["Actionable Analytics", "Make smarter decisions with real-time reports"],
//   ["Automated Workflows", "Reduce manual work and exceptions"],
//   [
//     "Commercial Clarity",
//     "Clear visibility of costs, performance & payouts",
//   ],
// ];

// const dashboardMetrics = [
//   ["Total Shipments", "1,25,430", "text-white"],
//   ["Delivered", "1,15,132", "text-[#6ee7a8]"],
//   ["RTO", "10,298", "text-[#ffa58a]"],
//   ["COD Collected", "₹2,45,230", "text-white"],
// ];

// const journeySteps = [
//   ["1", "Connect", "Sync your store and start orders"],
//   ["2", "Prepare", "Generate labels & schedule pickups"],
//   ["3", "Ship", "We deliver to your customer"],
//   ["4", "Track", "Real-time updates at every step"],
// ];

// const footerColumns = [
//   ["Solutions", "E-commerce Shipping", "D2C Brands", "SMB & Enterprise"],
//   ["Products", "Order Tracking", "WhatsApp Alerts", "RTO Automation"],
//   ["Resources", "Help Center", "Blog", "API Docs"],
//   ["Company", "About Us", "Careers", "Contact Us"],
// ];

// /* ---------- Shared class strings ----------
//    Type scale (px):  kicker 12 · small 13–14 · body 15–16 · lead 17
//                      h3 22 · section h2 28→40 · hero h1 40→64
//    Colors:           ink #14123a · body #5b6079 · brand #6437e8 · accent #ff4e26 */

// const container =
//   "mx-auto w-[min(1160px,calc(100%_-_48px))] max-[800px]:w-[min(calc(100%_-_32px),640px)]";

// const kicker = "text-xs font-bold uppercase tracking-[0.14em] text-[#6437e8]";

// const sectionTitle =
//   "text-[clamp(28px,4.2vw,40px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#14123a]";

// const lead = "text-base leading-[1.7] text-[#5b6079] max-[600px]:text-[15px]";

// const heroP =
//   "max-w-[480px] text-[17px] leading-[1.7] text-[#5b6079] max-[900px]:max-w-none max-[600px]:text-base";

// const fieldCls =
//   "w-full h-12 rounded-lg border border-[#e4e1f0] bg-[#faf9fe] px-3.5 " +
//   "text-base min-[601px]:text-[15px] text-[#14123a] placeholder:text-[#8b89a3] " +
//   "outline-none transition focus:border-[#6437e8] focus:bg-white focus:ring-4 focus:ring-[#6437e8]/10";

// const gradientBtn =
//   "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 px-6 " +
//   "text-[15px] font-semibold tracking-[-0.01em] text-white " +
//   "bg-[linear-gradient(135deg,#3e15d9,#7132ef)] shadow-[0_10px_22px_rgba(77,24,235,0.27)] " +
//   "outline-none transition hover:brightness-110 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-[#6437e8]/30";

// const whiteBtn =
//   "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 bg-white px-6 " +
//   "text-[15px] font-semibold tracking-[-0.01em] text-[#2a1190] shadow-[0_10px_24px_rgba(0,0,0,0.22)] " +
//   "outline-none transition hover:-translate-y-0.5 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-white/40";

// /* ---------- Scroll reveal ---------- */

// function Reveal({ children, className = "", instant = false, ...props }) {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(instant);

//   useEffect(() => {
//     if (instant) return;
//     const el = ref.current;
//     if (!el) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
//     );

//     observer.observe(el);
//     return () => observer.disconnect();
//   }, [instant]);

//   return (
//     <div
//       ref={ref}
//       {...props}
//       className={`transition-all duration-[800ms] ease-out will-change-[opacity,transform] motion-reduce:transition-none ${
//         visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
//       } ${className}`}
//     >
//       {children}
//     </div>
//   );
// }

// /* ---------- Page ---------- */

// export default function LandingPage() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   return (
//     <main className="font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#14123a] antialiased">
//       {/* Font + keyframes (tip: move the font <link> to index.html for faster loads) */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
//         @keyframes partner-logo-loop{from{transform:translateX(0)}to{transform:translateX(-50%)}}
//       `}</style>

//       {/* Offer Bar */}
//       <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 min-h-[44px] px-4 py-2.5 text-center text-sm font-medium leading-[1.4] text-[#140361] bg-[linear-gradient(135deg,#AB9FF7_0%,#E8CAEB_50%,#FCD29F_100%)] max-[600px]:text-[13px]">
//         <span className="inline-flex items-center gap-2">
//           <Timer size={16} />
//           Limited Period Offer: Sign up today & get ₹250 free credits in your
//           wallet.
//         </span>
//         <a
//           href="#signup"
//           className="rounded-md bg-[#140361] px-3.5 py-1.5 text-[13px] font-semibold text-white transition hover:bg-[#2a1190]"
//         >
//           Sign up & Claim
//         </a>
//       </div>

//       {/* Navbar */}
//       <header className="sticky top-0 z-30 border-b border-[#efedf6] bg-white/90 backdrop-blur">
//         <nav
//           className={`${container} flex min-h-[72px] items-center justify-between max-[800px]:min-h-[64px]`}
//         >
//           <a className="flex items-center" href="#top">
//             <img
//               className="w-[150px] max-[800px]:w-[120px]"
//               src="https://zipit.co.in/__l5e/assets-v1/fcd52a27-9bc8-4c27-84b3-8484ebfce3f6/zipit-horizontal.png"
//               alt="Zipit"
//             />
//           </a>

//           <button
//             className="hidden max-[800px]:block border-0 bg-transparent p-2 text-[#14123a]"
//             aria-label="Toggle menu"
//             aria-expanded={menuOpen}
//             onClick={() => setMenuOpen(!menuOpen)}
//           >
//             {menuOpen ? <X /> : <Menu />}
//           </button>

//           <div
//             className={`flex items-center gap-3 text-sm font-semibold text-[#1d2755] max-[800px]:absolute max-[800px]:top-full max-[800px]:left-0 max-[800px]:right-0 max-[800px]:flex-col max-[800px]:items-stretch max-[800px]:gap-3 max-[800px]:border-b max-[800px]:border-[#efedf6] max-[800px]:bg-white max-[800px]:p-5 max-[800px]:text-center max-[800px]:shadow-[0_16px_24px_rgba(20,18,58,0.08)] ${
//               menuOpen ? "max-[800px]:flex" : "max-[800px]:hidden"
//             }`}
//           >
//             <a
//               className="rounded-lg border border-[#4e19ec]/40 px-5 py-2.5 text-[#4f19ec] transition hover:bg-[#4f19ec]/5"
//               href="#track"
//             >
//               Track Order
//             </a>
//             <Link
//               className="rounded-lg px-4 py-2.5 transition hover:text-[#6437e8]"
//               to="/login"
//             >
//               Login
//             </Link>
//             <Link
//               className="rounded-lg bg-[#ff4e26] px-5 py-2.5 text-white shadow-[0_8px_18px_rgba(255,78,38,0.3)] transition hover:brightness-105"
//               to="/signup"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </nav>
//       </header>

//       {/* Hero Section */}
//       <div className="bg-[radial-gradient(60%_55%_at_90%_0%,#efe9ff_0%,transparent_70%),radial-gradient(45%_45%_at_0%_100%,#fff1e6_0%,transparent_70%)]">
//         <section
//           className={`${container} flex items-center justify-between gap-12 min-h-[640px] py-16 max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:min-h-0 max-[900px]:gap-10 max-[900px]:py-12 max-[600px]:py-8`}
//           id="top"
//         >
//           <Reveal instant className="flex-1 min-w-0">
//             <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0d6] px-3.5 py-1.5 text-[13px] font-semibold text-[#5a3d12]">
//               <BadgeCheck size={16} className="text-[#1f9d63]" />
//               India's Most Trusted Shipping Platform
//             </div>

//             <h1 className="mt-5 mb-5 text-[clamp(40px,6vw,64px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#14123a]">
//               The smarter way
//               <br />
//               to ship across
//               <br />
//               <em className="bg-gradient-to-r from-[#ff4e26] to-[#ff8a3d] bg-clip-text not-italic text-transparent">
//                 India.
//               </em>
//             </h1>

//             <p className={heroP}>
//               From your first order to thousands of monthly parcels, Zipit
//               brings booking, tracking, COD and delivery intelligence into one
//               powerful platform.
//             </p>

//             <ul className="m-0 my-7 flex list-none flex-col gap-3.5 p-0 text-[15px] font-semibold text-[#14123a]">
//               {heroPoints.map(({ Icon, label }) => (
//                 <li key={label} className="flex items-center gap-3">
//                   <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#6437e8]/10 text-[#6437e8]">
//                     <Icon size={16} />
//                   </span>
//                   {label}
//                 </li>
//               ))}
//             </ul>

//             <div className="group relative isolate overflow-hidden grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1.5 w-[320px] max-w-full max-[600px]:w-full px-5 py-4 rounded-2xl text-white bg-[linear-gradient(135deg,#2f0fb8_0%,#5a22e6_55%,#7a3bf5_100%)] ring-1 ring-white/15 shadow-[0_14px_30px_-8px_rgba(77,24,235,0.55)] transition-transform duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_18px_36px_-8px_rgba(77,24,235,0.65)]">
//               {/* decorative glow + dot pattern */}
//               <span
//                 aria-hidden
//                 className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#ff7a45]/30 blur-3xl"
//               />
//               <span
//                 aria-hidden
//                 className="pointer-events-none absolute -left-12 -bottom-14 h-32 w-32 rounded-full bg-white/10 blur-2xl"
//               />
//               <span
//                 aria-hidden
//                 className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:14px_14px]"
//               />
//               <span
//                 aria-hidden
//                 className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
//               />

//               <strong className="row-span-2 flex items-start leading-none font-extrabold tracking-tight text-[48px] bg-gradient-to-b from-white to-[#d9ccff] bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]">
//                 ₹0
//                 <sup className="ml-0.5 mt-1 text-lg font-bold text-[#ffb199]">
//                   *
//                 </sup>
//               </strong>

//               <b className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ff4e26] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_4px_10px_rgba(255,78,38,0.45)]">
//                 <svg
//                   viewBox="0 0 24 24"
//                   className="h-3.5 w-3.5"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   aria-hidden
//                 >
//                   <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />
//                   <path d="M9 12l2 2 4-4" />
//                 </svg>
//                 RTO Charges*
//               </b>

//               <span className="text-xs leading-[1.5] text-white/85">
//                 Ship without the fear of returns.
//                 <br />
//                 <span className="font-semibold text-white">
//                   Keep more of what you earn.
//                 </span>
//               </span>
//             </div>
//           </Reveal>

//           {/* Signup Form */}
//           <Reveal
//             instant
//             id="signup"
//             className="w-full max-w-[460px] max-[900px]:max-w-none bg-white rounded-2xl p-8 max-[600px]:p-5 ring-1 ring-[#6437e8]/5 shadow-[0_18px_48px_-12px_rgba(53,32,91,0.18)]"
//           >
//             <header className="mb-6">
//               <span className="mb-2 inline-block rounded-full bg-[#6437e8]/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-[#6437e8]">
//                 Free signup
//               </span>
//               <h3 className="m-0 text-[22px] font-bold leading-tight tracking-[-0.03em] text-[#14123a] max-[600px]:text-xl">
//                 Start shipping with Zipit
//               </h3>
//               <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#5b6079]">
//                 Get started in 30 seconds. No hidden charges.
//               </p>
//             </header>

//             {submitted ? (
//               <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
//                 <span className="grid h-16 w-16 place-items-center rounded-full bg-[#26a969]/10 text-[#26a969]">
//                   <Check size={32} />
//                 </span>
//                 <b className="text-xl font-bold tracking-tight text-[#14123a]">
//                   You're all set!
//                 </b>
//                 <span className="max-w-[260px] text-sm leading-relaxed text-[#5b6079]">
//                   Our team will reach out shortly.
//                 </span>
//               </div>
//             ) : (
//               <form
//                 className="grid gap-3.5"
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   setSubmitted(true);
//                 }}
//               >
//                 <div className="grid grid-cols-2 gap-3.5 max-[600px]:grid-cols-1">
//                   <input
//                     className={fieldCls}
//                     placeholder="Full name"
//                     aria-label="Full name"
//                     autoComplete="name"
//                     required
//                   />
//                   <input
//                     className={fieldCls}
//                     placeholder="Business name"
//                     aria-label="Business name"
//                     autoComplete="organization"
//                     required
//                   />
//                 </div>

//                 <input
//                   className={fieldCls}
//                   placeholder="Email address"
//                   aria-label="Email address"
//                   type="email"
//                   autoComplete="email"
//                   required
//                 />

//                 <div className="grid grid-cols-2 gap-3.5 max-[600px]:grid-cols-1">
//                   <input
//                     className={fieldCls}
//                     placeholder="Mobile number"
//                     aria-label="Mobile number"
//                     type="tel"
//                     inputMode="numeric"
//                     autoComplete="tel-national"
//                     required
//                   />
//                   <input
//                     className={fieldCls}
//                     placeholder="Pickup pincode"
//                     aria-label="Pickup pincode"
//                     inputMode="numeric"
//                     maxLength={6}
//                     autoComplete="postal-code"
//                     required
//                   />
//                 </div>

//                 <select
//                   className={fieldCls}
//                   aria-label="Account type"
//                   defaultValue=""
//                 >
//                   <option value="" disabled>
//                     Select account (optional)
//                   </option>
//                   <option>eCommerce</option>
//                   <option>Enterprise</option>
//                 </select>

//                 <input
//                   className={fieldCls}
//                   placeholder="Password"
//                   aria-label="Password"
//                   type="password"
//                   autoComplete="new-password"
//                   required
//                 />

//                 <label className="mt-1 flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug text-[#5b6079]">
//                   <input
//                     type="checkbox"
//                     className="mt-0.5 h-4 w-4 shrink-0 accent-[#6437e8]"
//                     required
//                   />
//                   <span>
//                     I agree to Zipit's{" "}
//                     <b className="font-semibold text-[#ff4e26]">
//                       Terms & Conditions
//                     </b>
//                   </span>
//                 </label>

//                 <button className={`${gradientBtn} mt-1`}>
//                   Create account & get ₹250
//                   <ArrowRight size={16} />
//                 </button>

//                 <div className="mt-2 border-t border-[#efedf6] pt-4 text-center">
//                   <small className="text-[13px] text-[#5b6079] max-[600px]:text-sm">
//                     Already have an account?{" "}
//                     <b className="cursor-pointer font-semibold text-[#ff4e26] hover:underline">
//                       Login
//                     </b>
//                   </small>
//                 </div>
//               </form>
//             )}
//           </Reveal>
//         </section>
//       </div>

//       {/* Partners */}
//       <section className={`${container} pt-16 pb-6`} id="partners">
//         <Reveal>
//           <p className={`${kicker} text-center`}>
//             Trusted by 25,000+ businesses
//           </p>

//           <h2 className={`${sectionTitle} mt-3 mb-10 text-center`}>
//             Indian D2C brands love shipping with Zipit
//           </h2>

//           <div
//             className="group overflow-hidden text-[22px] text-[#6b6f85] max-[460px]:text-lg [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
//             aria-label="Partner brands"
//           >
//             <div className="flex w-max items-center gap-[clamp(42px,7vw,96px)] animate-[partner-logo-loop_22s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
//               {[...partners, ...partners].map((p, i) => (
//                 <strong
//                   key={`${p}-${i}`}
//                   aria-hidden={i >= partners.length}
//                   className={`flex-none font-extrabold tracking-tight ${
//                     i % 6 === 1
//                       ? "text-[#14a4c4]"
//                       : i % 6 === 3
//                         ? "text-[#ec2d83]"
//                         : ""
//                   }`}
//                 >
//                   {p}
//                 </strong>
//               ))}
//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* WhatsApp Section */}
//       <Reveal
//         className={`${container} mt-10 grid grid-cols-2 items-center gap-10 overflow-hidden rounded-3xl p-12 bg-[linear-gradient(110deg,#effcf2,#f8fffb)] ring-1 ring-[#d9efe2] max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[900px]:p-8 max-[600px]:mt-6 max-[600px]:p-5`}
//       >
//         <div>
//           <span className="inline-flex items-center gap-2 rounded-full bg-[#daf7e4] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1c8a4e]">
//             <span className="h-1.5 w-1.5 rounded-full bg-[#22a05a]" />
//             Communicate smarter
//           </span>

//           <h2 className="mt-4 mb-4 text-[clamp(32px,5vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#14123a]">
//             Free WhatsApp
//             <br />
//             <em className="text-[#ff4e26] not-italic">communication.</em>
//           </h2>

//           <p className={`${lead} mb-6 max-w-[400px] max-[900px]:max-w-none`}>
//             Send order updates, notifications and promotions instantly via
//             WhatsApp. Build trust & boost CX.
//           </p>

//           <div className="flex flex-wrap gap-2.5">
//             {[
//               [Bell, "Order Updates"],
//               [Megaphone, "Promo Messages"],
//               [Wallet, "COD Reminders"],
//             ].map(([Icon, tag]) => (
//               <span
//                 key={tag}
//                 className="inline-flex items-center gap-2 rounded-xl border border-[#d0eadb] bg-white px-4 py-2.5 text-sm font-semibold text-[#275037]"
//               >
//                 <Icon size={16} className="text-[#22a05a]" />
//                 {tag}
//               </span>
//             ))}
//           </div>

//           <div className="mt-4 flex max-w-[380px] items-start gap-3 rounded-xl border border-[#c9ebd8] bg-[#d8f5e4] p-4 max-[600px]:max-w-full">
//             <BadgeCheck size={20} className="mt-0.5 shrink-0 text-[#1c8a4e]" />
//             <div>
//               <b className="block text-sm font-bold text-[#1d4a31]">
//                 Free with Zipit
//               </b>
//               <small className="mt-0.5 block text-[13px] leading-snug text-[#2f6b4a]">
//                 No extra cost. Available to all our users.
//               </small>
//             </div>
//           </div>
//         </div>

//         <div className="w-full max-[900px]:mx-auto max-[900px]:max-w-[380px] max-[600px]:max-w-[260px]">
//           <img
//             className="mx-auto block h-auto w-full max-w-full"
//             src="https://zipit.co.in/assets/whatsapp-phone-visual-BGo7_BGL.png"
//             alt=""
//           />
//         </div>
//       </Reveal>

//       {/* Statistics */}
//       <Reveal
//         className={`${container} mt-6 grid grid-cols-4 rounded-2xl p-9 text-white bg-[linear-gradient(100deg,#231075,#3515aa)] shadow-[0_14px_28px_rgba(58,23,166,0.22)] max-[800px]:grid-cols-2 max-[800px]:gap-8 max-[800px]:p-7`}
//       >
//         {stats.map((stat) => (
//           <div
//             key={stat.label}
//             className="border-r border-white/20 px-2 text-center last:border-r-0 max-[800px]:[&:nth-child(2)]:border-r-0"
//           >
//             <strong className="block text-[clamp(28px,4vw,42px)] font-extrabold leading-none tracking-[-0.02em]">
//               {stat.value}
//             </strong>
//             <span className="mt-2.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#ffc65a]">
//               {stat.label}
//             </span>
//           </div>
//         ))}
//       </Reveal>

//       {/* Scale Section */}
//       <section
//         className={`${container} grid grid-cols-[.8fr_1.2fr] items-center gap-14 py-20 max-[800px]:grid-cols-1 max-[800px]:gap-8 max-[800px]:py-14`}
//       >
//         <Reveal>
//           <span className={kicker}>Built for scale</span>

//           <h2 className={`${sectionTitle} mt-3 mb-4`}>
//             Built for scale.
//             <br />
//             Designed for control.
//           </h2>

//           <p className={`${lead} max-w-[460px]`}>
//             Zipit offers a powerful dashboard, delivery exception automation and
//             actionable insights to run a data-driven operation.
//           </p>

//           <ul className="m-0 mt-7 flex list-none flex-col gap-5 p-0">
//             {scalePoints.map(([title, description]) => (
//               <li key={title} className="grid grid-cols-[28px_1fr] gap-x-3">
//                 <span className="mt-0.5 grid h-7 w-7 place-items-center rounded-full bg-[#ff4e26]/10 text-[#ff4e26]">
//                   <Check size={15} strokeWidth={3} />
//                 </span>
//                 <b className="text-[15px] font-semibold leading-snug text-[#14123a]">
//                   {title}
//                 </b>
//                 <small className="col-start-2 mt-1 text-sm leading-snug text-[#5b6079]">
//                   {description}
//                 </small>
//               </li>
//             ))}
//           </ul>
//         </Reveal>

//         <Reveal className="min-h-[320px] rounded-2xl p-7 bg-[#1b285a] text-white shadow-[0_18px_36px_rgba(26,35,85,0.3)] max-[600px]:p-5">
//           <div className="flex items-start justify-between gap-3">
//             <div>
//               <p className="m-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#a9b3dc]">
//                 Overview
//               </p>
//               <p className="mt-1 mb-0 text-base font-semibold text-white">
//                 One dashboard. Complete control.
//               </p>
//             </div>
//             <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/10 px-2.5 py-1.5 text-xs font-medium text-[#d7ddf5]">
//               This month <ChevronDown size={14} />
//             </span>
//           </div>

//           <div className="my-6 grid grid-cols-4 gap-3 max-[700px]:grid-cols-2">
//             {dashboardMetrics.map(([label, value, color]) => (
//               <div key={label} className="rounded-lg bg-[#2b3970] p-3.5">
//                 <span className="block text-xs text-[#a9b3dc]">{label}</span>
//                 <strong
//                   className={`mt-1.5 block text-lg font-bold leading-none ${color}`}
//                 >
//                   {value}
//                 </strong>
//               </div>
//             ))}
//           </div>

//           <p className="m-0 mb-2 text-sm font-semibold text-[#d7ddf5]">
//             Shipments Trend
//           </p>

//           <svg
//             className="h-[140px] w-full"
//             viewBox="0 0 500 150"
//             preserveAspectRatio="none"
//             aria-hidden
//           >
//             <defs>
//               <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="0%" stopColor="#a46eff" stopOpacity="0.45" />
//                 <stop offset="100%" stopColor="#a46eff" stopOpacity="0" />
//               </linearGradient>
//             </defs>
//             <path
//               d="M0 120 C35 145 45 80 90 112 S150 120 180 78 S230 120 270 90 S330 115 360 65 S420 105 500 20 L500 150 L0 150 Z"
//               fill="url(#trendFill)"
//             />
//             <path
//               d="M0 120 C35 145 45 80 90 112 S150 120 180 78 S230 120 270 90 S330 115 360 65 S420 105 500 20"
//               fill="none"
//               stroke="#b58bff"
//               strokeWidth="3"
//               strokeLinecap="round"
//               vectorEffect="non-scaling-stroke"
//             />
//           </svg>
//         </Reveal>
//       </section>

//       {/* Ecosystem */}
//       <section className={`${container} pt-4 pb-24 max-[800px]:pb-16`}>
//         <Reveal>
//           <p className={`${kicker} text-center`}>
//             Complete shipping ecosystem
//           </p>

//           <h2 className={`${sectionTitle} mx-auto mt-3 max-w-[640px] text-center`}>
//             Powerful where it matters. Simple where it should be.
//           </h2>
//         </Reveal>

//         <div className="mt-12 flex flex-col items-center gap-7">
//           {capabilities.map((capability, i) => (
//             <Reveal
//               key={capability.title}
//               className={`sticky w-[min(820px,100%)] ${capabilityStyles[i].wrap}`}
//             >
//               <div
//                 className={`relative isolate min-h-[250px] overflow-hidden rounded-[24px] border border-white/65 px-10 py-9 shadow-[0_18px_42px_rgba(48,31,111,0.14)] transition-all duration-[350ms] ease-out hover:-translate-y-[7px] hover:rotate-0 hover:shadow-[0_26px_50px_rgba(48,31,111,0.2)] max-[600px]:min-h-[220px] max-[600px]:px-6 max-[600px]:py-7 after:content-[''] after:absolute after:-z-10 after:w-[220px] after:h-[220px] after:rounded-full after:-right-[60px] after:-bottom-[110px] after:bg-white/30 ${capabilityStyles[i].card}`}
//               >
//                 <span
//                   aria-hidden
//                   className="absolute right-8 top-6 text-[64px] font-extrabold leading-none tracking-tight text-[#14123a]/[0.06] max-[600px]:text-5xl"
//                 >
//                   {String(i + 1).padStart(2, "0")}
//                 </span>

//                 <span className="mb-5 grid h-12 w-12 place-items-center rounded-[14px] bg-white/75 text-[#5e37e4] shadow-sm [&_svg]:w-6">
//                   {capability.icon}
//                 </span>
//                 <b className="block text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#14123a] max-[600px]:text-xl">
//                   {capability.title}
//                 </b>
//                 <p className="mt-2 mb-0 max-w-[420px] text-[15px] leading-[1.6] text-[#4b536d]">
//                   {capability.text}
//                 </p>
//                 {/* <a
//                   className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#5e37e4] hover:underline"
//                   href="#signup"
//                 >
//                   Explore <ArrowRight size={15} />
//                 </a> */}
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </section>

//       {/* Shipping Journey */}
//       <Reveal
//         className={`${container} relative overflow-hidden rounded-3xl text-center text-white bg-[linear-gradient(135deg,#171049,#291269)] px-[clamp(20px,4vw,48px)] py-[clamp(40px,6vw,72px)] before:content-[''] before:absolute before:inset-0 before:pointer-events-none before:bg-[radial-gradient(circle_at_15%_20%,#6c35d944,transparent_35%),radial-gradient(circle_at_85%_80%,#ef4c7e33,transparent_30%)]`}
//       >
//         <div className={`${kicker} relative z-[1] !text-[#b8a1ff]`}>
//           Your shipping journey
//         </div>

//         <h2 className="relative z-[1] mt-3 mb-3 text-[clamp(28px,4.2vw,40px)] font-bold leading-[1.12] tracking-[-0.03em]">
//           Shipping without the maze.
//         </h2>

//         <p className="relative z-[1] m-0 text-base text-[#c4c0e0] max-[600px]:text-[15px]">
//           Four simple steps from click to doorstep.
//         </p>

//         <div className="relative z-[1] mt-[clamp(32px,5vw,56px)] grid grid-cols-4 gap-x-6 gap-y-8 max-[800px]:grid-cols-2 max-[480px]:grid-cols-1 max-[480px]:gap-y-6 max-[480px]:text-left">
//           {journeySteps.map(([number, title, description], i, arr) => (
//             <div
//               key={number}
//               className="flex flex-col items-center gap-2.5 max-[480px]:grid max-[480px]:grid-cols-[44px_1fr] max-[480px]:items-start max-[480px]:gap-x-4 max-[480px]:gap-y-1 max-[480px]:text-left"
//             >
//               <i
//                 className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-0 text-base font-bold not-italic leading-none shadow-[0_0_0_8px_rgba(255,255,255,0.07)] max-[480px]:row-span-2 max-[480px]:self-start ${
//                   i === arr.length - 1 ? "bg-[#ff4e26]" : "bg-[#7a3bf5]"
//                 }`}
//               >
//                 {number}
//               </i>
//               <b className="mt-1 text-lg font-bold max-[480px]:mt-0">{title}</b>
//               <span className="max-w-[190px] text-sm leading-[1.55] text-[#c4c0e0] max-[480px]:max-w-none">
//                 {description}
//               </span>
//             </div>
//           ))}
//         </div>
//       </Reveal>

//       {/* CTA */}
//       {/* <Reveal
//         className={`${container} relative isolate mt-6 flex min-h-[280px] items-center justify-between overflow-hidden rounded-3xl px-14 py-14 text-white bg-[linear-gradient(110deg,#5220e9,#26106d_60%,#ff6b22)] max-[800px]:px-6 max-[800px]:py-10 after:content-[''] after:absolute after:-z-10 after:h-[240px] after:left-[42%] after:-right-[8%] after:-bottom-[65%] after:rounded-full after:bg-[#ffb52e55] after:blur-[35px]`}
//       >
//         <div className="max-w-[560px]">
//           <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/80">
//             Your partner in growth
//           </span>

//           <h2 className="mt-3 mb-3 text-[clamp(28px,4.2vw,40px)] font-bold leading-[1.12] tracking-[-0.03em]">
//             Build a faster, clearer shipping operation.
//           </h2>

//           <p className="mb-7 mt-0 text-base leading-[1.65] text-white/85">
//             Bring every delivery decision into one connected workspace.
//           </p>

//           <div className="flex">
//             <a href="#signup" className={whiteBtn}>
//               Start shipping now <ArrowRight size={16} />
//             </a>
//           </div>
//         </div>
//       </Reveal> */}

//       {/* Footer */}
//       <footer className="mt-20 border-t border-[#efedf6] pt-14 pb-6 text-sm text-[#5b6079]">
//         <div
//           className={`${container} grid grid-cols-[1.6fr_repeat(4,1fr)_1.3fr] gap-8 max-[800px]:grid-cols-2 max-[800px]:gap-x-6 max-[800px]:gap-y-10`}
//         >
//           <div className="max-[800px]:col-span-2">
//             <a href="#top" aria-label="Zipit home">
//               <img
//                 width={130}
//                 height={130}
//                 src="https://zipit.co.in/__l5e/assets-v1/6d8e5991-08e6-475c-a3b1-eba3330e3e98/zipit-vertical-web.png"
//                 alt="Zipit"
//               />
//             </a>

//             <p className="mt-4 mb-0 max-w-[260px] leading-[1.65]">
//               A technology-powered shipping platform that makes shipping simple,
//               reliable and delightful for businesses across India.
//             </p>
//           </div>

//           {footerColumns.map(([title, ...links]) => (
//             <div className="flex flex-col gap-3" key={title}>
//               <b className="mb-1 text-sm font-bold text-[#14123a]">{title}</b>

//               {links.map((link) => (
//                 <a
//                   className="transition hover:text-[#6437e8]"
//                   href="#top"
//                   key={link}
//                 >
//                   {link}
//                 </a>
//               ))}
//             </div>
//           ))}

//           <div className="flex flex-col gap-3 max-[800px]:col-span-2">
//             <b className="mb-1 text-sm font-bold text-[#14123a]">
//               Registered Office
//             </b>
//             <span className="leading-[1.6]">
//               Plot No. 70, Sector 44,
//               <br />
//               Gurugram, Haryana – 122003
//             </span>
//             <span>+91 124 000 000</span>
//             <span>support@zipit.com</span>
//           </div>
//         </div>

//         <div
//           className={`${container} mt-12 border-t border-[#efedf6] pt-5 text-[13px] text-[#7a7f95]`}
//         >
//           © {new Date().getFullYear()} Zipit Logistics Pvt. Ltd. All rights
//           reserved.
//         </div>
//       </footer>
//     </main>
//   );
// }

// import { useEffect, useRef, useState } from "react";
// import {
//   ArrowRight,
//   BadgeCheck,
//   BadgePercent,
//   Bell,
//   Check,
//   ChevronDown,
//   Cloud,
//   FileCheck2,
//   Headset,
//   Link2,
//   MapPin,
//   Megaphone,
//   Menu,
//   Package,
//   PackageCheck,
//   ScanLine,
//   ShieldCheck,
//   Sparkles,
//   Timer,
//   Truck,
//   Users,
//   Wallet,
//   X,
//   Zap,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// /* ---------- Data ---------- */

// const partners = [
//   "boat",
//   "mamaearth",
//   "BEWAKOOF",
//   "NYKAA",
//   "noise",
//   "Minimalist",
// ];

// const stats = [
//   { value: "3 Lakh+", label: "Shipments / day" },
//   { value: "1 Lakh+", label: "Happy businesses" },
//   { value: "24/7", label: "Tracking & support" },
//   { value: "29,000+", label: "Pin codes covered" },
// ];

// const capabilities = [
//   {
//     icon: <Package />,
//     title: "Unified Order Shipping",
//     text: "Single dashboard to sync, manage & ship orders from all sales channels.",
//   },
//   {
//     icon: <ShieldCheck />,
//     title: "Flexible Delivery Services",
//     text: "Choose from multiple delivery options that fit your business.",
//   },
//   {
//     icon: <Cloud />,
//     title: "COD Operations",
//     text: "Streamline COD collection, reconciliation & settlements.",
//   },
//   {
//     icon: <ScanLine />,
//     title: "Store Sync",
//     text: "Connect your store & import orders in one click.",
//   },
//   {
//     icon: <Truck />,
//     title: "Service Choice",
//     text: "Choose the right shipping service at the best price.",
//   },
//   {
//     icon: <MapPin />,
//     title: "Scan-level Tracking",
//     text: "Track every scan from pickup to delivery.",
//   },
//   {
//     icon: <FileCheck2 />,
//     title: "RTO & Returns",
//     text: "Automate returns & reduce return-to-origin time.",
//   },
//   {
//     icon: <Users />,
//     title: "Multi & COD",
//     text: "Support multiple shipments & COD orders seamlessly.",
//   },
//   {
//     icon: <Sparkles />,
//     title: "Live Analytics",
//     text: "Real-time insights to improve your delivery.",
//   },
// ];

// // Per-card look for the stacked (sticky) capability cards.
// // Full class strings are written out so Tailwind can detect them.
// const capabilityStyles = [
//   {
//     wrap: "top-[108px]",
//     card: "bg-[linear-gradient(120deg,#eee8ff,#d8c9ff)] -rotate-1",
//   },
//   {
//     wrap: "top-[124px]",
//     card: "bg-[linear-gradient(120deg,#e5fbf0,#bdeed6)] rotate-[.7deg]",
//   },
//   {
//     wrap: "top-[140px]",
//     card: "bg-[linear-gradient(120deg,#e3f8ff,#bce9f4)] -rotate-[.5deg]",
//   },
//   {
//     wrap: "top-[156px]",
//     card: "bg-[linear-gradient(120deg,#fff2dc,#ffd7a7)] rotate-[.8deg]",
//   },
//   {
//     wrap: "top-[172px]",
//     card: "bg-[linear-gradient(120deg,#ffe8f2,#ffc8df)] -rotate-[.7deg]",
//   },
//   {
//     wrap: "top-[188px]",
//     card: "bg-[linear-gradient(120deg,#e9e6ff,#cfc9ff)] rotate-[.5deg]",
//   },
//   {
//     wrap: "top-[204px]",
//     card: "bg-[linear-gradient(120deg,#fff6d8,#ffe3a1)] -rotate-[.5deg]",
//   },
//   {
//     wrap: "top-[220px]",
//     card: "bg-[linear-gradient(120deg,#e6f8ee,#c1e9d2)] rotate-[.7deg]",
//   },
//   {
//     wrap: "top-[236px]",
//     card: "bg-[linear-gradient(120deg,#e9f5ff,#c9e4ff)] -rotate-[.4deg]",
//   },
// ];

// const heroPoints = [
//   { Icon: BadgePercent, label: "Lowest RTO Charges*" },
//   { Icon: Zap, label: "Faster Deliveries" },
//   { Icon: Headset, label: "Best Support" },
// ];

// const scalePoints = [
//   ["Manage everything from a single dashboard", "One place for every shipment"],
//   ["Actionable Analytics", "Make smarter decisions with real-time reports"],
//   ["Automated Workflows", "Reduce manual work and exceptions"],
//   [
//     "Commercial Clarity",
//     "Clear visibility of costs, performance & payouts",
//   ],
// ];

// const dashboardMetrics = [
//   ["Total Shipments", "1,25,430", "text-white"],
//   ["Delivered", "1,15,132", "text-[#6ee7a8]"],
//   ["RTO", "10,298", "text-[#ffa58a]"],
//   ["COD Collected", "₹2,45,230", "text-white"],
// ];

// const journeySteps = [
//   { Icon: Link2, title: "Connect", text: "Sync your store and start orders" },
//   {
//     Icon: PackageCheck,
//     title: "Prepare",
//     text: "Generate labels & schedule pickups",
//   },
//   { Icon: Truck, title: "Ship", text: "We deliver to your customer" },
//   { Icon: MapPin, title: "Track", text: "Real-time updates at every step" },
// ];

// const footerColumns = [
//   ["Solutions", "E-commerce Shipping", "D2C Brands", "SMB & Enterprise"],
//   ["Products", "Order Tracking", "WhatsApp Alerts", "RTO Automation"],
//   ["Resources", "Help Center", "Blog", "API Docs"],
//   ["Company", "About Us", "Careers", "Contact Us"],
// ];

// /* ---------- Shared class strings ----------
//    Type scale (px):  kicker 12 · small 13–14 · body 15–16 · lead 17
//                      h3 22 · section h2 28→40 · hero h1 40→64
//    Colors:           ink #14123a · body #5b6079 · brand #6437e8 · accent #ff4e26 */

// const container =
//   "mx-auto w-[min(1160px,calc(100%_-_48px))] max-[800px]:w-[min(calc(100%_-_32px),640px)]";

// const kicker = "text-xs font-bold uppercase tracking-[0.14em] text-[#6437e8]";

// const sectionTitle =
//   "text-[clamp(28px,4.2vw,40px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#14123a]";

// const lead = "text-base leading-[1.7] text-[#5b6079] max-[600px]:text-[15px]";

// const heroP =
//   "max-w-[480px] text-[17px] leading-[1.7] text-[#5b6079] max-[900px]:max-w-none max-[600px]:text-base";

// const fieldCls =
//   "w-full h-12 rounded-lg border border-[#e4e1f0] bg-[#faf9fe] px-3.5 " +
//   "text-base min-[601px]:text-[15px] text-[#14123a] placeholder:text-[#8b89a3] " +
//   "outline-none transition focus:border-[#6437e8] focus:bg-white focus:ring-4 focus:ring-[#6437e8]/10";

// const gradientBtn =
//   "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 px-6 " +
//   "text-[15px] font-semibold tracking-[-0.01em] text-white " +
//   "bg-[linear-gradient(135deg,#3e15d9,#7132ef)] shadow-[0_10px_22px_rgba(77,24,235,0.27)] " +
//   "outline-none transition hover:brightness-110 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-[#6437e8]/30";

// const whiteBtn =
//   "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 bg-white px-6 " +
//   "text-[15px] font-semibold tracking-[-0.01em] text-[#2a1190] shadow-[0_10px_24px_rgba(0,0,0,0.22)] " +
//   "outline-none transition hover:-translate-y-0.5 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-white/40";

// /* ---------- Scroll reveal ---------- */

// function Reveal({ children, className = "", instant = false, ...props }) {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(instant);

//   useEffect(() => {
//     if (instant) return;
//     const el = ref.current;
//     if (!el) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
//     );

//     observer.observe(el);
//     return () => observer.disconnect();
//   }, [instant]);

//   return (
//     <div
//       ref={ref}
//       {...props}
//       className={`transition-all duration-[800ms] ease-out will-change-[opacity,transform] motion-reduce:transition-none ${
//         visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
//       } ${className}`}
//     >
//       {children}
//     </div>
//   );
// }

// /* ---------- Page ---------- */

// export default function LandingPage() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   return (
//     <main className="font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#14123a] antialiased">
//       {/* Font + keyframes (tip: move the font <link> to index.html for faster loads) */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
//         @keyframes partner-logo-loop{from{transform:translateX(0)}to{transform:translateX(-50%)}}
//       `}</style>

//       {/* Offer Bar */}
//       <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 min-h-[44px] px-4 py-2.5 text-center text-sm font-medium leading-[1.4] text-[#140361] bg-[linear-gradient(135deg,#AB9FF7_0%,#E8CAEB_50%,#FCD29F_100%)] max-[600px]:text-[13px]">
//         <span className="inline-flex items-center gap-2">
//           <Timer size={16} />
//           Limited Period Offer: Sign up today & get ₹250 free credits in your
//           wallet.
//         </span>
//         <a
//           href="#signup"
//           className="rounded-md bg-[#140361] px-3.5 py-1.5 text-[13px] font-semibold text-white transition hover:bg-[#2a1190]"
//         >
//           Sign up & Claim
//         </a>
//       </div>

//       {/* Navbar */}
//       <header className="sticky top-0 z-30 border-b border-[#efedf6] bg-white/90 backdrop-blur">
//         <nav
//           className={`${container} flex min-h-[72px] items-center justify-between max-[800px]:min-h-[64px]`}
//         >
//           <a className="flex items-center" href="#top">
//             <img
//               className="w-[150px] max-[800px]:w-[120px]"
//               src="https://zipit.co.in/__l5e/assets-v1/fcd52a27-9bc8-4c27-84b3-8484ebfce3f6/zipit-horizontal.png"
//               alt="Zipit"
//             />
//           </a>

//           <button
//             className="hidden max-[800px]:block border-0 bg-transparent p-2 text-[#14123a]"
//             aria-label="Toggle menu"
//             aria-expanded={menuOpen}
//             onClick={() => setMenuOpen(!menuOpen)}
//           >
//             {menuOpen ? <X /> : <Menu />}
//           </button>

//           <div
//             className={`flex items-center gap-3 text-sm font-semibold text-[#1d2755] max-[800px]:absolute max-[800px]:top-full max-[800px]:left-0 max-[800px]:right-0 max-[800px]:flex-col max-[800px]:items-stretch max-[800px]:gap-3 max-[800px]:border-b max-[800px]:border-[#efedf6] max-[800px]:bg-white max-[800px]:p-5 max-[800px]:text-center max-[800px]:shadow-[0_16px_24px_rgba(20,18,58,0.08)] ${
//               menuOpen ? "max-[800px]:flex" : "max-[800px]:hidden"
//             }`}
//           >
//             <a
//               className="rounded-lg border border-[#4e19ec]/40 px-5 py-2.5 text-[#4f19ec] transition hover:bg-[#4f19ec]/5"
//               href="#track"
//             >
//               Track Order
//             </a>
//             <Link
//               className="rounded-lg px-4 py-2.5 transition hover:text-[#6437e8]"
//               to="/login"
//             >
//               Login
//             </Link>
//             <Link
//               className="rounded-lg bg-[#ff4e26] px-5 py-2.5 text-white shadow-[0_8px_18px_rgba(255,78,38,0.3)] transition hover:brightness-105"
//               to="/signup"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </nav>
//       </header>

//       {/* Hero Section */}
//       <div className="bg-[radial-gradient(60%_55%_at_90%_0%,#efe9ff_0%,transparent_70%),radial-gradient(45%_45%_at_0%_100%,#fff1e6_0%,transparent_70%)]">
//         <section
//           className={`${container} flex items-center justify-between gap-12 min-h-[640px] py-16 max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:min-h-0 max-[900px]:gap-10 max-[900px]:py-12 max-[600px]:py-8`}
//           id="top"
//         >
//           <Reveal instant className="flex-1 min-w-0">
//             <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0d6] px-3.5 py-1.5 text-[13px] font-semibold text-[#5a3d12]">
//               <BadgeCheck size={16} className="text-[#1f9d63]" />
//               India's Most Trusted Shipping Platform
//             </div>

//             <h1 className="mt-5 mb-5 text-[clamp(40px,6vw,64px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#14123a]">
//               The smarter way
//               <br />
//               to ship across
//               <br />
//               <em className="bg-gradient-to-r from-[#ff4e26] to-[#ff8a3d] bg-clip-text not-italic text-transparent">
//                 India.
//               </em>
//             </h1>

//             <p className={heroP}>
//               From your first order to thousands of monthly parcels, Zipit
//               brings booking, tracking, COD and delivery intelligence into one
//               powerful platform.
//             </p>

//             <ul className="m-0 my-7 flex list-none flex-col gap-3.5 p-0 text-[15px] font-semibold text-[#14123a]">
//               {heroPoints.map(({ Icon, label }) => (
//                 <li key={label} className="flex items-center gap-3">
//                   <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#6437e8]/10 text-[#6437e8]">
//                     <Icon size={16} />
//                   </span>
//                   {label}
//                 </li>
//               ))}
//             </ul>

//             <div className="group relative isolate overflow-hidden grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1.5 w-[320px] max-w-full max-[600px]:w-full px-5 py-4 rounded-2xl text-white bg-[linear-gradient(135deg,#2f0fb8_0%,#5a22e6_55%,#7a3bf5_100%)] ring-1 ring-white/15 shadow-[0_14px_30px_-8px_rgba(77,24,235,0.55)] transition-transform duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_18px_36px_-8px_rgba(77,24,235,0.65)]">
//               {/* decorative glow + dot pattern */}
//               <span
//                 aria-hidden
//                 className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#ff7a45]/30 blur-3xl"
//               />
//               <span
//                 aria-hidden
//                 className="pointer-events-none absolute -left-12 -bottom-14 h-32 w-32 rounded-full bg-white/10 blur-2xl"
//               />
//               <span
//                 aria-hidden
//                 className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:14px_14px]"
//               />
//               <span
//                 aria-hidden
//                 className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
//               />

//               <strong className="row-span-2 flex items-start leading-none font-extrabold tracking-tight text-[48px] bg-gradient-to-b from-white to-[#d9ccff] bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]">
//                 ₹0
//                 <sup className="ml-0.5 mt-1 text-lg font-bold text-[#ffb199]">
//                   *
//                 </sup>
//               </strong>

//               <b className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ff4e26] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_4px_10px_rgba(255,78,38,0.45)]">
//                 <svg
//                   viewBox="0 0 24 24"
//                   className="h-3.5 w-3.5"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   aria-hidden
//                 >
//                   <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />
//                   <path d="M9 12l2 2 4-4" />
//                 </svg>
//                 RTO Charges*
//               </b>

//               <span className="text-xs leading-[1.5] text-white/85">
//                 Ship without the fear of returns.
//                 <br />
//                 <span className="font-semibold text-white">
//                   Keep more of what you earn.
//                 </span>
//               </span>
//             </div>
//           </Reveal>

//           {/* Signup Form */}
//           <Reveal
//             instant
//             id="signup"
//             className="w-full max-w-[460px] max-[900px]:max-w-none bg-white rounded-2xl p-8 max-[600px]:p-5 ring-1 ring-[#6437e8]/5 shadow-[0_18px_48px_-12px_rgba(53,32,91,0.18)]"
//           >
//             <header className="mb-6">
//               <span className="mb-2 inline-block rounded-full bg-[#6437e8]/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-[#6437e8]">
//                 Free signup
//               </span>
//               <h3 className="m-0 text-[22px] font-bold leading-tight tracking-[-0.03em] text-[#14123a] max-[600px]:text-xl">
//                 Start shipping with Zipit
//               </h3>
//               <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#5b6079]">
//                 Get started in 30 seconds. No hidden charges.
//               </p>
//             </header>

//             {submitted ? (
//               <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
//                 <span className="grid h-16 w-16 place-items-center rounded-full bg-[#26a969]/10 text-[#26a969]">
//                   <Check size={32} />
//                 </span>
//                 <b className="text-xl font-bold tracking-tight text-[#14123a]">
//                   You're all set!
//                 </b>
//                 <span className="max-w-[260px] text-sm leading-relaxed text-[#5b6079]">
//                   Our team will reach out shortly.
//                 </span>
//               </div>
//             ) : (
//               <form
//                 className="grid gap-3.5"
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   setSubmitted(true);
//                 }}
//               >
//                 <div className="grid grid-cols-2 gap-3.5 max-[600px]:grid-cols-1">
//                   <input
//                     className={fieldCls}
//                     placeholder="Full name"
//                     aria-label="Full name"
//                     autoComplete="name"
//                     required
//                   />
//                   <input
//                     className={fieldCls}
//                     placeholder="Business name"
//                     aria-label="Business name"
//                     autoComplete="organization"
//                     required
//                   />
//                 </div>

//                 <input
//                   className={fieldCls}
//                   placeholder="Email address"
//                   aria-label="Email address"
//                   type="email"
//                   autoComplete="email"
//                   required
//                 />

//                 <div className="grid grid-cols-2 gap-3.5 max-[600px]:grid-cols-1">
//                   <input
//                     className={fieldCls}
//                     placeholder="Mobile number"
//                     aria-label="Mobile number"
//                     type="tel"
//                     inputMode="numeric"
//                     autoComplete="tel-national"
//                     required
//                   />
//                   <input
//                     className={fieldCls}
//                     placeholder="Pickup pincode"
//                     aria-label="Pickup pincode"
//                     inputMode="numeric"
//                     maxLength={6}
//                     autoComplete="postal-code"
//                     required
//                   />
//                 </div>

//                 <select
//                   className={fieldCls}
//                   aria-label="Account type"
//                   defaultValue=""
//                 >
//                   <option value="" disabled>
//                     Select account (optional)
//                   </option>
//                   <option>eCommerce</option>
//                   <option>Enterprise</option>
//                 </select>

//                 <input
//                   className={fieldCls}
//                   placeholder="Password"
//                   aria-label="Password"
//                   type="password"
//                   autoComplete="new-password"
//                   required
//                 />

//                 <label className="mt-1 flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug text-[#5b6079]">
//                   <input
//                     type="checkbox"
//                     className="mt-0.5 h-4 w-4 shrink-0 accent-[#6437e8]"
//                     required
//                   />
//                   <span>
//                     I agree to Zipit's{" "}
//                     <b className="font-semibold text-[#ff4e26]">
//                       Terms & Conditions
//                     </b>
//                   </span>
//                 </label>

//                 <button className={`${gradientBtn} mt-1`}>
//                   Create account & get ₹250
//                   <ArrowRight size={16} />
//                 </button>

//                 <div className="mt-2 border-t border-[#efedf6] pt-4 text-center">
//                   <small className="text-[13px] text-[#5b6079] max-[600px]:text-sm">
//                     Already have an account?{" "}
//                     <b className="cursor-pointer font-semibold text-[#ff4e26] hover:underline">
//                       Login
//                     </b>
//                   </small>
//                 </div>
//               </form>
//             )}
//           </Reveal>
//         </section>
//       </div>

//       {/* Partners */}
//       <section className={`${container} pt-16 pb-6`} id="partners">
//         <Reveal>
//           <p className={`${kicker} text-center`}>
//             Trusted by 25,000+ businesses
//           </p>

//           <h2 className={`${sectionTitle} mt-3 mb-10 text-center`}>
//             Indian D2C brands love shipping with Zipit
//           </h2>

//           <div
//             className="group overflow-hidden text-[22px] text-[#6b6f85] max-[460px]:text-lg [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
//             aria-label="Partner brands"
//           >
//             <div className="flex w-max items-center gap-[clamp(42px,7vw,96px)] animate-[partner-logo-loop_22s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
//               {[...partners, ...partners].map((p, i) => (
//                 <strong
//                   key={`${p}-${i}`}
//                   aria-hidden={i >= partners.length}
//                   className={`flex-none font-extrabold tracking-tight ${
//                     i % 6 === 1
//                       ? "text-[#14a4c4]"
//                       : i % 6 === 3
//                         ? "text-[#ec2d83]"
//                         : ""
//                   }`}
//                 >
//                   {p}
//                 </strong>
//               ))}
//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* WhatsApp Section */}
//       <Reveal
//         className={`${container} mt-10 grid grid-cols-2 items-center gap-10 overflow-hidden rounded-3xl p-12 bg-[linear-gradient(110deg,#effcf2,#f8fffb)] ring-1 ring-[#d9efe2] max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[900px]:p-8 max-[600px]:mt-6 max-[600px]:p-5`}
//       >
//         <div>
//           <span className="inline-flex items-center gap-2 rounded-full bg-[#daf7e4] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1c8a4e]">
//             <span className="h-1.5 w-1.5 rounded-full bg-[#22a05a]" />
//             Communicate smarter
//           </span>

//           <h2 className="mt-4 mb-4 text-[clamp(32px,5vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#14123a]">
//             Free WhatsApp
//             <br />
//             <em className="text-[#ff4e26] not-italic">communication.</em>
//           </h2>

//           <p className={`${lead} mb-6 max-w-[400px] max-[900px]:max-w-none`}>
//             Send order updates, notifications and promotions instantly via
//             WhatsApp. Build trust & boost CX.
//           </p>

//           <div className="flex flex-wrap gap-2.5">
//             {[
//               [Bell, "Order Updates"],
//               [Megaphone, "Promo Messages"],
//               [Wallet, "COD Reminders"],
//             ].map(([Icon, tag]) => (
//               <span
//                 key={tag}
//                 className="inline-flex items-center gap-2 rounded-xl border border-[#d0eadb] bg-white px-4 py-2.5 text-sm font-semibold text-[#275037]"
//               >
//                 <Icon size={16} className="text-[#22a05a]" />
//                 {tag}
//               </span>
//             ))}
//           </div>

//           <div className="mt-4 flex max-w-[380px] items-start gap-3 rounded-xl border border-[#c9ebd8] bg-[#d8f5e4] p-4 max-[600px]:max-w-full">
//             <BadgeCheck size={20} className="mt-0.5 shrink-0 text-[#1c8a4e]" />
//             <div>
//               <b className="block text-sm font-bold text-[#1d4a31]">
//                 Free with Zipit
//               </b>
//               <small className="mt-0.5 block text-[13px] leading-snug text-[#2f6b4a]">
//                 No extra cost. Available to all our users.
//               </small>
//             </div>
//           </div>
//         </div>

//         <div className="w-full max-[900px]:mx-auto max-[900px]:max-w-[380px] max-[600px]:max-w-[260px]">
//           <img
//             className="mx-auto block h-auto w-full max-w-full"
//             src="https://zipit.co.in/assets/whatsapp-phone-visual-BGo7_BGL.png"
//             alt=""
//           />
//         </div>
//       </Reveal>

//       {/* Statistics */}
//       <Reveal
//         className={`${container} mt-6 grid grid-cols-4 rounded-2xl p-9 text-white bg-[linear-gradient(100deg,#231075,#3515aa)] shadow-[0_14px_28px_rgba(58,23,166,0.22)] max-[800px]:grid-cols-2 max-[800px]:gap-8 max-[800px]:p-7`}
//       >
//         {stats.map((stat) => (
//           <div
//             key={stat.label}
//             className="border-r border-white/20 px-2 text-center last:border-r-0 max-[800px]:[&:nth-child(2)]:border-r-0"
//           >
//             <strong className="block text-[clamp(28px,4vw,42px)] font-extrabold leading-none tracking-[-0.02em]">
//               {stat.value}
//             </strong>
//             <span className="mt-2.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#ffc65a]">
//               {stat.label}
//             </span>
//           </div>
//         ))}
//       </Reveal>

//       {/* Scale Section */}
//       <section
//         className={`${container} grid grid-cols-[.8fr_1.2fr] items-center gap-14 py-20 max-[800px]:grid-cols-1 max-[800px]:gap-8 max-[800px]:py-14`}
//       >
//         <Reveal>
//           <span className={kicker}>Built for scale</span>

//           <h2 className={`${sectionTitle} mt-3 mb-4`}>
//             Built for scale.
//             <br />
//             Designed for control.
//           </h2>

//           <p className={`${lead} max-w-[460px]`}>
//             Zipit offers a powerful dashboard, delivery exception automation and
//             actionable insights to run a data-driven operation.
//           </p>

//           <ul className="m-0 mt-7 flex list-none flex-col gap-5 p-0">
//             {scalePoints.map(([title, description]) => (
//               <li key={title} className="grid grid-cols-[28px_1fr] gap-x-3">
//                 <span className="mt-0.5 grid h-7 w-7 place-items-center rounded-full bg-[#ff4e26]/10 text-[#ff4e26]">
//                   <Check size={15} strokeWidth={3} />
//                 </span>
//                 <b className="text-[15px] font-semibold leading-snug text-[#14123a]">
//                   {title}
//                 </b>
//                 <small className="col-start-2 mt-1 text-sm leading-snug text-[#5b6079]">
//                   {description}
//                 </small>
//               </li>
//             ))}
//           </ul>
//         </Reveal>

//         <Reveal className="min-h-[320px] rounded-2xl p-7 bg-[#1b285a] text-white shadow-[0_18px_36px_rgba(26,35,85,0.3)] max-[600px]:p-5">
//           <div className="flex items-start justify-between gap-3">
//             <div>
//               <p className="m-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#a9b3dc]">
//                 Overview
//               </p>
//               <p className="mt-1 mb-0 text-base font-semibold text-white">
//                 One dashboard. Complete control.
//               </p>
//             </div>
//             <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/10 px-2.5 py-1.5 text-xs font-medium text-[#d7ddf5]">
//               This month <ChevronDown size={14} />
//             </span>
//           </div>

//           <div className="my-6 grid grid-cols-4 gap-3 max-[700px]:grid-cols-2">
//             {dashboardMetrics.map(([label, value, color]) => (
//               <div key={label} className="rounded-lg bg-[#2b3970] p-3.5">
//                 <span className="block text-xs text-[#a9b3dc]">{label}</span>
//                 <strong
//                   className={`mt-1.5 block text-lg font-bold leading-none ${color}`}
//                 >
//                   {value}
//                 </strong>
//               </div>
//             ))}
//           </div>

//           <p className="m-0 mb-2 text-sm font-semibold text-[#d7ddf5]">
//             Shipments Trend
//           </p>

//           <svg
//             className="h-[140px] w-full"
//             viewBox="0 0 500 150"
//             preserveAspectRatio="none"
//             aria-hidden
//           >
//             <defs>
//               <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="0%" stopColor="#a46eff" stopOpacity="0.45" />
//                 <stop offset="100%" stopColor="#a46eff" stopOpacity="0" />
//               </linearGradient>
//             </defs>
//             <path
//               d="M0 120 C35 145 45 80 90 112 S150 120 180 78 S230 120 270 90 S330 115 360 65 S420 105 500 20 L500 150 L0 150 Z"
//               fill="url(#trendFill)"
//             />
//             <path
//               d="M0 120 C35 145 45 80 90 112 S150 120 180 78 S230 120 270 90 S330 115 360 65 S420 105 500 20"
//               fill="none"
//               stroke="#b58bff"
//               strokeWidth="3"
//               strokeLinecap="round"
//               vectorEffect="non-scaling-stroke"
//             />
//           </svg>
//         </Reveal>
//       </section>

//       {/* Ecosystem */}
//       <section className={`${container} pt-4 pb-24 max-[800px]:pb-16`}>
//         <Reveal>
//           <p className={`${kicker} text-center`}>
//             Complete shipping ecosystem
//           </p>

//           <h2 className={`${sectionTitle} mx-auto mt-3 max-w-[640px] text-center`}>
//             Powerful where it matters. Simple where it should be.
//           </h2>
//         </Reveal>

//         <div className="mt-12 flex flex-col items-center gap-7">
//           {capabilities.map((capability, i) => (
//             <Reveal
//               key={capability.title}
//               className={`sticky w-[min(820px,100%)] ${capabilityStyles[i].wrap}`}
//             >
//               <div
//                 className={`relative isolate min-h-[250px] overflow-hidden rounded-[24px] border border-white/65 px-10 py-9 shadow-[0_18px_42px_rgba(48,31,111,0.14)] transition-all duration-[350ms] ease-out hover:-translate-y-[7px] hover:rotate-0 hover:shadow-[0_26px_50px_rgba(48,31,111,0.2)] max-[600px]:min-h-[220px] max-[600px]:px-6 max-[600px]:py-7 after:content-[''] after:absolute after:-z-10 after:w-[220px] after:h-[220px] after:rounded-full after:-right-[60px] after:-bottom-[110px] after:bg-white/30 ${capabilityStyles[i].card}`}
//               >
//                 <span
//                   aria-hidden
//                   className="absolute right-8 top-6 text-[64px] font-extrabold leading-none tracking-tight text-[#14123a]/[0.06] max-[600px]:text-5xl"
//                 >
//                   {String(i + 1).padStart(2, "0")}
//                 </span>

//                 <span className="mb-5 grid h-12 w-12 place-items-center rounded-[14px] bg-white/75 text-[#5e37e4] shadow-sm [&_svg]:w-6">
//                   {capability.icon}
//                 </span>
//                 <b className="block text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#14123a] max-[600px]:text-xl">
//                   {capability.title}
//                 </b>
//                 <p className="mt-2 mb-0 max-w-[420px] text-[15px] leading-[1.6] text-[#4b536d]">
//                   {capability.text}
//                 </p>
//                 <a
//                   className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#5e37e4] hover:underline"
//                   href="#signup"
//                 >
//                   Explore <ArrowRight size={15} />
//                 </a>
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </section>

//       {/* Shipping Journey */}
//       <Reveal
//         className={`${container} relative isolate overflow-hidden rounded-3xl border border-[#e9e4fb] bg-[linear-gradient(180deg,#f7f4ff_0%,#fff7f1_100%)] px-[clamp(20px,4vw,48px)] py-[clamp(40px,6vw,72px)]`}
//       >
//         <span
//           aria-hidden
//           className="pointer-events-none absolute -left-24 -top-24 -z-10 h-64 w-64 rounded-full bg-[#6437e8]/10 blur-3xl"
//         />
//         <span
//           aria-hidden
//           className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-64 w-64 rounded-full bg-[#ff6b22]/10 blur-3xl"
//         />

//         <div className="mx-auto max-w-[560px] text-center">
//           <span className={kicker}>Your shipping journey</span>
//           <h2 className={`${sectionTitle} mt-3 mb-3`}>
//             Shipping without the maze.
//           </h2>
//           <p className={`${lead} m-0`}>
//             Four simple steps from click to doorstep.
//           </p>
//         </div>

//         <div className="relative mt-14 max-[600px]:mt-10">
//           {/* connector: horizontal on desktop, vertical on mobile */}
//           <span
//             aria-hidden
//             className="absolute left-[12.5%] right-[12.5%] top-[21px] h-[3px] rounded-full bg-[linear-gradient(90deg,#6437e8,#ff4e26)] opacity-30 max-[900px]:hidden"
//           />
//           <span
//             aria-hidden
//             className="absolute bottom-6 left-[21px] top-6 hidden w-[3px] rounded-full bg-[linear-gradient(180deg,#6437e8,#ff4e26)] opacity-30 max-[600px]:block"
//           />

//           <ol className="relative m-0 grid list-none grid-cols-4 gap-6 p-0 max-[900px]:grid-cols-2 max-[900px]:gap-y-10 max-[600px]:grid-cols-1 max-[600px]:gap-y-6">
//             {journeySteps.map(({ Icon, title, text }, i, arr) => {
//               const last = i === arr.length - 1;
//               return (
//                 <li
//                   key={title}
//                   className="relative flex flex-col items-center text-center max-[600px]:grid max-[600px]:grid-cols-[44px_1fr] max-[600px]:items-start max-[600px]:gap-x-4 max-[600px]:text-left"
//                 >
//                   <span
//                     className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full text-base font-bold text-white ring-4 ring-[#f3efff] ${
//                       last
//                         ? "bg-[#ff4e26] shadow-[0_8px_18px_rgba(255,78,38,0.35)]"
//                         : "bg-[linear-gradient(135deg,#4c19ef,#7a3bf5)] shadow-[0_8px_18px_rgba(100,55,232,0.3)]"
//                     }`}
//                   >
//                     {i + 1}
//                   </span>

//                   <div className="mt-5 w-full flex-1 rounded-2xl bg-white p-6 text-center ring-1 ring-[#ebe7f8] shadow-[0_12px_30px_-14px_rgba(53,32,91,0.2)] transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(53,32,91,0.28)] max-[600px]:mt-0 max-[600px]:p-5 max-[600px]:text-left">
//                     <span
//                       className={`mx-auto grid h-11 w-11 place-items-center rounded-xl max-[600px]:mx-0 ${
//                         last
//                           ? "bg-[#ff4e26]/10 text-[#ff4e26]"
//                           : "bg-[#6437e8]/10 text-[#6437e8]"
//                       }`}
//                     >
//                       <Icon size={22} />
//                     </span>
//                     <b className="mt-4 block text-lg font-bold tracking-[-0.02em] text-[#14123a]">
//                       {title}
//                     </b>
//                     <p className="mt-1.5 mb-0 text-sm leading-[1.6] text-[#5b6079]">
//                       {text}
//                     </p>
//                   </div>
//                 </li>
//               );
//             })}
//           </ol>
//         </div>

//         <div className="mt-12 flex justify-center max-[600px]:mt-10">
//           <a href="#signup" className={gradientBtn}>
//             Create your free account <ArrowRight size={16} />
//           </a>
//         </div>
//       </Reveal>

//       {/* CTA */}
//       <Reveal
//         className={`${container} relative isolate mt-6 flex min-h-[280px] items-center justify-between overflow-hidden rounded-3xl px-14 py-14 text-white bg-[linear-gradient(110deg,#5220e9,#26106d_60%,#ff6b22)] max-[800px]:px-6 max-[800px]:py-10 after:content-[''] after:absolute after:-z-10 after:h-[240px] after:left-[42%] after:-right-[8%] after:-bottom-[65%] after:rounded-full after:bg-[#ffb52e55] after:blur-[35px]`}
//       >
//         <div className="max-w-[560px]">
//           <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/80">
//             Your partner in growth
//           </span>

//           <h2 className="mt-3 mb-3 text-[clamp(28px,4.2vw,40px)] font-bold leading-[1.12] tracking-[-0.03em]">
//             Build a faster, clearer shipping operation.
//           </h2>

//           <p className="mb-7 mt-0 text-base leading-[1.65] text-white/85">
//             Bring every delivery decision into one connected workspace.
//           </p>

//           <div className="flex">
//             <a href="#signup" className={whiteBtn}>
//               Start shipping now <ArrowRight size={16} />
//             </a>
//           </div>
//         </div>
//       </Reveal>

//       {/* Footer */}
//       <footer className="mt-20 border-t border-[#efedf6] pt-14 pb-6 text-sm text-[#5b6079]">
//         <div
//           className={`${container} grid grid-cols-[1.6fr_repeat(4,1fr)_1.3fr] gap-8 max-[800px]:grid-cols-2 max-[800px]:gap-x-6 max-[800px]:gap-y-10`}
//         >
//           <div className="max-[800px]:col-span-2">
//             <a href="#top" aria-label="Zipit home">
//               <img
//                 width={130}
//                 height={130}
//                 src="https://zipit.co.in/__l5e/assets-v1/6d8e5991-08e6-475c-a3b1-eba3330e3e98/zipit-vertical-web.png"
//                 alt="Zipit"
//               />
//             </a>

//             <p className="mt-4 mb-0 max-w-[260px] leading-[1.65]">
//               A technology-powered shipping platform that makes shipping simple,
//               reliable and delightful for businesses across India.
//             </p>
//           </div>

//           {footerColumns.map(([title, ...links]) => (
//             <div className="flex flex-col gap-3" key={title}>
//               <b className="mb-1 text-sm font-bold text-[#14123a]">{title}</b>

//               {links.map((link) => (
//                 <a
//                   className="transition hover:text-[#6437e8]"
//                   href="#top"
//                   key={link}
//                 >
//                   {link}
//                 </a>
//               ))}
//             </div>
//           ))}

//           <div className="flex flex-col gap-3 max-[800px]:col-span-2">
//             <b className="mb-1 text-sm font-bold text-[#14123a]">
//               Registered Office
//             </b>
//             <span className="leading-[1.6]">
//               Plot No. 70, Sector 44,
//               <br />
//               Gurugram, Haryana – 122003
//             </span>
//             <span>+91 124 000 000</span>
//             <span>support@zipit.com</span>
//           </div>
//         </div>

//         <div
//           className={`${container} mt-12 border-t border-[#efedf6] pt-5 text-[13px] text-[#7a7f95]`}
//         >
//           © {new Date().getFullYear()} Zipit Logistics Pvt. Ltd. All rights
//           reserved.
//         </div>
//       </footer>
//     </main>
//   );
// }

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BadgePercent,
  Bell,
  Check,
  ChevronDown,
  Clock,
  Cloud,
  FileCheck2,
  Headset,
  Link2,
  MapPin,
  Megaphone,
  Menu,
  Package,
  PackageCheck,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Timer,
  Truck,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

/* ---------- Data ---------- */

const partners = [
  "boat",
  "mamaearth",
  "BEWAKOOF",
  "NYKAA",
  "noise",
  "Minimalist",
];

const stats = [
  { value: "3 Lakh+", label: "Shipments / day" },
  { value: "1 Lakh+", label: "Happy businesses" },
  { value: "24/7", label: "Tracking & support" },
  { value: "29,000+", label: "Pin codes covered" },
];

const capabilities = [
  {
    icon: <Package />,
    title: "Unified Order Shipping",
    text: "Single dashboard to sync, manage & ship orders from all sales channels.",
  },
  {
    icon: <ShieldCheck />,
    title: "Flexible Delivery Services",
    text: "Choose from multiple delivery options that fit your business.",
  },
  {
    icon: <Cloud />,
    title: "COD Operations",
    text: "Streamline COD collection, reconciliation & settlements.",
  },
  {
    icon: <ScanLine />,
    title: "Store Sync",
    text: "Connect your store & import orders in one click.",
  },
  {
    icon: <Truck />,
    title: "Service Choice",
    text: "Choose the right shipping service at the best price.",
  },
  {
    icon: <MapPin />,
    title: "Scan-level Tracking",
    text: "Track every scan from pickup to delivery.",
  },
  {
    icon: <FileCheck2 />,
    title: "RTO & Returns",
    text: "Automate returns & reduce return-to-origin time.",
  },
  {
    icon: <Users />,
    title: "Multi & COD",
    text: "Support multiple shipments & COD orders seamlessly.",
  },
  {
    icon: <Sparkles />,
    title: "Live Analytics",
    text: "Real-time insights to improve your delivery.",
  },
];

// Per-card look for the stacked (sticky) capability cards.
// Full class strings are written out so Tailwind can detect them.
const capabilityStyles = [
  {
    wrap: "top-[108px]",
    card: "bg-[linear-gradient(120deg,#eee8ff,#d8c9ff)] -rotate-1",
  },
  {
    wrap: "top-[124px]",
    card: "bg-[linear-gradient(120deg,#e5fbf0,#bdeed6)] rotate-[.7deg]",
  },
  {
    wrap: "top-[140px]",
    card: "bg-[linear-gradient(120deg,#e3f8ff,#bce9f4)] -rotate-[.5deg]",
  },
  {
    wrap: "top-[156px]",
    card: "bg-[linear-gradient(120deg,#fff2dc,#ffd7a7)] rotate-[.8deg]",
  },
  {
    wrap: "top-[172px]",
    card: "bg-[linear-gradient(120deg,#ffe8f2,#ffc8df)] -rotate-[.7deg]",
  },
  {
    wrap: "top-[188px]",
    card: "bg-[linear-gradient(120deg,#e9e6ff,#cfc9ff)] rotate-[.5deg]",
  },
  {
    wrap: "top-[204px]",
    card: "bg-[linear-gradient(120deg,#fff6d8,#ffe3a1)] -rotate-[.5deg]",
  },
  {
    wrap: "top-[220px]",
    card: "bg-[linear-gradient(120deg,#e6f8ee,#c1e9d2)] rotate-[.7deg]",
  },
  {
    wrap: "top-[236px]",
    card: "bg-[linear-gradient(120deg,#e9f5ff,#c9e4ff)] -rotate-[.4deg]",
  },
];

const heroPoints = [
  { Icon: BadgePercent, label: "Lowest RTO Charges*" },
  { Icon: Zap, label: "Faster Deliveries" },
  { Icon: Headset, label: "Best Support" },
];

const scalePoints = [
  ["Manage everything from a single dashboard", "One place for every shipment"],
  ["Actionable Analytics", "Make smarter decisions with real-time reports"],
  ["Automated Workflows", "Reduce manual work and exceptions"],
  [
    "Commercial Clarity",
    "Clear visibility of costs, performance & payouts",
  ],
];

const dashboardMetrics = [
  ["Total Shipments", "1,25,430", "text-white"],
  ["Delivered", "1,15,132", "text-[#6ee7a8]"],
  ["RTO", "10,298", "text-[#ffa58a]"],
  ["COD Collected", "₹2,45,230", "text-white"],
];

/* Journey animation: one 9s loop. The truck reaches steps 1-4 at 6 / 30 / 54 / 78 %
   of the loop and each step's tick pops exactly at that moment. */
const journeyStops = [6, 30, 54, 78];
const journeyCss =
  "@keyframes journey-truck{0%{left:calc(12.5% - 9px);opacity:0}4%{left:calc(12.5% - 9px);opacity:1}6%{left:calc(12.5% - 9px)}30%{left:calc(37.5% - 3px)}54%{left:calc(62.5% + 3px)}78%{left:calc(87.5% + 9px);opacity:1}84%{left:calc(87.5% + 9px);opacity:0}100%{left:calc(87.5% + 9px);opacity:0}}" +
  "@keyframes journey-fill{0%,6%{clip-path:inset(0 100% 0 0);opacity:1}78%,94%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(0 0 0 0);opacity:0}}" +
  journeyStops
    .map(
      (x, i) =>
        `@keyframes journey-tick-${i + 1}{0%,${x}%{opacity:0;transform:scale(.3)}${x + 3}%{opacity:1;transform:scale(1.25)}${x + 6}%{opacity:1;transform:scale(1)}94%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1)}}` +
        `@keyframes journey-pulse-${i + 1}{0%,${x}%{opacity:0;transform:scale(1)}${x + 1}%{opacity:.55;transform:scale(1)}${x + 10}%{opacity:0;transform:scale(2.2)}100%{opacity:0;transform:scale(2.2)}}`,
    )
    .join("");

const journeySteps = [
  {
    Icon: Link2,
    title: "Connect",
    text: "Sync your store and start orders",
    node: "bg-[linear-gradient(135deg,#4c19ef,#7a3bf5)] shadow-[0_8px_18px_rgba(100,55,232,0.3)]",
    chip: "bg-[#6437e8]/10 text-[#6437e8]",
    bar: "bg-[linear-gradient(90deg,#4c19ef,#7a3bf5)]",
    pending: "border-[#6437e8]/35 text-[#6437e8]",
    tick: "animate-[journey-tick-1_9s_ease-out_infinite]",
    pulse: "border-[#6437e8] animate-[journey-pulse-1_9s_ease-out_infinite]",
    Preview: PreviewConnect,
  },
  {
    Icon: PackageCheck,
    title: "Prepare",
    text: "Generate labels & schedule pickups",
    node: "bg-[linear-gradient(135deg,#0e8aa8,#14a4c4)] shadow-[0_8px_18px_rgba(20,164,196,0.3)]",
    chip: "bg-[#14a4c4]/10 text-[#0e8aa8]",
    bar: "bg-[linear-gradient(90deg,#0e8aa8,#14a4c4)]",
    pending: "border-[#14a4c4]/45 text-[#0e8aa8]",
    tick: "animate-[journey-tick-2_9s_ease-out_infinite]",
    pulse: "border-[#14a4c4] animate-[journey-pulse-2_9s_ease-out_infinite]",
    Preview: PreviewPrepare,
  },
  {
    Icon: Truck,
    title: "Ship",
    text: "We deliver to your customer",
    node: "bg-[linear-gradient(135deg,#d41f73,#ec2d83)] shadow-[0_8px_18px_rgba(236,45,131,0.3)]",
    chip: "bg-[#ec2d83]/10 text-[#d41f73]",
    bar: "bg-[linear-gradient(90deg,#d41f73,#ec2d83)]",
    pending: "border-[#ec2d83]/40 text-[#d41f73]",
    tick: "animate-[journey-tick-3_9s_ease-out_infinite]",
    pulse: "border-[#ec2d83] animate-[journey-pulse-3_9s_ease-out_infinite]",
    Preview: PreviewShip,
  },
  {
    Icon: MapPin,
    title: "Track",
    text: "Real-time updates at every step",
    node: "bg-[linear-gradient(135deg,#ff4e26,#ff8a3d)] shadow-[0_8px_18px_rgba(255,78,38,0.35)]",
    chip: "bg-[#ff4e26]/10 text-[#ff4e26]",
    bar: "bg-[linear-gradient(90deg,#ff4e26,#ff8a3d)]",
    pending: "border-[#ff4e26]/40 text-[#ff4e26]",
    tick: "animate-[journey-tick-4_9s_ease-out_infinite]",
    pulse: "border-[#ff4e26] animate-[journey-pulse-4_9s_ease-out_infinite]",
    Preview: PreviewTrack,
  },
];

/* Mini UI previews shown inside each journey card (sample data, illustrative) */
const previewBox =
  "rounded-xl bg-[#f7f5ff] p-3 text-left text-xs leading-snug text-[#5b6079] ring-1 ring-[#ebe7f8]";

const barcodeBars = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 1, 3, 2];

function PreviewConnect() {
  return (
    <div className={`${previewBox} space-y-2`}>
      {["Online store", "Marketplace", "Website"].map((name) => (
        <div
          key={name}
          className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-[#ebe7f8]"
        >
          <span className="font-semibold text-[#14123a]">{name}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#1f9d63]">
            <Check size={12} strokeWidth={3} /> Synced
          </span>
        </div>
      ))}
    </div>
  );
}

function PreviewPrepare() {
  return (
    <div className={previewBox}>
      <div className="rounded-lg bg-white p-3 ring-1 ring-[#ebe7f8]">
        <div className="flex items-center justify-between gap-2">
          <span>AWB</span>
          <b className="text-[#14123a]">8821 4400 12</b>
        </div>
        <div
          className="mt-2.5 flex h-8 items-stretch justify-between"
          aria-hidden
        >
          {barcodeBars.map((w, i) => (
            <span
              key={i}
              className="bg-[#14123a]"
              style={{ width: w * 1.5 }}
            />
          ))}
        </div>
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 font-semibold text-[#14123a]">
        <Clock size={13} className="text-[#14a4c4]" /> Pickup scheduled
      </div>
    </div>
  );
}

function PreviewShip() {
  return (
    <div className={previewBox}>
      <div className="flex items-center justify-between gap-2">
        <b className="text-[#14123a]">Out for delivery</b>
        <span className="rounded-full bg-[#ec2d83]/10 px-2 py-0.5 font-semibold text-[#d41f73]">
          On the way
        </span>
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-[#e6e1f6]">
        <div className="h-full w-[70%] rounded-full bg-[linear-gradient(90deg,#14a4c4,#ec2d83)]" />
      </div>
      <div className="mt-2 flex justify-between">
        <span>Picked up</span>
        <span>Delivered</span>
      </div>
    </div>
  );
}

function PreviewTrack() {
  const events = ["Order picked up", "Reached nearest hub", "Out for delivery"];
  return (
    <ul className={`${previewBox} m-0 list-none space-y-2.5`}>
      {events.map((event, i) => {
        const live = i === events.length - 1;
        return (
          <li key={event} className="flex items-center gap-2.5">
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                live
                  ? "bg-[#ff4e26] ring-4 ring-[#ff4e26]/20"
                  : "bg-[#1f9d63]"
              }`}
            />
            <span className={live ? "font-semibold text-[#14123a]" : ""}>
              {event}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

const footerColumns = [
  ["Solutions", "E-commerce Shipping", "D2C Brands", "SMB & Enterprise"],
  ["Products", "Order Tracking", "WhatsApp Alerts", "RTO Automation"],
  ["Resources", "Help Center", "Blog", "API Docs"],
  ["Company", "About Us", "Careers", "Contact Us"],
];

/* ---------- Shared class strings ----------
   Type scale (px):  kicker 12 · small 13–14 · body 15–16 · lead 17
                     h3 22 · section h2 28→40 · hero h1 40→64
   Colors:           ink #14123a · body #5b6079 · brand #6437e8 · accent #ff4e26 */

const container =
  "mx-auto w-[min(1160px,calc(100%_-_48px))] max-[800px]:w-[min(calc(100%_-_32px),640px)]";

const kicker = "text-xs font-bold uppercase tracking-[0.14em] text-[#6437e8]";

const sectionTitle =
  "text-[clamp(28px,4.2vw,40px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#14123a]";

const lead = "text-base leading-[1.7] text-[#5b6079] max-[600px]:text-[15px]";

const heroP =
  "max-w-[480px] text-[17px] leading-[1.7] text-[#5b6079] max-[900px]:max-w-none max-[600px]:text-base";

const fieldCls =
  "w-full h-12 rounded-lg border border-[#e4e1f0] bg-[#faf9fe] px-3.5 " +
  "text-base min-[601px]:text-[15px] text-[#14123a] placeholder:text-[#8b89a3] " +
  "outline-none transition focus:border-[#6437e8] focus:bg-white focus:ring-4 focus:ring-[#6437e8]/10";

const gradientBtn =
  "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 px-6 " +
  "text-[15px] font-semibold tracking-[-0.01em] text-white " +
  "bg-[linear-gradient(135deg,#3e15d9,#7132ef)] shadow-[0_10px_22px_rgba(77,24,235,0.27)] " +
  "outline-none transition hover:brightness-110 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-[#6437e8]/30";

const whiteBtn =
  "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 bg-white px-6 " +
  "text-[15px] font-semibold tracking-[-0.01em] text-[#2a1190] shadow-[0_10px_24px_rgba(0,0,0,0.22)] " +
  "outline-none transition hover:-translate-y-0.5 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-white/40";

/* ---------- Scroll reveal ---------- */

function Reveal({ children, className = "", instant = false, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(instant);

  useEffect(() => {
    if (instant) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [instant]);

  return (
    <div
      ref={ref}
      {...props}
      className={`transition-all duration-[800ms] ease-out will-change-[opacity,transform] motion-reduce:transition-none ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Page ---------- */

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#14123a] antialiased">
      {/* Font + keyframes (tip: move the font <link> to index.html for faster loads) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes partner-logo-loop{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        ${journeyCss}
      `}</style>

      {/* Offer Bar */}
      <div className="flex flex-col items-center justify-center gap-2 px-4 py-2.5 text-center text-[#140361] bg-[linear-gradient(135deg,#AB9FF7_0%,#E8CAEB_50%,#FCD29F_100%)] min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:gap-x-4 min-[480px]:gap-y-2 min-[800px]:min-h-[44px]">
        <p className="m-0 flex items-start justify-center gap-2 text-[13px] font-medium leading-[1.45] min-[600px]:items-center min-[600px]:text-sm">
          <Timer size={16} className="mt-[2px] shrink-0 min-[600px]:mt-0" />
          <span>
            <b className="font-bold">Limited Period Offer:</b> Sign up today
            & get <b className="font-bold">₹250 free credits</b>
            <span className="max-[479px]:hidden"> in your wallet</span>.
          </span>
        </p>
        <a
          href="#signup"
          className="shrink-0 whitespace-nowrap rounded-md bg-[#140361] px-4 py-1.5 text-[13px] font-semibold text-white transition hover:bg-[#2a1190] max-[479px]:w-full max-[479px]:max-w-[260px] max-[479px]:py-2"
        >
          Sign up & Claim
        </a>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#efedf6] bg-white/90 backdrop-blur">
        <nav
          className={`${container} flex min-h-[72px] items-center justify-between max-[800px]:min-h-[64px]`}
        >
          <a className="flex items-center" href="#top">
            <img
              className="w-[150px] max-[800px]:w-[120px]"
              src="https://zipit.co.in/__l5e/assets-v1/fcd52a27-9bc8-4c27-84b3-8484ebfce3f6/zipit-horizontal.png"
              alt="Zipit"
            />
          </a>

          <button
            className="hidden max-[800px]:block border-0 bg-transparent p-2 text-[#14123a]"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div
            className={`flex items-center gap-3 text-sm font-semibold text-[#1d2755] max-[800px]:absolute max-[800px]:top-full max-[800px]:left-0 max-[800px]:right-0 max-[800px]:flex-col max-[800px]:items-stretch max-[800px]:gap-3 max-[800px]:border-b max-[800px]:border-[#efedf6] max-[800px]:bg-white max-[800px]:p-5 max-[800px]:text-center max-[800px]:shadow-[0_16px_24px_rgba(20,18,58,0.08)] ${
              menuOpen ? "max-[800px]:flex" : "max-[800px]:hidden"
            }`}
          >
            <a
              className="rounded-lg border border-[#4e19ec]/40 px-5 py-2.5 text-[#4f19ec] transition hover:bg-[#4f19ec]/5"
              href="#track"
            >
              Track Order
            </a>
            <Link
              className="rounded-lg px-4 py-2.5 transition hover:text-[#6437e8]"
              to="/login"
            >
              Login
            </Link>
            <Link
              className="rounded-lg bg-[#ff4e26] px-5 py-2.5 text-white shadow-[0_8px_18px_rgba(255,78,38,0.3)] transition hover:brightness-105"
              to="/signup"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="bg-[radial-gradient(60%_55%_at_90%_0%,#efe9ff_0%,transparent_70%),radial-gradient(45%_45%_at_0%_100%,#fff1e6_0%,transparent_70%)]">
        <section
          className={`${container} flex items-center justify-between gap-12 min-h-[640px] py-16 max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:min-h-0 max-[900px]:gap-10 max-[900px]:py-12 max-[600px]:py-8`}
          id="top"
        >
          <Reveal instant className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0d6] px-3.5 py-1.5 text-[13px] font-semibold text-[#5a3d12]">
              <BadgeCheck size={16} className="text-[#1f9d63]" />
              India's Most Trusted Shipping Platform
            </div>

            <h1 className="mt-5 mb-5 text-[clamp(40px,6vw,64px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#14123a]">
              The smarter way
              <br />
              to ship across
              <br />
              <em className="bg-gradient-to-r from-[#ff4e26] to-[#ff8a3d] bg-clip-text not-italic text-transparent">
                India.
              </em>
            </h1>

            <p className={heroP}>
              From your first order to thousands of monthly parcels, Zipit
              brings booking, tracking, COD and delivery intelligence into one
              powerful platform.
            </p>

            <ul className="m-0 my-7 flex list-none flex-col gap-3.5 p-0 text-[15px] font-semibold text-[#14123a]">
              {heroPoints.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#6437e8]/10 text-[#6437e8]">
                    <Icon size={16} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <div className="group relative isolate overflow-hidden grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1.5 w-[320px] max-w-full max-[600px]:w-full px-5 py-4 rounded-2xl text-white bg-[linear-gradient(135deg,#2f0fb8_0%,#5a22e6_55%,#7a3bf5_100%)] ring-1 ring-white/15 shadow-[0_14px_30px_-8px_rgba(77,24,235,0.55)] transition-transform duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_18px_36px_-8px_rgba(77,24,235,0.65)]">
              {/* decorative glow + dot pattern */}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#ff7a45]/30 blur-3xl"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -left-12 -bottom-14 h-32 w-32 rounded-full bg-white/10 blur-2xl"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:14px_14px]"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />

              <strong className="row-span-2 flex items-start leading-none font-extrabold tracking-tight text-[48px] bg-gradient-to-b from-white to-[#d9ccff] bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]">
                ₹0
                <sup className="ml-0.5 mt-1 text-lg font-bold text-[#ffb199]">
                  *
                </sup>
              </strong>

              <b className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ff4e26] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_4px_10px_rgba(255,78,38,0.45)]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                RTO Charges*
              </b>

              <span className="text-xs leading-[1.5] text-white/85">
                Ship without the fear of returns.
                <br />
                <span className="font-semibold text-white">
                  Keep more of what you earn.
                </span>
              </span>
            </div>
          </Reveal>

          {/* Signup Form */}
          <Reveal
            instant
            id="signup"
            className="w-full max-w-[460px] max-[900px]:max-w-none bg-white rounded-2xl p-8 max-[600px]:p-5 ring-1 ring-[#6437e8]/5 shadow-[0_18px_48px_-12px_rgba(53,32,91,0.18)]"
          >
            <header className="mb-6">
              <span className="mb-2 inline-block rounded-full bg-[#6437e8]/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-[#6437e8]">
                Free signup
              </span>
              <h3 className="m-0 text-[22px] font-bold leading-tight tracking-[-0.03em] text-[#14123a] max-[600px]:text-xl">
                Start shipping with Zipit
              </h3>
              <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#5b6079]">
                Get started in 30 seconds. No hidden charges.
              </p>
            </header>

            {submitted ? (
              <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[#26a969]/10 text-[#26a969]">
                  <Check size={32} />
                </span>
                <b className="text-xl font-bold tracking-tight text-[#14123a]">
                  You're all set!
                </b>
                <span className="max-w-[260px] text-sm leading-relaxed text-[#5b6079]">
                  Our team will reach out shortly.
                </span>
              </div>
            ) : (
              <form
                className="grid gap-3.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="grid grid-cols-2 gap-3.5 max-[600px]:grid-cols-1">
                  <input
                    className={fieldCls}
                    placeholder="Full name"
                    aria-label="Full name"
                    autoComplete="name"
                    required
                  />
                  <input
                    className={fieldCls}
                    placeholder="Business name"
                    aria-label="Business name"
                    autoComplete="organization"
                    required
                  />
                </div>

                <input
                  className={fieldCls}
                  placeholder="Email address"
                  aria-label="Email address"
                  type="email"
                  autoComplete="email"
                  required
                />

                <div className="grid grid-cols-2 gap-3.5 max-[600px]:grid-cols-1">
                  <input
                    className={fieldCls}
                    placeholder="Mobile number"
                    aria-label="Mobile number"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                  />
                  <input
                    className={fieldCls}
                    placeholder="Pickup pincode"
                    aria-label="Pickup pincode"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    required
                  />
                </div>

                <select
                  className={fieldCls}
                  aria-label="Account type"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select account (optional)
                  </option>
                  <option>eCommerce</option>
                  <option>Enterprise</option>
                </select>

                <input
                  className={fieldCls}
                  placeholder="Password"
                  aria-label="Password"
                  type="password"
                  autoComplete="new-password"
                  required
                />

                <label className="mt-1 flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug text-[#5b6079]">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#6437e8]"
                    required
                  />
                  <span>
                    I agree to Zipit's{" "}
                    <b className="font-semibold text-[#ff4e26]">
                      Terms & Conditions
                    </b>
                  </span>
                </label>

                <button className={`${gradientBtn} mt-1`}>
                  Create account & get ₹250
                  <ArrowRight size={16} />
                </button>

                <div className="mt-2 border-t border-[#efedf6] pt-4 text-center">
                  <small className="text-[13px] text-[#5b6079] max-[600px]:text-sm">
                    Already have an account?{" "}
                    <b className="cursor-pointer font-semibold text-[#ff4e26] hover:underline">
                      Login
                    </b>
                  </small>
                </div>
              </form>
            )}
          </Reveal>
        </section>
      </div>

      {/* Partners */}
      <section className={`${container} pt-16 pb-6`} id="partners">
        <Reveal>
          <p className={`${kicker} text-center`}>
            Trusted by 25,000+ businesses
          </p>

          <h2 className={`${sectionTitle} mt-3 mb-10 text-center`}>
            Indian D2C brands love shipping with Zipit
          </h2>

          <div
            className="group overflow-hidden text-[22px] text-[#6b6f85] max-[460px]:text-lg [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
            aria-label="Partner brands"
          >
            <div className="flex w-max items-center gap-[clamp(42px,7vw,96px)] animate-[partner-logo-loop_22s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[...partners, ...partners].map((p, i) => (
                <strong
                  key={`${p}-${i}`}
                  aria-hidden={i >= partners.length}
                  className={`flex-none font-extrabold tracking-tight ${
                    i % 6 === 1
                      ? "text-[#14a4c4]"
                      : i % 6 === 3
                        ? "text-[#ec2d83]"
                        : ""
                  }`}
                >
                  {p}
                </strong>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* WhatsApp Section */}
      <Reveal
        className={`${container} mt-10 grid grid-cols-2 items-center gap-10 overflow-hidden rounded-3xl p-12 bg-[linear-gradient(110deg,#effcf2,#f8fffb)] ring-1 ring-[#d9efe2] max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[900px]:p-8 max-[600px]:mt-6 max-[600px]:p-5`}
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#daf7e4] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1c8a4e]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22a05a]" />
            Communicate smarter
          </span>

          <h2 className="mt-4 mb-4 text-[clamp(32px,5vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#14123a]">
            Free WhatsApp
            <br />
            <em className="text-[#ff4e26] not-italic">communication.</em>
          </h2>

          <p className={`${lead} mb-6 max-w-[400px] max-[900px]:max-w-none`}>
            Send order updates, notifications and promotions instantly via
            WhatsApp. Build trust & boost CX.
          </p>

          <div className="flex flex-wrap gap-2.5">
            {[
              [Bell, "Order Updates"],
              [Megaphone, "Promo Messages"],
              [Wallet, "COD Reminders"],
            ].map(([Icon, tag]) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2 rounded-xl border border-[#d0eadb] bg-white px-4 py-2.5 text-sm font-semibold text-[#275037]"
              >
                <Icon size={16} className="text-[#22a05a]" />
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-4 flex max-w-[380px] items-start gap-3 rounded-xl border border-[#c9ebd8] bg-[#d8f5e4] p-4 max-[600px]:max-w-full">
            <BadgeCheck size={20} className="mt-0.5 shrink-0 text-[#1c8a4e]" />
            <div>
              <b className="block text-sm font-bold text-[#1d4a31]">
                Free with Zipit
              </b>
              <small className="mt-0.5 block text-[13px] leading-snug text-[#2f6b4a]">
                No extra cost. Available to all our users.
              </small>
            </div>
          </div>
        </div>

        <div className="w-full max-[900px]:mx-auto max-[900px]:max-w-[380px] max-[600px]:max-w-[260px]">
          <img
            className="mx-auto block h-auto w-full max-w-full"
            src="https://zipit.co.in/assets/whatsapp-phone-visual-BGo7_BGL.png"
            alt=""
          />
        </div>
      </Reveal>

      {/* Statistics */}
      <Reveal
        className={`${container} mt-6 grid grid-cols-4 rounded-2xl p-9 text-white bg-[linear-gradient(100deg,#231075,#3515aa)] shadow-[0_14px_28px_rgba(58,23,166,0.22)] max-[800px]:grid-cols-2 max-[800px]:gap-8 max-[800px]:p-7`}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border-r border-white/20 px-2 text-center last:border-r-0 max-[800px]:[&:nth-child(2)]:border-r-0"
          >
            <strong className="block text-[clamp(28px,4vw,42px)] font-extrabold leading-none tracking-[-0.02em]">
              {stat.value}
            </strong>
            <span className="mt-2.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#ffc65a]">
              {stat.label}
            </span>
          </div>
        ))}
      </Reveal>

      {/* Scale Section */}
      <section
        className={`${container} grid grid-cols-[.8fr_1.2fr] items-center gap-14 py-20 max-[800px]:grid-cols-1 max-[800px]:gap-8 max-[800px]:py-14`}
      >
        <Reveal>
          <span className={kicker}>Built for scale</span>

          <h2 className={`${sectionTitle} mt-3 mb-4`}>
            Built for scale.
            <br />
            Designed for control.
          </h2>

          <p className={`${lead} max-w-[460px]`}>
            Zipit offers a powerful dashboard, delivery exception automation and
            actionable insights to run a data-driven operation.
          </p>

          <ul className="m-0 mt-7 flex list-none flex-col gap-5 p-0">
            {scalePoints.map(([title, description]) => (
              <li key={title} className="grid grid-cols-[28px_1fr] gap-x-3">
                <span className="mt-0.5 grid h-7 w-7 place-items-center rounded-full bg-[#ff4e26]/10 text-[#ff4e26]">
                  <Check size={15} strokeWidth={3} />
                </span>
                <b className="text-[15px] font-semibold leading-snug text-[#14123a]">
                  {title}
                </b>
                <small className="col-start-2 mt-1 text-sm leading-snug text-[#5b6079]">
                  {description}
                </small>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="min-h-[320px] rounded-2xl p-7 bg-[#1b285a] text-white shadow-[0_18px_36px_rgba(26,35,85,0.3)] max-[600px]:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#a9b3dc]">
                Overview
              </p>
              <p className="mt-1 mb-0 text-base font-semibold text-white">
                One dashboard. Complete control.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/10 px-2.5 py-1.5 text-xs font-medium text-[#d7ddf5]">
              This month <ChevronDown size={14} />
            </span>
          </div>

          <div className="my-6 grid grid-cols-4 gap-3 max-[700px]:grid-cols-2">
            {dashboardMetrics.map(([label, value, color]) => (
              <div key={label} className="rounded-lg bg-[#2b3970] p-3.5">
                <span className="block text-xs text-[#a9b3dc]">{label}</span>
                <strong
                  className={`mt-1.5 block text-lg font-bold leading-none ${color}`}
                >
                  {value}
                </strong>
              </div>
            ))}
          </div>

          <p className="m-0 mb-2 text-sm font-semibold text-[#d7ddf5]">
            Shipments Trend
          </p>

          <svg
            className="h-[140px] w-full"
            viewBox="0 0 500 150"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a46eff" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#a46eff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 120 C35 145 45 80 90 112 S150 120 180 78 S230 120 270 90 S330 115 360 65 S420 105 500 20 L500 150 L0 150 Z"
              fill="url(#trendFill)"
            />
            <path
              d="M0 120 C35 145 45 80 90 112 S150 120 180 78 S230 120 270 90 S330 115 360 65 S420 105 500 20"
              fill="none"
              stroke="#b58bff"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </Reveal>
      </section>

      {/* Ecosystem */}
      <section className={`${container} pt-4 pb-24 max-[800px]:pb-16`}>
        <Reveal>
          <p className={`${kicker} text-center`}>
            Complete shipping ecosystem
          </p>

          <h2 className={`${sectionTitle} mx-auto mt-3 max-w-[640px] text-center`}>
            Powerful where it matters. Simple where it should be.
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col items-center gap-7">
          {capabilities.map((capability, i) => (
            <Reveal
              key={capability.title}
              className={`sticky w-[min(820px,100%)] ${capabilityStyles[i].wrap}`}
            >
              <div
                className={`relative isolate min-h-[250px] overflow-hidden rounded-[24px] border border-white/65 px-10 py-9 shadow-[0_18px_42px_rgba(48,31,111,0.14)] transition-all duration-[350ms] ease-out hover:-translate-y-[7px] hover:rotate-0 hover:shadow-[0_26px_50px_rgba(48,31,111,0.2)] max-[600px]:min-h-[220px] max-[600px]:px-6 max-[600px]:py-7 after:content-[''] after:absolute after:-z-10 after:w-[220px] after:h-[220px] after:rounded-full after:-right-[60px] after:-bottom-[110px] after:bg-white/30 ${capabilityStyles[i].card}`}
              >
                <span
                  aria-hidden
                  className="absolute right-8 top-6 text-[64px] font-extrabold leading-none tracking-tight text-[#14123a]/[0.06] max-[600px]:text-5xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="mb-5 grid h-12 w-12 place-items-center rounded-[14px] bg-white/75 text-[#5e37e4] shadow-sm [&_svg]:w-6">
                  {capability.icon}
                </span>
                <b className="block text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#14123a] max-[600px]:text-xl">
                  {capability.title}
                </b>
                <p className="mt-2 mb-0 max-w-[420px] text-[15px] leading-[1.6] text-[#4b536d]">
                  {capability.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Shipping Journey */}
      <Reveal
        className={`${container} relative isolate overflow-hidden rounded-3xl border border-[#e9e4fb] bg-[linear-gradient(180deg,#f7f4ff_0%,#fff7f1_100%)] px-[clamp(16px,4vw,48px)] py-[clamp(40px,6vw,72px)]`}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 -z-10 h-64 w-64 rounded-full bg-[#6437e8]/10 blur-3xl"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-64 w-64 rounded-full bg-[#ff6b22]/10 blur-3xl"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#6437e8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,#000,transparent_70%)]"
        />

        <div className="mx-auto max-w-[560px] text-center">
          <span className={kicker}>Your shipping journey</span>
          <h2 className={`${sectionTitle} mt-3 mb-3`}>
            Shipping without the maze.
          </h2>
          <p className={`${lead} m-0`}>
            Four simple steps from click to doorstep.
          </p>
        </div>

        <div className="relative mt-14 max-[600px]:mt-10">
          {/* desktop route line + moving truck */}
          <span
            aria-hidden
            className="absolute left-[calc(12.5%-9px)] right-[calc(12.5%-9px)] top-[21px] h-[3px] rounded-full bg-[linear-gradient(90deg,#6437e8,#14a4c4,#ec2d83,#ff4e26)] opacity-30 max-[900px]:hidden"
          />
          <span
            aria-hidden
            className="absolute left-[calc(12.5%-9px)] right-[calc(12.5%-9px)] top-[21px] h-[3px] rounded-full bg-[linear-gradient(90deg,#6437e8,#14a4c4,#ec2d83,#ff4e26)] [clip-path:inset(0_100%_0_0)] animate-[journey-fill_9s_linear_infinite] motion-reduce:animate-none motion-reduce:[clip-path:none] max-[900px]:hidden"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute left-[calc(12.5%-9px)] top-[21px] z-[5] hidden -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white p-1.5 text-[#6437e8] shadow-[0_6px_14px_rgba(100,55,232,0.25)] ring-1 ring-[#ebe7f8] animate-[journey-truck_9s_linear_infinite] motion-reduce:animate-none min-[901px]:grid"
          >
            <Truck size={16} />
          </span>
          {/* mobile vertical line */}
          <span
            aria-hidden
            className="absolute bottom-6 left-[21px] top-6 hidden w-[3px] rounded-full bg-[linear-gradient(180deg,#6437e8,#ec2d83,#ff4e26)] opacity-30 max-[600px]:block"
          />

          <ol className="relative m-0 grid list-none grid-cols-4 gap-6 p-0 max-[900px]:grid-cols-2 max-[900px]:gap-y-10 max-[600px]:grid-cols-1 max-[600px]:gap-y-6">
            {journeySteps.map(
              ({ Icon, title, text, node, chip, bar, pending, tick, pulse, Preview }, i) => (
                <li
                  key={title}
                  className="relative flex flex-col items-center max-[600px]:grid max-[600px]:grid-cols-[44px_1fr] max-[600px]:items-start max-[600px]:gap-x-4"
                >
                  <span
                    className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 bg-white text-base font-bold shadow-sm ring-4 ring-[#f3efff] ${pending}`}
                  >
                    {i + 1}
                    {/* ripple when the truck arrives */}
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute inset-0 rounded-full border-2 opacity-0 motion-reduce:hidden ${pulse}`}
                    />
                    {/* completed state: filled circle + tick */}
                    <span
                      aria-hidden
                      className={`absolute -inset-0.5 grid place-items-center rounded-full text-white opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 ${node} ${tick}`}
                    >
                      <Check size={22} strokeWidth={3.2} />
                    </span>
                  </span>

                  <div className="relative mt-5 flex w-full flex-1 flex-col overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-[#ebe7f8] shadow-[0_12px_30px_-14px_rgba(53,32,91,0.2)] transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(53,32,91,0.28)] max-[600px]:mt-0 max-[600px]:p-5">
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 top-0 h-1 ${bar}`}
                    />
                    <div className="text-center max-[600px]:text-left">
                      <span
                        className={`mx-auto grid h-11 w-11 place-items-center rounded-xl max-[600px]:mx-0 ${chip}`}
                      >
                        <Icon size={22} />
                      </span>
                      <b className="mt-4 block text-lg font-bold tracking-[-0.02em] text-[#14123a]">
                        {title}
                      </b>
                      <p className="mt-1.5 mb-0 text-sm leading-[1.6] text-[#5b6079]">
                        {text}
                      </p>
                    </div>
                    <div className="mt-auto pt-5">
                      <Preview />
                    </div>
                  </div>
                </li>
              ),
            )}
          </ol>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center max-[600px]:mt-10">
          <a href="#signup" className={gradientBtn}>
            Create your free account <ArrowRight size={16} />
          </a>
          <span className="text-[13px] text-[#5b6079]">
            No hidden charges · ₹250 free credits on signup
          </span>
        </div>
      </Reveal>

      {/* CTA */}
      <Reveal
        className={`${container} relative isolate mt-6 flex min-h-[280px] items-center justify-between overflow-hidden rounded-3xl px-14 py-14 text-white bg-[linear-gradient(110deg,#5220e9,#26106d_60%,#ff6b22)] max-[800px]:px-6 max-[800px]:py-10 after:content-[''] after:absolute after:-z-10 after:h-[240px] after:left-[42%] after:-right-[8%] after:-bottom-[65%] after:rounded-full after:bg-[#ffb52e55] after:blur-[35px]`}
      >
        <div className="max-w-[560px]">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/80">
            Your partner in growth
          </span>

          <h2 className="mt-3 mb-3 text-[clamp(28px,4.2vw,40px)] font-bold leading-[1.12] tracking-[-0.03em]">
            Build a faster, clearer shipping operation.
          </h2>

          <p className="mb-7 mt-0 text-base leading-[1.65] text-white/85">
            Bring every delivery decision into one connected workspace.
          </p>

          <div className="flex">
            <a href="#signup" className={whiteBtn}>
              Start shipping now <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </Reveal>

      {/* Footer */}
      <footer className="mt-20 border-t border-[#efedf6] pt-14 pb-6 text-sm text-[#5b6079]">
        <div
          className={`${container} grid grid-cols-[1.6fr_repeat(4,1fr)_1.3fr] gap-8 max-[800px]:grid-cols-2 max-[800px]:gap-x-6 max-[800px]:gap-y-10`}
        >
          <div className="max-[800px]:col-span-2">
            <a href="#top" aria-label="Zipit home">
              <img
                width={130}
                height={130}
                src="https://zipit.co.in/__l5e/assets-v1/6d8e5991-08e6-475c-a3b1-eba3330e3e98/zipit-vertical-web.png"
                alt="Zipit"
              />
            </a>

            <p className="mt-4 mb-0 max-w-[260px] leading-[1.65]">
              A technology-powered shipping platform that makes shipping simple,
              reliable and delightful for businesses across India.
            </p>
          </div>

          {footerColumns.map(([title, ...links]) => (
            <div className="flex flex-col gap-3" key={title}>
              <b className="mb-1 text-sm font-bold text-[#14123a]">{title}</b>

              {links.map((link) => (
                <a
                  className="transition hover:text-[#6437e8]"
                  href="#top"
                  key={link}
                >
                  {link}
                </a>
              ))}
            </div>
          ))}

          <div className="flex flex-col gap-3 max-[800px]:col-span-2">
            <b className="mb-1 text-sm font-bold text-[#14123a]">
              Registered Office
            </b>
            <span className="leading-[1.6]">
              Plot No. 70, Sector 44,
              <br />
              Gurugram, Haryana – 122003
            </span>
            <span>+91 124 000 000</span>
            <span>support@zipit.com</span>
          </div>
        </div>

        <div
          className={`${container} mt-12 border-t border-[#efedf6] pt-5 text-[13px] text-[#7a7f95]`}
        >
          © {new Date().getFullYear()} Zipit Logistics Pvt. Ltd. All rights
          reserved.
        </div>
      </footer>
    </main>
  );
}