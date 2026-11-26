import Image from "next/image";
import { site } from "@/lib/site";

// The logo on a white angled tab hanging from the top edge, centred. The logo
// is drawn for a light background, so the tab stays white; a soft mint glow
// traced around the tab ties it into the page.
export default function LogoTab() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/50 to-transparent" />
      <div className="animate-drop drop-shadow-[0_0_14px_rgba(62,224,181,0.35)]">
        <div className="pointer-events-auto bg-white px-10 pt-3 pb-3.5 [clip-path:polygon(0_0,100%_0,calc(100%-24px)_100%,24px_100%)] sm:px-14 sm:pt-4 sm:pb-[1.125rem]">
          <Image src="/logo/chybur-logo-tm.svg" alt={site.name} width={2066} height={517} priority className="h-7 w-auto sm:h-9" />
        </div>
      </div>
    </div>
  );
}
