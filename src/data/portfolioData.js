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

export const LINKS = {
  resume: 'https://framerusercontent.com/assets/hSCTZOqrIFFY2JB7zOwmnoOPXw.pdf',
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

export const ABOUT_EXPERIENCE = [
  {
    org: 'DESH KEYBOARD',
    role: 'UX Designer (Freelance) · Remote / Jun 2026 - Aug 2026',
    description:
      'Conducted UX audits to identify usability issues, performed competitive analysis to pinpoint gaps, and suggested UX improvements to simplify app usage and retention.',
  },
  {
    org: 'TINKERHUB',
    role: 'Media Team Design Intern · Remote / Jul 2025 - Jan 2026',
    description:
      'Designed 40+ event creatives and digital assets, maintaining visual consistency across digital campaigns while delivering rapid design iterations under tight deadlines.',
  },
  {
    org: 'MULEARN',
    role: 'UI/UX IG Lead · GEC Palakkad / Jan 2025 - Present',
    description:
      'Leading the UI/UX Interest Group, mentoring aspiring designers, conducting design sessions, facilitating peer reviews, and collaborating with tech teams on product initiatives.',
  },
];

export const ABOUT_CERTIFICATIONS = [
  {
    title: 'DESIGNING USER INTERFACES AND EXPERIENCES (UI/UX)',
    issuer: 'IBM (Coursera)',
    description:
      'Focuses on UI/UX design principles, usability, accessibility, and interactive prototyping.',
  },
  {
    title: 'HONORS CERTIFICATION IN UI/UX',
    issuer: 'IBM',
    description:
      'Earned honors distinction applying user-centered workflows, heuristic evaluation, and design systems.',
  },
];

export const DESH_KEYBOARD_DATA = {
  overview: {
    type: 'Freelance project',
    role: 'UX/UI Designer',
    focus: 'UX Audit, Feature Discoverability, Onboarding, Accessibility',
    platform: 'Mobile application',
  },
  observations: [
    {
      group: '20–40 age group',
      points: [
        'Generally responded well to the available features.',
        'Some users still missed the Voice Typing feature.',
      ],
    },
    {
      group: '40–50 age group',
      points: [
        'Found it difficult to locate certain keyboard features.',
        'Often needed trial and error or guidance before using them correctly.',
      ],
    },
    {
      group: 'Above 50 age group',
      points: [
        'Struggled to identify features within the keyboard.',
        'Frequently needed assistance to understand what to select and how to proceed.',
      ],
    },
  ],
  findings: [
    {
      num: '01.',
      title: 'Poor feature discoverability',
      body: 'Important features were not immediately noticeable to users.',
    },
    {
      num: '02.',
      title: 'Unclear feature selection',
      body: 'Users were unsure which option to choose and how to proceed.',
    },
    {
      num: '03.',
      title: 'Missing first-time guidance',
      body: 'The existing experience did not sufficiently guide users who were unfamiliar with the keyboard.',
    },
    {
      num: '04.',
      title: 'Different levels of user confidence',
      body: 'Some users could configure the keyboard independently, while others needed assistance.',
    },
  ],
  priorities: {
    p1: [
      {
        no: '01',
        decision: 'Investigate discoverability before adding features',
        reason: 'Existing features were being overlooked.',
      },
      {
        no: '02',
        decision: 'Make onboarding optional',
        reason: 'Users have different levels of familiarity.',
      },
      {
        no: '03',
        decision: 'Introduce audio-assisted guidance',
        reason: 'Written instructions alone were not effective for some users.',
      },
      {
        no: '04',
        decision: 'Make feature selection easier to understand',
        reason: 'Users struggled to identify which option to choose.',
      },
    ],
    p2: [
      {
        no: '05',
        decision: 'Use Malayalam as the primary onboarding language',
        reason: 'Makes instructions familiar to the intended audience.',
      },
      {
        no: '06',
        decision: 'Break onboarding into focused learning steps',
        reason: 'Helps users understand individual features.',
      },
      {
        no: '07',
        decision: 'Explore repeatable audio guidance',
        reason: 'Gives users the opportunity to listen again when needed.',
      },
    ],
    p3: [
      {
        no: '08',
        decision: 'Use clear, action-oriented button labels',
        reason: 'Helps users understand the purpose of each action.',
      },
    ],
  },
  stories: [
    {
      no: 'DECISION 01',
      title: 'Investigate discoverability before adding features',
      priority: 'P1 · Strategic',
      problem:
        'The keyboard already offered useful features, but users struggled to locate them. Voice Typing was one example of a feature that frequently went unnoticed.',
      alternatives: [
        'Add more visible features.',
        'Redesign the entire keyboard.',
        'Understand why users were overlooking the existing features first.',
      ],
      decision:
        'I started with a UX audit and observations across different age groups to identify the actual discoverability issues.',
      outcome:
        'This shifted the focus from adding functionality to making existing functionality easier to find.',
    },
    {
      no: 'DECISION 02',
      title: 'Make onboarding optional',
      priority: 'P1 · Strategic',
      problem:
        'Not every user needs guidance. Experienced users may prefer to start using the keyboard immediately.',
      alternatives: [
        'Show onboarding to every user.',
        'Remove onboarding entirely.',
        'Let users decide whether they need assistance.',
      ],
      decision:
        'I introduced two paths: സഹായം വേണം (Need Help) and ഇപ്പോൾ വേണ്ട (Not Now).',
      outcome:
        'Users could choose whether to enter the learning experience or proceed without it.',
    },
    {
      no: 'DECISION 03',
      title: 'Introduce audio-assisted guidance',
      priority: 'P1 · Strategic',
      problem:
        'The initial onboarding relied on written instructions. During testing, my parents skipped the content and directly tapped the buttons.',
      alternatives: [
        'Keep the written instructions.',
        'Reduce the amount of text.',
        'Introduce audio assistance alongside written instructions.',
      ],
      decision:
        'I introduced audio assistance on the early onboarding screens.',
      outcome:
        'During retesting, my parents were able to understand the instructions and act accordingly.',
    },
    {
      no: 'DECISION 04',
      title: 'Make feature selection easier to understand',
      priority: 'P1 · Strategic',
      problem:
        'Users were unsure which keyboard option to select and how to use the available features.',
      decision:
        'I focused the onboarding experience on helping users understand the keyboard and its available features.',
      outcome:
        'The revised experience aimed to reduce confusion during first-time setup.',
    },
    {
      no: 'DECISION 05',
      title: 'Use Malayalam as the primary onboarding language',
      priority: 'P2 · Supporting',
      problem: 'Instructions are only useful when users can understand them comfortably.',
      decision:
        "I used Malayalam as the primary language for onboarding, considering the application's intended audience.",
      outcome:
        'The guidance was presented in a language familiar to the primary users.',
    },
    {
      no: 'DECISION 06',
      title: 'Break onboarding into focused learning steps',
      priority: 'P2 · Supporting',
      problem:
        'Presenting multiple instructions together can make it difficult to understand individual features.',
      decision:
        'I explored organising the learning experience around individual feature explanations.',
      outcome:
        'Expected benefit: Users could focus on understanding one feature at a time.',
    },
    {
      no: 'DECISION 07',
      title: 'Explore repeatable audio guidance',
      priority: 'P2 · Supporting',
      problem:
        'Users may not understand an instruction the first time they hear it.',
      decision:
        'I identified repeatable audio guidance as an opportunity to make the learning experience more flexible.',
      outcome:
        'Expected benefit: Users could listen again whenever they needed additional assistance.',
    },
    {
      no: 'DECISION 08',
      title: 'Use clear, action-oriented button labels',
      priority: 'P3 · Interaction',
      problem: 'Users need to understand what each action will do.',
      decision:
        'I used direct Malayalam labels: “സഹായം വേണം” and “ഇപ്പോൾ വേണ്ട”.',
      outcome:
        'The choices communicate whether users want assistance or prefer to skip onboarding.',
    },
  ],
};

export const SAMSGEC_DATA = {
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
