# Pixel Paws

**Small paws. Big mischief.** A mobile-first 3D game about being the cat that clears the table.

Dash around cozy rooms, swat everyday objects, and turn a chain of tumbling props into a high score. Each round gives you 45 seconds to clear the targets while keeping protected objects safe.

**[Play in your browser](https://sd5913.github.io/Pixel-Paws/)** · **[Start Level 1](https://sd5913.github.io/Pixel-Paws/play.html)** · **[Playtesting & feedback](docs/playtest-feedback.md)**

![Pixel Paws landing page](https://github.com/user-attachments/assets/f3d21033-3432-4d99-92b6-ac702e0e82db)

## Concept & Target Audience

Pixel Paws turns a familiar cat behaviour—pushing things off a surface—into a playful challenge. Instead of tidying a room by putting objects away, the player creates a little chaos to clear it. The appeal comes from the immediate response of objects to a paw strike: they tilt, tumble, collide and fall.

The game is designed for casual players who enjoy cats, cozy environments and short play sessions. A compact set of actions makes the premise easy to pick up, while timed rounds, combos and room-specific targets give players reasons to improve their next attempt. Touch controls support phone play, and keyboard controls make the same game accessible in a desktop browser.

The visual direction combines stylized low-poly objects, warm domestic settings and illustrated interface elements. Each room offers a different kind of mischief: a study desk, a kitchen baking table and a Christmas setting. Physics, material-based sound effects and environmental reactions make these familiar spaces feel responsive to the cat's actions.

These are our design intentions; the playtest record below documents the feedback collected so far rather than claiming a completed audience study.

## Play the Game

The recommended starting point is the **[web landing page](https://sd5913.github.io/Pixel-Paws/)**. Select **Play now**, then **Start** to enter the first room. First-time players receive a short Move, Dash and Swat guide.

| Entry | Link | Purpose |
| --- | --- | --- |
| Full introduction | [Landing page](https://sd5913.github.io/Pixel-Paws/) | Learn about the game and begin playing |
| Level 1 | [Study desk](https://sd5913.github.io/Pixel-Paws/play.html) | Start the campaign |
| Level 2 | [Kitchen Mischief](https://sd5913.github.io/Pixel-Paws/level-2.html) | Open the kitchen directly |
| Level 3 | [Christmas Cozy](https://sd5913.github.io/Pixel-Paws/level-3.html) | Open the Christmas room directly |

An iOS build has also been used for external testing through TestFlight. The web build is the public entry point linked here. For native build instructions, see [Pixel Paws on iOS](docs/ios-testflight.md). Audio fixes have been merged, but final physical-device verification remains unconfirmed in the [playtest record](docs/playtest-feedback.md).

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

## Three Rooms, Three Kinds of Mischief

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

## Playtesting & Iteration

We used internal and external playtesting to identify improvements to environmental interaction, iOS audio and the clarity of game rules. The following is a **retrospective summary**, with implementation evidence linked to the corresponding pull requests.

| Session | Feedback | Team response and evidence | Recorded status |
| --- | --- | --- | --- |
| 26 Nov 2026 · Internal | Objects near the Level 3 fireplace should burn. | Added combustion, charring and fire propagation: [#48](https://github.com/sd5913/Pixel-Paws/pull/48). | Implemented and merged. |
| 28 Nov 2026 · External | The iOS TestFlight build had no sound. | Tried an initial fix, found the issue persisted, consulted Gio and continued native audio/resource-loading fixes: [#50](https://github.com/sd5913/Pixel-Paws/pull/50), [#51](https://github.com/sd5913/Pixel-Paws/pull/51). | Fixes merged; final physical-device verification unconfirmed. |
| 1 Dec 2026 · External | Protected objects were difficult to remember during play. | Added persistent upper-right reminders with thumbnails and penalties in Levels 2 and 3: [#53](https://github.com/sd5913/Pixel-Paws/pull/53). | Implemented and merged on 3 Dec 2026; subsequent external validation is not recorded. |

Read the [full playtesting and feedback record](docs/playtest-feedback.md) for the observations, decisions and reflection. [Issue #13](https://github.com/sd5913/Pixel-Paws/issues/13) contains the formative review and follow-up discussion. The [iOS and gameplay review](docs/ios-gameplay-review.md) records automated and browser checks separately from physical-device testing.

## Run Locally

Use **Node.js 24** and npm, following the repository's development instructions.

```sh
git clone https://github.com/sd5913/Pixel-Paws.git
cd Pixel-Paws
npm ci
npm run build
npm run preview
```

Open **http://127.0.0.1:4173/** for the landing page. The local game routes are `/play.html`, `/level-2.html` and `/level-3.html`. Re-run `npm run build` after changing source files; the preview server serves the generated `www/` directory.

To run the automated checks:

```sh
npm test
npm run build
```

The build includes asset validation. For native development, `npm run ios:sync` or `npm run android:sync` builds the mobile web bundle and syncs the corresponding Capacitor project. Consult the [iOS guide](docs/ios-testflight.md) for native setup and TestFlight preparation.

## Technology & Project Structure

Pixel Paws uses **Three.js** for 3D rendering, **Rapier** for physics and **Capacitor** for native mobile packaging.

| Location | Contents |
| --- | --- |
| `src/` | Web game source, interface and room entry pages |
| `src/assets/` | Models, UI artwork, audio and asset manifest |
| `scripts/` | Build, preview and validation tools |
| `docs/` | Gameplay rules, asset handoffs, testing and platform notes |
| `ios/` and `android/` | Native mobile projects |
| `www/` | Generated build output; do not commit |

## Detailed Gameplay Rules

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

For implementation and handoff details, see [room UI and scoring](docs/level-ui-scoring.md), [achievements](docs/achievements.md), [physics integration](docs/physics-integration.md) and the [asset pipeline](docs/asset-pipeline.md).
