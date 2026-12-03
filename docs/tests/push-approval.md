# Push approval checklist

Use this checklist before approving a pull request or pushing a change to
`main`. Mark checks that do not apply as **N/A** and give a reason; do not
describe an unrun check as passing.

## Local checks

- [ ] Use Node.js 24 and run `npm ci`.
- [ ] Run `npm test`. This runs the automated regression suite. On Windows,
  Python 3 must also be available as `python3` for the iOS export-options test.
- [ ] Run `npm run build`. This includes `npm run assets:validate` and builds
  the web app into generated `www/` output; do not commit generated output.
- [ ] Run `git diff --check` and confirm no secrets, signing material, or
  unrelated generated files are included.
- [ ] For UI or gameplay changes, run `npm run preview` and check the affected
  flow in a browser at desktop and mobile sizes. Check the browser console.
  Exercise relevant controls, scoring, pause/restart, and saved progress.

## Scope-specific checks

- **3D assets or scene layouts:** run `npm run assets:validate`,
  `npm run assets:reproduce:mug`, and `npm run assets:preview`; inspect the
  result visually. The standard build also runs asset validation.
- **Android changes:** require the Android job in **Check and build** to pass.
  It runs `npm run android:sync` and builds the debug APK with Gradle.
- **iOS changes:** require **iOS build check** to pass. Its macOS runner
  prepares the Capacitor project, compiles for the iOS Simulator, and verifies
  packaged web and audio assets. Windows cannot run this native build locally.
- **Asset Viewer or related asset changes:** require **Asset Viewer checks and
  Pages package** when its path filters match. It runs the tests and build,
  then Playwright Chromium checks via `npm run viewer:check`.

## GitHub approval gates

- [ ] **Check and build** passes its web and Android jobs.
- [ ] **iOS build check** passes.
- [ ] If the change matches the workflow's path filters, **Asset Viewer checks
  and Pages package** passes.
- [ ] Reviewers have checked the change and its test evidence; all applicable
  checks are green before approval.

These workflows do not replace code review or repository branch-protection
rules. GitHub Pages deployment and TestFlight upload workflows are deployment
or release workflows, not routine pull-request approval checks. No separate
lint or type-check command is currently configured in `package.json`.

## Report checks with the change

Include the commands and results in the pull-request description. For manual
or device checks that were not possible, write **Not run** and state why.
