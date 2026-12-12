import {
  Mail,
  Linkedin,
  Github,
  Phone,
  Database,
  Server,
  Cpu,
  Layers
} from "lucide-react";

export const profileInfo = {
  name: "Lam Bao Duy",
  role: "Software Developer | Java Backend",
  tagline: "Information Technology | Nong Lam University HCMC",
  summary:
    "Building backend applications and RESTful APIs with Java 17 and Spring Boot. Project experience also includes mobile and web apps, AI-powered workflows, and deep learning with Python and TensorFlow.",
  location: "Ho Chi Minh City, Vietnam",
  phone: "0942544403",
  email: "lambaoduy2004@gmail.com",
  education: {
    school: "Nong Lam University Ho Chi Minh City",
    degree: "B.S. in Information Technology",
    period: "Sep. 2022 – Nov. 2026 (Expected Graduation: Nov. 2026)",
  },
  certification: {
    name: "TOEIC 615",
    description: "English Proficiency",
  },
};

export const projects = [
  {
    title: "English Flashcard Learning Platform",
    period: "Mar. 2026 – Jul. 2026",
    description:
      "Modular monolithic web platform with flashcard management, learning goals, streak tracking, JWT & Google OAuth2 RBAC, RabbitMQ async notifications, Cloudinary storage, and Docker containerization.",
    image:
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1080&q=80",
    tech: ["Java 17", "Spring Boot", "Spring Security", "React", "MongoDB", "RabbitMQ", "Docker"],
    links: [
      { label: "Live Demo", url: "https://fe-beelish-swart.vercel.app/" },
      { label: "Backend", url: "https://github.com/lambaoduy1807/BE_English_study_web" },
      { label: "Frontend", url: "https://github.com/Khoi-it/FE_BEELISH" },
    ],
    gradient: "from-indigo-500/20 to-violet-500/20",
  },
  {
    title: "StudyDocs – Document Sharing Platform",
    period: "Mar. 2026 – Aug. 2026",
    description:
      "Mobile academic document sharing application built with Flutter and Spring Boot. Supports Google OAuth2 authentication, university/faculty/subject categorization, user libraries, and Kafka-powered interaction notifications.",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1080&q=80",
    tech: ["Java 17", "Flutter", "Spring Boot", "Spring Security", "MongoDB", "Kafka"],
    links: [
      { label: "Video Demo", url: "https://www.youtube.com/watch?v=zAPVcRC4v4w" },
      { label: "Backend", url: "https://github.com/minhhien-e/Studydocs_BackEnd" },
      { label: "Frontend", url: "https://github.com/SubeoHocJava/StudyDocs_FrontEnd" },
    ],
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "AI-Powered Job Matching & CV Workflow",
    period: "2026",
    description:
      "Automated n8n orchestration workflow that collects job postings, retrieves CVs from Google Drive, extracts structured candidate profiles via AI, and evaluates job–candidate relevance using LLMs for PostgreSQL storage.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1080&q=80",
    tech: ["n8n", "LLM APIs", "REST APIs", "PostgreSQL", "Google Drive"],
    links: [],
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    title: "Network Intrusion Detection (Deep Learning)",
    period: "Feb. 2026 – Jun. 2026",
    description:
      "Deep learning pipeline on the UNSW-NB15 dataset (>2M network-flow records) with sliding-window sequence generation, RUS & class weights, comparing GRU, BiLSTM (88.45% accuracy), and CNN-LSTM models.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1080&q=80",
    tech: ["Python", "TensorFlow", "Keras", "Scikit-learn", "Pandas", "NumPy"],
    links: [
      { label: "Colab Notebook", url: "https://colab.research.google.com/drive/11rA-s-EHuZWJA_f99FcknY_8CicCFkP-?usp=sharing" },
      { label: "Report", url: "https://drive.google.com/file/d/1ck9jfce5AfkO35IvZV9Iilrpkfpbo1Nr/view?usp=drive_link" },
    ],
    live: "#",
    gradient: "from-rose-500/20 to-pink-500/20",
  },
];

export const socialLinks = [
  {
    icon: Github,
    label: "github.com/lambaoduy1807",
    url: "https://github.com/lambaoduy1807",
    color: "hover:text-slate-100",
  },
  {
    icon: Linkedin,
    label: "linkedin.com/in/lambaoduy1807",
    url: "https://www.linkedin.com/in/lambaoduy1807/",
    color: "hover:text-indigo-400",
  },
  {
    icon: Mail,
    label: "lambaoduy2004@gmail.com",
    url: "mailto:lambaoduy2004@gmail.com",
    color: "hover:text-amber-400",
  },
  {
    icon: Phone,
    label: "0942544403",
    url: "tel:0942544403",
    color: "hover:text-emerald-400",
  },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skillCategories = [
  {
    category: "Backend & APIs",
    color: "from-indigo-500 to-violet-500",
    skills: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "Spring Data MongoDB",
      "RESTful APIs",
      "JWT",
      "OAuth2",
      "RabbitMQ",
      "Kafka",
    ],
  },
  {
    category: "AI, ML & Automation",
    color: "from-emerald-500 to-teal-500",
    skills: [
      "n8n",
      "LLM APIs",
      "Workflow Orchestration",
      "Python",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "BiLSTM / GRU",
    ],
  },
  {
    category: "Databases & Storage",
    color: "from-amber-500 to-orange-500",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Cloudinary",
      "Google Drive API",
      "Data Modeling",
    ],
  },
  {
    category: "DevOps, Tools & Engineering",
    color: "from-rose-500 to-pink-500",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Maven",
      "Gradle",
      "Postman",
      "IntelliJ IDEA",
      "Clean Architecture",
      "SOLID Principles",
      "OOP",
    ],
  },
];

export const techIcons = [
  { Icon: Server, color: "text-indigo-400", label: "Java & Spring", delay: 0 },
  { Icon: Cpu, color: "text-emerald-400", label: "AI & n8n", delay: 0.1 },
  { Icon: Database, color: "text-amber-400", label: "MongoDB & SQL", delay: 0.2 },
  { Icon: Layers, color: "text-violet-400", label: "Docker & APIs", delay: 0.3 },
];
