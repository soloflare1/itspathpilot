// Shared frontend learning state (resets on reload). Every module reads from here.
import { useMemo, useSyncExternalStore } from "react";
import { students, assessments, topics } from "./sample";
import {
  blendMastery, buildDNA, defaultThresholds, findGaps, generateRoadmap, matchGroups, matchPartners, statusOf, topicById,
  type Mastery,
} from "./engine";
import type { AssessmentResult, LearningActivity, LearningRecommendation, StudyGroup, SubjectId, Thresholds } from "./types";

export interface RoadmapChange { subject: SubjectId; trigger: string; date: string; before: LearningRecommendation[]; after: LearningRecommendation[] }
export interface CodingState { hints: number; explained: boolean; understood: boolean }
interface StudentState {
  mastery: Mastery; history: AssessmentResult[]; activities: LearningActivity[];
  changes: RoadmapChange[]; coding: Record<string, CodingState>; asked: string[]; joined: string[]; customGroups: StudyGroup[];
}
interface State { studentId: string; thresholds: Thresholds; byStudent: Record<string, StudentState>; readNotifications: string[] }

const init = (): State => ({
  studentId: students[0]!.id,
  thresholds: defaultThresholds,
  readNotifications: [],
  byStudent: Object.fromEntries(students.map((s) => [s.id, {
    mastery: { ...s.baseMastery }, history: [...s.history], activities: [...s.activities],
    changes: [], coding: {}, asked: [], joined: [], customGroups: [],
  }])),
});
let state = init();
const subs = new Set<() => void>();
const emit = (next: State) => { state = next; subs.forEach((f) => f()); };
const cur = () => state.byStudent[state.studentId]!;
const patch = (p: Partial<StudentState>) => emit({ ...state, byStudent: { ...state.byStudent, [state.studentId]: { ...cur(), ...p } } });
const log = (a: Omit<LearningActivity, "id" | "date">): LearningActivity[] => [{ ...a, id: crypto.randomUUID(), date: "Today" }, ...cur().activities];

export const useAppState = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state, () => state);

