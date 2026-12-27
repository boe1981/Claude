// Single source of truth for the organisation's details.
// All details confirmed by Dr Sardar on 2026-12-13.

export const site = {
  name: "Hiyaa Heart Foundation",
  short: "Hiyaa",
  descriptor: "Centre for Robotic and Endoscopic Cardiac Surgery",
  url: "https://hiyaa.org",
  signature: "Expert consultation. Keyhole surgery. Recovery with care.",
  phone: "+91 86972 67710",
  phoneHref: "tel:+918697267710",
  whatsapp: "https://wa.me/918697267710",
  whatsappChannel: "https://whatsapp.com/channel/0029VbETI0JEgGfJfj5eqq2J",
  email: "info@hiyaa.org",
  hours: "Mon–Sat, 10 am – 6 pm", // confirmed
  hoursSchema: "Mo-Sa 10:00-18:00",
  clinic: {
    name: "Hiyaa Heart Foundation Clinic",
    street: "Chambers Mall, Sector E",
    locality: "East Kolkata Township",
    city: "Kolkata",
    region: "West Bengal",
    postcode: "700107",
    country: "IN",
    maps: "https://www.google.com/maps/search/?api=1&query=Chambers+Mall+Sector+E+East+Kolkata+Township+Kolkata+700107",
  },
  // Surgery takes place at a partner hospital; Dr Sardar asked not to name it on the site.
} as const;

export const nav = [
  { href: "/keyhole-heart-surgery/", label: "Keyhole surgery" },
  { href: "/procedures/", label: "Procedures" },
  { href: "/team/", label: "Our team" },
  { href: "/your-journey/", label: "Your journey" },
  { href: "/training/", label: "Training" },
  { href: "/international-patients/", label: "International" },
  { href: "/contact/", label: "Contact" },
] as const;

export type Procedure = {
  slug: string;
  name: string;
  short: string;
  what: string;
  keyhole: string;
  robotic: boolean;
};

export const procedures: Procedure[] = [
  {
    slug: "mitral-valve",
    name: "Mitral valve repair and replacement",
    short: "Repairing or replacing a leaking or narrowed mitral valve through a small opening on the right side of the chest.",
    what: "The mitral valve controls blood flow between the left chambers of the heart. When it leaks (regurgitation) or narrows (stenosis), the heart has to work harder, causing breathlessness and tiredness.",
    keyhole: "We reach the valve through a 2–3 cm incision between the ribs on the right side, guided by a 3-D camera. Wherever possible we repair your own valve; when it cannot be repaired, we replace it.",
    robotic: true,
  },
  {
    slug: "aortic-valve",
    name: "Aortic valve surgery",
    short: "Replacing a narrowed or leaking aortic valve without splitting the whole breastbone.",
    what: "The aortic valve lets blood leave the heart for the rest of the body. A narrowed or leaking aortic valve can cause chest pain, fainting or breathlessness.",
    keyhole: "The valve is replaced through a small incision, so the breastbone stays intact and the chest wall recovers sooner.",
    robotic: true,
  },
  {
    slug: "tecab",
    name: "Totally endoscopic coronary bypass (TECAB)",
    short: "Coronary artery bypass performed entirely through small ports, without opening the chest.",
    what: "Coronary artery disease narrows the arteries that feed the heart muscle. A bypass uses another blood vessel to carry blood around the blockage.",
    keyhole: "With robotic assistance, the bypass graft is prepared and joined through ports a few millimetres to centimetres wide. Suitability depends on which arteries are blocked.",
    robotic: true,
  },
  {
    slug: "tricuspid-valve",
    name: "Tricuspid valve repair",
    short: "Repairing the valve on the right side of the heart, alone or together with mitral surgery.",
    what: "A leaking tricuspid valve can cause swelling of the legs and abdomen and tiredness. It often occurs alongside mitral valve disease.",
    keyhole: "The tricuspid valve can be repaired through the same small right-sided incision, often in the same operation as mitral valve surgery.",
    robotic: true,
  },
  {
    slug: "asd-vsd",
    name: "ASD and VSD closure",
    short: "Closing a hole between the heart’s chambers through a keyhole approach.",
    what: "An atrial or ventricular septal defect is a hole in the wall between two chambers of the heart. Some are found only in adulthood.",
    keyhole: "Holes that are unsuitable for a catheter device can be closed surgically through a small incision, with a discreet scar.",
    robotic: true,
  },
  {
    slug: "cardiac-tumour",
    name: "Cardiac tumour removal",
    short: "Removing tumours such as atrial myxoma through a keyhole approach.",
    what: "Myxoma is the most common non-cancerous tumour of the heart. It can block blood flow or break off, so it is usually removed once found.",
    keyhole: "The tumour is removed through a small right-sided incision under 3-D camera vision.",
    robotic: true,
  },
];

export const faqs = [
  {
    q: "Is keyhole heart surgery suitable for everyone?",
    a: "No. Suitability depends on your heart condition, your scans and your general health. At your consultation Dr Sardar reviews your echo and other reports and explains whether a keyhole, robotic or conventional approach is safest for you.",
  },
  {
    q: "What is the difference between robotic and endoscopic surgery?",
    a: "Both are done through small openings between the ribs with a camera inside the chest. In endoscopic surgery the surgeon holds long, fine instruments; in robotic surgery the instruments are held by robotic arms that the surgeon controls from a console. Every robotic heart operation is endoscopic, but not every endoscopic operation needs a robot.",
  },
  {
    q: "Where will my consultation and surgery take place?",
    a: "Consultations, reviews of your reports and surgical planning take place at the Hiyaa clinic in Chambers Mall, East Kolkata Township. The operation itself and your hospital stay are at our partner hospital in Kolkata, which we explain in detail at your consultation.",
  },
  {
    q: "What should I bring to my first consultation?",
    a: "Please bring your echocardiogram (echo) report, angiography report or CD if you have had one, recent blood tests, a list of your current medicines and any discharge summaries from earlier hospital stays.",
  },
  {
    q: "How long will I stay in hospital?",
    a: "This depends on the operation and on how you recover. Smaller incisions generally mean less pain and an earlier discharge than conventional open surgery. Your team will give you an expected timeline before surgery.",
  },
  {
    q: "Can I get an opinion from abroad before travelling?",
    a: "Yes. Send your reports on WhatsApp and our team will arrange a review of your case and a cost estimate before you plan travel.",
  },
];
