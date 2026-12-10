import { IntroSection, PageHero, PillarSection, Steps } from "@/components/inner";
import { ChatBand, SectionHeading, TintSection, WhiteSection } from "@/components/sections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { discoveryCall, servicesPage as page } from "@/lib/pages";

export const metadata = page.meta;

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero title={page.hero} />

        {/* Intro: heading on top, text and people below */}
        <TintSection>
          <IntroSection {...page.intro} />
        </TintSection>

        {/* Cybersecurity: four navy cards */}
        <WhiteSection id="cybersecurity">
          <PillarSection {...page.cybersecurity} />
        </WhiteSection>

        {/* IT Service Management: four green cards */}
        <TintSection id="itsm">
          <PillarSection {...page.itsm} variant="light" />
        </TintSection>

        {/* How we work: four steps */}
        <WhiteSection>
          <SectionHeading title={page.process.title} subtitle={page.process.body} />
          <Steps steps={page.process.steps} />
        </WhiteSection>

        <ChatBand {...discoveryCall} />
      </main>
      <SiteFooter />
    </>
  );
}
