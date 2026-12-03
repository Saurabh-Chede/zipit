import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Smartphone,
  ShieldCheck,
  Truck,
  Wallet,
} from "lucide-react";

/**
 * Login — split layout (brand panel + sign-in panel)
 * Tailwind CSS + react-router-dom + lucide-react.
 * Inter font, square corners, theme #745BE7.
 *
 * Methods (top switch): Email (password, default) · Mobile (OTP)
 * Also: Continue with Google.
 *
 * Usage:
 *   <Login
 *     backgroundImage="/Background.png"
 *     onEmailLogin={async ({ email, password }) => {...}}
 *     onSendOtp={async (phone) => {...}}
 *     onVerifyOtp={async ({ phone, otp }) => {...}}
 *     onGoogle={() => {...}}
 *   />
 *   Each handler may throw / reject with an Error — its message is shown.
 */

const BRAND = "#745BE7";
const LOGO =
  "https://zipit.co.in/__l5e/assets-v1/fcd52a27-9bc8-4c27-84b3-8484ebfce3f6/zipit-horizontal.png";

const BG_IMAGE = "/Background.png";

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');";

const FEATURES = [
  { icon: Truck, text: "Live rates and instant bookings" },
  { icon: Wallet, text: "COD remittances without delay" },
  { icon: ShieldCheck, text: "Insured, end-to-end tracked parcels" },
];

const ANIM_CSS = `
@keyframes zl-from-right { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: none; } }
@keyframes zl-from-left { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: none; } }
.zl-from-right { animation: zl-from-right .3s cubic-bezier(.16,1,.3,1) both; }
.zl-from-left { animation: zl-from-left .3s cubic-bezier(.16,1,.3,1) both; }
@media (prefers-reduced-motion: reduce) { .zl-from-right, .zl-from-left { animation: none; } }
`;

const inputCls =
  "w-full border border-slate-300 bg-white py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#745BE7] focus:ring-1 focus:ring-[#745BE7]";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.4-4.7 7l7.3 5.7c4.3-4 6.8-9.9 6.8-17.2z"
    />
    <path
      fill="#FBBC05"
      d="M10.5 28.7a14.5 14.5 0 010-9.4l-7.9-6.1a24 24 0 000 21.6l7.9-6.1z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.3-5.7c-2 1.4-4.7 2.3-8.6 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
    />
  </svg>
);

function SocialButton({ icon, children, onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center justify-center gap-2.5 border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#745BE7] hover:bg-[#745BE7]/5 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {icon}
      {children}
    </button>
  );
}

function PrimaryButton({ loading, children, ...props }) {
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      style={{ backgroundColor: BRAND }}
      className="flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? <Loader2 size={16} className="animate-spin" /> : children}
    </button>
  );
}

