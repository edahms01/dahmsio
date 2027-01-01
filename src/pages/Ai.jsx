import InteriorPageTemplate from "./InteriorPageTemplate.jsx";
import PageMeta from "../components/PageMeta.jsx";
import AppWindowMockup from "../components/mockups/AppWindowMockup.jsx";
import RequestFlowMockup from "../components/mockups/RequestFlowMockup.jsx";
import {
  META,
  HERO,
  MOCKUP,
  SUBSERVICE_GROUPS,
  PIPELINE_EYEBROW,
  PIPELINE_HEADING,
  PIPELINE_INTRO,
  PIPELINE,
  CTA,
} from "../data/ai.js";

export default function Ai() {
  return (
    <>
      <PageMeta {...META} />
      <InteriorPageTemplate
        {...HERO}
        breadcrumbPath={META.path}
        mockup={
          <AppWindowMockup filename={MOCKUP.filename}>
            <RequestFlowMockup {...MOCKUP} />
          </AppWindowMockup>
        }
        subserviceGroups={SUBSERVICE_GROUPS}
        pipelineEyebrow={PIPELINE_EYEBROW}
        pipelineHeading={PIPELINE_HEADING}
        pipelineIntro={PIPELINE_INTRO}
        pipeline={PIPELINE}
        ctaHeading={CTA.heading}
        ctaText={CTA.text}
        ctaButtonLabel={CTA.buttonLabel}
      />
    </>
  );
}
