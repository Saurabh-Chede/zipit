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
//   Headphones,
//   Headset,
//   IndianRupee,
//   Link2,
//   Mail,
//   MapPin,
//   Megaphone,
//   Menu,
//   MessageCircle,
//   Package,
//   PackageCheck,
//   Radar,
//   ScanLine,
//   ShieldCheck,
//   Sparkles,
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
//   { value: "3 Lakh+", label: "Shipments" },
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

// const highlights = [
//   {
//     Icon: IndianRupee,
//     title: "Affordable Shipping Rates",
//     text: "Choose the right shipping service at the best price.",
//     tone: "text-[#a87303]",
//     ring: "border-[#a87303]",
//     fill: "bg-[#a87303]",
//   },
//   {
//     Icon: Radar,
//     title: "Real-time Tracking",
//     text: "Track every scan from pickup to delivery.",
//     tone: "text-[#2c63d6]",
//     ring: "border-[#2c63d6]",
//     fill: "bg-[#2c63d6]",
//   },
//   {
//     Icon: MessageCircle,
//     title: "Built-in WhatsApp CRM",
//     text: "Send order updates and promotions via WhatsApp.",
//     tone: "text-[#1a844a]",
//     ring: "border-[#1a844a]",
//     fill: "bg-[#1a844a]",
//   },
//   {
//     Icon: Truck,
//     title: "Pan-India Delivery",
//     text: "29,000+ pin codes covered across India.",
//     tone: "text-[#c26a10]",
//     ring: "border-[#c26a10]",
//     fill: "bg-[#c26a10]",
//   },
// ];

// const assurances = [
//   "Secure & transparent",
//   "Flexible shipping speeds",
//   "Dedicated support",
// ];

// /* DEMO DATA: not real reviews. Replace with approved merchant testimonials,
//    then remove the "Sample" badge from the testimonial card. */
// const testimonials = [
//   [
//     "Fashion",
//     "Sample text: all our orders are now managed from one dashboard.",
//   ],
//   ["Beauty", "Sample text: tracking updates help us answer buyers quickly."],
//   ["Electronics", "Sample text: scheduling pickups takes much less effort."],
//   ["Home Decor", "Sample text: COD reconciliation is easier to follow."],
//   ["Grocery", "Sample text: connecting our store was a simple process."],
// ].map(([category, quote], i) => ({
//   id: i + 1,
//   quote,
//   name: `Demo Merchant ${i + 1}`,
//   business: `Sample ${category} Store`,
// }));

// const scalePoints = [
//   ["Manage everything from a single dashboard", "One place for every shipment"],
//   ["Actionable Analytics", "Make smarter decisions with real-time reports"],
//   ["Automated Workflows", "Reduce manual work and exceptions"],
//   ["Commercial Clarity", "Clear visibility of costs, performance & payouts"],
// ];

// const dashboardMetrics = [
//   ["Total Shipments", "1,25,430", "text-white"],
//   ["Delivered", "1,15,132", "text-[#6ee7a8]"],
//   ["RTO", "10,298", "text-[#ffa58a]"],
//   ["COD Collected", "₹2,45,230", "text-white"],
// ];

// /* Shipping journey: one example order, start to finish (times are illustrative) */
// const journeySteps = [
//   {
//     Icon: Link2,
//     time: "9:00 AM",
//     title: "Connect",
//     text: "Sync your store and start orders",
//     tone: "text-[#6437e8]",
//     ring: "border-[#6437e8]",
//     fill: "bg-[#6437e8]",
//   },
//   {
//     Icon: PackageCheck,
//     time: "9:15 AM",
//     title: "Prepare",
//     text: "Generate labels & schedule pickups",
//     tone: "text-[#0e8aa8]",
//     ring: "border-[#0e8aa8]",
//     fill: "bg-[#0e8aa8]",
//   },
//   {
//     Icon: Truck,
//     time: "2:00 PM",
//     title: "Ship",
//     text: "We deliver to your customer",
//     tone: "text-[#d41f73]",
//     ring: "border-[#d41f73]",
//     fill: "bg-[#d41f73]",
//   },
//   {
//     Icon: MapPin,
//     time: "Next day",
//     title: "Track",
//     text: "Real-time updates at every step",
//     tone: "text-[#ff4e26]",
//     ring: "border-[#ff4e26]",
//     fill: "bg-[#ff4e26]",
//   },
// ];

// /* Winding route: 100 units tall per step, swinging between two x positions */
// const buildRoute = (count, [a, b], mid) => {
//   const x = (i) => (i % 2 === 0 ? a : b);
//   const end = count * 100;
//   const curves = Array.from(
//     { length: count - 1 },
//     (_, i) =>
//       `C${x(i)} ${i * 100 + 100} ${x(i + 1)} ${i * 100 + 100} ${x(i + 1)} ${i * 100 + 150}`,
//   );

//   return [
//     `M${mid} 0 C${mid} 20 ${x(0)} 20 ${x(0)} 50`,
//     ...curves,
//     `C${x(count - 1)} ${end - 20} ${mid} ${end - 20} ${mid} ${end}`,
//   ].join(" ");
// };

// const solutions = [
//   ["Order shipping", "#top"],
//   ["Operations platform", "#top"],
//   ["Shipment tracking", "#track"],
// ];

// const emails = ["info@zipit.co.in", "support@zipit.co.in"];

// const policies = [
//   ["Privacy Policy", "/privacy-policy"],
//   ["Terms & Conditions", "/terms-and-conditions"],
//   ["Refund & Cancellation", "/refund-and-cancellation"],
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
//   "m-0 max-w-[520px] text-[17px] leading-[1.7] text-[#5b6079] max-[900px]:max-w-none max-[600px]:text-base";

// const fieldCls =
//   "w-full h-12 rounded-lg border border-[#e4e1f0] bg-[#faf9fe] px-3.5 " +
//   "text-base min-[601px]:text-[15px] text-[#14123a] placeholder:text-[#8b89a3] " +
//   "outline-none transition focus:border-[#6437e8] focus:bg-white focus:ring-4 focus:ring-[#6437e8]/10";

// const gradientBtn =
//   "btn-shine inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 px-6 " +
//   "text-[15px] font-semibold tracking-[-0.01em] text-white " +
//   "bg-[linear-gradient(135deg,#3e15d9,#7132ef)] shadow-[0_10px_22px_rgba(77,24,235,0.27)] " +
//   "outline-none transition hover:brightness-110 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-[#6437e8]/30";

// const whiteBtn =
//   "btn-shine [--shine:rgba(100,55,232,0.18)] inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 bg-white px-6 " +
//   "text-[15px] font-semibold tracking-[-0.01em] text-[#2a1190] shadow-[0_10px_24px_rgba(0,0,0,0.22)] " +
//   "outline-none transition hover:-translate-y-0.5 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-white/40";

// const officeQuery = encodeURIComponent(
//   "176, NR City Post Office, Itwari, Nagpur, Maharashtra 440002",
// );

// const footerIcon =
//   "grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#6437e8]/10 text-[#6437e8]";

// const footerHeading = "m-0 mb-4 text-sm font-bold leading-6 text-[#14123a]";

// const footerLink = "w-fit transition hover:text-[#ff4e26]";

// /* ---------- Scroll reveal ---------- */

// function Reveal({ children, className = "", delay = 0, ...props }) {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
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
//   }, []);

//   return (
//     <div
//       ref={ref}
//       {...props}
//       style={{ transitionDelay: `${delay}ms` }}
//       className={`transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
//         visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
//       } ${className}`}
//     >
//       {children}
//     </div>
//   );
// }

// /* ---------- Winding timeline ---------- */

// function Timeline({ steps }) {
//   const ref = useRef(null);
//   const [progress, setProgress] = useState(0);

//   // The route fills in as the user scrolls through the timeline
//   useEffect(() => {
//     const update = () => {
//       const el = ref.current;
//       if (!el) return;
//       const { top, height } = el.getBoundingClientRect();
//       const value = (window.innerHeight * 0.7 - top) / height;
//       setProgress(Math.min(1, Math.max(0, value)));
//     };

//     update();
//     window.addEventListener("scroll", update, { passive: true });
//     window.addEventListener("resize", update);
//     return () => {
//       window.removeEventListener("scroll", update);
//       window.removeEventListener("resize", update);
//     };
//   }, []);

//   const layouts = [
//     // desktop: wide swing in the centre
//     { cls: "inset-0 w-full max-[700px]:hidden", width: 100, xs: [44, 56] },
//     // mobile: narrow swing along the left edge
//     { cls: "left-0 top-0 w-16 min-[701px]:hidden", width: 64, xs: [24, 40] },
//   ];

//   const filled = { clipPath: `inset(0 0 ${100 - progress * 100}% 0)` };

//   return (
//     <div ref={ref} className="relative mx-auto mt-10 max-w-[920px]">
//       {layouts.map(({ cls, width, xs }) => {
//         const d = buildRoute(steps.length, xs, width / 2);

//         return [false, true].map((solid) => (
//           <svg
//             key={`${width}-${solid}`}
//             aria-hidden
//             className={`absolute h-full ${cls}`}
//             viewBox={`0 0 ${width} ${steps.length * 100}`}
//             preserveAspectRatio="none"
//             style={solid ? filled : undefined}
//           >
//             <path
//               d={d}
//               fill="none"
//               stroke={solid ? "#6437e8" : "#c9c2e8"}
//               strokeWidth={solid ? 2.5 : 2}
//               strokeDasharray={solid ? undefined : "2 7"}
//               strokeLinecap="round"
//               vectorEffect="non-scaling-stroke"
//             />
//           </svg>
//         ));
//       })}

//       <ol className="relative m-0 list-none p-0">
//         {steps.map(({ Icon, time, title, text, tone, ring, fill }, i) => {
//           const left = i % 2 === 0;
//           const reached = progress >= (i + 0.5) / steps.length;
//           const shown = progress >= (i + 0.15) / steps.length;
//           return (
//             <li
//               key={title}
//               className="relative h-[230px] max-[700px]:h-[170px]"
//             >
//               <span
//                 aria-hidden
//                 className={`absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 ring-8 ring-[#faf8ff] transition-colors duration-300 ${ring} ${
//                   left
//                     ? "left-[44%] max-[700px]:left-[24px]"
//                     : "left-[56%] max-[700px]:left-[40px]"
//                 } ${reached ? `${fill} text-white` : `bg-white ${tone}`}`}
//               >
//                 <Icon size={19} />
//               </span>

//               <div
//                 className={`absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
//                   shown
//                     ? "translate-x-0 opacity-100"
//                     : `opacity-0 ${left ? "-translate-x-6" : "translate-x-6"}`
//                 } max-[700px]:left-[76px] max-[700px]:right-0 max-[700px]:text-left ${
//                   left
//                     ? "left-0 right-[calc(56%+44px)] text-right"
//                     : "left-[calc(56%+44px)] right-0"
//                 }`}
//               >
//                 {time && (
//                   <span
//                     className={`text-xs font-bold uppercase tracking-[0.08em] ${tone}`}
//                   >
//                     {time}
//                   </span>
//                 )}
//                 <h3 className="my-1 text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#14123a] max-[700px]:text-lg">
//                   {title}
//                 </h3>
//                 <p className="m-0 text-[15px] leading-[1.6] text-[#5b6079] max-[700px]:text-sm">
//                   {text}
//                 </p>
//               </div>
//             </li>
//           );
//         })}
//       </ol>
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
//         .btn-shine{position:relative;overflow:hidden;isolation:isolate}
//         .btn-shine::before{content:"";position:absolute;inset:0 0 50% 0;background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.06));pointer-events:none}
//         .btn-shine::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(90deg,transparent,var(--shine,rgba(255,255,255,.55)),transparent);transform:skewX(-20deg);pointer-events:none}
//         .btn-shine:hover::after,.btn-shine:focus-visible::after{animation:btn-shimmer .9s ease-in-out}
//         @keyframes btn-shimmer{from{left:-60%}to{left:130%}}
//         @media (prefers-reduced-motion:reduce){.btn-shine::after{display:none}}
//         @media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
//         [id]{scroll-margin-top:80px}
//         @keyframes partner-logo-loop{from{transform:translateX(0)}to{transform:translateX(-50%)}}
//       `}</style>

