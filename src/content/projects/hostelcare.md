---
title: "HostelCare"
short_title: "HostelCare"
summary: "Tracks hostel repairs from the first report to the resident’s sign-off."
description: "A web application that tracks a hostel repair from the first report until the resident confirms that it is fixed."
category: "frontend"
date: "2026-11"
when: "Nov 2026"
role: "Group member"
team: "Group project"
card_image: "/img/h4.webp"
card_alt: ""
card_is_screenshot: true
tech: 
  - id: "javascript"
    label: "JavaScript"
  - id: "html5"
    label: "HTML"
  - id: "css"
    label: "CSS"
links: 
  - label: "View code"
    url: "https://github.com/albanbyamugisha/Hostel-Maintenance-Ticketing-System"
    icon: "logo-github"
  - label: "Workflow tests"
    url: "https://github.com/albanbyamugisha/Hostel-Maintenance-Ticketing-System/blob/main/tests/local.cjs"
    icon: "checkmark-done-outline"
screenshot: "/img/h4.webp"
screenshot_caption: "HostelCare sign-in page"
order: 5
draft: false
problem: |-
    In a hostel, a broken tap or a faulty socket affects daily life and can be unsafe. The resident who finds it is usually not the person who can repair it. The report passes to an administrator, who has to find a technician with the right skill.

    If this happens by word of mouth, reports can be lost or made twice. The resident does not know whether anybody is coming, and the administrator cannot easily see which repairs are late.

    There is also the question of when a repair is finished. A technician may mark a job as done while the fault is still there. The project set out to record every step and to give the last word to the resident.
solution: |-
    We proposed a web application with three kinds of account: resident, technician and administrator. A resident reports the fault with photos. The administrator assigns a technician and a target date. The technician records the work and marks the repair as resolved.

    The ticket closes only when the resident confirms it. If the fault is still there, the resident gives a reason and the ticket opens again.
approach: |-
    The application is written in plain JavaScript, HTML and CSS, with no framework and nothing to install. Each kind of user has separate screens, and the rules for tickets are kept in one file.

    An earlier design used an online database. The current version keeps its data inside the browser, so it needs no server. Photos are made smaller before they are saved, because browser storage is limited.
flow_title: "How a repair moves"
flow: 
  - title: "Report"
    who: "Resident"
    text: "Describes the fault and adds up to three photos."
  - title: "Assign"
    who: "Administrator"
    text: "Chooses a technician and a target date."
  - title: "Repair"
    who: "Technician"
    text: "Starts the job, pauses it with a reason if needed and logs the work."
  - title: "Confirm"
    who: "Resident"
    text: "Accepts the repair, or reopens the ticket with a reason."
choices: 
  - problem: "A ticket skips a step"
    choice: "Each status allows only certain next steps, and anything else is refused"
    where_label: "api.js"
    where_url: "https://github.com/albanbyamugisha/Hostel-Maintenance-Ticketing-System/blob/main/js/api.js"
  - problem: "Passwords can be read from browser storage"
    choice: "Only salted hashes are saved, made with PBKDF2 and 100,000 rounds"
    where_label: "localData.js"
    where_url: "https://github.com/albanbyamugisha/Hostel-Maintenance-Ticketing-System/blob/main/js/localData.js"
  - problem: "Photos fill the browser storage"
    choice: "Each photo is reduced to 1280 pixels before it is saved"
    where_label: "photoUploader.js"
    where_url: "https://github.com/albanbyamugisha/Hostel-Maintenance-Ticketing-System/blob/main/js/components/photoUploader.js"
outcome: |-
    The application covers the full path from a report to the resident's confirmation. Administrators also get reports on late work, time taken and ratings, which they can export as a CSV file. After the first visit it opens without an internet connection.

    The project's tests were run again in December 2026, and all 50 workflow checks passed ([test file](https://github.com/albanbyamugisha/Hostel-Maintenance-Ticketing-System/blob/main/tests/local.cjs)). They cover sign-in, roles, ticket steps and saved data.
limitations: 
  - "All data stays in one browser. Two phones cannot share the same tickets."
  - "There is no server, so a person with access to the browser tools could change the records."
  - "Forgotten passwords are reset by the administrator. No recovery email is sent."
  - "It comes with sample data, and there is no record of it being used in a working hostel."
next_steps: 
  - "Move the data to a server so that everybody sees the same tickets."
  - "Check roles on the server as well as in the browser."
  - "Send a message to the technician when a job is assigned."
  - "Try it in one hostel and compare repair times."
roles_title: "Roles and team"
roles: "HostelCare was a group project, and the design, code and tests are the work of the whole group. I was a member of the group and I keep the code on my GitHub account."
lead: "A web application that follows a hostel repair from the first report, through the technician, to the resident who confirms it is fixed."
---
