import { useState } from "react";

type GrowthPhase = "lag" | "log" | "stat" | "death";

const PHASES: Record<
  GrowthPhase,
  {
    name: string;
    short: string;
    xRange: [number, number];
    summary: string;
    mechanism: string;
  }
> = {
  lag: {
    name: "1. Lag Phase",
    short: "Lag",
    xRange: [44, 110],
    summary: "Population remains steady while bacteria adapt to new conditions.",
    mechanism: "Cells synthesise enzymes and ribosomes needed for nutrient uptake; little division occurs yet.",
  },
  log: {
    name: "2. Log (Exponential) Phase",
    short: "Log",
    xRange: [110, 210],
    summary: "Rapid doubling by binary fission (N = N₀ × 2ⁿ) at maximum rate.",
    mechanism: "Abundant nutrients and minimal waste; antibiotics targeting cell wall synthesis are most effective here.",
  },
  stat: {
    name: "3. Stationary Phase",
    short: "Stationary",
    xRange: [210, 305],
    summary: "Population plateaus because cell division rate equals cell death rate.",
    mechanism: "Essential nutrients deplete and toxic metabolic wastes accumulate in the medium.",
  },
  death: {
    name: "4. Death (Decline) Phase",
    short: "Death",
    xRange: [305, 388],
    summary: "Net population falls because cell death rate exceeds division rate.",
    mechanism: "Severe nutrient exhaustion and toxic waste levels cause rapid cell lysis.",
  },
};

export function BacterialGrowthLab() {
  const [n0, setN0] = useState(1);
  const [genTime, setGenTime] = useState(30);
  const [hours, setHours] = useState(4);
  const [activePhase, setActivePhase] = useState<GrowthPhase>("log");

  const generations = Math.floor((hours * 60) / Math.max(1, genTime));
  const safeGens = Math.min(generations, 50);
  const finalCells = n0 * Math.pow(2, safeGens);

  const phaseInfo = PHASES[activePhase];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive Growth Curve Stage */}
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Bacterial Growth Curve (Log Population vs. Time)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Click any phase region on the graph to inspect cellular activity
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-400">
            {phaseInfo.name}
          </span>
        </div>

        <svg
          viewBox="0 0 410 215"
          className="w-full h-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
          role="img"
          aria-label="Interactive bacterial growth curve showing Lag, Log, Stationary, and Death phases"
        >
          {/* Clickable Phase Bands */}
          {(Object.keys(PHASES) as GrowthPhase[]).map((key) => {
            const p = PHASES[key];
            const isSelected = activePhase === key;
            return (
              <g
                key={key}
                onClick={() => setActivePhase(key)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={p.name}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActivePhase(key);
                }}
              >
                <rect
                  x={p.xRange[0]}
                  y={16}
                  width={p.xRange[1] - p.xRange[0]}
                  height={162}
                  className={
                    isSelected
                      ? "fill-teal-500/14 dark:fill-teal-400/15 transition-colors"
                      : "fill-transparent hover:fill-slate-100/70 dark:hover:fill-slate-800/40 transition-colors"
                  }
                />
                <text
                  x={(p.xRange[0] + p.xRange[1]) / 2}
                  y={32}
                  textAnchor="middle"
                  className={`text-[10px] font-mono font-semibold ${
                    isSelected
                      ? "fill-teal-700 dark:fill-teal-300"
                      : "fill-slate-400 dark:fill-slate-500"
                  }`}
                >
                  {p.short}
                </text>
              </g>
            );
          })}

          {/* Axes */}
          <line x1="44" y1="16" x2="44" y2="178" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <line x1="44" y1="178" x2="392" y2="178" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />

          {/* Axis Labels */}
          <text
            x="16"
            y="102"
            textAnchor="middle"
            transform="rotate(-90 16 102)"
            className="fill-slate-500 dark:fill-slate-400 text-[10px] font-sans"
          >
            Log₁₀ Viable Cells
          </text>
          <text
            x="218"
            y="202"
            textAnchor="middle"
            className="fill-slate-500 dark:fill-slate-400 text-[10px] font-sans"
          >
            Time
          </text>

          {/* Growth Curve Path */}
          <path
            d="M 48,158 L 106,156 C 122,155 130,140 156,98 C 178,62 192,48 214,48 L 302,48 C 322,48 336,68 384,136"
            fill="none"
            className="stroke-teal-600 dark:stroke-teal-400"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Vertical dividers */}
          {[110, 210, 305].map((x) => (
            <line
              key={x}
              x1={x}
              y1="16"
              x2={x}
              y2="178"
              strokeDasharray="3 4"
              className="stroke-slate-200 dark:stroke-slate-800"
            />
          ))}
        </svg>

        {/* Active Phase Explanation */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-1">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {phaseInfo.name}: <span className="font-normal text-slate-700 dark:text-slate-300">{phaseInfo.summary}</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {phaseInfo.mechanism}
          </p>
        </div>
      </div>

      {/* Binary Fission Calculator Deck */}
      <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Binary Fission Population Calculator
            </h3>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
              Formula: N = N₀ × 2ⁿ &nbsp;(where n = total min ÷ generation time)
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="bac-n0" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Start (N₀)
              </label>
              <input
                id="bac-n0"
                type="number"
                min={1}
                max={10000}
                value={n0}
                onChange={(e) => setN0(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bac-gen" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Gen (min)
              </label>
              <input
                id="bac-gen"
                type="number"
                min={5}
                max={240}
                value={genTime}
                onChange={(e) => setGenTime(Math.max(5, Number(e.target.value) || 20))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bac-hrs" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Time (h)
              </label>
              <input
                id="bac-hrs"
                type="number"
                min={0}
                max={24}
                step={0.5}
                value={hours}
                onChange={(e) => setHours(Math.max(0, Math.min(24, Number(e.target.value) || 0)))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          {/* Calculated Output */}
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              <span>{hours * 60} min ÷ {genTime} min</span>
              <span>n = {generations} generations</span>
            </div>
            <p className="font-mono text-2xl font-bold text-teal-700 dark:text-teal-400 tabular-nums break-all">
              {generations > 50
                ? `${n0} × 2^${generations}`
                : finalCells.toLocaleString()}{" "}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400">cells</span>
            </p>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              {n0} × 2^{generations}
            </p>
          </div>

          {/* Phase Selector Buttons */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Inspect Growth Curve Phase
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(PHASES) as GrowthPhase[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePhase(key)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors ${
                    activePhase === key
                      ? "bg-teal-700 text-white border-teal-700 dark:bg-teal-600 dark:border-teal-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
                  }`}
                >
                  {PHASES[key].name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
          Lesson 11 Benchmark: 1 bacterium dividing every 30 min for 4 h produces 8 generations → 256 identical clones.
        </p>
      </div>
    </div>
  );
}
