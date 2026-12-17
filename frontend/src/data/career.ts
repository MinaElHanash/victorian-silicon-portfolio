export type CareerTrackId =
  | "digital-verification"
  | "embedded-hardware"
  | "ai-software"
  | "signals-cloud";

export interface TrackProject {
  id: string;
  code: string;
  title: string;
  period: string;
  status: string;
  metric: string;
  metricLabel: string;
  summary: string;
  details: string[];
  stack: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface TrackExperience {
  role: string;
  organization: string;
  period: string;
  summary: string;
  points: string[];
}

export interface TrackTraining {
  title: string;
  provider: string;
  period: string;
  note: string;
  credentialUrl?: string;
  credentialLabel?: string;
}

export interface CareerTrack {
  id: CareerTrackId;
  numeral: string;
  name: string;
  shortName: string;
  tagline: string;
  bannerImage: string;
  bannerAlt: string;
  accentImage?: string;
  accentAlt?: string;
  readout: string;
  stats: { value: string; label: string }[];
  experience?: TrackExperience;
  projects: TrackProject[];
  trainings: TrackTraining[];
  tools: string[];
}

export const CAREER_MEDIA = {
  heroBanner: "/media/career/verification-hero.svg",
  hardwareBanner: "/media/career/hardware-board.svg",
  verificationBanner: "/media/career/verification-board.svg",
  aiEvalBanner: "/media/career/ai-eval.svg",
  caseStudiesBanner: "/media/career/systems-cloud.svg",
};

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: "digital-verification",
    numeral: "I",
    name: "Digital Design & Verification",
    shortName: "Digital Verification",
    tagline:
      "Primary technical track. Writing UVM testbenches, hunting RTL bugs, closing coverage, and building processors and ASIC blocks from scratch.",
    bannerImage: CAREER_MEDIA.heroBanner,
    bannerAlt: "Digital verification silicon placeholder artwork",
    accentImage: CAREER_MEDIA.verificationBanner,
    accentAlt: "Verification bench placeholder artwork",
    readout: "$ uvm_report: 582/582 bins · 12 RTL bugs · 105.7 MHz Fmax · PASSED",
    stats: [
      { value: "100%", label: "AXI4 Functional & FSM Coverage" },
      { value: "12", label: "RTL Bugs Found" },
      { value: "105.7 MHz", label: "MIPS32 FPGA Clock" },
      { value: "Top 10", label: "Cohort Capstone Distinction" },
    ],
    projects: [
      {
        id: "axi4-uvm",
        code: "VER-01",
        title: "AXI4 Slave Verification (UVM)",
        period: "Sep 2026",
        status: "PASSED",
        metric: "9 Bugs",
        metricLabel: "100% Functional (582/582) & FSM",
        summary:
          "Built a full UVM testbench from scratch to stress-test an AXI4 slave and memory module until every protocol corner case was closed.",
        details: [
          "Wrote the full environment: interface, driver, monitor, scoreboard, sequences, agent, and concurrent SVA stability checks.",
          "Uncovered 9 RTL bugs including boundary-crossing errors, pipeline timing mismatches, and off-by-one memory indexing.",
          "Added directed sequences to close out-of-bounds coverage holes that constrained-random tests could not reach.",
        ],
        stack: ["SystemVerilog", "UVM", "SVA", "QuestaSim", "AMBA AXI4"],
        linkUrl: "https://github.com/example/axi4-uvm-demo",
        linkLabel: "Sample Repository Link",
      },
      {
        id: "sfr-uvm-ral",
        code: "VER-02",
        title: "SFR Register Verification (UVM RAL)",
        period: "2026",
        status: "PASSED",
        metric: "100%",
        metricLabel: "Code Coverage & 3 RTL Bugs",
        summary:
          "Built a UVM Register Abstraction Layer environment so registers are verified cleanly by name instead of raw bus pokes.",
        details: [
          "Implemented the register block, bus adapter, and predictor on top of a layered UVM testbench.",
          "Caught 3 RTL defects: false ready-ack on unmapped addresses, an ignored write-strobe causing corruption, and a simultaneous read/write deadlock.",
          "Documented RAL predictor covergroup behavior with waveform and log evidence.",
        ],
        stack: ["SystemVerilog", "UVM", "UVM RAL", "QuestaSim"],
        linkUrl: "https://github.com/example/sfr-uvm-ral-demo",
        linkLabel: "Sample Repository Link",
      },
      {
        id: "mips-pipelined",
        code: "RTL-03",
        title: "32-Bit 5-Stage Pipelined MIPS32",
        period: "Feb 2026",
        status: "SYNTHESIZED",
        metric: "105.7 MHz",
        metricLabel: "Zero Timing Violations (FPGA)",
        summary:
          "Designed a cycle-accurate 5-stage pipelined MIPS processor in Verilog RTL from scratch with custom ISA extensions.",
        details: [
          "Built both a Forwarding Unit for RAW hazards and a Hazard Detection Unit to stall and flush Load-Use hazards.",
          "Synthesized and implemented on an FPGA in Vivado, clearing a 100 MHz timing constraint at 105.7 MHz.",
          "Applied per-module synthesis directives to track exact resource usage block by block.",
        ],
        stack: ["Verilog HDL", "Xilinx Vivado", "FPGA"],
        linkUrl: "https://github.com/example/mips32-rtl-demo",
        linkLabel: "Sample Repository Link",
      },
      {
        id: "alu-verilog-virtuoso",
        code: "RTL-04",
        title: "4-Bit ALU (Verilog & 65 nm Flow)",
        period: "2026",
        status: "COMPLETE",
        metric: "65 nm",
        metricLabel: "Full Verilog RTL + Transistor Flow",
        summary:
          "Wrote the hierarchical Verilog RTL for a 4-bit ALU alongside a matching transistor-level implementation in Cadence Virtuoso.",
        details: [
          "Structured hierarchically from 2:1/4:1/8:1 MUXes and structural full adders up to a clocked 4-bit arithmetic and logic unit.",
        ],
        stack: ["Verilog HDL", "Cadence Virtuoso", "Digital RTL"],
      },
      {
        id: "ucie-asic",
        code: "ASIC-05",
        title: "Chiplet Interconnect Full ASIC Flow",
        period: "2026 - 2027",
        status: "CAPSTONE",
        metric: "PHY + D2D",
        metricLabel: "Universal Chiplet Interconnect",
        summary:
          "Senior graduation capstone targeting the full ASIC flow for a chiplet interconnect across physical (PHY) and die-to-die (D2D) layers.",
        details: [
          "Full RTL, verification, synthesis, and physical design capstone project.",
          "Documentation and verification notes will be published upon completion.",
        ],
        stack: ["Chiplet Interconnect", "ASIC Flow", "SystemVerilog", "UVM"],
      },
    ],
    trainings: [
      {
        title: "Advanced Digital Verification Program",
        provider: "Intensive 8-Week Verification Track",
        period: "2026",
        note: "25 hands-on labs covering SystemVerilog OOP, CRT, SVA, UVM, UVM RAL, Formal Verification, and Gate-Level Simulation.",
      },
    ],
    tools: [
      "SystemVerilog",
      "UVM",
      "UVM RAL",
      "SVA",
      "Constrained-Random",
      "Functional & Code Coverage",
      "Verilog HDL",
      "QuestaSim",
      "Xilinx Vivado",
      "Cadence Virtuoso",
      "AMBA AXI4",
    ],
  },
  {
    id: "embedded-hardware",
    numeral: "II",
    name: "Embedded & Hardware",
    shortName: "Embedded & Hardware",
    tagline:
      "Boards that moved from schematic to fabrication, rover CAN bus subsystems, and discrete bench hardware.",
    bannerImage: CAREER_MEDIA.hardwareBanner,
    bannerAlt: "Embedded hardware placeholder artwork",
    readout: "$ hw_check: 3 PCBs fabricated · CAN bus · bench verified",
    stats: [
      { value: "3", label: "Fabricated PCBs" },
      { value: "CAN", label: "Rover Bus Architecture" },
      { value: "4", label: "Bench Builds" },
      { value: "ROVER", label: "Student Racing Team" },
    ],
    experience: {
      role: "Low Voltage Hardware Engineer",
      organization: "University Robotics & Rover Team",
      period: "Oct - Dec 2025",
      summary:
        "Designed and laid out 3 PCBs in Altium Designer for an autonomous rover: an H-bridge driver board, a robotic arm board, and a power/CAN hub board.",
      points: [
        "Interfaced rover boards with motors, sensors, cameras, and an edge compute module over CAN bus.",
        "Handled low-voltage power distribution, schematic capture, layout, and bench bring-up.",
        "All three boards moved cleanly from schematic capture to fabrication.",
      ],
    },
    projects: [
      {
        id: "secret-code-lock",
        code: "HW-01",
        title: "Secret Code Digital Lock",
        period: "Summer 2026",
        status: "VERIFIED ON BENCH",
        metric: "2.5 s",
        metricLabel: "Hardware Sequence Lock",
        summary:
          "Breadboard 5-button sequential lock built from a CD4017 decade counter, CD4066 analog switch, and RC timeout reset.",
        details: [
          "Activates the load only when five buttons are pressed in strict order within the configured RC window.",
        ],
        stack: ["CD4017", "CD4066", "Analog Switches", "RC Timing"],
      },
      {
        id: "digital-clock",
        code: "HW-02",
        title: "Discrete 7-Segment Digital Clock",
        period: "2025",
        status: "COMPLETE",
        metric: "1 Hz",
        metricLabel: "Counter + Decoder Chain",
        summary:
          "Built a standalone digital clock circuit using cascaded decade counters, BCD decoders, and multiplexed 7-segment displays.",
        details: [
          "Validated clock divider stability and clean rollover across seconds, minutes, and hours.",
        ],
        stack: ["Digital Logic", "Counters", "BCD Decoders", "PCB"],
      },
    ],
    trainings: [
      {
        title: "PCB Design & Low-Voltage Power Distribution",
        provider: "University Robotics Lab",
        period: "2025",
        note: "Hands-on schematic capture, multi-layer routing, DRC sign-off, and soldering bring-up in Altium Designer.",
      },
    ],
    tools: [
      "Altium Designer",
      "CAN Bus",
      "Oscilloscope Bring-Up",
      "Discrete Logic",
      "Power Distribution",
      "Embedded C",
    ],
  },
  {
    id: "ai-software",
    numeral: "III",
    name: "Applied AI & Software",
    shortName: "AI & Software",
    tagline:
      "Evaluation pipelines, lightweight retrieval systems, and practical AI apps built to stay fast, grounded, and useful.",
    bannerImage: CAREER_MEDIA.aiEvalBanner,
    bannerAlt: "Applied AI placeholder artwork",
    readout: "$ eval_suite: local RAG · LLM rubric grading · Next.js + Python",
    stats: [
      { value: "RAG", label: "Zero-Vector-DB Retrieval" },
      { value: "Eval", label: "LLM Reasoning Audits" },
      { value: "Next.js", label: "Full-Stack TypeScript" },
      { value: "Python", label: "Automation & Tooling" },
    ],
    experience: {
      role: "Freelance AI Model Evaluator",
      organization: "Remote AI Evaluation Platform",
      period: "2025 - Present",
      summary:
        "Audited reasoning traces, code generation outputs, and technical accuracy across frontier language models.",
      points: [
        "Wrote adversarial engineering prompts and structured rubrics to expose subtle logic and coding regressions.",
        "Evaluated multi-step verification, Python, and C++ solutions for correctness and clarity.",
      ],
    },
    projects: [
      {
        id: "digital-twin-rag",
        code: "AI-01",
        title: "Lightweight Portfolio Digital Twin (RAG)",
        period: "2026",
        status: "DEPLOYED",
        metric: "Top-4",
        metricLabel: "On-Demand Memory Retrieval",
        summary:
          "Built a serverless Digital Twin chat endpoint in Next.js using curated local chunk retrieval, synonym expansion, and a multi-model free fallback chain.",
        details: [
          "Keeps prompt context compact without requiring an external vector database.",
          "Handles rate limits gracefully with natural in-character responses instead of raw API errors.",
        ],
        stack: ["TypeScript", "Next.js App Router", "OpenRouter API", "Local RAG"],
      },
    ],
    trainings: [
      {
        title: "Machine Learning & Structured Problem Solving",
        provider: "Online Engineering & Leadership Programs",
        period: "2025 - 2026",
        note: "Applied model evaluation, prompt design, and MECE decision frameworks.",
      },
    ],
    tools: [
      "Python",
      "TypeScript",
      "Next.js",
      "Prompt Engineering",
      "Local RAG",
      "C++",
      "Git",
    ],
  },
  {
    id: "signals-cloud",
    numeral: "IV",
    name: "Signals, Systems & Cloud",
    shortName: "Signals & Cloud",
    tagline:
      "Communication systems simulation, MATLAB signal processing, and cloud deployment foundations.",
    bannerImage: CAREER_MEDIA.caseStudiesBanner,
    bannerAlt: "Signals and cloud placeholder artwork",
    readout: "$ dsp_sim: OFDM + BER curves · Linux · AWS fundamentals",
    stats: [
      { value: "DSP", label: "Filter & Spectrum Design" },
      { value: "MATLAB", label: "Channel Simulation" },
      { value: "Linux", label: "CLI & Scripting" },
      { value: "Cloud", label: "Serverless + CI/CD" },
    ],
    projects: [
      {
        id: "digital-comm-sim",
        code: "SIG-01",
        title: "Digital Modulation & AWGN Channel Bench",
        period: "2025",
        status: "SIMULATED",
        metric: "BER",
        metricLabel: "QPSK / 16-QAM Comparison",
        summary:
          "Modeled baseband modulation schemes, matched filtering, and bit-error-rate performance over noisy channels in MATLAB.",
        details: [
          "Verified simulated BER curves against theoretical bounds across varying SNR sweeps.",
        ],
        stack: ["MATLAB", "Digital Communications", "DSP"],
      },
    ],
    trainings: [
      {
        title: "Cloud Infrastructure & Networking Essentials",
        provider: "Cloud Practitioner Curriculum",
        period: "2025",
        note: "Core networking, serverless compute, IAM security, and edge deployment workflows.",
      },
    ],
    tools: ["MATLAB", "Simulink", "Linux", "Vercel", "Networking", "Docker"],
  },
];
