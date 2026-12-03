import { useState } from 'react';
import { Banknote, IndianRupee, Plus, RefreshCw } from 'lucide-react';
import ProfileMenu from './ProfileMenu.jsx';
import RechargeWalletModal from '../../pages/RrachargeWalletModal.jsx';

const BRAND = '#745BE7';

const money = (n) =>
  `₹${Number(n || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function Topbar({
  walletBalance = 16.55,
  remittance = 0,
  onRefresh, // async () => void — re-fetch wallet balance
  onPay, // ({ amount, coupon, credited }) => start payment
}) {
  const [rechargeOpen, setRechargeOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      // Keep the icon spinning for at least 800ms, so the click always gives
      // visible feedback even when the refresh finishes instantly.
      await Promise.all([
        onRefresh?.(),
        new Promise((resolve) => setTimeout(resolve, 800)),
      ]);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <>
      {/* Mobile: one compact row, spread edge to edge.
          sm and up: right-aligned with full labels. */}
      <header className="border-b border-slate-200 bg-white px-3 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-nowrap items-center justify-end gap-1.5 sm:flex-wrap sm:justify-end sm:gap-3">
          {/* Shipping wallet */}
          <div className="flex min-w-0 items-center gap-1.5 border border-slate-200 px-2.5 py-2 text-xs sm:gap-2 sm:px-3 sm:text-sm">
            <IndianRupee
              size={14}
              style={{ color: BRAND }}
              className="shrink-0"
            />
            {/* label: screen-reader only on mobile, visible from sm up */}
            <span className="sr-only text-slate-500 sm:not-sr-only">
              Shipping wallet
            </span>
            <span className="whitespace-nowrap font-semibold text-slate-900">
              {money(walletBalance)}
            </span>
            <button
              type="button"
              aria-label="Add funds"
              title="Add funds"
              onClick={() => setRechargeOpen(true)}
              style={{ color: BRAND }}
              className="-m-1 p-1 transition hover:opacity-70"
            >
              <Plus size={15} />
            </button>
            <button
              type="button"
              aria-label="Refresh balance"
              title="Refresh balance"
              onClick={handleRefresh}
              className="-m-1 inline-flex p-1 text-slate-400 transition hover:text-[#745BE7] active:scale-90"
            >
              <RefreshCw
                size={14}
                className={refreshing ? 'animate-spin text-[#745BE7]' : ''}
              />
            </button>
          </div>

          {/* Remittance */}
          <div className="flex min-w-0 items-center gap-1.5 whitespace-nowrap border border-slate-200 px-2.5 py-2 text-xs sm:gap-1 sm:px-3 sm:text-sm">
            {/* icon replaces the label on mobile */}
            <Banknote
              size={14}
              style={{ color: BRAND }}
              className="shrink-0 sm:hidden"
              aria-hidden="true"
            />
            <span className="sr-only text-slate-500 sm:not-sr-only">
              Available remittance
            </span>
            <span className="font-semibold text-slate-900">
              {money(remittance)}
            </span>
          </div>

          {/* Profile (avatar only on mobile) */}
          <ProfileMenu />
        </div>
      </header>

      <RechargeWalletModal
        open={rechargeOpen}
        onClose={() => setRechargeOpen(false)}
        balance={walletBalance}
        onPay={onPay}
        onCheckPayments={onRefresh}
      />
    </>
  );
}