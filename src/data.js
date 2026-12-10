export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const sectionCopy = {
  about: {
    eyebrow: "About",
    title: "Building with intent, from data to interface.",
  },
  services: {
    eyebrow: "Services",
    title: "My Services",
    description:
      "Comprehensive solutions tailored to transform your ideas into powerful digital products",
  },
  achievements: {
    eyebrow: "Achievements",
    title: "Achievements & Recognition",
  },
  projects: {
    eyebrow: "Projects",
    title: "Selected work.",
    description: "AI systems, data products and full-stack builds.",
  },
  experience: {
    eyebrow: "Experience",
    title: "Where I’ve worked.",
  },
  education: {
    eyebrow: "Education",
    title: "Academic foundation.",
  },
  skills: {
    eyebrow: "Skills",
    title: "The toolkit.",
    description:
      "The languages, models and tools I use to move from prototype to production.",
  },
  contact: {
    eyebrow: "Contact",
  },
};

export const ui = {
  themeLight: "Switch to light theme",
  themeDark: "Switch to dark theme",
  openMenu: "Open navigation menu",
  closeMenu: "Close navigation menu",
  viewCode: "View code",
  backToTop: "Back to top",
  projectUnit: "project",
  projectPlural: "projects",
  primaryCta: "View my work",
  secondaryCta: "Get in touch",
  scrollCue: "Scroll to explore",
  featuredVisualLabel: "Agent loop",
};

export const profile = {
  name: "SriMathi S",
  brandFirst: "Srimathi",
  brandLast: "S",
  title: "AI Developer & Data Analyst",
  availability: "Available for opportunities",
  tagline:
    "Transforming ideas into elegant digital solutions through innovative design and powerful technology integrations.",
  footer: "© SriMathi Sivakumar · crafted with passion for AI & Data Science",
};

export const about = {
  paragraphs: [
    "I’m a passionate AI Developer and Data Analyst with a keen eye for building impactful digital solutions. My journey in tech started with curiosity about how things work, which grew into a passion for creating innovative solutions.",
    "With hands-on experience across frontend, backend and data analytics, I bring a holistic approach to every project. I believe great software should be both beautiful and functional.",
  ],
  sideCard: {
    kicker: "Graduated",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    school: "Sri Ramakrishna Engineering College",
    period: "2022 – 2026",
    score: "CGPA 7.4/10",
  },
  stats: [
    { value: "2", label: "Internships" },
    { value: null, label: "Projects", computed: "projectsLength" },
    { value: "4", label: "Months industry experience" },
  ],
};

export const services = [
  {
    number: "01",
    title: "Full Stack Development",
    description:
      "Building complete web applications with modern frontend frameworks and robust backend architectures.",
    icon: "stack",
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description:
      "Developing intelligent systems that learn from data to solve complex problems and drive automation.",
    icon: "neural",
  },
  {
    number: "03",
    title: "Data Analytics",
    description:
      "Transforming raw data into actionable insights through analysis, visualization and storytelling.",
    icon: "analytics",
  },
];

export const servicesBanner = {
  text: "Interested in collaborating? Let's create something amazing together!",
  cta: "Get In Touch",
  href: "#contact",
};

export const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/srimathi0717",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/srimathi-s-5071202b2",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:srimathisivakumar122@gmail.com",
    external: false,
  },
];

export const achievements = [
  {
    icon: "projects",
    title: "9+ Innovative AI/ML Projects",
    status: "Completed",
    source: "Personal Portfolio",
    description:
      "Built diverse projects spanning image processing, NLP, classification, and data analysis",
    date: "2023-2024",
    category: "Project Milestone",
  },
  {
    icon: "skill",
    title: "Hands-on Experience in End-to-End AI Development",
    status: "Ongoing",
    source: "Professional Development",
    description:
      "Proficiency in end-to-end ML pipeline development from data collection to deployment",
    date: "2024",
    category: "Technical Skill",
  },
  {
    icon: "certification",
    title: "Advanced Machine Learning & Deep Learning",
    status: "Completed",
    source: "Self-Paced Learning",
    description:
      "Mastered advanced ML concepts including neural networks, CNNs, and transfer learning",
    date: "2024",
    category: "Self-Learning",
  },
];

export const achievementStats = [
  { value: 9, suffix: "+", label: "Projects Completed" },
  { value: 1000, suffix: "s", label: "Lines of Code" },
  { value: null, suffix: "+", label: "Technologies", computed: "technologies" },
];

