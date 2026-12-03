import React, { useMemo, useState } from "react";
import { Download, Search, X, Clock, Scale } from "lucide-react";

/**
 * Weight discrepancies — table (md+) / cards (mobile)
 * Tailwind CSS + lucide-react. Inter font, square corners, theme #745BE7.
 *
 * Usage:
 *   <WeightDiscrepancies rows={rowsFromApi} />
 * (renders the page content only — keep your <Topbar /> outside.)
 */

const BRAND = "#745BE7";

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');";

// Sample data — replace with API data (same shape).
const SAMPLE_ROWS = [
  {
    awb: "JI604538485IN",
    date: "2026-11-11",
    entered: 1.92,
    weighed: 4.36,
    charged: 280.25,
    correct: 516.25,
    status: "closed",
    deadline: "13/11/2026, 12:49:22 pm",
  },
  {
    awb: "JI604539432IN",
    date: "2026-11-11",
    entered: 2.0,
    weighed: 2.16,
    charged: 280.25,
    correct: 368.75,
    status: "closed",
    deadline: "13/11/2026, 12:49:22 pm",
  },
  {
    awb: "JI604538508IN",
    date: "2026-11-11",
    entered: 1.95,
    weighed: 4.46,
    charged: 280.25,
    correct: 516.25,
    status: "closed",
    deadline: "13/11/2026, 12:49:22 pm",
  },
];

const STATUS = {
  closed: { label: "Window closed", cls: "bg-slate-100 text-slate-600" },
  open: { label: "Action needed", cls: "bg-amber-50 text-amber-700" },
  resolved: { label: "Resolved", cls: "bg-emerald-50 text-emerald-700" },
};

const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
const kg = (n) => `${Number(n).toFixed(2)} kg`;
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
const extraOf = (r) => r.correct - r.charged;

function StatusBadge({ status }) {
  const s = STATUS[status] || STATUS.closed;
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap px-2 py-1 text-xs font-semibold ${s.cls}`}
    >
      {status === "closed" && <Clock size={12} />}
      {s.label}
    </span>
  );
}

export default function WeightDiscrepancies({ rows = SAMPLE_ROWS }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.awb.toLowerCase().includes(q) ||
        fmtDate(r.date).toLowerCase().includes(q) ||
        (STATUS[r.status]?.label || "").toLowerCase().includes(q)
    );
  }, [rows, query]);

  const downloadReport = () => {
    const head = [
      "AWB",
      "Date",
      "Entered weight (kg)",
      "India Post weight (kg)",
      "Charged",
      "Correct",
      "Extra due",
      "Status",
    ];
    const lines = filtered.map((r) =>
      [
        r.awb,
        r.date,
        r.entered,
        r.weighed,
        r.charged,
        r.correct,
        extraOf(r),
        STATUS[r.status]?.label || r.status,
      ].join(",")
    );
    const blob = new Blob([[head.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `weight-discrepancies-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <style>{FONT_IMPORT}</style>

      <div className="min-h-screen w-full bg-slate-50 font-['Inter',sans-serif] text-slate-900 [&_*]:!rounded-none">
        {/* Header */}

        <main className="space-y-4 p-4 max-[720px]:pb-28 sm:p-6">
          {/* Toolbar */}
          <section className="flex items-center gap-3">
            <div className="relative min-w-0 flex-1 sm:w-72 sm:flex-none">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AWB, date or status"
                aria-label="Search discrepancies"
                className="w-full border border-slate-300 bg-white py-2.5 pl-9 pr-9 text-sm placeholder:text-slate-400 focus:border-[#745BE7] focus:outline-none focus:ring-1 focus:ring-[#745BE7]"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex shrink-0 items-center sm:ml-auto">
              <button
                type="button"
                onClick={downloadReport}
                disabled={!filtered.length}
                style={{ backgroundColor: BRAND }}
                aria-label="Download report"
                title="Download report"
                className="inline-flex h-[42px] w-[42px] items-center justify-center gap-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#745BE7] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 sm:h-auto sm:w-auto sm:px-4 sm:py-2.5"
              >
                <Download size={16} />
                <span className="hidden sm:inline">Download</span>
              </button>
            </div>
          </section>

          <section className="border border-slate-200 bg-white">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-16 text-center">
                <Scale size={28} className="text-slate-300" />
                <p className="mt-3 text-sm font-semibold">
                  {rows.length ? "No matching parcels" : "No discrepancies"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {rows.length
                    ? "Try a different search."
                    : "All your parcel weights match."}
                </p>
              </div>
            ) : (
              <>
                {/* Table — md and up */}
                <div className="hidden overflow-x-auto md:block [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <table className="w-full min-w-[760px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        <th className="px-4 py-3">AWB</th>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3 text-right">You entered</th>
                        <th className="px-4 py-3 text-right">India Post</th>
                        <th className="px-4 py-3 text-right">Charged</th>
                        <th className="px-4 py-3 text-right">Correct</th>
                        <th className="px-4 py-3 text-right">Extra due</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filtered.map((r) => (
                        <tr key={r.awb} className="hover:bg-slate-50">
                          <td className="px-4 py-3.5 font-['JetBrains_Mono',monospace] text-[13px] font-semibold">
                            {r.awb}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                            {fmtDate(r.date)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right">
                            {kg(r.entered)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold">
                            {kg(r.weighed)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right text-slate-600">
                            {money(r.charged)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right">
                            {money(r.correct)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right font-bold text-red-600">
                            {money(extraOf(r))}
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge status={r.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Cards — below md */}
                <ul className="divide-y divide-slate-100 md:hidden">
                  {filtered.map((r) => (
                    <li key={r.awb} className="px-4 py-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-['JetBrains_Mono',monospace] text-[13px] font-semibold">
                            {r.awb}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {fmtDate(r.date)}
                          </p>
                        </div>
                        <StatusBadge status={r.status} />
                      </div>

                      <dl className="mt-3 divide-y divide-slate-100 border border-slate-200 text-sm tabular-nums">
                        {[
                          ["You entered", kg(r.entered)],
                          ["India Post weighed", kg(r.weighed)],
                          ["Charged", money(r.charged)],
                          ["Correct", money(r.correct)],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex items-center justify-between gap-3 px-3 py-2"
                          >
                            <dt className="text-slate-500">{label}</dt>
                            <dd className="font-semibold">{value}</dd>
                          </div>
                        ))}
                        <div className="flex items-center justify-between gap-3 bg-red-50 px-3 py-2.5">
                          <dt className="font-semibold text-red-700">
                            Extra due
                          </dt>
                          <dd className="text-base font-bold text-red-600">
                            {money(extraOf(r))}
                          </dd>
                        </div>
                      </dl>

                      {r.status === "closed" && (
                        <p className="mt-3 text-xs leading-5 text-slate-500">
                          Response window ended {r.deadline}. Contact Zipit
                          support if you still disagree.
                        </p>
                      )}
                    </li>
                  ))}
                </ul>

                <p className="hidden border-t border-slate-200 px-4 py-3 text-xs text-slate-500 md:block">
                  The 48-hour window to accept or dispute has ended for closed
                  parcels. Contact Zipit support if you still disagree.
                </p>
              </>
            )}
          </section>
        </main>
      </div>
    </>
  );
}