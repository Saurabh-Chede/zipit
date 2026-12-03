import React, { useEffect, useState } from "react";
import { Check, RefreshCw, Tag, X } from "lucide-react";

/**
 * Recharge Wallet — clean modal
 * Tailwind CSS + lucide-react. Inter font, square corners, theme #745BE7.
 *
 *   <RechargeWalletModal
 *     open={open}
 *     onClose={() => setOpen(false)}
 *     balance={16.55}
 *     onPay={({ amount, coupon, credited }) => startPayment(...)}
 *     onCheckPayments={() => refreshWallet()}
 *   />
 */

const BRAND = "#745BE7";

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');";

const QUICK_AMOUNTS = [500, 1000, 5000, 10000];

const DEFAULT_COUPONS = [{ code: "BONUS500", minAmount: 10000, bonus: 500 }];

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

export default function RechargeWalletModal({
  open = true,
  onClose,
  balance = 16.55,
  coupons = DEFAULT_COUPONS,
  defaultAmount = 1000,
  minAmount = 100,
  onPay,
  onCheckPayments,
}) {
  const [amount, setAmount] = useState(String(defaultAmount));
  const [showCoupon, setShowCoupon] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [applied, setApplied] = useState(null);
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);

  // Smooth open / close: stay mounted while animating out
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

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
    const t = setTimeout(() => setMounted(false), 200);
    return () => clearTimeout(t);
  }, [open]);

  // Reset whenever opened
  useEffect(() => {
    if (!open) return;
    setAmount(String(defaultAmount));
    setShowCoupon(false);
    setCodeInput("");
    setApplied(null);
    setError("");
    setPaying(false);
  }, [open, defaultAmount]);

  // Escape to close + lock page scroll
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const amt = Number(amount) || 0;
  const eligible = applied && amt >= applied.minAmount;
  const bonus = eligible ? applied.bonus : 0;
  const credited = amt + bonus;
  const canPay = amt >= minAmount && !paying;

  const applyCoupon = (raw) => {
    const value = (raw ?? codeInput).trim();
    if (!value) return;
    const found = coupons.find(
      (c) => c.code.toLowerCase() === value.toLowerCase()
    );
    if (!found) {
      setApplied(null);
      setError("Invalid coupon code.");
      return;
    }
    if (amt < found.minAmount) {
      setApplied(null);
      setError(`Add ${money(found.minAmount)} or more to use ${found.code}.`);
      return;
    }
    setApplied(found);
    setCodeInput(found.code);
    setError("");
  };

  const removeCoupon = () => {
    setApplied(null);
    setCodeInput("");
    setError("");
  };

  const handlePay = async () => {
    if (!canPay) return;
    setPaying(true);
    try {
      await onPay?.({
        amount: amt,
        coupon: eligible ? applied.code : null,
        credited,
      });
    } finally {
      setPaying(false);
    }
  };

  return (
    <>
      <style>{FONT_IMPORT}</style>

      <div
        className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 font-['Inter',sans-serif] transition-opacity duration-200 ease-out motion-reduce:transition-none [&_*]:!rounded-none ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="recharge-title"
          className={`max-h-[calc(100vh-2rem)] w-full max-w-sm overflow-y-auto bg-white text-slate-900 shadow-xl transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            visible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-4 scale-95 opacity-0"
          }`}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 px-6 pt-5">
            <div>
              <h2 id="recharge-title" className="text-lg font-bold">
                Add money
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Wallet balance{" "}
                <span className="font-semibold text-slate-900">
                  {`₹${Number(balance || 0).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="-mr-2 flex h-8 w-8 shrink-0 items-center justify-center text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <X size={18} />
            </button>
          </div>

          <div className="px-6 pb-6 pt-5">
            {/* Amount */}
            <label className="flex items-center justify-center gap-2">
              <span className="text-3xl font-bold text-slate-300">₹</span>
              <input
                inputMode="numeric"
                aria-label="Amount to add"
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value.replace(/\D/g, "").slice(0, 7))
                }
                placeholder="0"
                style={{ width: `${Math.max(amount.length, 1) + 1}ch` }}
                className="min-w-[3ch] border-0 border-b-2 border-[#745BE7] bg-transparent text-center text-4xl font-bold text-slate-900 outline-none placeholder:text-slate-300"
              />
            </label>
            {amt > 0 && amt < minAmount ? (
              <p className="mt-2 text-center text-xs text-red-600">
                Minimum recharge is {money(minAmount)}
              </p>
            ) : (
              <p className="mt-2 text-center text-xs text-slate-400">
                Minimum {money(minAmount)}
              </p>
            )}

            {/* Quick amounts */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {QUICK_AMOUNTS.map((v) => {
                const on = amt === v;
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setAmount(String(v))}
                    style={on ? { backgroundColor: BRAND } : undefined}
                    className={`border py-2 text-xs font-semibold transition sm:text-sm ${
                      on
                        ? "border-[#745BE7] text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:border-[#745BE7] hover:text-[#745BE7]"
                    }`}
                  >
                    {money(v)}
                  </button>
                );
              })}
            </div>

            {/* Coupon (collapsed by default) */}
            <div className="mt-5">
              {!showCoupon && !applied ? (
                <button
                  type="button"
                  onClick={() => setShowCoupon(true)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#745BE7] hover:underline"
                >
                  <Tag size={14} /> Have a coupon?
                </button>
              ) : (
                <>
                  <div className="flex gap-2">
                    <input
                      value={codeInput}
                      onChange={(e) => {
                        setCodeInput(e.target.value.toUpperCase());
                        setApplied(null);
                        setError("");
                      }}
                      onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
                      placeholder="Coupon code"
                      aria-label="Coupon code"
                      autoFocus={!applied}
                      className="min-w-0 flex-1 border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium uppercase tracking-wide outline-none transition placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#745BE7] focus:ring-1 focus:ring-[#745BE7]"
                    />
                    {applied ? (
                      <button
                        type="button"
                        onClick={removeCoupon}
                        title="Remove coupon"
                        className="inline-flex items-center gap-1.5 border border-emerald-300 bg-emerald-50 px-3.5 text-sm font-semibold text-emerald-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                      >
                        <Check size={15} /> Applied
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => applyCoupon()}
                        disabled={!codeInput.trim()}
                        className="border border-[#745BE7] px-4 text-sm font-semibold text-[#745BE7] transition hover:bg-[#745BE7]/5 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Apply
                      </button>
                    )}
                  </div>

                  {error && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                      {error}
                    </p>
                  )}
                  {applied && !eligible && (
                    <p className="mt-2 text-xs font-medium text-amber-600">
                      Add {money(applied.minAmount - amt)} more to get{" "}
                      {money(applied.bonus)} bonus.
                    </p>
                  )}
                  {!applied && !error && coupons[0] && (
                    <button
                      type="button"
                      onClick={() => applyCoupon(coupons[0].code)}
                      className="mt-2 text-xs text-slate-500 hover:text-[#745BE7]"
                    >
                      Try{" "}
                      <span className="font-semibold text-[#745BE7]">
                        {coupons[0].code}
                      </span>{" "}
                      — {money(coupons[0].bonus)} bonus on{" "}
                      {money(coupons[0].minAmount)}+
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Credit summary — only when a bonus applies */}
            {bonus > 0 && (
              <div className="mt-4 flex items-center justify-between bg-[#745BE7]/5 px-3 py-2.5 text-sm">
                <span className="text-slate-600">You'll get</span>
                <span className="font-bold text-slate-900">
                  {money(credited)}
                  <span className="ml-1.5 text-xs font-semibold text-[#745BE7]">
                    +{money(bonus)} bonus
                  </span>
                </span>
              </div>
            )}

            {/* Pay */}
            <button
              type="button"
              onClick={handlePay}
              disabled={!canPay}
              style={{ backgroundColor: BRAND }}
              className="mt-5 w-full px-4 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {paying ? "Processing…" : `Pay ${money(amt)}`}
            </button>

            <button
              type="button"
              onClick={onCheckPayments}
              className="mx-auto mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-[#745BE7]"
            >
              <RefreshCw size={12} /> Check payment status
            </button>
          </div>
        </div>
      </div>
    </>
  );
}