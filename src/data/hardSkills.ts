interface HardSkill {
  name: string;
  description: string;
  icon: string;
}

const hardSkills: HardSkill[] = [
  {
    name: "Bash",
    description: "Automation and system-level scripting for Android optimization.",
    icon: "bash"
  },
  {
    name: "Kotlin",
    description: "The PingPimp app: native Android, Material 3 theming, and the root layer that applies each tweak.",
    icon: "kotlin"
  },
  {
    name: "C",
    description: "Pure-C daemons like lmk_engine: one compiled binary, zero dependencies, no runtime.",
    icon: "c"
  },
  {
    name: "Rust",
    description: "The parts of PingPimp that have to be fast and memory-safe at the same time.",
    icon: "rust"
  },
  {
    name: "Astro",
    description: "This portfolio and the PingPimp website: content collections, view transitions, static output.",
    icon: "astro"
  },
  {
    name: "HTML",
    description: "Structuring the responsive WebUIs that configure my modules.",
    icon: "html"
  },
  {
    name: "CSS",
    description: "Styling module interfaces with Material Design 3 and fluid layouts.",
    icon: "css"
  },
  {
    name: "JavaScript",
    description: "Interactive logic and real-time data for web-based tools.",
    icon: "javascript"
  }
];

export default hardSkills;