//       {/* Offer Bar */}
//       <div className="flex items-center justify-center gap-3 bg-[#14123a] px-4 py-1.5 text-center text-xs leading-5 text-white/85">
//         <p className="m-0">
//           Sign up today & get{" "}
//           <b className="font-semibold text-white">₹250 free credits</b>
//         </p>
//         <a
//           href="#signup"
//           className="shrink-0 font-semibold text-[#ffb199] underline-offset-4 hover:underline"
//         >
//           Claim now →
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
//               className="btn-shine [--shine:rgba(100,55,232,0.18)] rounded-lg border border-[#4e19ec]/40 px-5 py-2.5 text-[#4f19ec] transition hover:bg-[#4f19ec]/5"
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
//               className="btn-shine rounded-lg bg-[#ff4e26] px-5 py-2.5 text-white shadow-[0_8px_18px_rgba(255,78,38,0.3)] transition hover:brightness-105"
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
//           className={`${container} grid grid-cols-[minmax(0,1fr)_460px] items-center gap-16 py-14 max-[1000px]:grid-cols-[minmax(0,1fr)_400px] max-[1000px]:gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[900px]:py-10 max-[600px]:py-8`}
//           id="top"
//         >
//           <Reveal className="min-w-0">
//             <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0d6] px-3.5 py-1.5 text-[13px] font-semibold text-[#5a3d12]">
//               <BadgeCheck size={16} className="text-[#1f9d63]" />
//               India's Most Trusted Shipping Platform
//             </div>

//             <h1 className="mt-5 mb-5 text-[clamp(40px,5.2vw,60px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#14123a]">
//               <span className="bg-[linear-gradient(100deg,#14123a_0%,#3e15d9_55%,#7a3bf5_100%)] bg-clip-text text-transparent">
//                 The smarter way
//                 <br />
//                 to ship across
//               </span>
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

//             <ul className="m-0 my-7 flex list-none flex-wrap gap-x-6 gap-y-3 p-0 max-[600px]:flex-col text-[15px] font-semibold text-[#14123a]">
//               {heroPoints.map(({ Icon, label }) => (
//                 <li key={label} className="flex items-center gap-3">
//                   <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#6437e8]/10 text-[#6437e8]">
//                     <Icon size={16} />
//                   </span>
//                   {label}
//                 </li>
//               ))}
//             </ul>
//           </Reveal>

//           {/* Signup Form */}
//           <Reveal
//             delay={150}
//             id="signup"
//             className="w-full bg-white rounded-2xl p-8 max-[600px]:p-5 ring-1 ring-[#6437e8]/5 shadow-[0_18px_48px_-12px_rgba(53,32,91,0.18)]"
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
//       <section className={`${container} pt-20 max-[800px]:pt-14`} id="partners">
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

//       {/* Highlights */}
//       <Reveal className={`${container} pt-20 max-[800px]:pt-14`}>
//         <div className="mx-auto max-w-[560px] text-center">
//           <span className={kicker}>Why Zipit</span>
//           <h2 className={`${sectionTitle} mt-3 mb-0`}>
//             Everything you need to ship with confidence.
//           </h2>
//         </div>

//         <Timeline steps={highlights} />

//         <ul className="mx-auto mt-6 mb-0 flex w-fit max-w-full list-none flex-wrap justify-center gap-x-8 gap-y-3 rounded-xl bg-[#f7f5ff] px-6 py-3.5 text-sm font-semibold text-[#14123a] ring-1 ring-[#ebe7f8]">
//           {assurances.map((item) => (
//             <li key={item} className="flex items-center gap-2">
//               <span className="grid h-5 w-5 place-items-center rounded-full bg-[#ff4e26]/10 text-[#ff4e26]">
//                 <Check size={12} strokeWidth={3} aria-hidden />
//               </span>
//               {item}
//             </li>
//           ))}
//         </ul>
//       </Reveal>

//       {/* WhatsApp Section */}
//       <Reveal
//         className={`${container} mt-20 max-[800px]:mt-14 grid grid-cols-2 items-center gap-10 overflow-hidden rounded-3xl p-12 bg-[linear-gradient(110deg,#effcf2,#f8fffb)] ring-1 ring-[#d9efe2] max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[900px]:p-8 max-[600px]:p-5`}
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
//         className={`${container} mt-20 max-[800px]:mt-14 grid grid-cols-4 rounded-2xl p-9 text-white bg-[linear-gradient(100deg,#231075,#3515aa)] shadow-[0_14px_28px_rgba(58,23,166,0.22)] max-[800px]:grid-cols-2 max-[800px]:gap-8 max-[800px]:p-7`}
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
//         className={`${container} grid grid-cols-[.8fr_1.2fr] items-center gap-14 pt-20 max-[800px]:grid-cols-1 max-[800px]:gap-8 max-[800px]:pt-14`}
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
//       <section className={`${container} pt-20 max-[800px]:pt-14`}>
//         <Reveal>
//           <p className={`${kicker} text-center`}>Complete shipping ecosystem</p>

//           <h2
//             className={`${sectionTitle} mx-auto mt-3 max-w-[640px] text-center`}
//           >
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
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </section>

//       {/* Shipping Journey */}
//       <Reveal
//         className={`${container} relative isolate mt-20 max-[800px]:mt-14 overflow-hidden rounded-3xl border border-[#e9e4fb] bg-[linear-gradient(180deg,#f7f4ff_0%,#fff7f1_100%)] px-[clamp(16px,4vw,48px)] py-[clamp(56px,8vw,104px)]`}
//       >
//         <span
//           aria-hidden
//           className="pointer-events-none absolute -left-24 -top-24 -z-10 h-64 w-64 rounded-full bg-[#6437e8]/10 blur-3xl"
//         />
//         <span
//           aria-hidden
//           className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-64 w-64 rounded-full bg-[#ff6b22]/10 blur-3xl"
//         />
//         <span
//           aria-hidden
//           className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#6437e8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,#000,transparent_70%)]"
//         />

//         <div className="mx-auto max-w-[560px] text-center">
//           <span className={kicker}>Your shipping journey</span>
//           <h2 className={`${sectionTitle} mt-3 mb-3`}>
//             Shipping without the maze.
//           </h2>
//           <p className={`${lead} m-0`}>
//             Four simple steps from click to doorstep.
//           </p>
//           <p className="mt-2 mb-0 text-[13px] italic text-[#8b89a3]">
//             Example: one order from your online store
//           </p>
//         </div>

//         <Timeline steps={journeySteps} />

//         <div className="mt-12 flex flex-col items-center gap-3 text-center max-[600px]:mt-10">
//           <a href="#signup" className={gradientBtn}>
//             Create your free account <ArrowRight size={16} />
//           </a>
//           <span className="text-[13px] text-[#5b6079]">
//             No hidden charges · ₹250 free credits on signup
//           </span>
//         </div>
//       </Reveal>

//       {/* Testimonials */}
//       <Reveal className="mt-20 max-[800px]:mt-14">
//         <div className={`${container} mb-10 text-center`}>
//           <span className={kicker}>Testimonials</span>
//           <h2 className={`${sectionTitle} mt-3 mb-0`}>
//             What our merchants say.
//           </h2>
//         </div>

//         <div className="group overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
//           <div className="flex w-max animate-[partner-logo-loop_35s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
//             {[...testimonials, ...testimonials].map((item, i) => (
//               <figure
//                 key={`${item.id}-${i}`}
//                 aria-hidden={i >= testimonials.length}
//                 className="m-0 mr-5 flex w-[340px] flex-none flex-col justify-between gap-6 rounded-2xl bg-white p-6 ring-1 ring-[#ebe7f8] max-[480px]:w-[270px]"
//               >
//                 <span className="w-fit rounded-full bg-[#fff0d6] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5a3d12]">
//                   Sample
//                 </span>
//                 <blockquote className="m-0 text-[15px] leading-[1.7] text-[#5b6079]">
//                   “{item.quote}”
//                 </blockquote>
//                 <figcaption className="flex items-center gap-3">
//                   <span className="grid h-10 w-10 place-items-center rounded-full bg-[#6437e8]/10 text-[#6437e8]">
//                     <Users size={18} aria-hidden />
//                   </span>
//                   <span>
//                     <b className="block text-sm font-bold text-[#14123a]">
//                       {item.name}
//                     </b>
//                     <small className="block text-[13px] text-[#8b89a3]">
//                       {item.business}
//                     </small>
//                   </span>
//                 </figcaption>
//               </figure>
//             ))}
//           </div>
//         </div>
//       </Reveal>

//       {/* CTA */}
//       <Reveal
//         className={`${container} relative isolate mt-20 max-[800px]:mt-14 flex min-h-[280px] items-center justify-between overflow-hidden rounded-3xl px-14 py-14 text-white bg-[linear-gradient(110deg,#5220e9,#26106d_60%,#ff6b22)] max-[800px]:px-6 max-[800px]:py-10 after:content-[''] after:absolute after:-z-10 after:h-[240px] after:left-[42%] after:-right-[8%] after:-bottom-[65%] after:rounded-full after:bg-[#ffb52e55] after:blur-[35px]`}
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
//       <footer className="relative mt-20 border-t border-[#ebe7f8] bg-[linear-gradient(180deg,#faf9ff_0%,#f4f1ff_100%)] text-sm leading-6 text-[#5b6079] max-[800px]:mt-14">
//         {/* brand accent line */}
//         <span
//           aria-hidden
//           className="absolute inset-x-0 -top-px h-[3px] bg-[linear-gradient(90deg,#6437e8,#ec2d83,#ff4e26)]"
//         />

//         <Reveal
//           className={`${container} grid grid-cols-[1.3fr_.8fr_1.1fr_1.4fr] items-start gap-10 py-14 max-[1000px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-9 max-[600px]:py-11`}
//         >
//           {/* Brand */}
//           <div>
//             <a href="#top" aria-label="Zipit home" className="block w-fit">
//               <img
//                 className="block h-auto w-[120px]"
//                 width={120}
//                 height={120}
//                 src="https://zipit.co.in/__l5e/assets-v1/6d8e5991-08e6-475c-a3b1-eba3330e3e98/zipit-vertical-web.png"
//                 alt="Zipit"
//               />
//             </a>
//             <p className="mt-4 mb-0 max-w-[280px]">
//               A connected shipping workspace for Indian merchants—from order
//               intake to delivery intelligence.
//             </p>
//             <a
//               href="#signup"
//               className="btn-shine mt-5 inline-flex items-center gap-2 rounded-lg bg-[#ff4e26] px-4 py-2.5 font-semibold text-white shadow-[0_8px_18px_rgba(255,78,38,0.28)] transition hover:brightness-105"
//             >
//               Start shipping <ArrowRight size={15} />
//             </a>
//           </div>

//           {/* Solutions */}
//           <div>
//             <h3 className={footerHeading}>Solutions</h3>
//             <div className="flex flex-col gap-3">
//               {solutions.map(([label, href]) => (
//                 <a key={label} href={href} className={footerLink}>
//                   {label}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Reach us */}
//           <div>
//             <h3 className={footerHeading}>Reach us</h3>
//             <div className="flex flex-col gap-3">
//               {emails.map((email) => (
//                 <a
//                   key={email}
//                   href={`mailto:${email}`}
//                   className="group flex w-fit items-center gap-3 transition hover:text-[#6437e8]"
//                 >
//                   <span className={footerIcon}>
//                     <Mail size={15} aria-hidden />
//                   </span>
//                   {email}
//                 </a>
//               ))}
//               <span className="flex items-center gap-3">
//                 <span className={footerIcon}>
//                   <Headphones size={15} aria-hidden />
//                 </span>
//                 Dedicated merchant support
//               </span>
//             </div>
//           </div>

//           {/* Registered office + map */}
//           <div>
//             <h3 className={footerHeading}>Registered office</h3>
//             <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-[#e4e0f5] shadow-[0_14px_30px_-16px_rgba(53,32,91,0.3)]">
//               <iframe
//                 title="Zipit registered office on Google Maps"
//                 src={`https://www.google.com/maps?q=${officeQuery}&z=15&output=embed`}
//                 className="block h-[170px] w-full border-0"
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 allowFullScreen
//               />
//               <div className="flex items-start gap-3 p-4">
//                 <span className={footerIcon}>
//                   <MapPin size={15} aria-hidden />
//                 </span>
//                 <div>
//                   <address className="not-italic">
//                     176, NR City Post Office, Itwari,
//                     <br />
//                     Nagpur, Maharashtra 440002
//                   </address>
//                   <a
//                     href={`https://www.google.com/maps/search/?api=1&query=${officeQuery}`}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-[#6437e8] hover:underline"
//                   >
//                     Get directions <ArrowRight size={14} />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </Reveal>

