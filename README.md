# Pixel Paws

**A cozy physics-based cat mischief game**

`Three.js` · `Rapier` · `Capacitor`

**[Play Web Version](https://sd5913.github.io/Pixel-Paws/)** · **[Releases](https://github.com/sd5913/Pixel-Paws/releases)**

![Pixel Paws landing page](https://github.com/user-attachments/assets/f3d21033-3432-4d99-92b6-ac702e0e82db)

## 01. Concept & Target Audience

Pixel Paws turns a familiar cat behaviour—pushing things off a surface—into a playful challenge. Instead of tidying a room by putting objects away, the player creates a little chaos to clear it. The appeal comes from the immediate response of objects to a paw strike: they tilt, tumble, collide and fall.

The game is designed for casual players who enjoy cats, cozy environments and short play sessions. A compact set of actions makes the premise easy to pick up, while timed rounds, combos and room-specific targets give players reasons to improve their next attempt. Touch controls support phone play, and keyboard controls make the same game accessible in a desktop browser.

The visual direction combines stylized low-poly objects, warm domestic settings and illustrated interface elements. Each room offers a different kind of mischief: a study desk, a kitchen baking table and a Christmas setting. Physics, material-based sound effects and environmental reactions make these familiar spaces feel responsive to the cat's actions.

## 02. Gameplay & Controls

Dash around cozy rooms, swat everyday objects and turn a chain of tumbling props into a high score. Each round gives you 45 seconds to clear the targets while keeping protected objects safe.

### Controls

| Action | Touch | Keyboard |
| --- | --- | --- |
| Move | Drag the on-screen joystick | WASD or arrow keys |
| Dash | Drag beyond the joystick's base | Hold Shift while moving |
| Swat | Tap Swat | K |
| Pause | Tap Pause | Escape |

### Core Loop

1. **Move and line up a swat.** Face a target, then strike or push it toward the edge.
2. **Clear targets for points.** Toppling earns part of a target's value; clearing it awards the rest. Consecutive clears build a combo.
3. **Protect the special objects.** In Levels 2 and 3, dropping a protected object deducts points and breaks the combo. Their thumbnails and penalties remain visible in the upper-right HUD.
4. **Beat the clock and replay.** Clear all targets before the 45-second timer expires. Successful clears in the first two rooms offer the next level; replay to improve your stars and unlock achievements.

Best scores, stars, room clears, achievements and settings are stored locally on the current device. The game has no user account, online leaderboard or in-game currency. See the [privacy policy](https://sd5913.github.io/Pixel-Paws/privacy/).

<details>
<summary>Scoring, combos, progression, achievements and settings</summary>

- **Movement and controls:** Drag the on-screen joystick to steer the cat; moving it beyond its base activates Dash, and releasing it stops the cat. On a keyboard, use WASD or the arrow keys to move, hold Shift to dash, press K to swat, and press Escape to pause. New players are shown a short Move, Dash, and Swat guide before their first round.
- **Swatting:** Tap the on-screen Swat button or press K to strike in the direction the cat is facing or moving. Swats affect nearby objects in front of the cat, applying a physical impulse that can tip or launch them; a well-aimed strike can hit more than one target.
- **Physics and scoring:** Props can be pushed by the cat and by other moving objects. Each target has a point value: tipping it earns half, and clearing it from the table earns the remaining half; sending it off without tipping earns its full value. Decorative scenery and loose fragments do not score as separate targets.
- **Combos and stars:** Clear another target within two seconds of the previous fall to extend a combo. Later falls in the chain add increasing bonus points, up to 15 bonus points per target; dropping a protected object breaks the chain. At the end of a round, the score is converted into a zero-to-three-star rating using thresholds that vary by room.
- **Round timer and pause:** Each round lasts 45 seconds of active play. The round ends when every scoring target is cleared or the timer expires; pausing stops the timer, and resuming continues with the remaining time. After a round, players can retry or restart, and successful clears can offer the next room.
- **Protected objects:** Level 1 has no protected targets. In Level 2, dropping the glass measuring jug or mixing bowl deducts 50 points for each; in Level 3, dropping the snow globe or vintage lantern deducts 80 points for each. Each penalty applies once per object, and protected objects do not count toward clearing the room.
- **Rooms and progression:** Play through the study desk, baking table, and Christmas room, each with its own props and score targets. Clearing the first two rooms offers a Next step in the campaign, while the third can be replayed; in the Christmas room, fire can also spread between nearby combustible props. Best scores, stars, and room-clear records are tracked separately for each room.
- **Achievements:** Earn badges for specific play milestones: **First Mischief** for knocking one target off; **Paw Power** for swatting four different targets in a round; **Double Tap** for landing two swats that each hit at least two targets; **Clean Sweep** for clearing every target with three stars; **Lightning Paws** for clearing a room in 25 seconds or less; **Desk Dominoes** for a six-target fall combo; and **Repeat Offender** for knocking 75 targets off across completed rounds.
- **Settings and saved progress:** The Look options change the game's visual palette, while separate Music and Sound Effects controls adjust or mute each audio channel. Best scores, campaign clears, stars, and unlocked achievements are saved locally on the device; there is no account or online leaderboard.
</details>

## 03. Levels & Features

### Level 1 — Study Desk

![Pixel Paws Level 1 study desk](https://github.com/user-attachments/assets/62eb452b-5b43-4b90-8175-f4ad043b0461)

A desk filled with everyday objects introduces movement, swatting and physics-based clearing. There are no protected targets in this room, giving players space to learn how their actions affect objects before later levels add penalties.

### Level 2 — Kitchen Mischief

![Pixel Paws Level 2 kitchen](https://github.com/user-attachments/assets/090df005-a9f7-404f-b73b-9538041c7af9)

A baking table brings utensils, ingredients and treats into the clearing challenge. Keep the **glass measuring jug** and **mixing bowl** on the table: dropping either deducts **50 points**. Persistent visual reminders help players recognise these objects during a round.

### Level 3 — Christmas Cozy

![Pixel Paws Level 3 Christmas room](https://github.com/user-attachments/assets/2b1666c3-1be6-4f37-b44b-e071c310ed47)

Festive props fill a warm room with a fireplace and Christmas decorations. Protect the **snow globe** and **vintage lantern**: dropping either deducts **80 points**. Combustible props can catch fire near the fireplace, char and spread fire to nearby combustible objects—an interaction introduced following internal playtest feedback.

### Start Screen

![Pixel Paws start screen](https://github.com/user-attachments/assets/49e16c0e-f4b3-407f-aaae-236f5eea5696)

The start screen brings together the room preview, Start button, settings and achievement book before a round begins.

## 04. Technical Architecture

The game shares rendering, physics, gameplay and interface modules across three rooms. **Three.js** renders the scenes and GLB models; **Rapier** simulates contact, movement and object interactions; gameplay modules translate those interactions into scores, progression and achievements. **Capacitor** packages the web game for iOS.

| Area | Implementation and problem addressed |
| --- | --- |
| Asset pipeline | GLB models, scene layouts and an asset manifest define visual scale and physical properties. Automated validation checks assets before they enter the build. See the [asset pipeline](docs/asset-pipeline.md). |
| Collision and clearance | A shared cat collision envelope covers the visible model across headings. Room-specific clearance checks handle props that leave the tabletop but remain supported by nearby furniture. See [cat collisions](docs/cat-collision-fix.md) and [room scoring](docs/level-ui-scoring.md). |
| Scoring and round state | Target state prevents repeated scoring; shared UI handles timers, protected-object penalties, combos, pause, restart and room progression. See [room UI and scoring](docs/level-ui-scoring.md). |
| Local progress | Best scores, stars, room clears and achievements are saved on the device. See [achievements](docs/achievements.md). |
| iOS audio | Native audio-session configuration, playback recovery and bundled-resource handling address iOS audio compatibility. The team has verified the audio fix on a physical device. See [audio implementation notes](docs/ios-audio.md). |

Web source lives in `src/`, build and validation tools in `scripts/`, and implementation notes in `docs/`. The `www/` directory is generated output and should not be committed.

## 05. Installation & Platforms

### Web

Open the **[web version](https://sd5913.github.io/Pixel-Paws/)** and select **Play now**, then **Start**. First-time players receive a short Move, Dash and Swat guide.

| Room | Direct entry |
| --- | --- |
| Level 1 — Study Desk | [Play Level 1](https://sd5913.github.io/Pixel-Paws/play.html) |
| Level 2 — Kitchen Mischief | [Play Level 2](https://sd5913.github.io/Pixel-Paws/level-2.html) |
| Level 3 — Christmas Cozy | [Play Level 3](https://sd5913.github.io/Pixel-Paws/level-3.html) |

### iOS

The iOS version is distributed for testing through TestFlight. See the [iOS setup and TestFlight guide](docs/ios-testflight.md) for native build instructions. The previously reported audio issue has been fixed and verified by the team on a physical iOS device.

### Run Locally

Use **Node.js 24** and npm.

```sh
git clone https://github.com/sd5913/Pixel-Paws.git
cd Pixel-Paws
npm ci
npm run build
npm run preview
```

Open **http://127.0.0.1:4173/**. The local game routes are `/play.html`, `/level-2.html` and `/level-3.html`. Re-run `npm run build` after changing source files; the preview server serves the generated `www/` directory.

For iOS development, run `npm run ios:sync` to build the mobile bundle and sync the Capacitor project, then follow the native setup guide linked above.

## 06. Testing & Playtesting

Run the automated tests and production build locally:

```sh
npm test
npm run build
```

The build includes asset validation. Test and review records: [Player feedback & iteration](docs/playtest-feedback.md) · [4 December physical-device check & screen recording](docs/ios-device-check-2026-12-04.md) · [Earlier iOS and gameplay validation](docs/ios-gameplay-review.md).

## 07. Development Process

Work is integrated through feature branches and pull requests, with implementation notes and testing evidence recorded alongside changes. Player feedback informs subsequent fixes and interface improvements.

[Projects](https://github.com/sd5913/Pixel-Paws/projects) · [Issues](https://github.com/sd5913/Pixel-Paws/issues) · [Pull requests](https://github.com/sd5913/Pixel-Paws/pulls?q=is%3Apr) · [Formative review & follow-up](https://github.com/sd5913/Pixel-Paws/issues/13) · [Feedback & iteration record](docs/playtest-feedback.md)

## 08. Team Contributions

The following highlights contributions evidenced by repository commits and pull requests; development and integration were collaborative.

| Team member | Contributions | Selected work |
| --- | --- | --- |
| [Shuniii1010](https://github.com/Shuniii1010) (Shengnan Wu / Wynne) | Study and kitchen assets, shared asset viewer, collision feedback, iOS distribution preparation and playtest documentation | [Study desk #5](https://github.com/sd5913/Pixel-Paws/pull/5), [asset viewer #9](https://github.com/sd5913/Pixel-Paws/pull/9), [kitchen assets #31](https://github.com/sd5913/Pixel-Paws/pull/31), [TestFlight #36](https://github.com/sd5913/Pixel-Paws/pull/36) |
| [26039093g](https://github.com/26039093g) (Leaya Elizabeth Larson [Callisto])| Asset pipeline foundation, Rapier integration, release workflow and README documentation | [Asset pipeline #3](https://github.com/sd5913/Pixel-Paws/pull/3), [physics #8](https://github.com/sd5913/Pixel-Paws/pull/8), [release workflow #39](https://github.com/sd5913/Pixel-Paws/pull/39) |
| [HuangKaia12](https://github.com/HuangKaia12) (Kaixin Huang) | Game UI and logic, scoring, achievements, shared room UI and protected-object reminders | [UI and gameplay #10](https://github.com/sd5913/Pixel-Paws/pull/10), [achievements #15](https://github.com/sd5913/Pixel-Paws/pull/15), [room UI #46](https://github.com/sd5913/Pixel-Paws/pull/46), [HUD reminders #53](https://github.com/sd5913/Pixel-Paws/pull/53) |
| [Lin-Zhiyu00](https://github.com/Lin-Zhiyu00) (Zhiyu Lin) | Room integration, prop interactions, random layouts, fire effects and audio/gameplay fixes | [Kitchen and Level 3 #32](https://github.com/sd5913/Pixel-Paws/pull/32), [Christmas props #44](https://github.com/sd5913/Pixel-Paws/pull/44), [fire and layouts #48](https://github.com/sd5913/Pixel-Paws/pull/48), [iOS/gameplay fixes #50](https://github.com/sd5913/Pixel-Paws/pull/50) |

Thanks to **Gio / [venetanji](https://github.com/venetanji)** for formative feedback and technical support, including [iOS build infrastructure #28](https://github.com/sd5913/Pixel-Paws/pull/28) and [bundled audio handling #51](https://github.com/sd5913/Pixel-Paws/pull/51).

## 09. Credits, Licensing & AI Usage

Project-specific assets and their production workflow are documented in the [asset pipeline](docs/asset-pipeline.md) and [visual style guide](docs/assets/STYLE_GUIDE.md). Model generators and source materials are maintained alongside the project where available.

Third-party audio source filenames and clip transformations are listed in the [pop-audio source record](docs/pop-audio-sources.json) and [floor-audio credits](docs/floor-audio-credits.txt). The latter also documents the procedurally synthesized glass-break and fire-crackle sounds. Quicksand's [SIL Open Font License](src/assets/ui/fonts/Quicksand-OFL.txt) is included with the font. These records should not be read as a blanket licence for every project asset; the repository currently has no project-wide licence file.

The team used **OpenAI Codex** to assist with implementation, debugging, asset-production workflows and documentation. Design decisions, asset selection, integration and playtesting remained team responsibilities. See the [Blender workflow notes](docs/assets/BLENDER_MIGRATION.md) and linked pull requests for implementation context.

## 10. Known Limitations

Pixel Paws currently has **web and iOS versions only**. An **Android version has not been developed**. The Android scaffold present in the repository is not a supported game release.
