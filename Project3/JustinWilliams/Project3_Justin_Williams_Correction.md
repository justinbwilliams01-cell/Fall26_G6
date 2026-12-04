
# Project 3 — Justin Williams: Upcoming Event Notifications

**Course:** CSCI 4221 Software Engineering  
**Project:** CampusConnect | Group 6  
**Assigned Feature:** Upcoming Event Notifications

## Feature Description

CampusConnect helps college students stay informed about events and activities happening on campus. The Upcoming Event Notifications feature allows students to view upcoming events and select activities they want to remember.

Students can review event titles, dates, locations, and descriptions. They can also add or remove an event reminder using a button on the home screen.

The current Project 5 application demonstrates reminder selection. Actual scheduled notifications and permanent storage would be added in a future implementation.

## Persona

A college student balancing classes, assignments, work, and other responsibilities wants to participate in campus activities but sometimes misses announcements.

The student needs one convenient place to discover events and identify activities they want to attend.

## Scenario

A student opens CampusConnect and views a list of upcoming campus events.

The student selects an event and clicks "View Event Details" to learn more about it.

After deciding to attend, the student clicks "Add Event Reminder."

The application updates the button to show that the reminder has been selected. The student can click again to remove the reminder.

## User Stories and Acceptance Criteria

### User Story 1 — View Upcoming Events

As a student, I want to see upcoming campus events so that I can find activities that interest me.

**Acceptance Criteria:**
- The application displays upcoming events.
- Each event includes a title, date, and location.
- Students can browse multiple events.

### User Story 2 — View Event Details

As a student, I want to view event details so that I can decide whether to attend.

**Acceptance Criteria:**
- Each event has a View Event Details button.
- Clicking the button displays additional information.
- Students can hide the details afterward.

### User Story 3 — Add Event Reminder

As a student, I want to mark an event for a reminder so that I can keep track of activities I want to attend.

**Acceptance Criteria:**
- Students can click Add Event Reminder.
- The button changes to confirm the selection.
- Students can remove the selected reminder.
- The application updates without reloading the page.

## Connection to Project 4 Architecture

Project 4 describes a proposed Notification Service responsible for managing event reminders and notifications.

The service could eventually communicate with a database to store reminder preferences and use event dates to schedule notifications.

The Project 5 demonstration currently implements the reminder interface using React state rather than a completed notification backend.

## Verification in Project 5

The CampusConnect React Native Expo application was tested locally.

The following functions worked:
1. Displaying sample campus events.
2. Opening and hiding event descriptions.
3. Adding and removing event reminder selections.

These tests demonstrate the basic user interactions described in the Project 3 requirements.