//         {/* Bottom bar */}
//         <div className="border-t border-[#e4e0f5]">
//           <div
//             className={`${container} flex flex-wrap items-center justify-between gap-3 py-6 text-[13px] max-[700px]:flex-col max-[700px]:text-center`}
//           >
//             <span>
//               © {new Date().getFullYear()} Zipit Logistics. All rights reserved.
//             </span>
//             <nav
//               aria-label="Legal"
//               className="flex flex-wrap justify-center gap-x-5 gap-y-2"
//             >
//               {policies.map(([label, to]) => (
//                 <Link
//                   key={label}
//                   to={to}
//                   className="transition hover:text-[#ff4e26]"
//                 >
//                   {label}
//                 </Link>
//               ))}
//             </nav>
//           </div>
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
//   Headphones,
//   Headset,
//   IndianRupee,
//   Link2,
//   Mail,
//   MapPin,
//   Megaphone,
//   Menu,
//   MessageCircle,
//   Package,
//   PackageCheck,
//   Radar,
//   ScanLine,
//   ShieldCheck,
//   Sparkles,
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

// /* Integrations.
//    `logo` is optional: when it is missing (or fails to load) a letter badge is
//    shown instead. Logos here come from the Simple Icons CDN; for the rest
//    (India Post, Delhivery, Shree Maruti, Bluedart) add your own official logo
//    file, e.g. logo: "/logos/delhivery.svg". Follow each brand's guidelines. */
// const integrations = [
//   {
//     name: "Shopify",
//     type: "Store sync",
//     initial: "S",
//     color: "#5a8f1f",
//     logo: "https://cdn.simpleicons.org/shopify/5a8f1f",
//   },
//   {
//     name: "WooCommerce",
//     type: "Store sync",
//     initial: "W",
//     color: "#7f54b3",
//     logo: "https://cdn.simpleicons.org/woocommerce/7f54b3",
//   },
//   {
//     name: "Amazon",
//     type: "Marketplace",
//     initial: "A",
//     color: "#f08a00",
//     logo: "https://logotyp.us/file/amazon.svg",
//   },
//   {
//     name: "India Post",
//     type: "Courier partner",
//     initial: "IP",
//     color: "#d8232a",
//     logo: "https://whatthelogo.com/storage/logos/india-post-137043.png",
//   },
//   {
//     name: "Delhivery",
//     type: "Courier partner",
//     initial: "D",
//     color: "#e03a3e",
//     logo: "https://companieslogo.com/img/orig/DELHIVERY.NS-4b1de3c4.svg?t=1720244491",
//   },
//   {
//     name: "Shree Maruti",
//     type: "Courier partner",
//     initial: "SM",
//     color: "#1d4fa8",
//     logo: "https://shreemaruti.com/wp-content/uploads/2024/11/SMILe_Logo_Options-13.png",
//   },
//   {
//     name: "Flipkart",
//     type: "Marketplace",
//     initial: "F",
//     color: "#2874f0",
//     logo: "https://logotyp.us/file/flipkart.svg",
//   },
//   {
//     name: "Bluedart",
//     type: "Courier partner",
//     initial: "B",
//     color: "#0b4ea2",
//     logo: "https://logotyp.us/file/blue-dart.svg",
//   },
//   {
//     name: "Wix",
//     type: "Store sync",
//     initial: "Wx",
//     color: "#14123a",
//     logo: "https://cdn.simpleicons.org/wix/14123a",
//   },
// ];

// const stats = [
//   { value: "3 Lakh+", label: "Shipments" },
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

// const highlights = [
//   {
//     Icon: IndianRupee,
//     title: "Affordable Shipping Rates",
//     text: "Choose the right shipping service at the best price.",
//     tone: "text-[#a87303]",
//     ring: "border-[#a87303]",
//     fill: "bg-[#a87303]",
//   },
//   {
//     Icon: Radar,
//     title: "Real-time Tracking",
//     text: "Track every scan from pickup to delivery.",
//     tone: "text-[#2c63d6]",
//     ring: "border-[#2c63d6]",
//     fill: "bg-[#2c63d6]",
//   },
//   {
//     Icon: MessageCircle,
//     title: "Built-in WhatsApp CRM",
//     text: "Send order updates and promotions via WhatsApp.",
//     tone: "text-[#1a844a]",
//     ring: "border-[#1a844a]",
//     fill: "bg-[#1a844a]",
//   },
//   {
//     Icon: Truck,
//     title: "Pan-India Delivery",
//     text: "29,000+ pin codes covered across India.",
//     tone: "text-[#c26a10]",
//     ring: "border-[#c26a10]",
//     fill: "bg-[#c26a10]",
//   },
// ];

// const assurances = [
//   "Secure & transparent",
//   "Flexible shipping speeds",
//   "Dedicated support",
// ];

// /* DEMO DATA: not real reviews. Replace with approved merchant testimonials,
//    then remove the "Sample" badge from the testimonial card. */
// const testimonials = [
//   [
//     "Fashion",
//     "Sample text: all our orders are now managed from one dashboard.",
//   ],
//   ["Beauty", "Sample text: tracking updates help us answer buyers quickly."],
//   ["Electronics", "Sample text: scheduling pickups takes much less effort."],
//   ["Home Decor", "Sample text: COD reconciliation is easier to follow."],
//   ["Grocery", "Sample text: connecting our store was a simple process."],
// ].map(([category, quote], i) => ({
//   id: i + 1,
//   quote,
//   name: `Demo Merchant ${i + 1}`,
//   business: `Sample ${category} Store`,
// }));

// const scalePoints = [
//   ["Manage everything from a single dashboard", "One place for every shipment"],
//   ["Actionable Analytics", "Make smarter decisions with real-time reports"],
//   ["Automated Workflows", "Reduce manual work and exceptions"],
//   ["Commercial Clarity", "Clear visibility of costs, performance & payouts"],
// ];

// const dashboardMetrics = [
//   ["Total Shipments", "1,25,430", "text-white"],
//   ["Delivered", "1,15,132", "text-[#6ee7a8]"],
//   ["RTO", "10,298", "text-[#ffa58a]"],
//   ["COD Collected", "₹2,45,230", "text-white"],
// ];

// /* Shipping journey: one example order, start to finish (times are illustrative) */
// const journeySteps = [
//   {
//     Icon: Link2,
//     time: "9:00 AM",
//     title: "Connect",
//     text: "Sync your store and start orders",
//     tone: "text-[#6437e8]",
//     ring: "border-[#6437e8]",
//     fill: "bg-[#6437e8]",
//   },
//   {
//     Icon: PackageCheck,
//     time: "9:15 AM",
//     title: "Prepare",
//     text: "Generate labels & schedule pickups",
//     tone: "text-[#0e8aa8]",
//     ring: "border-[#0e8aa8]",
//     fill: "bg-[#0e8aa8]",
//   },
//   {
//     Icon: Truck,
//     time: "2:00 PM",
//     title: "Ship",
//     text: "We deliver to your customer",
//     tone: "text-[#d41f73]",
//     ring: "border-[#d41f73]",
//     fill: "bg-[#d41f73]",
//   },
//   {
//     Icon: MapPin,
//     time: "Next day",
//     title: "Track",
//     text: "Real-time updates at every step",
//     tone: "text-[#ff4e26]",
//     ring: "border-[#ff4e26]",
//     fill: "bg-[#ff4e26]",
//   },
// ];

// /* Winding route: 100 units tall per step, swinging between two x positions */
// const buildRoute = (count, [a, b], mid) => {
//   const x = (i) => (i % 2 === 0 ? a : b);
//   const end = count * 100;
//   const curves = Array.from(
//     { length: count - 1 },
//     (_, i) =>
//       `C${x(i)} ${i * 100 + 100} ${x(i + 1)} ${i * 100 + 100} ${x(i + 1)} ${i * 100 + 150}`,
//   );

//   return [
//     `M${mid} 0 C${mid} 20 ${x(0)} 20 ${x(0)} 50`,
//     ...curves,
//     `C${x(count - 1)} ${end - 20} ${mid} ${end - 20} ${mid} ${end}`,
//   ].join(" ");
// };

// const solutions = [
//   ["Order shipping", "#top"],
//   ["Operations platform", "#top"],
//   ["Shipment tracking", "#track"],
// ];

// const emails = ["info@zipit.co.in", "support@zipit.co.in"];

// const policies = [
//   ["Privacy Policy", "/privacy-policy"],
//   ["Terms & Conditions", "/terms-and-conditions"],
//   ["Refund & Cancellation", "/refund-and-cancellation"],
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
//   "m-0 max-w-[520px] text-[17px] leading-[1.7] text-[#5b6079] max-[900px]:max-w-none max-[600px]:text-base";

// const fieldCls =
//   "w-full h-12 rounded-lg border border-[#e4e1f0] bg-[#faf9fe] px-3.5 " +
//   "text-base min-[601px]:text-[15px] text-[#14123a] placeholder:text-[#8b89a3] " +
//   "outline-none transition focus:border-[#6437e8] focus:bg-white focus:ring-4 focus:ring-[#6437e8]/10";

// const gradientBtn =
//   "btn-shine inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 px-6 " +
//   "text-[15px] font-semibold tracking-[-0.01em] text-white " +
//   "bg-[linear-gradient(135deg,#3e15d9,#7132ef)] shadow-[0_10px_22px_rgba(77,24,235,0.27)] " +
//   "outline-none transition hover:brightness-110 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-[#6437e8]/30";

// const whiteBtn =
//   "btn-shine [--shine:rgba(100,55,232,0.18)] inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 bg-white px-6 " +
//   "text-[15px] font-semibold tracking-[-0.01em] text-[#2a1190] shadow-[0_10px_24px_rgba(0,0,0,0.22)] " +
//   "outline-none transition hover:-translate-y-0.5 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-white/40";

// const officeQuery = encodeURIComponent(
//   "176, NR City Post Office, Itwari, Nagpur, Maharashtra 440002",
// );

// const footerIcon =
//   "grid h-8 w-8 shrink-0 place-items-center rounded-lg  text-[#6437e8]";

// const footerHeading = "m-0 mb-4 text-sm font-bold leading-6 text-[#14123a]";

// const footerLink = "w-fit transition hover:text-[#ff4e26]";

// /* ---------- Scroll reveal ---------- */

// function Reveal({ children, className = "", delay = 0, ...props }) {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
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
//   }, []);

//   return (
//     <div
//       ref={ref}
//       {...props}
//       style={{ transitionDelay: `${delay}ms` }}
//       className={`transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
//         visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
//       } ${className}`}
//     >
//       {children}
//     </div>
//   );
// }

// /* ---------- Integration logo (grayscale, colour on hover) ---------- */

// function IntegrationLogo({ initial, color, logo }) {
//   const [failed, setFailed] = useState(false);
//   const box =
//     "grid h-12 w-12 place-items-center rounded-xl transition duration-300 group-hover:-translate-y-1 max-[600px]:h-10 max-[600px]:w-10";

//   if (logo && !failed) {
//     // wordmark logos are wide, so the box grows with the image (min 48px)
//     return (
//       <span
//         aria-hidden
//         className={`${box} min-w-12 !w-auto bg-[#f4f2fb] px-2 max-[600px]:min-w-10`}
//       >
//         <img
//           src={logo}
//           alt=""
//           loading="lazy"
//           onError={() => setFailed(true)}
//           className="h-6 w-auto max-w-[64px] object-contain opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 max-[600px]:h-5 max-[600px]:max-w-[48px]"
//         />
//       </span>
//     );
//   }

//   return (
//     <span
//       aria-hidden
//       className={`${box} text-base font-extrabold tracking-tight max-[600px]:text-sm`}
//       style={{ color, backgroundColor: `${color}1a` }}
//     >
//       {initial}
//     </span>
//   );
// }

// /* ---------- Winding timeline ---------- */

// function Timeline({ steps }) {
//   const ref = useRef(null);
//   const [progress, setProgress] = useState(0);

//   // The route fills in as the user scrolls through the timeline
//   useEffect(() => {
//     const update = () => {
//       const el = ref.current;
//       if (!el) return;
//       const { top, height } = el.getBoundingClientRect();
//       const value = (window.innerHeight * 0.7 - top) / height;
//       setProgress(Math.min(1, Math.max(0, value)));
//     };

