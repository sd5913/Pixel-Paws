# Pixel Paws Achievement System Design

> **Current-version note — 4 December 2026:** The seven achievements below use the English names defined in [the achievement module](../src/achievements.js) and apply across all three rooms. Protected objects do not contribute to achievement target counts or swat-hit counts. The original implementation notes referred to an eight-target study scene and a bottom-right entry button; the current interface opens the achievement book with the trophy button on the start screen, and target counts and three-star thresholds depend on the room. See [current room UI and scoring](level-ui-scoring.md) and the [physical-device check](ios-device-check-2026-12-04.md).

The achievement book records the cat's tabletop mischief. Players can earn an introductory badge in their first round, then work toward multi-target swats and speed clears as they become familiar with movement and swatting. Casual play also builds cumulative progress. Achievements award badges, not additional score points.

Open the achievement book using the **trophy button** on the game's start screen to view badges and unlock conditions.

## Badges

| Badge | Unlock condition shown to the player | Icon |
| --- | --- | --- |
| First Mischief | Knock one target off the desk. | A falling blue mug |
| Paw Power | Swat four different targets in one round. | A striking cat paw |
| Double Tap | Land two swats that each hit at least two targets in one round. | Two cat paws |
| Clean Sweep | Clear every target and earn three stars in the same round. | An empty desk with stars |
| Lightning Paws | Clear the desk in 25 seconds or less. | A timer with a lightning bolt |
| Desk Dominoes | Reach a six-target fall combo in one round. | Colourful notebooks toppling in sequence |
| Repeat Offender | Knock 75 targets off the desk across finished rounds. | A cat-paw trophy |

Clean Sweep requires clearing every scoring target in the current room and earning three stars using that room's thresholds. A direct fall counts once; an object that only tips over and remains on the tabletop does not count as a fall. The target list comes from the scene configuration. The speed-clear threshold is 25 seconds.

**Historical context:** The original study-scene implementation described eight scoring targets and an 8/8 clear requirement. That fixed count is not a requirement for every current room.

## Player Experience

1. **Start screen:** Each page of the achievement book shows one badge, its name and its unlock condition. Players can swipe left or right or use the arrow buttons to turn pages. Locked badges have a dark-grey overlay and a lock icon. Cumulative achievements show progress such as `17 / 75`. Achievements can be reset in Settings.
2. **During a round:** Achievement events are tracked temporarily for the current round while keeping the timer, score and controls available.
3. **Results:** Both a clear and a timeout can unlock badges whose conditions were met in that round. Newly unlocked badges and their names appear below the result panel.

## Settlement and Saved Progress

- **Use the existing scoring system's round result.** On formal settlement after a clear or timeout, use the final snapshot's `fallenCount` and `targetCount` to evaluate fall-based achievements. The snapshot includes the final target that triggered settlement, and duplicate physics events for the same target have already been filtered out. Speed clears use the precise remaining milliseconds at settlement: exactly 25 seconds of active play still qualifies, and paused time is excluded. Rounded-up seconds are for display only.
- **Record real swat hits.** Use the target IDs returned by each `deskPhysics.swat()` call, intersect them with the current target list and remove duplicates. Track the number of distinct targets hit during the round and the number of swats that each hit at least two targets. Actions while paused, after settlement or in simulated-scoring mode do not contribute.
- **Write progress once per round.** Create a temporary record when a round starts successfully. After a clear or timeout, update cumulative falls and newly unlocked badges once, then pass the results to the result screen. Discard the record if the player exits early using Restart or Home. The achievement book is available with `?debugScoring=1`, but this mode does not write normal achievement progress.
- **Store progress on the current device.** Use the `localStorage` key `pixel-paws.achievements` to store the schema version, cumulative falls and first-unlock timestamps keyed by stable achievement IDs. First use starts from zero. Previously unlocked badges retain their original timestamps and unlock status. The web and iOS versions each have their own local save; an Android version has not been developed. An unreadable save must not prevent play. If writing fails, the achievement book can indicate that progress is available for the current session only.

## Implementation and Acceptance Checks

The original implementation sequence was to build the achievement rules and local storage first, connect round start, swatting and settlement to the main game, and then add the start-screen entry and badge cards. The existing `createScoring()` publishes the final snapshot before triggering `onEnd` during the same settlement. The interface should update the result screen's badge area after achievement evaluation so that a badge unlocked by the last target appears in that round's results. The achievement-rule module can independently receive a settlement summary, swat records and an existing save.

The following four acceptance paths cover the initial behaviour. References to mugs describe the original study-scene test fixtures.

1. Push the first mug directly off the desk and wait for timeout. First Mischief unlocks, and cumulative falls become 1. The badge remains after a refresh. A round in which the mug only tips over does not increase fall progress.
2. Check missed swats and repeated hits on the same target, then verify Paw Power with four distinct targets and Double Tap with two swats that each hit at least two targets.
3. When the last mug falls, check that the final score and achievements appear together. Test speed-clear boundaries at 25.000 and 25.001 seconds of active play, and verify that pausing does not consume active play time.
4. Start with a save containing 74 cumulative falls. Test Restart, Home, simulated mode and formal timeout separately. Only formal settlement can advance progress to 75. Repeated settlement notifications for the same round must not add progress twice.

For subsequent physical-device results, see the [4 December 2026 iOS check and screen recording](ios-device-check-2026-12-04.md).
