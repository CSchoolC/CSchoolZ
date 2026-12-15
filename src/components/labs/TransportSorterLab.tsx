import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { SORTER_ITEMS, TRANSPORT_OPTIONS } from "../../data/curriculum";

export function TransportSorterLab() {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = SORTER_ITEMS.filter((item, idx) => answers[idx] === item.ans).length;

  const choose = (itemIdx: number, option: string) => {
    setAnswers((prev) => ({ ...prev, [itemIdx]: option }));
  };

  return (
    <div className="space-y-5">
      {/* Header Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
        <div>
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Classify All 8 Transmembrane Transport Scenarios
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Consider molecule size, polarity, concentration gradient, and ATP requirement.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
            {correctCount}/{SORTER_ITEMS.length} correct
            <span className="text-slate-400 font-normal"> ({answeredCount} answered)</span>
          </span>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Classification Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SORTER_ITEMS.map((item, idx) => {
          const picked = answers[idx];
          const isCorrect = picked === item.ans;
          const isAnswered = picked !== undefined;

          return (
            <div
              key={item.name}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white inline ml-2">
                    {item.name}
                  </h4>
                </div>
                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      isCorrect
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-700 dark:text-rose-400"
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        Try again
                      </>
                    )}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {TRANSPORT_OPTIONS.map((opt) => {
                  const selected = picked === opt;
                  let btnCls =
                    "bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-500/60 hover:text-slate-950 dark:bg-slate-950 dark:text-slate-300 dark:border-slate-800 dark:hover:border-teal-500/50";
                  if (selected && opt === item.ans) {
                    btnCls =
                      "bg-emerald-50 text-emerald-900 border-emerald-500 font-semibold dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-500";
                  } else if (selected && opt !== item.ans) {
                    btnCls =
                      "bg-rose-50 text-rose-900 border-rose-500 font-semibold dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-500";
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => choose(idx, opt)}
                      className={`px-2.5 py-2 text-xs text-left rounded-lg border transition-colors ${btnCls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <p
                  className={`text-xs leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800 ${
                    isCorrect
                      ? "text-emerald-800 dark:text-emerald-300"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {isCorrect
                    ? item.exp
                    : `Hint: Check whether ${item.name} is small/non-polar, polar/large, water, moving against a gradient, or transported in vesicles.`}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
