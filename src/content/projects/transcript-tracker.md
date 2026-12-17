---
title: "Transcript Tracker"
short_title: "Transcript Tracker"
summary: "Students request transcripts; registrar staff review and update them."
description: "A web application where students request academic transcripts and registrar staff review and update each request."
category: "fullstack"
date: "2026-11"
when: "Nov 2026"
role: "Student accounts, notifications, documentation"
team: "Nine students"
course: "Internet Technologies and Web Design"
card_image: "/img/t1.webp"
card_alt: ""
card_is_screenshot: false
tech: 
  - id: "javascript"
    label: "JavaScript"
  - id: "express"
    label: "Express"
  - id: "sqlite"
    label: "SQLite"
  - id: "postman"
    label: "Postman"
links: 
  - label: "View code"
    url: "https://github.com/albanbyamugisha/swe2106-transcript-tracker"
    icon: "logo-github"
  - label: "Design document"
    url: "https://github.com/albanbyamugisha/swe2106-transcript-tracker/blob/main/design/Design.md"
    icon: "document-text-outline"
  - label: "API test results"
    url: "https://github.com/albanbyamugisha/swe2106-transcript-tracker/blob/main/postman/verified-results.json"
    icon: "checkmark-done-outline"
screenshot: "/img/uploads/transcript-tracker.png"
screenshot_caption: "Registrar screen with made-up student accounts"
order: 3
draft: false
problem: |-
    A student often needs a transcript for a scholarship, an internship or a transfer to another university. These usually have a closing date. When a request is made at an office desk or in a message, the student may have no record of it and no way to see whether anybody has started work on it.

    The office has the opposite problem. Requests arrive in different ways, and staff have to remember which ones are waiting and which were turned down. If a student asks why a request was rejected, the reason may not be written anywhere.

    The project looks at this one step of university administration: how to give both sides the same record of a request.
solution: |-
    We proposed a web application with two kinds of account. A student signs in, states why the transcript is needed and gets a reference. Registrar staff see every request in one queue, open it and record a decision.

    Each change is saved with the time, the person and a note, so the student can follow the request without visiting the office. A rejection cannot be saved without a reason.
approach: |-
    The group prepared a proposal and drew the architecture, the data model and the page layout. The application has one Express server, which serves the web page and the API, and one SQLite database.

    The API was tested separately from the page with a Postman collection. It covers normal requests and ones that should fail, such as a student opening another student's request. Later changes let students create their own accounts and showed them the registrar's updates.
flow_title: "How a request moves"
flow: 
  - title: "Submit"
    who: "Student"
    text: "Signs in, states the purpose and receives a reference."
  - title: "Review"
    who: "Registrar staff"
    text: "Opens the request from the queue and marks it as under review."
  - title: "Decide"
    who: "Registrar staff"
    text: "Marks it ready, or rejects it with a reason."
  - title: "Follow up"
    who: "Student"
    text: "Sees the new status, the note and the full history."
choices: 
  - problem: "A student opens another student's request"
    choice: "The server gives the same \"not found\" answer as for a request that does not exist"
    where_label: "requestRoute.js"
    where_url: "https://github.com/albanbyamugisha/swe2106-transcript-tracker/blob/main/routes/requestRoute.js"
  - problem: "A status changes but its history entry is not saved"
    choice: "Both are written in one database transaction, so they succeed or fail together"
    where_label: "requestRoute.js"
    where_url: "https://github.com/albanbyamugisha/swe2106-transcript-tracker/blob/main/routes/requestRoute.js"
  - problem: "Somebody copies the database file"
    choice: "Passwords are salted and hashed, and only a hash of each session token is stored"
    where_label: "auth.js"
    where_url: "https://github.com/albanbyamugisha/swe2106-transcript-tracker/blob/main/auth.js"
outcome: |-
    The finished application covers the whole path from a new request to a final decision. It runs on one computer with made-up accounts.

    The recorded API run passed all 18 requests and 22 checks ([test results](https://github.com/albanbyamugisha/swe2106-transcript-tracker/blob/main/postman/verified-results.json)). They include a wrong password, a request without signing in, a status change that is not allowed and an attempt to read another student's request.
limitations: 
  - "It does not produce the transcript. It only tracks the request."
  - "It is not connected to the university student system or to payments."
  - "It was tested with made-up accounts on one computer, not by registrar staff."
  - "Notifications appear only inside the application. No email is sent."
next_steps: 
  - "Let students attach supporting documents to a request."
  - "Send an email when the status changes."
  - "Show staff how long each request has been waiting."
  - "Test it with students and staff and note where they get stuck."
roles_title: "Roles and team"
roles: "This was a group project by nine students for the Internet Technologies and Web Design course. I added student account creation and the updates that students see after a registrar decision. I also prepared the design diagrams, the setup guide and the final submission."
lead: "A web application where students request academic transcripts and follow each one, while registrar staff review them in a single queue."
---