//     update();
//     window.addEventListener("scroll", update, { passive: true });
//     window.addEventListener("resize", update);
//     return () => {
//       window.removeEventListener("scroll", update);
//       window.removeEventListener("resize", update);
//     };
//   }, []);

//   const layouts = [
//     // desktop: wide swing in the centre
//     { cls: "inset-0 w-full max-[700px]:hidden", width: 100, xs: [44, 56] },
//     // mobile: narrow swing along the left edge
//     { cls: "left-0 top-0 w-16 min-[701px]:hidden", width: 64, xs: [24, 40] },
//   ];

//   const filled = { clipPath: `inset(0 0 ${100 - progress * 100}% 0)` };

//   return (
//     <div ref={ref} className="relative mx-auto mt-10 max-w-[920px]">
//       {layouts.map(({ cls, width, xs }) => {
//         const d = buildRoute(steps.length, xs, width / 2);

//         return [false, true].map((solid) => (
//           <svg
//             key={`${width}-${solid}`}
//             aria-hidden
//             className={`absolute h-full ${cls}`}
//             viewBox={`0 0 ${width} ${steps.length * 100}`}
//             preserveAspectRatio="none"
//             style={solid ? filled : undefined}
//           >
//             <path
//               d={d}
//               fill="none"
//               stroke={solid ? "#6437e8" : "#c9c2e8"}
//               strokeWidth={solid ? 2.5 : 2}
//               strokeDasharray={solid ? undefined : "2 7"}
//               strokeLinecap="round"
//               vectorEffect="non-scaling-stroke"
//             />
//           </svg>
//         ));
//       })}

//       <ol className="relative m-0 list-none p-0">
//         {steps.map(({ Icon, time, title, text, tone, ring, fill }, i) => {
//           const left = i % 2 === 0;
//           const reached = progress >= (i + 0.5) / steps.length;
//           const shown = progress >= (i + 0.15) / steps.length;
//           return (
//             <li
//               key={title}
//               className="relative h-[230px] max-[700px]:h-[170px]"
//             >
//               <span
//                 aria-hidden
//                 className={`absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 ring-8 ring-[#faf8ff] transition-colors duration-300 ${ring} ${
//                   left
//                     ? "left-[44%] max-[700px]:left-[24px]"
//                     : "left-[56%] max-[700px]:left-[40px]"
//                 } ${reached ? `${fill} text-white` : `bg-white ${tone}`}`}
//               >
//                 <Icon size={19} />
//               </span>

//               <div
//                 className={`absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
//                   shown
//                     ? "translate-x-0 opacity-100"
//                     : `opacity-0 ${left ? "-translate-x-6" : "translate-x-6"}`
//                 } max-[700px]:left-[76px] max-[700px]:right-0 max-[700px]:text-left ${
//                   left
//                     ? "left-0 right-[calc(56%+44px)] text-right"
//                     : "left-[calc(56%+44px)] right-0"
//                 }`}
//               >
//                 {time && (
//                   <span
//                     className={`text-xs font-bold uppercase tracking-[0.08em] ${tone}`}
//                   >
//                     {time}
//                   </span>
//                 )}
//                 <h3 className="my-1 text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#14123a] max-[700px]:text-lg">
//                   {title}
//                 </h3>
//                 <p className="m-0 text-[15px] leading-[1.6] text-[#5b6079] max-[700px]:text-sm">
//                   {text}
//                 </p>
//               </div>
//             </li>
//           );
//         })}
//       </ol>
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
//         .btn-shine{position:relative;overflow:hidden;isolation:isolate}
//         .btn-shine::before{content:"";position:absolute;inset:0 0 50% 0;background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.06));pointer-events:none}
//         .btn-shine::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(90deg,transparent,var(--shine,rgba(255,255,255,.55)),transparent);transform:skewX(-20deg);pointer-events:none}
//         .btn-shine:hover::after,.btn-shine:focus-visible::after{animation:btn-shimmer .9s ease-in-out}
//         @keyframes btn-shimmer{from{left:-60%}to{left:130%}}
//         @media (prefers-reduced-motion:reduce){.btn-shine::after{display:none}}
//         @media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
//         [id]{scroll-margin-top:80px}
//         @keyframes partner-logo-loop{from{transform:translateX(0)}to{transform:translateX(-50%)}}
//         @keyframes beam-x{from{transform:translateX(-100%)}to{transform:translateX(300%)}}
//         @keyframes beam-y{from{transform:translateY(-100%)}to{transform:translateY(300%)}}
//         @keyframes node-pulse{0%,100%{transform:translate(-50%,-50%) scale(1);box-shadow:0 0 0 0 rgba(100,55,232,.3)}50%{transform:translate(-50%,-50%) scale(1.3);box-shadow:0 0 7px 2px rgba(255,78,38,.35)}}
//       `}</style>

//       {/* Offer Bar */}
//       <div className="flex items-center justify-center gap-3 bg-[#14123a] px-4 py-1.5 text-center text-xs leading-5 text-white/85">
//         <p className="m-0">
//           Sign up today & get{" "}
//           <b className="font-semibold text-white">₹250 free credits</b>
//         </p>
//         <a
//           href="#signup"
//           className="shrink-0 font-semibold text-[#ffb199] underline-offset-4 hover:underline"
//         >
//           Claim now →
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
//               className="btn-shine [--shine:rgba(100,55,232,0.18)] rounded-lg border border-[#4e19ec]/40 px-5 py-2.5 text-[#4f19ec] transition hover:bg-[#4f19ec]/5"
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
//               className="btn-shine rounded-lg bg-[#ff4e26] px-5 py-2.5 text-white shadow-[0_8px_18px_rgba(255,78,38,0.3)] transition hover:brightness-105"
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
//           className={`${container} grid grid-cols-[minmax(0,1fr)_460px] items-center gap-16 py-14 max-[1000px]:grid-cols-[minmax(0,1fr)_400px] max-[1000px]:gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[900px]:py-10 max-[600px]:py-8`}
//           id="top"
//         >
//           <Reveal className="min-w-0">
//             <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0d6] px-3.5 py-1.5 text-[13px] font-semibold text-[#5a3d12]">
//               <BadgeCheck size={16} className="text-[#1f9d63]" />
//               India's Most Trusted Shipping Platform
//             </div>

//             <h1 className="mt-5 mb-5 text-[clamp(40px,5.2vw,60px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#14123a]">
//               <span className="bg-[linear-gradient(100deg,#14123a_0%,#3e15d9_55%,#7a3bf5_100%)] bg-clip-text text-transparent">
//                 The smarter way
//                 <br />
//                 to ship across
//               </span>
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

//             <ul className="m-0 my-7 flex list-none flex-wrap gap-x-6 gap-y-3 p-0 max-[600px]:flex-col text-[15px] font-semibold text-[#14123a]">
//               {heroPoints.map(({ Icon, label }) => (
//                 <li key={label} className="flex items-center gap-3">
//                   <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#6437e8]/10 text-[#6437e8]">
//                     <Icon size={16} />
//                   </span>
//                   {label}
//                 </li>
//               ))}
//             </ul>
//           </Reveal>

//           {/* Signup Form */}
//           {/* <Reveal
//             delay={150}
//             id="signup"
//             className="w-full bg-white rounded-2xl p-8 max-[600px]:p-5 ring-1 ring-[#6437e8]/5 shadow-[0_18px_48px_-12px_rgba(53,32,91,0.18)]"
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
//           </Reveal> */}
//         </section>
//       </div>

//       {/* Partners */}
//       <section className={`${container} pt-20 max-[800px]:pt-14`} id="partners">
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

//       {/* Highlights */}
//       <Reveal className={`${container} pt-20 max-[800px]:pt-14`}>
//         <div className="mx-auto max-w-[560px] text-center">
//           <span className={kicker}>Why Zipit</span>
//           <h2 className={`${sectionTitle} mt-3 mb-0`}>
//             Everything you need to ship with confidence.
//           </h2>
//         </div>

//         <Timeline steps={highlights} />

//         <ul className="mx-auto mt-6 mb-0 flex w-fit max-w-full list-none flex-wrap justify-center gap-x-8 gap-y-3 rounded-xl bg-[#f7f5ff] px-6 py-3.5 text-sm font-semibold text-[#14123a] ring-1 ring-[#ebe7f8]">
//           {assurances.map((item) => (
//             <li key={item} className="flex items-center gap-2">
//               <span className="grid h-5 w-5 place-items-center rounded-full bg-[#ff4e26]/10 text-[#ff4e26]">
//                 <Check size={12} strokeWidth={3} aria-hidden />
//               </span>
//               {item}
//             </li>
//           ))}
//         </ul>
//       </Reveal>

//       {/* WhatsApp Section */}
//       {/* <Reveal
//         className={`${container} mt-20 max-[800px]:mt-14 grid grid-cols-2 items-center gap-10 overflow-hidden rounded-3xl p-12 bg-[linear-gradient(110deg,#effcf2,#f8fffb)] ring-1 ring-[#d9efe2] max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[900px]:p-8 max-[600px]:p-5`}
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
//       </Reveal> */}

//       {/* Statistics */}
//       <Reveal
//         className={`${container} mt-20 max-[800px]:mt-14 grid grid-cols-4 rounded-2xl p-9 text-white bg-[linear-gradient(100deg,#231075,#3515aa)] shadow-[0_14px_28px_rgba(58,23,166,0.22)] max-[800px]:grid-cols-2 max-[800px]:gap-8 max-[800px]:p-7`}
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

//       {/* Integrations & Stores */}
//       <section className={`${container} pt-20 max-[800px]:pt-14`} id="integrations">
//         <Reveal className="mx-auto max-w-[620px] text-center">
//           <span className={kicker}>Integrations & Stores</span>
//           <h2 className={`${sectionTitle} mt-3 mb-4`}>
//             Connect your store. Ship with any courier.
//           </h2>
//           <p className={`${lead} m-0`}>
//             Sync orders from your sales channels and choose from leading courier
//             partners, all from one dashboard.
//           </p>
//         </Reveal>

//         <div className="mx-auto mt-12 max-w-[560px] max-[800px]:mt-10">
//           <Reveal delay={150}>
//             <div className="relative">
//               {/* No background, no outer border: only inner lines with a travelling beam */}
//               <ul className="m-0 grid aspect-square list-none grid-cols-3 grid-rows-3 p-0">
//                 {integrations.map(({ name, type, initial, color, logo }) => (
//                   <li
//                     key={name}
//                     className="group relative flex cursor-default flex-col items-center justify-center gap-3 p-3 text-center"
//                   >
//                     {/* hover glow */}
//                     <span
//                       aria-hidden
//                       className="pointer-events-none absolute inset-3 rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
//                       style={{
//                         background: `radial-gradient(circle at 50% 35%, ${color}22, transparent 70%)`,
//                       }}
//                     />
//                     <IntegrationLogo
//                       initial={initial}
//                       color={color}
//                       logo={logo}
//                     />
//                     <span className="relative text-[13px] font-semibold leading-tight text-[#14123a] max-[600px]:text-xs">
//                       {name}
//                     </span>
//                     {/* hover label (absolute, so it never shifts the layout) */}
//                     <span
//                       className="pointer-events-none absolute bottom-3 translate-y-1 text-[10px] font-bold uppercase tracking-[0.08em] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-[600px]:bottom-1.5 max-[600px]:text-[9px]"
//                       style={{ color }}
//                     >
//                       {type}
//                     </span>
//                   </li>
//                 ))}
//               </ul>

