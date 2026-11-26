# Chyber: coming soon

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
  page.js                 the coming soon page (intro timing lives here)
  globals.css             Tailwind import + colour/font tokens (Simbfi green #008d71, red #e54829)
  icon.svg                favicon (the shield from the logo)
components/
  AsciiField.js           matrix-style rain in bands along the top and bottom
  NotifyForm.js           "Notify me" email sign-up (Formspree)
  LogoTab.js              the logo on the white tab at the top
  TerminalStack.js        quiet terminal windows on both sides (wide screens)
  ScrambleText.js         text that scrambles into ASCII on hover (and decrypts the headline on load)
public/
  logo/chybur-logo-tm.svg logo, shown on the white tab at the top
lib/
  site.js                 name, description, site URL, contact email
```

## Before launch

- Set the `NEXT_PUBLIC_SITE_URL` environment variable to the live address (e.g. `https://chybur.com`) on your host, so link previews use it.
- Optional: fill in `contactEmail` in `lib/site.js` to show a "Get in touch" link.
