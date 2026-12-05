# PathPilot

**Find Your Gaps. Follow Your Path. Own Your Future.**

PathPilot is a university-wide adaptive learning workspace. It connects course concepts, prerequisite knowledge, assessments and academic goals to help students choose what to learn next.

**Live website:** https://itspathpilot.lovable.app/

## Frontend-only scope

All academic functionality runs in the browser using curated sample content, deterministic learning rules and device-local persistence. There is no product backend, database, real authentication, AI execution, API integration, document processing, messaging or code execution. The framework renders and serves pages; it does not power an external learning service. Generated framework/integration scaffolding is not used by academic features.

Starting mastery, lecture references, partner profiles and exercises are illustrative. Assessment and practice results reflect actions taken locally; they are not verified academic credentials. Clearing browser storage removes local progress. AI-assisted tutoring and connected services appear only on the clearly identified future-direction page.

## Website

- **Home:** full-width university photo slideshow with previous/next, direct photo selection, play/pause, automatic advance, touch swipe and reduced-motion support; functional links to the workspace.
- **The platform:** detailed descriptions and direct links for each academic module.
- **How it works:** profile → assessment → roadmap journey and transparent mastery principles.
- **What's next:** clearly distinguished future concepts, not active integrations.
- Shared desktop/mobile navigation, FAQ and footer; individual page metadata.
- Semantic porcelain, emerald and charcoal design tokens with coral/rose and blue chart accents; light default with dark token variants.

## Academic workspace

| Area             | Working frontend functionality                                                                                                               |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Overview         | Enrolled-course mastery, next recommended concept, root gaps and recorded activity.                                                          |
| Academic Profile | Department, program, semester, courses, learning goals, study preferences and weekly target; save locally or reset local workspace.          |
| Learning DNA     | Overall and course mastery, topic strengths and assessment evidence.                                                                         |
| Knowledge Map    | Connected concepts, prerequisites, mastery states and topic details.                                                                         |
| Adaptive Roadmap | Prerequisite-first priorities, goal-aware recommendations and guided practice.                                                               |
| Assessments      | Course diagnostics, answer review and mastery updates shared across the workspace.                                                           |
| Course Assistant | Search curated questions, explore explanations, inspect illustrative lecture references and open related concepts.                           |
| Coding Mentor    | Relevant-course gating, language/exercise selection, persistent code drafts, progressive hints, explanations and reflection. No code is run. |
| Study Groups     | Local matching suggestions from illustrative profiles; no invitations or messaging.                                                          |
| Analytics        | Course and concept mastery with locally recorded assessment evidence.                                                                        |
| Navigation       | Shared learner-profile selection, topic search and mobile workspace menu.                                                                    |

## Academic model

University → department → program → semester → course → topic/subtopic. Topics include prerequisites, resources and assessment relationships. The catalog includes CSE, EEE, Civil Engineering, BBA, Accounting, Finance, English, Economics and Sociology. Coding tools appear only for relevant programming courses.

The catalog, pure learning engine and client-only persistent store are separate. The engine accepts catalog data rather than department-specific logic. All academic pages read the same store; learning evidence recalculates mastery, gaps and roadmap recommendations together.

## Technology and development

React 19, TypeScript, TanStack Start/Router, Tailwind CSS v4, shadcn/Radix, Lucide icons and Vitest. No alternative page router or backend learning service is used.

```sh
bun install
bun run dev
bun run test
```

Global visual tokens live in `src/styles.css`. Website content is shared through `src/components/site`; academic content and state live in `src/lib/academic`. Routes live in `src/routes` and the router's generated tree must not be edited by hand.

## Important limitations

- No cloud storage, accounts or cross-device synchronization.
- No live AI, retrieval-augmented answers or uploaded-document parsing.
- No code execution, automated code grading, real study-group communication or external service calls.
- Local illustrative curricula are not an institution's official academic catalog.
- Future concepts have no delivery-date commitments.
