import type { LabId } from "../data/curriculum";

export interface StudyState {
  done: Record<number, boolean>;
  sc: Record<string, boolean>;
  vid: Record<string, boolean>;
  quiz: Record<number, number>;
  pptx: Record<string, string>;
  trackerLink: string;
  lastLesson: string;
  theme: "light" | "dark";
}

export type AppRoute =
  | { view: "home" }
  | { view: "lesson"; lessonNum: string }
  | { view: "labs"; labId: LabId }
  | { view: "quiz" }
  | { view: "coursework" };

export interface TrackerTask {
  name?: string;
  title?: string;
  q?: string;
  dueStr?: string;
  lateLabel?: string;
  compStr?: string;
  isDone?: boolean;
  isOver?: boolean;
}

export interface TrackerSection {
  tabName?: string;
  title?: string;
  name?: string;
  rem?: number | string;
  over?: number | string;
  avgLate?: number | string;
  doneCount?: number;
  totalCount?: number;
  overdueCount?: number;
  tasks?: TrackerTask[];
}

export interface TrackerResponse {
  ok?: boolean;
  studentName?: string;
  updated?: string;
  error?: string;
  sections?: TrackerSection[];
}

export const STORAGE_KEY = "sandy_vce_bio_u1aos1_v3";

export const DEFAULT_STUDY_STATE: StudyState = {
  done: {},
  sc: {},
  vid: {},
  quiz: {},
  pptx: {},
  trackerLink: "",
  lastLesson: "01",
  theme: "light",
};

export function loadStudyState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STUDY_STATE };
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      done: parsed.done && typeof parsed.done === "object" ? parsed.done : {},
      sc: parsed.sc && typeof parsed.sc === "object" ? parsed.sc : {},
      vid: parsed.vid && typeof parsed.vid === "object" ? parsed.vid : {},
      quiz: parsed.quiz && typeof parsed.quiz === "object" ? parsed.quiz : {},
      pptx: parsed.pptx && typeof parsed.pptx === "object" ? parsed.pptx : {},
      trackerLink: typeof parsed.trackerLink === "string" ? parsed.trackerLink : "",
      lastLesson: typeof parsed.lastLesson === "string" ? parsed.lastLesson : "01",
      theme: parsed.theme === "dark" ? "dark" : "light",
    };
  } catch {
    return { ...DEFAULT_STUDY_STATE };
  }
}

export function saveStudyState(state: StudyState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}
