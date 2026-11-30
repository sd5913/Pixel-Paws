import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Group } from 'three';
import { createDeskPhysics } from '../src/physics/desk-physics.js';
import { createBakingPhysics } from '../src/physics/baking-physics.js';
import { createChristmasPhysics } from '../src/physics/christmas-physics.js';
import { createPhysicsEventManager } from '../src/physics/physics-events.js';
import { readFile } from 'node:fs/promises';
import { CAT_VISUAL_SCALE } from '../src/assets/cat-avatar.js';
import { CAT_COLLIDER_RADIUS, CAT_COLLIDER_CENTER_HEIGHT, CAT_COLLIDER_HALF_HEIGHT } from '../src/physics/cat-collider.js';

test('cat collision envelope covers scaled source bounds at every heading', async () => {
  const manifest = JSON.parse(await readFile('src/assets/asset-manifest.json', 'utf8'));
  const assets = Array.isArray(manifest) ? manifest : manifest.assets;
  const { bounds } = assets.find(asset => asset.id === 'mikan-cat');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = (bounds.center[0] + sx * bounds.halfExtents[0]) * CAT_VISUAL_SCALE;
    const z = (bounds.center[2] + sz * bounds.halfExtents[2]) * CAT_VISUAL_SCALE;
    assert.ok(Math.hypot(x, z) < CAT_COLLIDER_RADIUS);
  }
  const top = (bounds.center[1] + bounds.halfExtents[1]) * CAT_VISUAL_SCALE;
  assert.ok(top <= CAT_COLLIDER_CENTER_HEIGHT + CAT_COLLIDER_HALF_HEIGHT);
});

test('full-size kitchen cat stops in front of the rear air wall', async () => {
  const env = await createBakingPhysics(.8, 1.95);
  try {
    for (let i = 0; i < 150; i++) {
      env.step(1/30, { x: 0, y: -2 }, 3.8);
      assert.ok(env.catBody.translation().z >= -1.85 + CAT_COLLIDER_RADIUS - .015);
    }
  } finally { env.physics.dispose(); }
});

const height = .8;
async function fixture(level) {
  if (level === 2) return createBakingPhysics(height, 1.95);
  if (level === 3) return createChristmasPhysics(height);
  const player = new Group(); player.position.y = height;
  const desk = await createDeskPhysics({ instances: [], surface: {
    height, centerXZ: [0, 0], halfExtentsXZ: [2, 2],
  } }, player, { windowWall: false, events: createPhysicsEventManager() });
  let catBody;
  desk.physics.world.forEachRigidBody(body => { if (body.isDynamic()) catBody = body; });
  return { physics: desk.physics, catBody, step(delta, target, speed) {
    const p = catBody.translation(), dx = target.x - p.x, dz = target.y - p.z;
    const length = Math.hypot(dx, dz), scale = Math.min(speed, length / delta) / (length || 1);
    desk.step(delta, { x: dx * scale, z: dz * scale });
  } };
}

for (const level of [1, 2, 3]) {
  test(`level ${level}: scaled cat head and turning footprint cannot cross thin obstacles at low frame rates`, async () => {
    for (const angle of [0, Math.PI / 4, Math.PI / 2, Math.PI, -Math.PI / 2]) {
      const env = await fixture(level), { world, rapier: R } = env.physics;
      try {
        const dx = Math.cos(angle), dz = Math.sin(angle);
        const wall = world.createRigidBody(R.RigidBodyDesc.fixed());
        // A narrow bar at head height was entirely above the old collider.
        world.createCollider(R.ColliderDesc.cuboid(.025, .04, .8)
          .setTranslation(dx * .8, height + .55, dz * .8)
          .setRotation({ x: 0, y: Math.sin(-angle / 2), z: 0, w: Math.cos(-angle / 2) }), wall);
        for (let frame = 0; frame < 100; frame++) {
          env.step(1 / 20, { x: dx * 1.4, y: dz * 1.4 }, 3.8);
          const p = env.catBody.translation();
          assert.ok(p.x * dx + p.z * dz < .44, `cat head crossed obstacle: ${angle}`);
        }
      } finally { env.physics.dispose(); }
    }
  });

  test(`level ${level}: physical pushing preserves separation from a low prop`, async () => {
    const env = await fixture(level), { world, rapier: R } = env.physics;
    try {
      assert.ok(Math.abs(env.catBody.mass() - (level === 1 ? .4 : .45)) < .00001,
        'collision envelope must not increase the cat mass');
      const table = world.createRigidBody(R.RigidBodyDesc.fixed());
      world.createCollider(R.ColliderDesc.cuboid(2, .05, 2).setTranslation(0, height - .05, 0)
        .setCollisionGroups((16 << 16) | 0xffff), table);
      const prop = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(.85, height + .04, 0));
      prop.enableCcd(true); prop.lockRotations(true, true);
      world.createCollider(R.ColliderDesc.cuboid(.1, .04, .1).setMass(.3).setFriction(.6), prop);
      for (let frame = 0; frame < 35; frame++) {
        env.step(1 / 60, { x: 1.2, y: 0 }, 1.4);
        assert.ok(prop.translation().x - env.catBody.translation().x > .46,
          'cat visual footprint penetrated a tabletop prop');
      }
      assert.ok(prop.translation().x > .9, 'cat must still push the prop');
    } finally { env.physics.dispose(); }
  });
}
