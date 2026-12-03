// SAMPLE DATA ONLY — fictional students, peers, problems and course material for the AetherMind 2026 prototype.
import type { Assessment, CodingProblem, Course, CourseDocument, CourseQA, StudentProfile, StudyGroup, StudyPartner, Subject, Topic } from "./types";

export const subjects: Subject[] = [
  { id: "math", name: "Mathematics", short: "Math" },
  { id: "prog", name: "Programming", short: "Code" },
];

export const topics: Topic[] = [
  { id: "arith", subject: "math", title: "Basic Arithmetic", description: "Operations, order of operations and number sense.", difficulty: "Beginner", minutes: 45, prereqs: [], whyHard: "Errors usually come from order of operations, not the operations themselves.", x: 8, y: 50 },
  { id: "frac", subject: "math", title: "Fractions", description: "Equivalent fractions, common denominators and ratio reasoning.", difficulty: "Beginner", minutes: 60, prereqs: ["arith"], whyHard: "Adding fractions needs a common denominator, which relies on fluent multiplication.", x: 25, y: 24 },
  { id: "alg", subject: "math", title: "Algebra Foundations", description: "Variables, expressions and combining like terms.", difficulty: "Intermediate", minutes: 90, prereqs: ["arith", "frac"], whyHard: "Coefficients are often fractional, so weak fraction skills surface here first.", x: 42, y: 58 },
  { id: "lin", subject: "math", title: "Linear Equations", description: "Solving one- and two-step equations and graphing lines.", difficulty: "Intermediate", minutes: 120, prereqs: ["alg"], whyHard: "Isolating a variable means applying inverse operations to both sides of an expression.", x: 59, y: 26 },
  { id: "func", subject: "math", title: "Functions", description: "Notation, domain, range and function families.", difficulty: "Advanced", minutes: 150, prereqs: ["lin"], whyHard: "Function notation abstracts the substitution skills built in linear equations.", x: 76, y: 60 },
  { id: "quad", subject: "math", title: "Quadratic Equations", description: "Factoring, completing the square and the quadratic formula.", difficulty: "Advanced", minutes: 180, prereqs: ["alg", "func"], whyHard: "Needs fluent factoring (algebra) and reading parabolas as functions.", x: 92, y: 28 },
  { id: "var", subject: "prog", title: "Variables", description: "Types, assignment and expressions.", difficulty: "Beginner", minutes: 40, prereqs: [], whyHard: "Assignment (=) is often confused with mathematical equality.", x: 7, y: 50 },
  { id: "cond", subject: "prog", title: "Conditions", description: "if / else, boolean logic and comparisons.", difficulty: "Beginner", minutes: 50, prereqs: ["var"], whyHard: "Combining && and || correctly needs clear boolean reasoning.", x: 21, y: 24 },
  { id: "loop", subject: "prog", title: "Loops", description: "for / while loops, counters and accumulation.", difficulty: "Beginner", minutes: 70, prereqs: ["cond"], whyHard: "Off-by-one errors come from unclear loop conditions.", x: 35, y: 58 },
  { id: "fn", subject: "prog", title: "Functions", description: "Parameters, return values and scope.", difficulty: "Intermediate", minutes: 80, prereqs: ["loop"], whyHard: "Scope and return values require tracing code across call boundaries.", x: 50, y: 24 },
  { id: "arr", subject: "prog", title: "Arrays", description: "Indexing, traversal and searching.", difficulty: "Intermediate", minutes: 90, prereqs: ["loop"], whyHard: "Every array algorithm is a loop over indices — loop fluency is essential.", x: 64, y: 62 },
  { id: "ptr", subject: "prog", title: "Pointers", description: "Addresses, dereferencing and memory.", difficulty: "Advanced", minutes: 120, prereqs: ["arr"], whyHard: "Pointers generalise array indexing into raw memory addresses.", x: 79, y: 28 },
  { id: "ll", subject: "prog", title: "Linked Lists", description: "Nodes, traversal, insertion and deletion.", difficulty: "Advanced", minutes: 150, prereqs: ["ptr", "fn"], whyHard: "Every operation re-links pointers; functions keep the logic manageable.", x: 93, y: 60 },
];

const zero = { masteryBefore: {}, masteryAfter: {}, perTopic: {} };

