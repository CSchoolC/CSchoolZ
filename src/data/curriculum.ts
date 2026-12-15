export interface LessonConcept {
  h: string;
  b: string[];
}

export interface LessonWebResource {
  u: string;
  t: string;
  src: string;
  d: string;
}

export interface Lesson {
  id: number;
  num: string;
  part: "A" | "B";
  prac: boolean;
  dur: string;
  deck: string;
  title: string;
  sd: string;
  li: string;
  sc: string[];
  concepts: LessonConcept[];
  activities: string[];
  sols: string[];
  hw: string;
  vid: string;
  web: LessonWebResource[];
}

export interface VideoResource {
  id: string;
  t: string;
  ch: string;
  q: [string, string][];
}

export interface SorterItem {
  name: string;
  ans: string;
  exp: string;
}

export interface VocabPair {
  term: string;
  def: string;
}

export interface QuizQuestion {
  part: "A" | "B";
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

export const LESSONS: Lesson[] = [
  {
    "id": 1,
    "num": "01",
    "part": "A",
    "prac": false,
    "dur": "Single · 50 min",
    "deck": "Lesson 01 - Headstart Recap.pptx",
    "title": "Headstart Recap: Cells, Size, Microscopes & Organelles",
    "sd": "Prokaryotic vs eukaryotic cells; SA:V ratio and the need for organelles.",
    "li": "To recall the key ideas from Headstart: cells, cell size, microscopes and organelles.",
    "sc": [
      "Compare prokaryotic and eukaryotic cells",
      "Calculate and explain surface area to volume ratio (SA:V)",
      "Compare light and electron microscopes (TEM vs SEM)",
      "Name organelles and state their functions"
    ],
    "concepts": [
      {
        "h": "Prokaryotes vs Eukaryotes",
        "b": [
          "<strong>Prokaryotes</strong> (bacteria, archaea): 1–10 µm, circular chromosome in nucleoid + plasmids, 70S ribosomes, no membrane-bound organelles.",
          "<strong>Eukaryotes</strong>: 10–100 µm, linear DNA inside a nuclear membrane, 80S ribosomes, membrane-bound organelles."
        ]
      },
      {
        "h": "SA:V Ratio & Microscopes",
        "b": [
          "1 cm cube = <strong>6:1</strong>; 2 cm = <strong>3:1</strong>; 3 cm = <strong>2:1</strong>. Larger cells have lower SA:V, slowing diffusion per unit volume.",
          "<strong>Light</strong> (×1500, living cells) vs <strong>TEM</strong> (2D internal ultrastructure) vs <strong>SEM</strong> (3D metal-coated surface)."
        ]
      }
    ],
    "activities": [
      "Draw plant vs animal cells and a labelled prokaryote on mini-whiteboards.",
      "Headstart 12-Term Match-Up & 3-2-1 Exit Ticket."
    ],
    "sols": [
      "<strong>4 cm cube SA:V:</strong> SA = 96 cm², V = 64 cm³ → <strong>1.5:1</strong>.",
      "<strong>Why cells stay small:</strong> Volume rises faster than surface area so SA:V falls (1); exchange across the membrane cannot meet metabolic needs (1)."
    ],
    "hw": "Edrolo Ch 2: 2A Q1–6, Q13–18 and 2C Q1–7, Q14–18.",
    "vid": "v1",
    "web": [
      {
        "u": "#labs/sav",
        "t": "SA:V Cube Simulator (Lab 1)",
        "src": "Built-in Lab",
        "d": "Slide cube size from 1–10 cm to watch SA:V drop."
      }
    ]
  },
  {
    "id": 2,
    "num": "02",
    "part": "A",
    "prac": true,
    "dur": "Double · 140 min",
    "deck": "Lesson 02 - Organelles at Work.pptx",
    "title": "Organelles at Work: Mitochondria, Chloroplasts & Specialised Cells",
    "sd": "Structure and specialisation of plant and animal organelles, including chloroplasts and mitochondria.",
    "li": "To explain how mitochondria and chloroplasts are structured for their function, and how organelles allow cells to specialise.",
    "sc": [
      "Describe the structure of a mitochondrion and a chloroplast",
      "Write word equations for aerobic respiration and photosynthesis",
      "Explain how folded internal membranes increase surface area",
      "Explain why specialised cells contain different numbers of organelles"
    ],
    "concepts": [
      {
        "h": "Mitochondria & Chloroplasts",
        "b": [
          "<strong>Mitochondria:</strong> double membrane; inner folded into <strong>cristae</strong> (↑ SA for ATP); fluid <strong>matrix</strong>. Glucose + O₂ → CO₂ + water + ATP.",
          "<strong>Chloroplasts:</strong> fluid <strong>stroma</strong>; chlorophyll-packed <strong>thylakoids</strong> stacked into <strong>grana</strong>. CO₂ + water —(light)→ glucose + O₂."
        ]
      },
      {
        "h": "Specialised Cells",
        "b": [
          "<strong>Muscle & sperm:</strong> packed with mitochondria for ATP.",
          "<strong>Palisade leaf cells:</strong> packed with chloroplasts; <strong>pancreatic cells:</strong> extensive rough ER + Golgi; <strong>mature RBCs:</strong> no nucleus/mitochondria for extra haemoglobin."
        ]
      }
    ],
    "activities": [
      "OLabs Photosynthesis Virtual Lab: test bulb wattage, distance, and light colour (clear, red, green, blue).",
      "Organelle loop cards & ultrastructure crossword."
    ],
    "sols": [
      "<strong>Green light:</strong> produces fewest O₂ bubbles because chlorophyll reflects green light.",
      "<strong>Muscle vs RBC:</strong> muscle cells need abundant ATP from mitochondria; RBCs lose organelles to pack in haemoglobin."
    ],
    "hw": "Edrolo Ch 2: 2B Organelles Q1–6, Q13–17 + Photosynthesis Lab questions.",
    "vid": "v2",
    "web": [
      {
        "u": "https://amrita.olabs.edu.in/?sub=79&brch=16&sim=126&cnt=1",
        "t": "OLabs Photosynthesis Simulator",
        "src": "Virtual Lab",
        "d": "Measure Elodea O₂ bubbles under different light colours and intensities."
      }
    ]
  },
  {
    "id": 3,
    "num": "03",
    "part": "A",
    "prac": true,
    "dur": "Double · 140 min",
    "deck": "Lesson 03 - Plasma Membrane.pptx",
    "title": "The Plasma Membrane: Fluid Mosaic Model & Bubble Practical",
    "sd": "Structure and function of the plasma membrane as a semi-permeable boundary.",
    "li": "To understand how the fluid mosaic structure of the plasma membrane controls what enters and leaves a cell.",
    "sc": [
      "Label phospholipid bilayer, cholesterol, channel, carrier & glycoproteins",
      "Explain why the membrane is called a 'fluid mosaic'",
      "Predict whether a substance crosses the bilayer directly",
      "Explain strengths and limitations of the soap bubble model"
    ],
    "concepts": [
      {
        "h": "Fluid Mosaic Model (~7 nm)",
        "b": [
          "<strong>Fluid:</strong> phospholipids and proteins drift laterally and self-seal. <strong>Mosaic:</strong> diverse proteins embedded in the bilayer.",
          "<strong>Phospholipids:</strong> hydrophilic phosphate heads face water; hydrophobic fatty acid tails form the interior barrier. <strong>Cholesterol</strong> stabilises fluidity."
        ]
      },
      {
        "h": "Permeability Rules",
        "b": [
          "<strong>Cross directly:</strong> small non-polar (O₂, CO₂) and lipid-soluble (steroids, ethanol).",
          "<strong>Need proteins:</strong> ions (Na⁺, Cl⁻) and large polar molecules (glucose, amino acids); water uses bilayer + <strong>aquaporins</strong>."
        ]
      }
    ],
    "activities": [
      "Sort 10 substances by transport route.",
      "Soap Bubble Membrane Practical (wet vs dry pencil, string-loop channel, fusing bubbles)."
    ],
    "sols": [
      "<strong>Bubble model matches:</strong> soap film = bilayer; string loop = channel protein; fusing bubbles = endo/exocytosis.",
      "<strong>Limitations:</strong> soap has one tail, lacks proteins/cholesterol, and cannot do active transport."
    ],
    "hw": "Edrolo Ch 3: 3A Q4–8, Q14–17 + Bubble practical analysis.",
    "vid": "v3",
    "web": [
      {
        "u": "#labs/transport",
        "t": "Membrane Transport Sorter (Lab 3)",
        "src": "Built-in Lab",
        "d": "Classify 8 molecules by how they cross the membrane."
      }
    ]
  },
  {
    "id": 4,
    "num": "04",
    "part": "A",
    "prac": false,
    "dur": "Single · 50 min",
    "deck": "Lesson 04 - Diffusion and Facilitated Diffusion.pptx",
    "title": "Diffusion & Facilitated Diffusion (Passive Transport)",
    "sd": "Passage of hydrophilic and hydrophobic substances via simple and facilitated diffusion.",
    "li": "To understand how substances move down a concentration gradient by passive transport.",
    "sc": [
      "Define concentration gradient, passive transport and equilibrium",
      "Compare simple diffusion and facilitated diffusion",
      "Distinguish channel proteins from carrier proteins",
      "Explain factors affecting diffusion rate"
    ],
    "concepts": [
      {
        "h": "Passive Transport",
        "b": [
          "Net movement <strong>down</strong> a concentration gradient (high → low) — <strong>no ATP required</strong>.",
          "At <strong>equilibrium</strong>, particles still move randomly both ways, with zero net movement."
        ]
      },
      {
        "h": "Simple vs Facilitated Diffusion",
        "b": [
          "<strong>Simple:</strong> O₂, CO₂, steroids pass directly through the bilayer.",
          "<strong>Facilitated:</strong> polar/charged solutes use <strong>channel proteins</strong> (pores) or <strong>carrier proteins</strong> (bind & change shape; saturate at high concentration)."
        ]
      }
    ],
    "activities": [
      "Whiteboard challenge: 3 ways to speed up diffusion.",
      "VCAA exam questions on glucose uptake and alveoli."
    ],
    "sols": [
      "<strong>Why glucose needs a carrier:</strong> It is large and polar (hydrophilic) (1), so it is repelled by the hydrophobic fatty acid core (1)."
    ],
    "hw": "Edrolo Ch 3: 3B Passive transport Q1–6.",
    "vid": "v4",
    "web": [
      {
        "u": "#labs/transport",
        "t": "Membrane Transport Sorter (Lab 3)",
        "src": "Built-in Lab",
        "d": "Test passive vs active classification."
      }
    ]
  },
  {
    "id": 5,
    "num": "05",
    "part": "A",
    "prac": true,
    "dur": "Double · 140 min",
    "deck": "Lesson 05 - Osmosis and Tonicity.pptx",
    "title": "Osmosis, Tonicity & Red Onion Epidermis Practical",
    "sd": "Passage of water via osmosis and tonicity effects on plant and animal cells.",
    "li": "To define osmosis and predict how animal and plant cells respond to hypotonic, isotonic and hypertonic solutions.",
    "sc": [
      "Define osmosis accurately",
      "Use hypotonic, isotonic and hypertonic correctly",
      "Predict structural outcomes in animal vs plant cells",
      "Observe and explain plasmolysis under the microscope"
    ],
    "concepts": [
      {
        "h": "Osmosis",
        "b": [
          "Net passive movement of water across a semi-permeable membrane from <strong>low solute</strong> (high free water) to <strong>high solute</strong> (low free water), via the bilayer and <strong>aquaporins</strong>."
        ]
      },
      {
        "h": "Tonicity Outcomes",
        "b": [
          "<strong>Hypotonic:</strong> water enters → Animal <em>lyses</em>; Plant becomes <strong>turgid</strong>.",
          "<strong>Isotonic:</strong> no net movement → Animal normal; Plant <strong>flaccid</strong>.",
          "<strong>Hypertonic:</strong> water leaves → Animal <em>crenated</em>; Plant <strong>plasmolysed</strong>."
        ]
      }
    ],
    "activities": [
      "Real-world scenarios: 0.9% IV saline, slugs + salt, bull sharks in rivers.",
      "Red onion epidermis microscope practical (distilled water vs 1 M NaCl)."
    ],
    "sols": [
      "<strong>Red onion in 1 M NaCl (3 marks):</strong> 1 M NaCl is hypertonic (1); water leaves the vacuole/cytoplasm by osmosis (1); the plasma membrane shrinks away from the cell wall (plasmolysis) (1)."
    ],
    "hw": "Edrolo Ch 3: 3B Q7–12 + Red onion practical write-up.",
    "vid": "v5",
    "web": [
      {
        "u": "#labs/tonicity",
        "t": "Osmosis & Tonicity Simulator (Lab 2)",
        "src": "Built-in Lab",
        "d": "Compare RBCs vs plant cells in all 3 tonicities."
      }
    ]
  },
  {
    "id": 6,
    "num": "06",
    "part": "A",
    "prac": false,
    "dur": "Double · 1st Half",
    "deck": "Lesson 06 - Active and Bulk Transport.pptx",
    "title": "Active Transport & Bulk Transport (Endo/Exocytosis)",
    "sd": "Passage of substances against concentration gradients via active transport and bulk transport.",
    "li": "To understand how cells use ATP to pump solutes against a gradient and move large particles in vesicles.",
    "sc": [
      "Describe active transport and why it requires ATP",
      "Describe endocytosis (phagocytosis, pinocytosis) and exocytosis",
      "Compare all 6 types of membrane transport"
    ],
    "concepts": [
      {
        "h": "Active Transport",
        "b": [
          "Moves solutes <strong>against</strong> a concentration gradient (low → high) via protein <strong>pumps</strong> using <strong>ATP</strong> (e.g., Na⁺/K⁺ pump, root hair mineral uptake)."
        ]
      },
      {
        "h": "Bulk Transport (ATP + Vesicles)",
        "b": [
          "<strong>Endocytosis (IN):</strong> membrane pinches inward — <em>phagocytosis</em> (solids, e.g. macrophages) and <em>pinocytosis</em> (liquids).",
          "<strong>Exocytosis (OUT):</strong> Golgi vesicles fuse with plasma membrane to release hormones/enzymes (e.g. insulin)."
        ]
      }
    ],
    "activities": [
      "Name That Transport (6 scenarios).",
      "Master Transport Matrix comparing all 6 mechanisms."
    ],
    "sols": [
      "<strong>Root hair cells & mitochondria:</strong> Active transport of minerals against the gradient requires ATP from aerobic respiration in mitochondria."
    ],
    "hw": "Edrolo Ch 3: 3B Q13–16 (prepare for 3C).",
    "vid": "v6",
    "web": [
      {
        "u": "https://www.reed.edu/writing/paper_help/labreport_bad.html",
        "t": "Weak Lab Report Critique",
        "src": "Reed College",
        "d": "Evaluate experimental writing for practical logbooks."
      }
    ]
  },
  {
    "id": 7,
    "num": "07",
    "part": "A",
    "prac": true,
    "dur": "Single · 50 min",
    "deck": "Lesson 07 - Membrane Transport Data and Case Study.pptx",
    "title": "Transport Rate Graphs & Cystic Fibrosis Case Study",
    "sd": "Interpreting transport rate curves and applying facilitated diffusion and osmosis to disease.",
    "li": "To distinguish simple vs facilitated diffusion on graphs and explain cystic fibrosis using Cl⁻ transport and osmosis.",
    "sc": [
      "Identify simple vs facilitated diffusion on a rate-vs-concentration graph",
      "Explain carrier protein saturation (plateau)",
      "Explain the cellular mechanism of cystic fibrosis"
    ],
    "concepts": [
      {
        "h": "Rate Graphs",
        "b": [
          "<strong>Linear graph:</strong> simple diffusion (no protein limit).",
          "<strong>Plateaus at high concentration:</strong> facilitated diffusion (all carrier/channel proteins are saturated). Neither is affected by ATP blockers."
        ]
      },
      {
        "h": "Cystic Fibrosis (CFTR Channel)",
        "b": [
          "Faulty <strong>CFTR channel</strong> traps Cl⁻ inside airway cells → lower extracellular solute concentration → less water leaves by osmosis → thick, sticky mucus traps bacteria."
        ]
      }
    ],
    "activities": [
      "Substance A vs Substance B data analysis.",
      "Think–Pair–Share on CFTR modulator/gene therapy."
    ],
    "sols": [
      "<strong>Why mucus thickens (3 marks):</strong> Fewer Cl⁻ ions leave cells (1), lowering extracellular solute concentration (1), so less water exits by osmosis, dehydrating mucus (1)."
    ],
    "hw": "Edrolo Ch 3: 3C Core Q1–7, Challenge Q13–17.",
    "vid": "v4",
    "web": []
  },
  {
    "id": 8,
    "num": "08",
    "part": "A",
    "prac": true,
    "dur": "Double · 140 min",
    "deck": "Lesson 08 - Beetroot Practical.pptx",
    "title": "Beetroot Permeability Practical & Key Science Skills",
    "sd": "Investigating temperature and membrane permeability; variables, errors, accuracy & precision.",
    "li": "To investigate how temperature affects beetroot membrane permeability and evaluate experimental design.",
    "sc": [
      "Identify IV, DV and controlled variables",
      "Distinguish accuracy, precision, repeatability, reproducibility and validity",
      "Distinguish random errors from systematic errors"
    ],
    "concepts": [
      {
        "h": "Beetroot Betalain Lab",
        "b": [
          "Betalain is held inside the vacuole by the <strong>tonoplast</strong> and plasma membrane.",
          "Above <strong>40–50 °C</strong>, membrane proteins denature and phospholipids gain kinetic energy → pigment leaks out rapidly."
        ]
      },
      {
        "h": "Science Skills",
        "b": [
          "<strong>Accuracy</strong> (true value; colorimeter) vs <strong>Precision</strong> (consistent repeats).",
          "<strong>Random error</strong> (reduced by repeats) vs <strong>Systematic error</strong> (uncalibrated thermometer/colorimeter)."
        ]
      }
    ],
    "activities": [
      "Incubate 1 cm beetroot cylinders at 0, 20, 40, 60, 80 °C for 15 min and measure absorbance.",
      "Random vs Systematic error sorting."
    ],
    "sols": [
      "<strong>Line graph:</strong> appropriate because both temperature (°C) and absorbance are continuous numerical variables."
    ],
    "hw": "Complete full Beetroot Practical Report in your logbook.",
    "vid": "v3",
    "web": [
      {
        "u": "https://www.reed.edu/writing/paper_help/labreport_bad.html",
        "t": "Sample Lab Report Critique",
        "src": "Reed College",
        "d": "Check your report against classic lab-writing pitfalls."
      }
    ]
  },
  {
    "id": 9,
    "num": "09",
    "part": "A",
    "prac": false,
    "dur": "Double · 140 min",
    "deck": "Lesson 09 - Revision for ALT Part A.pptx",
    "title": "Revision for ALT Part A: Cellular Structure & Function",
    "sd": "Full consolidation of Part A (Lessons 1–8) and VCAA command words.",
    "li": "To consolidate cellular structure and membrane transport knowledge before ALT Part A.",
    "sc": [
      "Define all Part A glossary terms",
      "Apply VCE command words (Identify, Describe, Compare, Explain)",
      "Self-mark practice ALT responses against a marking guide"
    ],
    "concepts": [
      {
        "h": "VCE Command Words",
        "b": [
          "<strong>Compare:</strong> MUST give both similarities AND differences ('whereas').",
          "<strong>Explain:</strong> cause AND effect ('because'). Match distinct points to marks."
        ]
      },
      {
        "h": "Case Study: 85 °C Extremophile",
        "b": [
          "2 µm circular DNA, no nucleus → prokaryote; high SA:V for fast diffusion; heat-stable membrane lipids prevent excess fluidity at 85 °C."
        ]
      }
    ],
    "activities": [
      "60-second Fluid Mosaic Model drawing & 4 revision stations.",
      "25-min timed Practice ALT."
    ],
    "sols": [
      "<strong>Sulfate uptake against gradient:</strong> Active transport (1) via specific carrier pumps using ATP (1)."
    ],
    "hw": "Edrolo Chapters 2 & 3 Summary Questions + Progress Check 2.",
    "vid": "v1",
    "web": [
      {
        "u": "#quiz",
        "t": "Practice Quiz: Part A (Q1–15)",
        "src": "Built-in Quiz",
        "d": "Test yourself on all Part A topics."
      }
    ]
  },
  {
    "id": 10,
    "num": "10",
    "part": "A",
    "prac": false,
    "dur": "Single · 50 min",
    "deck": "Lesson 10 - ALT Part A.pptx",
    "title": "ALT Part A Assessment: Cellular Structure & Function",
    "sd": "Summative Assessment Task (ALT Part A).",
    "li": "To demonstrate mastery of Part A under VCAA-style assessment conditions.",
    "sc": [
      "Bring permitted materials (pens, pencils, highlighters, ruler, practical logbook)",
      "Manage 25–30 minutes writing time effectively",
      "Use precise biological terminology and units"
    ],
    "concepts": [
      {
        "h": "Assessment Logistics",
        "b": [
          "<strong>Writing time:</strong> 25–30 min under silent exam conditions.",
          "<strong>Allowed:</strong> pens, pencils, highlighters, eraser, ruler, practical logbook. (No blank paper, white-out, or calculators)."
        ]
      }
    ],
    "activities": [
      "ALT Part A Assessment followed by preview of Prokaryotic Binary Fission."
    ],
    "sols": [
      "Post-ALT green-pen reflection takes place in Lesson 13."
    ],
    "hw": "Review prokaryotic structure (circular chromosome, plasmids, cell wall) for Lesson 11.",
    "vid": "v7",
    "web": []
  },
  {
    "id": 11,
    "num": "11",
    "part": "B",
    "prac": false,
    "dur": "Double · 140 min",
    "deck": "Lesson 11 - Binary Fission.pptx",
    "title": "Binary Fission & The Prokaryotic Cell Cycle",
    "sd": "Binary fission in prokaryotic cells.",
    "li": "To understand how prokaryotic cells replicate rapidly by binary fission.",
    "sc": [
      "Sequence the 4 steps of binary fission",
      "Calculate bacterial population growth using N = N₀ × 2ⁿ",
      "Describe the 4 phases of a bacterial growth curve"
    ],
    "concepts": [
      {
        "h": "4 Steps of Binary Fission",
        "b": [
          "1. Circular DNA (and plasmids) replicate. 2. Cell elongates as copies attach to opposite membrane ends.",
          "3. <strong>Septum</strong> (new membrane + wall) grows inward. 4. Cytokinesis → <strong>2 genetically identical clones</strong> (no nucleus/spindle)."
        ]
      },
      {
        "h": "Growth Curve & Antibiotics",
        "b": [
          "<strong>Lag → Log (exponential) → Stationary (division = death) → Death</strong>.",
          "Antibiotics target bacterial walls/70S ribosomes; resistant plasmids/mutations survive selection and multiply rapidly."
        ]
      }
    ],
    "activities": [
      "Design a 4–6 question worksheet using LabXchange.",
      "Big Question paragraph on antibiotic resistance."
    ],
    "sols": [
      "<strong>4 h with 30 min generation time:</strong> 240 ÷ 30 = 8 generations → 2⁸ = <strong>256 cells</strong>."
    ],
    "hw": "Edrolo Ch 4: 4A Core Q1–7, Challenge Q15–19.",
    "vid": "v7",
    "web": [
      {
        "u": "#labs/bacteria",
        "t": "Bacterial Growth Lab (Lab 4)",
        "src": "Built-in Lab",
        "d": "Calculate populations and explore growth phases."
      },
      {
        "u": "https://www.labxchange.org/library?q=binary%20fission",
        "t": "LabXchange Binary Fission",
        "src": "LabXchange",
        "d": "Interactive prokaryote replication library."
      }
    ]
  },
  {
    "id": 12,
    "num": "12",
    "part": "B",
    "prac": true,
    "dur": "Double · 140 min",
    "deck": "Lesson 12 - Cell Cycle and Mitosis.pptx",
    "title": "The Eukaryotic Cell Cycle & Mitosis (PPMAT)",
    "sd": "Eukaryotic cell cycle, sub-phases of mitosis, and cytokinesis in plant and animal cells.",
    "li": "To understand the eukaryotic cell cycle and how mitosis produces two genetically identical daughter cells.",
    "sc": [
      "Describe G1, S, G2, M and G0 phases",
      "Sequence and describe Prophase, Prometaphase, Metaphase, Anaphase, Telophase",
      "Compare cytokinesis in animal (cleavage furrow) vs plant (cell plate) cells",
      "Estimate mitosis phase durations from onion root tip counts"
    ],
    "concepts": [
      {
        "h": "Interphase & DNA Count",
        "b": [
          "<strong>G1:</strong> growth & organelles (46 chromosomes). <strong>S:</strong> DNA replication → <strong>sister chromatids</strong> joined at centromere (46 chromosomes, 92 chromatids). <strong>G2:</strong> spindle prep. <strong>G0:</strong> non-dividing (neurons)."
        ]
      },
      {
        "h": "PPMAT & Cytokinesis",
        "b": [
          "<strong>P:</strong> condense; <strong>P:</strong> nuclear envelope breaks; <strong>M:</strong> line up at equator; <strong>A:</strong> chromatids pulled apart; <strong>T:</strong> 2 nuclei reform.",
          "<strong>Cytokinesis:</strong> Animal = actin ring <em>cleavage furrow</em>; Plant = Golgi vesicles form <em>cell plate</em>."
        ]
      }
    ],
    "activities": [
      "Onion Root Tip Microscope Practical at ×400 (count cells per phase).",
      "Model PPMAT with pipe cleaners / play-dough."
    ],
    "sols": [
      "<strong>200 cells, 24 h cycle (180 I, 10 P, 5 M, 3 A, 2 T):</strong> Interphase = 21.6 h, Prophase = 72 min, Metaphase = 36 min, Anaphase = 22 min, Telophase = 14 min."
    ],
    "hw": "Edrolo Ch 4: 4B Core Q1–10.",
    "vid": "v8",
    "web": [
      {
        "u": "#labs/mitosis",
        "t": "Mitosis Duration Calculator (Lab 5)",
        "src": "Built-in Lab",
        "d": "Enter your ×400 onion root tip counts."
      }
    ]
  },
  {
    "id": 13,
    "num": "13",
    "part": "B",
    "prac": false,
    "dur": "Single · 50 min",
    "deck": "Lesson 12 - Cell Cycle and Mitosis.pptx",
    "title": "ALT Part A Feedback & Mitosis Consolidation",
    "sd": "Consolidating mitosis stages, chromosome counts, and cytokinesis.",
    "li": "To complete green-pen reflection on ALT Part A and consolidate mitosis and cytokinesis.",
    "sc": [
      "Complete U1 AOS 1 Part A Reflection Sheet in green pen",
      "Sequence PPMAT accurately",
      "Explain why mitosis preserves chromosome number and genetic identity"
    ],
    "concepts": [
      {
        "h": "Why Daughter Cells Are Identical",
        "b": [
          "S-phase replication creates identical sister chromatids; Anaphase separates one copy to each opposite pole so both nuclei receive identical DNA."
        ]
      }
    ],
    "activities": [
      "ALT Part A green-pen reflection (20 min).",
      "8-question Mitosis True/False & spindle diagram exit ticket."
    ],
    "sols": [
      "<strong>Why most root-tip cells are in interphase:</strong> Interphase takes ~90% of the cycle for cell growth, organelle synthesis, and DNA replication."
    ],
    "hw": "Edrolo Ch 4: 4B Core Q18–25.",
    "vid": "v8",
    "web": []
  },
  {
    "id": 14,
    "num": "14",
    "part": "B",
    "prac": false,
    "dur": "Double · 140 min",
    "deck": "Lesson 14 - Apoptosis.pptx",
    "title": "Apoptosis: Regulated Programmed Cell Death",
    "sd": "Apoptosis as a regulated process of programmed cell death.",
    "li": "To understand how unwanted or damaged cells are removed safely via intrinsic and extrinsic apoptosis.",
    "sc": [
      "Explain developmental and protective roles of apoptosis",
      "Compare intrinsic (mitochondrial) and extrinsic (death receptor) pathways",
      "Sequence caspase activation, shrinkage, blebbing, apoptotic bodies & phagocytosis",
      "Compare apoptosis and necrosis"
    ],
    "concepts": [
      {
        "h": "Intrinsic vs Extrinsic Pathways",
        "b": [
          "<strong>Intrinsic:</strong> internal DNA damage/stress → mitochondria release <strong>cytochrome c</strong> → activates <strong>caspases</strong>.",
          "<strong>Extrinsic:</strong> external death ligands (e.g. immune T cells) bind death receptors → activates caspases."
        ]
      },
      {
        "h": "Apoptosis vs Necrosis",
        "b": [
          "<strong>Apoptosis:</strong> ATP-dependent, cell shrinks & <strong>blebs</strong> into sealed <strong>apoptotic bodies</strong> engulfed by phagocytes (<strong>no inflammation</strong>).",
          "<strong>Necrosis:</strong> accidental injury, cell swells and bursts, spilling contents → inflammation."
        ]
      }
    ],
    "activities": [
      "6-panel Apoptosis Storyboard.",
      "Too little (cancer, webbed digits) vs too much apoptosis (Alzheimer's/Parkinson's)."
    ],
    "sols": [
      "<strong>Why no inflammation:</strong> Plasma membrane stays intact as apoptotic bodies until engulfed by phagocytes."
    ],
    "hw": "Edrolo Ch 4: 4C Apoptosis Core Q1–9.",
    "vid": "v9",
    "web": []
  },
  {
    "id": 15,
    "num": "15",
    "part": "B",
    "prac": false,
    "dur": "Double · 140 min",
    "deck": "Lesson 15 - Cell Cycle Regulation and Cancer.pptx",
    "title": "Cell Cycle Regulation, Checkpoints & Cancer",
    "sd": "Disruption to cell cycle regulation and malfunctions in apoptosis leading to cancer.",
    "li": "To understand G1/G2/M checkpoints, proto-oncogenes, p53, and how failures lead to cancer.",
    "sc": [
      "Describe G1, G2 and M (spindle) checkpoints",
      "Compare proto-oncogenes (oncogenes) and tumour suppressor genes (p53)",
      "Compare benign and malignant tumours and define metastasis"
    ],
    "concepts": [
      {
        "h": "Accelerator vs Brakes",
        "b": [
          "<strong>Proto-oncogenes:</strong> promote normal division; mutate into <strong>oncogenes</strong> ('stuck accelerator').",
          "<strong>Tumour suppressors (p53):</strong> pause cycle for DNA repair or trigger apoptosis ('brakes'); loss-of-function removes brakes."
        ]
      },
      {
        "h": "Tumours & Cancer Traits",
        "b": [
          "Uncontrolled division, evade apoptosis, immortal, lose contact inhibition, angiogenesis.",
          "<strong>Benign</strong> (localised) vs <strong>Malignant</strong> (invades & undergoes <strong>metastasis</strong> via blood/lymph)."
        ]
      }
    ],
    "activities": [
      "Cancer Fact File research in groups (Cancer Council Australia)."
    ],
    "sols": [
      "<strong>p53 mutation (3 marks):</strong> p53 normally halts G1 on DNA damage (1) or triggers apoptosis (1); if mutated, damaged cells keep dividing and accumulate mutations into a tumour (1)."
    ],
    "hw": "Finish Cancer Fact File research notes.",
    "vid": "v10",
    "web": []
  },
  {
    "id": 16,
    "num": "16",
    "part": "B",
    "prac": true,
    "dur": "Single · 50 min",
    "deck": "Lesson 16 - HeLa Case Study.pptx",
    "title": "Case Study: Henrietta Lacks, HeLa Cells & Bioethics",
    "sd": "Cancer biology applied to a real-world bioethical case study (respect & justice).",
    "li": "To apply cancer biology and bioethical concepts to Henrietta Lacks and HeLa cells.",
    "sc": [
      "Explain how HPV disabling p53 caused immortal HeLa cancer cells",
      "Evaluate the HeLa case using respect (consent) and justice"
    ],
    "concepts": [
      {
        "h": "Biology & Bioethics (1951)",
        "b": [
          "<strong>Biology:</strong> HPV proteins switched off <strong>p53</strong>, creating immortal rapidly dividing cells used for polio/HPV vaccines.",
          "<strong>Bioethics:</strong> cells taken without informed consent (violating <strong>respect</strong>); family received no recognition or benefit (violating <strong>justice</strong>)."
        ]
      }
    ],
    "activities": [
      "TED-Ed HeLa video analysis + 9-mark exam case study questions."
    ],
    "sols": [
      "<strong>Why HeLa cells help research:</strong> Unlimited identical human cells allow repeatable experiments worldwide."
    ],
    "hw": "Edrolo Ch 4: 4C cancer questions Q17–23.",
    "vid": "v11",
    "web": []
  },
  {
    "id": 17,
    "num": "17",
    "part": "B",
    "prac": false,
    "dur": "Double · 140 min",
    "deck": "Lesson 17 - Stem Cells.pptx",
    "title": "Stem Cells: Differentiation, Potency & Tissue Renewal",
    "sd": "Stem cell properties (self-renewal, differentiation, totipotency, pluripotency).",
    "li": "To understand stem cell potency and how identical DNA produces specialised cells.",
    "sc": [
      "Define self-renewal, differentiation and selective gene expression",
      "Rank totipotent, pluripotent, multipotent and unipotent stem cells",
      "Compare embryonic, adult and induced pluripotent stem cells (iPSCs)"
    ],
    "concepts": [
      {
        "h": "Potency Hierarchy",
        "b": [
          "<strong>Totipotent:</strong> zygote/early embryo (all body cells + placenta).",
          "<strong>Pluripotent:</strong> blastocyst inner cell mass (ESCs) & <strong>iPSCs</strong> (all body cells, no placenta).",
          "<strong>Multipotent:</strong> adult bone marrow/skin (related lineage); <strong>Unipotent:</strong> single type."
        ]
      },
      {
        "h": "Gene Expression & Therapy",
        "b": [
          "Every somatic cell has identical DNA; signals turn specific genes ON/OFF.",
          "Uses: bone marrow transplants (leukaemia), burns; iPSCs avoid embryo destruction & rejection."
        ]
      }
    ],
    "activities": [
      "Evaluate private stem cell clinic ads for clinical trials vs TGA approval."
    ],
    "sols": [
      "<strong>Blood vs spinal cord:</strong> Bone marrow has abundant multipotent stem cells; CNS neurons sit in G0 with very few stem cells."
    ],
    "hw": "Edrolo Ch 4: 4D Core Q1–6, Challenge Q13–15.",
    "vid": "v11",
    "web": [
      {
        "u": "#labs/stem-ethics",
        "t": "Stem Cell & Bioethics Toolkit (Lab 6)",
        "src": "Built-in Lab",
        "d": "Review potency hierarchy and VCE ethics."
      }
    ]
  },
  {
    "id": 18,
    "num": "18",
    "part": "B",
    "prac": false,
    "dur": "Double · 140 min",
    "deck": "Lesson 18 - Stem Cell Bioethics.pptx",
    "title": "Stem Cell Bioethics Debate & Position Writing",
    "sd": "Analyse and evaluate bioethical issues using VCE approaches, ethical concepts, and contextual factors.",
    "li": "To evaluate stem cell research using bioethical approaches, concepts, and legal/social factors.",
    "sc": [
      "Apply consequences-based, duty/rule-based and virtues-based approaches",
      "Use integrity, justice, beneficence, non-maleficence and respect",
      "Consider social, economic, legal and political factors"
    ],
    "concepts": [
      {
        "h": "VCE Bioethics Framework",
        "b": [
          "<strong>Approaches:</strong> Consequences-based, Duty/rule-based, Virtues-based.",
          "<strong>5 Concepts:</strong> Integrity, Justice, Beneficence, Non-maleficence, Respect.",
          "<strong>Australian Law:</strong> Excess IVF embryo research requires a licence; cloning & paying for embryos are illegal."
        ]
      }
    ],
    "activities": [
      "4-team structured debate (IVF embryos, rebates, iPSCs).",
      "Write an 8–10 sentence bioethics position paragraph."
    ],
    "sols": [
      "<strong>Model Debate:</strong> Beneficence & consequences support licensed excess IVF embryo research; respect/non-maleficence/justice guard consent and safety."
    ],
    "hw": "Finish bioethics paragraph + review glossary & logbook for ALT Part B!",
    "vid": "v11",
    "web": [
      {
        "u": "#quiz",
        "t": "Full Practice Quiz (25 Qs)",
        "src": "Built-in Quiz",
        "d": "Complete all Part A & B questions before your ALT."
      }
    ]
  }
];

export const VIDEOS: Record<string, VideoResource> = {
  "v1": {
    "id": "Pxujitlv8wc",
    "t": "Prokaryotic vs. Eukaryotic Cells",
    "ch": "Amoeba Sisters",
    "q": [
      [
        "Two things ALL cells have in common",
        "Plasma membrane, cytoplasm, ribosomes, DNA"
      ],
      [
        "Where DNA is in each",
        "Nucleoid (prokaryote) vs nucleus (eukaryote)"
      ]
    ]
  },
  "v2": {
    "id": "8IlzKri08kk",
    "t": "Introduction to Cells: The Grand Cell Tour",
    "ch": "Amoeba Sisters",
    "q": [
      [
        "What mitochondria do",
        "Aerobic cellular respiration to make ATP"
      ],
      [
        "What chloroplasts do",
        "Photosynthesis in plant leaves and algae"
      ]
    ]
  },
  "v3": {
    "id": "qBCVVszSkTo",
    "t": "Inside the Cell Membrane",
    "ch": "Amoeba Sisters",
    "q": [
      [
        "Hydrophilic vs hydrophobic",
        "Water-loving heads vs water-repelling fatty acid tails"
      ],
      [
        "What cholesterol does",
        "Stabilises fluidity across temperatures"
      ]
    ]
  },
  "v4": {
    "id": "Ptmlvtei8hw",
    "t": "Cell Transport (Simple & Facilitated Diffusion)",
    "ch": "Amoeba Sisters",
    "q": [
      [
        "Simple vs facilitated diffusion",
        "Direct bilayer passage vs channel/carrier proteins"
      ],
      [
        "Does passive transport need ATP?",
        "No — moves down the gradient"
      ]
    ]
  },
  "v5": {
    "id": "SrON0nEEWmo",
    "t": "Osmosis and Water Potential / Tonicity",
    "ch": "Amoeba Sisters",
    "q": [
      [
        "Which way water moves",
        "From hypotonic (high free water) to hypertonic (low free water)"
      ],
      [
        "Plant vs animal in hypotonic",
        "Plant becomes turgid; animal can lyse"
      ]
    ]
  },
  "v6": {
    "id": "Ptmlvtei8hw",
    "t": "Active & Bulk Transport",
    "ch": "Amoeba Sisters",
    "q": [
      [
        "Why active transport needs ATP",
        "Moves solutes against their concentration gradient (low → high)"
      ],
      [
        "Endocytosis vs exocytosis",
        "Vesicles bringing bulk particles in vs exporting them out"
      ]
    ]
  },
  "v7": {
    "id": "f-ldPgEfAHI",
    "t": "Binary Fission & Cell Division",
    "ch": "Cognito / Amoeba Sisters",
    "q": [
      [
        "First step of binary fission",
        "Circular DNA replicates"
      ],
      [
        "What splits the bacterial cell",
        "A septum grows inward (no spindle fibres)"
      ]
    ]
  },
  "v8": {
    "id": "f-ldPgEfAHI",
    "t": "Mitosis: The Amazing Cell Process",
    "ch": "Amoeba Sisters",
    "q": [
      [
        "Order of mitosis stages",
        "Prophase → Metaphase → Anaphase → Telophase"
      ],
      [
        "Cytokinesis difference",
        "Cleavage furrow in animals; cell plate in plants"
      ]
    ]
  },
  "v9": {
    "id": "QVCjdNxJreE",
    "t": "Apoptosis vs Necrosis & Cell Control",
    "ch": "Amoeba Sisters / FreeMedEducation",
    "q": [
      [
        "Role of caspases",
        "Protease enzymes that dismantle cytoskeleton and DNA"
      ],
      [
        "Why apoptosis has no inflammation",
        "Membrane stays intact as apoptotic bodies until phagocytosed"
      ]
    ]
  },
  "v10": {
    "id": "QVCjdNxJreE",
    "t": "The Cell Cycle (and Cancer)",
    "ch": "Amoeba Sisters",
    "q": [
      [
        "What happens at checkpoints",
        "G1, G2, M verify DNA integrity and readiness"
      ],
      [
        "Proto-oncogene vs p53",
        "Accelerator vs tumour suppressor brakes"
      ]
    ]
  },
  "v11": {
    "id": "22lGbAVWhro",
    "t": "The Immortal Cells of Henrietta Lacks & Stem Cells",
    "ch": "TED-Ed",
    "q": [
      [
        "Why HeLa cells were immortal",
        "HPV disabled p53 tumour suppressor"
      ],
      [
        "Ethical issue in 1951",
        "Cells taken without informed consent (respect & justice)"
      ]
    ]
  }
};

export const SORTER_ITEMS: SorterItem[] = [
  {
    "name": "Oxygen (O₂)",
    "ans": "Simple diffusion",
    "exp": "Small, non-polar gas molecule — slips directly between phospholipid tails down its concentration gradient with no ATP."
  },
  {
    "name": "Glucose into RBCs",
    "ans": "Facilitated diffusion",
    "exp": "Large, polar hydrophilic molecule — cannot cross the hydrophobic bilayer core directly; moves passively down its gradient via a specific carrier protein (GLUT1)."
  },
  {
    "name": "Na⁺ ions down gradient",
    "ans": "Facilitated diffusion",
    "exp": "Moves via Facilitated diffusion based on molecule size, polarity, and concentration gradient."
  },
  {
    "name": "Nitrate into root hair (low → high)",
    "ans": "Active transport",
    "exp": "Moves via Active transport based on molecule size, polarity, and concentration gradient."
  },
  {
    "name": "Water across aquaporins",
    "ans": "Osmosis",
    "exp": "Moves via Osmosis based on molecule size, polarity, and concentration gradient."
  },
  {
    "name": "Testosterone (steroid)",
    "ans": "Simple diffusion",
    "exp": "Moves via Simple diffusion based on molecule size, polarity, and concentration gradient."
  },
  {
    "name": "Macrophage engulfing bacteria",
    "ans": "Endocytosis",
    "exp": "Moves via Endocytosis based on molecule size, polarity, and concentration gradient."
  },
  {
    "name": "Pancreatic cell secreting insulin",
    "ans": "Exocytosis",
    "exp": "Moves via Exocytosis based on molecule size, polarity, and concentration gradient."
  }
];

export const VOCAB_PAIRS: VocabPair[] = [
  {
    "term": "Prokaryote",
    "def": "Single-celled organism with circular DNA in a nucleoid and no membrane-bound organelles"
  },
  {
    "term": "Cristae",
    "def": "Folds of the inner mitochondrial membrane increasing surface area for ATP synthesis"
  },
  {
    "term": "Thylakoid",
    "def": "Flattened chlorophyll-containing disc inside chloroplasts stacked into grana"
  },
  {
    "term": "Fluid Mosaic Model",
    "def": "Mobile phospholipid bilayer with embedded proteins forming a semi-permeable boundary"
  },
  {
    "term": "Aquaporin",
    "def": "Channel protein pore allowing rapid passive transport of water molecules"
  },
  {
    "term": "Facilitated Diffusion",
    "def": "Passive movement of hydrophilic solutes via channel or carrier proteins"
  },
  {
    "term": "Osmosis",
    "def": "Net movement of water across a semi-permeable membrane from low to high solute concentration"
  },
  {
    "term": "Plasmolysis",
    "def": "Shrinking of a plant cell membrane away from its cell wall in a hypertonic solution"
  },
  {
    "term": "Active Transport",
    "def": "Movement of solutes against a gradient using protein pumps and ATP"
  },
  {
    "term": "Exocytosis",
    "def": "Bulk export of molecules when Golgi vesicles fuse with the plasma membrane"
  },
  {
    "term": "Binary Fission",
    "def": "Asexual prokaryotic division via DNA replication and septum formation"
  },
  {
    "term": "Sister Chromatids",
    "def": "Two identical copies of a replicated chromosome joined at a centromere"
  },
  {
    "term": "Cell Plate",
    "def": "Structure formed by fusing Golgi vesicles during plant cell cytokinesis"
  },
  {
    "term": "Apoptosis",
    "def": "Regulated, ATP-dependent programmed cell death via caspases without inflammation"
  },
  {
    "term": "Necrosis",
    "def": "Accidental cell death from injury where cells swell, burst, and trigger inflammation"
  },
  {
    "term": "Proto-oncogene",
    "def": "Normal growth gene; mutates into an oncogene ('accelerator stuck ON')"
  },
  {
    "term": "p53 Gene",
    "def": "Tumour suppressor that halts G1 or triggers apoptosis on DNA damage"
  },
  {
    "term": "Totipotent",
    "def": "Zygote/early embryo cells able to form all body tissues PLUS the placenta"
  },
  {
    "term": "Pluripotent",
    "def": "ESCs/iPSCs able to form all body cell types, excluding the placenta"
  },
  {
    "term": "Multipotent",
    "def": "Adult stem cells (e.g. bone marrow) limited to a specific related lineage"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "part": "A",
    "q": "1. Which structure is found in BOTH prokaryotic and eukaryotic cells?",
    "opts": [
      "Nucleus",
      "Mitochondria",
      "Ribosomes",
      "Golgi apparatus"
    ],
    "ans": 2,
    "exp": "All cells require ribosomes to synthesise proteins (70S in prokaryotes, 80S in eukaryotes)."
  },
  {
    "part": "A",
    "q": "2. A cubic cell has sides of 3 cm. What is its surface area to volume (SA:V) ratio?",
    "opts": [
      "6:1",
      "3:1",
      "2:1",
      "1.5:1"
    ],
    "ans": 2,
    "exp": "SA = 54 cm², V = 27 cm³ → SA:V = 2:1."
  },
  {
    "part": "A",
    "q": "3. Which microscope produces a 3D image of a metal-coated specimen's surface?",
    "opts": [
      "Light microscope",
      "TEM",
      "SEM",
      "Fluorescence microscope"
    ],
    "ans": 2,
    "exp": "SEM bounces electrons off a metal-coated surface to generate a 3D topographical image."
  },
  {
    "part": "A",
    "q": "4. What is the primary function of cristae inside a mitochondrion?",
    "opts": [
      "Absorb light energy",
      "Store starch grains",
      "Increase surface area for ATP-producing reactions",
      "Package proteins"
    ],
    "ans": 2,
    "exp": "Folding the inner membrane into cristae maximises surface area for aerobic respiration reactions."
  },
  {
    "part": "A",
    "q": "5. Which statement about plant cells is correct?",
    "opts": [
      "Plant cells have chloroplasts instead of mitochondria",
      "Plant cells contain both mitochondria and chloroplasts",
      "Root hair cells are packed with chloroplasts",
      "Plant cells lack a plasma membrane"
    ],
    "ans": 1,
    "exp": "Plant cells photosynthesise in chloroplasts AND respire in mitochondria."
  },
  {
    "part": "A",
    "q": "6. Which membrane component stabilises fluidity across temperatures in animal cells?",
    "opts": [
      "Glycoprotein",
      "Aquaporin",
      "Cholesterol",
      "Peripheral protein"
    ],
    "ans": 2,
    "exp": "Cholesterol buffers membrane fluidity in both cold and warm temperatures."
  },
  {
    "part": "A",
    "q": "7. Which substance has the MOST difficulty diffusing directly through the phospholipid bilayer?",
    "opts": [
      "Oxygen (O₂)",
      "Carbon dioxide (CO₂)",
      "Testosterone",
      "Glucose (large, polar)"
    ],
    "ans": 3,
    "exp": "Glucose is large and polar/hydrophilic, so it is repelled by the hydrophobic fatty acid core."
  },
  {
    "part": "A",
    "q": "8. What is a LIMITATION of the soap bubble membrane model?",
    "opts": [
      "The soap film is fluid",
      "The soap film self-seals",
      "It lacks proteins, cholesterol, and selective permeability",
      "Two bubbles can fuse"
    ],
    "ans": 2,
    "exp": "Soap bubbles lack embedded transport proteins, cholesterol, and ATP-driven transport."
  },
  {
    "part": "A",
    "q": "9. At dynamic equilibrium during diffusion:",
    "opts": [
      "Particles stop moving",
      "Net movement goes low to high",
      "Particles move both ways equally with zero net movement",
      "ATP is consumed"
    ],
    "ans": 2,
    "exp": "Random motion continues equally in both directions, giving zero net movement."
  },
  {
    "part": "A",
    "q": "10. How do carrier proteins differ from channel proteins in facilitated diffusion?",
    "opts": [
      "Carrier proteins require ATP",
      "Carrier proteins bind a solute and change shape",
      "Channel proteins pump against the gradient",
      "Carrier proteins are non-specific"
    ],
    "ans": 1,
    "exp": "Carrier proteins undergo a conformational shape change when binding specific molecules like glucose."
  },
  {
    "part": "A",
    "q": "11. A red blood cell placed in distilled water (hypotonic) will:",
    "opts": [
      "Become crenated",
      "Swell and potentially lyse (burst)",
      "Become plasmolysed",
      "Stay unchanged"
    ],
    "ans": 1,
    "exp": "Water enters by osmosis; lacking a cell wall, RBCs swell and lyse."
  },
  {
    "part": "A",
    "q": "12. A red onion cell placed in 1 M NaCl (hypertonic) becomes:",
    "opts": [
      "Turgid",
      "Lysed",
      "Plasmolysed",
      "Crenated"
    ],
    "ans": 2,
    "exp": "Water leaves the vacuole by osmosis so the plasma membrane pulls away from the cell wall."
  },
  {
    "part": "A",
    "q": "13. Which process uses ATP to move 3 Na⁺ out and 2 K⁺ into a neuron against their gradients?",
    "opts": [
      "Simple diffusion",
      "Facilitated diffusion",
      "Osmosis",
      "Active transport"
    ],
    "ans": 3,
    "exp": "Moving ions against their concentration gradients requires protein pumps and ATP."
  },
  {
    "part": "A",
    "q": "14. In cystic fibrosis, trapped Cl⁻ inside airway cells causes thick mucus because:",
    "opts": [
      "More water exits by osmosis",
      "Lower extracellular solute reduces water movement out by osmosis",
      "Cl⁻ crosses the bilayer directly",
      "Exocytosis stops"
    ],
    "ans": 1,
    "exp": "Lower extracellular solute means less water follows out by osmosis, leaving mucus dehydrated."
  },
  {
    "part": "A",
    "q": "15. Why does beetroot absorbance rise sharply above 40–50 °C?",
    "opts": [
      "Extra pigment is made",
      "Heat denatures membrane proteins and disrupts the bilayer",
      "Repeats reduce systematic error",
      "Cell walls burst"
    ],
    "ans": 1,
    "exp": "Heat denatures proteins and increases lipid motion, letting betalain leak out."
  },
  {
    "part": "B",
    "q": "16. What grows inward at the middle of a dividing bacterium during binary fission?",
    "opts": [
      "Spindle fibres",
      "A cell plate",
      "A septum",
      "A cleavage furrow"
    ],
    "ans": 2,
    "exp": "A septum (new plasma membrane and cell wall) divides the bacterium into two clones."
  },
  {
    "part": "B",
    "q": "17. E. coli divides every 20 minutes. Starting from 1 cell, how many exist after 2 hours?",
    "opts": [
      "12",
      "32",
      "64",
      "128"
    ],
    "ans": 2,
    "exp": "120 min ÷ 20 min = 6 generations → 2⁶ = 64 cells."
  },
  {
    "part": "B",
    "q": "18. When does bacterial division rate equal death rate due to limited nutrients?",
    "opts": [
      "Lag phase",
      "Log phase",
      "Stationary phase",
      "Death phase"
    ],
    "ans": 2,
    "exp": "During the stationary phase, division and death rates balance."
  },
  {
    "part": "B",
    "q": "19. During which phase of the eukaryotic cell cycle is DNA replicated?",
    "opts": [
      "G1 phase",
      "S phase",
      "G2 phase",
      "Prophase"
    ],
    "ans": 1,
    "exp": "DNA synthesis (replication) occurs in S phase, forming sister chromatids."
  },
  {
    "part": "B",
    "q": "20. In which stage of mitosis do centromeres split and chromatids move to opposite poles?",
    "opts": [
      "Prophase",
      "Prometaphase",
      "Metaphase",
      "Anaphase"
    ],
    "ans": 3,
    "exp": "During Anaphase, spindle fibres pull separated chromatids to opposite poles."
  },
  {
    "part": "B",
    "q": "21. How does cytokinesis occur in a plant cell?",
    "opts": [
      "Cleavage furrow",
      "Golgi vesicles fuse to build a cell plate",
      "Bacterial septum",
      "Cell wall dissolves"
    ],
    "ans": 1,
    "exp": "Plant cells form a cell plate from Golgi vesicles across the equator."
  },
  {
    "part": "B",
    "q": "22. Which enzymes dismantle proteins and DNA during apoptosis?",
    "opts": [
      "Amylases",
      "DNA polymerases",
      "Caspases",
      "Aquaporins"
    ],
    "ans": 2,
    "exp": "Caspases execute controlled cellular dismantling during apoptosis."
  },
  {
    "part": "B",
    "q": "23. How does apoptosis differ from necrosis?",
    "opts": [
      "Apoptosis causes severe inflammation",
      "Necrosis forms apoptotic bodies",
      "Apoptosis keeps the membrane intact in apoptotic bodies with no inflammation",
      "Apoptosis only follows burns"
    ],
    "ans": 2,
    "exp": "Phagocytes clear sealed apoptotic bodies cleanly without spilling inflammatory contents."
  },
  {
    "part": "B",
    "q": "24. What is the role of the p53 gene ('guardian of the genome')?",
    "opts": [
      "Accelerates division nonstop",
      "Halts G1 for DNA repair or triggers apoptosis if damage is severe",
      "Builds spindle fibres",
      "Makes iPSCs"
    ],
    "ans": 1,
    "exp": "p53 is a tumour suppressor gene that prevents damaged cells from dividing."
  },
  {
    "part": "B",
    "q": "25. Which stem cell type is PLURIPOTENT (any body cell, NOT placenta)?",
    "opts": [
      "Zygote",
      "Inner cell mass of a blastocyst (ESCs)",
      "Bone marrow stem cell",
      "Unipotent muscle cell"
    ],
    "ans": 1,
    "exp": "ESCs and iPSCs are pluripotent; zygotes are totipotent; bone marrow cells are multipotent."
  }
];

export const TRANSPORT_OPTIONS = [
  "Simple diffusion",
  "Facilitated diffusion",
  "Osmosis",
  "Active transport",
  "Endocytosis",
  "Exocytosis",
] as const;

export const LAB_DEFINITIONS = [
  { id: "sav", num: "01", title: "SA:V Ratio & Diffusion", lessonNum: "01", part: "A" as const, summary: "Scale cell dimensions from 1 to 10 cm and observe diffusion reach and the 6/s curve." },
  { id: "tonicity", num: "02", title: "Osmosis & Tonicity", lessonNum: "05", part: "A" as const, summary: "Compare animal red blood cells and plant cells across hypotonic, isotonic, and hypertonic solutions." },
  { id: "transport", num: "03", title: "Membrane Transport Classifier", lessonNum: "06", part: "A" as const, summary: "Match 8 biological substances to their exact transmembrane transport mechanism." },
  { id: "bacteria", num: "04", title: "Binary Fission & Growth Curve", lessonNum: "11", part: "B" as const, summary: "Model prokaryotic population doubling (N = N₀ × 2ⁿ) and inspect the 4 bacterial growth phases." },
  { id: "mitosis", num: "05", title: "Mitosis Phase Duration", lessonNum: "12", part: "B" as const, summary: "Convert ×400 onion root tip counts into a 24-hour cell cycle timeline and inspect PPMAT." },
  { id: "stem-ethics", num: "06", title: "Stem Cell Potency & Bioethics", lessonNum: "17", part: "B" as const, summary: "Trace differentiation lineages from totipotent zygotes and apply VCE bioethics frameworks." },
  { id: "vocab", num: "07", title: "20-Term Vocabulary Match-Up", lessonNum: "09", part: "A" as const, summary: "Master essential VCE Unit 1 AOS 1 terminology in focused rounds or full-deck sprint." },
] as const;

export type LabId = (typeof LAB_DEFINITIONS)[number]["id"];
