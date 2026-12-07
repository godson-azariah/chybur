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
  layout.js               fonts, metadata (inner pages' titles read "Services | Chybur")
  page.js                 the home page: hero, intro, services, impact, trusted by, why Chybur, "Fancy a Chat?"
  services/page.js        intro, cybersecurity, IT service management, how we work, chat band
  about/page.js           who we are, culture, team, advisors, chat band
  careers/page.js         grow with Chybur, why work here, open positions (opens the application form), chat band
  contact/page.js         contact form, why choose Chybur, locations map
  api/forms/route.js      receives both forms and forwards them to FORMS_WEBHOOK_URL
  globals.css             colour tokens from the logo (green hero and tinted sections, blue everywhere else, red accents), circuit texture, animations
  icon.png, apple-icon.png favicon (the red shield from the logo)
components/
  SiteHeader.js           white header: logo, page links and Contact button (menu button below 1024px)
  SiteFooter.js           footer: logo, links, socials, legal
  sections.js             shared blocks: section backgrounds, headings, cards, the "Fancy a Chat?" band and map
  inner.js                inner-page blocks: page hero strip, intro with people cut-out, solid cards, steps, person and office cards
  Reveal.js               fades sections in once as they scroll into view
  forms.js                the contact form and the careers application dialog
  Icon.js                 inline line icons used by the cards
  AsciiField.js           falling characters along the top and bottom of the hero (paused off screen)
public/
  logo/chybur-logo.webp   the logo used on the page (full render of chybur-logo-binary-transparent.svg, binary digits included)
  images/hero-pair.webp   hero photo (transparent background)
  images/art/*.webp       characters for the "Cybersecurity + IT Service Management = Chybur" cards (from the approved mockup)
  images/world-dots.svg   dotted world map (made by scripts/make-world-map.py)
  images/team/*-cut.webp  team headshots, cut out (from aventei.com and piqual.com)
  images/people/*.webp    people cut out of stock photos, for the inner pages (sources below)
  images/photos/*.webp    city photos for the office cards (sources below)
  clients/*.webp          client logos for "Trusted by Businesses" (from simbfi.com)
scripts/
  make-world-map.py       regenerates the dotted world map
lib/
  site.js                 every word on the home page, plus the header links (from content/Chybur home page.docx)
  pages.js                every word on the inner pages (from content/Chybur Subpages.docx)
```

## Before launch

- Set the `NEXT_PUBLIC_SITE_URL` environment variable to the live address (e.g. `https://chybur.com`) on your host, so link previews use it.
- In `lib/site.js`: set the LinkedIn and X links (`footer.social`).
- Forms: set `FORMS_WEBHOOK_URL` to a form service or webhook that accepts a POST (Formspree, Make, Zapier, a CRM). Until then, the Contact and Careers forms show a "couldn't send" message rather than pretending to send.
- The Privacy Policy and Terms of Service pages don't exist yet.

## Photo sources

The inner-page people photos and the city photos are from [Pexels](https://www.pexels.com/license/) (free to use, no attribution required). The people were cut out of their backgrounds, cleaned up and converted to WebP. The team headshots in `images/team` were cut out the same way, so they sit cleanly on the white circle.

| File | Pexels photo |
| --- | --- |
| `people/services-8134100.webp` | https://www.pexels.com/photo/8134100/ |
| `people/about-7433860.webp` | https://www.pexels.com/photo/7433860/ |
| `people/careers-1036641.webp` | https://www.pexels.com/photo/1036641/ |
| `people/contact-3860839.webp` | https://www.pexels.com/photo/3860839/ |
| `photos/office-tampa-tech-blvd.webp` | the Tampa office photo used on piqual.com / aventei.com |
| `photos/office-london-king-william-st.webp` | the London office photo used on aventei.com |
| `photos/office-chennai-arihant-technopolis.webp` | the Chennai office photo used on piqual.com / aventei.com |
