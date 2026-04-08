export interface Skill {
  name: string;
  highlight?: boolean;
  hoverLink?: string;
  hoverText?: string;
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Product",
    skills: [
      { name: "Product thinking", highlight: true },
      { name: "User behavior" },
      { name: "Market research" },
    ],
  },
  {
    category: "AI",
    skills: [
      { name: "Prompt engineering", highlight: true },
      { name: "Generative AI", highlight: true },
      { name: "AI workflows" },
    ],
  },
  {
    category: "Tech",
    skills: [
      { name: "Next.js", highlight: true },
      { name: "TypeScript" },
      { name: "SQL" },
      { name: "Supabase" },
      { name: "Vercel" },
    ],
  },
  {
    category: "Marketing",
    skills: [
      { name: "SEO", highlight: true },
      { name: "Analytics" },
      { name: "Content strategy" },
    ],
  },
  {
    category: "Creative",
    skills: [
      {
        name: "Photography",
        hoverLink: "https://www.instagram.com/hdhingraclicks",
        hoverText: "View my photography",
      },
      {
        name: "Final Cut Pro",
        hoverLink: "https://www.youtube.com/@hdhingraclicks",
        hoverText: "Watch my videos",
      },
      {
        name: "Lightroom",
        hoverLink: "https://www.instagram.com/hdhingraclicks",
        hoverText: "View my photography",
      },
    ],
  },
];
