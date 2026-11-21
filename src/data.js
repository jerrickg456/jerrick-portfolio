const B = import.meta.env.BASE_URL;
export const img = (name) => `${B}gallery/${name}.webp`;

export const profile = {
  name: 'Jerrick Austin Manuel G',
  first: 'Jerrick Austin',
  last: 'Manuel G',
  handle: 'jerrickg456',
  email: 'jerrickaustinm@gmail.com',
  phone: '+91 8300914404',
  github: 'https://github.com/jerrickg456',
  linkedin: 'https://linkedin.com/in/jerrick-austin-manuel-g/',
  whatsapp: 'https://wa.me/918300914404',
  roles: ['an AI / ML Engineer', 'a Full-Stack Developer', 'a Hackathon Winner', 'a GenAI Builder'],
};

export const stats = [
  { value: 6, suffix: '+', label: 'Hackathon prizes' },
  { value: 15, suffix: '+', label: 'Projects built' },
  { value: 8.49, decimals: 2, label: 'CGPA · B.Tech IT' },
  { value: 18, suffix: '', label: 'Certifications' },
];

export const skills = [
  { title: 'Languages', tint: '#a78bfa', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'Kotlin', 'Dart', 'C', 'HTML/CSS'] },
  { title: 'Frameworks', tint: '#22d3ee', items: ['React', 'Next.js', 'Node/Express', 'FastAPI', 'Flask', 'Flutter', 'Streamlit'] },
  { title: 'AI / ML', tint: '#f472b6', items: ['Scikit-learn', 'Pandas', 'NumPy', 'Prophet', 'PyTorch', 'YOLOv8', 'LLMs & Agents', 'PennyLane (QML)'] },
  { title: 'Data & Cloud', tint: '#34d399', items: ['AWS (Lambda, S3, Athena)', 'MongoDB', 'MySQL', 'Postgres', 'Supabase', 'Spark'] },
  { title: 'Tools', tint: '#fbbf24', items: ['Git & GitHub', 'VS Code', 'Antigravity', 'n8n'] },
];

export const tech = ['Python', 'Java', 'TypeScript', 'React', 'AWS', 'Scikit-learn', 'PyTorch', 'FastAPI', 'Kotlin', 'Flutter', 'Node.js', 'MongoDB', 'MySQL', 'n8n', 'Next.js', 'Solidity', 'YOLOv8', 'Spark', 'Supabase', 'Pandas'];

const GH = 'https://github.com/jerrickg456/';

