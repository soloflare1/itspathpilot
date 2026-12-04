import { topics as oldTopics, documents as oldDocuments, courseQA, problems as oldProblems } from "@/lib/pp/sample";
import type { Catalog, Course, Topic, Assessment, CourseAnswer, CourseDocument, CodingProblem, StudentProfile } from "./types";

const departments = [
  { id: "cse", name: "Computer Science and Engineering (CSE)", faculty: "Engineering and Technology" },
  { id: "eee", name: "Electrical and Electronic Engineering (EEE)", faculty: "Engineering and Technology" },
  { id: "ce", name: "Civil Engineering (CE)", faculty: "Engineering and Technology" },
  { id: "bba", name: "Business Administration (BBA)", faculty: "Business" },
  { id: "accounting", name: "Accounting", faculty: "Business" },
  { id: "finance", name: "Finance", faculty: "Business" },
  { id: "english", name: "English", faculty: "Arts and Social Sciences" },
  { id: "economics", name: "Economics", faculty: "Arts and Social Sciences" },
  { id: "sociology", name: "Sociology", faculty: "Arts and Social Sciences" },
];
const topic = (id: string, title: string, description: string, prereqs: string[], sections: [string, string][] = []): Topic => ({
  id, title, description, prereqs, minutes: 25,
  subtopics: (sections.length ? sections : [[title, description]]).map(([name, text], i) => ({ id: `${id}-${i}`, title: name ?? title, explanation: text ?? description })),
  resources: [
    { title: `${title}: concept notes`, text: description + " Explain the concept in your own words, then compare it with the worked example.", method: "Reading" },
    { title: `${title}: worked example`, text: (sections[0]?.[1] ?? description) + " Sketch the relationships between the inputs and the result.", method: "Visual" },
    { title: `${title}: guided practice`, text: (sections[1]?.[1] ?? description) + " Work through one example, change one input, and explain what changes.", method: "Practice-first" },
  ],
});
const topics: Topic[] = oldTopics.map(t => topic(t.id, t.title, t.description, t.id === "ptr" ? ["fn", "arr"] : t.id === "ll" ? ["mem"] : t.prereqs, [[t.title, t.whyHard]]));
topics.push(topic("mem", "Dynamic Memory Allocation", "Create and release objects at runtime; understand ownership, lifetime and memory leaks.", ["ptr"], [
  ["Allocation and lifetime", "In C++, new creates an object on the heap and returns its address. The object outlives the local pointer until delete is called."],
  ["Ownership and cleanup", "Each allocation needs an owner. Pair new with delete, or prefer a smart pointer; never dereference a released address."],
]));
const courses: Course[] = [];
function addCourse(id: string, departmentId: string, title: string, code: string, topicIds: string[], semester: number, coding = false) {
  courses.push({ id, departmentId, programId: `${departmentId}-degree`, title, code, topicIds, semester, tools: coding ? ["coding", "assistant"] : ["assistant"], languages: coding ? ["C", "C++", "Python", "Java"] : [], instructor: "Dr. Farhana Akter · sample faculty" });
}
function chain(courseId: string, names: [string, string, string[]][]) {
  names.forEach(([id, title, prereqs]) => topics.push(topic(id, title, explanations[id] ?? title, prereqs)));
  return names.map(([id]) => id);
}
const explanations: Record<string, string> = {
  objects: "An object combines state and behaviour. A class defines the fields and methods shared by its instances.",
  inherit: "Inheritance models an is-a relationship; a derived class reuses and extends a base class.",
  poly: "Polymorphism lets a common interface dispatch behaviour to different implementations.",
  complexity: "Big-O expresses how resource use grows with input size. A loop over n items is O(n); halving a range is O(log n).",
  recursion: "A recursive function reduces a problem to a smaller instance, with a base case that stops the recursion.",
  graphs: "A graph contains vertices and edges. Breadth-first search uses a queue to visit vertices by distance.",
  relational: "A relational table has rows, columns and a primary key. Foreign keys connect related tables.",
  sql: "SELECT reads rows, WHERE filters them and JOIN combines related tables through matching keys.",
  normal: "Normalisation reduces duplicated facts. Third normal form removes dependencies between non-key attributes.",
  process: "A process is a running program with its own address space; threads share the process's resources.",
  scheduling: "A scheduler chooses which ready process runs next; round-robin shares CPU time in fixed quanta.",
  virtual: "Virtual memory maps a process's logical addresses to physical frames using page tables.",
  layers: "Network layers separate responsibilities: application, transport, network and link.",
  ip: "IP addressing identifies hosts and networks. A subnet prefix determines which address bits belong to the network.",
  tcp: "TCP provides an ordered, reliable byte stream using sequence numbers, acknowledgements and retransmission.",
};
addCourse("pf", "cse", "Programming Fundamentals (C++)", "CSE 1101", ["var", "cond", "loop", "fn", "arr", "ptr"], 1, true);
addCourse("oop", "cse", "Object-Oriented Programming", "CSE 1203", chain("oop", [["objects", "Classes and Objects", ["fn"]], ["inherit", "Inheritance", ["objects"]], ["poly", "Polymorphism", ["inherit"]]]), 2, true);
addCourse("ds", "cse", "Data Structures", "CSE 2101", ["arr", "ptr", "mem", "ll"], 3, true);
addCourse("algo", "cse", "Algorithms", "CSE 2201", chain("algo", [["complexity", "Complexity Analysis", ["loop"]], ["recursion", "Recursion", ["fn"]], ["graphs", "Graph Traversal", ["ll", "recursion"]]]), 4, true);
addCourse("db", "cse", "Database Management Systems", "CSE 2203", chain("db", [["relational", "Relational Model", []], ["sql", "SQL and Joins", ["relational"]], ["normal", "Normalisation", ["sql"]]]), 4);
addCourse("os", "cse", "Operating Systems", "CSE 3101", chain("os", [["process", "Processes and Threads", []], ["scheduling", "CPU Scheduling", ["process"]], ["virtual", "Virtual Memory", ["mem", "process"]]]), 5);
addCourse("net", "cse", "Computer Networks", "CSE 3103", chain("net", [["layers", "Network Layers", []], ["ip", "IP Addressing", ["layers"]], ["tcp", "TCP and Reliability", ["ip"]]]), 5);