//               <div aria-hidden className="pointer-events-none absolute inset-0">
//                 {/* glowing nodes where the lines cross */}
//                 {[
//                   ["left-1/3 top-1/3", 0],
//                   ["left-2/3 top-1/3", 0.9],
//                   ["left-1/3 top-2/3", 1.8],
//                   ["left-2/3 top-2/3", 2.7],
//                 ].map(([pos, delay]) => (
//                   <span
//                     key={pos}
//                     className={`absolute ${pos} h-1 w-1 rounded-full bg-[#6437e8] motion-reduce:animate-none`}
//                     style={{
//                       transform: "translate(-50%,-50%)",
//                       animation: `node-pulse 3.6s ease-in-out ${delay}s infinite`,
//                     }}
//                   />
//                 ))}
//                 {[
//                   ["left-1/3", 0],
//                   ["left-2/3", 1.4],
//                 ].map(([pos, delay]) => (
//                   <span
//                     key={pos}
//                     className={`absolute top-0 bottom-0 ${pos} w-px overflow-hidden bg-[#e4e0f5] [mask-image:linear-gradient(180deg,transparent,#000_12%,#000_88%,transparent)]`}
//                   >
//                     <span
//                       className="absolute inset-x-0 top-0 h-1/3 bg-[linear-gradient(180deg,transparent,#6437e8,#ff4e26,transparent)] motion-reduce:hidden"
//                       style={{
//                         animation: `beam-y 3.6s linear ${delay}s infinite`,
//                       }}
//                     />
//                   </span>
//                 ))}
//                 {[
//                   ["top-1/3", 0.7],
//                   ["top-2/3", 2.1],
//                 ].map(([pos, delay]) => (
//                   <span
//                     key={pos}
//                     className={`absolute left-0 right-0 ${pos} h-px overflow-hidden bg-[#e4e0f5] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]`}
//                   >
//                     <span
//                       className="absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,#6437e8,#ff4e26,transparent)] motion-reduce:hidden"
//                       style={{
//                         animation: `beam-x 3.6s linear ${delay}s infinite`,
//                       }}
//                     />
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* Scale Section */}
//       <section
//         className={`${container} grid grid-cols-[.8fr_1.2fr] items-center gap-14 pt-20 max-[800px]:grid-cols-1 max-[800px]:gap-8 max-[800px]:pt-14`}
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
//       {/* <section className={`${container} pt-20 max-[800px]:pt-14`}>
//         <Reveal>
//           <p className={`${kicker} text-center`}>Complete shipping ecosystem</p>

//           <h2
//             className={`${sectionTitle} mx-auto mt-3 max-w-[640px] text-center`}
//           >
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
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </section> */}

//       {/* Shipping Journey */}
//       <Reveal
//         className={`${container} relative isolate mt-20 max-[800px]:mt-14 overflow-hidden rounded-3xl border border-[#e9e4fb] bg-[linear-gradient(180deg,#f7f4ff_0%,#fff7f1_100%)] px-[clamp(16px,4vw,48px)] py-[clamp(56px,8vw,104px)]`}
//       >
//         <span
//           aria-hidden
//           className="pointer-events-none absolute -left-24 -top-24 -z-10 h-64 w-64 rounded-full bg-[#6437e8]/10 blur-3xl"
//         />
//         <span
//           aria-hidden
//           className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-64 w-64 rounded-full bg-[#ff6b22]/10 blur-3xl"
//         />
//         <span
//           aria-hidden
//           className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#6437e8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,#000,transparent_70%)]"
//         />

//         <div className="mx-auto max-w-[560px] text-center">
//           <span className={kicker}>Your shipping journey</span>
//           <h2 className={`${sectionTitle} mt-3 mb-3`}>
//             Shipping without the maze.
//           </h2>
//           <p className={`${lead} m-0`}>
//             Four simple steps from click to doorstep.
//           </p>
//           <p className="mt-2 mb-0 text-[13px] italic text-[#8b89a3]">
//             Example: one order from your online store
//           </p>
//         </div>

//         <Timeline steps={journeySteps} />

//         <div className="mt-12 flex flex-col items-center gap-3 text-center max-[600px]:mt-10">
//           <a href="#signup" className={gradientBtn}>
//             Create your free account <ArrowRight size={16} />
//           </a>
//           <span className="text-[13px] text-[#5b6079]">
//             No hidden charges · ₹250 free credits on signup
//           </span>
//         </div>
//       </Reveal>

//       {/* Testimonials */}
//       {/* <Reveal className="mt-20 max-[800px]:mt-14">
//         <div className={`${container} mb-10 text-center`}>
//           <span className={kicker}>Testimonials</span>
//           <h2 className={`${sectionTitle} mt-3 mb-0`}>
//             What our merchants say.
//           </h2>
//         </div>

//         <div className="group overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
//           <div className="flex w-max animate-[partner-logo-loop_35s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
//             {[...testimonials, ...testimonials].map((item, i) => (
//               <figure
//                 key={`${item.id}-${i}`}
//                 aria-hidden={i >= testimonials.length}
//                 className="m-0 mr-5 flex w-[340px] flex-none flex-col justify-between gap-6 rounded-2xl bg-white p-6 ring-1 ring-[#ebe7f8] max-[480px]:w-[270px]"
//               >
//                 <span className="w-fit rounded-full bg-[#fff0d6] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5a3d12]">
//                   Sample
//                 </span>
//                 <blockquote className="m-0 text-[15px] leading-[1.7] text-[#5b6079]">
//                   “{item.quote}”
//                 </blockquote>
//                 <figcaption className="flex items-center gap-3">
//                   <span className="grid h-10 w-10 place-items-center rounded-full bg-[#6437e8]/10 text-[#6437e8]">
//                     <Users size={18} aria-hidden />
//                   </span>
//                   <span>
//                     <b className="block text-sm font-bold text-[#14123a]">
//                       {item.name}
//                     </b>
//                     <small className="block text-[13px] text-[#8b89a3]">
//                       {item.business}
//                     </small>
//                   </span>
//                 </figcaption>
//               </figure>
//             ))}
//           </div>
//         </div>
//       </Reveal> */}

//       {/* CTA */}
//       <Reveal
//         className={`${container} relative isolate mt-20 max-[800px]:mt-14 flex min-h-[280px] items-center justify-between overflow-hidden rounded-3xl px-14 py-14 text-white bg-[linear-gradient(110deg,#5220e9,#26106d_60%,#ff6b22)] max-[800px]:px-6 max-[800px]:py-10 after:content-[''] after:absolute after:-z-10 after:h-[240px] after:left-[42%] after:-right-[8%] after:-bottom-[65%] after:rounded-full after:bg-[#ffb52e55] after:blur-[35px]`}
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
//       <footer className="relative mt-20 border-t border-[#ebe7f8] bg-[linear-gradient(180deg,#faf9ff_0%,#f4f1ff_100%)] text-sm leading-6 text-[#5b6079] max-[800px]:mt-14">
//         {/* brand accent line */}
//         <span
//           aria-hidden
//           className="absolute inset-x-0 -top-px h-[.5px] bg-gray-300"
//         />

//         <Reveal
//           className={`${container} grid grid-cols-[1.3fr_.8fr_1.1fr_1.4fr] items-start gap-10 py-14 max-[1000px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-9 max-[600px]:py-11`}
//         >
//           {/* Brand */}
//           <div>
//             <a href="#top" aria-label="Zipit home" className="block w-fit">
//               <img
//                 className="block h-auto w-[120px]"
//                 width={120}
//                 height={120}
//                 src="https://zipit.co.in/__l5e/assets-v1/6d8e5991-08e6-475c-a3b1-eba3330e3e98/zipit-vertical-web.png"
//                 alt="Zipit"
//               />
//             </a>
//             <p className="mt-4 mb-0 max-w-[280px]">
//               A connected shipping workspace for Indian merchants—from order
//               intake to delivery intelligence.
//             </p>
//             <a
//               href="#signup"
//               className="btn-shine mt-5 inline-flex items-center gap-2 rounded-lg bg-[#ff4e26] px-4 py-2.5 font-semibold text-white shadow-[0_8px_18px_rgba(255,78,38,0.28)] transition hover:brightness-105"
//             >
//               Start shipping <ArrowRight size={15} />
//             </a>
//           </div>

//           {/* Solutions */}
//           <div>
//             <h3 className={footerHeading}>Solutions</h3>
//             <div className="flex flex-col gap-3">
//               {solutions.map(([label, href]) => (
//                 <a key={label} href={href} className={footerLink}>
//                   {label}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Reach us */}
//           <div>
//             <h3 className={footerHeading}>Reach us</h3>
//             <div className="flex flex-col">
//               {emails.map((email) => (
//                 <a
//                   key={email}
//                   href={`mailto:${email}`}
//                   className="group flex w-fit items-center gap-3 transition hover:text-[#6437e8]"
//                 >
//                   <span className={footerIcon}>
//                     <Mail size={15} aria-hidden />
//                   </span>
//                   {email}
//                 </a>
//               ))}
//               <span className="flex items-center gap-3">
//                 <span className={footerIcon}>
//                   <Headphones size={15} aria-hidden />
//                 </span>
//                 Dedicated merchant support
//               </span>
//             </div>
//           </div>

//           {/* Registered office + map */}
//           <div>
//             <h3 className={footerHeading}>Registered office</h3>
//             <div className="overflow-hidden rounded-lg bg-white ring-2 ring-[#e4e0f5]">
//               <iframe
//                 title="Zipit registered office on Google Maps"
//                 src={`https://www.google.com/maps?q=${officeQuery}&z=15&output=embed`}
//                 className="block h-[170px] w-full border-0"
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 allowFullScreen
//               />
//               <div className="flex items-start gap-3 p-3">
//                 <span className={footerIcon}>
//                   <MapPin size={15} aria-hidden />
//                 </span>
//                 <div>
//                   <address className="not-italic">
//                     176, NR City Post Office, Itwari,
//                     <br />
//                     Nagpur, Maharashtra 440002
//                   </address>
//                   <a
//                     href={`https://www.google.com/maps/search/?api=1&query=${officeQuery}`}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-[#6437e8] hover:underline"
//                   >
//                     Get directions <ArrowRight size={14} />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </Reveal>

//         {/* Bottom bar */}
//         <div className="border-t border-[#e4e0f5]">
//           <div
//             className={`${container} flex flex-wrap items-center justify-between gap-3 py-6 text-[13px] max-[700px]:flex-col max-[700px]:text-center`}
//           >
//             <span>
//               © {new Date().getFullYear()} Zipit Logistics. All rights reserved.
//             </span>
//             <nav
//               aria-label="Legal"
//               className="flex flex-wrap justify-center gap-x-5 gap-y-2"
//             >
//               {policies.map(([label, to]) => (
//                 <Link
//                   key={label}
//                   to={to}
//                   className="transition hover:text-[#ff4e26]"
//                 >
//                   {label}
//                 </Link>
//               ))}
//             </nav>
//           </div>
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
  Cloud,
  FileCheck2,
  Headphones,
  Headset,
  IndianRupee,
  Link2,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  Package,
  PackageCheck,
  Radar,
  ScanLine,
  ShieldCheck,
  Sparkles,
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

/* Integrations.
   `logo` is optional: when it is missing (or fails to load) a letter badge is
   shown instead. Logos here come from the Simple Icons CDN; for the rest
   (India Post, Delhivery, Shree Maruti, Bluedart) add your own official logo
   file, e.g. logo: "/logos/delhivery.svg". Follow each brand's guidelines.

   Grid layout: mobile 2x4 · tablet 3x3 · desktop 4x2.
   The LAST item (Wix) is hidden on mobile and desktop (8 visible) and shown
   only on tablet (9 visible). */
const integrations = [
  {
    name: "Shopify",
    type: "Store sync",
    initial: "S",
    color: "#5a8f1f",
    logo: "https://cdn.simpleicons.org/shopify/5a8f1f",
  },
  {
    name: "WooCommerce",
    type: "Store sync",
    initial: "W",
    color: "#7f54b3",
    logo: "https://cdn.simpleicons.org/woocommerce/7f54b3",
  },
  {
    name: "Amazon",
    type: "Marketplace",
    initial: "A",
    color: "#f08a00",
    logo: "https://logotyp.us/file/amazon.svg",
  },
  {
    name: "India Post",
    type: "Courier partner",
    initial: "IP",
    color: "#d8232a",
    logo: "https://whatthelogo.com/storage/logos/india-post-137043.png",
  },
  {
    name: "Delhivery",
    type: "Courier partner",
    initial: "D",
    color: "#e03a3e",
    logo: "https://companieslogo.com/img/orig/DELHIVERY.NS-4b1de3c4.svg?t=1720244491",
  },
  {
    name: "Shree Maruti",
    type: "Courier partner",
    initial: "SM",
    color: "#1d4fa8",
    logo: "https://shreemaruti.com/wp-content/uploads/2024/11/SMILe_Logo_Options-13.png",
  },
  {
    name: "Flipkart",
    type: "Marketplace",
    initial: "F",
    color: "#2874f0",
    logo: "https://logotyp.us/file/flipkart.svg",
  },
  {
    name: "Bluedart",
    type: "Courier partner",
    initial: "B",
    color: "#0b4ea2",
    logo: "https://logotyp.us/file/blue-dart.svg",
  },
  {
    name: "Wix",
    type: "Store sync",
    initial: "Wx",
    color: "#14123a",
    logo: "https://cdn.simpleicons.org/wix/14123a",
  },
];

