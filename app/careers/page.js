import { ApplyForm } from "@/components/forms";
import Icon from "@/components/Icon";
import { PageHero, SolidCard, StorySection } from "@/components/inner";
import { ChatBand, SectionHeading, TintSection, WhiteSection } from "@/components/sections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { careersPage as page, discoveryCall } from "@/lib/pages";

export const metadata = page.meta;

export default function CareersPage() {
  const { why, openings } = page;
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
            {why.items.map((w) => (
              <SolidCard key={w.title} {...w} />
            ))}
          </div>
        </WhiteSection>

        {/* Apply: the heading on top, then the application form beside a
            navy panel with the roles we hire for, both the same height
            (ignitho.com's Quick Apply, laid out like our Contact page) */}
        <TintSection id="open-positions">
          <SectionHeading title={openings.title} subtitle={openings.body} />
          <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
            <div className="reveal rounded-[28px] border border-ink/[0.06] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(10,36,99,0.3)] sm:p-10">
              <ApplyForm copy={page.form} />
            </div>
            <aside className="reveal relative isolate flex flex-col overflow-hidden rounded-[28px] bg-navy p-7 text-white shadow-[0_30px_60px_-30px_rgba(10,36,99,0.55)] sm:p-10">
              <div aria-hidden="true" className="circuit-dark absolute inset-0 -z-10 opacity-70" />
              <p className="text-xl font-semibold tracking-[-0.01em]">{openings.areasTitle}</p>
              <ul className="mt-6 flex flex-1 flex-col divide-y divide-white/10 border-y border-white/10">
                {openings.areas.map((a) => (
                  <li key={a.title} className="flex flex-1 items-center gap-4 py-4 text-[1.05rem] font-medium">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                      <Icon name={a.icon} className="size-5" />
                    </span>
                    {a.title}
                  </li>
                ))}
              </ul>
              <p className="mt-7 flex items-center gap-2.5 text-[0.97rem] text-white/75">
                <Icon name="circleCheck" className="size-5 shrink-0 text-leaf" />
                {page.form.note}
              </p>
            </aside>
          </div>
        </TintSection>

        <ChatBand {...discoveryCall} />
      </main>
      <SiteFooter />
    </>
  );
}
