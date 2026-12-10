import { PageHero, PersonCard, SolidCard, StorySection } from "@/components/inner";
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

        {/* Who we are: the heading and text centred, then Our Culture
            (as on aventei.com) */}
        <TintSection>
          <StorySection {...page.intro} />
        </TintSection>

        {/* Our culture: three values, solid navy cards */}
        <WhiteSection>
          <SectionHeading title={culture.title} subtitle={culture.body} />
          <div className="reveal mx-auto mt-14 grid max-w-6xl auto-rows-fr gap-6 md:grid-cols-3">
            {culture.items.map((v, i) => (
              <SolidCard key={v.title} {...v} variant="mark" index={i} />
            ))}
          </div>
        </WhiteSection>

        {/* Team, then the Board of Advisors, in one section on the same
            background, with the same cards */}
        <TintSection>
          <SectionHeading title={team.title} subtitle={team.body} />
          {/* Rows of three (two on tablets); a card left alone on the last
              row sits in the centre */}
          <div className="reveal mt-14 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&>*:last-child:nth-child(odd)]:mx-auto sm:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%-0.75rem)] lg:[&>*:last-child:nth-child(3n+1)]:col-start-2">
            {team.people.map((p) => (
              <PersonCard key={p.name} {...p} />
            ))}
          </div>
          <div className="mt-24">
            <SectionHeading title={advisors.title} />
          </div>
          <div className="reveal mt-14 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
