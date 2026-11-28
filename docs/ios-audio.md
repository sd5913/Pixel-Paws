# iOS audio recovery

The native app configures an AVAudioSession playback category with mixing, activates it when the scene becomes active and releases it in the background. In-game music/effects controls still determine which sounds play. No background audio entitlement is added.

Web Audio keeps touchend, click, pointerdown and keyboard recovery listeners for the life of a scene. Later gestures can retry a rejected resume or recover an interrupted context. A delayed running state also retries music playback. All listeners are removed on disposal.

iOS preparation, simulator builds and the release archive now compare the packaged audio catalog and every sample byte against source. A missing or stale sample fails packaging.

## Validation

- Run `npm ci`, `npm test`, `npm run build`.
- Run `npx cap sync ios` and `node scripts/verify-packaged-audio.mjs`.
- The macOS iOS check must compile the Swift changes; Windows cannot run Xcode.
- After review and merge, build and upload a **new** TestFlight version. An already installed build does not receive JavaScript or native fixes automatically.
- On a physical iPhone: confirm BGM after Start, cat meow, individual contact/landing sounds and glass break. Repeat with Silent mode on and off, with in-game channels off/on, and after locking/unlocking or backgrounding/returning. Check recovery after an interruption as well. Browser checks cannot establish that a physical device's audio route is audible.

This addresses gaps found in the code; the original no-sound report has not yet been reproduced on a physical iPhone, so real-device verification remains required.