export const students: StudentProfile[] = [
  {
    id: "aisha", name: "Aisha Rahman", initials: "AR", program: "BSc Computer Science", year: "Year 1", focusSubject: "math",
    headline: "Strong arithmetic, but a fractions gap is holding back algebra.",
    goals: ["Reach 70% in Algebra Foundations", "Prepare for Linear Equations midterm", "Start Data Structures confidently"],
    studyPreference: "Evening", studyStyle: "Visual", weeklyGoalMinutes: 300, weeklyMinutes: [42, 58, 30, 65, 48, 72, 25],
    masteryTrend: [31, 34, 36, 39, 42, 44, 46, 48],
    baseMastery: { arith: 92, frac: 34, alg: 48, lin: 30, func: 12, quad: 0, var: 88, cond: 80, loop: 72, fn: 55, arr: 46, ptr: 20, ll: 0 },
    history: [
      { id: "h1", assessmentId: "math-diag", date: "Nov 12", score: 3, total: 6, ...zero },
      { id: "h2", assessmentId: "prog-diag", date: "Nov 20", score: 4, total: 6, ...zero },
      { id: "h3", assessmentId: "math-diag", date: "Nov 28", score: 3, total: 6, ...zero },
    ],
    activities: [
      { id: "a1", title: "Lesson: Order of Operations", date: "Dec 2", kind: "lesson", topicId: "arith" },
      { id: "a2", title: "Diagnostic: Mathematics — 3/6", date: "Nov 28", kind: "quiz" },
      { id: "a3", title: "Coding: Find the maximum element", date: "Nov 26", kind: "coding", topicId: "arr" },
      { id: "a4", title: "Reviewed: Equivalent Fractions", date: "Nov 24", kind: "review", topicId: "frac" },
    ],
  },
  {
    id: "rafi", name: "Rafi Hossain", initials: "RH", program: "BSc Software Engineering", year: "Year 2", focusSubject: "prog",
    headline: "Confident C++ programmer; pointers are the gap before Data Structures.",
    goals: ["Master Pointers before Linked Lists", "Pass Data Structures lab exam", "Polish Functions in Mathematics"],
    studyPreference: "Morning", studyStyle: "Practice-first", weeklyGoalMinutes: 420, weeklyMinutes: [70, 65, 80, 55, 90, 40, 60],
    masteryTrend: [58, 60, 63, 65, 66, 68, 70, 71],
    baseMastery: { arith: 95, frac: 90, alg: 84, lin: 76, func: 58, quad: 30, var: 96, cond: 94, loop: 91, fn: 85, arr: 62, ptr: 35, ll: 18 },
    history: [
      { id: "h1", assessmentId: "prog-diag", date: "Nov 10", score: 4, total: 6, ...zero },
      { id: "h2", assessmentId: "math-diag", date: "Nov 18", score: 5, total: 6, ...zero },
      { id: "h3", assessmentId: "prog-diag", date: "Nov 30", score: 4, total: 6, ...zero },
    ],
    activities: [
      { id: "a1", title: "Coding: Binary search", date: "Dec 2", kind: "coding", topicId: "arr" },
      { id: "a2", title: "Course Assistant: Arrays vs Linked Lists", date: "Dec 1", kind: "course", topicId: "ll" },
      { id: "a3", title: "Diagnostic: Programming — 4/6", date: "Nov 30", kind: "quiz" },
      { id: "a4", title: "Study group: Pointer Practice Circle", date: "Nov 27", kind: "group", topicId: "ptr" },
    ],
  },
  {
    id: "meera", name: "Meera Das", initials: "MD", program: "BSc Mathematics (CS minor)", year: "Year 1", focusSubject: "prog",
    headline: "Excellent in mathematics; programming loops need attention.",
    goals: ["Write loops without off-by-one errors", "Finish the Coding Mentor beginner set", "Reach 90% in Functions (Math)"],
    studyPreference: "Weekend", studyStyle: "Reading", weeklyGoalMinutes: 240, weeklyMinutes: [20, 35, 0, 30, 15, 95, 80],
    masteryTrend: [52, 55, 57, 58, 60, 61, 61, 62],
    baseMastery: { arith: 97, frac: 93, alg: 91, lin: 88, func: 74, quad: 52, var: 70, cond: 52, loop: 36, fn: 20, arr: 10, ptr: 0, ll: 0 },
    history: [
      { id: "h1", assessmentId: "math-diag", date: "Nov 14", score: 6, total: 6, ...zero },
      { id: "h2", assessmentId: "prog-diag", date: "Nov 22", score: 2, total: 6, ...zero },
    ],
    activities: [
      { id: "a1", title: "Lesson: while loops", date: "Dec 1", kind: "lesson", topicId: "loop" },
      { id: "a2", title: "Diagnostic: Programming — 2/6", date: "Nov 22", kind: "quiz" },
      { id: "a3", title: "Reviewed: Function notation", date: "Nov 20", kind: "review", topicId: "func" },
    ],
  },
];

