import posterCodeGolf from '../assets/graphic-design/code-golf.jpg';
import posterGameSimulator from '../assets/graphic-design/game-simulator.jpg';
import posterGamingHub from '../assets/graphic-design/gaming-hub.jpg';
import posterArchery from '../assets/graphic-design/archery.png';
import posterKarmayottam from '../assets/graphic-design/karmayottam.jpg';
import posterEndOfWaiting from '../assets/graphic-design/end-of-waiting.jpg';
import posterGecRoadies from '../assets/graphic-design/gec-roadies.jpg';
import daily01 from '../assets/daily-ui/daily-01-payment-success.jpg';
import daily02 from '../assets/daily-ui/daily-02-payment-split.jpg';
import daily03 from '../assets/daily-ui/daily-03-payment-method.jpg';
import daily04 from '../assets/daily-ui/daily-04-checkout-summary.jpg';
import daily05 from '../assets/daily-ui/daily-05-juicify-mobile.jpg';
import daily06 from '../assets/daily-ui/daily-06-enigma-auth.jpg';
import daily07 from '../assets/daily-ui/daily-07-payment-laptop.jpg';
import daily08 from '../assets/daily-ui/daily-08-enigma-levels.jpg';
import daily09 from '../assets/daily-ui/daily-09-juicify-web.jpg';
import daily10 from '../assets/daily-ui/daily-10-enigma-puzzle.jpg';
import daily11 from '../assets/daily-ui/daily-11-seedly-bento.jpg';
import daily12 from '../assets/daily-ui/daily-12-enigma-about.jpg';
import daily13 from '../assets/daily-ui/daily-13-enigma-hero.jpg';
import daily14 from '../assets/daily-ui/daily-14-enigma-leaderboard.jpg';
import daily15 from '../assets/daily-ui/daily-15-seedly-hero.jpg';
import dkAuditExistingFlow from '../assets/desh-keyboard/audit-existing-flow.jpg';
import dkAuditDualMic from '../assets/desh-keyboard/audit-dual-mic.jpg';
import dkAuditInitialDesign from '../assets/desh-keyboard/audit-initial-design.jpg';
import dkDec01Problem from '../assets/desh-keyboard/decision-01-problem.jpg';
import dkDec01Solution from '../assets/desh-keyboard/decision-01-solution.jpg';
import dkDec02Problem from '../assets/desh-keyboard/decision-02-problem.jpg';
import dkDec02Solution from '../assets/desh-keyboard/decision-02-solution.jpg';
import dkDec03Problem from '../assets/desh-keyboard/decision-03-problem.jpg';
import dkDec03Solution from '../assets/desh-keyboard/design-02-guided-typing.jpg';
import dkDec04Problem from '../assets/desh-keyboard/audit-existing-flow.jpg';
import dkDec04Solution from '../assets/desh-keyboard/decision-04-solution.jpg';
import dkDesignEntry from '../assets/desh-keyboard/design-01-entry.jpg';
import dkDesignGuided from '../assets/desh-keyboard/design-02-guided-typing.jpg';
import dkDesignRepeat from '../assets/desh-keyboard/design-03-practice-repeat.jpg';
import samsInitialDesignImg from '../assets/samsgec/sams-initial-design.jpg';
import samsPdfParserImg from '../assets/samsgec/sams-pdf-parser.jpg';
import samsDirectorySyncImg from '../assets/samsgec/sams-directory-sync.jpg';
import deshProjectCover from '../assets/desh-keyboard/desh-project-cover.jpg';
import samsgecProjectCover from '../assets/samsgec/samsgec-project-cover.jpg';

export const LINKS = {
  resume: '/Ronnie_Rappai_Resume.pdf',
  resumeFilename: 'Ronnie Rappai Resume.pdf',
  bookSession:
    'mailto:ronnierappai.in@gmail.com?subject=Book%20a%201%3A1%20Session%20%E2%80%94%20Ronnie%20Rappai&body=Hi%20Ronnie%2C%0A%0AI%20visited%20your%20portfolio%20and%20would%20like%20to%20book%20a%201%3A1%20session%20with%20you.%0A%0ATopic%20%2F%20Preferred%20time%3A%20',
  linkedin: 'https://www.linkedin.com/in/ronnie-rappai-856768318',
  email: 'mailto:ronnierappai.in@gmail.com',
  phone: 'tel:+918921633742',
  framerCredit: 'https://www.framer.com/@patryk-moskot/',
};

export const CONTACT_INFO = {
  phone: '+91 8921633742',
  email: 'ronnierappai.in@gmail.com',
  location: 'Thrissur, Kerala, India (IST · GMT+5:30)',
};

export const IMAGES = {
  heroPortrait:
    'https://framerusercontent.com/images/q2H9j1yjeGVJbt6EFAybtah4fn4.jpg?width=384&height=412',
  aboutPortrait:
    'https://framerusercontent.com/images/bep0iLhId6LgrMlx7iG3ZnMRkA.jpg?width=342&height=377',
  workspaceDesk:
    'https://framerusercontent.com/images/oNCKKzNOnMqH7ZZZthVgeVzmuc.jpeg?width=1200&height=1200',
  deshProjectCover,
  samsgecProjectCover,
};

export const SKILLS_TICKER = [
  'UX Audits & Discovery',
  'Feature Discoverability',
  'Accessible Onboarding',
  'Design Systems & Tokens',
  'Information Architecture',
  'User Flows & Wireframing',
  'Interactive Prototyping',
  'Usability Testing',
  'Micro-Interactions & Motion',
  'Graphic & Poster Design',
  'Voice & Multilingual UX',
  'Developer Handoff',
];