const stats = [
  { value: "3 Lakh+", label: "Shipments" },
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

const heroPoints = [
  { Icon: BadgePercent, label: "Lowest RTO Charges*" },
  { Icon: Zap, label: "Faster Deliveries" },
  { Icon: Headset, label: "Best Support" },
];

const highlights = [
  {
    Icon: IndianRupee,
    title: "Affordable Shipping Rates",
    text: "Choose the right shipping service at the best price.",
    tone: "text-[#a87303]",
    ring: "border-[#a87303]",
    fill: "bg-[#a87303]",
  },
  {
    Icon: Radar,
    title: "Real-time Tracking",
    text: "Track every scan from pickup to delivery.",
    tone: "text-[#2c63d6]",
    ring: "border-[#2c63d6]",
    fill: "bg-[#2c63d6]",
  },
  {
    Icon: MessageCircle,
    title: "Built-in WhatsApp CRM",
    text: "Send order updates and promotions via WhatsApp.",
    tone: "text-[#1a844a]",
    ring: "border-[#1a844a]",
    fill: "bg-[#1a844a]",
  },
  {
    Icon: Truck,
    title: "Pan-India Delivery",
    text: "29,000+ pin codes covered across India.",
    tone: "text-[#c26a10]",
    ring: "border-[#c26a10]",
    fill: "bg-[#c26a10]",
  },
];

const assurances = [
  "Secure & transparent",
  "Flexible shipping speeds",
  "Dedicated support",
];

/* DEMO DATA: not real reviews. Replace with approved merchant testimonials,
   then remove the "Sample" badge from the testimonial card. */
const testimonials = [
  [
    "Fashion",
    "Sample text: all our orders are now managed from one dashboard.",
  ],
  ["Beauty", "Sample text: tracking updates help us answer buyers quickly."],
  ["Electronics", "Sample text: scheduling pickups takes much less effort."],
  ["Home Decor", "Sample text: COD reconciliation is easier to follow."],
  ["Grocery", "Sample text: connecting our store was a simple process."],
].map(([category, quote], i) => ({
  id: i + 1,
  quote,
  name: `Demo Merchant ${i + 1}`,
  business: `Sample ${category} Store`,
}));

const scalePoints = [
  ["Manage everything from a single dashboard", "One place for every shipment"],
  ["Actionable Analytics", "Make smarter decisions with real-time reports"],
  ["Automated Workflows", "Reduce manual work and exceptions"],
  ["Commercial Clarity", "Clear visibility of costs, performance & payouts"],
];

const dashboardMetrics = [
  ["Total Shipments", "1,25,430", "text-white"],
  ["Delivered", "1,15,132", "text-[#6ee7a8]"],
  ["RTO", "10,298", "text-[#ffa58a]"],
  ["COD Collected", "₹2,45,230", "text-white"],
];

/* Shipping journey: one example order, start to finish (times are illustrative) */
const journeySteps = [
  {
    Icon: Link2,
    time: "9:00 AM",
    title: "Connect",
    text: "Sync your store and start orders",
    tone: "text-[#6437e8]",
    ring: "border-[#6437e8]",
    fill: "bg-[#6437e8]",
  },
  {
    Icon: PackageCheck,
    time: "9:15 AM",
    title: "Prepare",
    text: "Generate labels & schedule pickups",
    tone: "text-[#0e8aa8]",
    ring: "border-[#0e8aa8]",
    fill: "bg-[#0e8aa8]",
  },
  {
    Icon: Truck,
    time: "2:00 PM",
    title: "Ship",
    text: "We deliver to your customer",
    tone: "text-[#d41f73]",
    ring: "border-[#d41f73]",
    fill: "bg-[#d41f73]",
  },
  {
    Icon: MapPin,
    time: "Next day",
    title: "Track",
    text: "Real-time updates at every step",
    tone: "text-[#ff4e26]",
    ring: "border-[#ff4e26]",
    fill: "bg-[#ff4e26]",
  },
];

/* Winding route: 100 units tall per step, swinging between two x positions */
const buildRoute = (count, [a, b], mid) => {
  const x = (i) => (i % 2 === 0 ? a : b);
  const end = count * 100;
  const curves = Array.from(
    { length: count - 1 },
    (_, i) =>
      `C${x(i)} ${i * 100 + 100} ${x(i + 1)} ${i * 100 + 100} ${x(i + 1)} ${i * 100 + 150}`,
  );

  return [
    `M${mid} 0 C${mid} 20 ${x(0)} 20 ${x(0)} 50`,
    ...curves,
    `C${x(count - 1)} ${end - 20} ${mid} ${end - 20} ${mid} ${end}`,
  ].join(" ");
};

const solutions = [
  ["Order shipping", "#top"],
  ["Operations platform", "#top"],
  ["Shipment tracking", "#track"],
];

const emails = ["info@zipit.co.in", "support@zipit.co.in"];

const policies = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms-and-conditions"],
  ["Refund & Cancellation", "/refund-and-cancellation"],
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
  "m-0 max-w-[520px] text-[17px] leading-[1.7] text-[#5b6079] max-[900px]:max-w-none max-[600px]:text-base";

const fieldCls =
  "w-full h-12 rounded-lg border border-[#e4e1f0] bg-[#faf9fe] px-3.5 " +
  "text-base min-[601px]:text-[15px] text-[#14123a] placeholder:text-[#8b89a3] " +
  "outline-none transition focus:border-[#6437e8] focus:bg-white focus:ring-4 focus:ring-[#6437e8]/10";

const gradientBtn =
  "btn-shine inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 px-6 " +
  "text-[15px] font-semibold tracking-[-0.01em] text-white " +
  "bg-[linear-gradient(135deg,#3e15d9,#7132ef)] shadow-[0_10px_22px_rgba(77,24,235,0.27)] " +
  "outline-none transition hover:brightness-110 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-[#6437e8]/30";

const whiteBtn =
  "btn-shine [--shine:rgba(100,55,232,0.18)] inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 bg-white px-6 " +
  "text-[15px] font-semibold tracking-[-0.01em] text-[#2a1190] shadow-[0_10px_24px_rgba(0,0,0,0.22)] " +
  "outline-none transition hover:-translate-y-0.5 active:scale-[0.99] focus-visible:ring-4 focus-visible:ring-white/40";

const officeQuery = encodeURIComponent(
  "176, NR City Post Office, Itwari, Nagpur, Maharashtra 440002",
);

const footerIcon =
  "grid h-8 w-8 shrink-0 place-items-center rounded-lg  text-[#6437e8]";

const footerHeading = "m-0 mb-4 text-sm font-bold leading-6 text-[#14123a]";

const footerLink = "w-fit transition hover:text-[#ff4e26]";

/* ---------- Scroll reveal ---------- */

function Reveal({ children, className = "", delay = 0, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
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
  }, []);

  return (
    <div
      ref={ref}
      {...props}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Integration logo (always in full colour) ---------- */

function IntegrationLogo({ initial, color, logo }) {
  const [failed, setFailed] = useState(false);
  const box =
    "grid h-12 w-12 place-items-center rounded-xl transition duration-300 group-hover:-translate-y-1 max-[600px]:h-10 max-[600px]:w-10";

  if (logo && !failed) {
    // wordmark logos are wide, so the box grows with the image (min 48px)
    return (
      <span
        aria-hidden
        className={`${box} min-w-12 !w-auto bg-[#f4f2fb] px-2 max-[600px]:min-w-10`}
      >
        <img
          src={logo}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-6 w-auto max-w-[64px] object-contain max-[600px]:h-5 max-[600px]:max-w-[48px]"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={`${box} text-base font-extrabold tracking-tight max-[600px]:text-sm`}
      style={{ color, backgroundColor: `${color}1a` }}
    >
      {initial}
    </span>
  );
}

/* ---------- Integration grid lines (inner lines + travelling beams) ----------
   Draws (cols - 1) vertical and (rows - 1) horizontal lines, so the same
   overlay works for every breakpoint. Render one per breakpoint and toggle
   visibility with `className`. */

function GridLines({ cols, rows, className = "" }) {
  const pos = (i, n) => `${(i / n) * 100}%`;
  const vLines = Array.from({ length: cols - 1 }, (_, i) => i + 1);
  const hLines = Array.from({ length: rows - 1 }, (_, i) => i + 1);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      {/* glowing nodes where the lines cross */}
      {vLines.flatMap((c) =>
        hLines.map((r) => (
          <span
            key={`n-${c}-${r}`}
            className="absolute h-1 w-1 rounded-full bg-[#6437e8] motion-reduce:animate-none"
            style={{
              left: pos(c, cols),
              top: pos(r, rows),
              transform: "translate(-50%,-50%)",
              animation: `node-pulse 3.6s ease-in-out ${((c + r) * 0.9) % 3.6}s infinite`,
            }}
          />
        )),
      )}

      {/* vertical lines */}
      {vLines.map((c) => (
        <span
          key={`v-${c}`}
          className="absolute top-0 bottom-0 w-px overflow-hidden bg-[#e4e0f5] [mask-image:linear-gradient(180deg,transparent,#000_12%,#000_88%,transparent)]"
          style={{ left: pos(c, cols) }}
        >
          <span
            className="absolute inset-x-0 top-0 h-1/3 bg-[linear-gradient(180deg,transparent,#6437e8,#ff4e26,transparent)] motion-reduce:hidden"
            style={{
              animation: `beam-y 3.6s linear ${(c * 1.4) % 3.6}s infinite`,
            }}
          />
        </span>
      ))}

      {/* horizontal lines */}
      {hLines.map((r) => (
        <span
          key={`h-${r}`}
          className="absolute left-0 right-0 h-px overflow-hidden bg-[#e4e0f5] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
          style={{ top: pos(r, rows) }}
        >
          <span
            className="absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,#6437e8,#ff4e26,transparent)] motion-reduce:hidden"
            style={{
              animation: `beam-x 3.6s linear ${(r * 0.7 + 0.7) % 3.6}s infinite`,
            }}
          />
        </span>
      ))}
    </div>
  );
}

/* ---------- Hero orbit ----------
   Centre: Zipit logo · inner orbit: stores · outer orbit: shipping partners.
   Radii are % of the square box and evenly stepped:
   logo edge 14% → inner orbit 28% → outer orbit 42% (14% step each). */

const ORBIT_INNER = 28;
const ORBIT_OUTER = 42;

const orbitStores = integrations.filter((i) => i.type !== "Courier partner");
const orbitPartners = integrations.filter((i) => i.type === "Courier partner");

function OrbitLogo({ initial, color, logo }) {
  const [failed, setFailed] = useState(false);

  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className="max-h-[50%] max-w-[68%] object-contain"
      />
    );
  }

  return (
    <span
      className="text-sm font-extrabold tracking-tight max-[600px]:text-xs"
      style={{ color }}
    >
      {initial}
    </span>
  );
}

function OrbitRing({ items, radius, duration, reverse = false, offset = 0 }) {
  const dir = reverse ? "rev" : "";

  return (
    <div
      className={`orbit-spin ${dir} absolute inset-0`}
      style={{ "--d": `${duration}s` }}
    >
      {items.map(({ name, initial, color, logo }, i) => {
        const angle = ((offset + (360 / items.length) * i) * Math.PI) / 180;
        return (
          <span
            key={name}
            title={name}
            className="absolute aspect-square w-[12%] -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${50 + radius * Math.sin(angle)}%`,
              top: `${50 - radius * Math.cos(angle)}%`,
            }}
          >
            {/* counter-rotate so each logo stays upright */}
            <span
              className={`orbit-counter ${dir} grid h-full w-full place-items-center rounded-xl bg-white shadow-[0_8px_20px_rgba(48,31,111,0.14)] ring-1 ring-[#ebe7f8]`}
              style={{ "--d": `${duration}s` }}
            >
              <OrbitLogo initial={initial} color={color} logo={logo} />
            </span>
          </span>
        );
      })}
    </div>
  );
}

