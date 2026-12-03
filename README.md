# Team Pixel Paws

Pixel Paws is a small game about a cat clearing objects off a desk. Move with
the on-screen joystick or keyboard, swat objects, score points, and collect
achievements. Best scores and achievements are saved on the current device.
The game has no account, leaderboard, or in-game currency. It uses Three.js
and is playable on the web, with an iOS version in preparation.

# Landing Page
<img width="2654" height="1428" alt="Screenshot 2026-12-03 130142" src="https://github.com/user-attachments/assets/f3d21033-3432-4d99-92b6-ac702e0e82db" />

The landing page introduces Pixel Paws as a playful browser game and sets its cozy tone with colorful cat-and-desk artwork. Visitors can explore the How to Play and Goodies sections to learn about the controls and collectible achievements. Prominent Play buttons take them directly from the introduction into the game.

# Start Page
<img width="2728" height="1398" alt="Screenshot 2026-12-03 130219" src="https://github.com/user-attachments/assets/49e16c0e-f4b3-407f-aaae-236f5eea5696" />

This is the in-game title screen, shown before a round begins. It presents the cat and desk scene alongside the Start button, with settings and achievements available from the same screen. The timer, score display, and play area introduce the interface players will use during a round.

# Level 1
<img width="2740" height="1442" alt="Screenshot 2026-12-03 130509" src="https://github.com/user-attachments/assets/62eb452b-5b43-4b90-8175-f4ad043b0461" />

Level 1 takes the cat to a study desk filled with everyday objects to knock over. Players move around the desk, line up swats, and use the on-screen controls or keyboard to chase targets. A timer and score display track progress as they try to clear the desk before time runs out.

# Level 2
<img width="2750" height="1464" alt="Screenshot 2026-12-03 130543" src="https://github.com/user-attachments/assets/090df005-a9f7-404f-b73b-9538041c7af9" />

Level 2, Kitchen Mischief, moves the game to a baking table surrounded by kitchen props, from mixing bowls and utensils to eggs and baked treats. Players guide the cat around the table and swat objects to topple them for points. The familiar timed round and score display return in a new themed setting with fresh objects to explore.

# Level 3
<img width="2754" height="1450" alt="Screenshot 2026-12-03 130641" src="https://github.com/user-attachments/assets/2b1666c3-1be6-4f37-b44b-e071c310ed47" />

Level 3, Christmas Cozy, places the play area in a warm holiday room decorated with a fireplace, tree, and seasonal details. Baubles, gifts, stockings, and other festive props give the cat plenty of things to push and knock over. Players use the same movement and swat controls to score points before the round timer expires.

## Game Mechanics

- **Movement and controls:** Drag the on-screen joystick to steer the cat; moving it beyond its base activates Dash, and releasing it stops the cat. On a keyboard, use WASD or the arrow keys to move, hold Shift to dash, press K to swat, and press Escape to pause. New players are shown a short Move, Dash, and Swat guide before their first round.
- **Swatting:** Tap the on-screen Swat button or press K to strike in the direction the cat is facing or moving. Swats affect nearby objects in front of the cat, applying a physical impulse that can tip or launch them; a well-aimed strike can hit more than one target.
- **Physics and scoring:** Props can be pushed by the cat and by other moving objects. Each target has a point value: tipping it earns half, and clearing it from the table earns the remaining half; sending it off without tipping earns its full value. Decorative scenery and loose fragments do not score as separate targets.
- **Combos and stars:** Clear another target within two seconds of the previous fall to extend a combo. Later falls in the chain add increasing bonus points, up to 15 bonus points per target; dropping a protected object breaks the chain. At the end of a round, the score is converted into a zero-to-three-star rating using thresholds that vary by room.
- **Round timer and pause:** Each round lasts 45 seconds of active play. The round ends when every scoring target is cleared or the timer expires; pausing stops the timer, and resuming continues with the remaining time. After a round, players can retry or restart, and successful clears can offer the next room.
- **Protected objects:** Level 1 has no protected targets. In Level 2, dropping the glass measuring jug or mixing bowl deducts 50 points for each; in Level 3, dropping the snow globe or vintage lantern deducts 80 points for each. Each penalty applies once per object, and protected objects do not count toward clearing the room.
- **Rooms and progression:** Play through the study desk, baking table, and Christmas room, each with its own props and score targets. Clearing the first two rooms offers a Next step in the campaign, while the third can be replayed; in the Christmas room, fire can also spread between nearby combustible props. Best scores, stars, and room-clear records are tracked separately for each room.
- **Achievements:** Earn badges for specific play milestones: **First Mischief** for knocking one target off; **Paw Power** for swatting four different targets in a round; **Double Tap** for landing two swats that each hit at least two targets; **Clean Sweep** for clearing every target with three stars; **Lightning Paws** for clearing a room in 25 seconds or less; **Desk Dominoes** for a six-target fall combo; and **Repeat Offender** for knocking 75 targets off across completed rounds.
- **Settings and saved progress:** The Look options change the game's visual palette, while separate Music and Sound Effects controls adjust or mute each audio channel. Best scores, campaign clears, stars, and unlocked achievements are saved locally on the device; there is no account or online leaderboard.

## Run and change

Install Node 24, then from the repository root:

```bash
npm ci
npm test
npm run build
npm run preview
```

Open `http://127.0.0.1:4173/` for the project homepage, then choose **Play**
to start a round. Move the joystick to push mugs; drag beyond its inner pad for
continuous Dash. Change `src/` and rerun the checks. A
teammate can branch, commit, push and open a PR with a description and test
instructions. Actions uploads the `web` folder and an Android **debug APK**;
download an artifact from the run and test it. The APK is not a signed store
release.

