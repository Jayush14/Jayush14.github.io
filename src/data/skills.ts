/**
 * Skills Data
 * Organized into 4 interactive clusters for the Skills section
 */

export interface SkillCluster {
  id: string;
  label: string;
  description: string;
  technologies: string[];
  relatedProjects: string[]; // project IDs from projects.ts
}

export const skills: SkillCluster[] = [
  {
    id: "backend",
    label: "01 / Backend engineering",
    description: "Building reliable, scalable server-side systems with Go and Node.js. Focus on clean architecture, observability, and performance.",
    technologies: [
      "Go",
      "Node.js",
      "Express",
      "REST APIs",
      "Microservices",
      "gRPC",
      "PostgreSQL",
      "Redis",
    ],
    relatedProjects: ["passo", "little-ramp"],
  },
  {
    id: "frontend",
    label: "02 / Frontend development",
    description: "Crafting responsive, accessible user interfaces with React and modern tooling. Type-safe, performant, delightful.",
    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Vite",
      "Framer Motion",
      "React Query",
    ],
    relatedProjects: ["passo", "little-ramp"],
  },
  {
    id: "infrastructure",
    label: "03 / Databases & infrastructure",
    description: "Designing data models, deploying containerized apps, and automating infrastructure. Cloud-native, reproducible, secure.",
    technologies: [
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Git",
      "Linux",
      "GitHub Actions",
      "Nginx",
      "AWS Basics",
    ],
    relatedProjects: ["passo"],
  },
  {
    id: "computer-science",
    label: "04 / Computer science fundamentals",
    description: "Strong foundation in algorithms, concurrency, and system design. Applied daily to make better engineering decisions.",
    technologies: [
      "Data Structures & Algorithms",
      "Concurrency Patterns",
      "Object-Oriented Design",
      "System Design",
      "LLM Integration",
      "Distributed Systems Basics",
    ],
    relatedProjects: [],
  },
];