function HeroOrbit() {
  const ring = (r) => ({ inset: `${50 - r}%` });

  return (
    <div
      className="orbit-box relative mx-auto aspect-square w-full max-w-[460px] overflow-hidden"
      aria-label="Zipit connects your stores and shipping partners"
    >
      {/* soft glow */}
      <span
        aria-hidden
        className="absolute inset-[8%] -z-10 rounded-full bg-[radial-gradient(circle,#efe9ff_0%,transparent_70%)]"
      />

      {/* orbit paths */}
      <span
        aria-hidden
        className="absolute rounded-full border border-dashed border-[#cfc7ee]"
        style={ring(ORBIT_INNER)}
      />
      <span
        aria-hidden
        className="absolute rounded-full border border-dashed border-[#cfc7ee]"
        style={ring(ORBIT_OUTER)}
      />

      {/* outer orbit: shipping partners */}
      <OrbitRing
        items={orbitPartners}
        radius={ORBIT_OUTER}
        duration={60}
        reverse
        offset={45}
      />

      {/* inner orbit: stores */}
      <OrbitRing
        items={orbitStores}
        radius={ORBIT_INNER}
        duration={40}
        offset={36}
      />

      {/* centre: Zipit logo */}
      <span className="absolute left-1/2 top-1/2 grid aspect-square w-[28%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_14px_36px_rgba(77,24,235,0.22)] ring-1 ring-[#ebe7f8]">
        <img
          src="https://zipit.co.in/__l5e/assets-v1/6d8e5991-08e6-475c-a3b1-eba3330e3e98/zipit-vertical-web.png"
          alt="Zipit"
          className="h-auto w-[64%]"
        />
      </span>
    </div>
  );
}

/* ---------- Winding timeline ---------- */

