import Image from "next/image";
import { site } from "@/lib/site";

// The logo, centred at the top of the page. It's drawn for a dark background,
// so it sits straight on the page: no plate, no tab. A soft dark halo behind
// it keeps the matrix rain from crowding it.
export default function LogoTab() {
  return (
    <header className="animate-rise absolute inset-x-0 top-0 z-20 flex justify-center pt-6 sm:pt-8">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 -z-[1] h-36 w-[30rem] max-w-full -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(3,8,7,0.95),rgba(3,8,7,0.6)_60%,transparent)]" />
      <Image
        src="/logo/chybur-logo-tm.svg"
        alt={site.name}
        // Display size (48px tall at most); Next.js serves 1x/2x versions from this.
        width={168}
        height={48}
        priority
        className="h-10 w-auto sm:h-12"
      />
    </header>
  );
}
