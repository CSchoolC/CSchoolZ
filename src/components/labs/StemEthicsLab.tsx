import { useState } from "react";

type PotencyLevel = "toti" | "pluri" | "multi" | "uni";
type EthicsTab = "app" | "con" | "law";

const POTENCY_LEVELS: Record<
  PotencyLevel,
  {
    rank: string;
    title: string;
    source: string;
    capability: string;
    examples: string;
    ethicsNote: string;
  }
> = {
  toti: {
    rank: "Level 1 · Highest Potency",
    title: "Totipotent",
    source: "Zygote & early embryo (first 3–4 days, morula)",
    capability: "Can differentiate into ALL body cell types PLUS extra-embryonic tissues (placenta & umbilical cord).",
    examples: "Fertilised egg (zygote); cells capable of forming a complete organism.",
    ethicsNote: "Harvesting destroys an early embryo capable of developing into a full organism.",
  },
  pluri: {
    rank: "Level 2",
    title: "Pluripotent",
    source: "Inner cell mass of blastocyst (ESCs) OR reprogrammed adult somatic cells (iPSCs)",
    capability: "Can differentiate into all body cell types (~200 types), but NOT extra-embryonic placenta.",
    examples: "Embryonic stem cells (ESCs) and induced pluripotent stem cells (iPSCs).",
    ethicsNote: "iPSCs bypass embryo destruction and avoid immune rejection since they match the patient's own DNA.",
  },
  multi: {
    rank: "Level 3",
    title: "Multipotent",
    source: "Adult tissues (bone marrow, umbilical cord blood, skin)",
    capability: "Differentiates into multiple closely related cell types within one specific tissue lineage.",
    examples: "Haematopoietic stem cells in bone marrow producing red blood cells, white blood cells, and platelets.",
    ethicsNote: "Widely used clinically (e.g. bone marrow transplants for leukaemia) with minimal ethical controversy.",
  },
  uni: {
    rank: "Level 4 · Most Specialised",
    title: "Unipotent",
    source: "Adult stem cell niches (e.g. skeletal muscle satellite cells, spermatogonial stem cells)",
    capability: "Self-renews and differentiates into only ONE specialised cell type.",
    examples: "Muscle stem cells regenerating damaged muscle fibres; epidermal stem cells.",
    ethicsNote: "Limited therapeutic scope compared to pluripotent cells, but low tumourigenesis risk.",
  },
};

const ETHICS_SECTIONS: Record<
  EthicsTab,
  {
    title: string;
    items: { name: string; detail: string }[];
  }
> = {
  app: {
    title: "3 VCE Bioethical Approaches",
    items: [
      {
        name: "Consequences-based",
        detail: "Evaluates actions by their outcomes — aims to maximise overall benefits (e.g. curing degenerative disease) while minimising harm.",
      },
      {
        name: "Duty / Rule-based",
        detail: "Judges whether actions follow moral duties, rights, and laws (e.g. informed consent and moral status of an embryo) regardless of outcomes.",
      },
      {
        name: "Virtues-based",
        detail: "Focuses on the moral character and intentions of researchers and clinicians (compassion, honesty, integrity, fairness).",
      },
    ],
  },
  con: {
    title: "5 VCE Ethical Concepts",
    items: [
      { name: "Integrity", detail: "Commitment to honest research, transparent reporting, and evidence-based claims." },
      { name: "Justice", detail: "Fair distribution of risks, benefits, access, and recognition (violated in the HeLa case)." },
      { name: "Beneficence", detail: "Actively promoting wellbeing and maximising therapeutic benefit for patients." },
      { name: "Non-maleficence", detail: "Avoiding harm — ensuring clinical safety, preventing tumour formation or unproven treatments." },
      { name: "Respect", detail: "Valuing human dignity, autonomy, cultural beliefs, and obtaining free informed consent." },
    ],
  },
  law: {
    title: "Australian Legal & Regulatory Context",
    items: [
      {
        name: "Excess IVF Embryos",
        detail: "Research on excess ART/IVF embryos is legal in Australia ONLY under an NHMRC licence and with explicit donor consent.",
      },
      {
        name: "Prohibited Practices",
        detail: "Human reproductive cloning, creating embryos solely for commercial sale, and paying donors for gametes/embryos are illegal.",
      },
      {
        name: "TGA Clinical Oversight",
        detail: "Unproven private stem cell clinic therapies are regulated by the Therapeutic Goods Administration (TGA) to protect patients from harm.",
      },
    ],
  },
};

