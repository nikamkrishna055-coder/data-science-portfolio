export interface Project {
  id: string;
  title: string;
  category: "Machine Learning" | "Deep Learning" | "Data Analysis" | "Full-Stack Data";
  description: string;
  dataset: string;
  algorithm: string;
  metric: string;
  metricValue: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
  codeSnippet?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    badge?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: "Internship" | "Education" | "Project Milestone";
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface TelemetryStatus {
  status: "HEALTHY" | "DEGRADED" | "DOWN";
  latencyMs: number;
  uptime: string;
  environment: string;
  apiVersion: string;
  timestamp: string;
}
