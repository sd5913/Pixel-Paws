# Playtesting & Feedback

This document retrospectively records internal and external playtesting sessions, player feedback, team responses and subsequent improvements to Pixel Paws.

## 01. Internal Playtest — 26 November 2026

**Player feedback:** Objects in Level 3 should catch fire when brought close to the fireplace.

**Design decision and implementation:** The team introduced a combustion mechanic for combustible props near the fireplace, making the environment more interactive and reinforcing the connection between player actions and environmental feedback. Burning props gradually char, and fire can spread to nearby combustible objects. Flames, embers and smoke provide visual feedback.

**Evidence:** [PR #48 — Polish level three fire, breakage, audio and random layouts](https://github.com/sd5913/Pixel-Paws/pull/48).

**Status:** Implemented and merged.

## 02. First External Playtest — 28 November 2026

**Player feedback:** Players reported that the iOS TestFlight version had no sound, affecting the intended audiovisual experience.

**Team response and iteration:** The team prioritised the issue and implemented an initial fix. Subsequent testing showed that the issue persisted, so the team consulted Gio for technical guidance and continued investigating iOS-specific audio compatibility. Further changes addressed native audio playback and local resource loading in WKWebView.

**Evidence:** [PR #50 — Fix iOS audio, fire, result stars and gameplay collisions](https://github.com/sd5913/Pixel-Paws/pull/50); [PR #51 — Accept bundled iOS audio responses with status zero](https://github.com/sd5913/Pixel-Paws/pull/51).

**Status:** Fixed and verified by the team on a physical iOS device.

**Follow-up (record updated 3 December 2026):** The team confirmed that audio works on the physical device after the fixes.

## 03. Second External Playtest — 1 December 2026

**Player feedback (translated from Chinese):**

> It would be helpful to display the objects that players should avoid hitting in the upper-left corner of the screen for each level. Players who have difficulty remembering them may quickly forget which objects are protected.

**Problem identified:** Although protected objects were introduced before each round, players had to remember them throughout gameplay. This increased cognitive load during fast-paced interactions.

**Design decision and implementation:** Following the feedback, the team chose to introduce persistent visual reminders in the upper-right corner of the gameplay interface in Levels 2 and 3. The reminders display protected-object thumbnails alongside their corresponding score penalties, allowing players to check the rules without interrupting gameplay. This follows the interaction design principle of recognition rather than recall.

**Evidence:** [PR #53 — Add protected-item HUD reminders and fix table clearance collisions](https://github.com/sd5913/Pixel-Paws/pull/53).

**Status:** Implemented and merged on 3 December 2026.

## 04. Final iOS Physical-Device Check — 4 December 2026

**Tester and environment:** Shengnan Wu (Wynne), iPhone 18 Pro, iOS 27.2.1, TestFlight version **1.3.1 (2.0.1)**.

**Result:** Audio, achievements, navigation across all three levels, pause/restart, return from background and saved progress all passed. No abnormalities were observed during these checks.

**Evidence:** [Full physical-device check record](ios-device-check-2026-12-04.md). The tester has added the screen recording to that record.

## Reflection

These sessions informed our development priorities in three areas: environmental interactivity, cross-platform technical reliability, and usability. Internal testing revealed an opportunity to make environmental interactions more responsive, while external testing exposed a platform-specific audio issue and a usability issue related to memory and cognitive load. The team translated these observations into concrete changes, sought tutor guidance when necessary, and integrated improvements through pull requests.

This is a retrospective record of actual feedback and development responses. It does not claim that every change has been independently validated by external players after implementation.