For GLB placement, validation, and the physics handoff contract, see
[`docs/asset-pipeline.md`](docs/asset-pipeline.md).

For the first tabletop scoring system, test instructions and the
physics integration API, see [`docs/scoring.md`](docs/scoring.md). The current
scene connects eight desktop props to shared physical topple/fall events: toppling earns
10 points and falling completes each target to 20 points. Rounds end when all targets fall or after 45 seconds. See
[`docs/physics-integration.md`](docs/physics-integration.md) for detector limits.
Use `play.html?debugScoring=1` to explicitly enable simulated scoring controls.

Choose **Look** on the title screen to try the three illustrated lighting
presets. **Achievements** opens the seven-badge collection. New badges appear on
the results screen and are saved on the current device. See
[`docs/achievements.md`](docs/achievements.md) for rules and verification.
The collision feedback pipeline loads local samples when available. See
[`docs/collision-feedback.md`](docs/collision-feedback.md) for the sample paths.

For mobile UI artwork filenames, export sizes and layout handoff requirements,
see [`docs/ui-assets.md`](docs/ui-assets.md).

<<<<<<< HEAD
## Shared 3D Asset Viewer

Run `npm run viewer:serve` after `npm ci`, then open
http://localhost:4175/asset-viewer/ to inspect manifest assets, visualize bounds
and colliders, or compare illustrated rendering presets. This viewer is separate
from the game. See [`tools/asset-viewer/README.md`](tools/asset-viewer/README.md)
for controls, offline export, validation, and Pages packaging without deployment.

## Publish a versioned release

When your team is ready to share a tested build, push a version tag:

```bash
git switch main
git pull origin main
git tag v1.0.0
git push origin v1.0.0
```

The tag must use `vMAJOR.MINOR.PATCH` (for example, `v1.0.0`). Actions runs the
web checks and Android build first; only if both pass does it create a GitHub
Release with `web.zip` and `android-debug.apk`. Find them under your repository's
**Releases**. The APK uses Android's debug signing key and is for testing, not
a Play Store release; use proper signing and store credentials for distribution.
Run the workflow manually to download a `release-preview` artifact without
publishing a release. A new release needs a new tag. Keep GitHub Actions enabled and allow the
workflow's `GITHUB_TOKEN` contents-write permission. A tag creates a public
release in a public repository; do not push one until you are ready to publish.

## Codex cloud environment

Connect GitHub, create a new task and choose **Work in → Cloud → Select
environment → Create environment**, then choose your new repository. Ask Codex
to run `.codex/setup.sh` with Node 24; review setup output and changes, save and
**Publish**. Start a new task: “Change the message after a second tap and run
the tests.” Review its diff, run the app, and ask a teammate to review the PR.
The setup script configures the coding workspace. GitHub Actions uses separate
fresh runners. See [Codex environments](https://learn.chatgpt.com/docs/environments/cloud-environments).

## Android and iOS

For Android install JDK 21 and Android SDK, set `ANDROID_HOME`, then:

```bash
npm run android:sync
cd android && ./gradlew assembleDebug
```

The APK is in `android/app/build/outputs/apk/debug/`. GitHub Actions prepares
its own Android runner and uploads it without store credentials. A Play release
needs its own signing and store setup. iOS requires a Mac, Xcode, an Apple
developer account for distribution and a separately added iOS platform; see
[Capacitor environment setup](https://capacitorjs.com/docs/getting-started/environment-setup).
Run `npm run ios:sync` before opening the iOS project in Xcode. Native builds
launch the game directly; the web build retains the landing page.
Electron desktop packaging is a separate wrapper; see
[Tetrilaunch's desktop workflow](https://github.com/venetanji/tetrilaunch/blob/main/.github/workflows/desktop.yml).

## Deploy with GitHub Pages

The **Deploy web to GitHub Pages** Actions workflow builds and publishes `www/`
from the `main` branch. It enables GitHub Pages for the repository if needed
and also supports a manual **Run workflow** deployment. The homepage introduces
the game; select **Play** to open the game at `/play.html`.

Push to `main` or run **Deploy web to GitHub Pages** manually. Open the
deployment URL printed in the `github-pages` environment or from the workflow's
deployment step:

`https://<owner>.github.io/<repository>/`

The build uses relative asset paths, so it works at that project subpath. Pull
requests do not deploy to Pages.

=======
>>>>>>> 1ecfb846154a49390a8c3a02a274770727894b45
### Privacy Policy for iOS TestFlight

The intended public URL is `https://sd5913.github.io/Pixel-Paws/privacy/`.
The policy source is `src/privacy/index.html`. Edit that file when the app's
data practices change, review the wording against the current iOS build, and
update its effective or last updated date as appropriate. `scripts/build.mjs`
copies the `src/privacy/` directory into `www/privacy/`; the existing Pages
workflow publishes that directory alongside the game homepage. Do not edit
the generated `www/` copy directly. To publish this PR before merging, run
the existing **Deploy web to GitHub Pages** workflow manually with this branch
selected, if the `github-pages` environment permits it; that workflow does not
run the iOS upload. A later merge to `main`
also publishes the page through the normal Pages deployment. After a
successful deployment, check the public URL, then enter it in **App Store
Connect → Pixel Paws → App Information → Privacy Policy URL** and in any
TestFlight beta information field that asks for a privacy policy link.
