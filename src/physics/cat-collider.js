import { CAT_VISUAL_SCALE } from '../assets/cat-avatar.js';

// The current cat's native bounds reach x=±.08, z=-.22 and y=.40.
// Enclose every heading so a visual turn cannot rotate the nose/tail through a
// nearby prop while the upright, rotation-locked physics body stays unchanged.
export const CAT_COLLIDER_RADIUS = Math.hypot(.08, .22) * CAT_VISUAL_SCALE + .012;
export const CAT_COLLIDER_HALF_HEIGHT = .20 * CAT_VISUAL_SCALE;
export const CAT_COLLIDER_CENTER_HEIGHT = .007 + CAT_COLLIDER_HALF_HEIGHT;
export const CAT_COLLIDER_CONTACT_SKIN = .022;

export function fitCatCollider(physics, body, collider, bodyHeightAboveFeet = 0) {
  const mass = collider.mass();
  collider.setShape(new physics.rapier.Cylinder(CAT_COLLIDER_HALF_HEIGHT, CAT_COLLIDER_RADIUS));
  // Enlarging the shape must not make the cat heavier or weaken its motor.
  collider.setMass(mass);
  collider.setTranslationWrtParent({ x: 0,
    y: CAT_COLLIDER_CENTER_HEIGHT - bodyHeightAboveFeet, z: 0 });
  // A small predictive contact gap absorbs dash-time solver penetration before
  // it reaches the visible mesh. It does not change mass or impart an impulse.
  collider.setContactSkin(CAT_COLLIDER_CONTACT_SKIN);
  body.setAdditionalSolverIterations(8);
  body.enableCcd(true);
  body.setSoftCcdPrediction(.12);
  physics.world.maxCcdSubsteps = 4;
}
