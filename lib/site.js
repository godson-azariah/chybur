// Every brand string on the page lives here.
export const site = {
  name: "Chybur",
  tagline: "Championing Cybersecurity",
  description:
    "Chybur is an IT Service Management (ITSM) and cybersecurity company helping businesses strengthen their security, simplify IT operations and operate with confidence. Our new site is coming soon.",
  services: ["Cybersecurity", "IT Service Management"],
  // The live address, e.g. "https://chybur.com". Set NEXT_PUBLIC_SITE_URL when
  // deploying; link previews use it. Left unset, nothing points at a guess.
  url: process.env.NEXT_PUBLIC_SITE_URL || "",
  // Where the "Notify me" form sends emails: your Formspree (or similar) form
  // URL, e.g. "https://formspree.io/f/abcdwxyz".
  notifyEndpoint: process.env.NEXT_PUBLIC_NOTIFY_ENDPOINT || "https://formspree.io/f/mqpqjeqq",
  // Shown as a small "Get in touch" link under the form once filled in.
  contactEmail: "",
};
