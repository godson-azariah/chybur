import { IntroSection, PageHero, PersonCard, SolidCard } from "@/components/inner";
import { ChatBand, SectionHeading, TintSection, WhiteSection } from "@/components/sections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { aboutPage as page, discoveryCall } from "@/lib/pages";

export const metadata = page.meta;

export default function AboutPage() {
  const { culture, team, advisors } = page;
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero title={page.hero} />

        {/* Who we are: heading on top, text and people below */}
        <TintSection>
          <IntroSection {...page.intro} />
        </TintSection>

        {/* Our culture: three values, solid navy cards */}
        <WhiteSection>
          <SectionHeading title={culture.title} subtitle={culture.body} />
          <div className="reveal mx-auto mt-14 grid max-w-6xl auto-rows-fr gap-6 md:grid-cols-3">
            {culture.items.map((v) => (
              <SolidCard key={v.title} {...v} />
            ))}
          </div>
        </WhiteSection>

        {/* Team, then the Board of Advisors, in one section on the same
            background, with the same cards */}
        <TintSection>
          <SectionHeading title={team.title} subtitle={team.body} />
          {/* Rows of three (two on tablets); a card left alone on the last
              row sits in the centre */}
          <div className="reveal mt-14 flex flex-wrap justify-center gap-6">
            {team.people.map((p) => (
              <div key={p.name} className="flex w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] [&>*]:w-full">
                <PersonCard {...p} />
              </div>
            ))}
          </div>
          <div className="mt-24">
            <SectionHeading title={advisors.title} />
          </div>
          <div className="reveal mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advisors.people.map((p) => (
              <PersonCard key={p.name} {...p} />
            ))}
          </div>
        </TintSection>

        <ChatBand {...discoveryCall} />
      </main>
      <SiteFooter />
    </>
  );
}
