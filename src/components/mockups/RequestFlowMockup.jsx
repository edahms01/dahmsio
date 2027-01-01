import { useEffect, useId, useRef, useState } from "react";
import styles from "./RequestFlowMockup.module.css";

// The approval is where the graphic rests: AI did the work and a person signed it off.
const APPROVAL = 2;
// How long each stage stays open while it plays, in ms.
const HOLD = [2400, 3200, 4600, 2400, 3400];
const LAST = HOLD.length - 1;
const LEAD_IN = 500;

function Steps({ items }) {
  return (
    <ul className={styles.steps}>
      {items.map((item, i) => (
        <li key={item} className={styles.step} style={{ "--step": i }}>
          <span className={styles.check} aria-hidden="true">
            ✓
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Quote({ draft, waiting, approved }) {
  return (
    <div className={`${styles.draft} ${styles.enter}`}>
      <div className={styles.draftBody}>
        <p className={styles.reply}>{draft.message}</p>
        {[...draft.lines, draft.total].map((line) => (
          <div key={line.item} className={line === draft.total ? `${styles.line} ${styles.total}` : styles.line}>
            <span>{line.item}</span>
            <span className={styles.amount}>{line.amount}</span>
          </div>
        ))}
      </div>
      <div className={styles.approval}>
        <div className={styles.waiting} aria-hidden="true">
          <span>{waiting.status}</span>
          <span className={styles.action}>{waiting.action}</span>
        </div>
        <div className={styles.approved}>
          <span className={styles.check} aria-hidden="true">
            ✓
          </span>
          {approved}
        </div>
      </div>
    </div>
  );
}

/**
 * AI page hero graphic: one customer conversation running down a business process. Solid squares
 * are AI, open squares are people. It plays through once when it comes into view, one stage open
 * at a time, then rests on the approval. After that, stages open and close independently, or all
 * together, so the whole process can be read. Clicking a stage ends the play through. The pre-rendered markup is the resting state, and it stays there under reduced motion.
 */
export default function RequestFlowMockup({
  stages,
  request,
  steps,
  draft,
  waiting,
  approved,
  confirmation,
  followUp,
  label,
}) {
  const id = useId();
  const root = useRef(null);
  const timers = useRef([]);
  // `run` is the key of the list: changing it swaps the resting state for a blank one instantly,
  // where a state change alone would animate the approval closing.
  const [view, setView] = useState({ open: [APPROVAL], reached: LAST, playing: false, run: 0 });

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
    later(() => setView({ open: [], reached: -1, playing: true, run: 1 }), 0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let at = LEAD_IN;
        HOLD.forEach((hold, i) => {
          later(() => setView((v) => ({ ...v, open: [i], reached: i })), at);
          at += hold;
        });
        later(() => setView((v) => ({ ...v, open: [APPROVAL], playing: false })), at);
      },
      { threshold: 0.35 },
    );
    observer.observe(root.current);

    return () => {
      observer.disconnect();
      stop();
    };
  }, []);

  const toggleStage = (i) => {
    stop();
    setView((v) => {
      const others = v.playing ? [] : v.open.filter((n) => n !== i);
      const closing = !v.playing && v.open.includes(i);
      return { ...v, open: closing ? others : [...others, i], reached: LAST, playing: false };
    });
  };

  const allOpen = view.open.length === stages.length;
  const toggleAll = () => setView((v) => ({ ...v, open: allOpen ? [APPROVAL] : stages.map((_, i) => i) }));

  const bubble = `${styles.bubble} ${styles.enter}`;
  const panels = [
    { body: <div className={bubble}>{request}</div> },
    { body: <Steps items={steps} />, ai: true },
    { body: <Quote draft={draft} waiting={waiting} approved={approved} /> },
    { body: <div className={bubble}>{confirmation}</div> },
    { body: <Steps items={followUp} />, ai: true },
  ];

  return (
    <div ref={root} className={view.playing ? `${styles.flow} ${styles.playing}` : styles.flow}>
      <ol key={view.run} aria-label={label} className={view.run ? styles.list : `${styles.list} ${styles.prerendered}`}>
        {panels.map(({ body, ai }, i) => {
          const isOpen = view.open.includes(i);
          const classes = [styles.stage, isOpen && styles.open, i <= view.reached && styles.done, ai && styles.ai];
          return (
            <li key={stages[i]} className={classes.filter(Boolean).join(" ")}>
              <span className={styles.node} aria-hidden="true" />
              {i < LAST && (
                <span className={styles.track} aria-hidden="true">
                  <span className={i < view.reached ? `${styles.progress} ${styles.full}` : styles.progress} />
                </span>
              )}
              <button
                type="button"
                className={styles.title}
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => toggleStage(i)}
              >
                {stages[i]}
                <span className={styles.chevron} aria-hidden="true" />
              </button>
              <div id={`${id}-${i}`} className={styles.panel}>
                <div className={styles.clip}>
                  <div className={styles.body}>{body}</div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <button
        type="button"
        className={view.run ? styles.all : `${styles.all} ${styles.prerendered}`}
        aria-expanded={allOpen}
        onClick={toggleAll}
      >
        {allOpen ? "Show less" : "Show all steps"}
      </button>
    </div>
  );
}
