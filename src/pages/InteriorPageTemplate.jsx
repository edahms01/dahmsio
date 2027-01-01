import Layout from "../components/Layout.jsx";
import JsonLd from "../components/JsonLd.jsx";
import HeroSection, { HeroEyebrow, HeroHeading, HeroLede, HeroActions } from "../components/HeroSection.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import SecondaryButton from "../components/SecondaryButton.jsx";
import Reveal from "../components/Reveal.jsx";
import SubServiceSection from "../components/SubServiceSection.jsx";
import PipelineStep from "../components/PipelineStep.jsx";
import DemoSection from "../components/DemoSection.jsx";
import ClosingSection from "../components/ClosingSection.jsx";
import { SEE_CAPABILITIES_LABEL } from "../data/site.js";
import { buildBreadcrumbSchema } from "../utils/schema.js";
import styles from "./InteriorPageTemplate.module.css";

export default function InteriorPageTemplate({
  breadcrumbPath,
  eyebrow,
  heroPrefix,
  heroAccent,
  heroSubcopy,
  primaryCtaLabel,
  mockup,
  subserviceGroups,
  pipelineEyebrow,
  pipelineHeading,
  // Optional — one paragraph to the right of the pipeline heading. Only AI passes this.
  pipelineIntro,
  pipeline,
  // Consulting-only: renders the pipeline's own section between subserviceGroups[pipelineAfterGroup]
  // and the next group instead of after the whole section, since the pipeline describes the
  // Advisory engagement only and doesn't apply to Talent. Undefined on Data/Technology, which
  // keep the pipeline in its own section after all groups.
  pipelineAfterGroup,
  // Optional — an array of demo objects (see src/data/demos.js). When present, DemoSection
  // renders just above the closing CTA. Undefined on Data/Consulting, which pass nothing and
  // render exactly as before; only Technology passes this for now.
  demos,
  ctaHeading,
  ctaText,
  ctaButtonLabel,
}) {
  const pipelineHead = (
    <Reveal className={styles.pipelineHead}>
      <div className="eyebrow" style={{ marginBottom: 14 }}>
        {pipelineEyebrow}
      </div>
      <div className={pipelineIntro ? styles.pipelineHeadSplit : undefined}>
        {/* Hyphenated words ("AI-first") stay on one line. */}
        <h2 className="sectionHeading">
          {pipelineHeading.split(/(\S+-\S+)/).map((part, i) =>
            i % 2 ? (
              <span key={i} style={{ whiteSpace: "nowrap" }}>
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </h2>
        {pipelineIntro && <p className={styles.pipelineIntro}>{pipelineIntro}</p>}
      </div>
    </Reveal>
  );

  const pipelineGrid = (
    <div className={styles.pipelineGrid}>
      {pipeline.map((step, i) => (
        <Reveal key={step.title} delay={i * 100} duration={700}>
          <PipelineStep {...step} />
        </Reveal>
      ))}
    </div>
  );

  return (
    <Layout>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbPath)} />
      <HeroSection mockup={mockup}>
        <HeroEyebrow>{eyebrow}</HeroEyebrow>
        <HeroHeading prefix={heroPrefix} accent={heroAccent} />
        <HeroLede>{heroSubcopy}</HeroLede>
        <HeroActions>
          <PrimaryButton to="/contact/" arrow>
            {primaryCtaLabel}
          </PrimaryButton>
          <SecondaryButton href="#capabilities">{SEE_CAPABILITIES_LABEL}</SecondaryButton>
        </HeroActions>
      </HeroSection>

      {/* id="capabilities" kept as a plain anchor — the hero's SecondaryButton above links
          here; the anchor id itself is structural, not copy, so it stays hardcoded. */}
      {typeof pipelineAfterGroup === "number" ? (
        <>
          <section id="capabilities" className={styles.capabilities}>
            <SubServiceSection groups={subserviceGroups.slice(0, pipelineAfterGroup + 1)} ctaLabel={primaryCtaLabel} />
          </section>

          {/* Own <section> with the standard .pipeline padding (same as Data/Technology's
              pipeline) rather than folded inline under Advisory — inline crowded the pipeline
              against the Advisory cards with no real section break, which read like a layout
              error rather than its own step in the page. */}
          <section className={styles.pipeline}>
            {pipelineHead}
            {pipelineGrid}
          </section>

          {/* .capabilitiesFinal bumps bottom padding to match .pipeline's 100px — this section
              (not .pipeline) is what sits directly above the CTA here, and .capabilities' plain
              40px bottom padding left the pre-CTA gap noticeably tighter than the pipeline-then-
              CTA pages (Data/Technology) use. */}
          <section className={`${styles.capabilities} ${styles.capabilitiesFinal}`}>
            <SubServiceSection groups={subserviceGroups.slice(pipelineAfterGroup + 1)} ctaLabel={primaryCtaLabel} />
          </section>
        </>
      ) : (
        <>
          <section id="capabilities" className={styles.capabilities}>
            <SubServiceSection groups={subserviceGroups} ctaLabel={primaryCtaLabel} />
          </section>

          <section className={styles.pipeline}>
            {pipelineHead}
            {pipelineGrid}
          </section>
        </>
      )}

      {demos?.length ? <DemoSection demos={demos} /> : null}

      <ClosingSection heading={ctaHeading} text={ctaText} buttonLabel={ctaButtonLabel} />
    </Layout>
  );
}
