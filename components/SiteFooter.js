import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";
import { keep } from "@/lib/text";

// Light grey footer: logo, links and square social buttons on one row; a
// divider; copyright left and legal links right.
export default function SiteFooter() {
  const links = [site.contact];
  return (
    <footer className="bg-mist text-ink">
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-8 sm:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <Link href="/" aria-label={`${site.name} home`}>
            <Image src="/logo/chybur-logo.webp" alt={site.name} width={912} height={240} unoptimized className="h-12 w-auto" />
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {links.map((item) => (
              <Link key={item.label} href={item.href} className="text-[0.97rem] text-ink/75 transition-colors hover:text-green">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-3">
            {site.footer.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex size-11 items-center justify-center rounded-lg bg-ink/[0.06] text-ink transition-colors hover:bg-green hover:text-white"
              >
                <Icon name={s.icon} className="size-[1.1rem]" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-ink/15 pt-6 text-center text-sm text-ink/70 md:flex-row md:justify-between md:text-left">
          <p>{keep(site.footer.copyright)}</p>
          <div className="flex items-center gap-3">
            {site.footer.legal.map((l, i) => (
              <span key={l.label} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="h-3.5 w-px bg-ink/40" />}
                <Link href={l.href} className="transition-colors hover:text-green">
                  {l.label}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
