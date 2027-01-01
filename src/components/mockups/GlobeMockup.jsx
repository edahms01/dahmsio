import { useEffect, useId, useRef } from "react";
import {
  CENTRE,
  RADIUS,
  ROUTES,
  TARGET_POINT,
  TILES,
  VIEW,
  bearingFromTarget,
  distanceFromTarget,
  flight,
  fromTarget,
  toScreen,
} from "./globeGeometry.js";
import styles from "./GlobeMockup.module.css";

const SHADES = 6;
// Surface squares grouped by how lit they are, so each group is one path.
const SURFACE = Array.from({ length: SHADES }, (_, shade) =>
  TILES.filter(({ light }) => Math.min(SHADES - 1, Math.floor(light * SHADES)) === shade)
    .map(({ corners }) => `M${corners.map((c) => c.map((v) => v.toFixed(1)).join(" ")).join("L")}z`)
    .join(""),
);

const TURN = 9000; // one turn of the radar, in ms
const TRAIL = 1.2; // how far its glow reaches behind it, in radians
const SLICES = 30;
const REACH = 36; // steps along the radar's arm, from the centre over the horizon
const RINGS = [0.5, 0.95, 1.4]; // distances over the surface
const DELAY = 2200; // after the entrance
const PULSE = 900;
const [TX, TY] = TARGET_POINT;

const LIT_TILES = TILES.map((tile) => ({ ...tile, bearing: bearingFromTarget(tile.middle) }));
// Places other than the six boxes that information can come from.
const PLACES = TILES.map((tile) => tile.middle).filter((m) => m[2] > 0.25 && distanceFromTarget(m) > 0.6);

const between = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

function tracePolygon(ctx, points) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
}

// The radar's arm: over the surface from the target until it drops behind the globe.
function arm(bearing) {
  return Array.from({ length: REACH + 1 }, (_, i) => {
    const point = fromTarget(bearing, (i / REACH) * 1.85);
    return { at: toScreen(point), near: point[2] >= 0 };
  });
}

