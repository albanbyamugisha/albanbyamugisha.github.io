---
title: "Java Alarm Clock"
short_title: "Java Alarm Clock"
summary: "Sets alarms with sound, in a console and a desktop window."
description: "A Java alarm clock that runs in a console or a desktop window and plays a sound until it is stopped."
category: "desktop"
date: "2026-04"
when: "Mar to Apr 2026"
role: "Sole developer"
team: "Individual"
card_image: "/img/j2.webp"
card_alt: ""
card_is_screenshot: false
tech: 
  - id: "java"
    label: "Java"
links: 
  - label: "View code"
    url: "https://github.com/albanbyamugisha/Java-Alarm-Clock"
    icon: "logo-github"
  - label: "Setup guide"
    url: "https://github.com/albanbyamugisha/Java-Alarm-Clock/blob/main/GUI_SETUP_GUIDE.md"
    icon: "document-text-outline"
order: 9
draft: false
problem: |-
    An alarm clock looks like a simple program, but it has to do two things at the same time. It must keep checking the time, and it must still respond to the person using it.

    A program that does only one thing at a time cannot manage this. While it waits for the alarm, the window freezes and the stop button does nothing. This is a common difficulty for beginners, and the same problem appears in any program that waits for a download or a message.

    This project looks at how a small Java program can do both.
solution: |-
    I built one alarm that can be used in two ways. The console version asks for a time and rings in the terminal. The desktop version has a window with a live clock, boxes for the hour, minute and second, and a button to stop the sound.

    Both versions use the same class for the alarm, so the rules are written once.
approach: |-
    I wrote the console version first, in March 2026. It asks for a time, checks it and starts the alarm in a separate thread.

    I added the window in April. The alarm class did not need to know about buttons or labels. It reports three events, which are a new time, the alarm ringing and the alarm stopping, and the window decides what to show.
flow_title: "How an alarm runs"
flow: 
  - title: "Set the time"
    who: "User"
    text: "Enters the hour, minute and second."
  - title: "Check it"
    who: "Program"
    text: "Refuses letters, impossible times and times that have passed."
  - title: "Wait"
    who: "Alarm thread"
    text: "Compares the clock with the alarm twice a second."
  - title: "Ring"
    who: "Alarm thread"
    text: "Plays the sound again and again until the user stops it."
choices: 
  - problem: "The window freezes while it waits"
    choice: "The alarm runs in its own thread"
    where_label: "AlarmClock.java"
    where_url: "https://github.com/albanbyamugisha/Java-Alarm-Clock/blob/main/src/javaalarmclock/AlarmClock.java"
  - problem: "Two versions need the same alarm"
    choice: "The alarm class reports events, and each version shows them in its own way"
    where_label: "AlarmClock.java"
    where_url: "https://github.com/albanbyamugisha/Java-Alarm-Clock/blob/main/src/javaalarmclock/AlarmClock.java"
  - problem: "The user types an impossible time"
    choice: "Each box is checked, and the message says which one is wrong"
    where_label: "AlarmGUI.java"
    where_url: "https://github.com/albanbyamugisha/Java-Alarm-Clock/blob/main/src/javaalarmclock/AlarmGUI.java"
outcome: |-
    The alarm works from a console and from a desktop window, with one class doing the work for both. The window shows the current time, the alarm time and a list of messages.

    Because the alarm does not depend on the window, either version can change without changing the other.
limitations: 
  - "An alarm can only be set for later on the same day, so it cannot ring after midnight."
  - "Only one alarm can be set at a time."
  - "The program must stay open for the alarm to ring."
  - "There are no automated tests."
next_steps: 
  - "Allow alarms for the next day."
  - "Save several alarms and load them when the program starts."
  - "Add a snooze button."
  - "Write tests for the time checks."
roles_title: "My role"
roles: "This was an individual project. I wrote the alarm, the console version and the desktop window, and I wrote the setup guide."
lead: "A small Java program that rings at a chosen time. It runs in a console or in a desktop window."
---
