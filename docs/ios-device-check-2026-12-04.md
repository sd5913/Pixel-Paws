# Final iOS Physical-Device Check — 4 December 2026

## Test Environment

| Field | Value |
| --- | --- |
| Test date | 4 December 2026 (Hong Kong time) |
| Tester | Shengnan Wu (Wynne / @Shuniii1010) |
| Device | iPhone 18 Pro |
| Operating system | iOS 27.2.1 |
| Distribution | TestFlight |
| App version | 1.3.1 |
| Build number | 2.0.1 |

## Scope and Method

Wynne manually checked the installed TestFlight build on her physical iPhone. This record documents the results she reported from that session.

## Results

| Check | Reported result | Status |
| --- | --- | --- |
| Audio | Audio worked normally; the previously reported iOS no-sound issue was resolved in this build. | PASS |
| Achievements | The achievements feature worked normally. | PASS |
| Navigation across all three levels | Switching between the three levels worked normally. | PASS |
| Pause and restart | Pausing and restarting worked normally. | PASS |
| Return from background | Returning to the app after backgrounding worked normally. | PASS |
| Saved progress | Saving and retaining progress worked normally. | PASS |

**Overall result: PASS.** No abnormalities were observed in the checks listed above on iPhone 18 Pro running iOS 27.2.1 with TestFlight version **1.3.1 (2.0.1)**.

These results apply to this device, build and test session. They do not describe additional devices or test scenarios beyond those recorded here.

## Screen Recording

**Pending upload:** Wynne will manually add the screen recording from the physical-device test.

<!-- Replace the pending-upload sentence above with the uploaded recording or a link to it. -->

## Related Records

- [Playtesting and feedback](playtest-feedback.md)
- [iOS audio implementation notes](ios-audio.md)
- [Earlier automated and browser gameplay validation](ios-gameplay-review.md)

The earlier implementation notes describe checks and follow-up tasks at the time of those changes. This dated record provides the subsequent physical-device results for the checks listed above.