export const TOOLS_TICKER = [
  { name: 'Figma', abbr: 'Fg' },
  { name: 'Framer', abbr: 'Fr' },
  { name: 'GSAP', abbr: 'GS' },
  { name: 'Spline 3D', abbr: 'Sp' },
  { name: 'React', abbr: 'Re' },
  { name: 'Tailwind', abbr: 'Tw' },
  { name: 'HTML / CSS', abbr: 'H5' },
  { name: 'JavaScript', abbr: 'JS' },
  { name: 'Illustrator', abbr: 'Ai' },
  { name: 'Photoshop', abbr: 'Ps' },
];

export const CASE_STUDIES = [
  {
    id: 'desh-keyboard',
    route: '/work/desh-keyboard',
    kind: 'Micro Case Study',
    year: 'Freelance Project',
    role: 'UX/UI Designer · Accessibility & Onboarding',
    title: 'Desh Keyboard',
    headline: "Sometimes, the problem isn't the feature — it's finding it.",
    summary:
      'A usability-focused improvement exploring how better discoverability, Malayalam-first paths, and repeatable audio-assisted onboarding help older adults and first-time users unlock hidden keyboard features.',
    tags: ['UX Audit', 'Discoverability', 'Accessibility', 'Mobile App'],
    metric: 'Voice Typing & Malayalam Onboarding',
  },
  {
    id: 'samsgec',
    route: '/work/samsgec',
    kind: 'Product Case Study',
    year: 'College Product',
    role: 'UX/UI Designer · Systems & Automation',
    title: 'Samsgec',
    headline: "Results are published. But accessing them shouldn't be a struggle.",
    summary:
      'Redesigning college-level KTU semester result publishing and student directory sync with automated PDF parsing, SGPA/CGPA extraction, and email-ID prefix batch creation for 1,250+ students.',
    tags: ['Product UX', 'Workflow Automation', 'Design Systems', 'Web App'],
    metric: '1,253 Synced Students · 18 Batches',
  },
];

export const PROCESS_CARDS = [
  {
    num: '01.',
    title: 'Empathize',
    lead: 'Observe real users before touching pixels.',
    body: 'I start with qualitative observation and real-world friction—watching how different age groups, students, and admins actually navigate the product.',
    badge: 'PROCESS',
    diagram: 'audit',
  },
  {
    num: '02.',
    title: 'Define',
    lead: 'Separate surface symptoms from the core bottleneck.',
    body: "Whether it's hidden Voice Typing on Desh Keyboard or manual KTU PDF processing in SAMS, I frame the exact problem worth solving.",
    diagram: 'frame',
  },
  {
    num: '03.',
    title: 'Ideate',
    lead: 'Prioritize decisions by user impact.',
    body: 'I weigh alternatives across P1 strategic, P2 supporting, and P3 interaction levels—choosing optional paths and automation over clutter.',
    diagram: 'prioritize',
  },
  {
    num: '04.',
    title: 'Structure',
    lead: 'Map clear flows and zero-friction paths.',
    body: 'I design information architecture and dual-experience flows so both first-time learners and power admins reach outcomes with minimal cognitive load.',
    diagram: 'flow',
  },
  {
    num: '05.',
    title: 'Design',
    lead: 'Craft accessible, scalable UI systems.',
    body: 'Reusable components, clear Malayalam and English action labels, structured variables, and high-contrast visual hierarchy built for clarity.',
    diagram: 'system',
  },
  {
    num: '06.',
    title: 'Iterate',
    lead: 'Test with real people and refine fast.',
    body: 'Testing with family members revealed they skipped written onboarding—leading directly to audio-assisted guidance and confident independent use.',
    badge: 'SHIPPED',
    diagram: 'iterate',
  },
];

export const MOTION_PRINCIPLES = [
  {
    id: 'easing',
    meta: '720ms · ease-out vs linear',
    title: 'Easing',
    lead: 'Nothing real moves at one speed.',
    body: 'Elements arrive fast and settle softly with power3.out. Linear motion is reserved strictly for continuous progress and marquees.',
  },
  {
    id: 'timing',
    meta: '200ms toggle · 480ms sheet',
    title: 'Timing',
    lead: 'Small things move fast. Big things move slow.',
    body: 'A toggle or pill shifts in 200ms. Full drawers and case study reveals take 480ms so the eye tracks spatial change comfortably.',
  },
  {
    id: 'anticipation',
    meta: '120ms wind-up · 280ms go',
    title: 'Anticipation',
    lead: 'Wind up before the action.',
    body: 'A subtle pull-back before a button or message launches signals intent and makes interactive controls feel tactile.',
  },
  {
    id: 'follow',
    meta: 'Spring · 40ms overlap',
    title: 'Follow-through',
    lead: 'Not everything stops at the exact same frame.',
    body: 'Card containers settle slightly before inner labels and badges lock into place, creating natural editorial rhythm.',
  },
  {
    id: 'staging',
    meta: '80ms stagger',
    title: 'Staging',
    lead: 'Guide attention one beat at a time.',
    body: 'Checklist rows, P1/P2/P3 decision cards, and case study metrics enter sequentially so users never face a wall of noise.',
  },
  {
    id: 'reduced',
    meta: '480ms wipe -> 120ms fade',
    title: 'Reduced motion',
    lead: 'Respect every user preference.',
    body: 'Every GSAP ScrollTrigger, marquee, and deck transition collapses cleanly to static end-states under prefers-reduced-motion.',
  },
];