const disciplineData: [string, string, string, [string, string, string, string][]][] = [
  ["eee", "circuits", "Circuit Analysis", [
    ["voltage", "Voltage and Current", "Voltage is energy per unit charge; current is charge flow per unit time.", "Which unit measures electric current?|Ampere|Volt|Ohm|Watt"],
    ["ohm", "Ohm’s Law", "For an ohmic resistor, V = IR. A 10-ohm resistor with 2 amperes has a 20-volt drop.", "A 10-ohm resistor carries 2 A. What is the voltage?|20 V|5 V|12 V|200 V"],
    ["kirchhoff", "Kirchhoff’s Laws", "Conservation of charge makes currents sum to zero at a junction; conservation of energy makes voltages sum to zero around a loop.", "Which principle underlies Kirchhoff’s current law?|Conservation of charge|Conservation of mass|Increasing resistance|Magnetism"],
  ]],
  ["bba", "business", "Principles of Management", [
    ["planning", "Planning and Objectives", "Planning defines measurable objectives and allocates resources to achieve them.", "Which is a measurable objective?|Increase sales by 10% this quarter|Do better|Be successful|Work harder"],
    ["organising", "Organisational Structure", "Organising assigns responsibilities, authority and reporting relationships so teams can execute plans.", "What does an organisational chart primarily show?|Reporting relationships|Cash flow|Product prices|Market demand"],
    ["strategy", "Strategic Decision-Making", "A SWOT analysis links internal strengths and weaknesses to external opportunities and threats.", "Which is an external factor in SWOT?|Opportunity|Strength|Internal skill|Existing equipment"],
  ]],
  ["ce", "statics", "Engineering Mechanics", [
    ["forces", "Force Vectors", "A force has magnitude and direction; components resolve it along coordinate axes.", "Which quantity is a vector?|Force|Mass|Temperature|Time"],
    ["equilibrium", "Static Equilibrium", "An object in static equilibrium has zero net force and zero net moment.", "For static equilibrium, net force equals?|Zero|Mass|Velocity|One newton"],
    ["trusses", "Truss Analysis", "The method of joints applies equilibrium equations to determine axial forces in truss members.", "The method of joints uses which equations?|Equilibrium equations|Heat equations|Cash-flow equations|Wave equations"],
  ]],
  ["accounting", "accounts", "Financial Accounting", [
    ["equation", "Accounting Equation", "Assets = Liabilities + Equity. Every recorded transaction preserves this equality.", "Assets equal?|Liabilities plus equity|Revenue minus expense|Cash only|Equity minus liabilities"],
    ["entries", "Double-Entry Bookkeeping", "Each transaction records equal total debits and credits across at least two accounts.", "In double-entry bookkeeping, total debits equal?|Total credits|Profit|Assets only|Revenue"],
    ["statements", "Financial Statements", "The balance sheet reports financial position; the income statement reports performance over a period.", "Which report shows financial position at a date?|Balance sheet|Income statement|Sales invoice|Purchase order"],
  ]],
  ["finance", "financial", "Corporate Finance", [
    ["timevalue", "Time Value of Money", "Money today can earn a return; future cash flows are discounted to compare them at a common date.", "Discounting converts future cash flows into?|Present value|Gross revenue|Tax|Inventory"],
    ["discount", "Discounted Cash Flow", "Present value = future cash flow divided by (1 + rate) raised to the number of periods.", "100 received in one year at 10% has present value approximately?|90.91|110|100|10"],
    ["npv", "Net Present Value", "NPV subtracts initial investment from the present value of future cash flows; a positive NPV creates value at the chosen discount rate.", "A positive NPV generally means?|Value exceeds investment|Investment is zero|Revenue is negative|No risk exists"],
  ]],
  ["english", "literature", "Literary Analysis", [
    ["close", "Close Reading", "Close reading examines specific words, imagery and patterns before forming an interpretation.", "Which best supports a literary interpretation?|Specific textual evidence|An unrelated opinion|The book price|A guess"],
    ["devices", "Literary Devices", "A metaphor describes one thing as another to build an implied comparison; imagery appeals to the senses.", "‘Hope is a bird’ is an example of?|Metaphor|Footnote|Chronology|Bibliography"],
    ["argument", "Critical Argument", "A critical argument combines a focused thesis with textual evidence and an explanation connecting the two.", "What connects evidence to a thesis?|Analysis|Page count|Font size|Publication price"],
  ]],
  ["economics", "micro", "Microeconomics", [
    ["demand", "Supply and Demand", "Demand describes quantity buyers want at each price; supply describes quantity sellers offer.", "Holding other factors constant, a price rise typically reduces?|Quantity demanded|Production costs|All supply|Income"],
    ["elasticity", "Price Elasticity", "Price elasticity is percentage change in quantity demanded divided by percentage change in price.", "Quantity falls 20% when price rises 10%. Absolute elasticity is?|2|0.5|10|20"],
    ["markets", "Market Structures", "Perfect competition has many price-taking firms; monopoly has a single seller with barriers to entry.", "A single seller with high entry barriers describes?|Monopoly|Perfect competition|A household|A labour union"],
  ]],
  ["sociology", "social", "Introduction to Sociology", [
    ["norms", "Social Norms", "Norms are shared expectations that guide behaviour in a social group.", "Social norms are best described as?|Shared behavioural expectations|Biological traits|Individual income|Legal records only"],
    ["institutions", "Social Institutions", "Institutions such as family and education organise recurring social needs through durable roles and rules.", "Which is a social institution?|Education|A single opinion|A weather event|A mineral"],
    ["research", "Sociological Research", "Research separates observation from interpretation and uses transparent methods to examine social patterns.", "Which improves the reliability of a study?|Transparent repeatable methods|Only personal anecdotes|Hiding the sample|Changing results"],
  ]],
];
const assessments: Assessment[] = [];
for (const [dep, id, title, concepts] of disciplineData) {
  concepts.forEach(([tid, name, text], i) => topics.push(topic(tid, name, text, i === 0 ? [] : [concepts[i - 1]?.[0] ?? ""])));
  addCourse(id, dep, title, `${dep.toUpperCase()} 1101`, concepts.map(c => c[0]), 1);
  assessments.push({ id: `${id}-check`, courseId: id, title: `${title} Check-in`, questions: concepts.map(([tid, , text, raw]) => {
    const [prompt = "", correct = "", ...distractors] = raw.split("|");
    return { prompt, options: [distractors[0] ?? "", correct, ...distractors.slice(1)], answer: 1, topicId: tid, explanation: text };
  }) });
}
assessments.push({ id: "ds-check", courseId: "ds", title: "Pointers & Linked Lists Diagnostic", questions: [
  { prompt: "If int *p = &x, what does *p give?", options: ["The address of p", "The value of x", "The type of x", "The array size"], answer: 1, topicId: "ptr", explanation: "The * operator dereferences p to read the value stored at the address it holds." },
  { prompt: "Which expression obtains the address of x?", options: ["*x", "x++", "&x", "sizeof(x)"], answer: 2, topicId: "ptr", explanation: "The address-of operator & produces a pointer to x." },
  { prompt: "Which C++ expression creates an integer on the heap?", options: ["int x;", "new int(5)", "delete x", "return 5"], answer: 1, topicId: "mem", explanation: "new int(5) allocates an integer with value 5 and returns its address." },
  { prompt: "What should follow a matching scalar new allocation when no longer needed?", options: ["delete", "continue", "break", "return"], answer: 0, topicId: "mem", explanation: "delete releases a scalar allocation. Modern C++ normally prefers automatic ownership through smart pointers." },
  { prompt: "What does a singly linked list node store?", options: ["Only an index", "Data and a pointer to the next node", "The whole array", "Only a length"], answer: 1, topicId: "ll", explanation: "Each node stores a value and a next pointer. The last node points to null." },
  { prompt: "To insert a node at the head, which order is correct?", options: ["head = node; node->next = head", "Delete head first", "node->next = head; head = node", "Sort every node"], answer: 2, topicId: "ll", explanation: "First preserve the old head in node->next, then move head to the new node." },
] });
for (const c of courses.filter(c => c.departmentId === "cse" && c.id !== "ds")) {
  const qs = c.topicIds.slice(0, 3).map(id => {
    const t = topics.find(t => t.id === id);
    return { prompt: `Which statement correctly describes ${t?.title ?? id}?`, options: ["It removes all prerequisite requirements.", t?.description ?? id, "It applies only to a single input.", "It needs no underlying concepts."], answer: 1, topicId: id, explanation: t?.description ?? id };
  });
  assessments.push({ id: `${c.id}-check`, courseId: c.id, title: `${c.title} Check-in`, questions: qs });
}
const documents: CourseDocument[] = oldDocuments.map(d => ({ id: d.id, courseId: d.courseId, title: d.title, pages: d.sections }));
const answers: CourseAnswer[] = courseQA.map(q => ({ id: q.id, courseId: "ds", question: q.question, answer: q.answer, related: q.related, citations: q.citations.map(c => ({ documentId: c.docId, page: c.page })) }));
for (const c of courses) {
  const d: CourseDocument = { id: `${c.id}-notes`, courseId: c.id, title: `${c.title} — Concept Notes`, pages: c.topicIds.map((id, i) => ({ page: i + 1, heading: topics.find(t => t.id === id)?.title ?? id, text: topics.find(t => t.id === id)?.description ?? id })) };
  documents.push(d);
  c.topicIds.forEach((id, i) => {
    const t = topics.find(t => t.id === id);
    answers.push({ id: `${c.id}-${id}-qa`, courseId: c.id, question: `How does ${t?.title ?? id} work?`, answer: t?.description ?? id, related: [id, ...(t?.prereqs ?? [])], citations: [{ documentId: d.id, page: i + 1 }] });
  });
}
export const catalog: Catalog = {
  universities: [{ id: "demo", name: "Aether University (sample)" }, { id: "custom", name: "Other university" }], departments,
  programs: departments.map(d => ({ id: `${d.id}-degree`, departmentId: d.id, name: `${d.faculty === "Engineering and Technology" ? "BSc" : d.faculty === "Business" ? "Bachelor of Business" : "BA / BSS"} · ${d.name}` })),
  semesters: Array.from({ length: 8 }, (_, i) => ({ id: `semester-${i + 1}`, number: i + 1, name: `Semester ${i + 1}` })),
  courses, topics, assessments, documents, answers,
  partners: [
    { id: "tanvir", name: "Tanvir Ahmed", departmentId: "cse", courseIds: ["ds", "pf"], goalIds: ["ll"], mastery: { ptr: 95, mem: 90, ll: 88, arr: 58 }, method: "Practice-first" },
    { id: "priya", name: "Priya Sen", departmentId: "cse", courseIds: ["ds", "algo"], goalIds: ["ll", "graphs"], mastery: { ptr: 88, mem: 82, ll: 94, arr: 92 }, method: "Visual" },
    ...disciplineData.map(([dep, id, , concepts], i) => ({ id: `peer-${dep}`, name: ["Imran Hasan", "Nadia Karim", "Sami Ahmed", "Lamia Islam", "Farah Khan", "Meera Das", "Arif Rahman", "Raisa Sen"][i] ?? "Peer learner", departmentId: dep, courseIds: [id], goalIds: [concepts[2]?.[0] ?? ""], mastery: Object.fromEntries(concepts.map(([tid], j) => [tid, [92, 85, 55][j] ?? 0])), method: "Visual" as const })),
  ],
  groups: [
    { id: "pointers", name: "Pointer Practice Circle", courseId: "ds", focus: ["ptr", "mem"], schedule: "Mon · 9:00 am", members: 6 },
    { id: "linked", name: "Linked List Workshop", courseId: "ds", focus: ["ll", "mem"], schedule: "Wed · 6:00 pm", members: 8 },
    ...disciplineData.map(([dep, id, title, concepts]) => ({ id: `${dep}-group`, name: `${title} Study Circle`, courseId: id, focus: concepts.map(c => c[0]), schedule: "Thu · 5:00 pm", members: 5 })),
  ],
};
export const sampleStudents: StudentProfile[] = [
  { id: "rafi", name: "Rafi Hossain", universityId: "demo", departmentId: "cse", programId: "cse-degree", semester: 3, courseIds: ["pf", "ds"], goalIds: ["ll"], method: "Practice-first", weeklyGoal: 300, mastery: { var: 96, cond: 94, loop: 91, fn: 92, arr: 88, ptr: 35, mem: 28, ll: 18 } },
  { id: "aisha", name: "Aisha Rahman", universityId: "demo", departmentId: "eee", programId: "eee-degree", semester: 1, courseIds: ["circuits"], goalIds: ["kirchhoff"], method: "Visual", weeklyGoal: 240, mastery: { voltage: 93, ohm: 38, kirchhoff: 20 } },
  { id: "nadia", name: "Nadia Karim", universityId: "demo", departmentId: "bba", programId: "bba-degree", semester: 1, courseIds: ["business"], goalIds: ["strategy"], method: "Reading", weeklyGoal: 210, mastery: { planning: 94, organising: 42, strategy: 25 } },
];
const listCode: Required<CodingProblem["code"]> = {
  "C++": { starter: "struct Node { int value; Node* next; };\nNode* pushFront(Node* head, int value) {\n    // allocate, link, return\n}", solution: "Node* pushFront(Node* head, int value) {\n    Node* node = new Node{value, head};\n    return node;\n}" },
  C: { starter: "typedef struct Node { int value; struct Node* next; } Node;\nNode* pushFront(Node* head, int value) {\n    // allocate, link, return\n}", solution: "Node* pushFront(Node* head, int value) {\n    Node* node = malloc(sizeof(Node));\n    if (node == NULL) return head;\n    node->value = value;\n    node->next = head;\n    return node;\n}" },
  Python: { starter: "class Node:\n    def __init__(self, value, next=None):\n        self.value, self.next = value, next\n\ndef push_front(head, value):\n    # create and link a node\n    pass", solution: "def push_front(head, value):\n    return Node(value, head)" },
  Java: { starter: "class Node {\n    int value; Node next;\n    Node(int v, Node n) { value = v; next = n; }\n}\nNode pushFront(Node head, int value) {\n    // create and link a node\n}", solution: "Node pushFront(Node head, int value) {\n    return new Node(value, head);\n}" },
};
export const codingProblems: CodingProblem[] = [{
  id: "push-front", title: "Insert at the head of a linked list", topicId: "ll", description: "Given a head node and a value, return the new head after inserting the value at the front. Preserve the existing chain.",
  hints: ["A node contains a value and a link. What should the new node point to?", "Preserve the old head as the new node’s next link before changing the head.", "Allocate a node, store the value, set next to the old head, then return the new node."],
  explanation: "Linking the new node to the old head preserves every existing node. The returned node becomes the new head. Time O(1), additional space O(1). C and C++ need explicit cleanup; Java and Python manage object lifetimes automatically.", sampleInput: "head: 2 → 3 → null, value: 1", sampleOutput: "1 → 2 → 3 → null", code: listCode,
}, ...oldProblems.map(p => ({ id: p.id, title: p.title, topicId: p.topicId, description: p.description, hints: p.hints, explanation: p.explanation, sampleInput: p.sampleInput, sampleOutput: p.sampleOutput, code: { "C++": { starter: p.starter, solution: p.solution } } }))];