// featured: true → big tile with artwork in the Experiments room
export const projects = [
  {
    title: 'SonicMesh',
    subtitle: 'Infrastructure-free acoustic network',
    description:
      'One-to-many messaging between nearby Android phones using only their speakers and microphones — no internet, Wi-Fi, Bluetooth or cellular. Flutter UI on top of a native Kotlin DSP engine (continuous-phase FSK, Goertzel + FFT).',
    tags: ['Flutter', 'Kotlin', 'DSP', 'FSK', 'Android'],
    color: '#00e5ff',
    cat: 'Mobile & Systems',
    repo: GH + 'X022_AD02',
    featured: true,
    art: 'sonic',
  },
  {
    title: 'QDiff-GAN',
    subtitle: 'Quantum-conditioned diffusion-GAN',
    description:
      'Research software testing whether a simulated quantum circuit can condition a diffusion model for synthetic breast-histopathology images, refined by a residual GAN and evaluated with an EfficientNet classifier — with patient-level splits.',
    tags: ['PennyLane', 'PyTorch', 'Diffusion', 'GAN', 'FastAPI', 'React'],
    color: '#c084fc',
    cat: 'Quantum',
    repo: GH + 'qgan_cancer',
    featured: true,
    art: 'quantum',
  },
  {
    title: 'AgentMatch',
    subtitle: 'AI agents that date on your behalf',
    description:
      'An agentic matchmaking platform: each person gets an AI agent built from their public LinkedIn and Instagram, and the agents “date” each other to surface the best match. Orchestrated with n8n workflows.',
    tags: ['TypeScript', 'AI Agents', 'n8n', 'LLMs'],
    color: '#f472b6',
    cat: 'AI Agents',
    repo: GH + 'AgentMatch',
    featured: true,
    art: 'agents',
  },
  {
    title: 'Vernex SAR',
    subtitle: 'Hybrid quantum-classical radar segmentation',
    description:
      'Built for THALES QAC 2026: segments synthetic-aperture-radar imagery (MSTAR) with a U-Net baseline, a differentiable variational quantum feature path and Potts-MRF refinement, plus metrics and visual reports.',
    tags: ['Python', 'Quantum ML', 'U-Net', 'Computer Vision'],
    color: '#fbbf24',
    cat: 'Quantum',
    repo: GH + 'Vernex_SAR',
    featured: true,
    art: 'radar',
  },
  {
    title: 'Off By An Hour',
    subtitle: 'LLM eval for time-zone code',
    description:
      'An eval of whether AI models write correct time-zone and daylight-saving code: 10 realistic bug tickets, 135 hidden tests and a grader validated against deliberately buggy solutions, with a Next.js results explorer.',
    tags: ['Python', 'LLM Evals', 'Next.js'],
    color: '#38bdf8',
    cat: 'AI Agents',
    repo: GH + 'micro-eval-',
  },
  {
    title: 'Wifi Sense AI',
    subtitle: 'Campus Wi-Fi anomaly detection',
    description:
      'AI-powered campus Wi-Fi analytics on AWS (Lambda, API Gateway, S3, Athena): anomaly detection, Prophet peak-usage prediction, real-time cloud dashboards and an AI assistant for network insights.',
    tags: ['React', 'Python', 'AWS', 'Scikit-learn', 'Prophet', 'Groq AI'],
    color: '#a78bfa',
    cat: 'Cloud & Data',
    repo: GH + 'Wifi-Monitoring',
  },
  {
    title: 'MediClear',
    subtitle: 'Dual-mode healthcare AI agent',
    description:
      'A dual-mode AI agent for healthcare, with OCR for reading medical documents. Full-stack TypeScript: React client, Express server and Drizzle ORM.',
    tags: ['TypeScript', 'React', 'Express', 'OCR'],
    color: '#34d399',
    cat: 'AI Agents',
    repo: GH + 'MediClear',
  },
  {
    title: 'Safety Vision AI',
    subtitle: 'Safety-equipment detection',
    description:
      'YOLOv8 detector for safety equipment — oxygen and nitrogen tanks, fire extinguishers, first-aid boxes, alarms and emergency phones — with a FastAPI web app to upload images and see detections.',
    tags: ['Python', 'YOLOv8', 'FastAPI'],
    color: '#fb923c',
    cat: 'Vision',
    repo: GH + 'Safety-Vision-AI',
  },
  {
    title: 'Content Voicer',
    subtitle: 'Offline AI text-to-speech studio',
    description:
      'Local, offline-first TTS studio powered by Kokoro-82M: 50+ natural voices, speed control, live visualiser and one-click MP3/WAV/FLAC downloads, served with FastAPI.',
    tags: ['Python', 'Kokoro-82M', 'FastAPI', 'TTS'],
    color: '#f87171',
    cat: 'Voice',
    repo: GH + 'content-voicer',
  },
  {
    title: 'Voice-Sathi',
    subtitle: 'Voice assistant app',
    description:
      'A voice assistant application built full-stack in TypeScript — React client, Express server and a serverless Postgres database.',
    tags: ['TypeScript', 'React', 'Express', 'Postgres'],
    color: '#facc15',
    cat: 'Voice',
    repo: GH + 'Voice-Sathi',
  },
  {
    title: 'Care Connect',
    subtitle: 'Hospital voice-agent booking',
    description:
      'AI voice agent that books hospital appointments: Vapi voice agent, React front end, Node/Express + MySQL back end and n8n for automated confirmation emails.',
    tags: ['React', 'Node.js', 'MySQL', 'Vapi', 'n8n'],
    color: '#2dd4bf',
    cat: 'Voice',
    repo: GH + 'Care-connect',
  },
  {
    title: 'Competitor Tracker',
    subtitle: 'Market competitor analysis',
    description: 'A Python tool for tracking competitors and analysing the market landscape.',
    tags: ['Python', 'Data Analysis'],
    color: '#94a3b8',
    cat: 'Cloud & Data',
    repo: GH + 'Competitor-Tracker',
  },
  {
    title: 'FairFace Classifier',
    subtitle: 'Face-attribute deep learning',
    description: 'Streamlit app running a PyTorch ResNet-34 trained on the FairFace dataset to classify face images.',
    tags: ['PyTorch', 'ResNet-34', 'Streamlit'],
    color: '#e879f9',
    cat: 'Vision',
    repo: GH + 'FairFace-Race-Classifier',
  },
  {
    title: 'VoltChain',
    subtitle: 'Blockchain-powered EV charging',
    description:
      'Decentralised EV charging platform on Avalanche: Solidity smart contracts for transparent billing, OCPP charger integration, MetaMask crypto payments and real-time monitoring.',
    tags: ['Solidity', 'Avalanche', 'Web3.js', 'React.js', 'Node.js', 'MetaMask'],
    color: '#22d3ee',
    cat: 'Web3',
  },
  {
    title: 'Vernacure',
    subtitle: 'Multilingual AI InsurTech',
    description:
      'Multilingual AI voice and chat platform for insurance — regional-language support, policy comparison and an intelligent insurance copilot. Flutter app with n8n workflows, Pinata (IPFS) storage and Groq AI.',
    tags: ['Flutter', 'n8n', 'Pinata', 'Groq AI'],
    color: '#4ade80',
    cat: 'Voice',
  },
];

