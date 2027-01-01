import styles from "./AlignedLayersMockup.module.css";

const FIRST = 58;
const GAP = 78;
// Where each layer starts before it slides into line.
const OFFSETS = [
  [20, -6],
  [-26, 4],
  [24, 2],
  [-18, 8],
];

// The logo's rounded square laid flat: turned 45 degrees, then squashed to half height.
function Plate({ y, className }) {
  return (
    <g transform={`translate(120 ${y}) scale(1 0.5) rotate(45)`}>
      <rect x="-76" y="-76" width="152" height="152" rx="34" className={className} />
    </g>
  );
}

/**
 * Consulting page hero graphic: vision, strategy, leadership, and talent as four layers that slide
 * into one stack, then a line runs down from the vision through the rest. The markup is always the
 * finished state; the one-time entrance is CSS only and off under reduced motion.
 */
export default function AlignedLayersMockup({ layers }) {
  const fromBottom = layers.map((_, i) => layers.length - 1 - i);
  return (
    <div className={styles.figure}>
      <svg viewBox="0 0 240 364" aria-hidden="true" className={styles.stack}>
        {fromBottom.map((i) => {
          const y = FIRST + i * GAP;
          const [x0, y0] = OFFSETS[i];
          return (
            <g key={layers[i].title}>
              <g className={styles.layer} style={{ "--x": `${x0}px`, "--y": `${y0}px` }}>
                <Plate y={y + 10} className={i === 0 ? styles.edgeTop : styles.edge} />
                <Plate y={y} className={i === 0 ? styles.faceTop : styles.face} />
              </g>
              {i > 0 && (
                <g style={{ "--i": i }}>
                  <rect x="118.5" y={y - GAP + 20} width="3" height={GAP - 20} className={styles.thread} />
                  <g transform={`translate(120 ${y}) scale(1 0.5) rotate(45)`}>
                    <rect x="-9" y="-9" width="18" height="18" rx="4" className={styles.landing} />
                  </g>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <ul className={styles.labels}>
        {layers.map(({ title, text }, i) => (
          <li key={title} className={styles.label} style={{ "--i": i }}>
            <span className={styles.title}>{title}</span>
            <span className={styles.text}>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
