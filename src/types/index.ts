export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  metric?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  company: string;
  industry: "solar" | "roofing";
  thumbnail: string;
  stats: { label: string; value: string }[];
  summary: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  icon: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface FAQ {
  question: string;
  answer: string;
  category: "process" | "pricing" | "results" | "technical";
}

export interface ValueProp {
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface TechStackItem {
  name: string;
  description: string;
  icon: string;
  category: "targeting" | "analytics" | "automation" | "integration";
}