export const wins = [
  { rank: '1st', title: 'MIT XO Hackathon', where: '1st place', tier: 'gold' },
  { rank: '1st', title: 'Puducherry Police Hackathon', where: '1st place · Puducherry Police × MVIT', tier: 'gold', photo: img('stage-group') },
  { rank: '1st', title: 'Hack Fusion 1.0', where: 'Winner · Jeppiaar Institute of Technology', tier: 'gold', photo: img('jeppiaar-award') },
  { rank: '3rd', title: 'Innovators Day Hackathon', where: '3rd place · hardware track', tier: 'bronze', photo: img('axis-third-prize') },
  { rank: '4th', title: 'AI Ignite Hackathon', where: '4th position · Sri Manakula Vinayagar Engineering College', tier: 'silver', photo: img('ai-ignite-stage') },
  { rank: '6th', title: 'Swafinix AI Agents Hackathon', where: '6th rank · national level', tier: 'violet' },
];

export const stackPhotos = [
  img('jeppiaar-trophy'),
  img('axis-third-prize'),
  img('ai-ignite-cheque'),
  img('certificates-team'),
  img('certificate-handover'),
  img('jeppiaar-award'),
];

// Gallery: category drives the filter chips
export const gallery = [
  { id: 'jeppiaar-trophy', cat: 'Wins', title: 'Hack Fusion 1.0', description: 'Trophy moment at Jeppiaar Institute of Technology' },
  { id: 'axis-third-prize', cat: 'Wins', title: 'Innovators Day · 3rd', description: 'Hardware track · ₹5,000' },
  { id: 'ai-ignite-cheque', cat: 'Wins', title: 'AI Ignite', description: 'National GenAI Hackathon prize ceremony' },
  { id: 'coding-auditorium', cat: 'Building', title: 'Heads down', description: 'Shipping through the night' },
  { id: 'me-hoodie', cat: 'Me', title: 'In the zone', description: 'Hood up, laptop open' },
  { id: 'jeppiaar-award', cat: 'Wins', title: 'On the podium', description: 'Jeppiaar Institute of Technology' },
  { id: 'ai-ignite-stage', cat: 'Stage', title: 'AI Ignite — 36 hours', description: "Nation's first agentic AI hackathon" },
  { id: 'certificates-team', cat: 'Wins', title: 'Certified', description: 'Certificates with the team' },
  { id: 'hackathon-backdrop-2', cat: 'Crew', title: 'Hackathon crew', description: 'Team photo at the venue' },
  { id: 'coding-lounge', cat: 'Building', title: 'Lounge build session', description: 'Prototyping with the squad' },
  { id: 'me-mirror', cat: 'Me', title: 'Monochrome', description: 'Off-screen' },
  { id: 'certificate-handover', cat: 'Wins', title: 'Recognition', description: 'Receiving the certificate' },
  { id: 'ai-ignite-hall', cat: 'Stage', title: 'Full house', description: 'AI Ignite closing ceremony' },
  { id: 'crew-selfie', cat: 'Crew', title: 'Selfie break', description: 'Between pitches' },
  { id: 'judging-1', cat: 'Building', title: 'Pitch to the judges', description: 'Walking through the demo' },
  { id: 'edutantr-team', cat: 'Crew', title: 'Team EduTantr', description: 'Showcase stall' },
  { id: 'stage-felicitation', cat: 'Wins', title: 'Puducherry Police Hackathon', description: 'Felicitation on stage — 1st place' },
  { id: 'coding-puducherry', cat: 'Building', title: 'Puducherry build day', description: 'Laptops out, ideas in' },
  { id: 'me-mask', cat: 'Me', title: 'Bored-ape mode', description: 'Hackathon swag gone wrong' },
  { id: 'hackathon-backdrop', cat: 'Crew', title: 'Squad goals', description: 'Before the grind' },
  { id: 'staircase-group', cat: 'Stage', title: 'Grand staircase', description: 'Hackathon participants' },
  { id: 'auditorium-selfie', cat: 'Crew', title: 'Front row', description: 'Waiting for results' },
  { id: 'certificate-campus', cat: 'Wins', title: 'Paper proof', description: 'Certificate in hand' },
  { id: 'coding-auditorium-2', cat: 'Building', title: 'Debug o’clock', description: 'Fixing it live' },
  { id: 'ai-ignite-stage-2', cat: 'Stage', title: 'Main stage', description: 'AI Ignite' },
  { id: 'stage-group', cat: 'Wins', title: 'Puducherry Police Hackathon', description: 'Valedictory & certificate distribution' },
  { id: 'edutantr-team-2', cat: 'Crew', title: 'EduTantr, again', description: 'Same team, new pose' },
  { id: 'christmas-crew', cat: 'Crew', title: 'Season’s greetings', description: 'Christmas with the crew' },
  { id: 'ai-ignite-group', cat: 'Wins', title: 'Prize distribution', description: 'AI Ignite National GenAI Hackathon' },
  { id: 'cit-night', cat: 'Me', title: 'I ♥ CIT', description: 'Late-night campus walk' },
]
  .map((g) => ({ ...g, img: img(g.id) }));

