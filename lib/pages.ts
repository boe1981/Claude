// Content for the individual procedure pages (/procedures/<path>/).
// Medical wording must be checked by Dr Sardar before it is published.
// After Dr Sardar has checked a page, set `reviewed` to the date (YYYY-MM-DD): the page then
// shows "Medically reviewed by Dr Sandip Sardar" with that date.

export type Source = { label: string; href: string };

export type ProcedurePage = {
  path: string;
  /** slug of the matching entry in `procedures` (lib/site.ts) */
  slug: string;
  crumb: string;
  metaTitle: string;
  metaDescription: string;
  schemaName: string;
  schemaBody: string;
  h1: string;
  lead: string;
  image: string;
  alt: string;
  /** true when the picture shows the condition itself, so it must be seen clearly */
  imagePanel?: boolean;
  /** short caption under the hero picture; required for AI-made pictures (NMC advertising rules) */
  imageNote?: string;
  /** replaces the keyhole heart surgery explanation on pages that are not about the heart */
  explain?: string;
  condition: { title: string; paras: string[]; symptoms: string[]; note: string };
  when: { title: string; intro: string; points: string[]; after: string };
  options: { title: string; lead: string; items: { t: string; d: string }[] };
  approach: { title: string; paras: string[]; image: string; alt: string; notFor: string[] };
  risks: { title: string; intro: string; points: string[]; after: string };
  recovery: { title: string; steps: { t: string; d: string }[]; after: string };
  cost: string[];
  faqs: { q: string; a: string }[];
  sources: Source[];
  reviewed: string | null;
};

/** The one place on these pages that explains the technical terms. Elsewhere, say "keyhole". */
export const keyholeExplained =
  "Keyhole heart surgery is done through small cuts between the ribs, with a camera showing the inside of the chest. Doctors call this endoscopic surgery. When the surgeon also uses a robot to move the instruments, it is called robotic surgery. The surgeon controls the robot at all times.";

const costFactors = [
  "The type of operation, and whether a robot is used",
  "Any valve, ring or other implant you need",
  "Your general health and any extra tests or treatment",
];

