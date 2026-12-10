// All the site's words live here, taken from content/Chybur home page.docx.
// Edit text here, not in the components.

export const site = {
  name: "Chybur",
  tagline: "Championing Cybersecurity",
  description:
    "Chybur is a US-headquartered cybersecurity and IT service management company helping businesses protect their digital environments and run IT operations with confidence.",
  // The live address, e.g. "https://chybur.com". Set NEXT_PUBLIC_SITE_URL when
  // deploying; link previews use it.
  url: process.env.NEXT_PUBLIC_SITE_URL || "",

  // Header and footer links; Contact is the button.
  nav: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
  ],
  contact: { label: "Contact", href: "/contact" },

  hero: {
    label: "Championing Cybersecurity",
    // The title, one entry per line on desktop; the last line is highlighted.
    titleLines: ["Cybersecurity and", "IT Service Management,"],
    titleHighlight: "Built for Business Confidence",
    body: "Chybur is a US-headquartered cybersecurity and IT service management company. We help businesses protect their digital environments and run IT operations without the worry, with security experts, structured ITSM practices and a proactive approach, so your team can focus on growing the business.",
  },

  intro: {
    title: "Championing Cybersecurity to Streamline IT Operations",
    body: "Cyber threats keep changing and IT keeps getting more complex. Chybur brings cybersecurity and IT service management together, so you can find risks early, strengthen your infrastructure and keep operations running smoothly.",
    // The "A + B = Chybur" cards under the intro (wording from the docx).
    // Art: the characters from the approved mockup (public/images/art).
    formula: {
      parts: [
        {
          title: "Cybersecurity",
          icon: "shield",
          body: "Find risks early and protect your digital environments.",
          art: "/images/art/cybersecurity.webp",
          chips: [
            { icon: "shieldCheck", label: "Security Posture" },
            { icon: "lock", label: "Threat Protection" },
          ],
        },
        {
          title: "IT Service Management",
          icon: "server",
          body: "Strengthen your infrastructure and keep operations running smoothly.",
          art: "/images/art/it-service-management.webp",
          chips: [
            { icon: "zap", label: "Service Delivery" },
            { icon: "activity", label: "IT Operations" },
          ],
        },
      ],
      result: {
        body: "Cybersecurity and IT operations handled together, not in silos.",
        pill: ["Security + IT,", "handled together."],
      },
    },
  },

  services: {
    title: "Our Services",
    subtitle: "We focus on two core areas that keep your business secure and your IT running smoothly.",
    items: [
      {
        icon: "shield",
        title: "Cybersecurity",
        body: "We help businesses strengthen their security posture, find potential vulnerabilities and protect their digital environments from evolving cyber threats.",
        points: [{ icon: "scanSearch", label: "Security Assessment" }, { icon: "bug", label: "Vulnerability Fixes" }, { icon: "radar", label: "Threat Monitoring" }, { icon: "trendingDown", label: "Risk Planning" }],
        href: "/services#cybersecurity",
        tone: "navy",
      },
      {
        icon: "server",
        title: "IT Service Management (ITSM)",
        body: "We help organizations streamline IT operations, improve service delivery, manage IT processes and build more efficient technology environments.",
        points: [{ icon: "headset", label: "Incident Management" }, { icon: "workflow", label: "Process Management" }, { icon: "trendingUp", label: "Service Delivery" }, { icon: "target", label: "Business-Aligned IT" }],
        href: "/services#itsm",
        tone: "green",
      },
    ],
  },

  impact: {
    title: "The Impact You Can Expect",
    subtitle: "Stronger security and simpler IT, delivered in a structured way.",
    items: [
      {
        icon: "shieldCheck",
        label: "Lower Risk",
        accent: "navy",
        title: "Reduced Security Exposure",
        body: "Find and fix vulnerabilities before they turn into bigger problems.",
      },
      {
        icon: "zap",
        label: "Faster Response",
        accent: "red",
        title: "Quicker Incident Resolution",
        body: "Structured ITSM processes help your team respond and resolve issues faster.",
      },
      {
        icon: "eye",
        label: "Better Visibility",
        accent: "green",
        title: "Clear View of Your IT",
        body: "Know what is running, what is at risk and what needs attention.",
      },
    ],
  },

  trusted: {
    title: "Trusted by Businesses",
    subtitle: "Supporting businesses with their cybersecurity and IT service management needs.",
    // Client logos (files in public/clients/), from simbfi.com's client list plus Simbfi.
    // `aspect` is the width/height of each logo's visible artwork; the page uses
    // it to give every logo the same visual weight (equal area), not the same
    // image size.
    logos: [
      { name: "Simbfi", src: "/clients/simbfi.webp", aspect: 3.73 },
      { name: "Caimue", src: "/clients/caimue.webp", aspect: 3.95 },
      { name: "Prodeia", src: "/clients/prodeia.webp", aspect: 5.0 },
      { name: "Talentou", src: "/clients/talentou.webp", aspect: 5.58 },
      { name: "Aventei Capital", src: "/clients/aventei-capital.webp", aspect: 2.77 },
      { name: "Ignitho", src: "/clients/ignitho.webp", aspect: 3.2 },
      { name: "Piqual", src: "/clients/piqual.webp", aspect: 2.15 },
    ],
  },

  why: {
    title: "Why Chybur",
    subtitle:
      "Chybur brings security expertise and structured IT operations together under one roof. You get reliable protection and smooth IT without building a large in-house team.",
    items: [
      { icon: "award", title: "Security Expertise", body: "Experienced professionals who understand today's cyber threats." },
      { icon: "workflow", title: "Structured ITSM Delivery", body: "Clear processes that keep IT services reliable and easy to manage." },
      { icon: "link", title: "One Partner for Security and IT", body: "Cybersecurity and IT operations handled together, not in silos." },
      { icon: "refresh", title: "Continuous Improvement", body: "Ongoing support as technology, threats and business needs change." },
    ],
  },

  cta: {
    title: "Fancy a Chat?",
    body: "Talk to our team about making your business more secure and your IT easier to manage.",
    button: "Talk to Our Team",
    // Where the button goes: a contact page, a booking link or a mailto: address.
    // Points at a /contact page for now; replace with the real destination.
    href: "/contact",
    // Pins on the dotted map, as on simbfi.com. left/top are percentages of
    // the map image (an equirectangular projection; see
    // scripts/make-world-map.py), `label` is where the name sits.
    locations: [
      { name: "London", left: 48.8, top: 20.8, label: "left" },
      { name: "Tampa (HQ)", left: 25.1, top: 39.3, label: "right" },
      { name: "Chennai", left: 71.8, top: 51.0, label: "below" },
    ],
  },

  footer: {
    social: [
      { label: "LinkedIn", icon: "linkedin", href: "#" },
      { label: "X", icon: "x", href: "#" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
    copyright: "© 2026 Chybur. Championing Cybersecurity.",
  },
};