export const education = [
  { degree: 'B.Tech — Information Technology', school: 'Sri Manakula Vinayagar Engineering College, Puducherry', period: '2023 — 2027', grade: 'CGPA 8.49', current: true },
  { degree: 'HSC — Higher Secondary', school: 'St. Patrick Matric Higher Secondary School', period: '2022 — 2023', grade: '86.66%' },
  { degree: 'SSLC — Secondary School', school: 'St. Patrick Matric Higher Secondary School', period: '2020 — 2021', grade: '86%' },
];

export const certifications = [
  'AI–ML Virtual Internship (Google / AICTE)',
  'AWS Academy Cloud Foundations',
  'Web Development Fundamentals (Infosys Springboard)',
];

// ---------- v2 (room-based layout) ----------
export const experience = [
  { role: 'AI–ML Virtual Intern', org: 'EduSkills · AICTE · Google for Developers', period: 'Jan — Mar 2025', text: '10-week AI–ML internship: data preprocessing, model training, evaluation and deployment with Python and Scikit-learn.' },
  { role: 'Advisory Launchpad Program', org: 'PwC India', period: '2026', text: 'Completed PwC’s Advisory Launchpad Program for students.' },
  { role: 'Hackathon Builder', org: 'Many hackathons · many prizes', period: '2024 — now', text: 'Shipping AI prototypes in 24–36 hour sprints with my team — 1st at MIT XO, the Puducherry Police Hackathon and Hack Fusion 1.0, plus podiums at Innovators Day, AI Ignite and Swafinix.' },
  { role: 'Independent Projects', org: 'VoltChain · Wifi Sense AI · Vernacure', period: 'Ongoing', text: 'Blockchain EV charging, ML network analytics and multilingual AI InsurTech — designed and built end to end.' },
];

