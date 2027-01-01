import styles from "./EmailMockup.module.css";

/**
 * Contact page hero graphic: the first reply someone gets, as an email with their own message
 * quoted below it. Their message shows first, then the reply arrives. Plays once. The entrance is
 * CSS only, and the markup is the finished state.
 */
export default function EmailMockup({ subject, photo, from, role, reply, question, quote, alt }) {
  return (
    <div role="img" aria-label={alt} className={styles.email}>
      <div className={styles.header}>
        <img src={photo} alt="" width="48" height="48" className={styles.photo} />
        <div>
          <p className={styles.from}>{from}</p>
          <p className={styles.role}>{role}</p>
        </div>
      </div>
      <p className={styles.subject}>{subject}</p>
      <div className={styles.reply}>
        {reply.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          {question.before}
          <span className={styles.time}>{question.time}</span>
          {question.after}
        </p>
      </div>
      <div className={styles.quote}>
        <p className={styles.quoteFrom}>{quote.from}</p>
        <p>{quote.text}</p>
      </div>
    </div>
  );
}
