import { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  Circle,
  ArrowRight,
  SlidersHorizontal,
  Moon,
  Sun,
  Presentation,
  FlaskConical,
} from "lucide-react";
import { LESSONS, QUIZ_QUESTIONS, VIDEOS, type Lesson } from "../data/curriculum";
import type { StudyState } from "../types/study";
import { SafeImage } from "./SafeImage";

interface HomeViewProps {
  state: StudyState;
  nextLessonNum: string;
  onOpenLesson: (lessonNum: string) => void;
  onNavigate: (hash: string) => void;
  onToggleDone: (lessonId: number) => void;
  onToggleTheme: () => void;
  onOpenPptxModal: () => void;
}

type FilterMode = "all" | "partA" | "partB" | "prac";

export function HomeView({
  state,
  nextLessonNum,
  onOpenLesson,
  onNavigate,
  onToggleDone,
  onToggleTheme,
  onOpenPptxModal,
}: HomeViewProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");

  const stats = useMemo(() => {
    const lessonsDone = LESSONS.filter((l) => state.done[l.id]).length;
    const totalCriteria = LESSONS.reduce((sum, l) => sum + l.sc.length, 0);
    const checkedCriteria = LESSONS.reduce(
      (sum, l) => sum + l.sc.filter((_, idx) => state.sc[`${l.id}_${idx}`]).length,
      0
    );
    const videosWatched = Object.keys(VIDEOS).filter((k) => state.vid[k]).length;
    const quizCorrect = QUIZ_QUESTIONS.filter((q, idx) => state.quiz[idx] === q.ans).length;
    const overallPct = Math.round(
      ((lessonsDone + videosWatched + Object.keys(state.quiz).length) /
        (LESSONS.length + Object.keys(VIDEOS).length + QUIZ_QUESTIONS.length)) *
        100
    );
    return {
      lessonsDone,
      totalCriteria,
      checkedCriteria,
      videosWatched,
      quizCorrect,
      overallPct,
    };
  }, [state]);

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LESSONS.filter((l) => {
      if (filter === "partA" && l.part !== "A") return false;
      if (filter === "partB" && l.part !== "B") return false;
      if (filter === "prac" && !l.prac) return false;
      if (!q) return true;
      const haystack = [
        `lesson ${l.num}`,
        l.title,
        l.sd,
        l.li,
        l.hw,
        ...l.sc,
        ...l.concepts.flatMap((c) => [c.h, ...c.b]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, filter]);

  const partALessons = filteredLessons.filter((l) => l.part === "A");
  const partBLessons = filteredLessons.filter((l) => l.part === "B");

  const renderLessonCard = (lesson: Lesson) => {
    const isDone = !!state.done[lesson.id];
    const scChecked = lesson.sc.filter((_, idx) => state.sc[`${lesson.id}_${idx}`]).length;
    const hasLab = lesson.web.some((w) => w.u.startsWith("#labs"));

    return (
      <article
        key={lesson.id}
        className="group relative flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-teal-500/60 dark:hover:border-teal-500/50 transition-colors"
      >
        <div>
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums min-w-0">
              <span className="font-semibold text-teal-700 dark:text-teal-400">
                Lesson {lesson.num}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate font-sans">{lesson.dur}</span>
              {lesson.prac && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans font-medium text-slate-700 dark:text-slate-300">
                    Practical
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleDone(lesson.id);
              }}
              aria-label={
                isDone
                  ? `Mark Lesson ${lesson.num} incomplete`
                  : `Mark Lesson ${lesson.num} complete`
              }
              title={isDone ? "Completed — click to undo" : "Mark lesson complete"}
              className={`w-9 h-9 -mr-1.5 -mt-1.5 inline-flex items-center justify-center rounded-lg transition-colors shrink-0 ${
                isDone
                  ? "text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                  : "text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-500 dark:hover:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <Circle className="w-5 h-5" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenLesson(lesson.num)}
            className="text-left block w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 rounded"
          >
            <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
              {lesson.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
              {lesson.sd}
            </p>
          </button>
        </div>

        <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              {scChecked}/{lesson.sc.length} criteria
            </span>
            {hasLab && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-teal-700 dark:text-teal-400 font-medium">
                  Includes lab
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenLesson(lesson.num)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors whitespace-nowrap shrink-0"
          >
            Study lesson
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10">
          <div>
            <p className="text-sm font-medium text-teal-700 dark:text-teal-400 mb-3">
              Sandringham College · Year 11 VCE Biology · Unit 1 Area of Study 1
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-slate-950 dark:text-white max-w-xl">
              How do cells function?
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              Structured VCE curriculum notes, embedded review videos, interactive cell biology
              simulations, and 25 exam-style practice questions across 18 sequenced lessons.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {/* Progress Strip */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
                <span>Unit 1 AOS 1 Progress</span>
                <span className="font-mono text-slate-900 dark:text-slate-200">
                  {stats.lessonsDone}/{LESSONS.length} lessons · {stats.checkedCriteria}/
                  {stats.totalCriteria} criteria · {stats.overallPct}%
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-600 dark:bg-teal-400 rounded-full transition-all duration-300"
                  style={{ width: `${stats.overallPct}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenLesson(nextLessonNum)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap"
              >
                {stats.lessonsDone > 0
                  ? `Continue Lesson ${nextLessonNum}`
                  : `Start Lesson ${nextLessonNum}`}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("#labs/sav")}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
              >
                <FlaskConical className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                Open Interactive Labs
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[260px] lg:min-h-0">
          <SafeImage
            src="/src/assets/images/hero_cell_microscopy_1797298388740.jpg"
            alt="Scientific cross-section illustration of a eukaryotic cell showing nucleus, mitochondria, Golgi apparatus, and phospholipid plasma membrane"
            caption="Eukaryotic cellular ultrastructure — Part A & Part B Unit 1 Reference"
            fallbackLabel="Eukaryotic Cellular Ultrastructure"
            className="w-full h-full rounded-2xl border border-slate-200 dark:border-slate-800"
          />
        </div>
      </section>

      {/* Compact Metrics Row Below Hero Split */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onOpenLesson(nextLessonNum)}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 hover:border-teal-500/60 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Lessons Completed
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
            {stats.lessonsDone}
            <span className="text-sm font-normal text-slate-400"> / {LESSONS.length}</span>
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("#labs/sav")}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 hover:border-teal-500/60 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Interactive Labs
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
            7
            <span className="text-sm font-normal text-slate-400"> visual simulators</span>
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("#quiz")}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 hover:border-teal-500/60 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Practice Quiz Score
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
            {stats.quizCorrect}
            <span className="text-sm font-normal text-slate-400">
              {" "}
              / {QUIZ_QUESTIONS.length}
            </span>
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("#coursework")}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 hover:border-teal-500/60 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            My Coursework Tracker
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-teal-700 dark:text-teal-400">
            {state.trackerLink ? "Connected · View tasks" : "Paste your link →"}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {stats.videosWatched}/{Object.keys(VIDEOS).length} review videos watched
          </p>
        </button>
      </section>

      {/* Curriculum Search & Filter Toolbar */}
      <section
        aria-label="Filter curriculum lessons"
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800"
      >
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search osmosis, mitosis, p53, iPSCs, beetroot..."
            aria-label="Search curriculum lessons"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Lesson category filter"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-lg"
          >
            {(
              [
                { id: "all", label: "All (18)" },
                { id: "partA", label: "Part A (10)" },
                { id: "partB", label: "Part B (8)" },
                { id: "prac", label: "Practicals (7)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenPptxModal}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Presentation className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            Slide Links
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            {state.theme === "dark" ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                Light
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-slate-600" />
                Dark
              </>
            )}
          </button>
        </div>
      </section>

      {/* Empty Search State */}
      {filteredLessons.length === 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center">
          <SlidersHorizontal className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            No lessons match "{query}"
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Try searching for a biological term like osmosis, mitochondria, mitosis, or p53.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 rounded-lg hover:bg-teal-100 dark:hover:bg-teal-950 transition-colors"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Part A Curriculum Section */}
      {partALessons.length > 0 && (
        <section aria-labelledby="part-a-heading" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-mono font-medium text-teal-700 dark:text-teal-400">
                Part A · Lessons 01–10
              </p>
              <h2
                id="part-a-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1"
              >
                Cellular Structure, Organelles &amp; Plasma Membrane
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
                Cell size and SA:V limits, prokaryotic versus eukaryotic ultrastructure, fluid
                mosaic membrane properties, passive and active transport, and key science skills.
              </p>
            </div>
            <div className="lg:col-span-4 h-36 sm:h-40">
              <SafeImage
                src="/src/assets/images/part_a_membrane_art_1797298390780.jpg"
                alt="Fluid mosaic phospholipid bilayer plasma membrane with transmembrane channel proteins"
                fallbackLabel="Plasma Membrane Bilayer"
                className="w-full h-full rounded-xl border border-slate-200 dark:border-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partALessons.map(renderLessonCard)}
          </div>
        </section>
      )}

      {/* Part B Curriculum Section */}
      {partBLessons.length > 0 && (
        <section
          aria-labelledby="part-b-heading"
          className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-mono font-medium text-teal-700 dark:text-teal-400">
                Part B · Lessons 11–18
              </p>
              <h2
                id="part-b-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1"
              >
                Cell Cycle, Apoptosis, Cancer &amp; Stem Cells
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
                Prokaryotic binary fission, eukaryotic mitosis and cytokinesis, intrinsic and
                extrinsic apoptosis, checkpoint regulation, stem cell potency, and VCE bioethics.
              </p>
            </div>
            <div className="lg:col-span-4 h-36 sm:h-40">
              <SafeImage
                src="/src/assets/images/part_b_mitosis_art_1797298392865.jpg"
                alt="Eukaryotic cell undergoing mitotic anaphase with spindle fibres pulling chromatids apart"
                fallbackLabel="Mitotic Anaphase"
                className="w-full h-full rounded-xl border border-slate-200 dark:border-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partBLessons.map(renderLessonCard)}
          </div>
        </section>
      )}
    </div>
  );
}