export const EXPERIENCE_NOTES = [
  {
    id: 'mulearn',
    period: 'Jan 2024 – Present',
    title: 'UI/UX Design Lead',
    org: 'µLearn · GEC Palakkad',
    summary:
      'Leading design initiatives focused on user-friendly digital experiences, mentoring emerging designers, and fostering a design-driven campus culture.',
    rotate: '-3deg',
    x: 40,
    y: 44,
    accent: true,
  },
  {
    id: 'whitespace',
    period: 'Campus Community',
    title: 'Designer',
    org: 'Whitespace Community (GEC Palakkad)',
    summary:
      'Student-led UI/UX and graphic design collective running workshops, design jams, portfolio critiques, and interdisciplinary builds.',
    rotate: '2.5deg',
    x: 340,
    y: 36,
    accent: false,
  },
  {
    id: 'desh',
    period: 'Freelance UX Audit',
    title: 'Desh Keyboard',
    org: 'Mobile Accessibility Case Study',
    summary:
      'Replaced text-heavy onboarding with Malayalam-first choices and audio-assisted guidance after observing older adults skip instructions.',
    rotate: '1.8deg',
    x: 90,
    y: 250,
    accent: false,
  },
  {
    id: 'samsgec',
    period: 'Product UX',
    title: 'Samsgec Platform',
    org: 'KTU Results & Directory Sync',
    summary:
      'Automated university result PDF parsing and college email-ID batch creation for 1,253 students across 18 active batches.',
    rotate: '-2.2deg',
    x: 380,
    y: 240,
    accent: true,
  },
  {
    id: 'certs',
    period: 'Coursera Certifications',
    title: 'UI/UX (Honor) & IBM Web Dev',
    org: 'HTML, CSS, JS + UI/UX Foundations',
    summary:
      'Bridging visual craft with front-end fundamentals—HTML, CSS, JavaScript, usability, accessibility, and interactive prototyping.',
    rotate: '3deg',
    x: 215,
    y: 430,
    accent: false,
  },
];

export const GRAPHIC_DESIGNS_GALLERY = [
  {
    title: 'Code Golf — Algorhythm 24',
    category: 'Event Poster',
    src: posterCodeGolf,
  },
  {
    title: 'Game Simulator — Algorhythm 24',
    category: 'Event Poster',
    src: posterGameSimulator,
  },
  {
    title: 'Gaming Hub — Invento',
    category: 'Tech Fest Poster',
    src: posterGamingHub,
  },
  {
    title: 'Archery — CSE',
    category: 'Sports Event',
    src: posterArchery,
  },
  {
    title: 'Karmayottam Sprint',
    category: 'Event Poster',
    src: posterKarmayottam,
  },
  {
    title: 'The End of Waiting is Near',
    category: 'Countdown Poster',
    src: posterEndOfWaiting,
  },
  {
    title: 'GEC Roadies — Invento',
    category: 'Event Poster',
    src: posterGecRoadies,
  },
];

export const DAILY_UI_WORKS = [
  { title: 'Payment Success Screens', src: daily01 },
  { title: 'Split Payment Checkout UI', src: daily02 },
  { title: 'Payment Method Cards UI', src: daily03 },
  { title: 'Order Summary Checkout', src: daily04 },
  { title: 'Juicify Mobile Login App', src: daily05 },
  { title: 'Enigma Mobile Navigation & Auth', src: daily06 },
  { title: 'Checkout Flow Laptop Mockup', src: daily07 },
  { title: 'Enigma Interactive Levels Grid', src: daily08 },
  { title: 'Juicify Web Login Experience', src: daily09 },
  { title: 'Enigma Puzzle Challenge UI', src: daily10 },
  { title: 'Seedly Bento Highlights UI', src: daily11 },
  { title: 'Enigma Editorial About Screen', src: daily12 },
  { title: 'Enigma Multi-Device Hero', src: daily13 },
  { title: 'Enigma Daily Leaderboard Mobile', src: daily14 },
  { title: 'Seedly SaaS Landing Hero', src: daily15 },
];

export const TESTIMONIALS = [
  {
    quote:
      "Working with Ronnie has been a pleasure—he's not only skilled but also a great collaborator who always delivers on time and with quality.",
    author: 'Navami BR',
    role: 'Product Collaborator · College Projects',
    badge: 'Collaborator',
  },
  {
    quote:
      'Whether it’s a quick prototype or a large-scale design system, Ronnie delivers with professionalism, creativity, and a commitment to quality.',
    author: 'Ansaaf Anas',
    role: 'Engineering Partner · Web Systems',
    badge: 'Engineering',
  },
  {
    quote:
      'As a design lead, Ronnie knows how to guide a team while staying open to fresh ideas. His ability to balance leadership and collaboration is truly admirable.',
    author: 'Mohammed Aslam',
    role: 'Community Lead · µLearn GEC Palakkad',
    badge: 'Leadership',
  },
  {
    quote:
      'Ronnie goes beyond designing—he mentors. His guidance has helped shape the skills and confidence of many emerging designers in our community.',
    author: 'Athul Krishna',
    role: 'Design Mentee · Whitespace Community',
    badge: 'Mentorship',
  },
  {
    quote:
      'Ronnie’s passion for design is evident in everything he does. He’s constantly learning, pushing boundaries, and encouraging others to do the same.',
    author: 'Parthiv Krishna',
    role: 'Peer Designer · GEC Palakkad',
    badge: 'Peer Review',
  },
  {
    quote:
      'Whether it’s a last-minute design request or a long-term project, Ronnie delivers on time with clarity and precision.',
    author: 'Muhammed Fayis',
    role: 'Event Coordinator · Tech Fest',
    badge: 'Delivery',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is your role?',
    answer:
      'Aspiring UI/UX Designer passionate about crafting intuitive and visually compelling digital experiences—focusing on UX audits, feature discoverability, onboarding, accessibility, and scalable product workflows.',
  },
  {
    question: 'Which design tools do you use?',
    answer:
      'I primarily use Figma and Framer for designing and building interactive prototypes, Spline for 3D elements, and HTML, CSS, JavaScript, React, and GSAP to bring motion and micro-interactions into code.',
  },
  {
    question: 'How do you collaborate with teams?',
    answer:
      'I share my work early, observe real users, listen to feedback, and align with developers using structured design systems, variables, and clear handoff specs.',
  },
  {
    question: 'How do you balance innovation and constraints?',
    answer:
      'I balance fresh ideas with real constraints—like older adult smartphone literacy on Desh Keyboard or university portal bottlenecks on Samsgec—focusing first on clarity, speed, and real-world edge cases.',
  },
];

