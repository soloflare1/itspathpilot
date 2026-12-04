export interface University { id: string; name: string }
export interface Department { id: string; name: string; faculty: string }
export interface AcademicProgram { id: string; departmentId: string; name: string }
export interface Semester { id: string; name: string; number: number }
export type LearningMethod = "Visual" | "Practice-first" | "Reading";
export type Language = "C" | "C++" | "Python" | "Java";
export interface Course { id: string; departmentId: string; programId: string; semester: number; code: string; title: string; topicIds: string[]; tools: ("coding" | "assistant")[]; languages: Language[]; instructor: string }
export interface Subtopic { id: string; title: string; explanation: string }
export interface LearningResource { title: string; text: string; method: LearningMethod }
export interface Topic { id: string; title: string; description: string; prereqs: string[]; subtopics: Subtopic[]; resources: LearningResource[]; minutes: number }
export interface Prerequisite { from: string; to: string }
export interface Question { prompt: string; options: string[]; answer: number; topicId: string; explanation: string }
export interface Assessment { id: string; courseId: string; title: string; questions: Question[] }
export interface AssessmentResult { id: string; assessmentId: string; date: string; score: number; total: number; before: Record<string, number>; after: Record<string, number> }
export interface StudentProfile { id: string; name: string; universityId: string; departmentId: string; programId: string; semester: number; courseIds: string[]; goalIds: string[]; method: LearningMethod; weeklyGoal: number; mastery: Record<string, number> }
export interface MasteryRecord { topicId: string; mastery: number }
export type TopicStatus = "mastered" | "developing" | "progress" | "improve" | "locked";
export interface KnowledgeGap { topicId: string; roots: string[]; affects: string[]; explanation: string }
export interface LearningRecommendation { topicId: string; kind: "revise" | "continue" | "review" | "advance" | "blocked" | "done"; reason: string; blockedBy: string[]; priority: number }
export interface LearningRoadmap { trigger: string; date: string; before: LearningRecommendation[]; after: LearningRecommendation[] }
export interface LearningDNA { overall: number; courses: { courseId: string; mastery: number }[]; strengths: MasteryRecord[]; weaknesses: MasteryRecord[]; distribution: Record<TopicStatus, number> }
export interface LearningActivity { id: string; title: string; date: string; kind: "assessment" | "practice" | "coding" | "group" | "course" }
export interface CourseDocument { id: string; courseId: string; title: string; pages: { page: number; heading: string; text: string }[] }
export interface CourseAnswer { id: string; courseId: string; question: string; answer: string; related: string[]; citations: { documentId: string; page: number }[] }
export interface StudyPartner { id: string; name: string; departmentId: string; courseIds: string[]; goalIds: string[]; mastery: Record<string, number>; method: LearningMethod }
export interface StudyGroup { id: string; name: string; courseId: string; focus: string[]; schedule: string; members: number }
export interface Catalog { universities: University[]; departments: Department[]; programs: AcademicProgram[]; semesters: Semester[]; courses: Course[]; topics: Topic[]; assessments: Assessment[]; documents: CourseDocument[]; answers: CourseAnswer[]; partners: StudyPartner[]; groups: StudyGroup[] }
export interface CodingProblem { id: string; title: string; topicId: string; description: string; hints: string[]; explanation: string; sampleInput: string; sampleOutput: string; code: Partial<Record<Language, { starter: string; solution: string }>> }
