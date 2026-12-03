# Team Pixel Paws

Pixel Paws is a small game about a cat clearing objects off a desk. Move with
the on-screen joystick or keyboard, swat objects, score points, and collect
achievements. Best scores and achievements are saved on the current device.
The game has no account, leaderboard, or in-game currency. It uses Three.js
and is playable on the web, with an iOS version in preparation.

# Landing Page
<img width="2654" height="1428" alt="Screenshot 2026-12-03 130142" src="https://github.com/user-attachments/assets/f3d21033-3432-4d99-92b6-ac702e0e82db" />

# Start Page
<img width="2728" height="1398" alt="Screenshot 2026-12-03 130219" src="https://github.com/user-attachments/assets/49e16c0e-f4b3-407f-aaae-236f5eea5696" />

# Level 1
<img width="2740" height="1442" alt="Screenshot 2026-12-03 130509" src="https://github.com/user-attachments/assets/62eb452b-5b43-4b90-8175-f4ad043b0461" />

# Level 2
<img width="2750" height="1464" alt="Screenshot 2026-12-03 130543" src="https://github.com/user-attachments/assets/090df005-a9f7-404f-b73b-9538041c7af9" />

# Level 3
<img width="2754" height="1450" alt="Screenshot 2026-12-03 130641" src="https://github.com/user-attachments/assets/2b1666c3-1be6-4f37-b44b-e071c310ed47" />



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
