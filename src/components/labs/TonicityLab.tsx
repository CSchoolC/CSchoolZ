import { useState } from "react";

type TonicityMode = "hypo" | "iso" | "hyper";

const TONICITY_INFO: Record<
  TonicityMode,
  {
    label: string;
    badge: string;
    tone: string;
    soluteDefault: number;
    waterDirection: string;
    rbcState: string;
    rbcDetail: string;
    plantState: string;
    plantDetail: string;
  }
> = {
  hypo: {
    label: "Hypotonic Solution",
    badge: "NET WATER INFLOW",
    tone: "text-sky-700 dark:text-sky-400",
    soluteDefault: 0,
    waterDirection: "Net osmosis INTO cell (higher free water concentration outside)",
    rbcState: "Lysed / Swollen",
    rbcDetail: "No cell wall to resist turgor pressure — red blood cell swells and bursts (lysis).",
    plantState: "Turgid (Optimal)",
    plantDetail: "Central vacuole fills with water; rigid cellulose cell wall prevents bursting.",
  },
  iso: {
    label: "Isotonic Solution",
    badge: "DYNAMIC EQUILIBRIUM",
    tone: "text-emerald-700 dark:text-emerald-400",
    soluteDefault: 0.9,
    waterDirection: "Equal rate of water entering and leaving (zero net movement)",
    rbcState: "Normal (Optimal)",
    rbcDetail: "Maintains biconcave disc shape for efficient oxygen gas exchange.",
    plantState: "Flaccid",
    plantDetail: "No net water gain; reduced turgor pressure causes soft, slightly wilting stems.",
  },
  hyper: {
    label: "Hypertonic Solution",
    badge: "NET WATER OUTFLOW",
    tone: "text-rose-700 dark:text-rose-400",
    soluteDefault: 10,
    waterDirection: "Net osmosis OUT of cell (higher solute / lower free water outside)",
    rbcState: "Crenated (Shrivelled)",
    rbcDetail: "Water leaves cytosol by osmosis; membrane collapses into spiked crenated edges.",
    plantState: "Plasmolysed",
    plantDetail: "Vacuole shrinks and plasma membrane pulls away from the rigid cell wall.",
  },
};

