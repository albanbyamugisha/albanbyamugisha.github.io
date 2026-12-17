---
title: "Is a Long Password Better Than a Complicated One?"
summary: "Many sites still demand symbols and capital letters. Research points to length, with one condition."
description: "A position paper on password length, character rules and what the research supports."
date: 2026-12-17
category: security
cover: /img/uploads/cover-password.webp
cover_alt: "Four rows of dots, each longer than the last"
draft: false
---

## Abstract

Many websites ask for a password with a capital letter, a number and a symbol. This paper asks whether those rules protect people better than length does. It reviews a United States government standard, two studies of how passwords resist guessing, and a survey of 120 popular websites. Longer passwords resisted long attacks better. Length alone did worse than the traditional rule against short attacks, because some people chose long but common passwords. The position taken here is that websites should ask for length, reject common passwords and stop demanding symbols.

## 1. Introduction

A password such as `P@ssw0rd` meets the rules of many websites. It has a capital letter, a number and a symbol. It is also an easy guess, because it is a common word with predictable changes.

The usual advice rests on a reasonable idea: more types of character mean more possible passwords. The same is true of length. If every character is chosen at random, 8 characters from the 95 on a standard keyboard give about 6.6 × 10¹⁵ combinations. Sixteen lowercase letters give about 4.4 × 10²², which is more than six million times as many.

People do not choose characters at random, so this calculation cannot settle the question. Studies of passwords that people created are more useful.

## 2. Sources

This paper uses the current password standard from the United States National Institute of Standards and Technology (NIST) [1], two peer-reviewed studies of password rules [2], [4], and one peer-reviewed survey of websites [3]. The studies were chosen because they measured how many passwords could be guessed, or tested what websites accept.

## 3. Evidence

### 3.1 Length helps against a long attack

Shay et al. asked thousands of people to create passwords under different rules, then measured how many could be guessed [2]. One rule was the traditional one: at least 8 characters with all four character types and a dictionary check.

<figure><img src="/img/uploads/password-cracking.webp" alt="Two bar charts. After 100 trillion guesses, 50.1% of 8-character complex passwords were guessed, 29.7% of 16-character passwords and 13.8% of 16-character passwords with three character types. After 1 million guesses the figures were 2.2%, 7.9% and 1.2%." loading="lazy"><figcaption>Figure 1. Passwords guessed under seven rules. Drawn from data in Shay et al. [2].</figcaption></figure>

After 100 trillion guesses, about half of the passwords made under the traditional rule had been guessed (50.1%). For passwords of at least 16 characters, with no other rule, the figure was 29.7%. For 20 characters it was 16.4%. A count this high represents an attacker who has stolen a password database and can guess without being stopped.

### 3.2 Length alone has a weakness

The right side of Figure 1 tells a different story. After one million guesses, the traditional rule did better than length alone: 2.2% of its passwords were guessed, against 7.9% for 16 characters. Some people had met a length rule with an easy choice. In the long attack, for example, 69.9% of passwords that contained “1234” were guessed, against 32.3% of those that did not [2].

Twelve characters with no other rule did no better than the traditional rule in either test. The best results came from 16 characters with a light extra rule, such as two words or three character types.

### 3.3 What websites do

Lee, Sjöberg and Narayanan tested 120 of the most popular English-language websites in 2022 [3].

<figure><img src="/img/uploads/password-websites.webp" alt="Bar chart of 120 websites: 59% accepted all 40 common or leaked passwords tested, 45% required certain character types, 19% showed a strength meter and 13% followed all the advice checked." loading="lazy"><figcaption>Figure 2. Password practices on 120 popular websites. Drawn from data in Lee et al. [3].</figcaption></figure>

More than half accepted every one of the 40 common or leaked passwords that the researchers tried. Demanding symbols did not solve this. Of the 54 websites with character rules, 38 (70.4%) still accepted all 40.

### 3.4 What the standard says

The NIST standard asks for at least 15 characters when a password is the only protection, and at least 8 when it is used with a second factor. It says services must not impose character-type rules, must not force regular password changes, and must check new passwords against a list of common and leaked ones [1].

## 4. Position

Length should be the main rule. It gives more protection against a stolen database, and it leaves people free to choose words they can remember.

Length should not be the only rule. The results for short attacks show that a long password can still be a common one. A check against known passwords deals with that weakness directly. A symbol rule does so poorly, because people meet it in predictable ways.

There is a fair argument on the other side. In Figure 1, adding character types to a 16-character rule improved the result. That supports mixing character types as a choice. It does not support the 8-character rule that many sites still use. Tan et al. reached a related conclusion: they recommend combining a minimum length with a minimum strength score [4].

## 5. Limitations

The participants in [2] were recruited online and created passwords for a study, so they may have behaved differently with real accounts. The website survey covered English-language sites, and its results may not describe Ugandan services. Neither length nor symbols protect a password that is reused on several sites or typed into a fake page.

## 6. Recommendations

**For people:**

- Use at least 15 characters. Several unrelated words are easier to remember than random symbols.
- Use a different password for each account, and a password manager to keep them.
- Turn on a second step at sign-in where it is offered.

**For developers:**

- Require length, and allow at least 64 characters.
- Reject passwords found on lists of common and leaked passwords.
- Remove rules that demand symbols or regular changes.

## 7. Conclusion

A long password is usually better than a short, complicated one, provided it is not a common phrase. Websites that still insist on symbols while accepting known leaked passwords are checking the wrong thing.

## References

[1] National Institute of Standards and Technology, *Digital Identity Guidelines: Authentication and Authenticator Management*, NIST SP 800-63B-4, 2025. Available: [pages.nist.gov](https://pages.nist.gov/800-63-4/sp800-63b.html)

[2] R. Shay et al., “Designing password policies for strength and usability,” *ACM Transactions on Information and System Security*, vol. 18, no. 4, 2016, doi: [10.1145/2891411](https://doi.org/10.1145/2891411)

[3] K. Lee, S. Sjöberg and A. Narayanan, “Password policies of most top websites fail to follow best practices,” in *Proc. 18th Symposium on Usable Privacy and Security (SOUPS)*, 2022. Available: [usenix.org](https://www.usenix.org/conference/soups2022/presentation/lee)

[4] J. Tan, L. Bauer, N. Christin and L. F. Cranor, “Practical recommendations for stronger, more usable passwords combining minimum-strength, minimum-length, and blocklist requirements,” in *Proc. ACM Conference on Computer and Communications Security (CCS)*, 2020, doi: [10.1145/3372297.3417882](https://doi.org/10.1145/3372297.3417882)