export const partners: StudyPartner[] = [
  { id: "p1", name: "Tanvir Ahmed", initials: "TA", program: "CSE · Year 2", strengths: ["ptr", "ll", "arr"], weaknesses: ["func", "quad"], goals: ["Pass Data Structures lab exam", "Polish Functions in Mathematics"], studyPreference: "Morning", bio: "Teaching assistant for the pointers lab; wants help with functions in maths." },
  { id: "p2", name: "Nadia Karim", initials: "NK", program: "Mathematics · Year 2", strengths: ["frac", "alg", "lin"], weaknesses: ["loop", "fn"], goals: ["Write loops without off-by-one errors", "Reach 70% in Algebra Foundations"], studyPreference: "Evening", bio: "Enjoys explaining algebra visually; learning to program in Python." },
  { id: "p3", name: "Sami Chowdhury", initials: "SC", program: "Software Eng. · Year 1", strengths: ["loop", "cond", "fn"], weaknesses: ["frac", "alg"], goals: ["Finish the Coding Mentor beginner set", "Reach 70% in Algebra Foundations"], studyPreference: "Weekend", bio: "Competitive programming beginner, needs stronger algebra." },
  { id: "p4", name: "Priya Sen", initials: "PS", program: "CSE · Year 3", strengths: ["ll", "fn", "func"], weaknesses: ["quad"], goals: ["Master Pointers before Linked Lists", "Start Data Structures confidently"], studyPreference: "Evening", bio: "Peer mentor for Data Structures; revising quadratics for a stats course." },
  { id: "p5", name: "Imran Hasan", initials: "IH", program: "EEE · Year 1", strengths: ["arith", "lin", "func"], weaknesses: ["arr", "ptr"], goals: ["Prepare for Linear Equations midterm", "Pass Data Structures lab exam"], studyPreference: "Morning", bio: "Strong at equation solving; arrays and memory are new to him." },
  { id: "p6", name: "Lamia Islam", initials: "LI", program: "Mathematics · Year 1", strengths: ["frac", "quad", "func"], weaknesses: ["var", "cond", "loop"], goals: ["Reach 90% in Functions (Math)", "Write loops without off-by-one errors"], studyPreference: "Weekend", bio: "Maths olympiad background, first programming course this term." },
];

export const groups: StudyGroup[] = [
  { id: "g1", name: "Fractions to Algebra Bridge", focus: ["frac", "alg"], members: ["p2", "p3"], schedule: "Tue & Thu · 7 pm", level: "Beginner" },
  { id: "g2", name: "Pointer Practice Circle", focus: ["ptr", "arr"], members: ["p1", "p5"], schedule: "Mon · 9 am", level: "Advanced" },
  { id: "g3", name: "Loops & Logic Lab", focus: ["loop", "cond", "fn"], members: ["p3", "p6"], schedule: "Sat · 11 am", level: "Beginner" },
  { id: "g4", name: "Linked List Workshop", focus: ["ll", "ptr", "fn"], members: ["p1", "p4"], schedule: "Wed · 6 pm", level: "Advanced" },
  { id: "g5", name: "Equations & Functions", focus: ["lin", "func", "quad"], members: ["p5", "p6"], schedule: "Sun · 4 pm", level: "Intermediate" },
];

