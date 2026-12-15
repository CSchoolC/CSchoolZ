import { useState, useEffect, useCallback } from "react";
import {
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Presentation,
  Link2,
  Unlink,
} from "lucide-react";
import { LESSONS, QUIZ_QUESTIONS, VIDEOS } from "../data/curriculum";
import type { StudyState, TrackerResponse } from "../types/study";

interface CourseworkViewProps {
  state: StudyState;
  onUpdateTrackerLink: (link: string) => void;
  onOpenPptxModal: () => void;
  onNavigate: (hash: string) => void;
}

// Optional: paste your Apps Script /exec URL here so students can open ?k=KEY directly
const TRACKER_SCRIPT_URL: string = "";

const APPS_SCRIPT_REGEX =
  /^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec\?(k|id)=[\w-]+/;

function resolveTrackerUrl(input: string): string {
  const s = (input || "").trim();
  if (!s) return "";
  if (APPS_SCRIPT_REGEX.test(s)) return s;
  if (/^https?:\/\//i.test(s)) return s;
  if (/^[A-Za-z0-9_-]{12,}$/.test(s) && TRACKER_SCRIPT_URL) {
    const sep = TRACKER_SCRIPT_URL.includes("?") ? "&" : "?";
    return `${TRACKER_SCRIPT_URL}${sep}k=${encodeURIComponent(s)}`;
  }
  return "";
}

export function CourseworkView({
  state,
  onUpdateTrackerLink,
  onOpenPptxModal,
  onNavigate,
}: CourseworkViewProps) {
  const [inputVal, setInputVal] = useState(state.trackerLink);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<TrackerResponse | null>(null);

  const fetchTracker = useCallback(async (rawLink: string) => {
    const baseUrl = resolveTrackerUrl(rawLink);
    if (!baseUrl) {
      setData(null);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const jsonUrl = `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}mode=json`;
      const res = await fetch(jsonUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as TrackerResponse;
      if (json.ok === false || json.error) {
        setError(json.error || "Could not load tracker.");
        setData(null);
      } else {
        setData(json);
      }
    } catch {
      setError(
        "Could not load live JSON from Google Sheets. Make sure your Apps Script deployment is updated (Deploy → Manage deployments → New version), or click Open Full Page to view it directly."
      );
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setInputVal(state.trackerLink);
    if (state.trackerLink) {
      fetchTracker(state.trackerLink);
    }
  }, [state.trackerLink, fetchTracker]);

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputVal.trim();
    if (!cleaned) {
      setError("Paste the full https://script.google.com/.../exec?k=... link from your teacher.");
      return;
    }
    if (!resolveTrackerUrl(cleaned)) {
      setError(
        "That doesn't look like a valid tracker link. Paste the whole https://script.google.com/.../exec?k=... URL."
      );
      return;
    }
    setError("");
    onUpdateTrackerLink(cleaned);
  };

  const handleDisconnect = () => {
    setInputVal("");
    setData(null);
    setError("");
    onUpdateTrackerLink("");
  };

  const lessonsDone = LESSONS.filter((l) => state.done[l.id]).length;
  const videosDone = Object.keys(VIDEOS).filter((k) => state.vid[k]).length;
  const quizCorrect = QUIZ_QUESTIONS.filter((q, i) => state.quiz[i] === q.ans).length;
  const linkedDecks = Object.keys(state.pptx).length;
  const directUrl = resolveTrackerUrl(state.trackerLink);
  const firstName = data?.studentName ? String(data.studentName).split(" ")[0] : "Student";

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-mono font-medium text-teal-700 dark:text-teal-400">
            Sandringham College · Live Student Coursework Tracker
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1">
            {data ? `Hi ${firstName} — My Coursework Tracker` : "My Coursework Tracker"}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Paste the private tracker link sent by your teacher to view live task completion,
            overdue items, and days late right here. Private to you — do not share your link.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPptxModal}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap self-start md:self-auto"
        >
          <Presentation className="w-4 h-4 text-teal-700 dark:text-teal-400" />
          Class Slides ({linkedDecks} linked)
        </button>
      </header>

      {/* Live Coursework Tracker Connection */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
              Live Google Sheets Tracker
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Saved locally in your browser so your tasks load automatically next time you visit.
            </p>
          </div>
          {directUrl && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => fetchTracker(state.trackerLink)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </button>
              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-teal-700 dark:text-teal-400 bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/60 rounded-lg transition-colors whitespace-nowrap"
              >
                Open Full Page
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleDisconnect}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors whitespace-nowrap"
              >
                <Unlink className="w-3.5 h-3.5" />
                Forget Link
              </button>
            </div>
          )}
        </div>

        <form onSubmit={handleConnect} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Link2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="url"
              autoComplete="off"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="https://script.google.com/macros/s/.../exec?k=..."
              aria-label="Your private tracker link"
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {loading ? "Loading..." : "Save & Show Here"}
          </button>
        </form>

        {error && (
          <p className="text-sm text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        {/* Live Student Task Tables (matches exact Apps Script JSON structure) */}
        {data && (
          <div className="space-y-6 pt-2">
            {(data.sections || []).length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No coursework tasks published yet.
              </p>
            ) : (
              (data.sections || []).map((sec, sIdx) => {
                const sectionTitle =
                  sec.tabName || sec.title || sec.name || `Section ${sIdx + 1}`;
                const overdueVal = sec.over ?? sec.overdueCount ?? 0;
                const hasOverdue = Number(overdueVal) > 0;

                return (
                  <div
                    key={sIdx}
                    className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
                  >
                    <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {sectionTitle}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {sec.rem !== undefined && <span>Remaining: {sec.rem}</span>}
                        <span
                          className={
                            hasOverdue
                              ? "font-semibold text-rose-700 dark:text-rose-400"
                              : ""
                          }
                        >
                          Overdue: {overdueVal}
                        </span>
                        {sec.avgLate !== undefined && (
                          <span>Avg Days Late: {sec.avgLate}</span>
                        )}
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                            <th className="py-2.5 px-4 font-medium">Task</th>
                            <th className="py-2.5 px-4 font-medium">Due</th>
                            <th className="py-2.5 px-4 font-medium">Days Late</th>
                            <th className="py-2.5 px-4 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {(sec.tasks || []).map((task, tIdx) => (
                            <tr
                              key={tIdx}
                              className={
                                task.isDone
                                  ? "bg-emerald-50/40 dark:bg-emerald-950/20"
                                  : task.isOver
                                  ? "bg-rose-50/50 dark:bg-rose-950/25"
                                  : ""
                              }
                            >
                              <td className="py-2.5 px-4 text-slate-900 dark:text-slate-100">
                                <p className="font-medium">{task.name || task.title}</p>
                                {task.q && (
                                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    {task.q}
                                  </p>
                                )}
                              </td>
                              <td className="py-2.5 px-4 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap tabular-nums">
                                {task.dueStr || "—"}
                              </td>
                              <td className="py-2.5 px-4 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap tabular-nums">
                                {task.lateLabel || "—"}
                              </td>
                              <td className="py-2.5 px-4 whitespace-nowrap">
                                {task.isDone ? (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                    <CheckCircle2 className="w-4 h-4" />
                                    Done {task.compStr ? `(${task.compStr})` : ""}
                                  </span>
                                ) : task.isOver ? (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400">
                                    <AlertTriangle className="w-4 h-4" />
                                    Overdue
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                                    <Clock className="w-4 h-4" />
                                    Not Due Yet
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </section>

      {/* Local Hub Study Mastery Overview */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Lessons Completed</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {lessonsDone}
            <span className="text-sm font-normal text-slate-400"> / {LESSONS.length}</span>
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Videos Watched</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {videosDone}
            <span className="text-sm font-normal text-slate-400">
              {" "}
              / {Object.keys(VIDEOS).length}
            </span>
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Quiz Mastery</p>
          <p className="mt-1 font-mono text-2xl font-bold text-teal-700 dark:text-teal-400 tabular-nums">
            {quizCorrect}
            <span className="text-sm font-normal text-slate-400">
              {" "}
              / {QUIZ_QUESTIONS.length}
            </span>
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Slide Decks Attached</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {linkedDecks}
            <span className="text-sm font-normal text-slate-400"> decks</span>
          </p>
        </div>
      </section>

      {/* Lesson Completion Checklist Quick Table */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-slate-950 dark:text-white">
            Lesson-by-Lesson Checklist
          </h2>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {lessonsDone} / {LESSONS.length} completed
          </span>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {LESSONS.map((l) => {
            const done = !!state.done[l.id];
            const scDone = l.sc.filter((_, i) => state.sc[`${l.id}_${i}`]).length;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onNavigate(`#lesson-${l.num}`)}
                className="w-full px-6 py-3 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                    L{l.num}
                  </span>
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                    {l.title}
                  </span>
                </div>
                <div className="flex items-center gap-4 shrink-0 text-xs font-mono tabular-nums">
                  <span className="text-slate-500 dark:text-slate-400 hidden sm:inline">
                    {scDone}/{l.sc.length} criteria
                  </span>
                  <span
                    className={
                      done
                        ? "font-semibold text-emerald-700 dark:text-emerald-400"
                        : "text-slate-400"
                    }
                  >
                    {done ? "Completed" : "In progress"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
