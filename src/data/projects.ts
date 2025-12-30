// src/data/projects.ts

export interface Project {
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  tags: string[];
  category: 'frontend' | 'backend';
}

export const frontendProjects: Project[] = [
  {
    title: "Modern SaaS Dashboard",
    description: "A high-performance dashboard built with Next.js 15, featuring real-time data visualization and MUI DataGrid.",
    githubUrl: "https://github.com/yourusername/project-one",
    liveUrl: "https://project-one.vercel.app",
    tags: ["Next.js", "TypeScript", "MUI"],
    category: 'frontend'
  },
  {
    title: "AI Image Generator",
    description: "Frontend interface for an AI image generation tool using React hooks and specialized MUI transition effects.",
    githubUrl: "https://github.com/yourusername/project-two",
    liveUrl: "https://project-two.vercel.app",
    tags: ["TSX", "API Integration", "Framer Motion"],
    category: 'frontend'
  }
];

export const nodeProjects: Project[] = [];