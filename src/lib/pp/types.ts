// Strongly typed domain model for the PathPilot prototype. All instances are SAMPLE DATA.
export type SubjectId = "math" | "prog";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type TopicStatus = "mastered" | "developing" | "progress" | "improve" | "locked";

export interface Subject { id: SubjectId; name: string; short: string }
export interface Prerequisite { from: string; to: string }
export interface Topic {
  id: string; subject: SubjectId; title: string; description: string; difficulty: Difficulty;
  minutes: number; prereqs: string[]; whyHard: string; x: number; y: number;
}
export interface MasteryRecord { topicId: string; mastery: number }
export interface Question { q: string; options: string[]; answer: number; topic: string; explain: string }
export interface Assessment { id: string; subject: SubjectId; title: string; minutes: number; questions: Question[] }
export interface AssessmentResult {
  id: string; assessmentId: string; date: string; score: number; total: number;
  perTopic: Record<string, { c: number; t: number }>;
  masteryBefore: Record<string, number>; masteryAfter: Record<string, number>;
}
export type ActivityKind = "lesson" | "quiz" | "review" | "coding" | "course" | "group";
export interface LearningActivity { id: string; title: string; date: string; kind: ActivityKind; topicId?: string; delta?: number }
export interface StudentProfile {
  id: string; name: string; initials: string; program: string; year: string; headline: string;
  goals: string[]; focusSubject: SubjectId; studyPreference: "Morning" | "Evening" | "Weekend";
  studyStyle: "Visual" | "Practice-first" | "Reading";
  weeklyGoalMinutes: number; weeklyMinutes: number[]; masteryTrend: number[];
  baseMastery: Record<string, number>; history: AssessmentResult[]; activities: LearningActivity[];
}
export interface LearningDNA {
  overall: number; bySubject: Record<SubjectId, number>;
  strengths: MasteryRecord[]; weaknesses: MasteryRecord[];
  skills: { skill: string; value: number; basis: string }[];
  consistency: number; distribution: Record<TopicStatus, number>;
  insights: { title: string; detail: string; basis: string }[];
}
export type RecommendationKind = "revise" | "continue" | "advance" | "review" | "blocked" | "done";
export interface LearningRecommendation {
  topicId: string; kind: RecommendationKind; priority: number; reason: string; blockedBy: string[]; unlocks: string[];
}
export interface LearningRoadmap { subject: SubjectId; generatedAt: string; trigger: string; steps: LearningRecommendation[] }
export interface KnowledgeGap { topicId: string; mastery: number; rootCause: string | null; affects: string[]; explanation: string }
export interface StudyPartner {
  id: string; name: string; initials: string; program: string; strengths: string[]; weaknesses: string[];
  goals: string[]; studyPreference: StudentProfile["studyPreference"]; bio: string;
}
export interface StudyGroup { id: string; name: string; focus: string[]; members: string[]; schedule: string; level: Difficulty; custom?: boolean }
export interface CourseDocument { id: string; courseId: string; title: string; kind: "Lecture slides" | "Notes"; pages: number; sections: { page: number; heading: string; text: string }[] }
export interface Course { id: string; code: string; title: string; instructor: string; documents: string[]; topics: string[] }
export interface CourseQA { id: string; question: string; keywords: string[]; answer: string; citations: { docId: string; page: number; excerpt: string }[]; related: string[] }
export interface CodingProblem {
  id: string; title: string; difficulty: Difficulty; tags: string[]; topicId: string; description: string;
  sampleInput: string; sampleOutput: string; starter: string; hints: [string, string, string]; explanation: string; solution: string;
}
export interface Thresholds { mastered: number; developing: number; progress: number; ready: number }
