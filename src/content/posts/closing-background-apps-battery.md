---
title: "Does Closing Background Apps Save Battery?"
summary: "Swiping every app away feels useful. The evidence says to look for the one that misbehaves."
description: "A position paper on whether closing recent apps saves battery on iPhone and Android."
date: 2026-12-17
category: everyday
cover: /img/uploads/cover-battery.webp
cover_alt: "A battery with bars that fade from left to right"
draft: false
---

## Abstract

Many people close all their recent apps to make the battery last. This paper asks whether the habit works. It reviews guidance from Apple and Google and one peer-reviewed study of background activity on Android. Both companies advise against closing apps as a routine, and Android's documentation says that unnecessary closing can increase battery use, because a restart takes more work. The study also shows that a single badly behaved app can keep a phone awake. No controlled test of the habit itself was found. The position taken here is that people should leave well-behaved apps alone and restrict the ones that cause a problem.

## 1. Introduction

The list of recent apps looks like a list of running programs. If each one uses power, closing them should save some.

The reasoning depends on one assumption: that an app in the list is working. On a modern phone this is often untrue. The list shows what was opened recently, and many of those apps are paused.

## 2. Sources

This paper uses Apple's support guidance [1], Google's documentation for Android developers and device makers [2], [3], and a peer-reviewed study of background activity by Martins, Cappos and Fonseca [4]. Apple and Google make the systems they describe, so they know how the systems work, but they are not independent. The study offers an outside view.

## 3. Evidence

### 3.1 A paused app does little

<figure><img src="/img/uploads/battery-states.webp" alt="Diagram of an Android app moving from in use, to cached and frozen, to opened again without a full restart. If the app is swiped away first, the next launch may be a cold start, which takes more work." loading="lazy"><figcaption>Figure 1. What happens when a person leaves an app. Illustration based on Android documentation [2], [3].</figcaption></figure>

Android 11 and later can freeze apps that are kept in memory. A frozen app stays ready to open but is kept off the processor [3]. Apple describes a similar approach: recently used apps use power only when they are active or carrying out specific background tasks [1].

### 3.2 Restarting an app takes work

When an app is removed from memory, the next launch has to build it again from the beginning. Google warns developers that closing other apps unnecessarily can slow the system and increase battery consumption, because full restarts take much more resources than resuming [2]. Apple tells users to close an app only if it stops responding [1].

### 3.3 Some apps do drain the battery

The habit is not based on nothing. Martins et al. studied apps that kept Android phones awake, and built a tool to limit their background activity [4].

<figure><img src="/img/uploads/battery-sleep.webp" alt="Bar chart of time in deep sleep. Bejeweled Blitz rose from about 5% to 94% and Nike+ Running from 0% to 89.8% after background activity was limited." loading="lazy"><figcaption>Figure 2. Time in deep sleep before and after background activity was limited. Drawn from data in Martins et al. [4].</figcaption></figure>

The game Bejeweled Blitz kept the processor awake for about 95% of the time. Once its activity was limited, the phone spent 94% of the time in deep sleep, and battery drain improved about four times. The problem came from a fault in one app. Closing twenty healthy apps would not have fixed it.

## 4. Position

Closing every app as a routine is not worth doing. The makers of both major systems advise against it, and the mechanism they describe is sensible: a paused app costs little, and a restart costs something.

Closing or restricting one app can be worth doing. Navigation, fitness tracking, calls and faulty apps can work in the background for long periods. The phone's battery settings show which apps use the most power, and that is a better guide than the recent apps list.

The strongest objection is that companies may prefer to defend their own designs. The advice would be more convincing with independent measurements. Until those exist, the burden lies with the habit, since the documented way these systems work gives little reason to expect a saving.

## 5. Limitations

The main gap is direct evidence. No peer-reviewed experiment was found that compares a phone whose apps are swiped away with one whose apps are left alone. The study in [4] is from 2015, and Android has added stricter limits since then. Some phone makers change how Android manages apps, so results may differ between brands.

A simple experiment could help: the same phone, the same tasks and the same screen brightness over several days, with and without closing apps.

## 6. Recommendations

- Leave recent apps alone unless one is frozen or misbehaving.
- Check the battery page in the phone's settings, and restrict or remove an app that uses far more than expected.
- Stop navigation and tracking apps when they are no longer needed.

## 7. Conclusion

Closing all background apps is a habit with little evidence behind it. One faulty app can drain a battery, so the useful skill is finding that app and leaving the others alone.

## References

[1] Apple, “Close an app on your iPhone or iPod touch,” *Apple Support*, Oct. 15, 2026. Available: [support.apple.com](https://support.apple.com/en-us/109359)

[2] Google, “Behavior changes: all apps,” *Android 14 documentation*. Accessed: Dec. 17, 2026. Available: [developer.android.com](https://developer.android.com/about/versions/14/behavior-changes-all)

[3] Android Open Source Project, “Cached apps freezer.” Accessed: Dec. 17, 2026. Available: [source.android.com](https://source.android.com/docs/core/perf/cached-apps-freezer)

[4] M. Martins, J. Cappos and R. Fonseca, “Selectively taming background Android apps to improve battery lifetime,” in *Proc. USENIX Annual Technical Conference (ATC)*, 2015. Available: [usenix.org](https://www.usenix.org/conference/atc15/technical-session/presentation/martins)
