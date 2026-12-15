import { ArrowUpRight } from "lucide-react";
import { LAB_DEFINITIONS, type LabId } from "../data/curriculum";
import { SavCubeLab } from "./labs/SavCubeLab";
import { TonicityLab } from "./labs/TonicityLab";
import { TransportSorterLab } from "./labs/TransportSorterLab";
import { BacterialGrowthLab } from "./labs/BacterialGrowthLab";
import { MitosisDurationLab } from "./labs/MitosisDurationLab";
import { StemEthicsLab } from "./labs/StemEthicsLab";
import { VocabMatchLab } from "./labs/VocabMatchLab";

interface LabsViewProps {
  activeLab: LabId;
  onSelectLab: (labId: LabId) => void;
  onNavigate: (hash: string) => void;
}

export function LabsView({ activeLab, onSelectLab, onNavigate }: LabsViewProps) {
  const current = LAB_DEFINITIONS.find((l) => l.id === activeLab) || LAB_DEFINITIONS[0];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-mono font-medium text-teal-700 dark:text-teal-400">
            Unit 1 AOS 1 · Interactive Biology Simulations
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1">
            Interactive Lab Workbench
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
            Manipulate biological variables, observe live cell and population models, and connect
            practical measurements directly to VCE Study Design concepts.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate(`#lesson-${current.lessonNum}`)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-teal-800 dark:text-teal-300 bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/60 dark:hover:bg-teal-950 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          Study Lesson {current.lessonNum} Notes
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </header>

      {/* Lab Selector Tabs */}
      <nav aria-label="Select biology simulation" className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="inline-flex sm:flex sm:flex-wrap items-center gap-2 pb-1">
          {LAB_DEFINITIONS.map((lab) => {
            const selected = lab.id === current.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => onSelectLab(lab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  selected
                    ? "bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600"
                    : "bg-white text-slate-700 border-slate-200 hover:border-teal-500/60 hover:text-slate-950 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:border-teal-500/50"
                }`}
              >
                <span className="font-mono opacity-70">{lab.num}.</span>
                <span>{lab.title}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Lab Title & Summary */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {current.num}. {current.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{current.summary}</p>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Part {current.part} · Lesson {current.lessonNum}
          </span>
        </div>

        {current.id === "sav" && <SavCubeLab />}
        {current.id === "tonicity" && <TonicityLab />}
        {current.id === "transport" && <TransportSorterLab />}
        {current.id === "bacteria" && <BacterialGrowthLab />}
        {current.id === "mitosis" && <MitosisDurationLab />}
        {current.id === "stem-ethics" && <StemEthicsLab />}
        {current.id === "vocab" && <VocabMatchLab />}
      </div>
    </div>
  );
}