export function TonicityLab() {
  const [nacl, setNacl] = useState<number>(0);

  const mode: TonicityMode = nacl < 0.7 ? "hypo" : nacl <= 1.2 ? "iso" : "hyper";
  const info = TONICITY_INFO[mode];

  const selectPreset = (m: TonicityMode) => {
    setNacl(TONICITY_INFO[m].soluteDefault);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Visual Dual-Cell Stage */}
      <div className="lg:col-span-8 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {info.label} ({nacl.toFixed(1)}% NaCl)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {info.waterDirection}
            </p>
          </div>
          <span className={`font-mono text-xs font-semibold ${info.tone}`}>{info.badge}</span>
        </div>

        {/* Side-by-Side Animal vs Plant SVG Stage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Animal Red Blood Cell */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Animal Cell (RBC)
              </span>
              <span className={`font-mono font-semibold ${info.tone}`}>{info.rbcState}</span>
            </div>

            <svg
              viewBox="0 0 220 170"
              className="w-full max-w-[220px] h-40"
              role="img"
              aria-label={`Red blood cell in ${info.label}: ${info.rbcState}`}
            >
              {/* Surrounding solution backdrop */}
              <rect
                x="6"
                y="6"
                width="208"
                height="158"
                rx="12"
                className="fill-sky-50/70 dark:fill-sky-950/30 stroke-sky-200/80 dark:stroke-sky-900/60"
              />

              {/* Cell Shape by Mode */}
              {mode === "hypo" && (
                <g className="transition-all duration-300">
                  <circle
                    cx="110"
                    cy="85"
                    r="50"
                    className="fill-rose-500/85 stroke-rose-700 dark:stroke-rose-300"
                    strokeWidth="2.5"
                    strokeDasharray="16 5 10 4"
                  />
                  {/* Burst / rupture indicator */}
                  <path
                    d="M148 52 L162 40 M155 62 L171 58 M142 42 L150 28"
                    className="stroke-rose-600 dark:stroke-rose-400"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {mode === "iso" && (
                <g className="transition-all duration-300">
                  <ellipse
                    cx="110"
                    cy="85"
                    rx="46"
                    ry="34"
                    className="fill-rose-500/90 stroke-rose-700 dark:stroke-rose-300"
                    strokeWidth="2.5"
                  />
                  <ellipse
                    cx="110"
                    cy="85"
                    rx="22"
                    ry="13"
                    className="fill-rose-700/35"
                  />
                </g>
              )}

              {mode === "hyper" && (
                <g className="transition-all duration-300">
                  <path
                    d="M110,48 L120,60 L138,54 L134,72 L150,82 L134,94 L140,112 L121,106 L110,122 L99,106 L80,112 L86,94 L70,82 L86,72 L82,54 L100,60 Z"
                    className="fill-rose-600/85 stroke-rose-800 dark:stroke-rose-300"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </g>
              )}

              {/* Water Directional Arrows */}
              {mode === "hypo" && (
                <g className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.2" fill="none">
                  <path d="M26 85 L52 85 M45 79 L52 85 L45 91" strokeLinecap="round" />
                  <path d="M194 85 L168 85 M175 79 L168 85 L175 91" strokeLinecap="round" />
                  <text x="16" y="75" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono stroke-none">
                    H₂O
                  </text>
                </g>
              )}
              {mode === "iso" && (
                <g className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" fill="none">
                  <path d="M22 79 L52 79 M46 74 L52 79 L46 84" strokeLinecap="round" />
                  <path d="M52 93 L22 93 M28 88 L22 93 L28 98" strokeLinecap="round" />
                  <text x="16" y="70" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono stroke-none">
                    H₂O ⇌
                  </text>
                </g>
              )}
              {mode === "hyper" && (
                <g className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.2" fill="none">
                  <path d="M62 85 L26 85 M33 79 L26 85 L33 91" strokeLinecap="round" />
                  <path d="M158 85 L194 85 M187 79 L194 85 L187 91" strokeLinecap="round" />
                  <text x="172" y="75" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono stroke-none">
                    H₂O
                  </text>
                </g>
              )}
            </svg>

            <p className="text-xs text-slate-600 dark:text-slate-400 text-center mt-2 leading-relaxed">
              {info.rbcDetail}
            </p>
          </div>

          {/* Plant Epidermis Cell */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Plant Cell (Onion)
              </span>
              <span className={`font-mono font-semibold ${info.tone}`}>{info.plantState}</span>
            </div>

            <svg
              viewBox="0 0 220 170"
              className="w-full max-w-[220px] h-40"
              role="img"
              aria-label={`Plant cell in ${info.label}: ${info.plantState}`}
            >
              {/* External solution */}
              <rect
                x="6"
                y="6"
                width="208"
                height="158"
                rx="12"
                className="fill-sky-50/70 dark:fill-sky-950/30 stroke-sky-200/80 dark:stroke-sky-900/60"
              />
              {/* Rigid Cellulose Cell Wall (constant outer shape) */}
              <rect
                x="44"
                y="24"
                width="132"
                height="122"
                rx="14"
                className="fill-emerald-900/10 dark:fill-emerald-400/10 stroke-emerald-800 dark:stroke-emerald-500"
                strokeWidth="5"
              />

              {/* Plasma membrane + cytoplasm */}
              {mode === "hypo" && (
                <g>
                  <rect
                    x="48"
                    y="28"
                    width="124"
                    height="114"
                    rx="10"
                    className="fill-emerald-200/90 dark:fill-emerald-900/70 stroke-emerald-600"
                    strokeWidth="1.5"
                  />
                  {/* Expanded Turgid Central Vacuole */}
                  <rect
                    x="58"
                    y="38"
                    width="104"
                    height="94"
                    rx="18"
                    className="fill-sky-400/65 dark:fill-sky-500/45 stroke-sky-600 dark:stroke-sky-300"
                    strokeWidth="1.5"
                  />
                  <text
                    x="110"
                    y="89"
                    textAnchor="middle"
                    className="fill-sky-950 dark:fill-sky-100 text-[10px] font-mono font-semibold"
                  >
                    Turgid Vacuole
                  </text>
                </g>
              )}

              {mode === "iso" && (
                <g>
                  <rect
                    x="52"
                    y="32"
                    width="116"
                    height="106"
                    rx="12"
                    className="fill-emerald-200/80 dark:fill-emerald-900/60 stroke-emerald-600"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="70"
                    y="50"
                    width="80"
                    height="70"
                    rx="16"
                    className="fill-sky-400/50 dark:fill-sky-500/35 stroke-sky-600 dark:stroke-sky-300"
                    strokeWidth="1.5"
                  />
                  <text
                    x="110"
                    y="89"
                    textAnchor="middle"
                    className="fill-sky-950 dark:fill-sky-100 text-[10px] font-mono font-semibold"
                  >
                    Vacuole
                  </text>
                </g>
              )}

              {mode === "hyper" && (
                <g>
                  {/* Plasmolysed shrunken protoplast pulling away from cell wall */}
                  <path
                    d="M72,56 Q110,42 148,56 Q158,85 148,114 Q110,128 72,114 Q62,85 72,56 Z"
                    className="fill-emerald-300/75 dark:fill-emerald-900/80 stroke-emerald-700 dark:stroke-emerald-400"
                    strokeWidth="2"
                  />
                  {/* Shrunken Vacuole */}
                  <ellipse
                    cx="110"
                    cy="85"
                    rx="24"
                    ry="18"
                    className="fill-sky-400/50 dark:fill-sky-500/40 stroke-sky-600"
                    strokeWidth="1.5"
                  />
                  <text
                    x="110"
                    y="88"
                    textAnchor="middle"
                    className="fill-sky-950 dark:fill-sky-100 text-[9px] font-mono font-semibold"
                  >
                    Shrunk
                  </text>
                </g>
              )}

              {/* Water Arrows */}
              {mode === "hypo" && (
                <g className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.2" fill="none">
                  <path d="M18 85 L42 85 M35 79 L42 85 L35 91" strokeLinecap="round" />
                  <path d="M202 85 L178 85 M185 79 L178 85 L185 91" strokeLinecap="round" />
                </g>
              )}
              {mode === "hyper" && (
                <g className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.2" fill="none">
                  <path d="M44 85 L18 85 M25 79 L18 85 L25 91" strokeLinecap="round" />
                  <path d="M176 85 L202 85 M195 79 L202 85 L195 91" strokeLinecap="round" />
                </g>
              )}
            </svg>

            <p className="text-xs text-slate-600 dark:text-slate-400 text-center mt-2 leading-relaxed">
              {info.plantDetail}
            </p>
          </div>
        </div>
      </div>

      {/* Control Deck */}
      <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              External Solution Controls
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Compare intracellular solute (~0.9% NaCl) against the surrounding extracellular fluid.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Tonicity Presets
            </p>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg">
              {(
                [
                  { id: "hypo", label: "Hypotonic" },
                  { id: "iso", label: "Isotonic" },
                  { id: "hyper", label: "Hypertonic" },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => selectPreset(btn.id)}
                  className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    mode === btn.id
                      ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="nacl-slider" className="font-medium text-slate-700 dark:text-slate-200">
                External Solute (NaCl)
              </label>
              <span className="font-mono font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                {nacl.toFixed(1)}%
              </span>
            </div>
            <input
              id="nacl-slider"
              type="range"
              min={0}
              max={15}
              step={0.3}
              value={nacl}
              onChange={(e) => setNacl(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>0% (Distilled)</span>
              <span>0.9% (Saline)</span>
              <span>15% (Salt)</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            Red Onion Practical Connection (Lesson 05)
          </p>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Adding 10% NaCl to red onion epidermis draws water out of the pigmented vacuole,
            making the purple protoplast visibly shrink away from the rectangular cell wall
            (plasmolysis).
          </p>
        </div>
      </div>
    </div>
  );
}
