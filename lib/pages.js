// The words on the inner pages (Services, About, Careers, Contact), taken from
// content/Chybur Subpages.docx. Edit text here, not in the components.
//
// Some titles are arrays of parts; they run on one line when there is room.
//
// Photos are free-to-use stock from Pexels (sources in README.md). People are
// cut out of their backgrounds (public/images/people/); the office cards use
// city photos (public/images/photos/).
const PHOTOS = "/images/photos";
const PEOPLE = "/images/people";
// Team headshots, from the sister sites (aventei.com, piqual.com).
const TEAM = "/images/team";

// The brief's "[locations]" placeholder, filled from the map pins
// (London, Tampa, Chennai).
const TEAMS_ACROSS = "the US, the UK and India";

// The "Fancy a chat?" band at the foot of Services, About and Careers.
export const discoveryCall = {
  title: "Fancy a Chat?",
  body: `We have teams across ${TEAMS_ACROSS} ready to help you secure your business and simplify your IT.`,
  button: "Schedule a Discovery Call",
  href: "/contact",
};

export const servicesPage = {
  meta: {
    title: "Services",
    description: "Cybersecurity and IT service management under one roof: security assessments, vulnerability management, threat monitoring, service desk and IT process management.",
  },
  hero: ["Cybersecurity and IT Service Management,", "Under One Roof"],
  intro: {
    title: "Two Services, One Secure Foundation",
    body: [
      "Chybur brings cybersecurity and IT service management together as one connected approach. Your security and your IT operations work side by side instead of in silos, so risks are caught early and systems keep running smoothly.",
      "More than a support provider, Chybur works alongside your team. We assess your current setup, close security gaps and build structured IT processes, so your business can move from reactive firefighting to confident, well-run operations.",
    ],
    cutout: { alt: "Three colleagues in business suits working through a plan on a laptop", src: `${PEOPLE}/services-8134100.webp`, width: 1300, height: 903 },
  },
  cybersecurity: {
    title: ["Cybersecurity.", "Built to Protect."],
    body: "We help businesses strengthen their security posture, find potential vulnerabilities and protect their digital environments from evolving cyber threats.",
    items: [
      { icon: "scanSearch", title: "Security Assessment", body: "Review your current security setup to find gaps and areas at risk." },
      { icon: "bug", title: "Vulnerability Management", body: "Find and fix weak points before attackers can use them." },
      { icon: "radar", title: "Threat Monitoring and Protection", body: "Watch for threats around the clock and respond quickly when something looks wrong." },
      { icon: "trendingDown", title: "Risk Reduction Planning", body: "Build a clear plan to lower your security risks over time." },
    ],
  },
  itsm: {
    title: ["IT Service Management.", "Built to Run Smoothly."],
    body: "We help organizations streamline IT operations, improve service delivery, manage IT processes and build more efficient technology environments.",
    items: [
      { icon: "headset", title: "Incident Management", body: "Fix IT issues fast with a clear support process." },
      { icon: "workflow", title: "IT Process Management", body: "Clear workflows for changes, requests and problems." },
      { icon: "trendingUp", title: "Service Delivery", body: "IT services that are reliable, consistent and simple." },
      { icon: "target", title: "Business-Aligned IT", body: "An IT setup that works toward your business goals." },
    ],
  },
  process: {
    title: ["Proactive by Design.", "Structured at Every Step."],
    body: "A clear, repeatable approach that keeps your business secure and your IT under control.",
    steps: [
      { icon: "scanSearch", title: "Assess", body: "We understand your current security and IT setup." },
      { icon: "target", title: "Plan", body: "We build a clear roadmap based on your risks and goals." },
      { icon: "shieldCheck", title: "Implement", body: "We put the right security controls and IT processes in place." },
      { icon: "trendingUp", title: "Improve", body: "We keep monitoring, refining and adapting as your needs change." },
    ],
  },
};

// "Our Culture", shown under the intro on About and Careers, as on
// aventei.com's About and Careers pages.
const CULTURE = { title: "Our Culture", values: ["Passion", "Performance", "Integrity"] };

