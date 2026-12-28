export const SITE_CONFIG = {
  brandName: 'MTech Club Lagos',
  tagline: "Shaping Tomorrow's Innovators Today!",
  heroHeadline: "Shape Tomorrow's Innovators.",
  heroSubheadline:
    'Empowering Students with Practical Technology Skills for a Digital Future.',
  address: 'Horizon Hub, 49 Chivita Road, Ajao Estate, Lagos Nigeria',
  phoneDisplay: '07069710538',
  phoneHref: 'tel:+2347069710538',
  // Configurable international WhatsApp number (digits only, no leading +)
  whatsappNumber: '2347069710538',
  whatsappDefaultMessage:
    'Hello MTech Club Lagos, I would like to learn more about your technology programs and registration.',
  email: 'info@mtechclub.com.ng',
  emailHref: 'mailto:info@mtechclub.com.ng',
  adminEmailHint: 'wintradotvdare@gmail.com',
  socialLinks: [
    { label: 'Instagram', href: '#contact', ariaLabel: 'Instagram (update URL in site config)' },
    { label: 'LinkedIn', href: '#contact', ariaLabel: 'LinkedIn (update URL in site config)' },
    { label: 'YouTube', href: '#contact', ariaLabel: 'YouTube (update URL in site config)' },
    { label: 'X / Twitter', href: '#contact', ariaLabel: 'X / Twitter (update URL in site config)' },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Uploaded MTech Club Lagos media assets
export const ASSETS = {
  heroLabHiRes: '/assets/aistudio/mtech_Club_7d37bfb3.png',
  kitBlack: '/assets/aistudio/ChatGPT_Image_Sep_14__2026__02_08_33_PM_ea60e4a0.png',
  kitWhite: '/assets/aistudio/ChatGPT_Image_Sep_14__2026__02_08_53_PM_cb9cbb53.png',
  logoPhoto: '/assets/aistudio/Image_27-10-2026_at_3.14_PM_03abf0a0.jpeg',
  partnersBanner: '/assets/aistudio/Image_21-10-2026_at_10.53_AM_0d41d449.jpeg',
  heroLab: '/assets/aistudio/Image_24-09-2026_at_2.33_PM_d554ebd8.jpeg',
  aiLearning: '/assets/aistudio/Image_24-09-2026_at_2.33_PM__1__4529b4a1.jpeg',
  codingLab: '/assets/aistudio/Image_24-09-2026_at_2.34_PM_2babe56f.jpeg',
  roboticsLab: '/assets/aistudio/Image_24-09-2026_at_2.34_PM__1__147d4c23.jpeg',
  networkingLab: '/assets/aistudio/Image_24-09-2026_at_2.34_PM__2__403296da.jpeg',
  cybersecurityLab: '/assets/aistudio/Image_24-09-2026_at_2.35_PM_fb375792.jpeg',
  hardwareLab: '/assets/aistudio/Image_24-09-2026_at_2.35_PM__1__c5b2c342.jpeg',
  projectLearning: '/assets/aistudio/Image_24-09-2026_at_2.35_PM__2__c27b11a9.jpeg',
  femaleLeadership: '/assets/aistudio/Image_24-09-2026_at_2.35_PM_a33af6ff.jpeg',
  classroomSession: '/assets/aistudio/Image_24-09-2026_at_2.36_PM_dbc3c6af.jpeg',
  competitionStage: '/assets/aistudio/Image_24-09-2026_at_2.36_PM__1__aa9c3ce3.jpeg',
  graduationCert: '/assets/aistudio/Image_24-09-2026_at_2.36_PM__2__a7970d23.jpeg',
} as const;

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  captionTitle: string;
  captionMeta: string;
  cropBottomBanner: boolean;
  imageHeightPercent?: number;
  fit: 'cover' | 'contain';
  backdropClass: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'main-lab',
    src: ASSETS.heroLabHiRes,
    alt: 'MTech Club Lagos instructor mentoring students on laptops in the innovation lab with AI, coding, cybersecurity, networking, and robotics signage',
    captionTitle: 'MTech Club Lagos Innovation Lab',
    captionMeta: 'AI · Coding · Cybersecurity · Networking · Robotics',
    cropBottomBanner: false,
    fit: 'cover',
    backdropClass: 'bg-[#081020]',
  },
  {
    id: 'club-kit-black',
    src: ASSETS.kitBlack,
    alt: 'Official MTech Club Lagos black and lime-green team jersey and cap showcase',
    captionTitle: 'Official Black & Lime Team Kit',
    captionMeta: 'Same Vision · Same Team · MTech Club Lagos',
    cropBottomBanner: false,
    fit: 'contain',
    backdropClass: 'bg-[#0B1220]',
  },
  {
    id: 'club-kit-white',
    src: ASSETS.kitWhite,
    alt: 'Official MTech Club Lagos white and lime-green team jersey and cap showcase',
    captionTitle: 'Official White & Lime Team Kit',
    captionMeta: 'Excellence · Progress & Innovation · Future',
    cropBottomBanner: false,
    fit: 'contain',
    backdropClass: 'bg-[#D8DDE3]',
  },
  {
    id: 'lab-overview',
    src: ASSETS.heroLab,
    alt: 'Students collaborating with an instructor around laptops and a robotics kit at MTech Club Lagos',
    captionTitle: 'Hands-On Mentorship & Robotics',
    captionMeta: 'Learn · Innovate · Compete · Lead · Succeed',
    cropBottomBanner: true,
    imageHeightPercent: 123,
    fit: 'cover',
    backdropClass: 'bg-[#081020]',
  },
];

