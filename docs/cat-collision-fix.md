# Cat collision envelope

> **Status update — 4 December 2026:** Historical implementation and review snapshot; pending-review/device statements below refer to that stage. The subsequent [physical-device check](ios-device-check-2026-12-04.md) confirms the six checks listed there. It does not separately establish fire-specific listening, artistic approval, collision edge-case coverage or GPU/frame-time performance.

The visible cat is scaled by 1.6, but the old upright boxes were only .42–.56 m tall and .42–.50 m across. The rendered cat reaches .64 m high and its tail extends .352 m behind its origin. Its displayed yaw changes independently of the rotation-locked physics body. This allowed visible head/tail overlap even when the smaller physics shapes did not intersect.

All three levels now share a circular upright envelope covering the scaled source bounds at every heading, with a small predictive contact skin and soft CCD. Cat mass, movement speeds, finite-mass pushing and the visible source model are preserved. The desk surface uses the same support collision group as the other levels so the cat's locked vertical axis cannot snag on its own supporting table.

Random placements in levels two and three now clear .43 m on both spawn axes. Contact sound detection includes Rapier contact skin so the existing first-touch sound still plays when the enlarged physical surfaces touch.

Regression checks reproduce head-height obstacle penetration in the old code for all three levels, then check multiple headings, 20 FPS dashes, continuous low-prop pushing, the rear kitchen barrier and unchanged cat mass. Existing push-off, swat, rest/reset, scoring, sound and movement tests remain in the suite. The round-table tangential-motion test stays on the open front arc: a full circle now correctly encounters the rear window wall.

After merging into main, a new TestFlight build is required for iPhone testing. Check turning against tall props, dashing toward small props, pushing groups near the table edge, and reset/random spawn in each level. Physics tests allow a small solver tolerance; physical-device review is still needed.
