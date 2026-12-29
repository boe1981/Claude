// Single source of truth for the organisation's details.
// All details confirmed by Dr Sardar on 2026-12-13.

export const site = {
  name: "Hiyaa Heart Foundation",
  short: "Hiyaa",
  descriptor: "Centre for Keyhole Heart Surgery",
  url: "https://hiyaa.org",
  signature: "Expert consultation. Keyhole surgery. Recovery with care.",
  phone: "+91 86972 67710",
  phoneHref: "tel:+918697267710",
  whatsapp: "https://wa.me/918697267710",
  whatsappChannel: "https://whatsapp.com/channel/0029VbETI0JEgGfJfj5eqq2J",
  youtube: "https://www.youtube.com/@DrSandipSardar",
  email: "info@hiyaa.org",
  hours: "Mon–Sat, 10 am – 6 pm", // confirmed
  hoursSchema: "Mo-Sa 10:00-18:00",
  clinic: {
    name: "Hiyaa Heart Foundation Clinic",
    street: "256 Rash Behari Avenue, Sector B",
    locality: "East Kolkata Township",
    city: "Kolkata",
    region: "West Bengal",
    postcode: "700107",
    country: "IN",
    maps: "https://www.google.com/maps?cid=8227022355913416196",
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
};

export const procedures: Procedure[] = [
  {
    slug: "mitral-valve",
    name: "Mitral valve repair and replacement",
    short: "Repairing or replacing a leaking or narrowed mitral valve through a small opening on the right side of the chest.",
    what: "The mitral valve controls blood flow between the left chambers of the heart. When it leaks (regurgitation) or narrows (stenosis), the heart has to work harder, causing breathlessness and tiredness.",
    keyhole: "We reach the valve through a 2–3 cm incision between the ribs on the right side, guided by a 3-D camera. Wherever possible we repair your own valve; when it cannot be repaired, we replace it.",
  },
  {
    slug: "aortic-valve",
    name: "Aortic valve surgery",
    short: "Replacing a narrowed or leaking aortic valve through a small cut between the ribs.",
    what: "The aortic valve lets blood leave the heart for the rest of the body. A narrowed or leaking aortic valve can cause chest pain, fainting or breathlessness.",
    keyhole: "The valve is replaced through a small incision, so the breastbone stays intact and the chest wall recovers sooner.",
  },
  {
    slug: "tecab",
    name: "Keyhole bypass surgery",
    short: "Coronary artery bypass done entirely through small cuts, without opening the chest.",
    what: "Coronary artery disease narrows the arteries that feed the heart muscle. A bypass uses another blood vessel to carry blood around the blockage.",
    keyhole: "The surgeon prepares and joins the bypass graft through a few 5 mm cuts and one 3 cm cut between the ribs, guided by a camera, with or without a robot. Several blocked arteries can be treated in one operation. Suitability depends on which arteries are blocked.",
  },
  {
    slug: "tricuspid-valve",
    name: "Tricuspid valve repair and replacement",
    short: "Repairing the valve on the right side of the heart, alone or together with mitral surgery.",
    what: "A leaking tricuspid valve can cause swelling of the legs and abdomen and tiredness. It often occurs alongside mitral valve disease.",
    keyhole: "The tricuspid valve can be repaired or replaced through a small right-sided incision, either alone or in the same operation as mitral valve surgery.",
  },
  {
    slug: "asd-vsd",
    name: "ASD and VSD closure",
    short: "Closing a hole between the heart’s chambers through a keyhole approach.",
    what: "An atrial or ventricular septal defect is a hole in the wall between two chambers of the heart. Some are found only in adulthood.",
    keyhole: "Holes that are unsuitable for a catheter device can be closed surgically through a small incision, with a discreet scar.",
  },
  {
    slug: "cardiac-tumour",
    name: "Left atrial myxoma and heart tumour removal",
    short: "Removing a myxoma or other growth inside the heart through a small cut.",
    what: "Myxoma is the most common non-cancerous tumour of the heart. It can block blood flow or break off, so it is usually removed once found.",
    keyhole: "The tumour is removed through a small right-sided incision under 3-D camera vision.",
  },
  {
    slug: "hocm",
    name: "HOCM surgery (septal myectomy)",
    short: "Removing thickened heart muscle that blocks the blood leaving the heart.",
    what: "In hypertrophic obstructive cardiomyopathy (HOCM), the wall between the lower chambers is too thick and blocks blood leaving the heart. It can cause breathlessness, chest pain and fainting.",
    keyhole: "When medicines are not enough, the extra muscle is removed through a small cut between the ribs, guided by a camera.",
  },
  {
    slug: "thoracic",
    name: "Keyhole thoracic surgery",
    short: "Operations on the lungs and the space around them, through small cuts with a camera.",
    what: "Problems such as a collapsed lung, infected fluid around the lung or a growth that is not cancer sometimes need an operation for diagnosis or treatment.",
    keyhole: "The surgeon works through small cuts between the ribs with a camera. Doctors call this VATS. The heart-lung machine is not normally needed.",
  },
];

export const faqs = [
  {
    q: "Is keyhole heart surgery suitable for everyone?",
    a: "No. Suitability depends on your heart condition, your scans and your general health. At your consultation Dr Sardar reviews your echo and other reports and explains whether keyhole or conventional surgery is safest for you.",
  },
  {
    q: "Is a robot used in keyhole heart surgery?",
    a: "Sometimes. All keyhole heart surgery is done through small cuts between the ribs, with a camera inside the chest. In some operations the surgeon holds long, fine instruments, which doctors call endoscopic surgery. In others a robot holds the instruments, which is called robotic surgery. The surgeon controls the robot at all times.",
  },
  {
    q: "Where will my consultation and surgery take place?",
    a: "Consultations, reviews of your reports and surgical planning take place at the Hiyaa clinic in East Kolkata Township. The operation itself and your hospital stay are at our partner hospital in Kolkata, which we explain in detail at your consultation.",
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