// Enums synced verbatim with firebase-blueprint.json and firestore.rules
export const STUDENT_LEVELS = [
  'Primary School',
  'Junior Secondary (JSS 1–3)',
  'Senior Secondary (SSS 1–3)',
  'Graduating Student',
  'University / Polytechnic',
  'School Administrator / Partner',
  'Parent / Guardian',
] as const;

export const PROGRAM_OPTIONS = [
  'Artificial Intelligence and Machine Learning',
  'Coding and Software Development',
  'Cybersecurity',
  'Networking and CCNA',
  'Robotics and Automation',
  'Computer Assembly and Hardware',
  'School / Institutional Partnership',
  'General Enquiry',
] as const;

export const INQUIRY_TYPES = [
  'Student Registration',
  'Parent Enquiry',
  'School Partnership',
  'General Enquiry',
] as const;

export const REGISTRATION_STATUSES = [
  'new',
  'contacted',
  'enrolled',
  'archived',
] as const;

export type StudentLevel = (typeof STUDENT_LEVELS)[number];
export type ProgramOption = (typeof PROGRAM_OPTIONS)[number];
export type InquiryType = (typeof INQUIRY_TYPES)[number];
export type RegistrationStatus = (typeof REGISTRATION_STATUSES)[number];

export interface ProgramItem {
  id: string;
  number: string;
  title: ProgramOption;
  shortTitle: string;
  category: string;
  summary: string;
  skills: string[];
  outcome: string;
  image: string;
  imageAlt: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'ai-ml',
    number: '01',
    title: 'Artificial Intelligence and Machine Learning',
    shortTitle: 'AI & Machine Learning',
    category: 'Data & Intelligence',
    summary:
      'Students move from core data concepts to building, evaluating, and demonstrating practical AI models with guided instructor sessions.',
    skills: ['Machine Learning Fundamentals', 'Neural Networks & Data Science', 'Responsible AI Applications'],
    outcome: 'A working AI mini-project presented during demo sessions.',
    image: ASSETS.aiLearning,
    imageAlt: 'Instructor teaching students artificial intelligence concepts on an interactive screen at MTech Club Lagos',
  },
  {
    id: 'coding-software',
    number: '02',
    title: 'Coding and Software Development',
    shortTitle: 'Coding & Software Dev',
    category: 'Software Engineering',
    summary:
      'Learners write clean, structured code in modern computer labs—progressing from algorithmic thinking to interactive web and software tools.',
    skills: ['Programming Logic & Problem Solving', 'Web & Application Building', 'Debugging & Team Collaboration'],
    outcome: 'Real software prototypes added to each student technology portfolio.',
    image: ASSETS.codingLab,
    imageAlt: 'Two MTech Club Lagos students collaborating on code at a laptop inside a modern lab',
  },
  {
    id: 'cybersecurity',
    number: '03',
    title: 'Cybersecurity',
    shortTitle: 'Cybersecurity',
    category: 'Digital Defense',
    summary:
      'Hands-on training built around the core discipline of digital protection: detect threats, prevent vulnerabilities, protect systems, and respond calmly.',
    skills: ['Threat Detection Basics', 'System & Network Protection', 'Incident Response Practice'],
    outcome: 'Practical security audit exercises in a controlled lab environment.',
    image: ASSETS.cybersecurityLab,
    imageAlt: 'Student analyzing digital security screens during a cybersecurity lab session',
  },
  {
    id: 'networking-ccna',
    number: '04',
    title: 'Networking and CCNA',
    shortTitle: 'Networking & CCNA',
    category: 'Infrastructure',
    summary:
      'Practical exposure to physical racks, routers, switches, and structured cabling so students learn how modern networks connect and stay secure.',
    skills: ['Router & Switch Configuration', 'Cabling & Topology Design', 'Network Security Fundamentals'],
    outcome: 'Hands-on mastery configuring multi-device lab networks.',
    image: ASSETS.networkingLab,
    imageAlt: 'Student working directly with network switches, routers, and patch cables in the CCNA lab',
  },
  {
    id: 'robotics-automation',
    number: '05',
    title: 'Robotics and Automation',
    shortTitle: 'Robotics & Automation',
    category: 'Engineering',
    summary:
      'Team-based engineering where students assemble hardware kits, integrate sensors, and program autonomous behaviors for live challenges.',
    skills: ['Mechanical Assembly', 'Sensor & Motor Control', 'Competition Prototyping'],
    outcome: 'Functional robotic builds tested in peer innovation challenges.',
    image: ASSETS.roboticsLab,
    imageAlt: 'Four students assembling and testing a robotic vehicle together at a lab table',
  },
  {
    id: 'computer-hardware',
    number: '06',
    title: 'Computer Assembly and Hardware',
    shortTitle: 'Computer Assembly',
    category: 'Systems & Hardware',
    summary:
      'Direct workbench experience inspecting internal components, assembling desktop systems safely, diagnosing faults, and upgrading hardware.',
    skills: ['Component Architecture', 'Safe PC Assembly & Cabling', 'Diagnostics & Hardware Upgrades'],
    outcome: 'Confidence building, troubleshooting, and maintaining desktop workstations.',
    image: ASSETS.hardwareLab,
    imageAlt: 'Student carefully installing hardware components inside an open desktop computer chassis',
  },
];

