/**
 * Stats Data
 * Key metrics for the Stats section with animated counters
 */

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  description?: string;
}

export const stats: Stat[] = [
  {
    id: "experience",
    label: "Years Experience",
    value: 2,
    suffix: "+",
    description: "Professional software engineering",
  },
  {
    id: "modules",
    label: "Modules Delivered",
    value: 10,
    suffix: "+",
    description: "Production backend modules",
  },
  {
    id: "users",
    label: "Tool Users",
    value: 50,
    suffix: "+",
    description: "Developers using my tools",
  },
  {
    id: "latency",
    label: "Latency Reduction",
    value: 60,
    suffix: "%",
    description: "API performance improvement",
  },
];