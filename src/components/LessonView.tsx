import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Play,
  Presentation,
  BookOpen,
  FlaskConical,
  List,
  X,
  Moon,
  Sun,
  Check,
} from "lucide-react";
import { LESSONS, VIDEOS } from "../data/curriculum";
import type { StudyState } from "../types/study";
import { RichText } from "./RichText";

interface LessonViewProps {
  lessonNum: string;
  state: StudyState;
  onSelectLesson: (lessonNum: string) => void;
  onNavigate: (hash: string) => void;
  onToggleDone: (lessonId: number) => void;
  onToggleSC: (lessonId: number, idx: number) => void;
  onToggleVid: (vidKey: string) => void;
  onToggleTheme: () => void;
  onOpenPptxModal: () => void;
}

export function LessonView({
  lessonNum,
  state,
  onSelectLesson,
  onNavigate,
  onToggleDone,
  onToggleSC,
  onToggleVid,
  onToggleTheme,
  onOpenPptxModal,
}: LessonViewProps) {
  const index = LESSONS.findIndex((l) => l.num === lessonNum);
  const lesson = LESSONS[index >= 0 ? index : 0];
  const prevLesson = index > 0 ? LESSONS[index - 1] : null;
  const nextLesson = index >= 0 && index < LESSONS.length - 1 ? LESSONS[index + 1] : null;

  const [showSolutions, setShowSolutions] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [openWatchQs, setOpenWatchQs] = useState<Record<number, boolean>>({});
  const [mobileRailOpen, setMobileRailOpen] = useState(false);

  // Reset per-lesson UI states when switching lessons
  useEffect(() => {
    setShowSolutions(false);
    setVideoPlaying(false);
    setOpenWatchQs({});
    setMobileRailOpen(false);
  }, [lesson.num]);

  const video = VIDEOS[lesson.vid];
  const isDone = !!state.done[lesson.id];
  const isVideoWatched = !!state.vid[lesson.vid];
  const pptxUrl = state.pptx[lesson.deck] || "";
  const checkedScCount = lesson.sc.filter((_, i) => state.sc[`${lesson.id}_${i}`]).length;
  const scPct = lesson.sc.length > 0 ? Math.round((checkedScCount / lesson.sc.length) * 100) : 0;

  const partALessons = LESSONS.filter((l) => l.part === "A");
  const partBLessons = LESSONS.filter((l) => l.part === "B");

  const renderRailList = () => (
    <div className="space-y-6">
      {(
        [
          { label: "Part A · Cell Structure", items: partALessons },
          { label: "Part B · Cell Cycle & Stem Cells", items: partBLessons },
        ] as const
      ).map((group) => (
        <div key={group.label}>
          <p className="px-3 mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {group.label}
          </p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = item.num === lesson.num;
              const completed = !!state.done[item.id];
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectLesson(item.num)}
                    className={`w-full flex items-start gap-2.5 px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                      active
                        ? "bg-teal-50 text-teal-900 font-semibold dark:bg-teal-950/70 dark:text-teal-200"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-100"
                    }`}
                  >
                    <span className="font-mono text-xs tabular-nums pt-0.5 shrink-0 text-slate-400 dark:text-slate-500">
                      {item.num}
                    </span>
                    <span className="flex-1 line-clamp-2 leading-snug">{item.title}</span>
                    {completed && (
                      <Check
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-label="Completed"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <div className="flex items-start gap-8">
        {/* Desktop Persistent Lesson Rail */}
        <aside
          aria-label="Unit 1 Lessons"
          className="hidden lg:block w-64 shrink-0 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2"
        >
          <div className="mb-4 pb-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate("")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-400 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All 18 Lessons
            </button>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {LESSONS.filter((l) => state.done[l.id]).length}/18
            </span>
          </div>
          {renderRailList()}
        </aside>

        {/* Mobile Lesson Switcher Drawer */}
        {mobileRailOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden bg-slate-950/60 backdrop-blur-xs flex"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileRailOpen(false);
            }}
          >
            <div className="w-80 max-w-[85vw] h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 p-4 overflow-y-auto">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-slate-800">
                <span className="font-display font-semibold text-slate-900 dark:text-white">
                  Unit 1 Lessons
                </span>
                <button
                  type="button"
                  onClick={() => setMobileRailOpen(false)}
                  aria-label="Close lesson list"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {renderRailList()}
            </div>
          </div>
        )}

        {/* Main Focused Lesson Workspace */}
        <article className="flex-1 min-w-0 space-y-8">
          {/* Top Utility Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileRailOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                <List className="w-4 h-4" />
                Lessons ({lesson.num}/18)
              </button>
              <button
                type="button"
                onClick={() => onNavigate("")}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Overview
              </button>
              <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>Part {lesson.part}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-teal-700 dark:text-teal-400 font-medium">
                  Lesson {lesson.num} of 18
                </span>
                <span aria-hidden="true">·</span>
                <span>{lesson.dur}</span>
                {lesson.prac && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      Practical / Case Study
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                {state.theme === "dark" ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    Light
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    Dark
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleDone(lesson.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  isDone
                    ? "bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                    : "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                }`}
              >
                {isDone ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Completed
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" />
                    Mark Complete
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Lesson Title & Study Design Header */}
          <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex lg:hidden items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
              <span>Part {lesson.part}</span>
              <span aria-hidden="true">·</span>
              <span>{lesson.dur}</span>
              {lesson.prac && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Practical / Case Study
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight leading-tight text-slate-950 dark:text-white">
              {lesson.num}. {lesson.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                VCE Study Design:{" "}
              </span>
              {lesson.sd}
            </p>

            {/* Clean Class Slides Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 min-w-0">
                <Presentation className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  Class Slides:
                </span>
                <span className="font-mono truncate">{lesson.deck}</span>
              </div>

              {pptxUrl ? (
                <a
                  href={pptxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                >
                  Open Slides
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenPptxModal}
                  className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                >
                  Attach slide link
                </button>
              )}
            </div>
          </header>

          {/* Two-Column Study Body */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            {/* Main Column: Learning Intention, Core Notes, Activities & Green Pen */}
            <div className="xl:col-span-7 space-y-8">
              {/* Learning Intention & Success Criteria */}
              <section
                aria-labelledby="li-heading"
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2
                    id="li-heading"
                    className="font-display text-lg font-semibold text-slate-950 dark:text-white"
                  >
                    Learning Intention &amp; Success Criteria
                  </h2>
                  <span className="font-mono text-xs font-medium text-teal-700 dark:text-teal-400 tabular-nums whitespace-nowrap">
                    {checkedScCount}/{lesson.sc.length} checked
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                  {lesson.li}
                </p>

                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-600 dark:bg-teal-400 transition-all duration-200"
                    style={{ width: `${scPct}%` }}
                  />
                </div>

                <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {lesson.sc.map((criterion, idx) => {
                    const checked = !!state.sc[`${lesson.id}_${idx}`];
                    return (
                      <li key={idx} className="py-2.5 first:pt-1 last:pb-0">
                        <label className="flex items-start gap-3 cursor-pointer group min-h-[36px]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleSC(lesson.id, idx)}
                            className="mt-1 w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-teal-600 focus:ring-teal-600 cursor-pointer shrink-0"
                          />
                          <span
                            className={`text-sm leading-relaxed transition-colors ${
                              checked
                                ? "text-slate-400 dark:text-slate-500 line-through"
                                : "text-slate-700 dark:text-slate-300 group-hover:text-slate-950 dark:group-hover:text-white"
                            }`}
                          >
                            {criterion}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Core Biology Notes */}
              <section
                aria-labelledby="notes-heading"
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6"
              >
                <h2
                  id="notes-heading"
                  className="font-display text-lg font-semibold text-slate-950 dark:text-white"
                >
                  Core Biology Notes
                </h2>

                <div className="divide-y divide-slate-200/80 dark:divide-slate-800 space-y-6">
                  {lesson.concepts.map((concept, idx) => (
                    <div key={idx} className={idx > 0 ? "pt-6" : ""}>
                      <h3 className="text-sm font-semibold text-teal-800 dark:text-teal-300 mb-3">
                        {concept.h}
                      </h3>
                      <ul className="space-y-2.5">
                        {concept.b.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600 mt-2.5 shrink-0"
                            />
                            <RichText text={bullet} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Classroom Activities & Green-Pen Model Answers */}
              <section
                aria-labelledby="activities-heading"
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5"
              >
                <h2
                  id="activities-heading"
                  className="font-display text-lg font-semibold text-slate-950 dark:text-white"
                >
                  Classroom Activities &amp; Model Answers
                </h2>

                <ol className="space-y-2.5">
                  {lesson.activities.map((activity, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1 tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <RichText text={activity} />
                    </li>
                  ))}
                </ol>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowSolutions((prev) => !prev)}
                    aria-expanded={showSolutions}
                    className="w-full flex items-center justify-between gap-3 py-2.5 px-4 rounded-lg bg-emerald-50/80 hover:bg-emerald-100/70 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 text-sm font-semibold transition-colors"
                  >
                    <span>Check &amp; Correct in Green Pen (Model Answers)</span>
                    {showSolutions ? (
                      <ChevronUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    )}
                  </button>

                  {showSolutions && (
                    <ul className="mt-4 space-y-3 px-2">
                      {lesson.sols.map((sol, idx) => (
                        <li
                          key={idx}
                          className="text-sm leading-relaxed text-emerald-950 dark:text-emerald-100"
                        >
                          <RichText text={sol} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            </div>

            {/* Right Companion Column: Video, Interactive Labs, Homework */}
            <div className="xl:col-span-5 space-y-6">
              {/* Embedded Video & Watch-For Questions */}
              {video && (
                <section
                  aria-labelledby="video-heading"
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
                >
                  <div className="aspect-video bg-slate-950 relative">
                    {videoPlaying ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                        title={video.t}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setVideoPlaying(true)}
                        className="group w-full h-full relative flex items-center justify-center bg-slate-900 text-left focus-visible:outline-2 focus-visible:outline-teal-400"
                        aria-label={`Play video: ${video.t}`}
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-75 group-hover:opacity-90 transition-opacity"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                        <span className="relative z-10 w-14 h-14 rounded-full bg-teal-600 group-hover:bg-teal-500 text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                        <div className="absolute inset-x-0 bottom-0 p-4 z-10">
                          <p className="text-xs font-medium text-teal-300">{video.ch}</p>
                          <p className="font-display text-sm font-semibold text-white mt-0.5">
                            {video.t}
                          </p>
                        </div>
                      </button>
                    )}
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2
                          id="video-heading"
                          className="font-display text-base font-semibold text-slate-950 dark:text-white"
                        >
                          {video.t}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {video.ch} · Watch-for comprehension check
                        </p>
                      </div>
                      <a
                        href={`https://www.youtube.com/watch?v=${video.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-400 whitespace-nowrap shrink-0"
                      >
                        YouTube
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {video.q.map(([question, answer], idx) => {
                        const isOpen = !!openWatchQs[idx];
                        return (
                          <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenWatchQs((prev) => ({ ...prev, [idx]: !prev[idx] }))
                              }
                              aria-expanded={isOpen}
                              className="w-full flex items-start justify-between gap-3 text-left text-sm text-slate-800 dark:text-slate-200 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
                            >
                              <span>
                                <span className="font-mono text-xs text-slate-400 mr-1.5">
                                  Q{idx + 1}.
                                </span>
                                {question}
                              </span>
                              {isOpen ? (
                                <ChevronUp className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
                              ) : (
                                <ChevronDown className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
                              )}
                            </button>
                            {isOpen && (
                              <p className="mt-2 pl-6 text-xs leading-relaxed text-teal-800 dark:text-teal-300 font-medium">
                                {answer}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onToggleVid(lesson.vid)}
                        className={`w-full inline-flex items-center justify-center gap-2 py-2 px-4 text-xs font-semibold rounded-lg border transition-colors ${
                          isVideoWatched
                            ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-300"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 dark:bg-slate-800/60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        }`}
                      >
                        {isVideoWatched ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            Video Watched
                          </>
                        ) : (
                          <>
                            <Circle className="w-4 h-4" />
                            Mark Video Watched
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </section>
              )}

              {/* Linked Interactive Labs & Websites */}
              {lesson.web.length > 0 && (
                <section
                  aria-labelledby="resources-heading"
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
                >
                  <h2
                    id="resources-heading"
                    className="font-display text-base font-semibold text-slate-950 dark:text-white"
                  >
                    Interactive Labs &amp; Resources
                  </h2>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {lesson.web.map((res, idx) => {
                      const isInternal = res.u.startsWith("#");
                      if (isInternal) {
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => onNavigate(res.u)}
                            className="w-full py-3 first:pt-1 last:pb-0 text-left group flex items-start justify-between gap-3"
                          >
                            <div className="space-y-0.5">
                              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                                {res.src}
                              </p>
                              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                                {res.t}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {res.d}
                              </p>
                            </div>
                            <FlaskConical className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-1" />
                          </button>
                        );
                      }
                      return (
                        <a
                          key={idx}
                          href={res.u}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 first:pt-1 last:pb-0 group flex items-start justify-between gap-3"
                        >
                          <div className="space-y-0.5">
                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                              {res.src}
                            </p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                              {res.t}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{res.d}</p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-teal-600 shrink-0 mt-1" />
                        </a>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Homework & Logbook */}
              <section
                aria-labelledby="hw-heading"
                className="bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2"
              >
                <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                  <BookOpen className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h2 id="hw-heading" className="font-display text-sm font-semibold">
                    Homework &amp; Edrolo Tasks
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {lesson.hw}
                </p>
              </section>
            </div>
          </div>

          {/* Prev / Next Lesson Footer */}
          <nav
            aria-label="Lesson sequence"
            className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevLesson ? (
              <button
                type="button"
                onClick={() => onSelectLesson(prevLesson.num)}
                className="group text-left p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Previous · Lesson {prevLesson.num}
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 line-clamp-1">
                  {prevLesson.title}
                </p>
              </button>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <button
                type="button"
                onClick={() => onSelectLesson(nextLesson.num)}
                className="group text-left sm:text-right p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 transition-colors"
              >
                <span className="inline-flex items-center sm:justify-end gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Next · Lesson {nextLesson.num}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 line-clamp-1">
                  {nextLesson.title}
                </p>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate("#quiz")}
                className="group text-left sm:text-right p-4 rounded-xl bg-teal-50/80 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 hover:border-teal-500 transition-colors"
              >
                <span className="inline-flex items-center sm:justify-end gap-1.5 text-xs font-medium text-teal-700 dark:text-teal-400">
                  Unit Complete · Next Step
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-teal-950 dark:text-teal-100">
                  Take the 25-Question AOS 1 Practice Quiz
                </p>
              </button>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}
