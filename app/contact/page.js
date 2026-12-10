import Image from "next/image";
import { ContactForm } from "@/components/forms";
import Icon from "@/components/Icon";
import { OfficeCard, PageHero, SolidCard } from "@/components/inner";
import { ChatBand, SectionHeading, TintSection, WhiteSection } from "@/components/sections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { contactPage as page, discoveryCall } from "@/lib/pages";

export const metadata = page.meta;

export default function ContactPage() {
  const { intro, why, locations } = page;
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero title={page.hero} />

        {/* Talk to our team: heading on top, then the form beside the
            and the office list */}
        <TintSection id="get-in-touch">
          <SectionHeading title={intro.title} subtitle={intro.body} />
          <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
            <div className="reveal rounded-[28px] border border-ink/[0.06] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(10,36,99,0.3)] sm:p-10">
              <ContactForm copy={page.form} />
            </div>
            {/* Navy panel: the office list, then a group of colleagues cut out
                of their photo, standing on the panel's bottom edge */}
            <aside className="reveal relative isolate flex flex-col overflow-hidden rounded-[28px] bg-navy px-7 pt-8 text-white shadow-[0_30px_60px_-30px_rgba(10,36,99,0.55)] sm:px-9">
              <div aria-hidden="true" className="circuit-dark absolute inset-0 -z-10 opacity-70" />
              <p className="text-xl font-semibold tracking-[-0.01em]">Our offices</p>
              <ul className="mt-4 mb-8 divide-y divide-white/10 border-y border-white/10">
                {locations.offices.map((o) => (
                  <li key={o.city} className="flex items-center gap-3 py-3.5 text-[0.97rem] text-white/80">
                    <Icon name="mapPin" className="size-5 shrink-0 text-leaf" />
                    <span>
                      <span className="font-semibold text-white">{o.city}</span>, {o.country}
                      {o.hq && " (HQ)"}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-xl font-semibold tracking-[-0.01em]">{intro.next.title}</p>
              <ul className="mt-4 mb-8 space-y-3">
                {intro.next.steps.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[0.97rem] leading-relaxed text-white/80">
                    <Icon name="circleCheck" className="mt-0.5 size-5 shrink-0 text-leaf" />
                    {t}
                  </li>
                ))}
              </ul>
              {/* The team, cut out, across the full width of the panel */}
              <Image
                src={intro.cutout.src}
                alt={intro.cutout.alt}
                width={intro.cutout.width}
                height={intro.cutout.height}
                sizes="(min-width: 1024px) 520px, 92vw"
                className="-mx-7 mt-auto block h-auto w-[calc(100%+3.5rem)] max-w-none sm:-mx-9 sm:w-[calc(100%+4.5rem)]"
              />
            </aside>
          </div>
        </TintSection>

        {/* Why choose Chybur: three solid navy cards */}
        <WhiteSection>
          <SectionHeading title={why.title} />
          <div className="reveal mt-14 grid auto-rows-fr gap-6 md:grid-cols-3">
            {why.items.map((w, i) => (
              <SolidCard key={w.title} {...w} variant="mark" index={i} />
            ))}
          </div>
        </WhiteSection>

        {/* Our offices, as on ignitho.com's Contact page: the heading on
            top, then a photo card per office */}
        <TintSection>
          <SectionHeading title={locations.title} />
          <div className="reveal mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
            {locations.offices.map((o) => (
              <OfficeCard key={o.city} {...o} />
            ))}
          </div>
        </TintSection>

        {/* The same "Fancy a Chat?" band as every other page; here the
            button goes back up to the form */}
        <ChatBand {...discoveryCall} href="#get-in-touch" />
      </main>
      <SiteFooter />
    </>
  );
}
