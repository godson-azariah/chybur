import { ApplyForm, FormDialog } from "@/components/forms";
import { OfficeCard, PageHero, PeopleStage, SolidCard, StorySection } from "@/components/inner";
import { ChatBand, SectionHeading, TintSection, WhiteSection } from "@/components/sections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { careersPage as page, contactPage, discoveryCall } from "@/lib/pages";
import { keep } from "@/lib/text";

export const metadata = page.meta;

export default function CareersPage() {
  const { why, join } = page;
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero title={page.hero} />

        {/* Grow with Chybur: the heading and text centred, then Our Culture
            (as on aventei.com) */}
        <TintSection>
          <StorySection {...page.intro} />
        </TintSection>

        {/* Why work here: four solid navy cards */}
        <WhiteSection>
          <SectionHeading title={why.title} subtitle={why.body} />
          <div className="reveal mt-14 grid auto-rows-fr gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {why.items.map((w, i) => (
              <SolidCard key={w.title} {...w} index={i} />
            ))}
          </div>
        </WhiteSection>

        {/* Come Join Us, as on aventei.com's Careers page: people at work
            on the left, the text and a button on the right; the button
            opens the application form in a pop-up */}
        <TintSection id="open-positions">
          <SectionHeading title={join.title} />
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="reveal mx-auto w-full max-w-[540px]">
              <PeopleStage {...join.cutout} />
            </div>
            <div className="reveal max-lg:text-center">
              <div className="space-y-5 text-lg leading-relaxed text-muted">
                {join.body.map((b) => (
                  <p key={b.slice(0, 24)}>{keep(b)}</p>
                ))}
              </div>
              <div className="mt-9">
                <FormDialog button={join.button} title={page.form.title} body={page.form.body}>
                  <ApplyForm copy={page.form} />
                </FormDialog>
              </div>
            </div>
          </div>
        </TintSection>

        {/* Our offices: the same photo cards as on the Contact page */}
        <WhiteSection>
          <SectionHeading title={contactPage.locations.title} />
          <div className="reveal mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
            {contactPage.locations.offices.map((o) => (
              <OfficeCard key={o.city} {...o} />
            ))}
          </div>
        </WhiteSection>

        <ChatBand {...discoveryCall} />
      </main>
      <SiteFooter />
    </>
  );
}
