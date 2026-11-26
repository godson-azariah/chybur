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
  icon.svg                favicon
components/
  TerminalStack.js        retro terminal windows opening and closing (the hero illustration)
  AsciiField.js           ASCII texture around the page edges
  ScrambleText.js         text that scrambles into ASCII on hover (and decrypts the headline on load)
public/
  logo/chybur-logo-tm.svg logo, shown on a white plate in the header
lib/
  site.js                 name, domain, description
```

## Before launch

- Set `domain` in `lib/site.js`, and check `name` matches the logo (Chybur vs Chyber).