export const RESUME_EXPERIENCES = [
  {
    id: 'desh-keyboard',
    org: 'DESH KEYBOARD',
    role: 'UX Designer (Freelance)',
    location: 'Remote',
    period: 'Jun 2026 - Aug 2026',
    tag: 'UX AUDIT · FREELANCE',
    bg: '#A4E5F8',
    accent: '#36C5F0',
    bullets: [
      'Conducted UX audits to identify usability issues in the existing mobile application.',
      'Performed competitive analysis to identify gaps and improvement opportunities.',
      'Suggested UX improvements to simplify app usage and improve user engagement and retention.',
    ],
    skills: ['UX Audits', 'Competitive Analysis', 'Discoverability'],
  },
  {
    id: 'tinkerhub',
    org: 'TINKERHUB',
    role: 'Media Team Design Intern',
    location: 'Remote',
    period: 'Jul 2025 - Jan 2026',
    tag: '40+ EVENT CREATIVES',
    bg: '#F5DDA1',
    accent: '#ECB22E',
    bullets: [
      'Designed 40+ event creatives and digital assets, increasing campaign reach.',
      'Maintained visual consistency across digital campaigns.',
      'Delivered rapid design iterations under tight deadlines.',
    ],
    skills: ['Visual Identity', 'Campaign Design', 'Rapid Iteration'],
  },
  {
    id: 'mulearn',
    org: 'MULEARN',
    role: 'UI/UX IG Lead',
    location: 'GEC Palakkad',
    period: 'Jan 2025 - Present',
    tag: 'INTEREST GROUP LEAD',
    bg: '#A1DFC5',
    accent: '#2FBC81',
    bullets: [
      'Led the UI/UX Interest Group, mentoring aspiring designers and conducting design sessions.',
      'Facilitated peer reviews and promoted structured design thinking practices.',
      'Collaborated with tech teams to support product-focused initiatives.',
    ],
    skills: ['Mentorship', 'Peer Reviews', 'Design Thinking'],
  },
];

export const RESUME_ACHIEVEMENTS = [
  {
    title: 'Runner-Up - ThinkNink Design Hackathon',
    meta: 'ACHIEVEMENT',
    description:
      'Designed and presented a user-centered solution within a competitive design sprint.',
    bg: '#FABED1',
  },
];

export const ABOUT_EDUCATION = [
  {
    school: 'GEC PALAKKAD',
    degree: 'B.Tech in Computer Science (4th Year)',
    description:
      "I am currently in the 4th year of my B.Tech in Computer Science at GEC Palakkad with a strong focus on product and UI/UX design. I'm passionate about crafting clean, user-friendly interfaces that balance functionality with visual clarity, driven by curiosity, attention to detail, and thoughtful problem-solving.",
  },
];

export const ABOUT_EXPERIENCE = [
  ...RESUME_EXPERIENCES,
  {
    id: 'whitespace',
    org: 'WHITESPACE COMMUNITY',
    role: 'Designer',
    location: 'GEC Palakkad',
    period: 'Campus Collective',
    tag: 'STUDENT DESIGN COLLECTIVE',
    bg: '#FABED1',
    accent: '#E01E5A',
    bullets: [
      'Contributed as a designer in GEC Palakkad’s student-led community focused on UI/UX, graphic design, and creative problem-solving.',
      'Participated in workshops, design jams, and collaborative projects to strengthen practical craft across batches.',
      'Fostered portfolio building, peer critique, and interdisciplinary teamwork between student designers and engineers.',
    ],
    skills: ['UI/UX Workshops', 'Design Jams', 'Collaborative Design'],
  },
];

export const ABOUT_CERTIFICATIONS = [
  {
    id: 'ibm-web',
    num: '01',
    title: 'INTRODUCTION TO HTML, CSS, & JAVASCRIPT BY IBM',
    issuer: 'IBM · Coursera',
    bg: '#F5DDA1',
    url: 'https://www.coursera.org/account/accomplishments/verify/NDY18B9GZJHS?utm_source%3Dandroid%26utm_medium%3Dcertificate%26utm_content%3Dcert_image%26utm_campaign%3Dsharing_cta%26utm_product%3Dcourse',
    description:
      '"Introduction to HTML, CSS, and JavaScript" by IBM on Coursera covers the core fundamentals of web development—building semantic pages with HTML, styling layouts with CSS, and adding interactivity with JavaScript through hands-on projects.',
  },
  {
    id: 'ibm-uiux',
    num: '02',
    title: 'DESIGNING USER INTERFACES AND EXPERIENCES (HONORS)',
    issuer: 'IBM · Coursera',
    bg: '#A4E5F8',
    url: 'https://www.coursera.org/account/accomplishments/verify/VQ887NZ58NQQ?utm_source%3Dandroid%26utm_medium%3Dcertificate%26utm_content%3Dcert_image%26utm_campaign%3Dsharing_cta%26utm_product%3Dcourse',
    description:
      '"Designing User Interfaces and Experiences (Honors)" on Coursera focuses on foundational UI/UX principles—teaching how to craft user-friendly interfaces and elevate user experiences through usability, accessibility, visual hierarchy, and practical assignments.',
  },
];