export interface ExperienceItem {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  cropBottomBanner?: boolean;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'classroom-guidance',
    label: 'Instructor Guidance',
    title: 'Structured lab mentorship that connects theory to practice',
    description:
      'Every module starts with clear, interactive explanations led by dedicated instructors who walk students through AI, coding, cybersecurity, networking, and robotics step by step.',
    image: ASSETS.heroLabHiRes,
    imageAlt: 'MTech Club Lagos instructor smiling and mentoring students working on laptops inside the main technology lab',
    cropBottomBanner: false,
  },
  {
    id: 'project-teamwork',
    label: 'Team Collaboration',
    title: 'Project-based learning from initial idea to working prototype',
    description:
      'Students work side by side in small engineering groups—building communication, design iteration, and hands-on problem-solving habits.',
    image: ASSETS.projectLearning,
    imageAlt: 'Group of students collaborating on a practical robotics project at MTech Club Lagos',
  },
  {
    id: 'girls-in-tech',
    label: 'Inclusive Leadership',
    title: 'Encouraging more young women to lead in science and technology',
    description:
      'Female instructors mentor students directly across coding, AI, and engineering labs, building visible confidence and technical leadership.',
    image: ASSETS.femaleLeadership,
    imageAlt: 'Female instructor guiding young women during a laptop lab session with More Girls in Tech wall graphic',
  },
];

export interface GraduationPillar {
  number: string;
  title: string;
  description: string;
}

