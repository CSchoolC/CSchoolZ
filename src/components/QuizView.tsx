import { useMemo, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  LayoutList,
  Square,
} from "lucide-react";
import { QUIZ_QUESTIONS } from "../data/curriculum";

interface QuizViewProps {
  answers: Record<number, number>;
  onAnswer: (questionIdx: number, optionIdx: number) => void;
  onReset: () => void;
}

type QuizFilter = "all" | "A" | "B" | "unanswered" | "missed";
type ViewMode = "focus" | "sheet";

export function QuizView({ answers, onAnswer, onReset }: QuizViewProps) {
  const [filter, setFilter] = useState<QuizFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("focus");
  const [cursor, setCursor] = useState(0);

  const stats = useMemo(() => {
    let totalCorrect = 0;
    let totalAnswered = 0;
    let partACorrect = 0;
    let partATotal = 0;
    let partBCorrect = 0;
    let partBTotal = 0;

    QUIZ_QUESTIONS.forEach((q, idx) => {
      if (q.part === "A") partATotal++;
      else partBTotal++;

      const picked = answers[idx];
      if (picked !== undefined) {
        totalAnswered++;
        if (picked === q.ans) {
          totalCorrect++;
          if (q.part === "A") partACorrect++;
          else partBCorrect++;
        }
      }
    });

    return {
      totalCorrect,
      totalAnswered,
      partACorrect,
      partATotal,
      partBCorrect,
      partBTotal,
      pct: Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100),
    };
  }, [answers]);

  const filteredList = useMemo(() => {
    return QUIZ_QUESTIONS.map((q, idx) => ({ ...q, idx })).filter((item) => {
      if (filter === "A") return item.part === "A";
      if (filter === "B") return item.part === "B";
      if (filter === "unanswered") return answers[item.idx] === undefined;
      if (filter === "missed") {
        const picked = answers[item.idx];
        return picked !== undefined && picked !== item.ans;
      }
      return true;
    });
  }, [filter, answers]);

  const safeCursor = Math.min(cursor, Math.max(0, filteredList.length - 1));
  const currentItem = filteredList[safeCursor];

  const renderQuestionCard = (item: (typeof filteredList)[number]) => {
    const picked = answers[item.idx];
    const isAnswered = picked !== undefined;
    const isCorrect = picked === item.ans;

    return (
      <div
        key={item.idx}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium text-teal-700 dark:text-teal-400">
            Part {item.part} · Question {item.idx + 1} of {QUIZ_QUESTIONS.length}
          </span>
          {isAnswered && (
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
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
                  Incorrect
                </>
              )}
            </span>
          )}
        </div>

        <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white leading-snug">
          {item.q.replace(/^\d+\.\s*/, "")}
        </h3>

        <div className="space-y-2.5">
          {item.opts.map((opt, optIdx) => {
            const letter = String.fromCharCode(65 + optIdx);
            let cls =
              "bg-slate-50 border-slate-200 text-slate-800 hover:border-teal-600 hover:bg-teal-50/40 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 dark:hover:border-teal-500";
            let statusLabel = "";

            if (isAnswered) {
              if (optIdx === item.ans) {
                cls =
                  "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold dark:bg-emerald-950/50 dark:border-emerald-500 dark:text-emerald-100";
                statusLabel = "Correct answer";
              } else if (optIdx === picked) {
                cls =
                  "bg-rose-50 border-rose-500 text-rose-950 font-semibold dark:bg-rose-950/50 dark:border-rose-500 dark:text-rose-100";
                statusLabel = "Your choice";
              } else {
                cls =
                  "bg-slate-50/60 border-slate-200/70 text-slate-500 dark:bg-slate-950/50 dark:border-slate-800/70 dark:text-slate-500";
              }
            }

            return (
              <button
                key={optIdx}
                type="button"
                disabled={isAnswered}
                onClick={() => onAnswer(item.idx, optIdx)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-sm rounded-lg border transition-colors ${cls}`}
              >
                <span className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold pt-0.5 shrink-0 opacity-75">
                    {letter}.
                  </span>
                  <span>{opt}</span>
                </span>
                {statusLabel && (
                  <span className="text-xs font-medium shrink-0 whitespace-nowrap">
                    {statusLabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1">
              VCE Biology Explanation
            </p>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {item.exp}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-mono font-medium text-teal-700 dark:text-teal-400">
            Unit 1 AOS 1 · Exam Preparation
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1">
            Practice Exam Quiz (25 Questions)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Immediate VCE-aligned explanations across Part A (cell structure &amp; membranes) and
            Part B (cell cycle, apoptosis, cancer &amp; stem cells).
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onReset();
            setCursor(0);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap self-start md:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Quiz
        </button>
      </header>

      {/* Score Breakdown Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Overall Score</p>
          <p className="mt-1 font-mono text-2xl font-bold text-teal-700 dark:text-teal-400 tabular-nums">
            {stats.totalCorrect}
            <span className="text-sm font-normal text-slate-400"> / {QUIZ_QUESTIONS.length}</span>
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Questions Answered</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {stats.totalAnswered}
            <span className="text-sm font-normal text-slate-400"> / {QUIZ_QUESTIONS.length}</span>
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Part A Accuracy</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {stats.partACorrect}
            <span className="text-sm font-normal text-slate-400"> / {stats.partATotal}</span>
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Part B Accuracy</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {stats.partBCorrect}
            <span className="text-sm font-normal text-slate-400"> / {stats.partBTotal}</span>
          </p>
        </div>
      </section>

      {/* Filter & View Mode Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
          {(
            [
              { id: "all", label: "All (25)" },
              { id: "A", label: "Part A (15)" },
              { id: "B", label: "Part B (10)" },
              { id: "unanswered", label: "Unanswered" },
              { id: "missed", label: "Missed" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setCursor(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => setViewMode("focus")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              viewMode === "focus"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Square className="w-3.5 h-3.5" />
            One-by-One
          </button>
          <button
            type="button"
            onClick={() => setViewMode("sheet")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              viewMode === "sheet"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            All Questions
          </button>
        </div>
      </div>

      {/* Empty Filter State */}
      {filteredList.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            No questions in this filter
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {filter === "missed"
              ? "You have no missed questions right now."
              : "All questions in this set have been answered."}
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="px-4 py-2 text-xs font-semibold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 rounded-lg"
          >
            Show all 25 questions
          </button>
        </div>
      ) : viewMode === "focus" && currentItem ? (
        <div className="space-y-5">
          {/* Quick Question Jump Bar */}
          <div className="flex flex-wrap gap-1.5">
            {filteredList.map((item, pos) => {
              const picked = answers[item.idx];
              const isCurrent = pos === safeCursor;
              let dotCls =
                "bg-white text-slate-600 border-slate-200 hover:border-teal-500 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800";
              if (picked !== undefined) {
                dotCls =
                  picked === item.ans
                    ? "bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
                    : "bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800";
              }
              if (isCurrent) {
                dotCls =
                  "bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-500";
              }

              return (
                <button
                  key={item.idx}
                  type="button"
                  onClick={() => setCursor(pos)}
                  className={`w-9 h-9 text-xs font-mono font-semibold rounded-lg border transition-colors tabular-nums ${dotCls}`}
                >
                  {item.idx + 1}
                </button>
              );
            })}
          </div>

          {renderQuestionCard(currentItem)}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={safeCursor <= 0}
              onClick={() => setCursor((c) => Math.max(0, c - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {safeCursor + 1} of {filteredList.length}
            </span>
            <button
              type="button"
              disabled={safeCursor >= filteredList.length - 1}
              onClick={() => setCursor((c) => Math.min(filteredList.length - 1, c + 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next Question
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">{filteredList.map(renderQuestionCard)}</div>
      )}
    </div>
  );
}
