import AsciiField from "@/components/AsciiField";
import LogoTab from "@/components/LogoTab";
import NotifyForm from "@/components/NotifyForm";
import TerminalStack from "@/components/TerminalStack";
import ScrambleText from "@/components/ScrambleText";
import { site } from "@/lib/site";

// Intro timing, in ms.
const HEADLINE_DELAY = 500;

// Side stacks: modest width, and never taller than the screen (a stack is
// 1.91x as tall as it is wide).
const SIDE = "w-[min(19vw,380px,calc(70dvh/1.91))]";

export default function ComingSoonPage() {
  return (
    <div className="relative isolate min-h-dvh overflow-hidden">
      <Backdrop />
      <AsciiField />

      {/* Quiet terminal stacks on both sides: a design detail, not a feature.
          Wide screens only. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[2vw] -z-[5] hidden items-center xl:flex">
        <TerminalStack className={`${SIDE} term-fade-l`} />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[2vw] -z-[5] hidden items-center xl:flex">
        <TerminalStack mirror delay={1200} className={`${SIDE} term-fade-r`} />
      </div>

      <LogoTab />

      <main className="relative mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
        {/* A soft green glow behind the headline gives the centre some depth. */}
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -z-[1] h-[34rem] w-[min(60rem,120vw)] -translate-x-1/2 -translate-y-[58%] bg-[radial-gradient(closest-side,rgba(0,141,113,0.22),transparent)]" />

        <p className="animate-rise font-mono text-[0.65rem] tracking-[0.18em] whitespace-nowrap text-mint uppercase sm:text-xs sm:tracking-[0.28em]" style={{ animationDelay: "200ms" }}>
          {site.services.join("  ·  ")}
        </p>

        <ScrambleText
          as="h1"
          text="Coming soon"
          intro
          introDelay={HEADLINE_DELAY}
          introDuration={1100}
          radius={150}
          className="mt-6 text-[clamp(3.25rem,10vw,7.5rem)] leading-[0.95] font-medium tracking-[-0.045em] whitespace-nowrap text-frost"
        />

        <p className="animate-rise mt-6 text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug font-normal tracking-[-0.01em] text-frost/90" style={{ animationDelay: "1100ms" }}>
          Operate with confidence
        </p>

        <p className="animate-rise mt-4 max-w-lg text-base leading-relaxed text-balance text-haze" style={{ animationDelay: "1250ms" }}>
          Chybur brings cybersecurity and IT service management together, helping businesses reduce risk, strengthen their infrastructure and simplify IT operations.
        </p>

        <NotifyForm endpoint={site.notifyEndpoint} className="animate-rise mt-10" style={{ animationDelay: "1400ms" }} />

        {site.contactEmail && (
          <a
            href={`mailto:${site.contactEmail}`}
            className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-mint underline-offset-4 hover:underline"
          >
            Get in touch <span aria-hidden="true">&rarr;</span>
          </a>
        )}
      </main>
    </div>
  );
}

// Page texture: two soft colour fields drifting slowly (green and navy) and a
// fine, faint grid that fades out behind the centred text and toward the
// screen edges. Only transforms animate.
function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-[5%] right-[5%] h-[40vmax] w-[40vmax] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgba(0,141,113,0.3),transparent)]" />
      <div className="absolute bottom-0 left-0 h-[38vmax] w-[38vmax] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgba(9,65,140,0.36),transparent)]" />
      <div className="cyber-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,rgba(0,0,0,0.15)_20%,#000_55%,transparent_100%)]" />
    </div>
  );
}
