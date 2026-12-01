# Achievement panel and result celebration

The achievement dialog now has an explicit height, derived from its artwork
width, instead of relying solely on aspect-ratio with absolutely positioned
children. A viewport-height fallback remains available before dynamic viewport
units are supported. Page clipping uses overflow:hidden and badge masks include
the WebKit-prefixed declaration.

All three rooms share result-confetti.js. Three-star particles are inserted
after the open result modal has painted, and their geometry is measured in
pixels rather than container-query units. Reset cancels pending celebrations.
Reduced-motion mode uses a short opacity fade instead of hiding the celebration.
Lower star ratings continue to show no confetti.

Validation: production build and asset validation pass; 196 of 197 unit checks
pass, with the existing Windows/python3 iOS export-test limitation unchanged.
WebKit and Chrome browser checks cover real game loading, achievement artwork,
pagination, portrait/landscape dimensions, result particles with normal and
reduced motion, and the shared celebration path in all three room results.
These are browser-engine checks, not a physical iPhone/TestFlight verification.
An installed iOS app needs a newly packaged build to receive these web assets.

To reproduce the browser checks, run npm ci, npm run build, then
`npx playwright install webkit` and `node scripts/check-ios-ui.mjs webkit`.
Use `node scripts/check-ios-ui.mjs chrome` for Chrome on Windows (override its
path with CHROME_EXECUTABLE if needed), or install Playwright Chromium on other
platforms. Test fixtures use isolated pages and intercept built scripts in memory.
They do not update production bundles or the player's stored progress.

On a Mac, rebuild/sync the web assets into the iOS project, run it from Xcode,
and verify on an iPhone: open the trophy, swipe badges in portrait and landscape,
close/reopen the book, and earn three stars to check the result celebration.
Repeat with Reduce Motion enabled and after restarting a round. Native build
and physical-device verification remain outstanding.
