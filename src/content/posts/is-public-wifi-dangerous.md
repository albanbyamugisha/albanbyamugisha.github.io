---
title: "Is Public Wi-Fi Really Dangerous?"
summary: "The old warning was right for its time. Encryption has since moved the risk somewhere else."
description: "A position paper on public Wi-Fi, encryption and the privacy risks that remain."
date: 2026-12-17
category: security
cover: /img/uploads/cover-wifi.webp
cover_alt: "A Wi-Fi symbol made of curved lines"
draft: false
---

## Abstract

People are often told never to use public Wi-Fi for anything important. This paper asks whether that warning still holds. It compares the growth of web encryption with research on weaknesses in Wi-Fi and on the data that public hotspots collect. By 2025, 97.3% of website home pages opened on mobile used encryption, which prevents others on the network from reading the content. Two risks remain: flaws in devices that are not updated, and hotspots that collect personal data. The position taken here is that the general warning is out of date and should be replaced with specific advice.

## 1. Introduction

The warning has a good origin. In the early web, most traffic was not encrypted. Anyone on the same network could read it, including emails, passwords and the login cookies that keep a person signed in [1].

Web encryption, known as HTTPS, changes this. It scrambles the content between the browser and the website, so others on the network cannot read it. The question is how much of the web now uses it, and what it leaves exposed.

## 2. Sources

This paper uses yearly measurements of the web from the HTTP Archive's Web Almanac [2]–[6], one peer-reviewed study of weaknesses in Wi-Fi [7], one study of 67 public hotspots [8], that author’s public summary [9], and an analysis by the Electronic Frontier Foundation (EFF), a digital rights group [1].

## 3. Evidence

### 3.1 Most traffic is now encrypted

<figure><img src="/img/uploads/wifi-https.webp" alt="Line chart from 2020 to 2025. Requests using HTTPS on mobile rose from 86.9% to 98.8%. Website home pages using HTTPS rose from 73.2% to 97.3%." loading="lazy"><figcaption>Figure 1. Use of HTTPS on mobile. Drawn from data in the Web Almanac [2]–[6].</figcaption></figure>

In 2020, 73.2% of website home pages opened on mobile used HTTPS [2]. By 2025 the figure was 97.3% [6]. Because of this change, the EFF describes the advice to avoid public Wi-Fi as mostly out of date [1].

### 3.2 Encryption does not hide everything

HTTPS protects content, but some details remain visible. Someone on the path can still see which website a person visits and when, though not which page they read or what they type [1]. For most people this is a small leak. For a person whose visit to a particular website is itself sensitive, it matters.

### 3.3 Wi-Fi itself has flaws

Vanhoef found design flaws in the Wi-Fi standard that go back to 1997, along with common programming mistakes in devices [7]. Every device tested was open to at least one attack. This affected protected networks too, including those with the newest security, so a home network with a password was not exempt. Vanhoef also explains that the design flaws are hard to use in practice, and that the programming mistakes are the greater concern [9]. Updates can fix those mistakes.

### 3.4 The hotspot may be the one collecting data

Ali et al. studied the sign-in pages of 67 public hotspots in Montreal [8].

<figure><img src="/img/uploads/wifi-hotspots.webp" alt="Bar chart of 67 hotspots: 59.7% set third-party cookies that last for years, 59.7% exposed the device hardware address, 40.3% asked for a social login or form, and 38.8% set lasting cookies before consent." loading="lazy"><figcaption>Figure 2. Data practices of 67 public hotspots in Montreal. Drawn from data in Ali et al. [8].</figcaption></figure>

On average, each sign-in page contacted 7.4 tracking domains. Five hotspots sent personal details, such as names and email addresses, without encryption. These practices involve no hacker. The visitor hands over the data in exchange for free access.

## 4. Position

Public Wi-Fi is no longer dangerous in the way the old warning suggests. For a person with an updated phone who visits encrypted websites, the content is protected on a café network.

The warning should change, because the main everyday cost has changed. A sign-in page that asks for a phone number, an email address or a social media account is something many visitors meet, while the network attacks described above need an attacker nearby. People are warned about the stranger at the next table and rarely about the form in front of them.

Those who disagree can point to the flaws in [7], and they are right that the risk is not zero. But the same flaws affected home and office networks. They are a reason to update devices everywhere, and a weak reason to single out public Wi-Fi.

## 5. Limitations

The web measurements cover websites and do not show how well mobile apps protect their traffic. The global figures may not match the websites Ugandans use most. The hotspot study covers one Canadian city in 2019. A similar study in Kampala or Mbarara would be more useful here, and none was found for this paper. HTTPS also does not prove that a website is honest, so a fake page can be encrypted too.

## 6. Recommendations

- Keep the phone, laptop and browser updated.
- Do not continue past a browser warning about a connection that is not secure.
- Give a hotspot as little personal information as possible, and avoid signing in with a social media account.
- Use mobile data if a visit to a particular website must stay private from the people running the hotspot.

## 7. Conclusion

The old warning described a real problem that encryption has mostly solved. What remains is less dramatic: devices without updates, and free networks that collect data. Advice about public Wi-Fi should say so.

## References

[1] J. Hoffman-Andrews, “Why public Wi-Fi is a lot safer than you think,” Electronic Frontier Foundation, Jan. 29, 2020. Available: [eff.org](https://www.eff.org/deeplinks/2020/01/why-public-wi-fi-lot-safer-you-think)

[2] HTTP Archive, “Security,” *Web Almanac 2020*. Available: [almanac.httparchive.org](https://almanac.httparchive.org/en/2020/security)

[3] HTTP Archive, “Security,” *Web Almanac 2021*. Available: [almanac.httparchive.org](https://almanac.httparchive.org/en/2021/security)

[4] HTTP Archive, “Security,” *Web Almanac 2022*. Available: [almanac.httparchive.org](https://almanac.httparchive.org/en/2022/security)

[5] HTTP Archive, “Security,” *Web Almanac 2024*. Available: [almanac.httparchive.org](https://almanac.httparchive.org/en/2024/security)

[6] HTTP Archive, “Security,” *Web Almanac 2025*. Available: [almanac.httparchive.org](https://almanac.httparchive.org/en/2025/security)

[7] M. Vanhoef, “Fragment and forge: Breaking Wi-Fi through frame aggregation and fragmentation,” in *Proc. 30th USENIX Security Symposium*, 2021. Available: [usenix.org](https://www.usenix.org/conference/usenixsecurity21/presentation/vanhoef)

[8] S. Ali, T. Osman, M. Mannan and A. Youssef, “On privacy risks of public WiFi captive portals,” in *Lecture Notes in Computer Science*, 2019, pp. 80–98, doi: [10.1007/978-3-030-31500-9_6](https://doi.org/10.1007/978-3-030-31500-9_6)

[9] M. Vanhoef, “FragAttacks: Security flaws in all Wi-Fi devices,” 2021. Available: [fragattacks.com](https://www.fragattacks.com/)
