---
title: "Does Private Browsing Hide You?"
summary: "It hides your history from people who share your device. Websites and networks can still see you."
description: "A position paper on what private browsing hides, what it does not, and what people believe about it."
date: 2026-12-17
category: security
cover: /img/uploads/cover-private.webp
cover_alt: "A browser window with an open eye inside"
draft: false
---

## Abstract

Private browsing, also called Incognito mode, suggests that nobody can see what a person does online. This paper compares what the feature does with what people believe it does. It draws on two user studies, an early technical analysis and Google's own documentation. The feature removes local traces such as history and cookies. It does not hide activity from websites, employers, schools or internet providers. In one study of 460 people, 56.3% wrongly believed that their Google searches would not be saved while they were signed in. The position taken here is that private browsing is useful but badly named, and that browsers should explain its limits more clearly.

## 1. Introduction

Every major browser offers a private mode. The words “private” and “Incognito” describe a person who cannot be recognised. The feature was designed for something narrower. Its first goal is that sites visited in private mode should leave no trace on the user's computer [4].

The difference matters when people rely on protection that they do not have.

## 2. Sources

This paper uses a survey of 460 people by Wu et al. [1], a study by Habib et al. that combined recorded browsing with a survey [2], Google's description of Incognito mode [3], and a technical analysis by Aggarwal et al. [4].

## 3. Evidence

### 3.1 What the feature does

<figure><img src="/img/uploads/private-who-sees.webp" alt="Three panels. This device: history and cookies are removed after the window closes, so activity is mostly hidden. The network: a school, employer or provider may still see activity. The website: it may still see the visit and knows who you are once you sign in." loading="lazy"><figcaption>Figure 1. Who can still see activity in private mode. Illustration based on Google Chrome Help [3].</figcaption></figure>

Chrome deletes the record of visited sites and the cookies when all Incognito windows are closed. Bookmarks and downloaded files stay. Google states that the mode does not make a person invisible, and that websites, schools, employers and internet providers may be able to observe activity [3]. Chrome also blocks third-party cookies in this mode by default, which limits one form of tracking [3].

### 3.2 What people believe

<figure><img src="/img/uploads/private-beliefs.webp" alt="Bar chart of wrong beliefs among 460 participants: 56.3% thought Google would not save searches while signed in, 40.2% that websites could not estimate location, 37.0% that an employer could not track them, 27.1% better malware protection, 25.2% hidden IP address, 22.6% government and 22.0% internet provider." loading="lazy"><figcaption>Figure 2. Wrong beliefs about private browsing. Drawn from data in Wu et al. [1].</figcaption></figure>

Wu et al. showed participants a browser's explanation of private mode and then asked what would happen in different situations [1]. Many overestimated the protection, even though they had just read the explanation. More than a third (37.0%) believed an employer could not track them on its own network.

Participants understood the local side well. Almost all (97.2%) knew that a downloaded file would stay on the computer.

### 3.3 How people use it

Habib et al. recorded the browsing of more than 450 people and found private mode in only 4% of sessions, which suggests that people open it for particular tasks [2]. Some of those tasks relied on protection that does not exist. In the survey, 12% of one group and 5% of another expected it to protect them from attacks such as malware.

## 4. Position

Private browsing does what it was built to do. It is the right choice on a shared computer, when signing in to a second account, or when planning a surprise for someone who uses the same device.

It should not be presented as privacy from the internet. The evidence suggests that an explanation on the opening page is not enough, because people misjudged the feature straight after reading one. The name makes a promise before the explanation begins. A name such as “no-history mode” would describe the feature more accurately.

It can be argued that users are responsible for reading what is on the screen. That is fair up to a point. But when a third or more of readers come away with the same wrong idea, the message has failed, and the browser maker is in the best position to fix it.

## 5. Limitations

Both user studies date from 2018 and recruited people in online panels, so their results may not describe people in Uganda today. Browsers have also changed their explanations since then. The technical analysis in [4] is from 2010 and is used here only for the purpose of the feature. Figure 2 leaves out one question, about bookmarks, because the authors reported a typing error in it.

## 6. Recommendations

- Use private mode to keep activity off a shared device, and close every private window afterwards.
- Delete downloaded files if they should not be found.
- Assume that a school, an employer or an internet provider can still see which sites are visited.
- Sign out of accounts before searching, if the search should not be linked to them.

## 7. Conclusion

Private browsing hides a person from the next user of the same device. It does not hide them from the websites they visit or the network they use. Knowing that difference is more useful than avoiding the feature.

## References

[1] Y. Wu, P. Gupta, M. Wei, Y. Acar, S. Fahl and B. Ur, “Your secrets are safe: How browsers' explanations impact misconceptions about private browsing mode,” in *Proc. The Web Conference (WWW)*, 2018, doi: [10.1145/3178876.3186088](https://doi.org/10.1145/3178876.3186088)

[2] H. Habib et al., “Away from prying eyes: Analyzing usage and understanding of private browsing,” in *Proc. 14th Symposium on Usable Privacy and Security (SOUPS)*, 2018. Available: [usenix.org](https://www.usenix.org/conference/soups2018/presentation/habib-prying)

[3] Google, “Browse in Incognito mode,” *Google Chrome Help*. Accessed: Dec. 17, 2026. Available: [support.google.com](https://support.google.com/chrome/answer/9845881)

[4] G. Aggarwal, E. Bursztein, C. Jackson and D. Boneh, “An analysis of private browsing modes in modern browsers,” in *Proc. 19th USENIX Security Symposium*, 2010. Available: [usenix.org](https://www.usenix.org/legacy/event/sec10/tech/full_papers/Aggarwal.pdf)
