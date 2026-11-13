import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  { label: "Languages", items: ["Python", "C/C++", "TypeScript/JavaScript", "SQL", "MATLAB", "Dart"] },
  { label: "ML & Data", items: ["PyTorch", "PyTorch Lightning", "scikit-learn", "pandas", "NumPy", "SciPy", "MNE", "PyGSP"] },
  { label: "LLMs & Cloud", items: ["Gemini", "LangChain/LangGraph", "Vertex AI", "BigQuery", "Cloud Storage"] },
  { label: "Web & Systems", items: ["Next.js", "React", "FastAPI", "Flutter", "Arduino", "Raspberry Pi", "Git", "Slurm"] },
];
