import { projects } from "./content";

export const skillFamilies = [
  ["language", "Programming Languages"],
  ["frontend", "Frontend"],
  ["backend", "Backend & APIs"],
  ["database", "Databases"],
  ["tools", "Tools & Cloud"],
  ["ai", "AI & Machine Learning"],
  ["core", "Core Computer Science"],
] as const;

export type SkillFamily = (typeof skillFamilies)[number][0];
type ConceptIcon = "code" | "layers" | "network" | "chart" | "spark" | "image";
export type Skill = {
  name: string;
  symbol: string;
  family: SkillFamily;
  logos?: readonly string[];
  icon?: ConceptIcon;
  context?: string;
};

export const skills = [
  {
    name: "Python",
    symbol: "Py",
    family: "language",
    logos: ["python"],
    context: "Built research tooling and backend services.",
  },
  { name: "Java", symbol: "Ja", family: "language", logos: ["java"] },
  { name: "C", symbol: "C", family: "language", logos: ["c"] },
  { name: "C++", symbol: "C++", family: "language", logos: ["cplusplus"] },
  { name: "C#", symbol: "C#", family: "language", logos: ["csharp"] },
  { name: "Swift", symbol: "Sw", family: "language", logos: ["swift"] },
  {
    name: "TypeScript",
    symbol: "Ts",
    family: "language",
    logos: ["typescript"],
    context: "Built web and mobile interfaces.",
  },
  {
    name: "JavaScript",
    symbol: "Js",
    family: "language",
    logos: ["javascript"],
  },
  { name: "MATLAB", symbol: "Ma", family: "language", logos: ["matlab"] },
  {
    name: "HTML/CSS",
    symbol: "Hc",
    family: "frontend",
    logos: ["html5", "css3"],
    context: "Built and styled the public research case study and portfolio.",
  },
  {
    name: "React",
    symbol: "Re",
    family: "frontend",
    logos: ["react"],
    context: "Built interactive web interfaces.",
  },
  {
    name: "React Native",
    symbol: "Rn",
    family: "frontend",
    logos: ["reactnative"],
    context:
      "Built mobile interfaces for campus accessibility and personal safety.",
  },
  { name: "SwiftUI", symbol: "Su", family: "frontend", logos: ["swift"] },
  {
    name: "Next.js",
    symbol: "Nx",
    family: "frontend",
    logos: ["nextjs"],
    context: "Built web interfaces with app routing and static export.",
  },
  {
    name: "Expo",
    symbol: "Ex",
    family: "frontend",
    logos: ["expo"],
    context: "Used Expo for React Native mobile development.",
  },
  { name: "Flask", symbol: "Fl", family: "backend", logos: ["flask"] },
  {
    name: "FastAPI",
    symbol: "Fa",
    family: "backend",
    logos: ["fastapi"],
    context: "Built backend endpoints and request validation.",
  },
  {
    name: "REST APIs",
    symbol: "Ap",
    family: "backend",
    icon: "network",
    context: "Connected mobile interfaces to route and accessibility data.",
  },
  {
    name: "Firestore",
    symbol: "Fs",
    family: "database",
    logos: ["firebase"],
    context: "Used a document database for application data.",
  },
  {
    name: "SQLite",
    symbol: "Sq",
    family: "database",
    logos: ["sqlite"],
    context: "Used by Sentra’s local spend ledger.",
  },
  {
    name: "Firebase",
    symbol: "Fb",
    family: "tools",
    logos: ["firebase"],
    context: "Used Firebase services for mobile backend functionality.",
  },
  {
    name: "Google Cloud",
    symbol: "Gc",
    family: "tools",
    logos: ["googlecloud"],
    context: "Used Google Cloud services in the HomeCrew application.",
  },
  {
    name: "Pillow",
    symbol: "Pi",
    family: "tools",
    icon: "image",
    context: "Used for controlled image transformations in Clariva.",
  },
  {
    name: "Unity",
    symbol: "Un",
    family: "tools",
    logos: ["unity"],
    context: "Built a side-scrolling platform game.",
  },
  {
    name: "Aseprite",
    symbol: "As",
    family: "tools",
    logos: ["aseprite"],
    context: "Created original pixel art and game animations.",
  },
  {
    name: "Jest",
    symbol: "Je",
    family: "tools",
    logos: ["jest"],
    context: "Wrote tests for the CalcGuard mobile app.",
  },
  {
    name: "Bandit",
    symbol: "Ba",
    family: "tools",
    icon: "code",
    context: "Used as the static-analysis baseline in Sentra.",
  },
  {
    name: "Gemini AI API",
    symbol: "Ge",
    family: "ai",
    logos: ["gemini"],
    context: "Integrated AI-powered features into CalcGuard.",
  },
  {
    name: "ElevenLabs",
    symbol: "El",
    family: "ai",
    logos: ["elevenlabs"],
    context: "Integrated voice features into CalcGuard.",
  },
  {
    name: "Large Language Models",
    symbol: "Lm",
    family: "ai",
    icon: "spark",
    context:
      "Investigated model outputs in security analysis and vision-language experiments.",
  },
  {
    name: "BERT",
    symbol: "Be",
    family: "ai",
    icon: "network",
    context: "Fine-tuned BERT to classify hyperpartisan news headlines.",
  },
  {
    name: "Natural Language Processing",
    symbol: "Nl",
    family: "ai",
    icon: "layers",
    context: "Analyzed headline classification performance across time.",
  },
  {
    name: "Hugging Face Transformers",
    symbol: "Hf",
    family: "ai",
    logos: ["huggingface"],
    context: "Used Transformers for BERT fine-tuning and evaluation.",
  },
  {
    name: "OpenAI API",
    symbol: "Oa",
    family: "ai",
    logos: ["openai"],
    context: "Integrated model calls into independent research tooling.",
  },
  {
    name: "Multi-Agent AI Systems",
    symbol: "Ag",
    family: "ai",
    icon: "network",
    context:
      "Integrated specialized agents into HomeCrew’s inspection workflow.",
  },
  {
    name: "Model Evaluation",
    symbol: "Ev",
    family: "ai",
    icon: "chart",
    context: "Designed and ran exploratory evaluations of model behavior.",
  },
  {
    name: "Multimodal AI",
    symbol: "Mm",
    family: "ai",
    icon: "image",
    context:
      "Evaluated model responses to images and text, and worked on a camera-assisted inspection workflow.",
  },
  {
    name: "Static Analysis",
    symbol: "Sa",
    family: "core",
    icon: "code",
    context: "Evaluated static findings alongside model-assisted review.",
  },
  {
    name: "Data Structures & Algorithms",
    symbol: "Da",
    family: "core",
    icon: "network",
    context: "Computer science coursework.",
  },
  {
    name: "Computer Organization",
    symbol: "Co",
    family: "core",
    icon: "layers",
    context: "Computer science coursework.",
  },
  {
    name: "Computer Systems",
    symbol: "Cs",
    family: "core",
    icon: "layers",
    context: "Computer science coursework.",
  },
  {
    name: "Software Design & Engineering",
    symbol: "Se",
    family: "core",
    icon: "code",
    context: "Computer science coursework.",
  },
  {
    name: "Discrete Mathematics",
    symbol: "Dm",
    family: "core",
    icon: "network",
    context: "Computer science coursework.",
  },
  {
    name: "Linear Algebra",
    symbol: "La",
    family: "core",
    icon: "chart",
    context: "Computer science coursework.",
  },
] satisfies readonly Skill[];

export const skillProjects = [
  ...projects.map((project) => ({
    name: project.name,
    href: "#projects",
    technologies: [
      ...project.technologies,
      ...(project.name === "HomeCrew" ? ["Python", "Multimodal AI"] : []),
    ],
  })),
  {
    name: "Sentra",
    href: "#sentra",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "OpenAI API",
      "Bandit",
      "Static Analysis",
      "SQLite",
      "Large Language Models",
      "Model Evaluation",
    ],
  },
  {
    name: "Clariva",
    href: "#clariva",
    technologies: [
      "Python",
      "Pillow",
      "OpenAI API",
      "Large Language Models",
      "Multimodal AI",
      "Model Evaluation",
    ],
  },
  {
    name: "Hyperpartisan news classification",
    href: "#bert",
    technologies: [
      "Python",
      "HTML/CSS",
      "BERT",
      "Hugging Face Transformers",
      "Natural Language Processing",
      "Model Evaluation",
    ],
  },
  {
    name: "Personal Portfolio",
    href: "#top",
    technologies: ["Next.js", "React", "TypeScript", "HTML/CSS"],
  },
];
