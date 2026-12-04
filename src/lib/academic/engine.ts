import type { Catalog, StudentProfile, TopicStatus, LearningRecommendation, LearningDNA, KnowledgeGap } from "./types";
export const thresholds = { mastered: 90, developing: 70, progress: 40, ready: 70 };
export const average = (xs: number[]) => xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0;
export const masteryOf = (mastery: Record<string, number>, id: string) => mastery[id] ?? 0;
export function topicById(data: Catalog, id: string) {
  const t = data.topics.find(t => t.id === id);
  if (!t) throw new Error(`Unknown concept: ${id}`);
  return t;
}
export function relevantTopicIds(data: Catalog, student: StudentProfile) {
  const ids = new Set(data.courses.filter(c => student.courseIds.includes(c.id)).flatMap(c => c.topicIds));
  const visit = (id: string, seen = new Set<string>()) => {
    if (seen.has(id)) return;
    seen.add(id);
    for (const p of topicById(data, id).prereqs) { ids.add(p); visit(p, seen); }
  };
  [...ids].forEach(id => visit(id));
  return [...ids];
}
export function weakPrereqs(data: Catalog, id: string, mastery: Record<string, number>) {
  return topicById(data, id).prereqs.filter(p => masteryOf(mastery, p) < thresholds.ready);
}
export function statusOf(data: Catalog, id: string, mastery: Record<string, number>): TopicStatus {
  const v = masteryOf(mastery, id);
  if (v < thresholds.progress && weakPrereqs(data, id, mastery).length) return "locked";
  return v >= thresholds.mastered ? "mastered" : v >= thresholds.developing ? "developing" : v >= thresholds.progress ? "progress" : "improve";
}
export function ancestors(data: Catalog, id: string, seen = new Set<string>()): string[] {
  for (const p of topicById(data, id).prereqs) if (!seen.has(p)) { seen.add(p); ancestors(data, p, seen); }
  return [...seen];
}
export function rootCauses(data: Catalog, id: string, mastery: Record<string, number>, seen = new Set<string>()): string[] {
  const roots = new Set<string>();
  for (const p of weakPrereqs(data, id, mastery)) {
    if (seen.has(p)) continue;
    seen.add(p);
    const deeper = rootCauses(data, p, mastery, seen);
    (deeper.length ? deeper : [p]).forEach(x => roots.add(x));
  }
  return [...roots];
}
export function findGaps(data: Catalog, student: StudentProfile): KnowledgeGap[] {
  const ids = relevantTopicIds(data, student);
  return ids.filter(id => masteryOf(student.mastery, id) < thresholds.ready).map(id => {
    const roots = rootCauses(data, id, student.mastery);
    const affects = ids.filter(other => ancestors(data, other).includes(id));
    return { topicId: id, roots, affects, explanation: roots.length
      ? `${topicById(data, id).title} depends on ${roots.map(r => `${topicById(data, r).title} (${masteryOf(student.mastery, r)}%)`).join(" and ")}. Bring those foundations to 70% first.`
      : `${topicById(data, id).title} is a root gap at ${masteryOf(student.mastery, id)}%. Practise it directly${affects.length ? ` to support ${affects.length} dependent concept${affects.length === 1 ? "" : "s"}` : ""}.` };
  }).sort((a, b) => a.roots.length - b.roots.length || b.affects.length - a.affects.length);
}
export function generateRoadmap(data: Catalog, student: StudentProfile): LearningRecommendation[] {
  const ids = relevantTopicIds(data, student);
  const goalPath = new Set(student.goalIds.flatMap(id => [id, ...ancestors(data, id)]));
  return ids.map(id => {
    const v = masteryOf(student.mastery, id);
    const blockedBy = weakPrereqs(data, id, student.mastery);
    const impact = ids.filter(other => ancestors(data, other).includes(id)).length;
    const kind = v >= 90 ? "done" : blockedBy.length ? "blocked" : v === 0 ? "advance" : v < 40 ? "revise" : v < 70 ? "continue" : "review";
    return { topicId: id, kind, blockedBy, priority: (goalPath.has(id) ? 200 : 0) + impact * 15 + (90 - v),
      reason: kind === "done" ? `Mastered at ${v}%.` : kind === "blocked" ? `First bring ${blockedBy.map(p => `${topicById(data, p).title} (${masteryOf(student.mastery, p)}%)`).join(" and ")} to 70%.`
      : `${goalPath.has(id) ? "Supports your selected learning goal. " : "Part of your enrolled course. "}${v < 70 ? "Build this concept to 70% before advancing." : "Review to reach 90% mastery."}${impact ? ` Supports ${impact} later concept${impact === 1 ? "" : "s"}.` : ""}` } satisfies LearningRecommendation;
  }).sort((a, b) => {
    const rank = (r: LearningRecommendation) => r.kind === "done" ? 2 : r.kind === "blocked" ? 1 : 0;
    return rank(a) - rank(b) || b.priority - a.priority;
  });
}
export function buildDNA(data: Catalog, student: StudentProfile): LearningDNA {
  const records = relevantTopicIds(data, student).map(topicId => ({ topicId, mastery: masteryOf(student.mastery, topicId) }));
  const distribution: LearningDNA["distribution"] = { mastered: 0, developing: 0, progress: 0, improve: 0, locked: 0 };
  records.forEach(r => distribution[statusOf(data, r.topicId, student.mastery)]++);
  return { overall: average(records.map(r => r.mastery)), courses: data.courses.filter(c => student.courseIds.includes(c.id)).map(c => ({ courseId: c.id, mastery: average(c.topicIds.map(id => masteryOf(student.mastery, id))) })),
    strengths: [...records].filter(r => r.mastery >= 70).sort((a, b) => b.mastery - a.mastery),
    weaknesses: [...records].filter(r => r.mastery < 70).sort((a, b) => a.mastery - b.mastery), distribution };
}
export const relevantTools = (data: Catalog, student: StudentProfile) => [...new Set(data.courses.filter(c => student.courseIds.includes(c.id)).flatMap(c => c.tools))];
export function matchPartners(data: Catalog, student: StudentProfile) {
  const ids = relevantTopicIds(data, student);
  return data.partners.filter(p => p.courseIds.some(id => student.courseIds.includes(id))).map(partner => {
    const sharedCourses = partner.courseIds.filter(id => student.courseIds.includes(id));
    const sharedGoals = partner.goalIds.filter(id => student.goalIds.includes(id));
    const theyHelp = ids.filter(id => masteryOf(student.mastery, id) < 70 && masteryOf(partner.mastery, id) >= 70);
    const youHelp = ids.filter(id => masteryOf(student.mastery, id) >= 70 && masteryOf(partner.mastery, id) < 70 && id in partner.mastery);
    const similar = ids.filter(id => id in partner.mastery && Math.abs(masteryOf(student.mastery, id) - masteryOf(partner.mastery, id)) < 20).length;
    const score = Math.min(98, 35 + sharedCourses.length * 10 + sharedGoals.length * 8 + theyHelp.length * 8 + youHelp.length * 5 + similar * 3 + (partner.method === student.method ? 5 : 0));
    return { partner, sharedCourses, sharedGoals, theyHelp, youHelp, score };
  }).sort((a, b) => b.score - a.score);
}
export const blendMastery = (before: number, score: number) => Math.round(before * 0.4 + score * 0.6);