export const actions = {
  selectStudent: (id: string) => emit({ ...state, studentId: id }),
  setThresholds: (t: Thresholds) => emit({ ...state, thresholds: t }),
  resetAll: () => emit(init()),
  markNotificationsRead: (ids: string[]) => emit({ ...state, readNotifications: [...new Set([...state.readNotifications, ...ids])] }),

  practiceTopic(id: string, gain = 6) {
    const t = topicById(id);
    const before = cur().mastery[id] ?? 0;
    const after = Math.min(100, before + gain);
    const mastery = { ...cur().mastery, [id]: after };
    const change = diffRoadmap(t.subject, cur().mastery, mastery, `Practice: ${t.title} ${before}% → ${after}%`);
    patch({ mastery, activities: log({ title: `Lesson: ${t.title}`, kind: "lesson", topicId: id, delta: after - before }), changes: change ? [change, ...cur().changes] : cur().changes });
    return { before, after };
  },

  submitAssessment(assessmentId: string, answers: (number | null)[]): AssessmentResult {
    const a = assessments.find((x) => x.id === assessmentId)!;
    const perTopic: AssessmentResult["perTopic"] = {};
    let score = 0;
    a.questions.forEach((q, i) => {
      const r = (perTopic[q.topic] ??= { c: 0, t: 0 });
      r.t++;
      if (answers[i] === q.answer) { r.c++; score++; }
    });
    const before = cur().mastery;
    const mastery = { ...before };
    const masteryBefore: Record<string, number> = {};
    const masteryAfter: Record<string, number> = {};
    for (const [id, r] of Object.entries(perTopic)) {
      masteryBefore[id] = before[id] ?? 0;
      mastery[id] = blendMastery(before[id] ?? 0, Math.round((r.c / r.t) * 100));
      masteryAfter[id] = mastery[id]!;
    }
    const result: AssessmentResult = { id: crypto.randomUUID(), assessmentId, date: "Today", score, total: a.questions.length, perTopic, masteryBefore, masteryAfter };
    const change = diffRoadmap(a.subject, before, mastery, `${a.title}: ${score}/${a.questions.length}`, true);
    patch({
      mastery, history: [...cur().history, result],
      activities: log({ title: `${a.title} — ${score}/${a.questions.length}`, kind: "quiz" }),
      changes: change ? [change, ...cur().changes] : cur().changes,
    });
    return result;
  },

  updateCoding(problemId: string, p: Partial<CodingState>) {
    const prev = cur().coding[problemId] ?? { hints: 0, explained: false, understood: false };
    const next = { ...prev, ...p };
    patch({ coding: { ...cur().coding, [problemId]: next } });
  },
  understoodProblem(problemId: string, topicId: string, title: string) {
    const prev = cur().coding[problemId] ?? { hints: 0, explained: false, understood: false };
    // Fewer hints used = stronger evidence of understanding.
    const gain = prev.explained ? 2 : [6, 5, 4, 3][prev.hints] ?? 3;
    const before = cur().mastery[topicId] ?? 0;
    const mastery = { ...cur().mastery, [topicId]: Math.min(100, before + gain) };
    patch({ mastery, coding: { ...cur().coding, [problemId]: { ...prev, understood: true } }, activities: log({ title: `Coding: ${title}`, kind: "coding", topicId, delta: gain }) });
    return gain;
  },
  askCourse(qaId: string, question: string) {
    patch({ asked: [qaId, ...cur().asked.filter((x) => x !== qaId)], activities: log({ title: `Course Assistant: ${question}`, kind: "course" }) });
  },
  joinGroup(id: string, name: string) {
    if (cur().joined.includes(id)) return;
    patch({ joined: [...cur().joined, id], activities: log({ title: `Joined study group: ${name}`, kind: "group" }) });
  },
  leaveGroup: (id: string) => patch({ joined: cur().joined.filter((x) => x !== id) }),
  createGroup(g: StudyGroup) {
    patch({ customGroups: [g, ...cur().customGroups], joined: [...cur().joined, g.id], activities: log({ title: `Created study group: ${g.name}`, kind: "group" }) });
  },
};

function diffRoadmap(subject: SubjectId, before: Mastery, after: Mastery, trigger: string, always = false): RoadmapChange | null {
  const b = generateRoadmap(subject, before, state.thresholds);
  const a = generateRoadmap(subject, after, state.thresholds);
  const sig = (r: LearningRecommendation[]) => r.map((x) => x.topicId + x.kind).join();
  if (!always && sig(a) === sig(b)) return null;
  return { subject, trigger, date: "Today", before: b, after: a };
}

/** Derived learner intelligence for the selected student. */
export function useLearner() {
  const s = useAppState();
  return useMemo(() => {
    const student = students.find((x) => x.id === s.studentId)!;
    const st = s.byStudent[s.studentId]!;
    const th = s.thresholds;
    const accuracy = st.history.length ? Math.round(st.history.reduce((a, h) => a + h.score / h.total, 0) / st.history.length * 100) : 0;
    const dna = buildDNA(student, st.mastery, th, accuracy);
    const status = Object.fromEntries(topics.map((t) => [t.id, statusOf(t.id, st.mastery, th)]));
    const roadmaps = { math: generateRoadmap("math", st.mastery, th), prog: generateRoadmap("prog", st.mastery, th) };
    const gaps = findGaps(st.mastery, th);
    const focusRoadmap = roadmaps[student.focusSubject];
    const next = focusRoadmap.find((r) => r.kind !== "blocked" && r.kind !== "done") ?? roadmaps.math.concat(roadmaps.prog).find((r) => r.kind !== "blocked" && r.kind !== "done");
    return {
      student, th, ...st, status, dna, roadmaps, gaps, next, accuracy,
      partners: matchPartners(student, st.mastery, th),
      groupMatches: matchGroups(st.mastery, th, st.customGroups),
      readNotifications: s.readNotifications,
    };
  }, [s]);
}
export type Learner = ReturnType<typeof useLearner>;
