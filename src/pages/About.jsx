import Layout from "../components/Layout.jsx";
import PageMeta from "../components/PageMeta.jsx";
import JsonLd from "../components/JsonLd.jsx";
import HeroSection, { HeroEyebrow, HeroHeading, HeroLede, HeroActions } from "../components/HeroSection.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import Reveal from "../components/Reveal.jsx";
import ClosingSection from "../components/ClosingSection.jsx";
import GlobeMockup from "../components/mockups/GlobeMockup.jsx";
import PartnerNetworkMockup from "../components/mockups/PartnerNetworkMockup.jsx";
import {
  META,
  HERO,
  MOCKUP,
  BACKGROUND,
  HOW_WE_WORK,
  NETWORK,
  WORKING_TOGETHER,
  HEADSHOT,
  FOUNDERS_NOTE,
  CTA,
} from "../data/about.js";
import { buildBreadcrumbSchema } from "../utils/schema.js";
// The hero and closing section are shared components; the sections in between (Background, Our
// network, Working together, Founder's Note) are custom to About. See About.module.css.
import styles from "./About.module.css";

export default function About() {
  return (
    <Layout>
      <PageMeta {...META} />
      <JsonLd data={buildBreadcrumbSchema(META.path)} />

      <HeroSection
        wide
        mockup={<GlobeMockup {...MOCKUP} />}
      >
        <HeroEyebrow>{HERO.eyebrow}</HeroEyebrow>
        <HeroHeading prefix={HERO.heroPrefix} accent={HERO.heroAccent} />
        <HeroLede>{HERO.heroSubcopy}</HeroLede>
        <HeroActions>
          <PrimaryButton to="/contact/" arrow>
            {HERO.primaryCtaLabel}
          </PrimaryButton>
        </HeroActions>
      </HeroSection>

      {/* Section 1 — Background */}
      <section className={`${styles.section} ${styles.sectionFirst}`}>
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 14 }}>
            {BACKGROUND.eyebrow}
          </div>
          <h2 className="sectionHeading oneLine">
            {BACKGROUND.heading}
          </h2>
        </Reveal>

        {/* True two-column text flow (CSS columns, not a grid) — paragraphs run down the
            left column then continue into the right, wherever they land. No per-paragraph
            break hint needed here (unlike a prior version of this copy): .backgroundText's
            break-inside:avoid-column keeps every paragraph whole, and the balancer alone
            splits this particular set of four paragraphs 2-and-2, with both columns landing
            at nearly the same height. */}
        <Reveal className={styles.backgroundColumns}>
          {BACKGROUND.paragraphs.map((paragraph, i) => (
            <p key={i} className={`${styles.sectionText} ${styles.backgroundText}`}>
              {paragraph}
            </p>
          ))}
        </Reveal>
      </section>

      {/* Section 2 — How We Work ("Our network"). */}
      <section className={styles.section}>
        <Reveal style={{ marginBottom: 28 }}>
          <div className="eyebrow">{HOW_WE_WORK.eyebrow}</div>
        </Reveal>
        <Reveal className={styles.howWeWorkGrid}>
          <div>
            <h2 className={`sectionHeading ${styles.howWeWorkHeading}`}>
              {HOW_WE_WORK.heading}
            </h2>
            <p className={styles.sectionText}>{HOW_WE_WORK.paragraph}</p>
          </div>
          <PartnerNetworkMockup {...NETWORK} />
        </Reveal>
      </section>

      {/* Section 3 — Working together */}
      <section className={styles.section}>
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 14 }}>
            {WORKING_TOGETHER.eyebrow}
          </div>
          <h2 className="sectionHeading oneLine">{WORKING_TOGETHER.heading}</h2>
        </Reveal>
        <Reveal>
          <ul className={styles.models}>
            {WORKING_TOGETHER.models.map((model) => (
              <li key={model.title} className={styles.model}>
                <h3 className={styles.modelTitle}>{model.title}</h3>
                <p>{model.description}</p>
              </li>
            ))}
          </ul>
          <p className={styles.modelsNote}>{WORKING_TOGETHER.note}</p>
        </Reveal>
      </section>

      {/* Section 4 — Founder's Note: the one deliberate first-person-voice exception, paired with
          the headshot. Photo left, letter right, so it alternates with Our network above. */}
      <section className={styles.section}>
        <Reveal style={{ marginBottom: 28 }}>
          <div className="eyebrow">{FOUNDERS_NOTE.eyebrow}</div>
        </Reveal>
        <Reveal className={styles.foundersNoteGrid}>
          <img src={HEADSHOT.src} alt={HEADSHOT.alt} className={styles.headshotImage} />
          <div>
            <h2 className={`${styles.subheading} ${styles.subheadingFlush}`}>{FOUNDERS_NOTE.heading}</h2>
            {/* Letter treatment: a quote-style left border sets the founder's first-person
                copy apart from the rest of the (company-voice) page without resorting to
                italics — smaller type too, since it's a long aside, not the page's main
                copy. Runs through the credentials list too, so the border spans the full
                letter including its "experience" line items, not just the prose+signature. */}
            <div className={styles.letterBody}>
              {FOUNDERS_NOTE.paragraphs.map((paragraph, i) => (
                <p key={i} className={styles.foundersNoteText}>
                  {paragraph}
                </p>
              ))}
              <p className={styles.signature}>{FOUNDERS_NOTE.signature}</p>
              <a
                href={FOUNDERS_NOTE.portfolio.href}
                target="_blank"
                rel="noopener"
                className={styles.portfolioLink}
              >
                {FOUNDERS_NOTE.portfolio.label} <span aria-hidden="true">→</span>
              </a>
              <ul className={styles.credentials}>
                {FOUNDERS_NOTE.credentials.map((credential) => (
                  <li key={credential}>{credential}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      <ClosingSection {...CTA} />
    </Layout>
  );
}
