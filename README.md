
# PathPilot

### Find Your Gaps. Follow Your Path. Own Your Future.

**An Adaptive Learning Workspace for Smarter Academic Growth**

[Live Demo](https://itspathpilot.lovable.app/) | [Features](#key-features) | [Architecture](#project-architecture) | [Installation](#getting-started)

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-Frontend--Only-10B981?style=for-the-badge)

---

## Table of Contents

- [Overview](#overview)
- [Vision and Mission](#vision-and-mission)
- [What Makes PathPilot Different](#what-makes-pathpilot-different)
- [Key Features](#key-features)
- [Adaptive Learning Model](#adaptive-learning-model)
- [Supported Academic Disciplines](#supported-academic-disciplines)
- [Project Architecture](#project-architecture)
- [Technology Stack](#technology-stack)
- [Design System](#design-system)
- [Project Structure](#project-structure)
- [Website Experience](#website-experience)
- [Getting Started](#getting-started)
- [Data Privacy and Persistence](#data-privacy-and-persistence)
- [Scope and Limitations](#scope-and-limitations)
- [Future Direction](#future-direction)
- [Project Philosophy](#project-philosophy)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**PathPilot** is a university-wide adaptive learning workspace designed to help students understand what they know, identify their knowledge gaps, and determine what they should learn next.

Instead of following a one-size-fits-all learning journey, PathPilot connects course concepts, prerequisite knowledge, assessments, academic goals, and learning evidence into a unified academic experience.

It transforms academic progress into an understandable, goal-oriented learning journey.

### Core Objectives

- Discover knowledge gaps before they become learning obstacles.
- Understand how concepts connect through prerequisite relationships.
- Build personalized, prerequisite-first learning roadmaps.
- Track mastery through locally recorded assessment evidence.
- Make informed decisions about what to study next.

**Live Application:** [https://itspathpilot.lovable.app/](https://itspathpilot.lovable.app/)

---

## Vision and Mission

### Vision

To make adaptive, structured, and goal-oriented learning accessible across university disciplines.

### Mission

To empower students with a clear understanding of their academic strengths, knowledge gaps, and next learning opportunities.

## What Makes PathPilot Different

| Traditional Learning | PathPilot |
|---|---|
| Linear learning progression | Prerequisite-aware learning |
| Generic study recommendations | Goal-aware recommendations |
| Isolated assessments | Connected mastery evidence |
| Limited visibility into knowledge gaps | Concept-level knowledge mapping |
| Manual study planning | Adaptive learning roadmaps |
| Fragmented academic information | Unified learning workspace |

---

## Key Features

### 1. Academic Overview

A centralized dashboard that provides:

- Enrolled-course mastery overview.
- Recommended next learning concept.
- Identification of foundational knowledge gaps.
- Recent learning and assessment activity.
- Quick access to important academic modules.

### 2. Academic Profile

A configurable learner profile featuring:

- Department and academic program.
- Current semester and enrolled courses.
- Personal academic and learning goals.
- Study preferences.
- Weekly study targets.
- Browser-local profile persistence.
- Local workspace reset functionality.

### 3. Learning DNA

An academic mastery visualization system that helps students understand:

- Overall learning progress.
- Course-level mastery.
- Topic-level strengths and weaknesses.
- Assessment-based learning evidence.
- Areas requiring additional attention.

### 4. Knowledge Map

An interactive representation of academic knowledge relationships.

Students can:

- Explore connected course concepts.
- Understand prerequisite dependencies.
- Identify mastered and unmastered topics.
- Inspect individual topic details.
- Discover foundational concepts behind learning difficulties.

### 5. Adaptive Roadmap

A structured learning recommendation system built around prerequisite-first progression.

Features include:

- Knowledge-gap prioritization.
- Goal-aware recommendations.
- Dependency-based learning sequences.
- Guided practice opportunities.
- Continuously recalculated learning priorities.

### 6. Assessments

Course-based diagnostic and practice assessments.

Capabilities include:

- Course-specific assessments.
- Interactive question answering.
- Answer review and explanations.
- Local assessment result recording.
- Shared mastery updates across academic modules.

Assessment evidence contributes to the learner's local mastery model.

### 7. Course Assistant

A searchable academic assistance interface powered by curated sample content.

Students can:

- Search academic questions.
- Explore prepared explanations.
- Inspect illustrative lecture references.
- Open related course concepts.
- Navigate between connected learning topics.

### 8. Coding Mentor

A programming-focused learning environment available only for relevant programming courses.

Features include:

- Relevant-course access restrictions.
- Programming language selection.
- Curated coding exercises.
- Persistent local code drafts.
- Progressive hints.
- Conceptual explanations.
- Learning reflection.

**Note:** Code execution and automated code grading are not supported.

### 9. Study Groups

A local study-partner discovery experience featuring:

- Illustrative student profiles.
- Learning-interest comparisons.
- Local matching suggestions.
- Academic collaboration discovery.

Study groups are suggestions only. Real invitations and messaging are not implemented.

### 10. Analytics

An academic progress visualization module featuring:

- Course-level mastery.
- Concept-level mastery.
- Recorded assessment evidence.
- Learning progress insights.
- Knowledge development tracking.

---

## Adaptive Learning Model

PathPilot follows a structured academic hierarchy:

```text
University
    |
Department
    |
Program
    |
Semester
    |
Course
    |
Topic
    |
Subtopic
```

Each learning concept can contain:

- Prerequisite relationships.
- Learning resources.
- Assessment relationships.
- Mastery information.
- Connections to other academic concepts.

### Learning Engine

The adaptive learning engine uses deterministic, client-side rules to process curated academic data.

Its core responsibilities include:

1. Evaluating recorded learning evidence.
2. Recalculating topic mastery.
3. Identifying prerequisite knowledge gaps.
4. Evaluating academic learning goals.
5. Prioritizing concepts that need attention.
6. Generating updated learning recommendations.

All academic modules consume the same local learning state, ensuring that assessment evidence and mastery updates remain consistent throughout the workspace.

---

## Supported Academic Disciplines

| Faculty / Area | Available Departments |
|---|---|
| Engineering and Technology | CSE, EEE, Civil Engineering |
| Business Studies | BBA, Accounting, Finance |
| Arts and Humanities | English |
| Social Sciences | Economics, Sociology |

*The included academic catalog is illustrative and does not represent an official university curriculum.*

---

## Project Architecture

PathPilot is designed around three independent academic layers.

### 1. Academic Catalog

Responsible for structured academic content:

- Departments and programs.
- Semester and course information.
- Topics and subtopics.
- Prerequisite relationships.
- Curated resources and exercises.

### 2. Pure Learning Engine

Responsible for deterministic learning calculations:

- Mastery evaluation.
- Knowledge-gap identification.
- Prerequisite analysis.
- Roadmap prioritization.
- Goal-aware recommendations.

The engine accepts catalog data rather than relying on department-specific learning logic.

### 3. Client-Side Persistent Store

Responsible for:

- Shared learner state.
- Academic profile information.
- Assessment evidence.
- Learning progress.
- Code drafts.
- Browser-local persistence.

All academic pages read from the same store, keeping learning information synchronized across the workspace.

### Architecture Principles

- Frontend-only academic functionality.
- Separation of catalog, learning logic, and persistence.
- Reusable and modular components.
- Deterministic learning calculations.
- Shared academic state.
- No external academic service dependencies.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface development |
| TypeScript | Type safety and maintainability |
| TanStack Start | Application framework |
| TanStack Router | Type-safe route management |
| Tailwind CSS v4 | Utility-first styling |
| shadcn/ui | Reusable UI components |
| Radix UI | Accessible component primitives |
| Lucide React | Interface iconography |
| Vitest | Unit and application testing |
| Bun | Package management and development scripts |

---

## Design System

PathPilot follows a modern academic SaaS design language.

| Design Token | Purpose |
|---|---|
| Porcelain | Clean and comfortable backgrounds |
| Emerald | Learning progress and primary actions |
| Charcoal | Strong text hierarchy |
| Coral / Rose | Secondary highlights and chart accents |
| Blue | Supporting data visualization accents |

### Interface Characteristics

- Light theme by default.
- Dark theme token variants.
- Responsive desktop and mobile layouts.
- Shared navigation patterns.
- Accessible interaction states.
- Consistent spacing and typography.

---

## Project Structure

```text
src/
├── components/
│   └── site/
│       ├── Shared website components
│       ├── Navigation
│       ├── Footer
│       └── Website content
│
├── lib/
│   └── academic/
│       ├── Academic catalog
│       ├── Learning engine
│       ├── Persistent client store
│       └── Academic utilities
│
├── routes/
│   ├── Website pages
│   ├── Academic workspace pages
│   └── Application routes
│
├── styles.css
│   └── Global design tokens and styles
│
└── Generated router tree
```

**Important:** The generated router tree is framework-managed and must not be edited manually.

---

## Website Experience

PathPilot includes a dedicated public-facing website alongside its academic workspace.

| Page | Description |
|---|---|
| Home | University photo slideshow, navigation, and workspace entry points |
| The Platform | Detailed academic module descriptions |
| How It Works | Learner profile → assessment → roadmap journey |
| What's Next | Clearly identified future product concepts |

### Homepage Slideshow

The homepage includes:

- Full-width university photography.
- Previous and next navigation.
- Direct slide selection.
- Automatic slide advancement.
- Play and pause controls.
- Touch-swipe navigation.
- Reduced-motion support.

### Shared Website Experience

- Responsive desktop and mobile navigation.
- FAQ section.
- Shared footer.
- Functional workspace links.
- Individual page metadata.

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Bun](https://bun.sh/)
- [Git](https://git-scm.com/)
- A modern web browser.

### Installation

**Step 1: Clone the Repository**

```bash
git clone <your-repository-url>
```

**Step 2: Navigate to the Project**

```bash
cd pathpilot
```

**Step 3: Install Dependencies**

```bash
bun install
```

**Step 4: Start the Development Server**

```bash
bun run dev
```

**Step 5: Run Tests**

```bash
bun run test
```

Your local development environment is now ready.

---

## Data Privacy and Persistence

PathPilot's academic workspace operates entirely within the browser.

### Local Data Management

- Academic profile data is stored locally.
- Learning progress is maintained using device-local persistence.
- Assessment evidence is recorded locally.
- Code drafts are stored locally.
- No cloud-based academic data synchronization exists.
- Clearing browser storage removes locally saved progress.

No real student account or external authentication system is implemented.

---

## Scope and Limitations

PathPilot is a frontend-only academic learning prototype.

### Current Implementation Status

| Capability | Current Status |
|---|---|
| Academic learning workspace | Implemented locally |
| Adaptive learning calculations | Deterministic local rules |
| Assessment interactions | Local and illustrative |
| Mastery tracking | Browser-local |
| Academic profile | Browser-local |
| Knowledge mapping | Curated sample data |
| Course Assistant | Curated questions and explanations |
| Coding Mentor | Drafts, hints, and explanations |
| Code execution | Not supported |
| Automated code grading | Not supported |
| Real AI tutoring | Not implemented |
| Uploaded-document processing | Not implemented |
| Cloud synchronization | Not implemented |
| Real authentication | Not implemented |
| Real-time messaging | Not implemented |
| External academic API integration | Not implemented |

### Important Disclaimer

Starting mastery values, lecture references, partner profiles, and exercises are illustrative.

Assessment and practice outcomes represent local user interactions and are not verified academic credentials.

The future-direction page describes potential capabilities only. These concepts are not active integrations and have no committed delivery dates.

---

## Future Direction

PathPilot is designed with room for future expansion.

Potential directions include:

- AI-assisted personalized tutoring.
- Retrieval-augmented academic assistance.
- Connected university learning resources.
- Official curriculum integration.
- Cloud-based learner profiles.
- Cross-device learning synchronization.
- Collaborative study-group communication.
- Advanced learning analytics.

These are future product concepts, not currently available functionality.

---

## Project Philosophy

We believe students should not have to guess what to study next.

Learning becomes more effective when students understand:

- What they already know.
- What they need to improve.
- Which concepts depend on other concepts.
- Why a particular topic matters.
- What their next learning step should be.

**PathPilot brings these ideas together in one adaptive academic workspace.**

---

## Contributing

Contributions, suggestions, and feedback are welcome.

### Contribution Guidelines

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Run the available tests.
5. Submit a pull request with a clear description.

Please preserve the separation between the academic catalog, pure learning engine, and client-side persistent store.

---

## License

A license has not yet been specified. Please add an appropriate `LICENSE` file before distributing the project under an open-source license.

---

<p align="center">
  <strong>PathPilot</strong>
  <br />
  <em>Find Your Gaps. Follow Your Path. Own Your Future.</em>
  <br /><br />
  <a href="https://itspathpilot.lovable.app/">Explore PathPilot</a>
</p>

<p align="center">
  Built to make learning more structured, transparent, and student-centered.
</p>