export const ABOUT_TOOLS = [
  {
    id: 'figma',
    name: 'FIGMA',
    category: 'Design',
    detail: 'UI systems, wireframes, variables & interactive prototypes',
    bg: '#FABED1',
  },
  {
    id: 'framer',
    name: 'FRAMER',
    category: 'No-code',
    detail: 'Responsive layouts, motion studies & web publishing',
    bg: '#A4E5F8',
  },
];

export const DESH_KEYBOARD_DATA = {
  overview: {
    type: 'Freelance UX Audit',
    role: 'UX/UI Designer',
    focus: 'Discoverability, Onboarding & Audio UX',
    platform: 'Mobile Application (Android)',
  },
  auditImages: {
    existingFlow: dkAuditExistingFlow,
    dualMic: dkAuditDualMic,
    initialDesign: dkAuditInitialDesign,
    audioFix: dkDec02Solution,
  },
  problem: {
    heading: "Great features mean little when users can't find them.",
    points: [
      'Desh Keyboard provides valuable capabilities including Malayalam typing, Voice Typing, and quick Language Switching.',
      'However, important features are not immediately discoverable when a user opens the app for the first time.',
      'First-time users—especially older adults—tap multiple icons and long-press keys trying to figure out what options exist.',
      'Instead of typing confidently, users spend their effort exploring and guessing the interface.',
    ],
    hmw: 'How might we make Desh Keyboard easier to understand and navigate, particularly for first-time and older users, without slowing down experienced users?',
  },
  observations: [
    {
      group: '20–40 years',
      status: 'Relatively comfortable',
      bg: '#A4E5F8',
      points: [
        'Responded well to most core keyboard features.',
        'Some users still missed the Voice Typing feature.',
      ],
      friction: 'Even confident smartphone users overlooked Voice Typing amid competing icons.',
    },
    {
      group: '40–50 years',
      status: 'Needed guidance',
      bg: '#F5DDA1',
      points: [
        'Found it difficult to locate specific features inside the keyboard.',
        'Eventually used them properly only after trial and error or verbal guidance.',
      ],
      friction: 'Success depended on guessing or someone sitting beside them explaining.',
    },
    {
      group: 'Above 50 years',
      status: 'Needed assistance',
      bg: '#FABED1',
      points: [
        'Struggled to discover features across both setup and the keyboard toolbar.',
        'Required direct assistance to complete most tasks, even from Play Store setup onward.',
      ],
      friction: 'Could not identify which icon to press or tell apart duplicate mic buttons.',
    },
  ],
  auditCategories: [
    {
      category: 'Discoverability',
      summary: 'Important features like Voice Typing are difficult to locate.',
      bg: '#A4E5F8',
    },
    {
      category: 'Navigation',
      summary: 'Users struggle to identify which icons perform which actions.',
      bg: '#F5DDA1',
    },
    {
      category: 'First-time experience',
      summary: 'No structured onboarding to introduce the keyboard’s features.',
      bg: '#A1DFC5',
    },
    {
      category: 'Accessibility',
      summary: 'Text-based instructions alone are insufficient for older and non-reading users.',
      bg: '#FABED1',
    },
  ],
  expandedProblems: [
    'Voice typing is not easily discoverable.',
    'Multiple microphone icons create uncertainty about which one to select.',
    'Language switching (abc → മലയാളം / English) is not immediately understood.',
    'First-time users have no guided introduction to keyboard features.',
    'Users depend on trial and error to discover functionality.',
    'Older users require assistance to complete basic setup tasks.',
    'Text-based instructions are easily overlooked before tapping actions.',
    'An onboarding experience forced on everyone could unnecessarily slow down experienced users.',
  ],
  mentalModelAudit: [
    {
      step: '01 · WhatsApp Mic Icon',
      interfaceShows: 'Two microphone icons sit in the same view—green chat voice-note mic above, dark grey keyboard mic below.',
      userThinks: 'Users cannot tell which mic types words into text and which sends a voice note.',
      userDoes: 'Hesitates, asks for help, or avoids Voice Typing completely.',
    },
    {
      step: '02 · Feature Selection Menu',
      interfaceShows: 'Screen after "Step 2: Select Keyboard" displays compact preview cards (abc → മലയാളം, English, കൈയ്യക്ഷരം, Voice typing) at once.',
      userThinks: 'Unfamiliar visual previews do not explain what happens after selecting one.',
      userDoes: 'Several older adults stop responding and ask someone nearby what to tap next.',
    },
    {
      step: '03 · Text-Only Onboarding Prompt',
      interfaceShows: 'Written Malayalam paragraph above two primary action buttons.',
      userThinks: 'Buttons appear to be the immediate next step; the paragraph looks optional.',
      userDoes: 'Skips reading the explanation and taps straight onto the action buttons.',
    },
  ],
  priorities: [
    {
      problem: 'No first-time onboarding',
      priority: 'HIGH',
      tierBg: '#FABED1',
      reason: 'Affects understanding of the product from the very beginning.',
    },
    {
      problem: 'Difficulty identifying microphone icons',
      priority: 'HIGH',
      tierBg: '#FABED1',
      reason: 'Creates uncertainty when trying to access Voice Typing.',
    },
    {
      problem: 'Features are difficult to discover',
      priority: 'HIGH',
      tierBg: '#FABED1',
      reason: 'Prevents users from accessing existing core functionality.',
    },
    {
      problem: 'Instructions are overlooked',
      priority: 'MEDIUM',
      tierBg: '#F5DDA1',
      reason: 'Users skip written guidance and tap straight to buttons.',
    },
    {
      problem: 'Language switching is unclear',
      priority: 'MEDIUM',
      tierBg: '#F5DDA1',
      reason: 'Adds friction when switching between English and Malayalam.',
    },
    {
      problem: 'Experienced users need faster access',
      priority: 'MEDIUM',
      tierBg: '#F5DDA1',
      reason: 'Unnecessary mandatory guidance interrupts confident users.',
    },
  ],
  decisionStories: [
    {
      no: 'DECISION 01',
      priority: 'HIGH PRIORITY',
      badgeBg: '#FABED1',
      title: 'Make onboarding optional instead of mandatory',
      problem:
        'First-time and older users struggled to discover keyboard features, while experienced users were already comfortable configuring and typing with the app.',
      evidence:
        'Observations across age groups (20–40 vs 40–50 and 50+) showed that not everyone needed the same level of guidance.',
      options: [
        'Option A: Introduce a mandatory onboarding flow for every user.',
        'Option B: Keep the existing experience with no onboarding.',
        'Option C: Offer two clear choices between guided learning and direct access.',
      ],
      decision:
        'Introduce two clear entry actions on the welcome screen: “സഹായം വേണം” (Need Help -> guided learning) and “ഇപ്പോൾ വേണ്ട” (Not Now -> direct access).',
      why: 'A mandatory tutorial slows down confident users. Making onboarding optional supports beginners without adding friction for experienced users.',
      tradeOff:
        'Requires users to recognise which path fits them, making clear button hierarchy and familiar Malayalam labels critical.',
      validation:
        'Verified in family walkthroughs that users can immediately separate help-seeking vs skipping once paired with spoken context.',
      problemImage: dkDec01Problem,
      problemTag: 'PROBLEM · UNGUIDED FEATURE GRID',
      problemCaption: 'Existing app dropped everyone directly into crowded layout previews with zero onboarding path.',
      solutionImage: dkDec01Solution,
      solutionTag: 'SOLUTION · 2 OPTIONAL ACTION PATHS',
      solutionCaption: 'Two clear buttons let beginners choose guided help (സഹായം വേണം) while confident users skip (ഇപ്പോൾ വേണ്ട).',
    },
    {
      no: 'DECISION 02',
      priority: 'HIGH PRIORITY',
      badgeBg: '#FABED1',
      title: 'Introduce audio assistance throughout onboarding',
      problem:
        'Older participants were not spending time reading written onboarding instructions before interacting with controls.',
      evidence:
        'During initial testing with family members (mother and father), they skipped the text paragraph and tapped buttons immediately.',
      options: [
        'Option A: Add longer or bolder instructional copy.',
        'Option B: Rely solely on static illustrations.',
        'Option C: Add spoken audio guidance alongside concise written instructions.',
      ],
      decision:
        'Place a persistent speaker control on the entry screen and on every guided learning step to narrate what to do next.',
      why: 'Audio delivers instructions effortlessly in the background without demanding reading effort from older users.',
      tradeOff:
        'Users must notice and recognise the speaker button; placing it consistently in the top-right header of every step keeps it predictable.',
      validation:
        'On retest after adding audio prompts, parents followed instructions and completed steps independently without asking for verbal translation.',
      problemImage: dkDec02Problem,
      problemTag: 'PROBLEM · TEXT SKIPPED BY PARENTS',
      problemCaption: 'Initial screen relied solely on written paragraphs that parents bypassed and tapped buttons directly.',
      solutionImage: dkDec02Solution,
      solutionTag: 'SOLUTION · AUDIO SPEAKER ON EACH PAGE',
      solutionCaption: 'Highlighting audio assistance on every screen enabled parents to listen and proceed independently.',
    },
    {
      no: 'DECISION 03',
      priority: 'MEDIUM PRIORITY',
      badgeBg: '#F5DDA1',
      title: 'Make voice typing easier to recognise in context',
      problem:
        'Users in WhatsApp and messaging apps saw two different microphone icons (app voice note vs keyboard voice typing) and did not know which to press.',
      evidence:
        'Initial audit screenshots highlighted uncertainty around the green WhatsApp mic versus the dark keyboard voice-typing mic.',
      options: [
        'Option A: Leave both icons unexplained.',
        'Option B: Describe the keyboard mic inside a static help FAQ.',
        'Option C: Demonstrate keyboard features in an interactive step-by-step guided flow.',
      ],
      decision:
        'Fold feature discovery into an interactive guided practice journey inside the real keyboard context instead of abstract descriptions.',
      why: 'Demonstrating features directly on the live keyboard builds muscle memory for where icons sit and how they behave.',
      tradeOff:
        'Users who choose “ഇപ്പോൾ വേണ്ട” (Skip) still rely on standard keyboard cues—an acknowledged limitation for future in-keyboard tooltips.',
      validation:
        'Guided step-by-step demonstration clarified how interactive keyboard suggestions and confirmation states work in sequence.',
      problemImage: dkDec03Problem,
      problemTag: 'PROBLEM · DUAL MICROPHONE CONFLICT',
      problemCaption: 'WhatsApp voice-note mic vs keyboard Voice Typing mic sit side by side without explanation.',
      solutionImage: dkDec03Solution,
      solutionTag: 'SOLUTION · STEP-BY-STEP LIVE PRACTICE',
      solutionCaption: 'Guided step walks through active keyboard controls in context rather than leaving users to guess icons.',
    },
    {
      no: 'DECISION 04',
      priority: 'MEDIUM PRIORITY',
      badgeBg: '#F5DDA1',
      title: 'Use Malayalam as the primary instructional language',
      problem:
        'Onboarding prompts only reduce confusion when users can understand them comfortably at first glance or listen.',
      evidence:
        'Desh Keyboard’s primary audience for Manglish typing consists of Malayalam-speaking users across Kerala.',
      options: [
        'Option A: English-only UI labels and instructions.',
        'Option B: Malayalam written copy only.',
        'Option C: Native Malayalam UI copy paired with Malayalam audio guidance.',
      ],
      decision:
        'Author the entry screen, action buttons (“സഹായം വേണം” / “ഇപ്പോൾ വേണ്ട”), step prompts, and confirmation loop in everyday Malayalam with audio support.',
      why: 'Removes English comprehension barriers so age 40+ and 50+ users immediately understand the choice in their own language.',
      tradeOff:
        'Requires carefully concise Malayalam phrasing so buttons never feel intimidating or text-heavy.',
      validation:
        'Family testing confirmed Malayalam buttons communicated intent clearly once spoken audio guided attention.',
      problemImage: dkDec04Problem,
      problemTag: 'PROBLEM · ENGLISH-HEAVY SETUP LABELS',
      problemCaption: 'Existing setup controls (“Step 2”, “Select Keyboard”) added language friction for older Malayalam users.',
      solutionImage: dkDec04Solution,
      solutionTag: 'SOLUTION · NATIVE MALAYALAM + AUDIO',
      solutionCaption: 'Framing primary actions in natural Malayalam tailored specifically for Kerala users.',
    },
  ],
  designStages: [
    {
      stage: '01 · ENTRY SCREEN',
      tag: 'ENTRY_ANNOTATED.PNG',
      image: dkDesignEntry,
      title: 'Optional Choice + Audio Cue',
      represents: 'Decisions 01, 02 & 04',
      summary:
        'Opens with മംഗ്ലീഷ് കീബോർഡ് branding, an audio speaker prompt, concise Malayalam question (“കീബോർഡ് ഉപയോഗിക്കാൻ സഹായം ആവശ്യമുണ്ടോ?”), and two distinct actions: സഹായം വേണം (Need Help) or ഇപ്പോൾ വേണ്ട (Not Now).',
      annotations: [
        'Malayalam prompt avoids English friction (Decision 04)',
        'Speaker control delivers audio guidance immediately (Decision 02)',
        'Two-path CTA separates learners from confident users (Decision 01)',
      ],
    },
    {
      stage: '02 · GUIDED LEARNING',
      tag: 'GUIDED_TYPING.PNG',
      image: dkDesignGuided,
      title: 'Step-by-Step In-Context Practice',
      represents: 'Decisions 02, 03 & 04',
      summary:
        'Walks users sequentially on an active keyboard: Step 1 confirms the green “മ” toggle, prompts typing “njan”, highlights the suggested word “ഞാൻ”, and guides tapping Send.',
      annotations: [
        'Audio speaker stays anchored top-right on every screen',
        'Instructions match live keyboard feedback one beat at a time',
        'Practice happens on a real keyboard rather than passive slides',
      ],
    },
    {
      stage: '03 · PRACTICE & REPEAT LOOP',
      tag: 'CONFIRM_REPEAT.PNG',
      image: dkDesignRepeat,
      title: 'Check Understanding Before Moving On',
      represents: 'Decisions 02 & 04',
      summary:
        'Summarises what was accomplished (“മലയാളത്തിൽ മെസേജുകൾ അയക്കാം”) and asks “Step 1 മനസ്സിലായോ?” with two options: “അതെ, മനസ്സിലായി.” (next feature) or “ഇല്ല, വീണ്ടും പറഞ്ഞുതരൂ.” (repeat step).',
      annotations: [
        'Reinforces retention through explicit check-in before advancing',
        'Allows older users to replay guidance without shame or dead-ends',
      ],
    },
  ],
  firstAudit: [
    {
      tested: 'Understanding the entry screen',
      issueLabel: 'ISSUE · BUTTONS TAPPED BEFORE READING',
      isIssue: true,
      observed: 'Users interacted with action buttons before reading the instructional text.',
    },
    {
      tested: 'Understanding the instructions',
      issueLabel: 'ISSUE · TEXT ALONE INSUFFICIENT',
      isIssue: true,
      observed: 'Text alone was not sufficient for older family members to follow confidently.',
    },
    {
      tested: 'Discovering audio assistance',
      issueLabel: 'ISSUE SOLVED · GUIDED BY AUDIO',
      isIssue: false,
      observed: 'Once noticed and heard, users followed the guidance accurately.',
    },
    {
      tested: 'Completing the guided steps',
      issueLabel: 'VALIDATED · INDEPENDENT COMPLETION',
      isIssue: false,
      observed: 'Audio prompts helped testers act independently rather than asking at each screen.',
    },
  ],
  iterations: [
    {
      no: 'ITERATION 01',
      title: 'From text-based guidance to audio-supported guidance',
      before: 'Initial text-heavy prompt where parents skipped the paragraph and tapped buttons blindly.',
      after: 'Added prominent speaker audio assistance across the entry and onboarding steps while keeping readable Malayalam text.',
      why: 'Initial validation showed users were not reading instructions before tapping.',
    },
    {
      no: 'ITERATION 02',
      title: 'From passive instructions to guided interaction & repeat loop',
      before: 'Static feature cards showing multiple keyboard modes simultaneously without practice.',
      after: 'Introduced live step-by-step practice (മ toggle -> type njan -> tap ഞാൻ -> Send) plus an explicit “Repeat or Continue” check.',
      why: 'Goal shifted from telling users what features exist to helping them practise how to use them independently.',
    },
  ],
  reauditChecklist: [
    {
      criterion: 'Entry screen comprehension',
      check: 'Can users distinguish the two paths (സഹായം വേണം vs ഇപ്പോൾ വേണ്ട)?',
      status: 'OBSERVED · IMPROVED WITH AUDIO',
      observed: true,
    },
    {
      criterion: 'Audio discoverability',
      check: 'Can users identify and trigger the audio assistance button?',
      status: 'OBSERVED · FAMILY RETEST',
      observed: true,
    },
    {
      criterion: 'Instruction comprehension',
      check: 'Can users understand what action to perform next?',
      status: 'OBSERVED · FAMILY RETEST',
      observed: true,
    },
    {
      criterion: 'Task completion',
      check: 'Can users complete guided steps independently without human prompting?',
      status: 'OBSERVED · FAMILY RETEST',
      observed: true,
    },
    {
      criterion: 'Repeat / Continue navigation',
      check: 'Can users repeat a step or advance to the next feature cleanly?',
      status: 'DESIGNED · NEEDS BROADER TESTING',
      observed: false,
    },
    {
      criterion: 'Experienced-user skip path',
      check: 'Can confident users bypass onboarding immediately via ഇപ്പോൾ വേണ്ട?',
      status: 'DESIGNED · NEEDS BROADER TESTING',
      observed: false,
    },
  ],
  whyThisWorks: [
    {
      num: '01.',
      title: 'Reduces first-use confusion',
      body: 'Users receive structured, spoken guidance instead of guessing unfamiliar icons through trial and error.',
    },
    {
      num: '02.',
      title: 'Improves feature discoverability',
      body: 'Key capabilities like Malayalam typing and Voice Typing become part of an intentional first-run journey.',
    },
    {
      num: '03.',
      title: 'Supports different learning preferences',
      body: 'Malayalam UI text paired with audio narration supports both readers and listeners comfortably.',
    },
    {
      num: '04.',
      title: 'Encourages independent usage',
      body: 'Interactive practice and repeatable steps help older users build confidence without external help.',
    },
    {
      num: '05.',
      title: 'Preserves speed for experienced users',
      body: 'The “ഇപ്പോൾ വേണ്ട” exit lets confident users skip straight into typing with zero delay.',
    },
  ],
  lessonsLearned: [
    {
      num: '01.',
      title: 'Observe before designing',
      body: 'Investigating real user behaviour across age groups prevented redesigning screens blindly.',
    },
    {
      num: '02.',
      title: 'Design for different abilities',
      body: 'Users of the same product need different levels of scaffolding; a single forced flow rarely fits everyone.',
    },
    {
      num: '03.',
      title: 'Accessibility goes beyond visuals',
      body: 'Audio guidance and native-language copy bridge usability gaps that contrast and typography alone cannot solve.',
    },
    {
      num: '04.',
      title: 'Validate assumptions through interaction',
      body: 'A screen that looks obvious in Figma can behave completely differently when family members tap through it live.',
    },
    {
      num: '05.',
      title: 'Iterate based on evidence',
      body: 'Seeing parents skip written copy directly drove the pivot to audio-supported onboarding.',
    },
    {
      num: '06.',
      title: 'Good UX balances guidance and freedom',
      body: 'Offering help without forcing it on experienced users creates a respectful, flexible product experience.',
    },
  ],
};

