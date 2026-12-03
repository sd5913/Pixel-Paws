# Team Pixel Paws

Pixel Paws is a small game about a cat clearing objects off a desk. Move with
the on-screen joystick or keyboard, swat objects, score points, and collect
achievements. Best scores and achievements are saved on the current device.
The game has no account, leaderboard, or in-game currency. It uses Three.js
and is playable on the web, with an iOS version in preparation.

Web Link:
https://sd5913.github.io/Pixel-Paws/level-3.html

TestFlight Link:
https://testflight.apple.com/join/AmZWTfrp

## Screenshots

### Landing Page

![Pixel Paws landing page screenshot](https://github.com/user-attachments/assets/f3d21033-3432-4d99-92b6-ac702e0e82db)

The landing page introduces Pixel Paws as a playful browser game and sets its cozy tone with colorful cat-and-desk artwork. Visitors can explore the How to Play and Goodies sections to learn about the controls and collectible achievements. Prominent Play buttons take them directly from the introduction into the game.

### Start Page

![Pixel Paws start page screenshot](https://github.com/user-attachments/assets/49e16c0e-f4b3-407f-aaae-236f5eea5696)

This is the in-game title screen, shown before a round begins. It presents the cat and desk scene alongside the Start button, with settings and achievements available from the same screen. The timer, score display, and play area introduce the interface players will use during a round.

### Level 1

![Pixel Paws Level 1 screenshot](https://github.com/user-attachments/assets/62eb452b-5b43-4b90-8175-f4ad043b0461)

Level 1 takes the cat to a study desk filled with everyday objects to knock over. Players move around the desk, line up swats, and use the on-screen controls or keyboard to chase targets. A timer and score display track progress as they try to clear the desk before time runs out.

### Level 2

![Pixel Paws Level 2 screenshot](https://github.com/user-attachments/assets/090df005-a9f7-404f-b73b-9538041c7af9)

Level 2, Kitchen Mischief, moves the game to a baking table surrounded by kitchen props, from mixing bowls and utensils to eggs and baked treats. Players guide the cat around the table and swat objects to topple them for points. The familiar timed round and score display return in a new themed setting with fresh objects to explore.

### Level 3

![Pixel Paws Level 3 screenshot](https://github.com/user-attachments/assets/2b1666c3-1be6-4f37-b44b-e071c310ed47)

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


## Team and development

Developed collaboratively for SD5913 at The Hong Kong Polytechnic University using p5.js, JavaScript, HTML and CSS.

| Member | GitHub | Focus |
| --- | --- | --- |
| Leaya Elizabeth Larson (Callisto)| [@26039093g](https://github.com/Crystalll0) | Scrum Master, Translation, Githun Manager, and Code Maintance |
| HUANG Kaixin | [@HuangKaia12](https://github.com/HuangKaia12) | Game Designer, UI Designer, and UI Art |
| WU Shengnan | [@Shuniii1010](https://github.com/Shuniii1010) | Internal testing, Physics Engine, and 3D Asset Creation |
| LIN Zhiyu | [@Lin-Zhiyu00](https://github.com/Lin-Zhiyu00) | Visual Direction, Web/IOS Development, and System Designer |

AI assisted with code implementation; team roles are documented separately from commit authorship.

### Project resources

| Resource | Contents |
| --- | --- |
| [Project record](docs/project-record.md) | Development timeline, design decisions, team contributions, feedback and historical screenshots |
| [Team board](https://github.com/orgs/sd5913/projects/27/views/1) | Planning and coordination |
| [Automated checks](docs/tests/) | Recorded logic and localisation checks |
| [Credits & licences](docs/credits.md) | Asset sources and AI assistance |

Final course deadline: **6 December 2026, 23:59 HKT**.