export const milestones = [
  { id: 'jeppiaar-trophy', label: 'Hack Fusion 1.0', note: '1st place', span: 'tall' },
  { id: 'axis-third-prize', label: 'Innovators Day', note: '3rd place · ₹5,000' },
  { id: 'stage-group', label: 'Puducherry Police', note: '1st place · Hackathon' },
  { id: 'ai-ignite-stage', label: 'AI Ignite', note: '4th position' },
  { id: 'jeppiaar-award', label: 'Hack Fusion 1.0', note: 'Jeppiaar Institute of Technology', span: 'wide' },
  { id: 'coding-auditorium', label: 'Build mode', note: 'Overnight sprint', span: 'tall' },
  { id: 'ai-ignite-cheque', label: 'AI Ignite', note: 'Prize ceremony' },
  { id: 'certificates-team', label: 'Certified', note: 'With the team' },
  { id: 'hackathon-backdrop-2', label: 'Hackathon crew', note: 'Squad photo', span: 'tall' },
  { id: 'certificate-handover', label: 'Recognition', note: 'Certificate handover' },
  { id: 'edutantr-team', label: 'EduTantr', note: 'Showcase' },
  { id: 'stage-felicitation', label: 'Puducherry Police Hackathon', note: 'Felicitation · 1st place', span: 'wide' },
  { id: 'coding-lounge', label: 'Prototype', note: 'Lounge session' },
];

const C = (name) => `${B}certs/${name}.webp`;

// Rendered from the PDFs in /cert (page 1 of each)
export const credentials = [
  { id: 'aiml-internship', title: 'AI–ML Virtual Internship', issuer: 'EduSkills · Google for Developers', date: 'Jan – Mar 2025', group: 'AI / ML' },
  { id: 'pwc-advisory-launchpad', title: 'Advisory Launchpad Program', issuer: 'PwC India', date: '2026', group: 'Industry' },
  { id: 'aws-cloud-foundations', title: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy · 20 hours', date: 'Sep 2024', group: 'Cloud' },
  { id: 'blockchain', title: 'Cracking Blockchain Program', issuer: 'First Academy of Blockchain Council, Dubai', date: 'Nov 2025', group: 'Blockchain' },
  { id: 'ccna-srwe', title: 'CCNA: Switching, Routing & Wireless Essentials', issuer: 'Cisco Networking Academy', date: 'Jun 2025', group: 'Networking' },
  { id: 'ccna-srwe-badge', title: 'CCNA SRWE — Course Completion', issuer: 'Cisco Networking Academy', date: 'Jun 2025', group: 'Networking' },
  { id: 'mongodb-basics', title: 'MongoDB Basics for Students', issuer: 'MongoDB · Credly badge', date: 'Jun 2025', group: 'Data' },
  { id: 'mongodb-intro', title: 'Introduction to MongoDB', issuer: 'MongoDB University', date: 'Aug 2024', group: 'Data' },
  { id: 'mongodb-crud-insert-find', title: 'MongoDB CRUD: Insert & Find', issuer: 'MongoDB University', date: 'Aug 2024', group: 'Data' },
  { id: 'mongodb-crud-replace-delete', title: 'MongoDB CRUD: Replace & Delete', issuer: 'MongoDB University', date: 'Aug 2024', group: 'Data' },
  { id: 'flutter', title: 'Mobile App Development using Flutter', issuer: 'Infosys Springboard', date: 'Apr 2025', group: 'Web & Mobile' },
  { id: 'javascript', title: 'JavaScript', issuer: 'Infosys Springboard', date: 'Apr 2025', group: 'Web & Mobile' },
  { id: 'css3', title: 'CSS3', issuer: 'Infosys Springboard', date: 'Mar 2025', group: 'Web & Mobile' },
  { id: 'html5', title: 'HTML5 — The Language', issuer: 'Infosys Springboard', date: 'Mar 2025', group: 'Web & Mobile' },
  { id: 'matlab-image-processing', title: 'Image Processing Onramp', issuer: 'MathWorks', date: 'Aug 2024', group: 'AI / ML' },
].map((c) => ({ ...c, img: C(c.id) }));

export const ciscoBadge = C('cisco-verified');

// On the resume but no certificate file in /cert yet — shown as text cards
export const extraCredentials = [
  { title: 'AWS Academy Generative AI Foundations', issuer: 'AWS Academy', group: 'Cloud' },
  { title: 'Claude Platform 101 (Developer)', issuer: 'Anthropic', group: 'AI / ML' },
  { title: 'Programming in Java', issuer: 'NPTEL', group: 'Programming' },
];

export const softSkills = ['Leadership', 'Teamwork', 'Time Management', 'Problem Solving'];