export const assessments: Assessment[] = [
  { id: "math-diag", subject: "math", title: "Mathematics Diagnostic", minutes: 8, questions: [
    { q: "Evaluate: 8 + 2 × (6 − 1)", options: ["50", "18", "20", "15"], answer: 1, topic: "arith", explain: "Brackets first (5), then multiply (10), then add: 18." },
    { q: "What is 3/4 + 1/8?", options: ["4/12", "7/8", "1/2", "5/8"], answer: 1, topic: "frac", explain: "3/4 = 6/8, so 6/8 + 1/8 = 7/8." },
    { q: "Which fraction equals 0.4?", options: ["1/4", "4/5", "2/5", "4/100"], answer: 2, topic: "frac", explain: "0.4 = 4/10 = 2/5." },
    { q: "Simplify: 4x + 3 − 2x + 5", options: ["2x + 8", "6x + 8", "2x − 2", "6x + 2"], answer: 0, topic: "alg", explain: "Combine like terms: (4x − 2x) + (3 + 5) = 2x + 8." },
    { q: "Solve for x: 2x + 6 = 14", options: ["x = 10", "x = 3", "x = 4", "x = 8"], answer: 2, topic: "lin", explain: "Subtract 6: 2x = 8, divide by 2: x = 4." },
    { q: "If f(x) = x² + 1, what is f(3)?", options: ["7", "10", "9", "6"], answer: 1, topic: "func", explain: "3² + 1 = 10." },
  ] },
  { id: "prog-diag", subject: "prog", title: "Programming Diagnostic", minutes: 8, questions: [
    { q: "After `int a = 5; a = a + 2;` what is a?", options: ["5", "2", "7", "Error"], answer: 2, topic: "var", explain: "Assignment stores 5 + 2 = 7 back into a." },
    { q: "`if (x > 3 && x < 8)` is true for which x?", options: ["3", "8", "5", "10"], answer: 2, topic: "cond", explain: "Only 5 is strictly between 3 and 8." },
    { q: "How many times does `for (i = 0; i < 5; i++)` run?", options: ["4", "5", "6", "Infinite"], answer: 1, topic: "loop", explain: "i takes 0, 1, 2, 3, 4 — five iterations." },
    { q: "What does a function return if it has `return a * b;` with a=3, b=4?", options: ["7", "34", "12", "Nothing"], answer: 2, topic: "fn", explain: "The return value is 3 × 4 = 12." },
    { q: "For `int arr[4] = {2, 4, 6, 8};` what is arr[2]?", options: ["4", "6", "2", "8"], answer: 1, topic: "arr", explain: "Indexing starts at 0, so arr[2] is the third element, 6." },
    { q: "If `int *p = &x;` what does `*p` give?", options: ["Address of x", "Value of x", "Address of p", "Error"], answer: 1, topic: "ptr", explain: "Dereferencing p reads the value stored at x's address." },
  ] },
];