export default function Login({
  onEmailLogin,
  onSendOtp,
  onVerifyOtp,
  onGoogle,
  backgroundImage = BG_IMAGE, // full-page background (put it in /public)
  forgotTo = "/forgot-password",
  signupTo = "/signup",
}) {
  const [method, setMethod] = useState("email"); // "email" | "mobile"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // OTP resend countdown
  useEffect(() => {
    if (resendIn <= 0) return undefined;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const switchMethod = (m) => {
    if (m === method) return;
    setMethod(m);
    setError("");
  };

  const run = async (fn) => {
    setError("");
    setLoading(true);
    try {
      await fn();
    } catch (e) {
      setError(e?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const submitEmail = (e) => {
    e.preventDefault();
    run(() => onEmailLogin?.({ email: email.trim(), password }));
  };

  const sendOtp = (e) => {
    e?.preventDefault();
    if (phone.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    run(async () => {
      await onSendOtp?.(phone);
      setOtpSent(true);
      setOtp("");
      setResendIn(30);
    });
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError("Enter the 6-digit OTP.");
      return;
    }
    run(() => onVerifyOtp?.({ phone, otp }));
  };

  return (
    <>
      <style>{FONT_IMPORT + ANIM_CSS}</style>

      <div
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
        className="relative min-h-screen w-full overflow-hidden bg-[#EAF2FF] bg-[position:right_bottom] lg:bg-[position:left_0_bottom_-30px] lg:min-h-[max(100vh,50vw)] font-['Inter',sans-serif] text-slate-900 [&_*]:!rounded-none"
      >
        {/* content sits above the background image */}
        <div className="relative z-10 grid min-h-screen md:grid-rows-[auto_1fr] lg:min-h-[max(100vh,50vw)] lg:grid-cols-2 lg:grid-rows-none">
          {/* ---------- Brand side (desktop) ---------- */}
          <aside className="hidden flex-col px-10 pt-8 md:flex md:px-12 md:pt-10 lg:px-10 lg:pt-8 xl:px-16 xl:pt-10">
            <img
              src={LOGO}
              alt="Zipit Logistics"
              className="h-10 w-auto self-start xl:h-12"
            />

            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-600 xl:mt-7 xl:text-xs">
              Logistics made simple
            </p>
            <span className="mt-2 block h-0.5 w-12 bg-[#F97316]" />

            <h1 className="mt-4 max-w-lg text-4xl font-extrabold leading-[1.1] tracking-tight text-[#2B1D7A] lg:text-3xl xl:text-[42px]">
              One panel for every{" "}
              <span className="bg-gradient-to-r from-[#745BE7] to-[#F97316] bg-clip-text text-transparent">
                shipment.
              </span>
            </h1>

            <ul className="mt-8 hidden max-w-xl grid-cols-3 divide-x divide-slate-300/70 md:grid lg:mt-80">
              {FEATURES.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex flex-col items-start gap-2.5 px-4 text-[13px] font-medium leading-snug text-slate-700 first:pl-0 last:pr-0"
                >
                  <span
                    style={{ color: BRAND }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/80 shadow-sm"
                  >
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </aside>

          {/* ---------- Sign-in panel ---------- */}
          <main className="flex min-h-screen flex-col px-4 py-6 sm:px-10 md:min-h-0 md:pb-10 md:pt-8 lg:min-h-screen lg:px-12 lg:py-6">
            {/* logo on mobile / tablet */}
            <img
              src={LOGO}
              alt="Zipit Logistics"
              className="mb-4 h-9 w-auto self-start md:hidden"
            />

            <div className="mx-auto my-auto w-full max-w-md border border-white/80 bg-white/90 p-6 shadow-2xl shadow-[#745BE7]/15 backdrop-blur-md sm:p-8 md:max-w-lg md:p-10 lg:max-w-md lg:p-8">
              <h2 className="text-[26px] font-extrabold leading-tight tracking-tight text-[#1F1B4D]">
                Sign in to your panel
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Book and track your shipments.
              </p>

              {/* Method switch */}
              <div
                role="tablist"
                className="relative mt-6 grid grid-cols-2 border border-slate-200 p-1"
              >
                {/* sliding indicator */}
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: BRAND }}
                  className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    method === "mobile" ? "translate-x-full" : "translate-x-0"
                  }`}
                />
                {[
                  ["email", "Email", Mail],
                  ["mobile", "Mobile", Smartphone],
                ].map(([id, label, Icon]) => (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={method === id}
                    onClick={() => switchMethod(id)}
                    className={`relative z-10 flex items-center justify-center gap-2 py-2 text-sm font-semibold transition-colors duration-300 ${
                      method === id
                        ? "text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Icon size={15} /> {label}
                  </button>
                ))}
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              {/* ---- Mobile (OTP) ---- */}
              {method === "mobile" && (
                <form
                  key="mobile"
                  onSubmit={otpSent ? verifyOtp : sendOtp}
                  className="zl-from-right mt-5 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Mobile number
                    </label>
                    <div className="flex">
                      <span className="flex items-center border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm text-slate-600">
                        +91
                      </span>
                      <input
                        id="phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        value={phone}
                        disabled={otpSent}
                        onChange={(e) =>
                          setPhone(
                            e.target.value.replace(/\D/g, "").slice(0, 10),
                          )
                        }
                        placeholder="10-digit mobile number"
                        className={`${inputCls} px-3 disabled:bg-slate-50 disabled:text-slate-500`}
                      />
                    </div>
                  </div>

                  {otpSent && (
                    <div className="zl-from-right">
                      <label
                        htmlFor="otp"
                        className="mb-1.5 block text-sm font-medium"
                      >
                        Enter OTP
                      </label>
                      <input
                        id="otp"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        autoFocus
                        value={otp}
                        onChange={(e) =>
                          setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                        }
                        placeholder="• • • • • •"
                        className={`${inputCls} px-3 text-center text-lg font-semibold tracking-[0.5em]`}
                      />
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setOtpSent(false);
                            setOtp("");
                            setError("");
                          }}
                          className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-[#745BE7]"
                        >
                          <ArrowLeft size={12} /> Change number
                        </button>
                        {resendIn > 0 ? (
                          <span className="text-slate-500">
                            Resend in {resendIn}s
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={sendOtp}
                            className="font-semibold text-[#745BE7] hover:underline"
                          >
                            Resend OTP
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  <PrimaryButton type="submit" loading={loading}>
                    {otpSent ? "Verify & sign in" : "Send OTP"}
                    <ArrowRight size={15} />
                  </PrimaryButton>
                </form>
              )}

              {/* ---- Email ---- */}
              {method === "email" && (
                <form
                  key="email"
                  onSubmit={submitEmail}
                  className="zl-from-left mt-5 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Email
                    </label>
                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className={`${inputCls} pl-9 pr-3`}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="password" className="text-sm font-medium">
                        Password
                      </label>
                      <Link
                        to={forgotTo}
                        className="text-xs font-semibold text-[#745BE7] hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="password"
                        type={showPw ? "text" : "password"}
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className={`${inputCls} pl-9 pr-10`}
                      />
                      <button
                        type="button"
                        aria-label={showPw ? "Hide password" : "Show password"}
                        onClick={() => setShowPw((v) => !v)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700"
                      >
                        {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <PrimaryButton type="submit" loading={loading}>
                    Sign in <ArrowRight size={15} />
                  </PrimaryButton>
                </form>
              )}

              {/* Divider */}
              <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                or
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              <SocialButton
                icon={<GoogleIcon />}
                onClick={onGoogle}
                disabled={loading}
              >
                Continue with Google
              </SocialButton>

              <p className="mt-8 text-center text-sm text-slate-500">
                New here?{" "}
                <Link
                  to={signupTo}
                  className="font-semibold text-[#745BE7] hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
