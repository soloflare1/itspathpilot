import {
  Network,
  Route,
  ClipboardCheck,
  Dna,
  BookOpen,
  Code2,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";
export const features = [
  {
    icon: Network,
    title: "See the missing connection.",
    name: "Knowledge Map",
    description:
      "Explore how concepts connect. Trace a difficult topic back to the foundation that needs attention.",
    to: "/app/map",
  },
  {
    icon: Route,
    title: "A path that moves with you.",
    name: "Adaptive Roadmap",
    description:
      "Prioritize prerequisites, work toward your academic goals and see your next step change as you improve.",
    to: "/app/roadmap",
  },
  {
    icon: ClipboardCheck,
    title: "Turn answers into direction.",
    name: "Assessments",
    description:
      "Complete course diagnostics, review your answers and turn your results into topic-level learning priorities.",
    to: "/app/assessments",
  },
  {
    icon: Dna,
    title: "Understand your learning.",
    name: "Learning DNA",
    description:
      "Bring strengths, developing concepts and course mastery together in one personal learning profile.",
    to: "/app/dna",
  },
  {
    icon: BookOpen,
    title: "Make concepts click.",
    name: "Course Assistant",
    description:
      "Browse curated explanations, inspect illustrative lecture references and follow related concepts.",
    to: "/app/assistant",
  },
  {
    icon: Code2,
    title: "Think before the solution.",
    name: "Coding Mentor",
    description:
      "Work through programming exercises with progressive hints, editable code drafts and guided explanations.",
    to: "/app/coding",
  },
  {
    icon: Users,
    title: "Find a complementary perspective.",
    name: "Study Groups",
    description:
      "Explore study-partner suggestions based on academic interests and complementary concept strengths.",
    to: "/app/groups",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Make progress visible.",
    name: "Learning Analytics",
    description:
      "Track course mastery, assessment evidence and your progress toward a stronger foundation.",
    to: "/app/analytics",
  },
] as const;
export const steps = [
  {
    title: "Make it yours",
    description:
      "Choose your department, semester and enrolled courses. Set the concepts you want to master and how you prefer to learn.",
  },
  {
    title: "Find your starting point",
    description:
      "Take a course diagnostic. Your answers reveal the strengths to build on and the prerequisites to revisit.",
  },
  {
    title: "Follow your next best step",
    description:
      "Practice the foundations first, explore connected explanations and reassess to see your roadmap evolve.",
  },
];
export const faqs = [
  {
    question: "Is PathPilot just for computer science?",
    answer:
      "No. PathPilot covers engineering, business, humanities and social sciences. Choose your department and courses in Academic Profile. Programming tools appear only for relevant courses.",
  },
  {
    question: "How is my next learning step chosen?",
    answer:
      "Your course topics, prerequisites, mastery and learning goals determine your roadmap. Foundations are prioritized before dependent concepts, and assessment results update your recommendations.",
  },
  {
    question: "Where is my progress saved?",
    answer:
      "Your profile, practice and assessment progress stay in this browser on this device. There is no account or cloud sync. Clearing browser storage removes saved progress.",
  },
  {
    question: "Does the assistant use live AI?",
    answer:
      "Not currently. Explanations, lecture references and partner profiles are illustrative, curated content. Recommendations use local learning rules; no AI service, document processing, messaging or code execution is connected.",
  },
];
