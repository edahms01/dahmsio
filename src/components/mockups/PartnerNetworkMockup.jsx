import styles from "./PartnerNetworkMockup.module.css";

const HUB = { x: 270, y: 190 };
const YOU = { x: 130, y: 190 };
const REACH = 180;
const SCAN = 6.5; // seconds from one scan to the next
const LINE = 1.25; // em between the two lines of a name

// In the order of `specialists` in about.js. Names sit on the side away from the hub, so no line
// runs through them.
const SPOTS = [
  { x: 504, y: 66 },
  { x: 378, y: 58 },
  { x: 552, y: 150 },
  { x: 552, y: 236 },
  { x: 504, y: 320 },
  { x: 374, y: 326 },
];

// When the radar reaches a spot. It goes from pointing straight up, round the right side, to
// straight down in the first 84% of each scan, then fades (`scan` in the CSS).
const reachedAt = ({ x, y }) => {
  const turned = Math.atan2(x - HUB.x, HUB.y - y) / Math.PI;
  return `${(turned * 0.84 * SCAN).toFixed(2)}s`;
};

/**
 * About page "Our network" graphic. Reads left to right: the client has one line to one partner,
 * who scans a network of specialists and works with the ones a project needs (solid lines). The
 * rest stay on call (dashed). The radar is CSS only and is hidden under reduced motion.
 */
export default function PartnerNetworkMockup({ specialists, hub, youLabel, alt }) {
  return (
    <div role="img" aria-label={alt} className={styles.network} style={{ "--scan": `${SCAN}s` }}>
      <div className={styles.field} aria-hidden="true">
        <div className={styles.sweep} />
      </div>
      <svg viewBox="90 0 510 380" aria-hidden="true" className={styles.svg}>
        <defs>
          <linearGradient id="network-ring" gradientUnits="userSpaceOnUse" x1={HUB.x + REACH} x2={HUB.x - 20}>
            <stop offset="0" className={styles.ringNear} />
            <stop offset="1" className={styles.ringFar} />
          </linearGradient>
        </defs>
        {[60, 120, REACH].map((r) => (
          <circle key={r} cx={HUB.x} cy={HUB.y} r={r} stroke="url(#network-ring)" className={styles.ring} />
        ))}

        {SPOTS.map((spot, i) => {
          const { name, needed } = specialists[i];
          const above = spot.y < HUB.y;
          return (
            <g key={name.join(" ")} className={needed ? styles.needed : styles.onCall} style={{ "--at": reachedAt(spot) }}>
              <path
                d={`M${spot.x - 4} ${spot.y + (above ? 4 : -4)}L${HUB.x} ${HUB.y}`}
                className={styles.spoke}
              />
              <rect x={spot.x - 5} y={spot.y - 5} width="10" height="10" rx="2.8" className={styles.box} />
              <text y={spot.y + (above ? -14 : 14)} className={above ? styles.name : `${styles.name} ${styles.below}`}>
                {name.map((word, k) => (
                  <tspan key={word} x={spot.x} dy={`${k ? LINE : above ? -LINE : 0}em`}>
                    {word}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}

        <path d={`M${HUB.x} ${HUB.y}H${YOU.x}`} className={styles.contact} />
        <rect x={HUB.x - 17} y={HUB.y - 17} width="34" height="34" rx="9.5" className={styles.hubRing} />
        <rect x={HUB.x - 10} y={HUB.y - 10} width="20" height="20" rx="5.5" className={styles.hub} />
        <rect x={YOU.x - 6} y={YOU.y - 6} width="12" height="12" rx="3.3" className={styles.you} />
        <text y={HUB.y + 21} className={styles.hubText}>
          <tspan x={HUB.x + 10} dy="1em" className={styles.hubTitle}>
            {hub.title}
          </tspan>
          {hub.subtitle.map((line) => (
            <tspan key={line} x={HUB.x + 10} dy="1.4em">
              {line}
            </tspan>
          ))}
        </text>
        <text x={YOU.x} y={YOU.y - 16} className={styles.youLabel}>
          {youLabel}
        </text>
      </svg>
    </div>
  );
}
