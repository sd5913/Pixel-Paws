# iOS audio recovery

> **Status update — 4 December 2026:** The 4 December [physical-device check](ios-device-check-2026-12-04.md) reports passing audio, achievements, three-level navigation, pause/restart, background return and saved progress on iPhone 18 Pro / iOS 27.2.1 / TestFlight **1.3.1 (2.0.1)**. Validation results below are historical results from the implementation stage. Detailed scenarios not listed in that device record are not individually confirmed by it.

The native app configures an AVAudioSession playback category with mixing, activates it when the scene becomes active and releases it in the background. In-game music/effects controls still determine which sounds play. No background audio entitlement is added.

Web Audio keeps touchend, click, pointerdown and keyboard recovery listeners for the life of a scene. Later gestures can retry a rejected resume or recover an interrupted context. A delayed running state also retries music playback. All listeners are removed on disposal.

iOS preparation, simulator builds and the release archive now compare the packaged audio catalog and every sample byte against source. A missing or stale sample fails packaging.

## Validation

- Run `npm ci`, `npm test`, `npm run build`.
- Run `npm run ios:sync` and `node scripts/verify-packaged-audio.mjs`.
- The macOS iOS check must compile the Swift changes; Windows cannot run Xcode.
- After review and merge, build and upload a **new** TestFlight version. An already installed build does not receive JavaScript or native fixes automatically.
- On a physical iPhone: confirm BGM after Start, cat meow, individual contact/landing sounds and glass break. Repeat with Silent mode on and off, with in-game channels off/on, and after locking/unlocking or backgrounding/returning. Check recovery after an interruption as well. Browser checks cannot establish that a physical device's audio route is audible.

At the implementation stage, the original no-sound report had not yet been reproduced locally on a physical iPhone. Subsequent physical-device testing confirmed that audio works in version **1.3.1 (2.0.1)**; see the [4 December check](ios-device-check-2026-12-04.md). The detailed checklist above remains useful for future regression testing.
