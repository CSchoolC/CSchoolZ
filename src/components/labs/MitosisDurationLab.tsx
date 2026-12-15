import { useState } from "react";

interface PhaseMeta {
  key: "interphase" | "prophase" | "metaphase" | "anaphase" | "telophase";
  label: string;
  color: string;
  stroke: string;
  description: string;
}

const PHASES: PhaseMeta[] = [
  {
    key: "interphase",
    label: "Interphase (G1, S, G2)",
    color: "bg-slate-500",
    stroke: "#64748b",
    description:
      "Cell grows (G1), replicates DNA into identical sister chromatids (S), and prepares spindle proteins (G2). Occupies ~90% of the 24 h cycle.",
  },
  {
    key: "prophase",
    label: "Prophase / Prometaphase",
    color: "bg-teal-600",
    stroke: "#0d9488",
    description:
      "Chromatin condenses into visible X-shaped chromosomes; nuclear envelope breaks down; spindle fibres attach to centromeres.",
  },
  {
    key: "metaphase",
    label: "Metaphase",
    color: "bg-sky-600",
    stroke: "#0284c7",
    description:
      "Chromosomes align single-file along the cell's equator (metaphase plate). M-checkpoint verifies spindle attachment.",
  },
  {
    key: "anaphase",
    label: "Anaphase",
    color: "bg-amber-500",
    stroke: "#d97706",
    description:
      "Spindle fibres shorten, splitting centromeres and pulling identical sister chromatids apart to opposite poles.",
  },
  {
    key: "telophase",
    label: "Telophase & Cytokinesis",
    color: "bg-emerald-600",
    stroke: "#059669",
    description:
      "Two nuclear envelopes reform and DNA decondenses. Animal cells pinch via a cleavage furrow; plant cells build a Golgi cell plate.",
  },
];

export function MitosisDurationLab() {
  const [counts, setCounts] = useState({
    interphase: 180,
    prophase: 10,
    metaphase: 5,
    anaphase: 3,
    telophase: 2,
  });
  const [cycleHours, setCycleHours] = useState(24);
  const [selectedPhase, setSelectedPhase] = useState<PhaseMeta["key"]>("interphase");

  const totalCells = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  const totalMinutes = cycleHours * 60;

  // Build SVG donut segments
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  const segments = PHASES.map((phase) => {
    const count = counts[phase.key];
    const frac = count / totalCells;
    const mins = Math.round(frac * totalMinutes);
    const dash = frac * circumference;
    const offset = -cumulative * circumference;
    cumulative += frac;
    return { ...phase, count, frac, mins, dash, offset };
  });

  const activeMeta = segments.find((s) => s.key === selectedPhase) || segments[0];

  const loadSample = () => {
    setCounts({ interphase: 180, prophase: 10, metaphase: 5, anaphase: 3, telophase: 2 });
    setCycleHours(24);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Proportional Cell Cycle Stage */}
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Proportional Cell Cycle Breakdown
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Duration = (cells in phase ÷ total cells) × {totalMinutes} min
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
            n = {totalCells} cells counted
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          {/* Donut Chart */}
          <div className="sm:col-span-5 flex justify-center">
            <svg
              viewBox="0 0 176 176"
              className="w-44 h-44"
              role="img"
              aria-label="Donut chart of cell cycle phase durations"
            >
              <g transform="rotate(-90 88 88)">
                {segments.map((seg) => (
                  <circle
                    key={seg.key}
                    cx="88"
                    cy="88"
                    r={radius}
                    fill="none"
                    stroke={seg.stroke}
                    strokeWidth={selectedPhase === seg.key ? 24 : 18}
                    strokeDasharray={`${seg.dash} ${circumference}`}
                    strokeDashoffset={seg.offset}
                    onClick={() => setSelectedPhase(seg.key)}
                    className="cursor-pointer transition-all duration-200"
                  />
                ))}
              </g>
              <text
                x="88"
                y="82"
                textAnchor="middle"
                className="fill-slate-900 dark:fill-white font-mono text-lg font-bold tabular-nums"
              >
                {activeMeta.mins >= 120
                  ? `${(activeMeta.mins / 60).toFixed(1)} h`
                  : `${activeMeta.mins} min`}
              </text>
              <text
                x="88"
                y="100"
                textAnchor="middle"
                className="fill-slate-500 dark:fill-slate-400 font-sans text-[10px]"
              >
                {(activeMeta.frac * 100).toFixed(1)}% of cycle
              </text>
            </svg>
          </div>

          {/* Phase Table */}
          <div className="sm:col-span-7 divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            {segments.map((seg) => {
              const active = seg.key === selectedPhase;
              return (
                <button
                  key={seg.key}
                  type="button"
                  onClick={() => setSelectedPhase(seg.key)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                    active
                      ? "bg-teal-50/80 dark:bg-teal-950/40"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium text-slate-800 dark:text-slate-200">
                    <span className={`w-2.5 h-2.5 rounded-xs shrink-0 ${seg.color}`} />
                    {seg.label}
                  </span>
                  <span className="font-mono text-xs text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
                    {seg.mins >= 120
                      ? `${(seg.mins / 60).toFixed(1)} h (${seg.mins} m)`
                      : `${seg.mins} min`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Phase Biology Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-1">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {activeMeta.label}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {activeMeta.description}
          </p>
        </div>
      </div>

      {/* Microscope Count Input Deck */}
      <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                ×400 Onion Root Tip Counts
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Enter observed cells per stage from your microscope field of view.
              </p>
            </div>
            <button
              type="button"
              onClick={loadSample}
              className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
            >
              Load 200-cell sample
            </button>
          </div>

          <div className="space-y-3">
            {PHASES.map((phase) => (
              <div key={phase.key} className="flex items-center justify-between gap-4">
                <label
                  htmlFor={`mit-${phase.key}`}
                  className="text-sm text-slate-700 dark:text-slate-300 font-medium"
                >
                  {phase.label}
                </label>
                <input
                  id={`mit-${phase.key}`}
                  type="number"
                  min={0}
                  max={5000}
                  value={counts[phase.key]}
                  onChange={(e) =>
                    setCounts((prev) => ({
                      ...prev,
                      [phase.key]: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-24 px-3 py-1.5 text-sm font-mono tabular-nums text-right rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
            ))}

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <label
                htmlFor="mit-cycle"
                className="text-sm text-slate-700 dark:text-slate-300 font-medium"
              >
                Total Cell Cycle (hours)
              </label>
              <input
                id="mit-cycle"
                type="number"
                min={1}
                max={120}
                value={cycleHours}
                onChange={(e) => setCycleHours(Math.max(1, Number(e.target.value) || 24))}
                className="w-24 px-3 py-1.5 text-sm font-mono tabular-nums text-right rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
          Mitotic index (dividing cells ÷ total cells):{" "}
          <span className="font-mono font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
            {(((totalCells - counts.interphase) / totalCells) * 100).toFixed(1)}%
          </span>
          . High mitotic indices occur in root meristems and fast-growing tumours.
        </p>
      </div>
    </div>
  );
}