export const procedurePages: ProcedurePage[] = [
  {
    path: "mitral-valve-surgery",
    slug: "mitral-valve",
    crumb: "Mitral valve surgery",
    metaTitle: "Mitral Valve Surgery in Kolkata: Repair and Replacement",
    metaDescription: "Keyhole mitral valve repair and replacement in Kolkata with Dr Sandip Sardar: when surgery is needed, repair or replacement, risks, recovery and cost factors.",
    schemaName: "Mitral valve repair and replacement",
    schemaBody: "Mitral valve",
    h1: "Mitral valve surgery",
    lead: "Repair or replacement of a leaking or narrowed mitral valve, through a small opening on the right side of the chest when that is suitable for you.",
    image: "/images/condition-mitral-valve.webp",
    alt: "Illustration of a heart cut open, with a close view of a mitral valve thickened by calcium",
    imagePanel: true,
    imageNote: "Illustration made with AI",
    condition: {
      title: "What goes wrong with the mitral valve",
      paras: [
        "The mitral valve sits between the two chambers on the left side of the heart. It opens to let blood through and closes to stop it flowing back.",
        "When the valve does not close properly, blood leaks backwards. This is mitral regurgitation, and it is often caused by a floppy valve (prolapse) or by a weak, enlarged heart. When the valve becomes stiff and narrow, blood cannot pass easily. This is mitral stenosis, and its usual cause is rheumatic fever earlier in life.",
      ],
      symptoms: ["Breathlessness on effort or when lying flat", "Tiredness", "Palpitations or an irregular heartbeat", "Swollen ankles or legs"],
      note: "Some people with a severe leak feel well for years, so regular echo scans matter even without symptoms.",
    },
    when: {
      title: "When surgery is advised",
      intro: "A mild leak or mild narrowing usually needs only regular check-ups. Surgery is considered when the valve problem is severe and one or more of these apply:",
      points: ["You have symptoms, such as breathlessness", "The heart is enlarging or its pumping is weakening", "You have developed atrial fibrillation, an irregular heart rhythm", "The pressure in the lung arteries has risen", "You need another heart operation at the same time"],
      after: "In selected people with a severe leak and no symptoms, early repair may be advised if the valve is very likely to be repairable and the risk of surgery is low.",
    },
    options: {
      title: "Repair, replacement or a catheter treatment",
      lead: "The right choice depends on why the valve has failed, your age, your other conditions and what matters to you.",
      items: [
        { t: "Valve repair", d: "The surgeon keeps your own valve and corrects it, often with new supporting cords and a ring. Repair is usually preferred for a leaking valve when a lasting result is likely, and it often avoids lifelong blood thinners." },
        { t: "Mechanical valve", d: "Very durable, so a second operation is less likely. You will need warfarin or a similar medicine, with regular INR blood tests, for life." },
        { t: "Tissue valve", d: "Made from animal tissue. Most people do not need lifelong warfarin because of the valve itself, but the valve wears out with time and may need to be replaced." },
        { t: "Treatment without surgery", d: "Some narrowed rheumatic valves can be opened with a balloon passed through a vein. A clip placed by catheter may help some people with a leak whose surgical risk is high. If this suits you better, we will say so." },
      ],
    },
    approach: {
      title: "How the keyhole operation is done",
      paras: [
        "You are asleep under general anaesthetic. The surgeon works through a 2–3 cm opening between the ribs on the right side, guided by a 3‑D camera, using long, fine instruments. The breastbone is not cut.",
        "A heart-lung machine, usually connected through blood vessels in the groin, does the work of your heart and lungs while the valve is treated. Before the operation ends, an ultrasound probe in the food pipe (TEE) checks how the valve is working.",
      ],
      image: "/images/keyhole-hands-wide.webp",
      alt: "Surgeons working with a camera and slim keyhole instruments",
      notFor: ["Poor heart function", "Poor lung function", "Peripheral arterial disease (narrowed leg or groin arteries)", "Earlier surgery on the right side of the chest", "Other heart problems that need treatment through the breastbone", "Heavy calcium around the valve"],
    },
    risks: {
      title: "Risks to understand before you decide",
      intro: "Mitral valve surgery is a major operation, whichever way it is done. Possible complications include:",
      points: ["Bleeding, sometimes needing a second operation or transfusion", "Stroke", "Irregular heartbeat, or the need for a pacemaker", "Infection, including infection of the valve", "Kidney or lung problems", "A leak that remains or returns, or a problem with the new valve", "Problems in the groin vessels used for the heart-lung machine", "Changing to open surgery during the operation, if that is safer", "Death"],
      after: "Your own risk depends on your age, heart function and other illnesses. We will discuss your personal risk with you before you give consent.",
    },
    recovery: {
      title: "Recovery after mitral valve surgery",
      steps: [
        { t: "In hospital", d: "You wake in intensive care, then move to a ward. Most people start sitting up and walking with help within the first few days." },
        { t: "First weeks at home", d: "Walk a little more each day. Tiredness is normal. Avoid heavy lifting until your surgeon says it is safe." },
        { t: "Around 4 weeks", d: "After keyhole surgery, many people are back to most normal activities. Ask us before you return to work or driving. Open surgery can take up to 12 weeks." },
        { t: "Long term", d: "You will need regular check-ups and echo scans, good dental care and advice about antibiotics before some dental treatment." },
      ],
      after: "These are typical times. Yours may be shorter or longer, depending on your condition.",
    },
    cost: costFactors,
    faqs: [
      { q: "Can my mitral valve be repaired instead of replaced?", a: "Many leaking valves can be repaired, especially when the cause is prolapse. Valves damaged by rheumatic fever are harder to repair and more often need replacing. A detailed echo, often a TEE, helps us judge this. The final decision is sometimes made during the operation." },
      { q: "Will I need blood thinners for life?", a: "With a mechanical valve, yes. After a repair or a tissue valve, they are often needed only for the first few months, unless you have another reason to take them, such as atrial fibrillation." },
      { q: "I am planning a pregnancy. Does that affect the choice of valve?", a: "Yes, so please tell us early. Warfarin can harm an unborn baby, and pregnancy with a mechanical valve carries extra risks. Repair or a tissue valve may be considered. Do not stop a blood thinner on your own; speak to your doctors first." },
      { q: "Is keyhole surgery better when a robot is used?", a: "Not always. The cuts are small either way, and the breastbone is not cut. A robot helps with some repairs. What matters more is a safe operation and a lasting result, so we choose the method that suits your valve." },
    ],
    sources: [
      { label: "European Society of Cardiology and EACTS: 2025 guidelines on valvular heart disease", href: "https://www.escardio.org/news/news-room/congress-news/2025-guidelines-valvular-heart-disease/" },
      { label: "British Heart Foundation: Valve heart surgery", href: "https://www.bhf.org.uk/informationsupport/treatments/valve-heart-surgery" },
      { label: "Mayo Clinic: Mitral valve repair and replacement", href: "https://www.mayoclinic.org/tests-procedures/mitral-valve-repair-mitral-valve-replacement/about/pac-20384958" },
    ],
    reviewed: null,
  },
  {
    path: "tricuspid-valve-surgery",
    slug: "tricuspid-valve",
    crumb: "Tricuspid valve surgery",
    metaTitle: "Tricuspid Valve Surgery in Kolkata: Repair and Replacement",
    metaDescription: "Keyhole tricuspid valve repair and replacement in Kolkata with Dr Sandip Sardar: when a leaking valve needs surgery, other options, risks, recovery and cost.",
    schemaName: "Tricuspid valve repair and replacement",
    schemaBody: "Tricuspid valve",
    h1: "Tricuspid valve surgery",
    lead: "Repair, or sometimes replacement, of a leaking tricuspid valve. It can be done alone or together with mitral valve surgery, through a small cut on the right side of the chest when that is suitable for you.",
    image: "/images/condition-tricuspid-valve-model.webp",
    alt: "Illustration of the heart cut open, with the tricuspid valve on the right side of the heart shown in red",
    imagePanel: true,
    imageNote: "The tricuspid valve is shown in red",
    condition: {
      title: "What goes wrong with the tricuspid valve",
      paras: [
        "The tricuspid valve sits between the two chambers on the right side of the heart. It lets blood move forward towards the lungs and closes to stop it flowing back.",
        "The usual problem is a leak, called tricuspid regurgitation. Often the valve itself is healthy, but the right side of the heart has stretched, so the flaps no longer meet. This can follow mitral valve disease, high pressure in the lungs or long-standing atrial fibrillation. Less often the valve is damaged directly, for example by rheumatic fever, infection or a pacemaker wire. Narrowing of the valve is uncommon.",
      ],
      symptoms: ["Swollen legs, ankles or abdomen", "Tiredness and weakness", "Breathlessness on effort", "A full or uncomfortable feeling under the right ribs", "Pulsing in the neck"],
      note: "Symptoms often come on slowly, and water tablets can hide them. If you have had a valve problem or a valve operation before, regular echo scans matter.",
    },
    when: {
      title: "When surgery is advised",
      intro: "A mild leak usually needs only regular check-ups. Surgery is considered when:",
      points: ["You need surgery on a valve on the left side of the heart and the tricuspid leak is severe", "You need surgery on a valve on the left side of the heart, the leak is moderate and the valve ring is stretched", "The leak is severe and causes symptoms", "The leak is severe and the right side of the heart is enlarging or weakening"],
      after: "Timing matters. If the right side of the heart has become very weak, or the pressure in the lungs is very high, surgery may carry too much risk. The heart team should review your scans together before a decision.",
    },
    options: {
      title: "Repair, replacement or other treatment",
      lead: "The right choice depends on the cause of the leak, how well the right side of your heart works and your other conditions.",
      items: [
        { t: "Medicines", d: "Water tablets reduce swelling, and treating atrial fibrillation or lung pressure can help. Medicines do not repair the valve." },
        { t: "Valve repair", d: "The surgeon keeps your own valve, usually by placing a ring that brings the stretched opening back to a better size. Repair is preferred whenever a good result is likely." },
        { t: "Valve replacement", d: "Used when the valve is too damaged to repair. A tissue valve is often preferred in this position, because blood clots are more likely on a mechanical valve here." },
        { t: "Treatment through a vein", d: "For some people whose surgical risk is high, the leak can be reduced with a clip or a new valve passed through a vein. If this may suit you better, we will say so." },
      ],
    },
    approach: {
      title: "How keyhole tricuspid surgery is done",
      paras: [
        "You are asleep under general anaesthetic. The surgeon works through a small cut between the ribs on the right side, guided by a camera. The breastbone is not cut. If the mitral valve also needs treatment, both valves can often be treated through the same cut.",
        "A heart-lung machine, usually connected through blood vessels in the groin, does the work of your heart and lungs. Before the operation ends, an ultrasound probe in the food pipe (TEE) checks how the valve is working.",
      ],
      image: "/images/keyhole-camera-blue.webp",
      alt: "Gloved hands guiding a keyhole camera and instruments",
      notFor: ["Poor heart function", "Poor lung function", "Peripheral arterial disease (narrowed leg or groin arteries)", "Earlier surgery on the right side of the chest", "Other heart problems that need treatment through the breastbone"],
    },
    risks: {
      title: "Risks to understand before you decide",
      intro: "Tricuspid valve surgery is a major operation, whichever way it is done. Possible complications include:",
      points: ["A slow heartbeat that needs a permanent pacemaker, because the heart’s electrical wiring runs close to this valve", "Weakness of the right side of the heart after surgery", "Bleeding, sometimes needing a second operation or transfusion", "Stroke or blood clots", "Infection, including infection of the valve", "Kidney, liver or lung problems", "A leak that remains or returns, or a problem with the new valve", "Problems in the groin vessels used for the heart-lung machine", "Changing to open surgery during the operation, if that is safer", "Death"],
      after: "Your own risk depends on how well the right side of your heart, your liver and your kidneys work. We will discuss your personal risk with you before you give consent.",
    },
    recovery: {
      title: "Recovery after tricuspid valve surgery",
      steps: [
        { t: "In hospital", d: "You wake in intensive care, then move to a ward. Your heart rhythm is watched closely in the first days." },
        { t: "First weeks at home", d: "Walk a little more each day and weigh yourself daily. Tell us if your weight or swelling goes up quickly. Avoid heavy lifting until your surgeon says it is safe." },
        { t: "Around 4 weeks", d: "After keyhole surgery, many people are back to most normal activities. Ask us before you return to work or driving. Open surgery can take up to 12 weeks." },
        { t: "Long term", d: "You will need regular check-ups and echo scans. Some people still need water tablets. Good dental care matters, and some people need antibiotics before dental treatment." },
      ],
      after: "These are typical times. Yours may be shorter or longer, depending on your condition.",
    },
    cost: ["Whether the valve is repaired or replaced, and the type of valve", "Whether another valve is treated in the same operation", "Whether a robot is used", "Your general health and any extra tests or treatment"],
    faqs: [
      { q: "Why repair the tricuspid valve during mitral surgery?", a: "A tricuspid leak does not always go away after the mitral valve is treated, and a second heart operation later carries more risk. When the leak is severe, treating both together is recommended. When it is moderate, we weigh the benefit against the higher chance of needing a pacemaker." },
      { q: "Will I need blood thinners for life?", a: "With a mechanical valve, yes. After a repair or a tissue valve, they are often needed only for the first few months, unless you have another reason to take them, such as atrial fibrillation." },
      { q: "I have a pacemaker wire through the valve. Can it still be treated?", a: "Often, yes. The wire may need to be moved or replaced during the operation. Please bring your pacemaker card and your latest device check." },
      { q: "Will my swelling go away?", a: "It often improves as the leak is reduced, but not always fully. The result depends on how well the right side of the heart recovers." },
    ],
    sources: [
      { label: "European Society of Cardiology and EACTS: 2025 guidelines on valvular heart disease", href: "https://www.escardio.org/news/news-room/congress-news/2025-guidelines-valvular-heart-disease/" },
      { label: "Cleveland Clinic: Tricuspid valve surgery", href: "https://my.clevelandclinic.org/health/treatments/17579-tricuspid-valve-surgery" },
      { label: "Endoscopic minimally invasive tricuspid valve repair (review)", href: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11385624/" },
    ],
    reviewed: null,
  },
  {
    path: "bypass-surgery",
    slug: "tecab",
    crumb: "Bypass surgery",
    metaTitle: "Heart Bypass Surgery (CABG) in Kolkata, Including Keyhole",
    metaDescription: "Heart bypass surgery in Kolkata with Dr Sandip Sardar: when a bypass is advised over stents, who suits keyhole bypass, risks, recovery and cost factors.",
    schemaName: "Coronary artery bypass surgery",
    schemaBody: "Coronary arteries",
    h1: "Heart bypass surgery",
    lead: "Bypass surgery brings blood to the heart muscle around a blocked artery. For some patients it can be done through small cuts, without opening the chest.",
    image: "/images/condition-blocked-artery.webp",
    alt: "Illustration of an artery narrowed by yellow fatty deposits, with less room for blood to pass",
    imagePanel: true,
    condition: {
      title: "Why a bypass may be needed",
      paras: [
        "The coronary arteries supply the heart muscle with blood. In coronary artery disease, fatty deposits narrow them, so the heart does not get enough oxygen when it works harder.",
        "In bypass surgery, also called CABG, the surgeon uses a healthy blood vessel from your chest, arm or leg to carry blood past the blockage. The blocked artery itself is left in place.",
      ],
      symptoms: ["Tightness, pressure or pain in the chest on effort", "Pain spreading to the arm, neck, jaw or back", "Breathlessness", "Unusual tiredness on effort"],
      note: "Chest pain that comes on at rest or lasts more than a few minutes can be a heart attack. Call 112 or 108, or go to the nearest emergency department. Do not wait for an appointment or a WhatsApp reply.",
    },
    when: {
      title: "When a bypass is advised",
      intro: "Many people with coronary artery disease do well with medicines or stents. A bypass is more likely to be the better option when:",
      points: ["The main left coronary artery is significantly narrowed", "Several arteries are blocked, especially if you have diabetes", "The heart’s pumping is weak and several arteries are blocked", "The blockages are too long or complex for stents", "Symptoms continue in spite of medicines or earlier stents"],
      after: "The decision is best made by a surgeon and a cardiologist looking at your angiogram together.",
    },
    options: {
      title: "The ways to restore blood flow",
      lead: "We offer keyhole, small-incision and conventional bypass, and bypass combined with stents. Your angiogram and general health decide which suits you.",
      items: [
        { t: "Keyhole bypass", d: "The whole operation is done through a few 5 mm cuts and one 3 cm cut between the ribs, guided by a camera, with or without a robot. Several blocked arteries can be treated in one operation. Dr Sardar prefers this approach for suitable patients. You may see it called endoscopic bypass, Endo-CABG or TECAB." },
        { t: "Small-incision bypass (MIDCAB)", d: "The surgeon joins the graft while looking directly through a longer cut between the ribs on the left side. It is mostly used for the artery at the front of the heart, and may suit some patients better than keyhole bypass." },
        { t: "Conventional bypass", d: "The surgeon opens the breastbone and can reach every artery. It can be the safer choice when the blockages are hard to reach, and in most emergencies." },
        { t: "Keyhole bypass with stents", d: "A keyhole bypass to the front artery is combined with stents to other arteries. This needs careful planning between surgeon and cardiologist. Doctors call it hybrid treatment." },
        { t: "Stents or medicines", d: "When the disease is limited, stents or medicines alone may be enough. If that is the better choice for you, we will say so." },
      ],
    },
    approach: {
      title: "How keyhole bypass is done",
      paras: [
        "You are asleep under general anaesthetic. The surgeon makes a few 5 mm cuts for the camera and fine instruments, and one 3 cm cut to work through. Watching the camera view, the surgeon uses these to free an artery from the inside of the chest wall and join it to the coronary artery beyond the blockage.",
        "A heart-lung machine, usually connected through blood vessels in the groin, does the work of your heart and lungs in most patients. In some, the bypass can be done while the heart is beating. The breastbone is not cut.",
      ],
      image: "/images/robotic-operation-team.webp",
      alt: "Surgical team around a patient during a robot-assisted operation",
      notFor: ["Poor heart function", "Poor lung function", "Peripheral arterial disease (narrowed leg or groin arteries)", "Blocked arteries that cannot be reached safely through small cuts", "Coronary arteries that are very small, calcified or deep in the muscle", "An emergency or an unstable condition", "Earlier chest surgery"],
    },
    risks: {
      title: "Risks to understand before you decide",
      intro: "Bypass is a major operation, whichever way it is done. Possible complications include:",
      points: ["Bleeding, sometimes needing a second operation or transfusion", "Heart attack or stroke", "Irregular heartbeat, most often atrial fibrillation", "Infection of the wound or chest, which is more likely with diabetes or obesity", "Kidney or lung problems", "Problems in the blood vessels used for the heart-lung machine", "Memory or concentration problems, which usually improve", "A graft that narrows or blocks, early or years later", "Changing to open surgery during a keyhole operation, if that is safer", "Death"],
      after: "Your own risk depends on your heart function, age and other illnesses. We will discuss your personal risk with you before you give consent.",
    },
    recovery: {
      title: "Recovery after bypass surgery",
      steps: [
        { t: "In hospital", d: "You wake in intensive care, then move to a ward. The team helps you breathe deeply, cough and start walking early." },
        { t: "After keyhole bypass", d: "Because no bone has to heal, many people are back to most normal activities around 4 weeks. Ask before you drive or lift anything heavy." },
        { t: "After open bypass", d: "The breastbone takes about 6 to 12 weeks to heal. Expect to avoid driving for at least 4 to 6 weeks, and heavy lifting for longer." },
        { t: "Long term", d: "A bypass does not cure the disease that blocked the artery. Medicines, stopping tobacco, diet, exercise and control of diabetes and blood pressure protect your grafts." },
      ],
      after: "These are typical times. Yours may be shorter or longer, depending on your condition.",
    },
    cost: ["Whether the operation is open, keyhole or combined with stents", "Whether a robot is used", "Your general health and any extra tests or treatment"],
    faqs: [
      { q: "Is a bypass better than a stent?", a: "It depends on your arteries. When several arteries or the main left artery are diseased, particularly with diabetes, a bypass often gives a longer-lasting result. For one or two simple blockages, a stent or medicines may be enough." },
      { q: "Can three blocked arteries be treated by keyhole surgery?", a: "Yes, in suitable patients. Several arteries can be bypassed in one keyhole operation. In other patients, conventional surgery or a keyhole bypass combined with stents is safer or more complete. We need to see your angiogram to answer this for you." },
      { q: "What is the difference between keyhole bypass and MIDCAB?", a: "Both leave the breastbone whole. In keyhole bypass the surgeon works through 5 mm cuts and one 3 cm cut while watching a camera view. In MIDCAB the surgeon joins the graft through a longer cut, looking at the heart directly. Studies so far do not settle which gives better results, so the choice depends on your arteries and your health." },
      { q: "How long does a bypass last?", a: "It varies. Grafts made from the chest wall artery generally last longer than vein grafts from the leg. Not smoking and taking your medicines help both kinds." },
      { q: "What should I send for a first opinion?", a: "Your angiogram, ideally the video on a CD or a link and not only the report, with your echo report, recent blood tests and a list of medicines." },
    ],
    sources: [
      { label: "ACC, AHA and SCAI: 2021 guideline for coronary artery revascularization, key takeaways", href: "https://www.acc.org/latest-in-cardiology/articles/2022/10/31/13/02/key-takeaways-from-the-2021-coronary-revascularization-guidelines" },
      { label: "MedlinePlus: Heart bypass surgery, minimally invasive", href: "https://medlineplus.gov/ency/article/007012.htm" },
      { label: "MedlinePlus: Going home after heart bypass surgery", href: "https://medlineplus.gov/ency/patientinstructions/000102.htm" },
      { label: "Cleveland Clinic: Totally endoscopic bypass in suitable patients", href: "https://consultqd.clevelandclinic.org/the-case-for-tecab-in-qualifying-coronary-revascularization-patients" },
      { label: "Journal of Cardiothoracic Surgery, 2022: Endoscopic bypass alone or combined with stents", href: "https://link.springer.com/article/10.1186/s13019-022-01840-8" },
      { label: "Annals of Cardiothoracic Surgery: Review of two decades of robotic bypass results", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11327407/" },
    ],
    reviewed: null,
  },
  {
    path: "asd-closure",
    slug: "asd-vsd",
    crumb: "ASD closure",
    metaTitle: "ASD Closure in Kolkata: Keyhole Surgery for a Hole in the Heart",
    metaDescription: "ASD closure in Kolkata with Dr Sandip Sardar: when a hole in the heart needs closing, device or keyhole surgery, risks, recovery and cost factors.",
    schemaName: "Atrial septal defect (ASD) closure",
    schemaBody: "Atrial septum",
    h1: "ASD closure",
    lead: "An atrial septal defect (ASD) is a hole between the two upper chambers of the heart. When an adult needs surgery for it, it can often be closed through a small opening between the ribs.",
    image: "/images/condition-asd-hole.webp",
    alt: "Illustration of the heart cut open, with a circle marking a hole in the wall between the two upper chambers",
    imagePanel: true,
    imageNote: "The circle marks the hole (ASD). Illustration made with AI.",
    condition: {
      title: "What an ASD does to the heart",
      paras: [
        "An ASD is present from birth, but it may cause no trouble for years and is sometimes found only in adulthood. Blood passes through the hole from the left side of the heart to the right, so the right side and the lungs receive too much blood.",
        "Over many years a large hole can enlarge the right side of the heart, disturb the heart rhythm and raise the pressure in the lungs. Less often, a blood clot can cross the hole and cause a stroke.",
      ],
      symptoms: ["Breathlessness on effort", "Tiredness", "Palpitations", "Often no symptoms, only a murmur or an abnormal echo"],
      note: "ASDs differ by where the hole is. The most common, secundum, is in the middle of the wall. Primum and sinus venosus defects are near the edges and can involve a valve or the lung veins.",
    },
    when: {
      title: "When closure is advised",
      intro: "A small hole that does not strain the heart may need only check-ups. Closure is usually considered when:",
      points: ["The right side of the heart is enlarged because of the hole", "You have symptoms caused by the hole", "A stroke is thought to have been caused by a clot crossing the hole", "You need another heart operation, such as valve repair"],
      after: "The pressure in the lungs must be checked first. If it is very high, closing the hole can do harm, and other treatment is needed.",
    },
    options: {
      title: "Catheter device or surgery",
      lead: "Many ASDs do not need an operation. We will tell you which group yours falls into.",
      items: [
        { t: "Closure with a device", d: "A cardiologist passes a folded device through a vein in the groin and opens it across the hole. This is usually the first choice for a secundum ASD of suitable size with enough rim around it." },
        { t: "Keyhole surgery", d: "Used when a device will not fit securely, for example when the hole is very large or has too little rim. The hole is closed with stitches or a patch through a small opening on the right side." },
        { t: "Primum and sinus venosus ASD", d: "These generally need surgery, not a standard ASD device. A valve repair or redirection of a lung vein may be needed in the same operation. We close both types by keyhole surgery in suitable patients." },
        { t: "Regular check-ups", d: "A small ASD with a normal-sized heart can often be watched with echo scans." },
      ],
    },
    approach: {
      title: "How keyhole ASD closure is done",
      paras: [
        "You are asleep under general anaesthetic. The surgeon works through a 2–3 cm opening between the ribs on the right side, guided by a 3‑D camera, using long, fine instruments. The breastbone is not cut.",
        "A heart-lung machine, usually connected through blood vessels in the groin, supports you while the hole is closed. An ultrasound probe in the food pipe (TEE) then checks that the closure is complete.",
      ],
      image: "/images/keyhole-ports-glow.webp",
      alt: "Surgeons working through small keyhole ports",
      notFor: ["Poor heart function", "Poor lung function", "Peripheral arterial disease (narrowed leg or groin arteries)", "Earlier surgery on the right side of the chest", "Other heart defects that need treatment through the breastbone", "Very high pressure in the lung arteries"],
    },
    risks: {
      title: "Risks to understand before you decide",
      intro: "Surgical ASD closure is generally a lower-risk heart operation, but it is still heart surgery. Possible complications include:",
      points: ["Bleeding, sometimes needing a second operation or transfusion", "Irregular heartbeat or, rarely, the need for a pacemaker", "Fluid around the heart or lungs", "Stroke", "Infection", "A small leak that remains around the patch", "Problems in the groin vessels used for the heart-lung machine", "Changing to open surgery during the operation, if that is safer", "Death, which is rare"],
      after: "Your own risk depends on your age, lung pressure and other illnesses. We will discuss your personal risk with you before you give consent.",
    },
    recovery: {
      title: "Recovery after ASD closure",
      steps: [
        { t: "In hospital", d: "You wake in intensive care, then move to a ward. Most people start walking with help within the first few days." },
        { t: "First weeks at home", d: "Walk a little more each day. Avoid heavy lifting until your surgeon says it is safe." },
        { t: "Around 4 weeks", d: "After keyhole surgery, many people are back to most normal activities. Open surgery can take up to 12 weeks." },
        { t: "First 6 months and after", d: "You may need antibiotics before some dental treatment for the first 6 months. Follow-up echo scans check the closure and the heart’s size." },
      ],
      after: "These are typical times. Yours may be shorter or longer, depending on your condition.",
    },
    cost: ["The type of ASD, and whether a valve or vein also needs repair", "Whether a robot is used", "Your general health and any extra tests or treatment"],
    faqs: [
      { q: "Do I need surgery, or can a device close my ASD?", a: "It depends on the type and size of the hole and the rim around it. Many secundum ASDs can be closed with a device. A TEE is often needed to be certain. If a device suits you better, we will advise you to see a cardiologist for it." },
      { q: "I feel well. Why close the hole?", a: "If the right side of the heart is already enlarged, closing the hole can prevent later rhythm problems, breathlessness and raised lung pressure. If the heart is not strained, watching it may be reasonable." },
      { q: "Can I become pregnant with an ASD?", a: "Many women with an ASD have a safe pregnancy, but it should be assessed beforehand. With very high lung pressure, pregnancy is dangerous. Please speak to a heart specialist before you plan a pregnancy." },
      { q: "Do you treat children with an ASD?", a: "No. Dr Sardar operates on adults. A child with an ASD should be seen by a children’s heart specialist." },
      { q: "Will the hole come back?", a: "This is uncommon. A small leak can remain at the edge of the patch, and it often needs no treatment. Your follow-up echo checks for this." },
    ],
    sources: [
      { label: "European Society of Cardiology: 2020 guidelines on adult congenital heart disease", href: "https://pubmed.ncbi.nlm.nih.gov/32860028/" },
      { label: "MSD Manual: Atrial septal defect", href: "https://www.msdmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/atrial-septal-defect-asd" },
      { label: "British Heart Foundation: Valve heart surgery (recovery after open surgery)", href: "https://www.bhf.org.uk/informationsupport/treatments/valve-heart-surgery" },
    ],
    reviewed: null,
  },
  {
    path: "aortic-valve-surgery",
    slug: "aortic-valve",
    crumb: "Aortic valve surgery",
    metaTitle: "Aortic Valve Surgery in Kolkata: Keyhole Valve Replacement",
    metaDescription: "Aortic valve replacement in Kolkata with Dr Sandip Sardar: when surgery is needed, keyhole surgery or TAVI, valve choice, risks, recovery and cost factors.",
    schemaName: "Aortic valve replacement",
    schemaBody: "Aortic valve",
    h1: "Aortic valve surgery",
    lead: "Replacement of a narrowed or leaking aortic valve, through a small cut between the ribs when that is suitable for you.",
    image: "/images/condition-aortic-valve.webp",
    alt: "Illustration of an aortic valve with its three flaps, seen from above",
    imagePanel: true,
    imageNote: "Illustration made with AI",
    condition: {
      title: "What goes wrong with the aortic valve",
      paras: [
        "The aortic valve is the door between the heart and the main artery of the body. It opens with every beat to let blood out, then closes to stop it flowing back.",
        "When the valve becomes stiff and narrow, the heart must push much harder. This is aortic stenosis. It is usually caused by calcium building up with age, by a valve that has had two flaps instead of three since birth, or by rheumatic fever. When the valve does not close properly, blood leaks back into the heart. This is aortic regurgitation.",
      ],
      symptoms: ["Breathlessness on effort", "Tightness or pain in the chest", "Dizziness or fainting, especially on effort", "Tiredness"],
      note: "Fainting, chest pain or breathlessness with a narrowed aortic valve needs prompt assessment. Without treatment, the outlook worsens once symptoms begin.",
    },
    when: {
      title: "When treatment is advised",
      intro: "A mild problem usually needs only regular check-ups. Treatment is considered when the narrowing or leak is severe and one or more of these apply:",
      points: ["You have symptoms", "The heart’s pumping is weakening", "The heart is enlarging because of a leak", "An exercise test or other tests show the heart is under strain", "You need another heart operation at the same time"],
      after: "Some people with severe narrowing, no symptoms and a low surgical risk may be offered early treatment instead of waiting.",
    },
    options: {
      title: "Surgery, TAVI and the choice of valve",
      lead: "The right choice depends on your age, the shape of your valve, your arteries, your general health and what matters to you.",
      items: [
        { t: "Surgical valve replacement", d: "The surgeon removes the damaged valve and sews in a new one. European guidelines generally favour surgery for people under 70, and for many people with a two-flap valve." },
        { t: "TAVI", d: "A cardiologist places a new valve inside the old one, usually through an artery in the groin. It is generally preferred from about 70 years of age when the anatomy is suitable, and for people whose surgical risk is high." },
        { t: "Mechanical valve", d: "Very durable, so a second operation is less likely. You will need warfarin or a similar medicine, with regular INR blood tests, for life." },
        { t: "Tissue valve", d: "Made from animal tissue. Most people do not need lifelong warfarin because of the valve itself, but the valve wears out with time and may need another procedure." },
      ],
    },
    approach: {
      title: "How keyhole aortic valve replacement is done",
      paras: [
        "You are asleep under general anaesthetic. The surgeon works through a 2–3 cm cut between the ribs on the right side of the chest, guided by a camera. The breastbone is not cut.",
        "A heart-lung machine, usually connected through blood vessels in the groin, does the work of your heart and lungs while the valve is replaced. Before the operation ends, an ultrasound probe in the food pipe (TEE) checks the new valve.",
      ],
      image: "/images/robotic-console-surgeon.webp",
      alt: "Surgeon at the console of a surgical robot, with the robotic arms beside the operating table",
      notFor: ["Poor heart function", "Poor lung function", "Peripheral arterial disease (narrowed leg or groin arteries)", "A widened aorta that also needs an operation", "Earlier surgery on the right side of the chest", "Heavy calcium in the aorta"],
    },
    risks: {
      title: "Risks to understand before you decide",
      intro: "Aortic valve surgery is a major operation, whichever way it is done. Possible complications include:",
      points: ["Bleeding, sometimes needing a second operation or transfusion", "Stroke", "Irregular heartbeat, or the need for a pacemaker", "Infection, including infection of the new valve", "Kidney or lung problems", "A leak around the new valve, or a clot on it", "Problems in the groin vessels used for the heart-lung machine", "Changing to open surgery during the operation, if that is safer", "Death"],
      after: "Your own risk depends on your age, heart function and other illnesses. We will discuss your personal risk with you before you give consent.",
    },
    recovery: {
      title: "Recovery after aortic valve surgery",
      steps: [
        { t: "In hospital", d: "You wake in intensive care, then move to a ward. Most people start sitting up and walking with help within the first few days." },
        { t: "First weeks at home", d: "Walk a little more each day. Tiredness is normal. Avoid heavy lifting until your surgeon says it is safe." },
        { t: "Around 4 weeks", d: "After keyhole surgery, many people are back to most normal activities. Ask us before you return to work or driving. Open surgery can take up to 12 weeks." },
        { t: "Long term", d: "You will need regular check-ups and echo scans, good dental care, and antibiotics before some dental treatment." },
      ],
      after: "These are typical times. Yours may be shorter or longer, depending on your condition.",
    },
    cost: costFactors,
    faqs: [
      { q: "Should I have surgery or TAVI?", a: "It depends mainly on your age, your valve and your surgical risk. The decision is best made by a surgeon and a cardiologist together. If TAVI suits you better, we will say so." },
      { q: "Can my aortic valve be repaired?", a: "We replace the aortic valve and do not offer aortic valve repair. A narrowed valve almost always needs replacing. Some leaking valves can be repaired at centres that offer it, and we will tell you if that is worth considering." },
      { q: "Will I need blood thinners for life?", a: "With a mechanical valve, yes. With a tissue valve, they are often needed only for the first few months, unless you have another reason to take them, such as atrial fibrillation." },
      { q: "I am planning a pregnancy. Does that affect the choice of valve?", a: "Yes, so please tell us early. Warfarin can harm an unborn baby, and pregnancy with a mechanical valve carries extra risks. Do not stop a blood thinner on your own; speak to your doctors first." },
    ],
    sources: [
      { label: "European Society of Cardiology and EACTS: 2025 guidelines on valvular heart disease", href: "https://www.escardio.org/news/news-room/congress-news/2025-guidelines-valvular-heart-disease/" },
      { label: "European Medical Journal: The 2025 guidelines and the aortic valve", href: "https://www.emjreviews.com/cardiology/congress-review/congress-feature-esc-congress-update-on-esc-eacts-2025-valvular-heart-disease-guidelines/" },
      { label: "British Heart Foundation: Valve heart surgery", href: "https://www.bhf.org.uk/informationsupport/treatments/valve-heart-surgery" },
    ],
    reviewed: null,
  },
  {
    path: "hocm-surgery",
    slug: "hocm",
    crumb: "HOCM surgery",
    metaTitle: "HOCM Surgery in Kolkata: Septal Myectomy",
    metaDescription: "HOCM surgery (septal myectomy) in Kolkata with Dr Sandip Sardar: when thickened heart muscle needs an operation, other treatments, risks, recovery and cost.",
    schemaName: "Septal myectomy",
    schemaBody: "Interventricular septum",
    h1: "HOCM surgery",
    lead: "In HOCM, thickened heart muscle blocks the blood leaving the heart. An operation called septal myectomy removes the extra muscle when medicines are not enough.",
    image: "/images/condition-hocm.webp",
    alt: "Illustration comparing a normal heart, on the left, with a heart whose muscle is too thick, on the right",
    imagePanel: true,
    imageNote: "Left: normal heart. Right: thickened heart muscle (HOCM). Illustration made with AI.",
    condition: {
      title: "What HOCM does to the heart",
      paras: [
        "HOCM stands for hypertrophic obstructive cardiomyopathy. The wall between the two lower chambers of the heart (the septum) is too thick and narrows the path that blood takes to leave the heart.",
        "The narrowing can also pull on the mitral valve and make it leak. HOCM often runs in families, so close relatives are usually advised to have a heart check.",
      ],
      symptoms: ["Breathlessness on effort", "Chest pain or tightness", "Dizziness or fainting", "Palpitations"],
      note: "Fainting, or a sudden death at a young age in the family, should be assessed without delay by a heart specialist.",
    },
    when: {
      title: "When surgery is advised",
      intro: "Medicines come first for most people. Surgery is considered when the outflow is severely blocked and:",
      points: ["You still have symptoms in spite of medicines", "Medicines cause side effects you cannot tolerate", "You faint because of the blockage", "The mitral valve or another heart problem also needs surgery"],
      after: "The degree of blockage is measured by echo, at rest and often during exercise. An MRI scan may help plan the operation.",
    },
    options: {
      title: "The ways to treat HOCM",
      lead: "Treatment is chosen with a cardiologist who knows this condition.",
      items: [
        { t: "Medicines", d: "Beta-blockers are usually tried first, or other medicines such as verapamil. Newer medicines called myosin inhibitors may help some adults and need close heart monitoring." },
        { t: "Septal myectomy", d: "The surgeon removes the extra muscle to widen the path for blood. The mitral valve can be treated in the same operation if needed." },
        { t: "Alcohol septal ablation", d: "A cardiologist injects alcohol into a small heart artery through a catheter, so that part of the thick muscle shrinks. It may suit people for whom surgery is too risky." },
        { t: "Defibrillator (ICD)", d: "Surgery relieves the blockage but does not remove the risk of dangerous heart rhythms. Some people also need an ICD, and this is assessed separately." },
      ],
    },
    approach: {
      title: "How the keyhole operation is done",
      paras: [
        "You are asleep under general anaesthetic. The surgeon works through a small cut between the ribs on the right side, guided by a camera. The thick muscle is reached through the aortic valve or the mitral valve, whichever suits your heart best. The breastbone is not cut.",
        "A heart-lung machine, usually connected through blood vessels in the groin, does the work of your heart and lungs. Before the operation ends, an ultrasound probe in the food pipe (TEE) checks that the blockage has gone and the mitral valve is working.",
      ],
      image: "/images/keyhole-instruments-indigo.webp",
      alt: "Surgeons using long, slim keyhole instruments",
      notFor: ["Poor heart function", "Poor lung function", "Peripheral arterial disease (narrowed leg or groin arteries)", "Thick muscle in a place that is hard to reach safely through a small cut", "Earlier surgery on the right side of the chest"],
    },
    risks: {
      title: "Risks to understand before you decide",
      intro: "Septal myectomy is a major operation, whichever way it is done. Possible complications include:",
      points: ["Heart block, which may need a permanent pacemaker", "A hole in the septum, if too much muscle is removed", "Damage to a heart valve", "Blockage that remains or returns", "Bleeding, sometimes needing a second operation or transfusion", "Stroke or heart attack", "Irregular heartbeat", "Infection", "Changing to open surgery during the operation, if that is safer", "Death"],
      after: "Your own risk depends on your age, the shape of the muscle and other illnesses. We will discuss your personal risk with you before you give consent.",
    },
    recovery: {
      title: "Recovery after HOCM surgery",
      steps: [
        { t: "In hospital", d: "You wake in intensive care, where your heart rhythm is watched closely, then move to a ward. Most people walk with help within a day or two." },
        { t: "First weeks at home", d: "Walk a little more each day. Avoid heavy lifting until your surgeon says it is safe." },
        { t: "Around 4 weeks", d: "After keyhole surgery, many people are back to most normal activities. Open surgery can take up to 12 weeks." },
        { t: "Long term", d: "HOCM is a lifelong condition. You will still need a cardiologist, echo scans and advice about exercise, medicines and family checks." },
      ],
      after: "These are typical times. Yours may be shorter or longer, depending on your condition.",
    },
    cost: ["Whether the mitral valve also needs treatment", "Whether a pacemaker or ICD is needed", "Your general health and any extra tests or treatment"],
    faqs: [
      { q: "Does surgery cure HOCM?", a: "It relieves the blockage, and most people feel better. It does not change the inherited condition, so you will still need regular check-ups." },
      { q: "Should my family be tested?", a: "Parents, brothers, sisters and children are usually advised to have an ECG and echo. A cardiologist can advise on genetic testing." },
      { q: "Can I exercise with HOCM?", a: "Gentle to moderate exercise is good for most people with HOCM. Ask your cardiologist before you take up hard exercise or competitive sport." },
      { q: "Can I become pregnant with HOCM?", a: "Many women do, but it should be planned with a heart specialist. Some HOCM medicines, including mavacamten, can harm an unborn baby." },
    ],
    sources: [
      { label: "American College of Cardiology: 2024 guideline on hypertrophic cardiomyopathy, key points", href: "https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/05/06/15/12/2024-hypertrophic-cardiomyopathy-gl" },
      { label: "Johns Hopkins Medicine: Septal myectomy", href: "https://hopkinsmedicine.org/health/treatment-tests-and-therapies/septal-myectomy" },
      { label: "British Heart Foundation: Valve heart surgery (recovery after open surgery)", href: "https://www.bhf.org.uk/informationsupport/treatments/valve-heart-surgery" },
    ],
    reviewed: null,
  },
  {
    path: "atrial-myxoma-surgery",
    slug: "cardiac-tumour",
    crumb: "Left atrial myxoma surgery",
    metaTitle: "Left Atrial (LA) Myxoma Surgery in Kolkata",
    metaDescription: "LA myxoma surgery in Kolkata with Dr Sandip Sardar: why this heart tumour is removed, how keyhole surgery is done, risks, recovery, follow-up and cost factors.",
    schemaName: "Left atrial myxoma removal",
    schemaBody: "Left atrium",
    h1: "Left atrial myxoma surgery",
    lead: "A myxoma is a growth inside the heart that is not cancer. It is removed because it can block blood flow or cause a stroke.",
    image: "/images/condition-myxoma.webp",
    alt: "Illustration of a see-through heart with a rounded growth on a stalk inside it",
    imagePanel: true,
    imageNote: "Illustration made with AI",
    condition: {
      title: "What a left atrial (LA) myxoma is",
      paras: [
        "A myxoma is the most common tumour that starts in the heart. It is not cancer. Most grow in the left atrium, the upper left chamber, and hang from the wall between the two upper chambers.",
        "Because it is soft and moves with each heartbeat, it can block the mitral valve. Small pieces, or clots on its surface, can also break off and travel to the brain, limbs or other organs.",
      ],
      symptoms: ["Breathlessness, sometimes worse in one position", "Dizziness or fainting", "Fever, weight loss or tiredness without a clear cause", "A stroke, or sudden loss of blood flow to a limb"],
      note: "Sudden weakness of the face or an arm, or trouble speaking, can be a stroke. Call 112 or 108 at once.",
    },
    when: {
      title: "When surgery is advised",
      intro: "Medicines do not remove a myxoma. Once it is found, surgery is usually advised soon, even when there are no symptoms, because:",
      points: ["It can cause a stroke without warning", "It can suddenly block blood flow through the heart", "Removing it is the only way to confirm what it is"],
      after: "After a recent stroke, the timing of surgery needs careful discussion with a neurologist.",
    },
    options: {
      title: "What we need to know before surgery",
      lead: "An echo usually finds the growth. Other tests help to plan a safe operation.",
      items: [
        { t: "Echo and TEE", d: "These show the size of the growth, where it is attached and whether it affects a valve." },
        { t: "CT or MRI scan", d: "Sometimes needed to tell a myxoma from a blood clot or another kind of tumour." },
        { t: "Coronary angiogram", d: "May be advised, depending on your age and risk factors, to check the heart’s arteries before surgery." },
        { t: "Laboratory examination", d: "The growth is always sent to the laboratory after removal to confirm the diagnosis." },
      ],
    },
    approach: {
      title: "How the keyhole operation is done",
      paras: [
        "You are asleep under general anaesthetic. The surgeon works through a small cut between the ribs on the right side, guided by a 3‑D camera. The breastbone is not cut.",
        "A heart-lung machine, usually connected through blood vessels in the groin, does the work of your heart and lungs. The surgeon removes the whole growth with the piece of wall it is attached to, and closes any gap with stitches or a patch. An ultrasound probe in the food pipe (TEE) then checks the result.",
      ],
      image: "/images/keyhole-team-aqua.webp",
      alt: "Surgeons passing a keyhole instrument during an operation",
      notFor: ["Poor heart function", "Poor lung function", "Peripheral arterial disease (narrowed leg or groin arteries)", "A very large growth that cannot be removed safely in one piece through a small cut", "Earlier surgery on the right side of the chest"],
    },
    risks: {
      title: "Risks to understand before you decide",
      intro: "This is a heart operation, and it carries risks. Possible complications include:",
      points: ["Stroke, including from a piece of the growth breaking off", "Bleeding, sometimes needing a second operation or transfusion", "Irregular heartbeat, or the need for a pacemaker", "A small leak in the wall between the upper chambers", "Infection", "Kidney or lung problems", "Problems in the groin vessels used for the heart-lung machine", "Changing to open surgery during the operation, if that is safer", "Death"],
      after: "Your own risk depends on your age, the growth and other illnesses. We will discuss your personal risk with you before you give consent.",
    },
    recovery: {
      title: "Recovery after myxoma surgery",
      steps: [
        { t: "In hospital", d: "You wake in intensive care, then move to a ward. Most people start walking with help within the first few days." },
        { t: "First weeks at home", d: "Walk a little more each day. Avoid heavy lifting until your surgeon says it is safe." },
        { t: "Around 4 weeks", d: "After keyhole surgery, many people are back to most normal activities. Open surgery can take up to 12 weeks." },
        { t: "Long term", d: "You will need echo scans for some years, because a myxoma can occasionally return." },
      ],
      after: "These are typical times. Yours may be shorter or longer, depending on your condition.",
    },
    cost: ["Whether a valve or the heart wall also needs repair", "Your general health and any extra tests or treatment"],
    faqs: [
      { q: "Is a myxoma cancer?", a: "No. A myxoma is not cancer, but it can still be dangerous because of where it grows. The laboratory report after surgery confirms what the growth is." },
      { q: "Can I wait and watch it?", a: "Usually this is not advised, because a stroke or blockage can happen without warning. If surgery would be very risky for you, we will discuss the alternatives." },
      { q: "Can it come back?", a: "It is uncommon when the whole growth has been removed. It is more likely in a rare inherited condition called Carney complex, which is why follow-up scans matter." },
      { q: "Should my family be checked?", a: "Usually not. A check may be advised if you are young, have more than one myxoma, or someone in your family has had one." },
    ],
    sources: [
      { label: "Recurrent left atrial myxoma: the significance of active surveillance (medical journal case report and review)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9854205/" },
      { label: "Keyhole removal of a left atrial myxoma in Carney complex (medical journal case report)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11533553" },
      { label: "British Heart Foundation: Valve heart surgery (recovery after open surgery)", href: "https://www.bhf.org.uk/informationsupport/treatments/valve-heart-surgery" },
    ],
    reviewed: null,
  },
  {
    path: "keyhole-thoracic-surgery",
    slug: "thoracic",
    crumb: "Keyhole thoracic surgery",
    metaTitle: "Keyhole Thoracic (Chest) Surgery in Kolkata: VATS",
    metaDescription: "Keyhole thoracic surgery (VATS) in Kolkata with Dr Sandip Sardar: lung and chest conditions treated through small cuts, risks, recovery and cost factors.",
    schemaName: "Video-assisted thoracoscopic surgery (VATS)",
    schemaBody: "Chest",
    h1: "Keyhole thoracic surgery",
    lead: "Operations on the lungs and the space around them, done through small cuts between the ribs with a camera.",
    image: "/images/condition-lung-bulla.webp",
    alt: "Illustration of a keyhole stapler removing an air blister (bulla) from the surface of the lung",
    imagePanel: true,
    imageNote: "Illustration made with AI",
    explain: "Thoracic surgery means surgery inside the chest, other than on the heart. When it is done through small cuts with a camera, doctors call it VATS, short for video-assisted thoracoscopic surgery. When the surgeon also uses a robot to move the instruments, it is called robotic thoracic surgery, or RATS.",
    condition: {
      title: "What keyhole thoracic surgery can treat",
      paras: [
        "Many problems of the lungs, the lining around them and the centre of the chest can be examined or treated through small cuts.",
        "Common reasons include a collapsed lung that keeps coming back, large air pockets in the lung (bullae), fluid or infection around the lung, and a shadow on a scan that needs a tissue sample. Some growths that are not cancer, such as cysts or thymus growths in the centre of the chest, can be removed this way. So can the nerves that cause severe sweating of the hands.",
        "We do not operate for lung cancer or other chest cancers. If your tests suggest cancer, we will guide you to a cancer team.",
      ],
      symptoms: ["Breathlessness", "Chest pain, often worse on a deep breath", "A cough that does not settle", "Often no symptoms, only a finding on an X-ray or CT scan"],
      note: "Sudden chest pain with breathlessness, or coughing up blood, needs urgent care. Call 112 or 108, or go to the nearest emergency department.",
    },
    when: {
      title: "When surgery is advised",
      intro: "Many chest problems are treated with medicines or a simple drain. Surgery may be advised when:",
      points: ["A collapsed lung keeps leaking air or happens again", "Infected fluid around the lung does not clear with a drain and antibiotics", "Fluid around the lung keeps returning and the cause is not known", "A sample of the lung, its lining or a gland is needed for diagnosis", "A growth that is not cancer needs to be removed", "Severe sweating of the hands has not improved with other treatment"],
      after: "You will usually need a CT scan and breathing tests first. If cancer is suspected, you should see a cancer team first.",
    },
    options: {
      title: "The ways to treat chest problems",
      lead: "The least invasive treatment that solves the problem safely is usually best.",
      items: [
        { t: "Medicines or a chest drain", d: "A drain is a tube placed between the ribs to let out air or fluid. For many people this is enough." },
        { t: "Needle or bronchoscopy sample", d: "A sample can sometimes be taken with a needle guided by a scan, or with a camera passed down the windpipe, without an operation." },
        { t: "Keyhole surgery", d: "The surgeon works through one or more small cuts with a camera, with or without a robot. It usually causes less pain than open surgery." },
        { t: "Open surgery", d: "A longer cut between the ribs gives direct access. It is safer for some large growths, heavy scarring or bleeding." },
      ],
    },
    approach: {
      title: "How keyhole thoracic surgery is done",
      paras: [
        "You are asleep under general anaesthetic. The lung on the side of the operation is rested while the other lung does the breathing. The surgeon passes a camera and fine instruments through small cuts between the ribs.",
        "The operation can be done with or without a robot. In robotic surgery, the surgeon sits at a console and moves the instruments through robotic arms. The robot does not operate by itself. The surgeon controls it at all times. We will explain which option suits your operation and why.",
        "A heart-lung machine is not normally needed. One or two soft drains are left in the chest at the end, to let out air and fluid while the lung expands again.",
      ],
      image: "/images/lung-stapler.webp",
      alt: "Surgeon holding a stapler made for keyhole operations",
      notFor: ["Lungs too weak to manage on one lung during surgery", "Dense scarring from earlier surgery or infection", "A growth that is very large or involves major blood vessels", "Severe heart disease or a bleeding problem that has not been treated"],
    },
    risks: {
      title: "Risks to understand before you decide",
      intro: "Keyhole thoracic surgery is still surgery inside the chest. Possible complications include:",
      points: ["Air leaking from the lung for longer than expected", "Bleeding", "Chest or wound infection, including pneumonia", "Pain or numbness along the ribs, which can last", "Irregular heartbeat", "Damage to a nerve or nearby organ", "The problem returning", "More sweating in other parts of the body, after surgery for sweaty hands", "Changing to open surgery during the operation, if that is safer", "Blood clots in the legs or lungs", "Death, which is rare after smaller procedures"],
      after: "Your own risk depends on the operation, your lungs and other illnesses. We will discuss your personal risk with you before you give consent.",
    },
    recovery: {
      title: "Recovery after keyhole thoracic surgery",
      steps: [
        { t: "In hospital", d: "How long you stay depends on the operation. Drains come out when the lung has expanded and the leak has stopped." },
        { t: "First weeks at home", d: "Do your breathing exercises and walk every day. Avoid heavy lifting until your surgeon says it is safe." },
        { t: "Around 4 weeks", d: "Many people are back to most normal activities. Ask us before you return to work, and do not drive while taking strong painkillers." },
        { t: "Flying and smoking", d: "Do not fly or dive until your surgeon says it is safe, especially after a collapsed lung. Stopping smoking helps your lungs heal." },
      ],
      after: "These are typical times. Yours may be shorter or longer, depending on your condition.",
    },
    cost: ["The type of operation", "Whether a robot is used", "Special staplers or other single-use instruments", "Laboratory tests and any extra scans or treatment"],
    faqs: [
      { q: "Do you operate for lung cancer?", a: "No. We offer keyhole chest surgery for conditions that are not cancer. If a scan or biopsy shows cancer, we will explain the result and refer you to a cancer team." },
      { q: "Will my lung work normally afterwards?", a: "If no lung or only a small piece is removed, most people notice little change once they have healed. If a larger part is removed, breathing tests before surgery help us judge what to expect." },
      { q: "When will I get my biopsy result?", a: "It often takes several days, and special tests can take longer. We will arrange a visit to explain the result." },
      { q: "How big are the cuts?", a: "Usually one to three small cuts between the ribs. Robotic surgery may need one or two more. One may need to be a little longer if a piece of lung or a growth has to be taken out." },
      { q: "What should I bring?", a: "Your chest X-rays, your CT scan on a CD or a link, breathing test results, recent blood tests and a list of your medicines, including blood thinners." },
    ],
    sources: [
      { label: "Mayo Clinic: Video-assisted thoracoscopic surgery", href: "https://www.mayoclinic.org/tests-procedures/video-assisted-thoracic-surgery/about/pac-20384922" },
      { label: "University College London Hospitals: Keyhole surgery for air or fluid around the lung", href: "https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/thoracic-surgery-information-patients-having-vats-drainage-air-or-fluid-pleural-biopsies-and-talc-pleurodesis" },
    ],
    reviewed: null,
  },
];

/** Address for a procedure: its own page if it has one, otherwise its section on the hub. */
export const procedureHref = (slug: string) => {
  const page = procedurePages.find((p) => p.slug === slug);
  return page ? `/procedures/${page.path}/` : `/procedures/#${slug}`;
};

// Facts for /team/dr-sandip-sardar/. Leave a value empty until Dr Sardar has confirmed it;
// empty values are not shown on the page.
export const surgeon = {
  path: "/team/dr-sandip-sardar/",
  name: "Dr Sandip Sardar",
  role: "Consultant Cardiac Surgeon and Founder, Hiyaa Heart Foundation",
  degrees: "MBBS, MS, MCh",
  qualifications: ["MBBS, University of Calcutta, 2006", "MS, West Bengal University of Health Sciences, 2010", "MCh, West Bengal University of Health Sciences, 2013"] as string[],
  registration: "West Bengal Medical Council, Reg. No. 62131",
  languages: ["Bengali", "Hindi", "English"] as string[],
  experience: [
    "Consultant Cardiac Surgeon, Kolkata",
    "Founder, Hiyaa Heart Foundation",
    "Robotic cardiac surgery training and observership, National University Hospital, Singapore",
    "Former faculty, Medica Superspecialty Hospital, Kolkata (2013–2020)",
  ],
};