function Timeline({ steps }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  // The route fills in as the user scrolls through the timeline
  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const value = (window.innerHeight * 0.7 - top) / height;
      setProgress(Math.min(1, Math.max(0, value)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const layouts = [
    // desktop: wide swing in the centre
    { cls: "inset-0 w-full max-[700px]:hidden", width: 100, xs: [44, 56] },
    // mobile: narrow swing along the left edge
    { cls: "left-0 top-0 w-16 min-[701px]:hidden", width: 64, xs: [24, 40] },
  ];

  const filled = { clipPath: `inset(0 0 ${100 - progress * 100}% 0)` };

  return (
    <div ref={ref} className="relative mx-auto mt-10 max-w-[920px]">
      {layouts.map(({ cls, width, xs }) => {
        const d = buildRoute(steps.length, xs, width / 2);

        return [false, true].map((solid) => (
          <svg
            key={`${width}-${solid}`}
            aria-hidden
            className={`absolute h-full ${cls}`}
            viewBox={`0 0 ${width} ${steps.length * 100}`}
            preserveAspectRatio="none"
            style={solid ? filled : undefined}
          >
            <path
              d={d}
              fill="none"
              stroke={solid ? "#6437e8" : "#c9c2e8"}
              strokeWidth={solid ? 2.5 : 2}
              strokeDasharray={solid ? undefined : "2 7"}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        ));
      })}

      <ol className="relative m-0 list-none p-0">
        {steps.map(({ Icon, time, title, text, tone, ring, fill }, i) => {
          const left = i % 2 === 0;
          const reached = progress >= (i + 0.5) / steps.length;
          const shown = progress >= (i + 0.15) / steps.length;
          return (
            <li
              key={title}
              className="relative h-[230px] max-[700px]:h-[170px]"
            >
              <span
                aria-hidden
                className={`absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 ring-8 ring-[#faf8ff] transition-colors duration-300 ${ring} ${
                  left
                    ? "left-[44%] max-[700px]:left-[24px]"
                    : "left-[56%] max-[700px]:left-[40px]"
                } ${reached ? `${fill} text-white` : `bg-white ${tone}`}`}
              >
                <Icon size={19} />
              </span>

              <div
                className={`absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                  shown
                    ? "translate-x-0 opacity-100"
                    : `opacity-0 max-[700px]:translate-x-0 ${left ? "-translate-x-6" : "translate-x-6"}`
                } max-[700px]:left-[76px] max-[700px]:right-0 max-[700px]:text-left ${
                  left
                    ? "left-0 right-[calc(56%+44px)] text-right"
                    : "left-[calc(56%+44px)] right-0"
                }`}
              >
                {time && (
                  <span
                    className={`text-xs font-bold uppercase tracking-[0.08em] ${tone}`}
                  >
                    {time}
                  </span>
                )}
                <h3 className="my-1 text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#14123a] max-[700px]:text-lg">
                  {title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.6] text-[#5b6079] max-[700px]:text-sm">
                  {text}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------- Straight journey line ----------
   Desktop: horizontal straight line, steps below it.
   Mobile (≤700px): vertical straight line along the left. */

function JourneyLine({ steps }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const value =
        (window.innerHeight * 0.85 - top) / (height + window.innerHeight * 0.2);
      setProgress(Math.min(1, Math.max(0, value)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const last = steps.length - 1;

  return (
    <div ref={ref} className="relative mx-auto mt-12 max-w-[920px]">
      {/* desktop: straight horizontal line through the circle centres */}
      <span
        aria-hidden
        className="absolute left-[12.5%] right-[12.5%] top-[21px] h-[3px] rounded-full bg-[#ddd6f5] max-[700px]:hidden"
      >
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#6437e8,#ff4e26)]"
          style={{ width: `${progress * 100}%` }}
        />
      </span>

      <ol className="relative m-0 grid list-none grid-cols-4 p-0 max-[700px]:flex max-[700px]:flex-col max-[700px]:gap-10">
        {steps.map(({ Icon, time, title, text, tone, ring, fill }, i) => {
          const reached = i === 0 ? progress > 0.03 : progress >= i / last;
          const nextReached = progress >= (i + 1) / last;

          return (
            <li
              key={title}
              className="relative flex flex-col items-center px-3 text-center max-[700px]:flex-row max-[700px]:items-start max-[700px]:gap-4 max-[700px]:px-0 max-[700px]:text-left"
            >
              {/* mobile: straight vertical segment down to the next step */}
              {i < last && (
                <span
                  aria-hidden
                  className={`absolute left-[21px] top-11 -bottom-10 hidden w-[3px] rounded-full transition-colors duration-500 max-[700px]:block ${
                    nextReached ? "bg-[#6437e8]" : "bg-[#ddd6f5]"
                  }`}
                />
              )}

              <span
                aria-hidden
                className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 ring-8 ring-[#f4f0ff] transition-colors duration-300 ${ring} ${
                  reached ? `${fill} text-white` : `bg-white ${tone}`
                }`}
              >
                <Icon size={19} />
              </span>

              <div className="mt-5 max-[700px]:mt-0.5">
                {time && (
                  <span
                    className={`inline-block rounded-full bg-white px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.08em] ring-1 ring-[#ebe7f8] ${tone}`}
                  >
                    {time}
                  </span>
                )}
                <h3 className="mt-2.5 mb-1 text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#14123a] max-[700px]:text-lg">
                  {title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.6] text-[#5b6079] max-[700px]:text-sm">
                  {text}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------- Page ---------- */

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="overflow-x-clip font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#14123a] antialiased">
      {/* Font + keyframes (tip: move the font <link> to index.html for faster loads) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .btn-shine{position:relative;overflow:hidden;isolation:isolate}
        .btn-shine::before{content:"";position:absolute;inset:0 0 50% 0;background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.06));pointer-events:none}
        .btn-shine::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(90deg,transparent,var(--shine,rgba(255,255,255,.55)),transparent);transform:skewX(-20deg);pointer-events:none}
        .btn-shine:hover::after,.btn-shine:focus-visible::after{animation:btn-shimmer .9s ease-in-out}
        @keyframes btn-shimmer{from{left:-60%}to{left:130%}}
        @media (prefers-reduced-motion:reduce){.btn-shine::after{display:none}}
        @media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
        [id]{scroll-margin-top:80px}
        @keyframes orbit-spin{to{transform:rotate(360deg)}}
        .orbit-spin{animation:orbit-spin var(--d,40s) linear infinite}
        .orbit-spin.rev{animation-direction:reverse}
        .orbit-counter{animation:orbit-spin var(--d,40s) linear infinite reverse}
        .orbit-counter.rev{animation-direction:normal}
        .orbit-box:hover .orbit-spin,.orbit-box:hover .orbit-counter{animation-play-state:paused}
        @media (prefers-reduced-motion:reduce){.orbit-spin,.orbit-counter{animation:none}}
        @keyframes partner-logo-loop{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes beam-x{from{transform:translateX(-100%)}to{transform:translateX(300%)}}
        @keyframes beam-y{from{transform:translateY(-100%)}to{transform:translateY(300%)}}
        @keyframes node-pulse{0%,100%{transform:translate(-50%,-50%) scale(1);box-shadow:0 0 0 0 rgba(100,55,232,.3)}50%{transform:translate(-50%,-50%) scale(1.3);box-shadow:0 0 7px 2px rgba(255,78,38,.35)}}
      `}</style>

      {/* Offer Bar */}
      <div className="flex items-center justify-center gap-3 bg-[#14123a] px-4 py-1.5 text-center text-xs leading-5 text-white/85">
        <p className="m-0">
          Sign up today & get{" "}
          <b className="font-semibold text-white">₹250 free credits</b>
        </p>
        <a
          href="#signup"
          className="shrink-0 font-semibold text-[#ffb199] underline-offset-4 hover:underline"
        >
          Claim now →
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
              className="btn-shine [--shine:rgba(100,55,232,0.18)] rounded-lg border border-[#4e19ec]/40 px-5 py-2.5 text-[#4f19ec] transition hover:bg-[#4f19ec]/5"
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
              className="btn-shine rounded-lg bg-[#ff4e26] px-5 py-2.5 text-white shadow-[0_8px_18px_rgba(255,78,38,0.3)] transition hover:brightness-105"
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
          className={`${container} grid grid-cols-[minmax(0,1fr)_460px] items-center gap-16 py-14 max-[1000px]:grid-cols-[minmax(0,1fr)_400px] max-[1000px]:gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[900px]:py-10 max-[600px]:py-8`}
          id="top"
        >
          <Reveal className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0d6] px-3.5 py-1.5 text-[13px] font-semibold text-[#5a3d12]">
              <BadgeCheck size={16} className="text-[#1f9d63]" />
              India's Most Trusted Shipping Platform
            </div>

            <h1 className="mt-5 mb-5 text-[clamp(40px,5.2vw,60px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#14123a]">
              <span className="bg-[linear-gradient(100deg,#14123a_0%,#3e15d9_55%,#7a3bf5_100%)] bg-clip-text text-transparent">
                The smarter way
                <br />
                to ship across
              </span>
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

            <ul className="m-0 my-7 flex list-none flex-wrap gap-x-6 gap-y-3 p-0 max-[600px]:flex-col text-[15px] font-semibold text-[#14123a]">
              {heroPoints.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#6437e8]/10 text-[#6437e8]">
                    <Icon size={16} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Orbit visual */}
          <Reveal delay={150} className="w-full min-w-0 max-[900px]:max-w-[400px] max-[900px]:justify-self-center">
            <HeroOrbit />
          </Reveal>

          {/* Signup Form */}
          {/* <Reveal
            delay={150}
            id="signup"
            className="w-full bg-white rounded-2xl p-8 max-[600px]:p-5 ring-1 ring-[#6437e8]/5 shadow-[0_18px_48px_-12px_rgba(53,32,91,0.18)]"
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
          </Reveal> */}
        </section>
      </div>

      {/* Partners */}
      <section className={`${container} pt-20 max-[800px]:pt-14`} id="partners">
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

      {/* Highlights */}
      <Reveal className={`${container} pt-20 max-[800px]:pt-14`}>
        <div className="mx-auto max-w-[560px] text-center">
          <span className={kicker}>Why Zipit</span>
          <h2 className={`${sectionTitle} mt-3 mb-0`}>
            Everything you need to ship with confidence.
          </h2>
        </div>

        <Timeline steps={highlights} />

        <ul className="mx-auto mt-6 mb-0 flex w-fit max-w-full list-none flex-wrap justify-center gap-x-8 gap-y-3 rounded-xl bg-[#f7f5ff] px-6 py-3.5 text-sm font-semibold text-[#14123a] ring-1 ring-[#ebe7f8]">
          {assurances.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#ff4e26]/10 text-[#ff4e26]">
                <Check size={12} strokeWidth={3} aria-hidden />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* WhatsApp Section */}
      {/* <Reveal
        className={`${container} mt-20 max-[800px]:mt-14 grid grid-cols-2 items-center gap-10 overflow-hidden rounded-3xl p-12 bg-[linear-gradient(110deg,#effcf2,#f8fffb)] ring-1 ring-[#d9efe2] max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[900px]:p-8 max-[600px]:p-5`}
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
      </Reveal> */}

      {/* Statistics */}
      <Reveal
        className={`${container} mt-20 max-[800px]:mt-14 grid grid-cols-4 rounded-2xl p-9 text-white bg-[linear-gradient(100deg,#231075,#3515aa)] shadow-[0_14px_28px_rgba(58,23,166,0.22)] max-[800px]:grid-cols-2 max-[800px]:gap-8 max-[800px]:p-7`}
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

      {/* Integrations & Stores
          Grid: mobile 2x4 · tablet 3x3 · desktop 4x2
          (last item is hidden on mobile + desktop, visible only on tablet) */}
      <section className={`${container} pt-20 max-[800px]:pt-14`} id="integrations">
        <Reveal className="mx-auto max-w-[620px] text-center">
          <span className={kicker}>Integrations & Stores</span>
          <h2 className={`${sectionTitle} mt-3 mb-4`}>
            Connect your store. Ship with any courier.
          </h2>
          <p className={`${lead} m-0`}>
            Sync orders from your sales channels and choose from leading courier
            partners, all from one dashboard.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-[920px] max-[1000px]:max-w-[640px] max-[800px]:mt-10 max-[600px]:max-w-[360px]">
          <Reveal delay={150}>
            <div className="relative">
              {/* No background, no outer border: only inner lines with a travelling beam */}
              <ul className="m-0 grid list-none grid-cols-2 p-0 min-[601px]:grid-cols-3 min-[1001px]:grid-cols-4">
                {integrations.map(({ name, type, initial, color, logo }) => (
                  <li
                    key={name}
                    className="group relative flex h-[150px] cursor-default flex-col items-center justify-center gap-3 p-3 text-center max-[600px]:h-[130px] max-[600px]:last:hidden min-[1001px]:last:hidden"
                  >
                    {/* hover glow */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-3 rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(circle at 50% 35%, ${color}22, transparent 70%)`,
                      }}
                    />
                    <IntegrationLogo
                      initial={initial}
                      color={color}
                      logo={logo}
                    />
                    <span className="relative text-[13px] font-semibold leading-tight text-[#14123a] max-[600px]:text-xs">
                      {name}
                    </span>
                    {/* hover label (absolute, so it never shifts the layout) */}
                    <span
                      className="pointer-events-none absolute bottom-3 translate-y-1 text-[10px] font-bold uppercase tracking-[0.08em] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-[600px]:bottom-1.5 max-[600px]:text-[9px]"
                      style={{ color }}
                    >
                      {type}
                    </span>
                  </li>
                ))}
              </ul>

              {/* One overlay per breakpoint: mobile 2x4 · tablet 3x3 · desktop 4x2 */}
              <GridLines cols={2} rows={4} className="min-[601px]:hidden" />
              <GridLines
                cols={3}
                rows={3}
                className="hidden min-[601px]:block min-[1001px]:hidden"
              />
              <GridLines
                cols={4}
                rows={2}
                className="hidden min-[1001px]:block"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Scale Section */}
      <section
        className={`${container} grid grid-cols-[.8fr_1.2fr] items-center gap-14 pt-20 max-[800px]:grid-cols-1 max-[800px]:gap-8 max-[800px]:pt-14`}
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

      {/* Ecosystem: 8 cards · mobile 1x8 · tablet 2x4 · desktop 4x2
          No card borders or backgrounds: only inner grid lines (GridLines). */}
      <section
        className={`${container} pt-20 max-[800px]:pt-14`}
        id="ecosystem"
      >
        <Reveal>
          <p className={`${kicker} text-center`}>Complete shipping ecosystem</p>

          <h2
            className={`${sectionTitle} mx-auto mt-3 max-w-[640px] text-center`}
          >
            Powerful where it matters. Simple where it should be.
          </h2>
        </Reveal>

        <Reveal delay={150} className="mt-12 max-[800px]:mt-10">
          <div className="relative">
            {/* auto-rows-fr keeps every row the same height so the lines align */}
            <ul className="m-0 grid auto-rows-fr list-none grid-cols-1 p-0 min-[601px]:grid-cols-2 min-[1001px]:grid-cols-4">
              {capabilities.slice(0, 8).map((capability) => (
                <li
                  key={capability.title}
                  className="rounded-lg p-7 transition-colors duration-300 hover:bg-[#f7f5ff] max-[600px]:p-6"
                >
                  <span className="mb-4 grid h-11 w-11 place-items-center rounded-lg bg-[#6437e8]/10 text-[#6437e8] [&_svg]:w-5">
                    {capability.icon}
                  </span>
                  <b className="block text-lg font-bold leading-tight tracking-[-0.02em] text-[#14123a]">
                    {capability.title}
                  </b>
                  <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-[#5b6079]">
                    {capability.text}
                  </p>
                </li>
              ))}
            </ul>

            {/* One overlay per breakpoint: mobile 1x8 · tablet 2x4 · desktop 4x2 */}
            <GridLines cols={1} rows={8} className="min-[601px]:hidden" />
            <GridLines
              cols={2}
              rows={4}
              className="hidden min-[601px]:block min-[1001px]:hidden"
            />
            <GridLines cols={4} rows={2} className="hidden min-[1001px]:block" />
          </div>
        </Reveal>
      </section>

      {/* Shipping Journey */}
      <Reveal
        className="relative isolate mt-20 max-[800px]:mt-14 w-full overflow-hidden border-y border-[#e9e4fb] bg-[linear-gradient(180deg,#f7f4ff_0%,#ede7ff_100%)] py-[clamp(56px,8vw,104px)]"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 -z-10 h-64 w-64 rounded-full bg-[#6437e8]/10 blur-3xl"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-64 w-64 rounded-full bg-[#7a3bf5]/10 blur-3xl"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#6437e8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,#000,transparent_70%)]"
        />

        <div className={container}>
        <div className="mx-auto max-w-[560px] text-center">
          <span className={kicker}>Your shipping journey</span>
          <h2 className={`${sectionTitle} mt-3 mb-3`}>
            Shipping without the maze.
          </h2>
          <p className={`${lead} m-0`}>
            Four simple steps from click to doorstep.
          </p>
          <p className="mt-2 mb-0 text-[13px] italic text-[#8b89a3]">
            Example: one order from your online store
          </p>
        </div>

        <JourneyLine steps={journeySteps} />

        <div className="mt-12 flex flex-col items-center gap-3 text-center max-[600px]:mt-10">
          <a href="#signup" className={gradientBtn}>
            Create your free account <ArrowRight size={16} />
          </a>
          <span className="text-[13px] text-[#5b6079]">
            No hidden charges · ₹250 free credits on signup
          </span>
        </div>
        </div>
      </Reveal>

      {/* Testimonials */}
      {/* <Reveal className="mt-20 max-[800px]:mt-14">
        <div className={`${container} mb-10 text-center`}>
          <span className={kicker}>Testimonials</span>
          <h2 className={`${sectionTitle} mt-3 mb-0`}>
            What our merchants say.
          </h2>
        </div>

        <div className="group overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-[partner-logo-loop_35s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...testimonials, ...testimonials].map((item, i) => (
              <figure
                key={`${item.id}-${i}`}
                aria-hidden={i >= testimonials.length}
                className="m-0 mr-5 flex w-[340px] flex-none flex-col justify-between gap-6 rounded-2xl bg-white p-6 ring-1 ring-[#ebe7f8] max-[480px]:w-[270px]"
              >
                <span className="w-fit rounded-full bg-[#fff0d6] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5a3d12]">
                  Sample
                </span>
                <blockquote className="m-0 text-[15px] leading-[1.7] text-[#5b6079]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#6437e8]/10 text-[#6437e8]">
                    <Users size={18} aria-hidden />
                  </span>
                  <span>
                    <b className="block text-sm font-bold text-[#14123a]">
                      {item.name}
                    </b>
                    <small className="block text-[13px] text-[#8b89a3]">
                      {item.business}
                    </small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Reveal> */}

      {/* CTA */}
      {/* <Reveal
        className="relative isolate w-full overflow-hidden bg-[radial-gradient(85%_150%_at_85%_100%,#ff5a1f_0%,#ff8a3d_28%,#ffb88a_52%,#ffe6d3_78%,#ffffff_100%)] py-[clamp(56px,8vw,96px)]"
      >
        <div className={container}>
          <div className="max-w-[560px]">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff4e26]">
              Your partner in growth
            </span>

            <h2 className="mt-3 mb-3 text-[clamp(28px,4.2vw,40px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#14123a]">
              Build a faster, clearer shipping operation.
            </h2>

            <p className="mb-7 mt-0 text-base leading-[1.65] text-[#5b6079]">
              Bring every delivery decision into one connected workspace.
            </p>

            <div className="flex">
              <a href="#signup" className={gradientBtn}>
                Start shipping now <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </Reveal> */}

      {/* Footer */}
      <footer className="relative border-t border-[#ebe7f8] bg-[linear-gradient(180deg,#faf9ff_0%,#f4f1ff_100%)] text-sm leading-6 text-[#5b6079]">
        {/* brand accent line */}
        <span
          aria-hidden
          className="absolute inset-x-0 -top-px h-[.5px] bg-gray-300"
        />

        <Reveal
          className={`${container} grid grid-cols-[1.3fr_.8fr_1.1fr_1.4fr] items-start gap-10 py-14 max-[1000px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-9 max-[600px]:py-11`}
        >
          {/* Brand */}
          <div>
            <a href="#top" aria-label="Zipit home" className="block w-fit">
              <img
                className="block h-auto w-[120px]"
                width={120}
                height={120}
                src="https://zipit.co.in/__l5e/assets-v1/6d8e5991-08e6-475c-a3b1-eba3330e3e98/zipit-vertical-web.png"
                alt="Zipit"
              />
            </a>
            <p className="mt-4 mb-0 max-w-[280px]">
              A connected shipping workspace for Indian merchants—from order
              intake to delivery intelligence.
            </p>
            <a
              href="#signup"
              className="btn-shine mt-5 inline-flex items-center gap-2 rounded-lg bg-[#ff4e26] px-4 py-2.5 font-semibold text-white shadow-[0_8px_18px_rgba(255,78,38,0.28)] transition hover:brightness-105"
            >
              Start shipping <ArrowRight size={15} />
            </a>
          </div>

          {/* Solutions */}
          <div>
            <h3 className={footerHeading}>Solutions</h3>
            <div className="flex flex-col gap-3">
              {solutions.map(([label, href]) => (
                <a key={label} href={href} className={footerLink}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Reach us */}
          <div>
            <h3 className={footerHeading}>Reach us</h3>
            <div className="flex flex-col">
              {emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="group flex w-fit items-center gap-3 transition hover:text-[#6437e8]"
                >
                  <span className={footerIcon}>
                    <Mail size={15} aria-hidden />
                  </span>
                  {email}
                </a>
              ))}
              <span className="flex items-center gap-3">
                <span className={footerIcon}>
                  <Headphones size={15} aria-hidden />
                </span>
                Dedicated merchant support
              </span>
            </div>
          </div>

          {/* Registered office + map */}
          <div>
            <h3 className={footerHeading}>Registered office</h3>
            <div className="overflow-hidden rounded-lg bg-white ring-2 ring-[#e4e0f5]">
              <iframe
                title="Zipit registered office on Google Maps"
                src={`https://www.google.com/maps?q=${officeQuery}&z=15&output=embed`}
                className="block h-[170px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex items-start gap-3 p-3">
                <span className={footerIcon}>
                  <MapPin size={15} aria-hidden />
                </span>
                <div>
                  <address className="not-italic">
                    176, NR City Post Office, Itwari,
                    <br />
                    Nagpur, Maharashtra 440002
                  </address>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${officeQuery}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-[#6437e8] hover:underline"
                  >
                    Get directions <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom bar */}
        <div className="border-t border-[#e4e0f5]">
          <div
            className={`${container} flex flex-wrap items-center justify-between gap-3 py-6 text-[13px] max-[700px]:flex-col max-[700px]:text-center`}
          >
            <span>
              © {new Date().getFullYear()} Zipit Logistics. All rights reserved.
            </span>
            <nav
              aria-label="Legal"
              className="flex flex-wrap justify-center gap-x-5 gap-y-2"
            >
              {policies.map(([label, to]) => (
                <Link
                  key={label}
                  to={to}
                  className="transition hover:text-[#ff4e26]"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>

      
    </main>
  );
}