export const problems: CodingProblem[] = [
  { id: "max", title: "Find the maximum element", difficulty: "Beginner", tags: ["Arrays", "Loops"], topicId: "arr", description: "Given an array of n integers, return the largest value.", sampleInput: "n = 5\narr = [3, 9, 2, 7, 5]", sampleOutput: "9", starter: "int findMax(int arr[], int n) {\n    // your code here\n}",
    hints: ["Think about which concept lets you visit every element once — a loop over indices.", "Keep a variable that remembers the largest value seen so far. What should it start as?", "Start best = arr[0]. For i from 1 to n−1, if arr[i] > best, update best. Return best after the loop."],
    explanation: "A single pass is enough: the running maximum is correct after each step, so after the last element it is the answer. Time O(n), space O(1).", solution: "int findMax(int arr[], int n) {\n    int best = arr[0];\n    for (int i = 1; i < n; i++)\n        if (arr[i] > best) best = arr[i];\n    return best;\n}" },
  { id: "rev", title: "Reverse a string", difficulty: "Beginner", tags: ["Strings", "Two pointers"], topicId: "arr", description: "Reverse the characters of a string in place.", sampleInput: "s = \"pilot\"", sampleOutput: "\"tolip\"", starter: "void reverse(string &s) {\n    // your code here\n}",
    hints: ["A string is an array of characters — indexing works the same way.", "Swap characters from both ends, moving inward.", "Use i = 0 and j = length−1. While i < j: swap s[i] and s[j], then i++ and j−−."],
    explanation: "Two pointers meet in the middle; each swap fixes two positions. Time O(n), space O(1).", solution: "void reverse(string &s) {\n    int i = 0, j = s.size() - 1;\n    while (i < j) swap(s[i++], s[j--]);\n}" },
  { id: "prime", title: "Check whether a number is prime", difficulty: "Beginner", tags: ["Loops", "Math"], topicId: "loop", description: "Return true if n is a prime number.", sampleInput: "n = 29", sampleOutput: "true", starter: "bool isPrime(int n) {\n    // your code here\n}",
    hints: ["A prime has no divisors other than 1 and itself — check divisibility with %.", "You don't need to test every number below n. Where can you stop?", "Return false if n < 2. Loop d from 2 while d × d ≤ n; if n % d == 0 return false. Otherwise return true."],
    explanation: "If n has a divisor larger than √n, it also has one smaller than √n, so checking up to √n suffices. Time O(√n).", solution: "bool isPrime(int n) {\n    if (n < 2) return false;\n    for (int d = 2; d * d <= n; d++)\n        if (n % d == 0) return false;\n    return true;\n}" },
  { id: "freq", title: "Count character frequencies", difficulty: "Intermediate", tags: ["Arrays", "Hashing"], topicId: "arr", description: "Count how many times each lowercase letter appears in a string.", sampleInput: "s = \"banana\"", sampleOutput: "a:3 b:1 n:2", starter: "void countFreq(string s) {\n    // your code here\n}",
    hints: ["Each letter can map to a fixed position — think of an array of 26 counters.", "Convert a character to an index with c − 'a'.", "Create int count[26] = {0}. For each c in s, count[c − 'a']++. Then print letters with count > 0."],
    explanation: "Direct indexing turns each lookup into O(1), so the whole count is O(n) with O(1) extra space.", solution: "void countFreq(string s) {\n    int count[26] = {0};\n    for (char c : s) count[c - 'a']++;\n    for (int i = 0; i < 26; i++)\n        if (count[i]) cout << char('a' + i) << ':' << count[i] << ' ';\n}" },
  { id: "bsearch", title: "Binary search", difficulty: "Intermediate", tags: ["Arrays", "Divide & conquer"], topicId: "arr", description: "Find the index of target in a sorted array, or −1.", sampleInput: "arr = [1, 4, 7, 9, 12], target = 9", sampleOutput: "3", starter: "int search(int arr[], int n, int target) {\n    // your code here\n}",
    hints: ["The array is sorted — comparing with the middle tells you which half to discard.", "Track a low and high boundary and shrink the range each step.", "lo = 0, hi = n−1. While lo ≤ hi: mid = lo + (hi−lo)/2. If equal return mid; if smaller, lo = mid+1; else hi = mid−1. Return −1."],
    explanation: "Each comparison halves the search space, giving O(log n) time.", solution: "int search(int arr[], int n, int target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;\n    }\n    return -1;\n}" },
  { id: "sort", title: "Sort an array", difficulty: "Intermediate", tags: ["Arrays", "Sorting"], topicId: "loop", description: "Sort an array of integers in ascending order without library sort.", sampleInput: "arr = [5, 1, 4, 2]", sampleOutput: "[1, 2, 4, 5]", starter: "void sortArr(int arr[], int n) {\n    // your code here\n}",
    hints: ["Repeated comparison of neighbours can gradually move large values to the end.", "After each full pass, the largest unsorted value is in its final place.", "Outer loop i from 0 to n−2; inner loop j from 0 to n−2−i; swap arr[j] and arr[j+1] when out of order."],
    explanation: "Bubble sort is O(n²) but easy to reason about; it is a stepping stone to merge sort and quicksort.", solution: "void sortArr(int arr[], int n) {\n    for (int i = 0; i < n - 1; i++)\n        for (int j = 0; j < n - 1 - i; j++)\n            if (arr[j] > arr[j + 1]) swap(arr[j], arr[j + 1]);\n}" },
  { id: "dup", title: "Detect duplicates", difficulty: "Advanced", tags: ["Arrays", "Sets"], topicId: "fn", description: "Return true if any value appears at least twice.", sampleInput: "arr = [3, 1, 4, 1, 5]", sampleOutput: "true", starter: "bool hasDuplicate(vector<int> &a) {\n    // your code here\n}",
    hints: ["You need to remember which values you've already seen.", "A set gives fast membership checks — or sort first so duplicates sit side by side.", "Create an empty set. For each x: if x is in the set return true, else insert it. Return false at the end."],
    explanation: "A hash set gives O(n) average time; sorting gives O(n log n) with no extra structure.", solution: "bool hasDuplicate(vector<int> &a) {\n    unordered_set<int> seen;\n    for (int x : a) {\n        if (seen.count(x)) return true;\n        seen.insert(x);\n    }\n    return false;\n}" },
];

export const courses: Course[] = [
  { id: "ds", code: "CSE 2101", title: "Data Structures", instructor: "Dr. Farhana Akter (sample)", documents: ["l1", "l2", "l3"], topics: ["arr", "ptr", "ll", "fn"] },
];

