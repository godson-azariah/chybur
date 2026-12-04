# Chybur website

Next.js (App Router), JavaScript and Tailwind CSS v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Structure

```
app/
  layout.js               fonts, metadata
  page.js                 the home page: hero, intro, services, impact, trusted by, why Chybur, "Fancy a Chat?"
  globals.css             colour tokens from the logo (green primary, red accent, navy text), circuit texture, animations
  icon.png, apple-icon.png favicon (the red shield from the logo)
components/
  SiteHeader.js           white header: logo and Contact button
  SiteFooter.js           footer: logo, links, socials, legal
  Icon.js                 inline line icons used by the cards
  AsciiField.js           falling characters along the top and bottom of the hero (paused off screen)
public/
  logo/chybur-logo.webp   the logo used on the page (full render of chybur-logo-binary-transparent.svg, binary digits included)
  images/hero-duo.webp    hero photo (licensed stock, background removed)
  images/art/*.webp       characters for the "Cybersecurity + IT Service Management = Chybur" cards (from the approved mockup)
  images/world-dots.svg   dotted world map (made by scripts/make-world-map.py)
  clients/*.webp          client logos for "Trusted by Businesses" (from simbfi.com)
scripts/
  make-world-map.py       regenerates the dotted world map
lib/
  site.js                 every word on the site (from content/Chybur home page.docx)
```

## Before launch

- Set the `NEXT_PUBLIC_SITE_URL` environment variable to the live address (e.g. `https://chybur.com`) on your host, so link previews use it.
- In `lib/site.js`: set where the "Talk to Our Team" button goes (`cta.href`) and the LinkedIn and X links (`footer.social`).
- The Privacy Policy, Terms of Service and /contact pages don't exist yet.
