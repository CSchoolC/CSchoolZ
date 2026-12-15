import { useState, useEffect, useCallback, useMemo } from "react";
import { LAB_DEFINITIONS, LESSONS, type LabId } from "./data/curriculum";
import {
  loadStudyState,
  saveStudyState,
  type AppRoute,
  type StudyState,
} from "./types/study";
import { TopNav } from "./components/TopNav";
import { HomeView } from "./components/HomeView";
import { LessonView } from "./components/LessonView";
import { LabsView } from "./components/LabsView";
import { QuizView } from "./components/QuizView";
import { CourseworkView } from "./components/CourseworkView";
import { PptxModal } from "./components/PptxModal";

const VALID_LAB_IDS = new Set<string>(LAB_DEFINITIONS.map((l) => l.id));

function parseHash(hash: string): AppRoute {
  const clean = (hash || "").trim();
  const lessonMatch = clean.match(/^#lesson-(\d{1,2})$/i);
  if (lessonMatch) {
    const num = lessonMatch[1].padStart(2, "0");
    if (LESSONS.some((l) => l.num === num)) {
      return { view: "lesson", lessonNum: num };
    }
  }

  if (clean === "#labs" || clean.startsWith("#labs/")) {
    const sub = clean.slice(6);
    const labId: LabId = VALID_LAB_IDS.has(sub) ? (sub as LabId) : "sav";
    return { view: "labs", labId };
  }

  if (clean === "#quiz") return { view: "quiz" };
  if (clean === "#coursework") return { view: "coursework" };
  return { view: "home" };
}

export default function App() {
  const [state, setState] = useState<StudyState>(() => {
    const initial = loadStudyState();
    // Preserve ?k=KEY tracker parameter on visit if provided
    try {
      const k = new URLSearchParams(window.location.search).get("k")?.trim();
      if (k) {
        initial.trackerLink = k;
      }
    } catch {
      // Ignore URLSearchParams errors
    }
    return initial;
  });

  const [route, setRoute] = useState<AppRoute>(() => {
    if (window.location.hash) return parseHash(window.location.hash);
    try {
      const k = new URLSearchParams(window.location.search).get("k")?.trim();
      if (k) return { view: "coursework" };
    } catch {
      // Ignore URLSearchParams errors
    }
    return { view: "home" };
  });
  const [pptxOpen, setPptxOpen] = useState(false);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.theme === "dark");
  }, [state.theme]);

  // Persist StudyState to localStorage
  useEffect(() => {
    saveStudyState(state);
  }, [state]);

  // Listen to browser hashchange for back/forward navigation and direct #lesson-01 deep links
  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHash(window.location.hash);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Track last visited lesson
  useEffect(() => {
    if (route.view === "lesson" && route.lessonNum !== state.lastLesson) {
      setState((prev) => ({ ...prev, lastLesson: route.lessonNum }));
    }
  }, [route, state.lastLesson]);

  const navigate = useCallback((hash: string) => {
    if (!hash) {
      window.history.pushState(null, "", window.location.pathname + window.location.search);
      setRoute({ view: "home" });
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      return;
    }
    if (window.location.hash === hash) {
      setRoute(parseHash(hash));
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    } else {
      window.location.hash = hash;
    }
  }, []);

  const nextLessonNum = useMemo(() => {
    const firstIncomplete = LESSONS.find((l) => !state.done[l.id]);
    return firstIncomplete ? firstIncomplete.num : state.lastLesson || "01";
  }, [state.done, state.lastLesson]);

  const toggleDone = useCallback((lessonId: number) => {
    setState((prev) => ({
      ...prev,
      done: { ...prev.done, [lessonId]: !prev.done[lessonId] },
    }));
  }, []);

  const toggleSC = useCallback((lessonId: number, idx: number) => {
    const key = `${lessonId}_${idx}`;
    setState((prev) => ({
      ...prev,
      sc: { ...prev.sc, [key]: !prev.sc[key] },
    }));
  }, []);

  const toggleVid = useCallback((vidKey: string) => {
    setState((prev) => ({
      ...prev,
      vid: { ...prev.vid, [vidKey]: !prev.vid[vidKey] },
    }));
  }, []);

  const answerQuiz = useCallback((qIdx: number, optIdx: number) => {
    setState((prev) => ({
      ...prev,
      quiz: { ...prev.quiz, [qIdx]: optIdx },
    }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState((prev) => ({ ...prev, quiz: {} }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }));
  }, []);

  const savePptx = useCallback((links: Record<string, string>) => {
    setState((prev) => ({ ...prev, pptx: links }));
  }, []);

  const updateTrackerLink = useCallback((link: string) => {
    setState((prev) => ({ ...prev, trackerLink: link }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <TopNav route={route} nextLessonNum={nextLessonNum} onNavigate={navigate} />

      <main className="flex-1">
        {route.view === "home" && (
          <HomeView
            state={state}
            nextLessonNum={nextLessonNum}
            onOpenLesson={(num) => navigate(`#lesson-${num}`)}
            onNavigate={navigate}
            onToggleDone={toggleDone}
            onToggleTheme={toggleTheme}
            onOpenPptxModal={() => setPptxOpen(true)}
          />
        )}

        {route.view === "lesson" && (
          <LessonView
            lessonNum={route.lessonNum}
            state={state}
            onSelectLesson={(num) => navigate(`#lesson-${num}`)}
            onNavigate={navigate}
            onToggleDone={toggleDone}
            onToggleSC={toggleSC}
            onToggleVid={toggleVid}
            onToggleTheme={toggleTheme}
            onOpenPptxModal={() => setPptxOpen(true)}
          />
        )}

        {route.view === "labs" && (
          <LabsView
            activeLab={route.labId}
            onSelectLab={(id) => navigate(`#labs/${id}`)}
            onNavigate={navigate}
          />
        )}

        {route.view === "quiz" && (
          <QuizView answers={state.quiz} onAnswer={answerQuiz} onReset={resetQuiz} />
        )}

        {route.view === "coursework" && (
          <CourseworkView
            state={state}
            onUpdateTrackerLink={updateTrackerLink}
            onOpenPptxModal={() => setPptxOpen(true)}
            onNavigate={navigate}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            Sandringham College · Year 11 VCE Biology — Unit 1 AOS 1:{" "}
            <span className="italic">How Do Cells Function?</span>
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate("")}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            >
              Curriculum
            </button>
            <button
              type="button"
              onClick={() => navigate("#labs/sav")}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            >
              Interactive Labs
            </button>
            <button
              type="button"
              onClick={() => navigate("#quiz")}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            >
              Practice Quiz
            </button>
            <button
              type="button"
              onClick={() => setPptxOpen(true)}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            >
              Slide Links
            </button>
          </div>
        </div>
      </footer>

      <PptxModal
        open={pptxOpen}
        pptxLinks={state.pptx}
        onSave={savePptx}
        onClose={() => setPptxOpen(false)}
      />
    </div>
  );
}
