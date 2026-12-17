---
title: "IT Procurement Request System"
short_title: "IT Procurement System"
summary: "Takes IT requests from quotation to delivery, with four user roles."
description: "A Java desktop application that takes IT equipment and service requests from first entry to delivery."
category: "desktop"
date: "2026-10"
when: "Sep to Oct 2026"
role: "Sole developer"
team: "Individual"
course: "OOP II"
card_image: "/img/itp.webp"
card_alt: ""
card_is_screenshot: true
tech: 
  - id: "java"
    label: "Java"
  - id: "mysql"
    label: "MySQL"
  - id: "mariadb"
    label: "MariaDB"
  - id: "apachenetbeanside"
    label: "NetBeans"
    card: false
  - id: "git"
    label: "Git"
    card: false
links: 
  - label: "View code"
    url: "https://github.com/albanbyamugisha/ITProcurementSystem"
    icon: "logo-github"
  - label: "Data model"
    url: "https://github.com/albanbyamugisha/ITProcurementSystem/blob/main/db/it_procurement_er.pdf"
    icon: "git-network-outline"
  - label: "Workflow"
    url: "https://github.com/albanbyamugisha/ITProcurementSystem/blob/main/docs/workflow.md"
    icon: "document-text-outline"
screenshot: "/img/itp.webp"
screenshot_caption: "Administrator home screen"
og_image: "/img/og-itp.jpg"
order: 1
draft: false
problem: |-
    When an organisation needs a laptop, a printer or a network repair, the request passes through several people. One person asks for it, another finds suppliers and compares their prices, and a manager decides whether to spend the money. If this is done on paper or in separate messages, no single record shows the whole request.

    This causes three difficulties. The person who asked cannot see how far the request has gone. A price can change between the request and the approval, so people may agree to different amounts. When equipment arrives in parts, it is hard to tell which units were delivered and which are still missing.

    The project set out to follow one request from the first entry to the final delivery, with each person able to do only their own part.
solution: |-
    I proposed a desktop application with one shared database and four roles: requester, purchaser, manager and administrator. The requester picks items from a catalogue with fixed prices in Uganda shillings and confirms the order. The purchaser records supplier quotations, the manager approves or rejects, and the purchaser logs each delivery.

    Every step is saved, so the requester can check progress on screen or export the request as a PDF. Supplier costs stay with the staff and never change the price the requester agreed to.
approach: |-
    I started with the data. I designed the database and its entity relationship diagram, then connected Java to MySQL through JDBC. The login and main window came next, followed by the request and quotation screens.

    I drew the remaining screens in NetBeans first and connected their logic afterwards. The code for the screens is kept apart from the code that reads and writes the database. Once the full path worked, I added the fixed-price catalogue, password recovery and PDF reports.

    The test runner uses its own database, so a test can never change the working data.
flow_title: "How a request moves"
flow: 
  - title: "Request"
    who: "Requester"
    text: "Picks equipment or services from a priced catalogue, adds attachments and submits."
  - title: "Confirm the order"
    who: "Requester"
    text: "Reviews the saved prices, then confirms or declines. The decision is final."
  - title: "Collect quotations"
    who: "Purchaser"
    text: "Records supplier quotes. These costs stay internal and never change the customer price."
  - title: "Approve"
    who: "Manager"
    text: "Selects a supplier and approves, or rejects with a reason."
  - title: "Deliver"
    who: "Purchaser"
    text: "Logs each unit by serial number. Partial deliveries stay open until everything arrives."
diagram: "/img/itp-er.webp"
diagram_caption: "Entity relationship diagram of the MySQL database"
choices: 
  - problem: "A user reaches a screen meant for another role"
    choice: "Order and approval methods check the role saved in the database before doing anything"
    where_label: "DecisionDAO.java"
    where_url: "https://github.com/albanbyamugisha/ITProcurementSystem/blob/main/src/itprocurementsystem/DecisionDAO.java"
  - problem: "A catalogue price changes after an order is placed"
    choice: "The price is copied into the order when it is submitted"
    where_label: "RequestDAO.java"
    where_url: "https://github.com/albanbyamugisha/ITProcurementSystem/blob/main/src/itprocurementsystem/RequestDAO.java"
  - problem: "The same order gets two decisions at once"
    choice: "The order is locked while the first is saved, and the second is refused"
    where_label: "DecisionDAO.java"
    where_url: "https://github.com/albanbyamugisha/ITProcurementSystem/blob/main/src/itprocurementsystem/DecisionDAO.java"
outcome: |-
    The finished application has 17 forms and handles both equipment and services, from the first request to the final delivery.

    The last automated run passed 105 workflow checks and 23 checks on the vendor screen ([test notes](https://github.com/albanbyamugisha/ITProcurementSystem/blob/main/README.md#verification)). The checks include a catalogue price that changes before submission, two decisions on the same order at the same moment, and two deliveries recorded together.
limitations: 
  - "Password reset asks only for a username and full name, which does not prove who the person is."
  - "Passwords are stored with SHA-256 and no salt, as the assignment required. This is too weak for real use."
  - "Payments, taxes and delivery charges are not covered."
  - "It was checked with automated tests, not by staff in a working purchasing office."
next_steps: 
  - "Store passwords with a method made for them, such as Argon2id or bcrypt."
  - "Send a reset code to the registered email address before a password can change."
  - "Record payments against each order."
  - "Try the system with a small group of users and note where they get stuck."
roles_title: "My role"
roles: "This was an individual project for the Object Oriented Programming II course. I designed the MySQL database, built the forms and the PDF reports, wrote the classes that read and save the data, and wrote the test runner and its checks."
lead: "A Java desktop application where people and organisations request IT equipment or services, and staff take each request from quotation to delivery."
---
