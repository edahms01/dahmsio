import FlowField from "./FlowField.jsx";
import PrimaryButton from "./PrimaryButton.jsx";
import Reveal from "./Reveal.jsx";
import { ROUTE_PATHS } from "../routes.js";
import styles from "./ClosingSection.module.css";

/**
 * The last section on every page: eyebrow and heading on the left, text and button on the
 * right, at the same heading size and width as the sections above it. Deliberately not a big
 * centered banner.
 */
export default function ClosingSection({ heading, text, buttonLabel, buttonTo = ROUTE_PATHS.contact }) {
  return (
    <section className={styles.band}>
      <FlowField variant="cta" className={styles.canvas} />
      <Reveal className={styles.inner}>
        {/* Eyebrow sits above the grid so the text lines up with the top of the heading. */}
        <div className="eyebrow">Get in touch</div>
        <div className={styles.grid}>
          <h2 className={`sectionHeading ${styles.heading}`}>{heading}</h2>
          <div>
            <p className={styles.text}>{text}</p>
            <PrimaryButton to={buttonTo} arrow>
              {buttonLabel}
            </PrimaryButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
