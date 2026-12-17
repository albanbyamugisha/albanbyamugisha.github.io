---
title: "StockTill"
short_title: "StockTill"
summary: "Point of sale and stock control for a supermarket."
description: "A web application for supermarket sales, stock, purchasing and cash control, which keeps selling when the network drops."
category: "fullstack"
date: "2026-10"
when: "Oct 2026"
role: "Group member"
team: "Group project"
card_image: "/img/s1.webp"
card_alt: ""
card_is_screenshot: false
tech: 
  - id: "python"
    label: "Python"
  - id: "django"
    label: "Django"
  - id: "react"
    label: "React"
  - id: "typescript"
    label: "TypeScript"
  - id: "postgresql"
    label: "PostgreSQL"
links: 
  - label: "View code"
    url: "https://github.com/albanbyamugisha/Stocktill-Supermarket-Management-System"
    icon: "logo-github"
  - label: "Architecture notes"
    url: "https://github.com/albanbyamugisha/Stocktill-Supermarket-Management-System/blob/main/README.md"
    icon: "document-text-outline"
order: 6
draft: false
problem: |-
    A supermarket sells the same items many times a day, and every sale changes two things: the stock on the shelf and the cash in the drawer. If either is written down later or on paper, the record and the real count move apart.

    The difference is hard to explain afterwards. Missing stock may be a counting error, damage, a delivery that was never recorded or theft. A drawer that is short may come from a refund, a wrong amount of change or a payment nobody noted.

    Network faults add another difficulty. A till that needs a connection for every sale stops working when the connection drops, while customers are still waiting.
solution: |-
    We proposed one system for the till and the stock room. A cashier sells from a product screen or with a barcode scanner, and each sale reduces the stock at once. Managers record deliveries, adjustments and supplier invoices.

    Each cashier opens and closes a shift by counting the drawer. The system works out how much cash should be there and shows the difference. If the network drops, completed sales wait on the device and are sent when it returns.
approach: |-
    The server is written in Python with Django, and the screens are written in React and TypeScript. Data is kept in PostgreSQL. The server code is divided by business area, such as sales, stock, shifts and purchasing.

    In each area, the business rules are kept apart from the database and web code. A rule such as how much cash a drawer should hold can then be tested without starting the whole system.
flow_title: "A day at the till"
flow: 
  - title: "Open the shift"
    who: "Cashier"
    text: "Counts the starting cash and enters it."
  - title: "Sell"
    who: "Cashier"
    text: "Scans or picks items, takes payment and prints a receipt."
  - title: "Restock"
    who: "Manager"
    text: "Receives an order, which adds the items to the stock record."
  - title: "Close the shift"
    who: "Cashier"
    text: "Counts the drawer and sees the difference from the expected amount."
choices: 
  - problem: "The network drops during a sale"
    choice: "The sale waits on the device with its own key, so sending it twice cannot create two sales"
    where_label: "saleQueue.ts"
    where_url: "https://github.com/albanbyamugisha/Stocktill-Supermarket-Management-System/blob/main/frontend/src/features/pos/offline/saleQueue.ts"
  - problem: "The drawer and the sales do not agree"
    choice: "One rule calculates the expected cash, and the screens and reports both use it"
    where_label: "entities.py"
    where_url: "https://github.com/albanbyamugisha/Stocktill-Supermarket-Management-System/blob/main/backend/shifts/domain/entities.py"
  - problem: "Business rules get mixed with framework code"
    choice: "A test fails if the rules import Django"
    where_label: "test_domain_purity.py"
    where_url: "https://github.com/albanbyamugisha/Stocktill-Supermarket-Management-System/blob/main/backend/config/tests/test_domain_purity.py"
outcome: |-
    The system covers sales, refunds, stock, purchasing, shifts, reports and user accounts with three roles: administrator, manager and cashier.

    The 126 tests for the screens were run again in December 2026 and all of them passed. The project also records 476 tests for the server ([project notes](https://github.com/albanbyamugisha/Stocktill-Supermarket-Management-System/blob/main/README.md)). Those need a PostgreSQL database and were not repeated.
limitations: 
  - "Only sales work without a connection. Refunds and stock changes need the network."
  - "Sales waiting on a device are lost if its browser data is cleared."
  - "There is no record of it being used in a working shop."
  - "It does not cover staff pay or full accounting."
next_steps: 
  - "Try it with one small shop and compare its stock count with the system."
  - "Run all the tests automatically on every change."
  - "Add more tests for each business area."
  - "Write a short guide for cashiers."
roles_title: "Roles and team"
roles: "StockTill was a group project, and the design, code and tests are the work of the whole group. I was a member of the group and I keep the code on my GitHub account."
lead: "A web application for a supermarket till and stock room. It records sales, stock, deliveries and cash, and it keeps selling when the network drops."
---
