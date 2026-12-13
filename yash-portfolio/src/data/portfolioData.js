export const PROFILE = {
  name: 'Yash Rawat',
  shortLogo: 'YR',
  headline: 'B.Tech CSE (AI/ML) · Immediate Joiner',
  summary:
    'B.Tech Computer Science (AI/ML) undergraduate and immediate joiner with hands-on backend, real-time computer vision, and full-stack experience: low-latency systems on Node.js, FastAPI, MongoDB, Redis, and PyTorch. Smart India Hackathon 2024 Finalist with internship experience in backend engineering and applied CV.',
  email: 'yashrawat5549@gmail.com',
  phone: '+91-8851998403',
  phoneHref: 'tel:+918851998403',
  linkedin: 'https://www.linkedin.com/in/yash-rawat0947/',
  linkedinLabel: 'linkedin.com/in/yash-rawat0947',
  github: 'https://github.com/YashRawat0947',
  githubLabel: 'github.com/YashRawat0947',
  portfolio: 'https://portfolio-main-nine-black.vercel.app/',
  chatLive: 'https://ai-chatbot-silk-eight-19.vercel.app/',
  leetcodeUsername: 'yashrawat2006',
  resumeUrl: '/Yash_Rawat_Resume.pdf',
  location: 'India',
  university: 'Galgotias University',
  degree: 'B.Tech in Computer Science and Engineering (AI/ML)',
  cgpa: '7.4',
};

export const HERO_TITLES = [
  'AI / ML & Computer Vision Engineer',
  'Low-Latency Backend Developer',
  'Full-Stack Engineer (Node · FastAPI · React)',
  'Multimodal LLM Systems Builder',
  'Smart India Hackathon 2024 Finalist',
];



export const CERTIFICATES = {
  oicl: {
    id: 'oicl',
    title: 'AI Engineer Internship Completion Letter',
    shortTitle: 'Oriental Insurance (OICL)',
    role: 'AI Engineer Intern — IT Department',
    issuer: 'The Oriental Insurance Company Limited',
    period: '17 Jul 2026 – 08 Sep 2026',
    issuedOn: '09 Oct 2026',
    reference: 'Corporate Office · Deptt.: IT · Signed by Chief Manager',
    image: '/certificates/oicl-internship.jpg',
    accent: '#f59e0b',
    summary:
      'Led end-to-end development of an AI-powered Car Damage Assessment prototype for Motor Claims using YOLOv8 and fine-tuned ResNet-50, covering data preparation, training, evaluation, and repair-cost integration.',
  },
  threeW: {
    id: 'threeW',
    title: 'Certificate of Internship — Backend Development',
    shortTitle: '3W Business Pvt. Limited',
    role: 'Backend Developer Intern',
    issuer: '3W Business Private Limited',
    period: '06 Nov 2024 – 17 Feb 2025',
    issuedOn: 'Feb 2025',
    reference: 'Serial No: 3W_C_2025_0003 · Signed by Himanshu Singh, Founder & CEO',
    image: '/certificates/3w-internship.jpg',
    accent: 'var(--cyan)',
    summary:
      'Contributed to the 3W development team with a deep focus on back-end engineering, delivering the Socket.IO real-time bidirectional chat and live notifications module.',
  },
  sih: {
    id: 'sih',
    title: 'Smart India Hackathon 2024 Certificate',
    shortTitle: 'SIH 2024 · IIT Gandhinagar',
    role: 'National Finalist · Problem Statement ID: 1727',
    issuer: "Ministry of Education · AICTE · MoE's Innovation Cell",
    period: 'Dec 10–13, 2024',
    issuedOn: 'Dec 2024',
    reference: 'Nodal Center: IIT Gandhinagar · Partners: SBI Foundation, TCS, Hack2Skill',
    image: '/certificates/sih-2024.jpg',
    accent: 'var(--orange)',
    summary:
      'Represented as a Grand Finale participant and Smart India Hackathon 2024 Finalist at IIT Gandhinagar under Problem Statement ID 1727.',
  },
};

