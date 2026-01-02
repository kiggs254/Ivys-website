export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  status?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  role: string;
  summary: string;
  tags: string[];
  link?: string;
  details: {
    context: string;
    question: string;
    approach: {
      design: string;
      framework: string[];
      methods: string[];
      tools: string[];
    };
    insights: string[];
    outcome: string[];
    artifacts: string[]; // List of visual artifacts to render mockups for
  }
}

export interface ImpactMetric {
  label: string;
  value: string;
  description?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}