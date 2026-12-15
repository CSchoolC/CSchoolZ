import { useMemo, useState } from "react";
import { RotateCcw, CheckCircle2 } from "lucide-react";
import { VOCAB_PAIRS } from "../../data/curriculum";

function shuffleIndices(indices: number[]): number[] {
  const arr = [...indices];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function VocabMatchLab() {
  const [deckMode, setDeckMode] = useState<"rounds" | "all">("rounds");
  const [roundIdx, setRoundIdx] = useState(0);
  const [seed, setSeed] = useState(0);
  const [selectedTerm, setSelectedTerm] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(() => new Set());
  const [wrongDef, setWrongDef] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);

  const activeIndices = useMemo(() => {
    if (deckMode === "all") return VOCAB_PAIRS.map((_, i) => i);
    const start = roundIdx * 5;
    return [start, start + 1, start + 2, start + 3, start + 4].filter(
      (i) => i < VOCAB_PAIRS.length
    );
  }, [deckMode, roundIdx]);

  const termOrder = useMemo(() => shuffleIndices(activeIndices), [activeIndices, seed]);
  const defOrder = useMemo(() => shuffleIndices(activeIndices), [activeIndices, seed]);

  const roundMatchedCount = activeIndices.filter((i) => matched.has(i)).length;
  const totalMatchedCount = matched.size;

  const resetAll = () => {
    setMatched(new Set());
    setSelectedTerm(null);
    setWrongDef(null);
    setAttempts(0);
    setSeed((s) => s + 1);
  };

  const handlePickDef = (defIndex: number) => {
    if (selectedTerm === null || matched.has(defIndex)) return;
    setAttempts((a) => a + 1);
    if (selectedTerm === defIndex) {
      const next = new Set(matched);
      next.add(defIndex);
      setMatched(next);
      setSelectedTerm(null);
      setWrongDef(null);
    } else {
      setWrongDef(defIndex);
      window.setTimeout(() => {
        setWrongDef((curr) => (curr === defIndex ? null : curr));
      }, 500);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setDeckMode("rounds");
                setSelectedTerm(null);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                deckMode === "rounds"
                  ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              4 Focused Rounds (5 each)
            </button>
            <button
              type="button"
              onClick={() => {
                setDeckMode("all");
                setSelectedTerm(null);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                deckMode === "all"
                  ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              All 20 Terms
            </button>
          </div>

          {deckMode === "rounds" && (
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3].map((r) => {
                const start = r * 5;
                const rDone = [0, 1, 2, 3, 4].every((k) => matched.has(start + k));
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRoundIdx(r);
                      setSelectedTerm(null);
                    }}
                    className={`px-2.5 py-1.5 text-xs font-mono rounded-lg border transition-colors ${
                      roundIdx === r
                        ? "bg-teal-700 text-white border-teal-700 dark:bg-teal-600 dark:border-teal-600"
                        : rDone
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800"
                        : "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
                    }`}
                  >
                    R{r + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
            {totalMatchedCount}/{VOCAB_PAIRS.length} matched
            {attempts > 0 && (
              <span className="text-slate-400 font-normal"> · {attempts} tries</span>
            )}
          </span>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Shuffle &amp; Reset
          </button>
        </div>
      </div>

      {/* Round Complete Banner */}
      {roundMatchedCount === activeIndices.length && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl px-5 py-3.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900 dark:text-emerald-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            {totalMatchedCount === VOCAB_PAIRS.length
              ? "All 20 Unit 1 AOS 1 terms mastered."
              : `Round ${roundIdx + 1} complete (${roundMatchedCount}/5 matched).`}
          </div>
          {deckMode === "rounds" && roundIdx < 3 && (
            <button
              type="button"
              onClick={() => {
                setRoundIdx((r) => r + 1);
                setSelectedTerm(null);
              }}
              className="px-4 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
            >
              Next Round (R{roundIdx + 2})
            </button>
          )}
        </div>
      )}

      {/* Matching Columns */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        <div className="md:col-span-5 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
            1. Select a Biology Term
          </p>
          {termOrder.map((idx) => {
            const pair = VOCAB_PAIRS[idx];
            const isMatched = matched.has(idx);
            const isSelected = selectedTerm === idx;
            return (
              <button
                key={idx}
                type="button"
                disabled={isMatched}
                onClick={() => setSelectedTerm(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold transition-colors ${
                  isMatched
                    ? "bg-emerald-50/70 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-400 opacity-65 cursor-default"
                    : isSelected
                    ? "bg-teal-700 border-teal-700 text-white dark:bg-teal-600 dark:border-teal-500"
                    : "bg-white border-slate-200 text-slate-900 hover:border-teal-500/60 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-100"
                }`}
              >
                {pair.term}
              </button>
            );
          })}
        </div>

        <div className="md:col-span-7 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
            2. Click Its Matching VCE Definition
          </p>
          {defOrder.map((idx) => {
            const pair = VOCAB_PAIRS[idx];
            const isMatched = matched.has(idx);
            const isWrong = wrongDef === idx;
            return (
              <button
                key={idx}
                type="button"
                disabled={isMatched || selectedTerm === null}
                onClick={() => handlePickDef(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm leading-snug transition-colors ${
                  isMatched
                    ? "bg-emerald-50/70 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-400 opacity-65 cursor-default"
                    : isWrong
                    ? "bg-rose-50 border-rose-500 text-rose-900 dark:bg-rose-950/50 dark:border-rose-500 dark:text-rose-200"
                    : selectedTerm !== null
                    ? "bg-white border-slate-200 text-slate-700 hover:border-teal-600 hover:text-slate-950 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-200 cursor-pointer"
                    : "bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-900/60 dark:border-slate-800 dark:text-slate-400 cursor-not-allowed"
                }`}
              >
                {pair.def}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