export const SAMSGEC_DATA = {
  designImages: {
    initialDesign: samsInitialDesignImg,
    pdfParser: samsPdfParserImg,
    directorySync: samsDirectorySyncImg,
  },
  overview: {
    type: 'Product Case Study',
    role: 'UX/UI Designer',
    focus: 'Result Accessibility, PDF Parsing Workflow, Directory Automation, Design Systems',
    platform: 'Web Application (Admin & Student Portal)',
  },
  challengePoints: [
    'Every semester, KTU students depend on the university website to check their examination results.',
    'Thousands of students try accessing the portal simultaneously after results are published.',
    'Due to heavy traffic, the website can become slow or inaccessible.',
    'Students repeatedly refresh the website and retry their login attempts.',
    'Some students have to wait one or two days to access their results.',
  ],
  whatWeFound: [
    'We started looking beyond the university website to understand how colleges handle examination results.',
    'Each college receives consolidated examination result PDFs containing the grades of its students.',
    'These documents are handled by designated faculty members.',
    'This made us question whether the existing academic information could be made more accessible through SAMS.',
  ],
  studentNeeds: [
    'Wants to access results without unnecessary delays.',
    'Needs a clear semester-wise academic record.',
    'Wants to understand subject grades and overall performance.',
  ],
  facultyNeeds: [
    'Receives consolidated result PDFs.',
    'Needs to upload and process result documents.',
    'Needs to verify extracted student records.',
    'Needs a reliable way to publish and update results.',
  ],
  workflowSteps: [
    'KTU publishes semester results.',
    'College receives the consolidated result PDF.',
    'Faculty uploads the PDF to SAMS.',
    'A parser extracts individual student records.',
    'The system calculates SGPA and CGPA.',
    'Faculty verifies and publishes the results.',
    'Students access their individual results through SAMS.',
  ],
  directoryChallenge: [
    'Student information is spread across college email accounts and contact lists.',
    'Administrators need to identify students individually and organise them into the correct departments and academic-year groups.',
    'As the directory grows, maintaining these records becomes repetitive and time-consuming.',
  ],
  whyThisWorks: [
    'Reduces Administrative Workload.',
    'Improves Information Accessibility.',
    'Creates a More Structured System.',
    'Keeps Administrators in Control.',
  ],
  thingsLearned: [
    'Look Beyond the Obvious.',
    'Design for Efficiency, Not Just Appearance.',
    'Consider Exceptions, Not Just the Happy Path (e.g., Lateral Entry LET email patterns).',
    'Design Is an Iterative Process.',
    'Improved my skills in building scalable design systems using reusable components, structured variables and consistent design patterns.',
  ],
};
