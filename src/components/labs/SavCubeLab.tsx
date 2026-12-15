import { useState } from "react";

export function SavCubeLab() {
  const [side, setSide] = useState(2);
  const [diffusionDepth, setDiffusionDepth] = useState(0.5);

  const surfaceArea = 6 * side * side;
  const volume = side * side * side;
  const ratio = surfaceArea / volume;

  // Unreached inner core side length after diffusion penetrates from all 6 faces
  const innerCoreSide = Math.max(0, side - 2 * diffusionDepth);
  const unreachedVol = innerCoreSide * innerCoreSide * innerCoreSide;
  const reachedPct = Math.round(((volume - unreachedVol) / volume) * 100);

  // Visual cross-section geometry (scaled relative to max 10 cm)
  const maxPx = 210;
  const cellPx = Math.max(36, (side / 10) * maxPx);
  const innerPx = side > 0 ? (innerCoreSide / side) * cellPx : 0;
  const offset = (maxPx - cellPx) / 2;
  const innerOffset = offset + (cellPx - innerPx) / 2;

  // SA:V curve points (s = 1..10)
  const chartW = 300;
  const chartH = 150;
  const padL = 34;
  const padR = 16;
  const padT = 14;
  const padB = 28;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const toX = (s: number) => padL + ((s - 1) / 9) * plotW;
  const toY = (r: number) => padT + (1 - r / 6.5) * plotH;

  const curvePath = Array.from({ length: 37 }, (_, i) => {
    const s = 1 + i * 0.25;
    const r = 6 / s;
    return `${i === 0 ? "M" : "L"}${toX(s).toFixed(1)},${toY(r).toFixed(1)}`;
  }).join(" ");

  const efficiencyState =
    ratio >= 3
      ? { label: "HIGH EFFICIENCY", tone: "text-emerald-700 dark:text-emerald-400" }
      : ratio >= 1.5
      ? { label: "MODERATE EXCHANGE", tone: "text-amber-700 dark:text-amber-400" }
      : { label: "DIFFUSION LIMITED", tone: "text-rose-700 dark:text-rose-400" };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive Visual Stage */}
      <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Agar Cube Diffusion Cross-Section
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Teal zone shows nutrients diffusing inward ({diffusionDepth.toFixed(1)} cm depth)
            </p>
          </div>
          <span className={`font-mono text-xs font-semibold ${efficiencyState.tone}`}>
            {efficiencyState.label}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* Scaled Cross-Section Cube SVG */}
          <div className="flex flex-col items-center">
            <svg
              viewBox={`0 0 ${maxPx + 30} ${maxPx + 30}`}
              className="w-52 h-52 overflow-visible"
              role="img"
              aria-label={`Cube cell cross-section with side ${side} cm and ${reachedPct}% diffusion coverage`}
            >
              {/* Subtle reference frame for 10 cm max */}
              <rect
                x="15"
                y="15"
                width={maxPx}
                height={maxPx}
                rx="6"
                fill="none"
                stroke="currentColor"
                strokeDasharray="4 4"
                className="text-slate-300 dark:text-slate-700"
              />
              {/* Outer cube (diffused/reached region) */}
              <rect
                x={15 + offset}
                y={15 + offset}
                width={cellPx}
                height={cellPx}
                rx="4"
                className="fill-teal-500/80 dark:fill-teal-500/75 stroke-teal-700 dark:stroke-teal-300 transition-all duration-200"
                strokeWidth="2"
              />
              {/* Unreached inner core */}
              {innerPx > 1 && (
                <rect
                  x={15 + innerOffset}
                  y={15 + innerOffset}
                  width={innerPx}
                  height={innerPx}
                  rx="2"
                  className="fill-slate-200 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600 transition-all duration-200"
                  strokeWidth="1.5"
                />
              )}
              {/* Dimension label */}
              <text
                x={15 + maxPx / 2}
                y={15 + offset + cellPx + 18}
                textAnchor="middle"
                className="fill-slate-700 dark:fill-slate-300 text-[12px] font-mono font-semibold"
              >
                {side} cm × {side} cm
              </text>
            </svg>
            <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400 mt-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-teal-500/80 inline-block" />
                Reached ({reachedPct}%)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-slate-300 dark:bg-slate-700 inline-block" />
                Starved Core ({100 - reachedPct}%)
              </span>
            </div>
          </div>

          {/* Live SA:V Mathematical Curve */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              SA:V Decay Curve (<span className="font-mono">SA:V = 6 / s</span>)
            </p>
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
              role="img"
              aria-label="Graph showing surface area to volume ratio dropping as cube side length increases"
            >
              {/* Grid lines */}
              {[1, 2, 3, 4, 5, 6].map((val) => (
                <g key={val}>
                  <line
                    x1={padL}
                    x2={chartW - padR}
                    y1={toY(val)}
                    y2={toY(val)}
                    className="stroke-slate-100 dark:stroke-slate-800"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 6}
                    y={toY(val) + 3}
                    textAnchor="end"
                    className="fill-slate-400 text-[9px] font-mono"
                  >
                    {val}:1
                  </text>
                </g>
              ))}
              {/* Axes */}
              <line
                x1={padL}
                y1={padT}
                x2={padL}
                y2={chartH - padB}
                className="stroke-slate-300 dark:stroke-slate-700"
              />
              <line
                x1={padL}
                y1={chartH - padB}
                x2={chartW - padR}
                y2={chartH - padB}
                className="stroke-slate-300 dark:stroke-slate-700"
              />
              {/* Curve */}
              <path
                d={curvePath}
                fill="none"
                className="stroke-teal-600 dark:stroke-teal-400"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Active point */}
              <line
                x1={toX(side)}
                y1={toY(ratio)}
                x2={toX(side)}
                y2={chartH - padB}
                strokeDasharray="3 3"
                className="stroke-teal-500/60"
              />
              <circle
                cx={toX(side)}
                cy={toY(ratio)}
                r="5.5"
                className="fill-teal-600 dark:fill-teal-400 stroke-white dark:stroke-slate-900"
                strokeWidth="2"
              />
              {/* X-axis labels */}
              {[1, 3, 5, 7, 10].map((s) => (
                <text
                  key={s}
                  x={toX(s)}
                  y={chartH - 10}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono"
                >
                  {s}cm
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Live Tabular Metrics */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Surface Area (6s²)</p>
            <p className="font-mono text-lg font-semibold text-slate-900 dark:text-white tabular-nums">
              {surfaceArea} <span className="text-xs font-normal text-slate-500">cm²</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Volume (s³)</p>
            <p className="font-mono text-lg font-semibold text-slate-900 dark:text-white tabular-nums">
              {volume} <span className="text-xs font-normal text-slate-500">cm³</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">SA:V Ratio</p>
            <p className="font-mono text-lg font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
              {ratio.toFixed(2)} : 1
            </p>
          </div>
        </div>
      </div>

      {/* Control & Concept Deck */}
      <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Simulation Parameters
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Adjust cube dimensions to test why cells stay microscopic or evolve folds.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="sav-side" className="font-medium text-slate-700 dark:text-slate-200">
                Cube Side Length (s)
              </label>
              <span className="font-mono font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                {side} cm
              </span>
            </div>
            <input
              id="sav-side"
              type="range"
              min={1}
              max={10}
              step={1}
              value={side}
              onChange={(e) => setSide(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>1 cm</span>
              <span>5 cm</span>
              <span>10 cm</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label
                htmlFor="sav-depth"
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                Diffusion Penetration Depth
              </label>
              <span className="font-mono font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                {diffusionDepth.toFixed(1)} cm
              </span>
            </div>
            <input
              id="sav-depth"
              type="range"
              min={0.2}
              max={2.0}
              step={0.1}
              value={diffusionDepth}
              onChange={(e) => setDiffusionDepth(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>0.2 cm</span>
              <span>1.0 cm</span>
              <span>2.0 cm</span>
            </div>
          </div>

          {/* Quick Exam Presets */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              VCE Exam Benchmark Cubes
            </p>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 6].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSide(preset)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-colors ${
                    side === preset
                      ? "bg-teal-700 text-white border-teal-700 dark:bg-teal-600 dark:border-teal-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
                  }`}
                >
                  {preset} cm ({(6 / preset).toFixed(preset === 4 ? 1 : 0)}:1)
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            VCE Key Takeaway
          </p>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            As side length increases, volume (<span className="font-mono">s³</span>) grows faster
            than surface area (<span className="font-mono">6s²</span>), causing SA:V to drop.
            Specialised cells overcome this via microvilli, biconcave shapes, or elongated root
            hairs.
          </p>
        </div>
      </div>
    </div>
  );
}