export const aboutPage = {
  meta: {
    title: "About",
    description: "Chybur is a US-headquartered cybersecurity and IT service management company. Meet the team and advisors behind the mission.",
  },
  hero: ["Driven to Make Businesses", "Secure and Resilient"],
  intro: {
    title: "Security Expertise and Structured IT, Under One Roof",
    body: [
      "Chybur is a US-headquartered cybersecurity and IT service management company. We help businesses protect their digital environments, reduce security risks and run IT operations with confidence.",
      "We take a proactive approach: we find threats early, strengthen infrastructure and keep IT services structured and reliable. That way, business leaders can stop worrying about security and IT and focus on growth.",
    ],
    culture: CULTURE,
  },
  culture: {
    title: ["Built on Vigilance.", "Driven by Integrity."],
    body: "The values that guide how we protect and support every client.",
    items: [
      { icon: "eye", title: "Vigilance", body: "We stay alert so our clients don't have to worry." },
      { icon: "key", title: "Ownership", body: "We take responsibility for every system we protect." },
      { icon: "handshake", title: "Integrity", body: "We earn trust through honest, transparent work." },
    ],
  },
  team: {
    title: ["Meet the Minds", "Behind the Mission"],
    body: "The people who keep our clients secure and their IT running smoothly.",
    // `photo`: the original square headshot under public/images/team/, as
    // aventei.com shows it (initials show without one). Bios stay about the
    // same length, so every card is the same height.
    people: [
      {
        name: "Joseph Olassa",
        photo: `${TEAM}/joseph-olassa-photo.webp`,
        role: "Board Chair via Aventei Capital",
        bio: "Serial tech entrepreneur with 25+ years scaling software businesses from early stage to multimillion-dollar revenue.",
      },
      {
        name: "Vivek Sathiamoorthy",
        photo: `${TEAM}/vivek-sathiamoorthy-photo.webp`,
        role: "Aventei Funds",
        bio: "Product and operations leader translating business needs into scalable workflows across product and technology.",
      },
      {
        name: "Joshua Hogan",
        photo: `${TEAM}/joshua-hogan-photo.webp`,
        role: "Chief Financial Officer",
        bio: "Seasoned leader with 14+ years of expertise in accounting, complex GAAP and strategic acquisitions globally.",
      },
      {
        name: "Dhanasekar K",
        photo: `${TEAM}/dhanasekar-k-photo.webp`,
        role: "Senior IT Support Engineer",
        bio: "Support engineer who resolves IT issues fast and keeps people, devices and systems working without interruption.",
      },
      {
        name: "Kishore Suresh",
        photo: `${TEAM}/kishore-suresh-photo.webp`,
        role: "IT Ops Engineer",
        bio: "IT operations specialist keeping systems secure, stable and running smoothly.",
      },
      {
        name: "Himanshi Gupta",
        photo: `${TEAM}/himanshi-gupta-photo.webp`,
        role: "Ops & Admin",
        bio: "Operations leader driving smooth processes, culture and scalable systems for high-performing teams.",
      },
      {
        name: "Darshana S",
        photo: `${TEAM}/darshana-s-bright.webp`,
        role: "Talent Acquisition",
        bio: "Talent specialist helping build strong teams by finding and engaging the right people.",
      },
    ],
  },
  advisors: {
    title: "Board of Advisors",
    people: [
      {
        name: "Rob Clare",
        photo: `${TEAM}/rob-clare-photo.webp`,
        bio: "Chartered banker with 30+ years leading teams, advising businesses on governance, funding strategy and corporate growth.",
      },
      {
        name: "Roney Soloman",
        photo: `${TEAM}/roney-soloman-photo.webp`,
        bio: "Technology leader with 3 decades scaling global IT services businesses across retail, manufacturing, logistics and finance.",
      },
      {
        name: "Anton Joseph Ciby",
        photo: `${TEAM}/anton-joseph-ciby-photo.webp`,
        bio: "Sales and business development professional driving revenue growth, go-to-market execution and market expansion.",
      },
    ],
  },
};