export const EXPERIENCES = [
  {
    id: 'oicl',
    badge: 'Completed · Certified',
    role: 'AI Engineer Intern',
    company: 'The Oriental Insurance Company Ltd.',
    department: 'IT Department · Corporate Office, New Delhi',
    period: 'Jul 2026 – Sep 2026',
    exactDates: '17 Jul 2026 – 08 Sep 2026',
    accent: '#f59e0b',
    accentRgb: '245, 158, 11',
    certificateId: 'oicl',
    certificateLabel: 'View Official Letter',
    pipeline: [
      'Single Vehicle Photo',
      'YOLOv8 Part Localization',
      'ResNet-50 Severity (Minor / Moderate / Severe)',
      'Part-Wise Repair Cost Breakdown',
    ],
    highlights: [
      {
        title: 'Two-Stage Computer Vision Pipeline',
        desc: 'Designed a two-stage CV pipeline where YOLOv8 detects and localizes components (bumper, hood, door, etc.) and a fine-tuned ResNet-50 classifies part severity (minor, moderate, severe).',
      },
      {
        title: 'End-to-End Repair Cost Workflow',
        desc: 'Built an end-to-end repair cost estimation workflow converting a single uploaded vehicle image into part-wise severity and cost breakdowns, streamlining manual motor claims assessment.',
      },
      {
        title: 'Concept-to-Prototype Ownership',
        desc: 'Managed data preparation, model training, evaluation, and integration from concept to a working Motor Claims prototype.',
      },
    ],
    stack: ['Python', 'YOLOv8', 'ResNet-50', 'PyTorch', 'OpenCV', 'Computer Vision'],
  },
  {
    id: 'threeW',
    badge: 'Completed · Certified',
    role: 'Backend Developer Intern',
    company: '3W Business Pvt. Limited',
    department: 'Serial No: 3W_C_2025_0003',
    period: 'Nov 2024 – Feb 2025',
    exactDates: '06 Nov 2024 – 17 Feb 2025',
    accent: 'var(--cyan)',
    accentRgb: '0, 245, 255',
    certificateId: 'threeW',
    certificateLabel: 'View Certificate',
    pipeline: [
      'Client Event',
      'Socket.IO Bidirectional Channel',
      'Live Platform Notifications',
    ],
    highlights: [
      {
        title: 'Real-Time Chat Module',
        desc: 'Engineered a real-time chat module using Socket.IO, enabling low-latency bidirectional messaging across the platform.',
      },
      {
        title: 'Live Platform Notifications',
        desc: 'Powered live, event-driven notification updates alongside real-time user conversations.',
      },
      {
        title: 'Back-End Engineering Focus',
        desc: 'Contributed to the 3W development team with a strong focus on back-end architecture and reliable communication flows.',
      },
    ],
    stack: ['Node.js', 'Socket.IO', 'REST APIs', 'JavaScript', 'WebSockets'],
  },
];

export const EDUCATION = [
  {
    id: 'galgotias',
    degree: 'B.Tech — Computer Science & Engineering (AI/ML)',
    institution: 'Galgotias University',
    period: '2023 – Present',
    badge: 'CGPA 7.4',
    scoreLabel: 'CGPA',
    scoreValue: '7.4 / 10',
    pct: 74,
    side: 'right',
    accent: 'var(--purple-bright)',
    accentRgb: '124, 58, 237',
    subtitle: 'Undergraduate · AI & ML Specialization',
    icon: 'graduation',
  },
  {
    id: 'school',
    degree: 'Class XII — CBSE',
    institution: 'Bal Bhavan Public Sr. Sec. School',
    period: 'April 2022 – May 2023',
    badge: '76%',
    scoreLabel: 'Aggregate',
    scoreValue: '76 / 100',
    pct: 76,
    side: 'left',
    accent: 'var(--green)',
    accentRgb: '0, 255, 136',
    subtitle: 'Senior Secondary',
    icon: 'school',
  },
];

