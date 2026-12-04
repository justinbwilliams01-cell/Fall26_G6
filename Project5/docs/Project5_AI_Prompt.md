# CampusConnect — Project 5 AI Application Prompt

**Course:** CSCI 4221 Software Engineering, Fall 2026  
**Group:** 6 — Javian Mack, Demetric Noble, Justin Williams  
**Application:** CampusConnect (React Native / Expo)

> **Purpose:** This document consolidates the team's vision, user requirements, prototype, feature stories, and proposed software architecture into one implementation prompt. Distinguish the working Project 5 demonstration from future production features.

## Section 1 — Product Vision (Project 1)

Create **CampusConnect**, a student-centered app intended to help college students discover campus events, student organizations, academic resources, and opportunities from one location. The application should be easy to navigate, help students stay informed, and encourage participation in campus life. The target audience is Albany State University students. Group 6's roles include technical development, project management, and UI/UX documentation.

## Section 2 — Target Users and Usage (Projects 1–2)

Design for students who want a straightforward way to find events and relevant academic information. Include a readable home screen, short event summaries, dates, locations, and clear buttons. A typical user opens CampusConnect, views upcoming events, selects an event to see details, and chooses whether to save a reminder. The team also proposed student accounts, organizations, academic resources, notifications, and student profiles as part of the larger product scope.

## Section 3 — Prototype and UI Reference (Project 2)

Use the Group 6 **CampusConnect interactive Figma prototype** as the design reference, especially the home screen and campus event cards. Preserve its student-friendly navigation and connect visible actions to working behavior.

- [CampusConnect Figma prototype](https://www.figma.com/make/tYbGYcpvGw2PfaWqTRtHN4/CampusConnect-App-Prototype?t=2xIsEA25CxzFunmb-1)
- Project 2 repository materials: `prototype_description.md`, `product_backlog.md`, `user_types_and_usage.md`, and individual meeting minutes (see repository).

**Before final submission:** Insert actual screenshots from the team's Project 2 prototype into `Project5/docs/prototype_images/`, then reference them in this section. Links alone are not a substitute for required prototype images.

## Section 4 — Features, Personas, Scenarios, and User Stories (Project 3)

The team's Project 3 responsibilities include Javian Mack's **Campus Event Listings**, Demetric Noble's **Academic Resources**, and Justin Williams' **Upcoming Event Notifications**. The following focuses on Justin's assigned feature and its interaction with the event list.

**Feature — Upcoming Event Notifications:** Students should be able to identify an upcoming campus event and choose whether they want a reminder. The current Expo demonstration allows a student to expand or hide event details and toggle an in-app reminder selection. It uses sample events and temporary React state; it does **not** yet send scheduled push notifications or store reminder choices permanently.

**Persona — Student managing a busy schedule:** A student attends classes and balances other responsibilities. They want a simple way to review campus events without searching multiple sources and to flag events they don't want to forget.

**Scenario:** The student opens CampusConnect, scans the upcoming-events list, taps **View Event Details** to read the description, and taps **Add Event Reminder**. The button confirms that the reminder is selected. If their plans change, the student can remove the selection.

**User stories and testable acceptance criteria:**

1. *As a student, I want to see upcoming events with their dates and locations so that I can plan which activities to attend.* **Acceptance:** Each displayed event has a title, date, and location.
2. *As a student, I want to expand event information so that I can decide whether it interests me.* **Acceptance:** Tapping **View Event Details** displays the description and tapping **Hide Details** collapses it.
3. *As a student, I want to select or remove an event reminder so that I can keep track of activities that matter to me.* **Acceptance:** Tapping the reminder button visibly toggles selected/unselected state for the chosen event.

This section is a corrected, consolidated specification for Project 5. The instructor must decide separately whether the original Project 3 grade can be reconsidered.

## Section 5 — Architecture, Implementation, and Verification (Projects 4–5)

**Proposed full-system architecture (Project 4):** CampusConnect is designed as a cloud-based, service-oriented system with components such as event management, academic resources, and notifications communicating through APIs and using a shared cloud database. Justin's assigned **Notification Service** is proposed as a Node.js-based service deployed inside a Docker container, with secure runtime configuration rather than embedded database passwords. This is an architectural plan, not a claim that the backend is running in the current demo.

**Working Project 5 prototype:** Implement the CampusConnect home screen in React Native using Expo and TypeScript. Use an upcoming-events list backed by clearly identified sample data. Implement clickable **View Event Details / Hide Details** and **Add Event Reminder / Remove Reminder** actions. Use React component state for the demonstration and make the layout readable on web and mobile screens.

**Expected implementation and tests:**

- The Expo application starts successfully and shows the CampusConnect home screen.
- The home screen shows at least one event with title, date, and location.
- Clicking event details reveals and hides the description.
- Clicking the reminder action visibly toggles the reminder state.
- The app has no runtime errors during the demonstration.
- Future enhancements could include database persistence, actual notification scheduling, verified campus feeds, login, and the planned containerized API; do not claim these are already implemented.

**Local run:** From `Project5`, run `npm install` and `npm run web` (or a supported Expo development target). The source is in `Project5/src/app/index.tsx`.

**Final repository:** https://github.com/justinbwilliams01-cell/Fall26_G6
