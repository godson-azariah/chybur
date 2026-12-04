import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

// White header bar: the logo on the left and the red Contact pill on the
// right, on every screen size (there are no other links, so no menu).
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/[0.06] bg-white/95 shadow-[0_2px_14px_rgba(11,21,48,0.05)] backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:h-[4.75rem] sm:px-8">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Image src="/logo/chybur-logo.webp" alt={site.name} width={912} height={240} priority unoptimized className="h-10 w-auto sm:h-12" />
        </Link>
        <Link
          href={site.contact.href}
          className="inline-flex rounded-full bg-green px-5 py-2 text-[0.92rem] font-medium text-white shadow-[0_6px_16px_-6px_rgba(11,110,26,0.6)] transition-colors hover:bg-green-deep sm:px-6 sm:py-2.5 sm:text-[0.95rem]"
        >
          {site.contact.label}
        </Link>
      </div>
    </header>
  );
}