export const PROJECTS = [
  {
    id: 'isl',
    featured: true,
    badge: 'FLAGSHIP RESEARCH & CV SYSTEM',
    name: 'Context-Aware Real-Time Indian Sign Language (ISL) Translator',
    tagline: 'Fully offline multi-lingual sign-to-speech engine with webcam-shift robustness',
    accent: 'var(--cyan)',
    github: 'https://github.com/YashRawat0947',
    metrics: [
      { value: '97.94%', label: 'Top-1 Accuracy', sub: '100.0% Top-5 · 0.979 MCC' },
      { value: '96.91%', label: 'Combined Shift Acc', sub: 'vs. 80.41% unaugmented' },
      { value: '1.79 ms', label: 'CV Latency', sub: '<1 ms deterministic NLP' },
      { value: '1.000', label: 'BLEU-4 Score', sub: '4 Languages · pytest verified' },
    ],
    pipeline: [
      '69 MediaPipe Holistic Landmarks',
      '579-dim Savitzky–Golay Kinematics & NMM',
      '3-Layer PyTorch SignTransformer',
      'SOV→SVO + NMM Mood Engine',
      'EN / HI / TA / BN + pyttsx3',
    ],
    bullets: [
      'Built an offline ISL translator for 57 dynamic INCLUDE signs (1,055 clips) & 158 combined classes (1,742 clips) using 579-dim Savitzky–Golay kinematic, angle & NMM geometry over 69 MediaPipe Holistic landmarks.',
      'Trained a Webcam-Robust 3-Layer PyTorch SignTransformer (embedded MLPs, camera-shift augmentation, 48 <IDLE> clips), achieving 97.94% Top-1 / 100.0% Top-5 accuracy (0.979 MCC, 1.79 ms latency) and 96.91% under combined shifts (vs. 80.41%).',
      'Added a zero-hallucination deterministic SOV-to-SVO grammar and NMM mood engine producing English, Hindi, Tamil, and Bengali text with pyttsx3 speech (<1 ms NLP latency, BLEU-4 = 1.000; verified with pytest).',
    ],
    tags: [
      'Python',
      'PyTorch',
      'MediaPipe',
      'OpenCV',
      'Scikit-Learn',
      'NumPy',
      'Pandas',
      'SciPy',
      'pyttsx3',
      'pytest',
    ],
  },
  {
    id: 'damage-analyzer',
    featured: true,
    badge: 'PROMPT ENGINEERING & LOCAL VLM PIPELINE',
    name: 'Multimodal Vehicle Damage Analyzer',
    tagline: 'Structured-JSON Gemini inspection & two-stage local Qwen2.5-VL + Gemma pipeline',
    accent: '#f59e0b',
    github: 'https://github.com/YashRawat0947',
    metrics: [
      { value: 'JSON', label: 'Strict Schema', sub: 'Angle · Visible · Hidden' },
      { value: '4 Photos', label: 'Single Call', sub: 'Qwen2.5-VL Multi-View' },
    ],
    pipeline: [
      '4 Car Photos',
      'Qwen2.5-VL / Gemini Structured Vision',
      'Gemma Cost & Severity Report',
    ],
    bullets: [
      'Engineered prompts for Gemini that identify the visible vehicle angle, list only visible damage, infer likely hidden damage, and return strictly structured JSON (severity, affected parts, driveability).',
      'Built a local two-stage LLM pipeline: Qwen2.5-VL analyses four car photos in one call and Gemma generates downloadable severity and repair-cost reports.',
    ],
    tags: ['Python', 'Streamlit', 'Gemini API', 'Qwen2.5-VL', 'Gemma'],
  },
  {
    id: 'chat2',
    featured: true,
    badge: 'LOW-LATENCY REAL-TIME FULL-STACK',
    name: 'Real-Time Chat Platform (Chat-2)',
    tagline: 'Async Socket.IO messaging rooms with an auto-joining contextual AI ChatBot agent',
    accent: 'var(--purple-bright)',
    github: 'https://github.com/YashRawat0947',
    live: 'https://ai-chatbot-silk-eight-19.vercel.app/',
    liveLabel: 'Live · Chat-2',
    metrics: [
      { value: 'Auto-Join', label: 'ChatBot Agent', sub: 'Contextual Room Replies' },
      { value: 'JWT + WS', label: 'Secured Async', sub: 'Socket.IO · MongoDB' },
    ],
    pipeline: [
      'React Client + JWT',
      'Node.js + Socket.IO Rooms',
      'Contextual AI Bot + MongoDB',
    ],
    bullets: [
      'Built a ChatBot backend with Node.js, integrating an intelligent agent that auto-joins chat rooms for real-time contextual responses alongside live users.',
      'Architected async real-time messaging via Socket.IO with MongoDB and JWT-secured authentication.',
    ],
    tags: ['Node.js', 'React.js', 'MongoDB', 'Socket.IO', 'JWT'],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    variant: 'cyan',
    items: ['Python', 'Java', 'JavaScript', 'Go', 'C++ (Primary)', 'SQL'],
  },
  {
    title: 'Backend & APIs',
    variant: 'purple',
    items: ['FastAPI', 'Node.js', 'Flask', 'Django', 'REST APIs', 'Socket.IO', 'JWT Authentication'],
  },
  {
    title: 'Databases',
    variant: 'green',
    items: ['MongoDB (NoSQL)', 'PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    title: 'Frontend & Core CS',
    variant: 'orange',
    items: ['React.js', 'Next.js', 'AngularJS', 'DSA', 'OOP', 'DBMS', 'Operating Systems'],
  },
  {
    title: 'Machine Learning & AI',
    variant: 'cyan',
    items: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-Learn',
      'MediaPipe',
      'OpenCV',
      'NumPy',
      'Pandas',
      'SciPy',
      'Hugging Face',
      'Transformers',
      'YOLOv8',
      'Structured-JSON LLMs (Gemini, Qwen2.5-VL, Gemma)',
      'AI Agents',
    ],
  },
  {
    title: 'Tools',
    variant: 'purple',
    items: ['Git', 'GitHub', 'Docker', 'AWS', 'pytest', 'Cursor', 'Claude'],
  },
];

export const ENGINEERING_PILLARS = [
  {
    title: 'Applied Computer Vision',
    stack: 'PyTorch · YOLOv8 · ResNet-50 · MediaPipe · OpenCV',
    desc: 'Two-stage detection + severity classification and 69-landmark real-time kinematic Transformers.',
    color: 'var(--cyan)',
  },
  {
    title: 'Low-Latency Backends',
    stack: 'FastAPI · Node.js · Socket.IO · Redis · MongoDB · PostgreSQL',
    desc: 'Async WebSockets, JWT-secured REST services, and low-latency caching & persistence.',
    color: 'var(--purple-bright)',
  },
  {
    title: 'Multimodal & Agentic LLMs',
    stack: 'Gemini API · Qwen2.5-VL · Gemma · Structured JSON',
    desc: 'Schema-enforced VLM inspection, multi-photo local inference, and room-aware chat agents.',
    color: 'var(--orange)',
  },
  {
    title: 'Full-Stack & Quality',
    stack: 'React.js · Next.js · Docker · AWS · pytest · C++ (DSA)',
    desc: 'Production UIs, containerized services, and deterministic pytest-verified engines.',
    color: 'var(--green)',
  },
];
