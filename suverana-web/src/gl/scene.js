/**
 * Values the background (Field.jsx) reads on every frame. Sections tween them
 * with GSAP instead of going through React state.
 */
export const scene = {
  light: 0, // 1 once the process section has flooded: the background turns light
  jumps: 0, // counts instant jumps, so eased values know to snap instead of catching up
  sphere: { reveal: 0, scroll: 0 },
  ruler: {
    visible: false,
    x: 0, // px
    y: 0, // px, centre line
    halfWidth: 0, // px, short rungs
    day: 0, // day currently at the centre line
    active: 0, // day drawn in green ...
    glow: 0, // ... and how strongly
    lens: 0, // swell around the centre
    tilt: 0, // radians, 0 = flat ruler, ~1.2 = road
    widen: 1,
    flood: 0, // light dots fill the screen
    drain: 0, // and dissolve into the light background
  },
}
