import { useEffect, useSyncExternalStore } from "react";
import { z } from "zod";
import { catalog, sampleStudents } from "./catalog";
import { blendMastery, buildDNA, findGaps, generateRoadmap, matchPartners, relevantTopicIds, relevantTools } from "./engine";
import type { AssessmentResult, LearningActivity, LearningRoadmap, StudentProfile, StudyGroup } from "./types";
interface Progress { profile: StudentProfile; history: AssessmentResult[]; activities: LearningActivity[]; changes: LearningRoadmap[]; joined: string[]; requests: string[]; coding: Record<string, { hints: number; explained: boolean; understood: boolean }>; drafts: Record<string, string>; groups: StudyGroup[] }
interface State { studentId: string; students: Record<string, Progress> }
const initial = (): State => ({ studentId: "rafi", students: Object.fromEntries(sampleStudents.map(s => [s.id, { profile: { ...s, mastery: { ...s.mastery } }, history: [], activities: [], changes: [], joined: [], requests: [], coding: {}, drafts: {}, groups: [] }])) });
const serverSnapshot = initial();
let state = serverSnapshot;
let hydrated = false;
const listeners = new Set<() => void>();
const key = "pathpilot-academic-v1";
const profileSchema = z.object({ id: z.string(), name: z.string(), universityId: z.string(), departmentId: z.string(), programId: z.string(), semester: z.number(), courseIds: z.array(z.string()), goalIds: z.array(z.string()), method: z.enum(["Visual", "Practice-first", "Reading"]), weeklyGoal: z.number(), mastery: z.record(z.string(), z.number().min(0).max(100)) });
const progressSchema = z.object({ profile: profileSchema, history: z.array(z.object({ id: z.string(), assessmentId: z.string(), date: z.string(), score: z.number(), total: z.number(), before: z.record(z.string(), z.number()), after: z.record(z.string(), z.number()) })), activities: z.array(z.object({ id: z.string(), title: z.string(), date: z.string(), kind: z.enum(["assessment", "practice", "coding", "group", "course"]) })), joined: z.array(z.string()), requests: z.array(z.string()), coding: z.record(z.string(), z.object({ hints: z.number(), explained: z.boolean(), understood: z.boolean() })), drafts: z.record(z.string(), z.string()), groups: z.array(z.object({ id: z.string(), name: z.string(), courseId: z.string(), focus: z.array(z.string()), schedule: z.string(), members: z.number() })) });
function emit(next: State) {
  state = next;
  if (hydrated) { try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* Storage can be unavailable; session state still works. */ } }
  listeners.forEach(fn => fn());
}
export function hydrateStore() {
  if (hydrated) return;
  hydrated = true;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    const saved = z.object({ studentId: z.string(), students: z.record(z.string(), progressSchema) }).safeParse(parsed);
    if (saved.success && saved.data.students[saved.data.studentId]) {
      const loaded: State["students"] = {};
      for (const [id, p] of Object.entries(saved.data.students)) {
        if (!catalog.departments.some(d => d.id === p.profile.departmentId)) continue;
        if (!p.profile.courseIds.every(cid => catalog.courses.some(c => c.id === cid && c.departmentId === p.profile.departmentId))) continue;
        if (!p.profile.goalIds.every(tid => catalog.topics.some(t => t.id === tid))) continue;
        loaded[id] = { ...p, changes: [] };
      }
      if (loaded[saved.data.studentId]) emit({ studentId: saved.data.studentId, students: loaded });
    }
  } catch { /* Invalid persisted data does not prevent using the prototype. */ }
}
export function useAcademicState() {
  useEffect(hydrateStore, []);
  return useSyncExternalStore(fn => { listeners.add(fn); return () => { listeners.delete(fn); }; }, () => state, () => serverSnapshot);
}
const current = () => {
  const p = state.students[state.studentId];
  if (!p) throw new Error("No selected student");
  return p;
};
const patch = (p: Partial<Progress>) => emit({ ...state, students: { ...state.students, [state.studentId]: { ...current(), ...p } } });
const activity = (title: string, kind: LearningActivity["kind"]): LearningActivity => ({ id: crypto.randomUUID(), title, kind, date: new Date().toISOString() });
function updateMastery(mastery: Record<string, number>, trigger: string, kind: LearningActivity["kind"], extra: Partial<Progress> = {}) {
  const old = current();
  const profile = { ...old.profile, mastery };
  const change = { trigger, date: new Date().toISOString(), before: generateRoadmap(catalog, old.profile), after: generateRoadmap(catalog, profile) };
  patch({ ...extra, profile, changes: [change, ...old.changes], activities: [activity(trigger, kind), ...old.activities] });
}
export const academicActions = {
  selectStudent(id: string) { if (state.students[id]) emit({ ...state, studentId: id }); },
  saveProfile(profile: StudentProfile) {
    const old = current();
    patch({ profile, changes: [{ trigger: "Academic profile updated", date: new Date().toISOString(), before: generateRoadmap(catalog, old.profile), after: generateRoadmap(catalog, profile) }, ...old.changes] });
  },
  reset() { emit(initial()); },
  practice(id: string) {
    const p = current();
    if (!relevantTopicIds(catalog, p.profile).includes(id)) return;
    const old = p.profile.mastery[id] ?? 0;
    updateMastery({ ...p.profile.mastery, [id]: Math.min(100, old + 6) }, `Guided practice: ${catalog.topics.find(t => t.id === id)?.title ?? id}`, "practice");
  },
  submitAssessment(id: string, answers: (number | null)[]) {
    const p = current();
    const a = catalog.assessments.find(a => a.id === id && p.profile.courseIds.includes(a.courseId));
    if (!a) throw new Error("Assessment is not part of your enrolled courses");
    const perTopic: Record<string, { correct: number; total: number }> = {};
    let score = 0;
    a.questions.forEach((q, i) => {
      const r = perTopic[q.topicId] ?? { correct: 0, total: 0 };
      r.total++;
      if (answers[i] === q.answer) { r.correct++; score++; }
      perTopic[q.topicId] = r;
    });
    const mastery = { ...p.profile.mastery };
    const before: Record<string, number> = {}, after: Record<string, number> = {};
    Object.entries(perTopic).forEach(([tid, r]) => {
      before[tid] = mastery[tid] ?? 0;
      after[tid] = blendMastery(before[tid] ?? 0, r.correct / r.total * 100);
      mastery[tid] = after[tid] ?? 0;
    });
    const result: AssessmentResult = { id: crypto.randomUUID(), assessmentId: id, date: new Date().toISOString(), score, total: a.questions.length, before, after };
    updateMastery(mastery, `${a.title}: ${score}/${a.questions.length}`, "assessment", { history: [...p.history, result] });
    return result;
  },
  hint(id: string) {
    const p = current(); const prev = p.coding[id] ?? { hints: 0, explained: false, understood: false };
    patch({ coding: { ...p.coding, [id]: { ...prev, hints: Math.min(3, prev.hints + 1) } } });
  },
  explain(id: string) {
    const p = current(); const prev = p.coding[id] ?? { hints: 0, explained: false, understood: false };
    patch({ coding: { ...p.coding, [id]: { ...prev, explained: true } } });
  },
  understood(id: string, topicId: string) {
    const p = current(); const prev = p.coding[id] ?? { hints: 0, explained: false, understood: false };
    if (prev.understood) return;
    updateMastery({ ...p.profile.mastery, [topicId]: Math.min(100, (p.profile.mastery[topicId] ?? 0) + 4) }, "Coding reflection completed", "coding", { coding: { ...p.coding, [id]: { ...prev, understood: true } } });
  },
  saveDraft(id: string, text: string) { patch({ drafts: { ...current().drafts, [id]: text } }); },
  join(id: string, name: string) {
    const p = current(); if (p.joined.includes(id)) return;
    patch({ joined: [...p.joined, id], activities: [activity(`Joined ${name} (simulated)`, "group"), ...p.activities] });
  },
  leave(id: string) { patch({ joined: current().joined.filter(x => x !== id) }); },
  request(id: string) { if (!current().requests.includes(id)) patch({ requests: [...current().requests, id] }); },
  createGroup(group: StudyGroup) { patch({ groups: [...current().groups, group] }); academicActions.join(group.id, group.name); },
  ask(title: string) { patch({ activities: [activity(`Course notes: ${title}`, "course"), ...current().activities] }); },
};
export function useAcademicLearner() {
  const s = useAcademicState();
  const p = s.students[s.studentId] ?? serverSnapshot.students["rafi"];
  if (!p) throw new Error("Missing learner profile");
  const courses = catalog.courses.filter(c => p.profile.courseIds.includes(c.id));
  const ids = relevantTopicIds(catalog, p.profile);
  const roadmap = generateRoadmap(catalog, p.profile);
  return { ...p, courses, topics: ids.map(id => catalog.topics.find(t => t.id === id)).filter(t => t !== undefined), roadmap, next: roadmap.find(r => r.kind !== "blocked" && r.kind !== "done"), dna: buildDNA(catalog, p.profile), gaps: findGaps(catalog, p.profile), tools: relevantTools(catalog, p.profile), partners: matchPartners(catalog, p.profile), groupMatches: [...catalog.groups, ...p.groups].filter(g => p.profile.courseIds.includes(g.courseId)).map(group => ({ group, gaps: group.focus.filter(id => (p.profile.mastery[id] ?? 0) < 70) })), studentOptions: Object.values(s.students).map(p => p.profile) };
}
