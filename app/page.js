import AsciiField from "@/components/AsciiField";
import LogoTab from "@/components/LogoTab";
import TerminalStack from "@/components/TerminalStack";
import ScrambleText from "@/components/ScrambleText";
import { site } from "@/lib/site";

// Intro timing, in ms. The terminals open in a cascade alongside.
const HEADLINE_DELAY = 500;

export default function ComingSoonPage() {
  return (
    <div className="relative isolate min-h-dvh overflow-hidden">
      <Backdrop />
      <AsciiField />

      <LogoTab />

      <main className="mx-auto grid min-h-dvh max-w-[1440px] content-center items-center gap-8 px-5 pt-24 pb-12 sm:px-10 lg:grid-cols-[1fr_auto] lg:gap-16 lg:py-20">
        <div>
          <p className="animate-rise flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-mint uppercase" style={{ animationDelay: "200ms" }}>
            <span className="h-px w-8 bg-mint" />
            Coming soon
          </p>

          <ScrambleText
            as="h1"
            text="Something secure is on its way."
            intro
            introDelay={HEADLINE_DELAY}
            introDuration={1200}
            radius={130}
            className="mt-6 max-w-[12ch] text-[clamp(2.6rem,5.6vw,6.25rem)] leading-[1] font-medium tracking-[-0.035em] text-balance text-frost"
          />

          <p className="animate-rise mt-6 max-w-md text-base leading-relaxed text-balance text-haze sm:text-lg" style={{ animationDelay: "1300ms" }}>
            Chybur is building something new in cyber security. This is where it will live.
          </p>

          {site.contactEmail && (
            <a
              href={`mailto:${site.contactEmail}`}
              className="animate-rise mt-8 inline-flex items-center gap-2 font-mono text-sm text-mint underline-offset-4 hover:underline"
              style={{ animationDelay: "1500ms" }}
            >
              Get in touch <span aria-hidden="true">&rarr;</span>
            </a>
          )}
        </div>

        {/* Desktop only: on phones and tablets the page is just the text over the ASCII background. */}
        <div className="hidden justify-center lg:flex">
          <TerminalStack className="w-full lg:w-[min(54vw,960px,calc((100dvh-11rem)*1.16))]" />
        </div>
      </main>
    </div>
  );
}

// Page texture: two soft colour fields drifting slowly (green and navy) and a
// cyber grid (lines and crosshairs) that fades out behind the text. Only
// transforms animate.
function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-[5%] right-[5%] h-[40vmax] w-[40vmax] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgba(0,141,113,0.3),transparent)]" />
      <div className="absolute bottom-0 left-0 h-[38vmax] w-[38vmax] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgba(9,65,140,0.36),transparent)]" />
      <div className="cyber-grid absolute inset-0 [mask-image:radial-gradient(ellipse_45%_32%_at_50%_76%,rgba(0,0,0,0.12),#000_100%)] lg:[mask-image:radial-gradient(ellipse_36%_48%_at_24%_52%,rgba(0,0,0,0.08)_20%,#000_100%)]" />
    </div>
  );
}
