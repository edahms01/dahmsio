import styles from "./LogoFlowMockup.module.css";

// The logo mark's own proportions (public/favicon.svg), scaled by 6 around the centre (200, 195).
const CENTRE = { x: 200, y: 195 };
const CORNERS = [
  { key: "store", dx: -1, dy: -1 },
  { key: "inventory", dx: 1, dy: -1 },
  { key: "fulfillment", dx: 1, dy: 1 },
  { key: "accounting", dx: -1, dy: 1 },
];

/**
 * Technology page hero graphic: the DahmsIO mark as a working diagram. Four disconnected systems
 * are joined when the centre piece lands, then one order runs through them in sequence:
 * store, centre, inventory, centre, fulfillment, and last a second dot to accounting.
 * The markup is always the finished state (so that's what gets pre-rendered); all motion is CSS
 * only and off under reduced motion. `systems` is in CORNERS order.
 */
export default function LogoFlowMockup({ systems, alt }) {
  return (
    <figure className={styles.figure}>
      <svg viewBox="0 0 400 390" role="img" aria-label={alt} className={styles.svg}>
        <g aria-hidden="true">
          <rect x="153" y="148" width="94" height="94" rx="22" className={styles.slot} />
          {CORNERS.map(({ key, dx, dy }) => (
            <line
              key={key}
              pathLength="1"
              x1={CENTRE.x + dx * 40}
              y1={CENTRE.y + dy * 40}
              x2={CENTRE.x + dx * 78}
              y2={CENTRE.y + dy * 78}
              className={styles.line}
            />
          ))}
          {CORNERS.map(({ key, dx, dy }, i) => {
            const x = CENTRE.x + dx * 102;
            const y = CENTRE.y + dy * 102;
            return (
              <g key={key} className={styles[key]}>
                <rect x={x - 18} y={y - 18} width="36" height="36" rx="5" className={styles.lit} />
                <rect x={x - 24} y={y - 24} width="48" height="48" rx="10" className={styles.square} />
                <text x={x} y={dy < 0 ? 28 : 353} className={styles.name}>
                  {systems[i].name}
                </text>
                <text x={x} y={dy < 0 ? 47 : 372} className={styles.result}>
                  {systems[i].result}
                </text>
              </g>
            );
          })}
          <circle cx={CENTRE.x} cy={CENTRE.y} r="7" className={`${styles.dot} ${styles.dotOrder}`} />
          <circle cx={CENTRE.x} cy={CENTRE.y} r="7" className={`${styles.dot} ${styles.dotInvoice}`} />
          <rect x="152" y="147" width="96" height="96" rx="23" className={styles.core} />
        </g>
      </svg>
    </figure>
  );
}