export const GRADUATION_PILLARS: GraduationPillar[] = [
  {
    number: '01',
    title: 'Student Project Showcases',
    description:
      'Graduating learners present functional software, security, networking, AI, or robotics builds directly to parents, educators, and invited guests.',
  },
  {
    number: '02',
    title: 'Technology Portfolios',
    description:
      'Every cohort documents architecture decisions, lab builds, and finished prototypes in a structured portfolio ready for future applications.',
  },
  {
    number: '03',
    title: 'Practical Demonstrations',
    description:
      'Live walkthroughs replace passive theory—students wire systems, run code, and defend their engineering choices in real time.',
  },
  {
    number: '04',
    title: 'Innovation Competitions',
    description:
      'Peer team challenges sharpen presentation clarity, rapid troubleshooting, and creative engineering under friendly judging panels.',
  },
  {
    number: '05',
    title: 'Graduation Celebrations',
    description:
      'Cohort milestones bring together families, schools, and mentors to recognize discipline, curiosity, and measurable technical growth.',
  },
  {
    number: '06',
    title: 'Certificate Presentation',
    description:
      'Completing students receive formal MTech Club Lagos certificates of completion acknowledging their hands-on program participation.',
  },
];

export interface PartnershipTrack {
  audience: string;
  title: string;
  description: string;
  points: string[];
  ctaLabel: string;
  presetInquiry: InquiryType;
  presetProgram: ProgramOption;
}

export const PARTNERSHIP_TRACKS: PartnershipTrack[] = [
  {
    audience: 'Schools & Institutions',
    title: 'Launch practical technology clubs on your campus',
    description:
      'Collaborate with MTech Club Lagos to bring structured lab sessions, instructor facilitation, and competition preparation to your students.',
    points: [
      'Curriculum alignment across all six technology tracks',
      'Hands-on project showcases and term-end demonstrations',
      'Dedicated student mentoring and graduation recognition',
    ],
    ctaLabel: 'Discuss School Partnership',
    presetInquiry: 'School Partnership',
    presetProgram: 'School / Institutional Partnership',
  },
  {
    audience: 'Parents & Guardians',
    title: 'Give young learners constructive digital fluency',
    description:
      'Turn curiosity about computers and modern technology into structured capability, teamwork, and confidence inside a guided learning environment.',
    points: [
      'Clear progression from foundations to real hardware and code',
      'Safe, supervised labs with attentive instructor support',
      'Direct communication channels for updates and enquiries',
    ],
    ctaLabel: 'Submit Parent Enquiry',
    presetInquiry: 'Parent Enquiry',
    presetProgram: 'General Enquiry',
  },
  {
    audience: 'Organisations & Sponsors',
    title: 'Invest in emerging technical talent across Lagos',
    description:
      'Support innovation competitions, equipment access, More Girls in Tech mentorship, and community-facing showcase events.',
    points: [
      'Direct visibility at cohort demo days and innovation challenges',
      'Support for inclusive STEM and female tech leadership sessions',
      'Transparent coordination through our Ajao Estate hub',
    ],
    ctaLabel: 'Partner With MTech Club',
    presetInquiry: 'School Partnership',
    presetProgram: 'School / Institutional Partnership',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Who is MTech Club Lagos designed for?',
    answer:
      'MTech Club Lagos serves primary, junior secondary, senior secondary, and graduating students as well as university learners, parents, schools, and organisations interested in practical technology education.',
  },
  {
    question: 'Do students need prior coding or engineering experience?',
    answer:
      'No prior experience is required. Our instructors introduce fundamentals clearly in the classroom before guiding students into hands-on projects, lab builds, and team challenges.',
  },
  {
    question: 'Which technology programs can students choose from?',
    answer:
      'Students can register interest across Artificial Intelligence and Machine Learning, Coding and Software Development, Cybersecurity, Networking and CCNA, Robotics and Automation, and Computer Assembly and Hardware.',
  },
  {
    question: 'How do I get details about schedules and participation fees?',
    answer:
      'Program schedules and arrangements vary by cohort and school partnership format. Submit the registration form below or message our team via WhatsApp or email at info@mtechclub.com.ng to receive current cohort details.',
  },
  {
    question: 'Where is the MTech Club Lagos office located?',
    answer:
      'You can reach or visit our office at Horizon Hub, 49 Chivita Road, Ajao Estate, Lagos Nigeria. You can also call 07069710538 or email info@mtechclub.com.ng.',
  },
  {
    question: 'How are student registrations stored and protected?',
    answer:
      'Registration submissions are stored securely in a dedicated cloud database with strict access controls. Submitted contact details are accessible exclusively to authorized MTech Club Lagos administrators.',
  },
];