function drawRadar(ctx, bearing) {
  const leading = arm(bearing);
  let ahead = leading;
  for (let i = 0; i < SLICES; i++) {
    const behind = arm(bearing - ((i + 1) / SLICES) * TRAIL);
    const fade = (1 - i / SLICES) ** 1.6;
    ctx.globalAlpha = 0.34 * fade;
    for (let k = 0; k < REACH; k++) {
      const quad = [ahead[k], ahead[k + 1], behind[k + 1], behind[k]];
      if (!quad.every((q) => q.near)) break;
      tracePolygon(ctx, quad.map((q) => q.at));
      ctx.fill();
    }
    ctx.globalAlpha = 0.6 * fade;
    ctx.lineWidth = 0.8;
    RINGS.forEach((distance) => {
      const a = fromTarget(bearing - (i / SLICES) * TRAIL, distance);
      const b = fromTarget(bearing - ((i + 1) / SLICES) * TRAIL, distance);
      if (a[2] < 0 || b[2] < 0) return;
      tracePolygon(ctx, [toScreen(a), toScreen(b)]);
      ctx.stroke();
    });
    ahead = behind;
  }

  // Squares light up as it passes over them, then fade.
  LIT_TILES.forEach((tile) => {
    const lag = (((bearing - tile.bearing) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    if (lag > TRAIL) return;
    ctx.globalAlpha = 0.9 * (1 - lag / TRAIL);
    tracePolygon(ctx, tile.corners);
    ctx.fill();
  });

  ctx.globalAlpha = 0.9;
  ctx.lineWidth = 1.3;
  tracePolygon(ctx, leading.filter((p) => p.near).map((p) => p.at));
  ctx.stroke();
}

// Most information comes down the six routes, the rest from anywhere on the globe. Timing, speed,
// and size are all random, so it never settles into a pattern.
function newDot(now) {
  const onRoute = Math.random() < 0.6;
  return {
    points: onRoute ? pick(ROUTES).points : flight(pick(PLACES)),
    began: now,
    lasts: between(1500, 3600),
    size: onRoute ? between(2.1, 3.1) : between(1.2, 2),
    strength: onRoute ? 1 : 0.75,
  };
}

function drawDot(ctx, { points, began, lasts, size, strength }, now) {
  const t = Math.min(1, (now - began) / lasts);
  const along = t ** 1.35 * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(along));
  const [x, y] = points[i].map((v, k) => v + (points[i + 1][k] - v) * (along - i));
  ctx.globalAlpha = strength * Math.min(1, t * 8);
  ctx.beginPath();
  ctx.arc(x, y, size, 0, 2 * Math.PI);
  ctx.fill();
}

// A soft square that spreads from the target as something arrives.
function drawPulse(ctx, t) {
  const half = 15 + 16 * (1 - (1 - t) ** 2);
  ctx.globalAlpha = 0.3 * (1 - t);
  ctx.beginPath();
  ctx.roundRect(TX - half, TY - half, half * 2, half * 2, half / 2);
  ctx.fill();
}

/**
 * About page hero graphic: knowledge from people and places around the world feeding in to one
 * point. Dots drift in to the solid square at random, along the six routes and from elsewhere on
 * the globe, while a radar turns around that square over the surface. The globe is pre-rendered
 * SVG; the radar and dots are drawn on a canvas, and only while it's on screen. Under reduced
 * motion it's a still globe with no dots or radar.
 */
export default function GlobeMockup({ alt }) {
  const id = useId();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const style = getComputedStyle(canvas);
    const green = style.color;
    const white = style.getPropertyValue("--text");
    let frame = 0;
    let last = 0;
    let clock = -DELAY; // only runs while the globe is on screen
    let nextDot = 0;
    let dots = [];
    let pulses = [];

    const draw = (now) => {
      clock += last ? Math.min(now - last, 60) : 0;
      last = now;
      const width = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
      if (canvas.width !== width) {
        canvas.width = width;
        canvas.height = width;
      }
      ctx.setTransform(width / VIEW, 0, 0, width / VIEW, 0, 0);
      ctx.clearRect(0, 0, VIEW, VIEW);

      if (clock > 0) {
        ctx.fillStyle = green;
        ctx.strokeStyle = green;
        drawRadar(ctx, (clock / TURN) * 2 * Math.PI);

        if (clock > nextDot) {
          dots.push(newDot(clock));
          nextDot = clock + between(120, 950);
        }
        const arrived = dots.filter((d) => clock >= d.began + d.lasts);
        dots = dots.filter((d) => clock < d.began + d.lasts);
        pulses = [...pulses, ...arrived.map(() => clock)].filter((began) => clock < began + PULSE);
        pulses.forEach((began) => drawPulse(ctx, (clock - began) / PULSE));

        ctx.fillStyle = white;
        dots.forEach((d) => drawDot(ctx, d, clock));
      }
      frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const box = `0 0 ${VIEW} ${VIEW}`;
  return (
    <div role="img" aria-label={alt} className={styles.globe}>
      <svg viewBox={box} aria-hidden="true" className={styles.svg}>
        <defs>
          <radialGradient id={`${id}ball`} cx="0.32" cy="0.25" r="0.82">
            <stop offset="0" className={styles.lit} />
            <stop offset="0.45" className={styles.mid} />
            <stop offset="1" className={styles.dark} />
          </radialGradient>
          <radialGradient id={`${id}glow`}>
            <stop offset="0.84" className={styles.glowIn} />
            <stop offset="1" className={styles.glowOut} />
          </radialGradient>
        </defs>
        <circle cx={CENTRE - 5} cy={CENTRE - 6} r={RADIUS * 1.1} fill={`url(#${id}glow)`} />
        <circle cx={CENTRE} cy={CENTRE} r={RADIUS} fill={`url(#${id}ball)`} />
        {SURFACE.map((d, i) => (
          <path key={i} d={d} className={styles.surface} style={{ opacity: 0.2 + i * 0.14 }} />
        ))}
        {ROUTES.map(({ path }, i) => (
          <path key={path} d={path} pathLength="1" className={styles.line} style={{ "--i": i }} />
        ))}
      </svg>
      <canvas ref={canvasRef} aria-hidden="true" className={styles.radar} />
      <svg viewBox={box} aria-hidden="true" className={`${styles.svg} ${styles.over}`}>
        {ROUTES.map(({ start: [x, y], path }, i) => (
          <rect
            key={path}
            x={(x - 6.5).toFixed(1)}
            y={(y - 6.5).toFixed(1)}
            width="13"
            height="13"
            rx="3.6"
            className={styles.origin}
            style={{ "--i": i }}
          />
        ))}
        <rect x={TX - 15} y={TY - 15} width="30" height="30" rx="7.5" className={styles.target} />
      </svg>
    </div>
  );
}