export function StemEthicsLab() {
  const [potency, setPotency] = useState<PotencyLevel>("pluri");
  const [ethicsTab, setEthicsTab] = useState<EthicsTab>("app");

  const activePot = POTENCY_LEVELS[potency];
  const activeEth = ETHICS_SECTIONS[ethicsTab];

  const nodes: { id: PotencyLevel; label: string; y: number }[] = [
    { id: "toti", label: "Totipotent (Zygote)", y: 26 },
    { id: "pluri", label: "Pluripotent (ESC / iPSC)", y: 84 },
    { id: "multi", label: "Multipotent (Bone Marrow)", y: 142 },
    { id: "uni", label: "Unipotent (Single Type)", y: 200 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Interactive Stem Cell Potency Lineage */}
      <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-5">
        <div>
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Stem Cell Potency Hierarchy
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Select a potency level to compare differentiation potential via selective gene expression.
          </p>
        </div>

        {/* Interactive Lineage SVG Diagram */}
        <svg
          viewBox="0 0 360 236"
          className="w-full h-auto bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
          role="img"
          aria-label="Stem cell potency hierarchy from totipotent down to unipotent"
        >
          {/* Vertical Spine */}
          <line
            x1="180"
            y1="44"
            x2="180"
            y2="196"
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="2"
          />

          {/* Side Arrow: Potency decreases / Specialisation increases */}
          <text
            x="24"
            y="120"
            textAnchor="middle"
            transform="rotate(-90 24 120)"
            className="fill-slate-400 text-[9px] font-mono"
          >
            Potency Decreases ↓
          </text>
          <text
            x="336"
            y="120"
            textAnchor="middle"
            transform="rotate(90 336 120)"
            className="fill-teal-600 dark:fill-teal-400 text-[9px] font-mono"
          >
            Specialisation Increases ↓
          </text>

          {nodes.map((node) => {
            const selected = potency === node.id;
            return (
              <g
                key={node.id}
                onClick={() => setPotency(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setPotency(node.id);
                }}
              >
                <rect
                  x="64"
                  y={node.y - 16}
                  width="232"
                  height="34"
                  rx="8"
                  className={
                    selected
                      ? "fill-teal-700 dark:fill-teal-600 stroke-teal-800 dark:stroke-teal-400 transition-colors"
                      : "fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 hover:stroke-teal-500 transition-colors"
                  }
                  strokeWidth={selected ? "2" : "1.5"}
                />
                <text
                  x="180"
                  y={node.y + 5}
                  textAnchor="middle"
                  className={`text-[12px] font-sans font-semibold ${
                    selected
                      ? "fill-white"
                      : "fill-slate-800 dark:fill-slate-200"
                  }`}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Active Potency Detail */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-base font-semibold text-teal-800 dark:text-teal-300">
              {activePot.title} Stem Cells
            </h4>
            <span className="font-mono text-xs text-slate-400">{activePot.rank}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {activePot.capability}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">Source: </span>
            {activePot.source}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">Bioethics note: </span>
            {activePot.ethicsNote}
          </p>
        </div>
      </div>

      {/* Right: Interactive VCE Bioethics Framework */}
      <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              VCE Bioethics Decision Toolkit
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Apply these frameworks to Lesson 16 (HeLa cells) and Lesson 18 (Stem Cell Debate).
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg">
            {(
              [
                { id: "app", label: "3 Approaches" },
                { id: "con", label: "5 Concepts" },
                { id: "law", label: "Australian Law" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setEthicsTab(tab.id)}
                className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  ethicsTab === tab.id
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-1">
            <h4 className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              {activeEth.title}
            </h4>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {activeEth.items.map((item) => (
                <div key={item.name} className="py-3 first:pt-1 last:pb-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
          Exam Writing Formula: State your position → justify with 1 bioethical approach + 2
          ethical concepts → address a counter-argument or legal/social factor.
        </p>
      </div>
    </div>
  );
}