export const featuredProject = {
  eyebrow: "Featured system",
  title: "RAG Chatbot → Agentic RAG",
  status: "Ongoing",
  description:
    "A retrieval-augmented chatbot with a FastAPI backend, deployed publicly. Being upgraded into an agentic version that critiques and corrects its own answers.",
  tags: ["FastAPI", "LangGraph", "Qdrant / Chroma", "Reranking"],
  liveDemo: "",
  source: "",
  pipeline: ["Query", "Retrieve", "Rerank", "Generate", "Self-check"],
  caption:
    "↺ if the answer isn’t grounded in the sources, the agent rewrites the query and retries",
};

export const projects = [
  {
    id: "ai-expense-tracker-pro",
    title: "AI Expense Tracker Pro",
    category: "Full Stack",
    tagline: "Intelligent financial management powered by Google Gemini",
    description:
      'Full-stack expense tracker where users manage spending in natural language (e.g. "I spent $50 on sushi today"). Gemini-powered intent classification and entity extraction turn messages into structured records, with analytics dashboards and AI-generated spending insights.',
    highlights: [
      "Six intents: create, read, update, delete, compare, insights",
      "Rule-based regex fallback when the AI API is unavailable",
      'Session context for follow-ups like "change that to $50"',
    ],
    tags: ["Next.js", "Flask", "SQLAlchemy", "Google Gemini", "Python", "SQLite"],
    githubUrl: "https://github.com/srimathi0717/AI-Expense-Tracker-Pro",
  },
  {
    id: "image-captioning-system",
    title: "Image Captioning System",
    category: "AI/ML",
    repo: "Image-Captioning-System",
    description:
      "AI-based system that generates captions and detailed narratives from images with multilingual support.",
    tags: ["Python", "BLIP", "TensorFlow"],
    githubUrl: "https://github.com/srimathi0717/Image-Captioning-System",
  },
  {
    id: "traffic-sign-classification",
    title: "Traffic Sign Classification",
    category: "AI/ML",
    repo: "Traffic-signal-classification",
    description:
      "A machine learning model that classifies traffic signs with high accuracy using CNNs for road safety.",
    tags: ["Python", "TensorFlow", "CNN"],
    githubUrl: "https://github.com/srimathi0717/Traffic-signal-classification",
  },
  {
    id: "deepfake-detection",
    title: "Deepfake Detection",
    category: "AI/ML",
    repo: "Deepfake",
    description:
      "An AI-powered system to detect manipulated media using deep learning and facial recognition.",
    tags: ["Python", "Deep Learning", "OpenCV"],
    githubUrl: "https://github.com/srimathi0717/Deepfake",
  },
  {
    id: "flysmart",
    title: "Flysmart",
    category: "Full Stack",
    repo: "Flysmart",
    description:
      "A Flask flight scraper that helps users find the best flight deals by aggregating data from multiple sources.",
    tags: ["Flask", "Python", "Web Scraping"],
    githubUrl: "https://github.com/srimathi0717/flysmart",
  },
  {
    id: "sales-forecasting",
    title: "Sales Forecasting App",
    category: "Full Stack",
    repo: "sales-forecasting",
    description:
      "A data-driven application that predicts future sales trends using time series analysis and ML models.",
    tags: ["Python", "Streamlit", "Pandas"],
    githubUrl: "https://github.com/srimathi0717/sales-forecasting",
  },
  {
    id: "sentiment-analysis",
    title: "Sentiment Analysis for Product Reviews",
    category: "AI/ML",
    repo: "sentimental-analysis",
    description:
      "An NLP-powered sentiment analysis tool built with Streamlit for real-time text classification.",
    tags: ["Python", "NLP", "Streamlit"],
    githubUrl: "https://github.com/srimathi0717/sentimental-analysis",
  },
  {
    id: "success-tips-chatbot",
    title: "Chatbot for Success Tips",
    category: "AI/ML",
    repo: "tips-for-sucess",
    description:
      "An intelligent chatbot that provides personalized success tips and motivational guidance using NLP.",
    tags: ["Python", "NLP", "Flask"],
    githubUrl: "https://github.com/srimathi0717/tips-for-sucess",
  },
  {
    id: "bonafide-request-system",
    title: "Bonafide Request System",
    category: "Full Stack",
    repo: "bonafide",
    description:
      "A full-stack web application for managing and processing bonafide certificate requests with role-based access control.",
    tags: ["Full Stack", "Role-based access"],
    githubUrl: "https://github.com/srimathi0717/bonafide",
  },
];