export const documents: CourseDocument[] = [
  { id: "l1", courseId: "ds", title: "Lecture 01 — Introduction to Data Structures", kind: "Lecture slides", pages: 24, sections: [
    { page: 3, heading: "What is a data structure?", text: "A data structure is a way of organising data so that operations such as search, insertion and deletion can be performed efficiently." },
    { page: 9, heading: "Abstract data types", text: "An ADT defines behaviour (operations) independently of implementation. A list ADT can be implemented with an array or a linked list." },
    { page: 17, heading: "Measuring efficiency", text: "We compare structures by the time complexity of their operations, written in Big-O notation." },
  ] },
  { id: "l2", courseId: "ds", title: "Lecture 02 — Arrays and Linked Lists", kind: "Lecture slides", pages: 31, sections: [
    { page: 4, heading: "Arrays", text: "Arrays store elements in contiguous memory, so any element can be accessed in O(1) time by index. Their size is fixed at creation." },
    { page: 12, heading: "Linked lists", text: "A linked list stores elements in nodes; each node holds data and a pointer to the next node. Nodes may be scattered in memory." },
    { page: 18, heading: "Comparison", text: "Arrays offer O(1) random access but O(n) insertion in the middle. Linked lists offer O(1) insertion once the position is known, but O(n) access by index." },
  ] },
  { id: "l3", courseId: "ds", title: "Lecture 03 — Stack and Queue", kind: "Lecture slides", pages: 27, sections: [
    { page: 5, heading: "Stack (LIFO)", text: "A stack supports push and pop at one end only. The last element pushed is the first removed." },
    { page: 14, heading: "Queue (FIFO)", text: "A queue adds at the rear and removes from the front. The first element added is the first removed." },
    { page: 21, heading: "Implementations", text: "Both stacks and queues can be implemented with arrays or linked lists; a circular array avoids shifting in queues." },
  ] },
];

export const courseQA: CourseQA[] = [
  { id: "q1", question: "What is the difference between an array and a linked list?", keywords: ["array", "linked", "difference"], answer: "An array stores elements in contiguous memory, so you can jump to any index in O(1) time, but its size is fixed and inserting in the middle requires shifting elements (O(n)). A linked list stores each element in a separate node that points to the next one. It can grow freely and insert in O(1) once you hold the right node, but reaching the k-th element means walking the chain (O(n)).", citations: [{ docId: "l2", page: 4, excerpt: "Arrays store elements in contiguous memory… accessed in O(1) time by index." }, { docId: "l2", page: 18, excerpt: "Linked lists offer O(1) insertion once the position is known, but O(n) access by index." }], related: ["arr", "ll", "ptr"] },
  { id: "q2", question: "What is the difference between a stack and a queue?", keywords: ["stack", "queue"], answer: "A stack is Last-In-First-Out: you push and pop at the same end. A queue is First-In-First-Out: you add at the rear and remove from the front. Undo history behaves like a stack; a print queue behaves like a queue.", citations: [{ docId: "l3", page: 5, excerpt: "The last element pushed is the first removed." }, { docId: "l3", page: 14, excerpt: "The first element added is the first removed." }], related: ["arr", "ll"] },
  { id: "q3", question: "What is an abstract data type?", keywords: ["abstract", "adt"], answer: "An abstract data type describes what operations a structure supports, not how they are implemented. For example, a List ADT promises insert, delete and get — and can be built with either an array or a linked list.", citations: [{ docId: "l1", page: 9, excerpt: "An ADT defines behaviour (operations) independently of implementation." }], related: ["arr", "ll"] },
  { id: "q4", question: "How can a queue be implemented with an array?", keywords: ["implement", "circular", "queue array"], answer: "Keep front and rear indices into a fixed array. When rear reaches the end, wrap it around to index 0 (a circular array) so you never need to shift elements after dequeuing.", citations: [{ docId: "l3", page: 21, excerpt: "A circular array avoids shifting in queues." }], related: ["arr"] },
  { id: "q5", question: "Why do we use Big-O notation?", keywords: ["big-o", "big o", "complexity", "efficiency"], answer: "Big-O describes how the running time of an operation grows with input size, ignoring constant factors. It lets us compare data structures — e.g. O(1) array access versus O(n) linked-list access.", citations: [{ docId: "l1", page: 17, excerpt: "We compare structures by the time complexity of their operations, written in Big-O notation." }], related: ["arr", "ll"] },
];
