export const personal = {
  name: "Prashant Ranjan",
  title: "AI Product Manager",
  headline:
    "Building AI-powered products, agent systems, and intelligent learner experiences.",
  email: "hello@prashantranjan.com",
  linkedin: "#",
  twitter: "#",
  medium: "#",
};

export const about = {
  tagline:
    "AI-first Product Manager with 6 years of experience across edtech, robotics, and digital platforms.",
  description:
    "I build AI-powered recommendations, learner copilots, chatbots, and analytics systems that improve engagement, conversion, and revenue. My focus lies at the intersection of complex agent workflows and seamless user experiences.",
};

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  badge: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Simplilearn",
    role: "Product Manager (AI & Data Platforms)",
    period: "Nov 2024 – Present",
    badge: "Current",
    highlights: [
      "Led AI-led transformation of enterprise learning platform serving 200K monthly enrollments and 75K monthly completions",
      "Built AI-driven recommendation engine using behavioral scoring and enterprise priorities",
      "Designed multi-agent AI system (Arya) for course discovery, learner support, nudging, and progress tracking",
      "Developed AI-powered chatbot and automation workflows to handle learner queries and improve engagement",
      "Led search and ranking revamp with relevance tuning",
      "Defined instrumentation architecture using GA4, WebEngage, and analytics pipelines",
      "Built license intelligence system",
      "Drove WebEngage-Salesforce integration for automated journeys",
      "Improved library revenue by $3M annually through AI-driven discovery and conversion improvements",
    ],
  },
  {
    company: "NewSpace Research & Technologies",
    role: "Associate Product Manager (AI Systems)",
    period: "Mar 2023 – Aug 2024",
    badge: "2023–2024",
    highlights: [
      "Led AI-powered computer vision monitoring system deployed across 300+ drone units",
      "Integrated AI into operator control workflows",
      "Improved CSAT from 3.6 to 4.3",
      "Reduced procurement cycle time by 30% using analytics dashboards",
      "Managed cross-functional team of 40+",
    ],
  },
  {
    company: "Equip / AutoProctor",
    role: "Product Manager",
    period: "Nov 2022 – Mar 2023",
    badge: "2022–2023",
    highlights: [
      "Launched AI-assisted campus hiring module driving 140% revenue growth",
      "Built semi-automated support workflows improving CSAT",
      "Improved signup rate by 60% through product analytics and funnel optimization",
    ],
  },
  {
    company: "HoloWorld / HoloSuit",
    role: "Assistant Project Manager",
    period: "Nov 2020 – Aug 2022",
    badge: "2020–2022",
    highlights: [
      "Contributed to humanoid robot and intelligent systems development",
      "Led UI/UX and cross-functional execution for control systems",
    ],
  },
];

export interface Project {
  id: number;
  category: string;
  title: string;
  description: string;
  tags: string[];
  span: "large" | "small";
  icon: string;
  accent: string;
}

export const projects: Project[] = [
  {
    id: 1,
    category: "Recommendation Systems",
    title: "Enterprise Learning AI Engine",
    description:
      "AI-driven recommendation engine personalized for large-scale enterprise learners, significantly boosting monthly enrollments.",
    tags: ["99% PRECISION", "SCALABLE"],
    span: "large",
    icon: "auto_awesome",
    accent: "surface",
  },
  {
    id: 2,
    category: "Agent Systems",
    title: "Arya — Learner Copilot",
    description:
      "Multi-agent workflows and chatbot systems providing real-time educational support.",
    tags: ["LLM Agents", "GPT-4o"],
    span: "small",
    icon: "psychology",
    accent: "primary",
  },
  {
    id: 3,
    category: "Search & Ranking",
    title: "AI Search Relevance",
    description:
      "Optimizing AI-driven search to deliver the right content at the right time.",
    tags: ["Ranking", "NLP"],
    span: "small",
    icon: "search",
    accent: "surface",
  },
  {
    id: 4,
    category: "Analytics & Automation",
    title: "Behavioral Automation Platform",
    description:
      "Complex analytics systems that automate decision-making based on user behavioral patterns.",
    tags: ["WebEngage", "Salesforce"],
    span: "large",
    icon: "analytics",
    accent: "surface",
  },
];

export const skills: string[] = [
  "AI Product Strategy",
  "Agent Systems",
  "LLM Applications",
  "Recommendation Systems",
  "Chatbots",
  "Product Growth",
  "Analytics",
  "Tableau",
  "GA4",
  "WebEngage",
  "Salesforce",
  "SQL",
  "Python",
  "Figma",
];

export interface Stat {
  value: string;
  label: string;
  raw?: string;
  prefix?: string;
  suffix?: string;
}

export const stats: Stat[] = [
  {
    value: "$3M+",
    label: "Annual revenue improvement through AI optimization",
    raw: "3",
    prefix: "$",
    suffix: "M+",
  },
  {
    value: "200K",
    label: "Monthly enrollments managed via AI-led systems",
    raw: "200",
    suffix: "K",
  },
  {
    value: "300+",
    label: "Drone units deployed with computer vision AI",
    raw: "300",
    suffix: "+",
  },
  {
    value: "140%",
    label: "Revenue growth from AI-assisted hiring module",
    raw: "140",
    suffix: "%",
  },
];
