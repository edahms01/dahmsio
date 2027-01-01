import styles from "./DashboardMockup.module.css";

/**
 * Data page hero graphic: monthly revenue with a two-month forecast. The trend line's points sit on
 * the tops of the bars in data.js (100 minus each height), so change the two together. Its points
 * borrow the logo's squares: solid for months that have happened, open for the forecast. The markup
 * is always the finished state; the one-time entrance is CSS only and off under reduced motion.
 */
export default function DashboardMockup({ label, value, delta, bars, forecastValue, stats, legend, alt }) {
  return (
    <div role="img" aria-label={alt} className={styles.dashboard}>
      <div aria-hidden="true">
        <div className={styles.top}>
          <div>
            <div className={styles.label}>{label}</div>
            <div className={styles.value}>{value}</div>
          </div>
          <div className={styles.delta}>{delta}</div>
        </div>

        <div className={styles.chart}>
          {bars.map((bar, i) => (
            <div
              key={bar.month}
              className={`${styles.bar} ${bar.forecast ? styles.forecast : ""} ${bar.current ? styles.current : ""}`}
              style={{ height: `${bar.height}%`, "--i": i }}
            />
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.overlay}>
            <polyline points="6.25,54 18.75,38 31.25,46 43.75,22 56.25,30 68.75,18" className={styles.actualLine} />
            <g className={styles.projection}>
              <polygon points="68.75,18 81.25,2 93.75,-14 93.75,18 81.25,18" className={styles.range} />
              <polyline points="68.75,18 81.25,10 93.75,2" className={styles.forecastLine} />
            </g>
          </svg>
          {bars.map((bar, i) => (
            <span
              key={bar.month}
              className={bar.forecast ? `${styles.point} ${styles.pointForecast}` : styles.point}
              style={{ left: `${((i + 0.5) / bars.length) * 100}%`, top: `${100 - bar.height}%`, "--i": i }}
            />
          ))}
          <span className={styles.forecastValue}>{forecastValue}</span>
        </div>

        <div className={styles.months}>
          {bars.map((bar) => (
            <span key={bar.month}>{bar.month}</span>
          ))}
        </div>

        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span className={styles.legendActual} />
            {legend.actual}
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendForecast} />
            {legend.forecast}
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendRange} />
            {legend.range}
          </span>
        </div>

        <div className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