export const experience = [
  {
    role: "AI/ML Intern",
    company: "InLighnX Global Pvt. Ltd",
    period: "Jun – Sep 2025",
    duration: "3 months",
    points: [
      "Developed multiple ML-based Streamlit applications, including credit card fraud detection, telecom churn prediction and energy consumption forecasting.",
      "Integrated Google Gemini Pro APIs for fake news detection and medical image classification.",
      "Applied RandomForestClassifier, Logistic Regression and Linear Regression to real-world problems.",
      "Gained hands-on experience deploying intelligent systems with intuitive interfaces and API integration.",
    ],
    tags: ["Python", "Streamlit", "Google Gemini", "ML Models"],
  },
  {
    role: "Internship Trainee",
    company: "QBrainX Inc",
    period: "Jun – Jul 2024",
    duration: "1 month",
    points: [
      "Built a RESTful API with FastAPI featuring CRUD operations, JWT authentication and role-based access.",
      "Used SQLAlchemy for ORM, PostgreSQL/MySQL for the database and Docker for deployment.",
      "Optimized queries and logic to reduce response time.",
      "Integrated Swagger UI for API documentation and Pytest for testing.",
      "Gained experience in scalable backends and asynchronous programming.",
    ],
    tags: ["FastAPI", "Python", "Docker", "PostgreSQL"],
  },
];

export const education = [
  {
    badge: "B.Tech",
    degree: "B.Tech, Artificial Intelligence & Data Science",
    school: "Sri Ramakrishna Engineering College",
    period: "2022 – 2026",
    scoreLabel: "CGPA",
    score: "7.4/10",
    status: "graduated",
  },
  {
    badge: "HSC",
    degree: "HSC (Higher Secondary Certificate)",
    school: "G.K.D Matriculation Higher Secondary School",
    period: "2021 – 2022",
    scoreLabel: "Percentage",
    score: "59.5%",
  },
  {
    badge: "SSLC",
    degree: "SSLC (Secondary School Leaving Certificate)",
    school: "G.K.D Matriculation Higher Secondary School",
    period: "2019 – 2020",
    scoreLabel: "Percentage",
    score: "72%",
  },
];

export const skillCategories = [
  {
    title: "Programming & Databases",
    icon: "code",
    skills: [
      "Python",
      "SQL",
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "SQLAlchemy",
      "JavaScript",
      "Java",
      "C",
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "brain",
    skills: [
      "Deep Learning",
      "Transformer Architectures",
      "Machine Learning",
      "Anomaly & Fraud Detection",
      "Risk Modeling",
      "Computer Vision",
      "Natural Language Processing (NLP)",
      "Feature Engineering",
      "TensorFlow",
      "scikit-learn",
      "Hugging Face",
      "OpenCV",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "Generative AI & LLMs",
    icon: "sparkles",
    skills: [
      "Large Language Models (LLMs)",
      "Vision-Language Models (VLMs)",
      "Document Understanding",
      "Retrieval-Augmented Generation (RAG)",
      "Embeddings",
      "Semantic Search",
      "Agentic AI",
      "AI Agents",
      "Tool Calling",
      "Structured Outputs",
      "Prompt Engineering",
      "Gemini API",
    ],
  },
  {
    title: "ML Systems, Serving & DevOps",
    icon: "server",
    skills: [
      "FastAPI",
      "REST APIs",
      "Real-Time Serving",
      "Data Pipelines",
      "Offline Benchmarks",
      "Guardrails",
      "Pydantic",
      "Docker",
      "Pytest",
      "Git",
      "GitHub",
      "JWT",
      "RBAC",
      "Swagger UI",
      "Flask",
      "Streamlit",
      "React.js",
      "HTML",
      "CSS",
      "Vercel",
      "Netlify",
    ],
  },
];

export const contact = {
  heading: "Let’s collaborate and build something great.",
  sub: "I’m open to AI/ML roles and always happy to discuss new projects.",
  links: [
    {
      id: "email",
      label: "Email",
      value: "srimathisivakumar122@gmail.com",
      href: "mailto:srimathisivakumar122@gmail.com",
      external: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "srimathi-s-5071202b2",
      href: "https://www.linkedin.com/in/srimathi-s-5071202b2",
      external: true,
    },
    {
      id: "github",
      label: "GitHub",
      value: "srimathi0717",
      href: "https://github.com/srimathi0717/",
      external: true,
    },
    {
      id: "phone",
      label: "Phone",
      value: "+91 86109 22362",
      href: "tel:+918610922362",
      external: false,
    },
  ],
};

export const codeUrl = (repo) => `https://github.com/srimathi0717/${repo}`;