export const careersPage = {
  meta: {
    title: "Careers",
    description: "Join a team championing cybersecurity. Build a career keeping businesses secure and their IT running smoothly.",
  },
  hero: ["Join a Team", "Championing Cybersecurity"],
  intro: {
    title: "Build a Career That Keeps Businesses Secure",
    body: [
      "At Chybur, we work as one team to keep businesses secure and their IT running smoothly. Everyone here takes ownership, keeps learning and stays curious about new threats and technologies.",
      "If you want to solve real problems that matter to the businesses we serve, and grow alongside experienced security and IT professionals, you'll fit right in.",
    ],
    culture: CULTURE,
  },
  why: {
    title: ["Real Work.", "Real Impact."],
    body: "What you can expect when you join Chybur.",
    items: [
      { icon: "shieldCheck", title: "Meaningful Impact", body: "Your work directly protects real businesses from real threats." },
      { icon: "bookOpen", title: "Continuous Learning", body: "Stay ahead with new tools, threats and technologies every day." },
      { icon: "key", title: "Ownership from Day One", body: "Take responsibility for the work you do and see it through." },
      { icon: "users", title: "One Team", body: "Work closely with experienced people across security and IT." },
    ],
  },
  // "Come Join Us", as on aventei.com's Careers page: people at work on the
  // left (cut out onto a navy panel, like our other pages), the text and a
  // button on the right; the button opens the application form in a pop-up.
  join: {
    title: "Come Join Us",
    body: [
      "We're building the team that keeps businesses secure and their IT running smoothly. Our model brings out the best in every team member through hands-on involvement, collaboration and continuous learning. We set clear standards and work closely with every client to find risks early, protect their systems and keep their operations running.",
      "If you're passionate about cybersecurity and IT, thrive in a fast-moving environment and want your work to directly protect the businesses of tomorrow, apply now.",
    ],
    button: "Explore Open Positions",
    cutout: { alt: "Four colleagues around a table, working through something together on a laptop", src: `${PEOPLE}/careers-team-table2.webp`, width: 1223, height: 1038 },
  },
  form: {
    title: "Apply to Join Chybur",
    body: "Interested in working with us? Share a few details and our team will get back to you if there's a fit.",
    roles: ["Cybersecurity", "ITSM", "Engineering", "Sales", "Marketing", "Operations", "Other"],
    submit: "Submit Application",
    note: "Our team reviews every application carefully. If there's a match, we'll reach out.",
    sent: "Thanks for applying. We review every application carefully and will be in touch if there's a fit.",
  },
};

export const contactPage = {
  meta: {
    title: "Contact",
    description: "Talk to the Chybur team about strengthening your security, fixing IT process gaps or understanding where your risks are.",
  },
  hero: ["Let's Make Your Business", "More Secure"],
  intro: {
    title: "Talk to Our Team",
    body: "Whether you want to strengthen your security, fix IT process gaps or just understand where your risks are, our team is here to help. Share a few details and we'll set up a time to talk.",
    cutout: { alt: "Three colleagues working through something together on a laptop", src: `${PEOPLE}/contact-8485854b.webp`, width: 1300, height: 1035 },
    // Shown in the navy panel beside the form
    panel: {
      title: "Why Choose Chybur?",
      items: [
        { icon: "shieldCheck", title: "Expert Security Support", body: "Experienced cybersecurity and IT professionals who protect your systems, find risks early and keep your business secure." },
        { icon: "workflow", title: "Structured IT Operations", body: "Clear ITSM processes that keep IT services reliable, organized and easy to manage." },
        { icon: "radar", title: "Proactive Protection", body: "We spot threats and fix weak points before they turn into bigger problems, so you can run your business with confidence." },
      ],
    },
  },
  form: {
    needs: ["Cybersecurity", "ITSM", "Both", "Not sure yet"],
    sources: ["Social Media", "Search Engine", "Referral", "Event", "Other"],
    submit: "Submit",
    sent: "Thanks, we've got your details. Our team will be in touch to set up a time to talk.",
  },
  why: {
    title: ["Security and IT.", "Handled Together."],
    items: [
      { icon: "shield", title: "Security-First Approach", body: "We put cybersecurity at the centre of everything we do." },
      { icon: "workflow", title: "Structured IT Operations", body: "Clear ITSM processes that keep your IT reliable and easy to manage." },
      { icon: "link", title: "One Partner for Both", body: "Security and IT handled together, so nothing falls through the gaps." },
    ],
  },
  locations: {
    title: ["Teams Working", "Across Locations"],
    // The group's own offices, with the same building photos and addresses
    // as aventei.com and piqual.com use for them.
    offices: [
      { country: "United States", city: "Tampa", hq: true, address: "1211 Tech Blvd, #23, Tampa, FL 33619", photo: `${PHOTOS}/office-tampa-tech-blvd.webp` },
      { country: "United Kingdom", city: "London", address: "75 King William Street, London EC4N 7BE", photo: `${PHOTOS}/office-london-king-william-st.webp` },
      { country: "India", city: "Chennai", address: "6th Floor, Arihant Technopolis, Chennai, Tamil Nadu 600096", photo: `${PHOTOS}/office-chennai-arihant-technopolis.webp` },
    ],
  },
};
