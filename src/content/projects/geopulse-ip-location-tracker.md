---
title: "GeoPulse: IP Location Tracker"
short_title: "GeoPulse"
summary: "Estimates where a public IP address is, and how far to trust it."
description: "GeoPulse looks up a public IP address, marks its estimated location on a map and explains why the estimate may be wrong."
category: "frontend"
date: "2026-11"
when: "Oct to Nov 2026"
role: "Software, testing, documentation"
team: "Six students"
course: "GIS"
card_image: "/img/geopulse.webp"
card_alt: ""
card_is_screenshot: true
tech: 
  - id: "javascript"
    label: "JavaScript"
  - id: "html5"
    label: "HTML"
  - id: "css"
    label: "CSS"
  - id: "leaflet"
    label: "Leaflet"
  - id: "openstreetmap"
    label: "OpenStreetMap"
    card: false
links: 
  - label: "View code"
    url: "https://github.com/albanbyamugisha/GeoPulse-IP-Location-Tracker"
    icon: "logo-github"
  - label: "Research report"
    url: "https://github.com/albanbyamugisha/GeoPulse-IP-Location-Tracker/blob/main/docs/ip-geolocation-research.md"
    icon: "document-text-outline"
  - label: "Test results"
    url: "https://github.com/albanbyamugisha/GeoPulse-IP-Location-Tracker/blob/main/tests/test-results.md"
    icon: "checkmark-done-outline"
screenshot: "/img/geopulse.webp"
screenshot_caption: "Dashboard showing a lookup for 8.8.8.8"
og_image: "/img/og-geopulse.jpg"
order: 2
draft: false
problem: |-
    Every website a person visits can see the public IP address of their connection. Services use that address to estimate where the visitor is, so it is easy to believe that an IP address shows exactly where a laptop is.

    It does not. An IP address belongs to a network connection, not to a device. Many devices can share one address. A VPN shows the address of its own server, and a mobile carrier may send traffic through a central point far from the user. The records behind these services can also be out of date.

    A marker on a map makes the estimate look exact, and a person who trusts it may look in the wrong town. The project asked two things: what an IP address can tell us about location, and how to show the answer without claiming too much.
solution: |-
    GeoPulse is a web page that accepts an IPv4 or IPv6 address, or finds the visitor’s own. It shows the estimated city, region, country and network provider, and marks the place on a map.

    The word “estimate” appears beside every result, with a note that the point may be a provider or a VPN. When the service has no coordinates, GeoPulse says so and leaves the map empty.
approach: |-
    The first version used a lookup service called ipwho.is, which refused requests from the local test address. We then compared four free services on six points, including IPv6 coverage, usage limits and reliability, and chose ipinfo.io.

    The page is written in HTML, CSS and JavaScript, with Leaflet and OpenStreetMap for the map. It has no server and needs no key, so classmates could run it on their own laptops. One part of the code turns each reply into a fixed format before it is shown, which means the service can be replaced later without rewriting the page.

    The browser tests cover failures as well as successful lookups: private addresses, request limits, slow replies and missing details.
flow_title: "How a lookup works"
flow: 
  - title: "Enter an address"
    who: "Browser"
    text: "Accepts IPv4 or IPv6, or finds the visitor’s own public address."
  - title: "Look it up"
    who: "ipinfo.io"
    text: "Requests the location data and handles rate limits, timeouts and malformed replies."
  - title: "Show the estimate"
    who: "Leaflet and OpenStreetMap"
    text: "Places one marker and lists city, provider, network number and time zone."
  - title: "Remember the session"
    who: "Browser storage"
    text: "Keeps the last five lookups until the tab closes. The app has no server or database of its own."
choices: 
  - problem: "The first lookup service, ipwho.is, refused requests from the local test address"
    choice: "Compared four services and moved to ipinfo.io, which accepted them and needed no key"
    where_label: "Research report, section 5"
    where_url: "https://github.com/albanbyamugisha/GeoPulse-IP-Location-Tracker/blob/main/docs/ip-geolocation-research.md"
  - problem: "The service finds an address but returns no coordinates"
    choice: "Show the other details and leave the map without a marker"
    where_label: "app.js"
    where_url: "https://github.com/albanbyamugisha/GeoPulse-IP-Location-Tracker/blob/main/src/js/app.js"
  - problem: "The service is slow, or limits requests"
    choice: "Stop waiting after 12 seconds, and give each failure its own message"
    where_label: "app.js"
    where_url: "https://github.com/albanbyamugisha/GeoPulse-IP-Location-Tracker/blob/main/src/js/app.js"
outcome: |-
    GeoPulse works on phone, tablet and desktop screens. All 48 browser checks passed on 23 October 2026 ([full results](https://github.com/albanbyamugisha/GeoPulse-IP-Location-Tracker/blob/main/tests/test-results.md)).

    A manual test gave the clearest answer to the question. The laptop was in Mbarara, and GeoPulse placed it in Kampala. The provider may register or route that connection through Kampala, but we did not confirm the cause.
limitations: 
  - "The service gives no accuracy radius, so the map cannot show how far off a result might be."
  - "Free access to the service may change or be limited."
  - "The Mbarara test is one observation. It does not measure how accurate IP location is in Uganda."
next_steps: 
  - "Use a service that reports an accuracy radius, and draw it on the map."
  - "Move the lookup behind a small server that keeps the access key private and stores recent replies."
  - "Compare estimated and real locations across several Ugandan networks."
roles_title: "Roles and team"
roles: "GeoPulse was a group project by six students. I built the web page, the address lookup and the map, wrote the browser tests, and prepared the research report and the demonstration guide. I worked with Jonathan Jeremiah Mukiibi, Mayanja Chief Abusufian, Arusio Simon Peter, Taremwa Joas and Ssekajigo Elvis Mark."
---
