import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";
import { FOOTER_LINKS, TAGLINE, SITE_NAME, CONTACT_EMAIL, CONTACT_MAILTO } from "../data/site.js";
import { ORGANIZATION_SAME_AS } from "../data/organization.js";
import styles from "./Footer.module.css";

const LINKEDIN_URL = ORGANIZATION_SAME_AS.find((url) => url.includes("linkedin.com"));

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <Brand size={22} />
          <div className={styles.tagline}>{TAGLINE}</div>
        </div>
        <div className={styles.right}>
          <div className={styles.links}>
            {FOOTER_LINKS.map((link) => (
              <Link key={link.label} to={link.to} className={styles.link}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className={`${styles.links} ${styles.small}`}>
            <a href={CONTACT_MAILTO} className={styles.link}>
              {CONTACT_EMAIL}
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener" className={styles.link}>
              LinkedIn
            </a>
            {/* No year: a build-time year goes stale, and a render-time one can mismatch the
                pre-rendered HTML. */}
            <span className={styles.link}>© {SITE_NAME}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
