import message from "./MessageMockup.module.css";
import styles from "./RequestFlowMockup.module.css";

/**
 * AI page hero graphic: a customer request comes in, AI works through the steps and drafts a
 * quote, then it stops for a person to approve the result. The markup is always the finished
 * state (so that's what gets pre-rendered); the one-time entrance is CSS only and off under
 * reduced motion. It animates opacity and transform only, so the window's height never changes
 * while it plays.
 */
export default function RequestFlowMockup({ label, message: request, steps, draft, status, action, alt }) {
  return (
    <div role="img" aria-label={alt}>
      <div className={message.body} aria-hidden="true">
        <div className={styles.label}>{label}</div>
        <div className={`${message.bubbleIn} ${styles.request}`}>{request}</div>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div key={step} className={styles.step}>
              <span className={styles.checkSlot}>
                <span className={styles.check} style={{ "--step": i }}>
                  ✓
                </span>
              </span>
              {step}
            </div>
          ))}
        </div>

        <div className={styles.draft}>
          <div className={styles.draftBody}>
            <div className={styles.label}>{draft.label}</div>
            <p className={styles.reply}>{draft.message}</p>
            <div className={styles.lines}>
              {draft.lines.map((line) => (
                <div key={line.item} className={styles.line}>
                  <span>{line.item}</span>
                  <span className={styles.amount}>{line.amount}</span>
                </div>
              ))}
              <div className={`${styles.line} ${styles.total}`}>
                <span>{draft.total.item}</span>
                <span className={styles.amount}>{draft.total.amount}</span>
              </div>
            </div>
          </div>
          <div className={styles.approval}>
            <span className={styles.status}>
              <span className={styles.dot} />
              {status}
            </span>
            <span className={styles.action}>{action}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
