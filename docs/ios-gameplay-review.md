# Combined iOS and gameplay fixes

This change combines the cat-collision work with the iOS audio repair and subsequent local fixes. The original cat model and source assets remain unchanged.

- **Cat collisions:** one scaled envelope across all three levels, predictive contact protection, unchanged mass and movement speeds, clear random spawn space, and contact sounds that follow the collider skin. Details: `cat-collision-fix.md`.
- **Audio:** native playback configuration, persistent touch/click recovery after interruption, and byte-for-byte verification of all packaged audio after sync and during native builds. Details: `ios-audio.md`.
- **Stars:** result panels draw three local SVG stars directly, rather than depending on an external SVG filter. Earned stars are gold; unearned stars remain grey.
- **Fire:** procedural 3D flames work without named meshes in a room model. Taller flames remain visible above the table; instancing reduces the flame layers from ten meshes to two draws per burning prop. Smoke, embers, char, propagation and reset are retained. Reset releases the added resources; invalid time values cannot poison animation state.
- **Round lifecycle:** restart immediately clears the previous score, timer, final countdown, combo bar and transient effects. Settings cannot overlay a result when a pause request coincides with the round deadline.
- **Rotation:** resizing resets captured movement input. Zero-size pads cannot generate invalid movement, and temporary zero-size viewports do not invalidate camera projections.
- **TestFlight preparation:** manual/scheduled branch runs no longer try to resolve a `main` version tag. Actual tag runs retain their remote-tag consistency check and the protected-main ancestry check remains in place.

## Validation and review

`npm ci`, all **196 tests**, production build, Capacitor iOS sync, audio verification and diff whitespace checks passed locally. Chrome and WebKit browser checks covered:

- 0–3 result stars in portrait and landscape;
- rendered fire with an empty room template, char/reset cleanup and a five-draw minimal scene;
- complete level-two/three timeout-to-result flow;
- restarting from the final countdown with an active score/combo;
- the settings/deadline race, captured input across rotation, paused time preservation, next-room navigation and final-room replay.

The browser checks used controlled clocks and fixtures as well as the real room pages; they do not establish physical iPhone audio audibility or GPU behavior. macOS CI must compile the native changes. After review and merge into main, build a **new TestFlight version** and verify audio, fire, collisions, stars and pause/restart on an iPhone. Already installed builds cannot receive these native/source changes automatically.
