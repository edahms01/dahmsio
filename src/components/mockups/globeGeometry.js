// Geometry for GlobeMockup. Everything is worked out on a unit sphere and then flattened, so the
// surface, the routes, and the radar all agree. x is right, y is up, z is towards the viewer.

export const VIEW = 440;
export const CENTRE = VIEW / 2;
export const RADIUS = 188;

const TILT = 0.42; // the north pole leans towards the viewer
const ROLL = -0.3; // and to the right
const LIGHT = [-0.5, 0.62, 0.6];
const DEG = Math.PI / 180;

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// A point on the sphere from latitude and longitude, in radians.
function onSphere(lat, lon) {
  const x = Math.cos(lat) * Math.sin(lon);
  const y = Math.sin(lat);
  const z = Math.cos(lat) * Math.cos(lon);
  const ty = y * Math.cos(TILT) - z * Math.sin(TILT);
  const tz = y * Math.sin(TILT) + z * Math.cos(TILT);
  return [x * Math.cos(ROLL) - ty * Math.sin(ROLL), x * Math.sin(ROLL) + ty * Math.cos(ROLL), tz];
}

export const toScreen = ([x, y]) => [CENTRE + RADIUS * x, CENTRE - RADIUS * y];

/** Small squares lying on the surface, near side only. `light` is how lit each one is. */
export const TILES = (() => {
  const tiles = [];
  const size = 0.85 * DEG;
  for (let latDeg = -72; latDeg <= 72; latDeg += 6) {
    const lat = latDeg * DEG;
    const count = Math.round(60 * Math.cos(lat));
    for (let n = 0; n < count; n++) {
      const lon = (n / count) * 360 * DEG;
      const middle = onSphere(lat, lon);
      if (middle[2] < 0.04) continue;
      const w = size / Math.cos(lat);
      const corners = [
        [lat - size, lon - w],
        [lat - size, lon + w],
        [lat + size, lon + w],
        [lat + size, lon - w],
      ].map(([a, b]) => toScreen(onSphere(a, b)));
      tiles.push({ middle, corners, light: Math.max(0, dot(middle, LIGHT)) });
    }
  }
  return tiles;
})();

// A point on the near side from where it appears on the disc, each from -1 to 1.
const facing = (x, y) => [x, y, Math.sqrt(1 - x * x - y * y)];

const TARGET = facing(0.05, -0.2);
export const TARGET_POINT = toScreen(TARGET);

// Two directions along the surface at the target, at right angles: the radar turns around it.
const unit = (v) => v.map((n) => n / Math.hypot(...v));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const EAST = unit(cross([0, 1, 0], TARGET));
const NORTH = cross(TARGET, EAST);

/** The point at a bearing (clockwise from north) and a distance over the surface from the target. */
export const fromTarget = (bearing, distance) =>
  TARGET.map(
    (v, k) =>
      v * Math.cos(distance) + (NORTH[k] * Math.cos(bearing) + EAST[k] * Math.sin(bearing)) * Math.sin(distance),
  );

export const bearingFromTarget = (point) => Math.atan2(dot(point, EAST), dot(point, NORTH));
export const distanceFromTarget = (point) => Math.acos(Math.min(1, dot(point, TARGET)));

/** Screen points from a place on the globe to the target, rising slightly off the surface. */
export function flight(from, steps = 28) {
  const angle = distanceFromTarget(from);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const a = Math.sin((1 - t) * angle) / Math.sin(angle);
    const b = Math.sin(t * angle) / Math.sin(angle);
    const height = 1 + 0.12 * angle * Math.sin(Math.PI * t);
    return toScreen(from.map((v, k) => (v * a + TARGET[k] * b) * height));
  });
}

// How far a 13 wide box's rounded corner is from its middle, along each axis.
const CORNER = 5.4;

/** The fixed routes. Each leaves its box from the corner that faces the target. */
export const ROUTES = [
  [-0.56, 0.62],
  [0.3, 0.78],
  [0.86, 0.2],
  [0.62, -0.62],
  [-0.42, -0.76],
  [-0.88, -0.02],
].map(([x, y]) => {
  const points = flight(facing(x, y));
  const start = points[0];
  const shift = [Math.sign(TARGET_POINT[0] - start[0]) * CORNER, Math.sign(TARGET_POINT[1] - start[1]) * CORNER];
  const shifted = points.map((p, i) => p.map((v, k) => v + shift[k] * (1 - i / (points.length - 1)) ** 2));
  return {
    start,
    points: shifted,
    path: `M${shifted.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")}`,
  };
});
