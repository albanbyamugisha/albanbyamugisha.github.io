---
title: "MUST Portal Redesign"
short_title: "MUST Portal Redesign"
summary: "A clearer login and account page for university applicants."
description: "A redesign of the sign-in and account pages of a university application portal, made for phones and computers."
category: "frontend"
date: "2026-10"
when: "Oct 2026"
role: "Sole developer"
team: "Individual"
course: "Internet Technology and Web Design"
card_image: "/img/m4.webp"
card_alt: ""
card_is_screenshot: true
tech: 
  - id: "html5"
    label: "HTML"
  - id: "css"
    label: "CSS"
  - id: "javascript"
    label: "JavaScript"
links: 
  - label: "View code"
    url: "https://github.com/albanbyamugisha/must-portal"
    icon: "logo-github"
  - label: "Form checks"
    url: "https://github.com/albanbyamugisha/must-portal/blob/main/js/script.js"
    icon: "code-slash-outline"
screenshot: "/img/m4.webp"
screenshot_caption: "Redesigned sign-in page"
order: 4
draft: false
problem: |-
    The application portal is the first part of a university that many applicants use. Some apply from a phone, and some are filling in an online form of this kind for the first time.

    The account page for Mbarara University of Science and Technology works differently from most websites. Applicants do not choose a password when they sign up, because the portal sends a temporary one. The application also continues outside the website, since the fee is paid at a bank. A person who does not know this may think that something has gone wrong.

    This project asked how the first two screens could explain the process while the applicant is using them.
solution: |-
    I redesigned the sign-in and account pages and kept the steps that the real portal follows. The four stages of an application are shown beside the form: create an account, sign in, submit the form and pay at the bank.

    The account page explains the temporary password, and there is help for applicants who have no email address. If a field is wrong, the message appears under that field and says what to change.
approach: |-
    I followed the real portal and its application guide to decide what each page must ask for. I built the sign-in page first, then the account page, and added the form checks after that.

    Both pages share one stylesheet and one script. On a computer the steps and the form sit side by side. On a phone they stack in one column.
flow_title: "What the applicant does"
flow: 
  - title: "Create an account"
    who: "Applicant"
    text: "Enters names, phone number and email address. No password is needed."
  - title: "Sign in"
    who: "Applicant"
    text: "Uses the temporary password sent by the portal."
  - title: "Submit the form"
    who: "Applicant"
    text: "Completes the application on the real portal."
  - title: "Pay the fee"
    who: "Applicant"
    text: "Pays at the bank to finish the application."
choices: 
  - problem: "An applicant does not know what comes next"
    choice: "The four steps stay visible beside the form"
    where_label: "index.html"
    where_url: "https://github.com/albanbyamugisha/must-portal/blob/main/index.html"
  - problem: "A mistake is hard to find in a long form"
    choice: "Each field has its own message and a red border"
    where_label: "script.js"
    where_url: "https://github.com/albanbyamugisha/must-portal/blob/main/js/script.js"
  - problem: "A password is typed wrongly on a phone"
    choice: "A button shows or hides the password"
    where_label: "script.js"
    where_url: "https://github.com/albanbyamugisha/must-portal/blob/main/js/script.js"
outcome: |-
    The result is two working pages that fit phones and computers. Every field has a label, every image has a text description, and the form checks cover names, phone numbers and email addresses.

    The pages show a design idea. They do not create accounts, and they are not part of the official university website.
limitations: 
  - "There is no server, so nothing is saved or sent."
  - "Only the first two screens are covered. The application form itself is not."
  - "I have not tested it with applicants, so I cannot say that it is easier to use."
  - "It is my own course project and has not been adopted by the university."
next_steps: 
  - "Ask a few applicants to use both versions and compare where they stop."
  - "Test the pages with a screen reader."
  - "Design the application form in the same style."
  - "Add a version in a local language."
roles_title: "My role"
roles: "This was an individual project for the Internet Technology and Web Design course. I studied the existing portal, designed both pages, and wrote the HTML, the styles and the form checks."
lead: "My redesign of the sign-in and account pages of the Mbarara University of Science and Technology application portal."
---
