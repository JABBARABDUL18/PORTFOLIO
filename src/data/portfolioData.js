// ============================================================
// portfolioData.js — Centralized configuration for Abdul Jabbar's Portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Abdul Jabbar",
  firstName: "Abdul Jabbar",
  brandName: "Abdul Jabbar",
  title: "AI/ML Engineer & Full Stack Developer",
  location: "India",
  phone: "+91 9701534919",
  emails: {
    primary: "aj709356@gmail.com",
  },
  summary:
    "Forward-thinking Computer Science & Engineering student with strong proficiency in Python, Data Structures & Algorithms (DSA), AI/ML workflows, and Full-Stack Development. Passionate about designing innovative and scalable digital solutions.",
  resumeUrl: "/Abdul__Jabbar_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/JABBARABDUL18",
  linkedin: "https://www.linkedin.com/in/abdul-jabbar-7a7bb11a2",
  instagram: "https://github.com/JABBARABDUL18", // Fallback to github if no instagram
};

export const heroContent = {
  greeting: "Hi, I'm Abdul Jabbar",
  titleHighlight: "AI/ML Engineer & Full Stack Developer",
  subtitle:
    "Building scalable AI systems, RAG intelligent assistants, and MERN stack applications with Python & React.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:aj709356@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Abdul Jabbar,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Abdul__Jabbar_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Abdul Jabbar</span>, a Computer Science & Engineering student and AI/ML Engineer based in India, passionate about building scalable AI workflows, intelligent RAG systems, and modern full-stack web applications.`,
  techStack: ["Python", "AI/ML & RAG", "MERN Stack"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world AI applications",
  description:
    "I follow a structured, creative, and technical approach to turn ideas into robust AI solutions and full-stack web applications.",
  cards: [
    {
      number: "01",
      title: "Research & Analysis",
      text: "Understanding problem domains, data sources, user requirements, and model selection to establish a strong technical foundation.",
    },
    {
      number: "02",
      title: "Data & Architecture",
      text: "Preprocessing datasets, building RAG pipelines, and designing clean client-server architectures with modern tech stacks.",
    },
    {
      number: "03",
      title: "Develop & Train",
      text: "Building scalable machine learning models, RESTful APIs, and responsive frontends with Python, React, and Node.js.",
    },
    {
      number: "04",
      title: "Deploy & Evaluate",
      text: "Deploying models to cloud environments (Azure, Netlify), optimizing performance, and testing end-to-end user workflows.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python (Advanced)", level: 92 },
        { name: "Java (Basics)", level: 75 },
        { name: "C Language", level: 80 }
      ]
    },
    {
      title: "AI, ML & Data Science",
      skills: [
        { name: "Machine Learning (ML)", level: 90 },
        { name: "Deep Learning (DL)", level: 88 },
        { name: "Natural Language Processing (NLP)", level: 85 },
        { name: "RAG & LangChain", level: 90 },
        { name: "Data Visualization", level: 86 }
      ]
    },
    {
      title: "Web Development",
      skills: [
        { name: "React", level: 88 },
        { name: "JavaScript (ES6+)", level: 88 },
        { name: "HTML5 & CSS3", level: 92 },
        { name: "Node.js & Express", level: 82 }
      ]
    },
    {
      title: "Databases & Cloud",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "MongoDB", level: 85 },
        { name: "Microsoft Azure AI", level: 82 },
        { name: "Netlify", level: 88 }
      ]
    },
    {
      title: "Tools & Design",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "AI-Powered Workflows", level: 90 },
        { name: "Canva & Photoshop", level: 82 }
      ]
    },
    {
      title: "Core CS Concepts",
      skills: [
        { name: "Data Structures & Algorithms", level: 88 },
        { name: "GUI Development (Tkinter)", level: 85 },
        { name: "DBMS", level: 86 },
        { name: "Software Engineering", level: 85 }
      ]
    }
  ]
};

export const contentCreation = {
  badge: "Creative & AI Workflows",
  heading: "AI Innovation & Technical Projects",
  description: "Combining artificial intelligence with full-stack development and creative problem solving.",
  categories: [
    {
      title: "RAG & AI Assistants",
      description: "Developing multi-format intelligence assistants using LangChain and Retrieval-Augmented Generation.",
      stats: "AI Intelligence",
      icon: "🤖"
    },
    {
      title: "Full-Stack Web Apps",
      description: "Building end-to-end appointment booking and management platforms with React and Node.js.",
      stats: "MERN Apps",
      icon: "💻"
    },
    {
      title: "Cloud & Azure AI",
      description: "Deploying machine learning models and integrating Azure Cognitive Services for real-world automation.",
      stats: "Cloud AI",
      icon: "☁️"
    },
    {
      title: "GUI & Automation",
      description: "Creating desktop GUI software with Python Tkinter and automating repetitive data workflows.",
      stats: "Python Tools",
      icon: "⚡"
    }
  ]
};

export const leadershipList = [
  {
    title: "Smart India Hackathon 2024",
    description: "Participated in the national-level hackathon, collaborating on innovative technical solutions under competitive deadlines.",
    role: "Hackathon Participant",
    badge: "Hackathon"
  },
  {
    title: "Cybersecurity, IoT & Android Workshops (2024–2025)",
    description: "Attended specialized hands-on technical workshops covering modern network security, IoT devices, and Android app development.",
    role: "Workshop Trainee",
    badge: "Skill Development"
  },
  {
    title: "NSS Volunteer Camp 2026",
    description: "Served as a volunteer in National Service Scheme (NSS) camp, leading community initiatives and driving social outreach programs.",
    role: "NSS Volunteer",
    badge: "Social Service"
  }
];

export const internshipsList = [
  {
    organization: "Skilldzire",
    role: "AI Intern",
    duration: "Dec 2025 - Apr 2026",
    skills: ["AI Fundamentals", "Machine Learning", "Deep Learning", "Model Development"],
    tech: ["Python", "Machine Learning", "Deep Learning", "AI Libraries"]
  },
  {
    organization: "Microsoft | Edunet Foundation & AICTE",
    role: "AI Azure Intern",
    duration: "May 2025 - Jun 2025",
    skills: ["Microsoft Azure AI", "Cloud AI Services", "Model Deployment", "Azure Cognitive Services"],
    tech: ["Microsoft Azure", "Azure AI", "Cognitive Services", "Python"]
  },
  {
    organization: "IBM SkillsBuild | Edunet Foundation & APSSDC",
    role: "AI & ML Intern",
    duration: "May 2024 - Jun 2024",
    skills: ["Data Preprocessing", "Supervised Learning", "Unsupervised Learning", "Model Evaluation"],
    tech: ["Python", "Machine Learning", "IBM SkillsBuild", "Data Analytics"]
  }
];

export const softSkillsList = [
  { name: "Analytical Thinking", icon: "🧠", desc: "Breaking down complex algorithms and AI workflows into logical, structured components." },
  { name: "Problem Solving", icon: "🧩", desc: "Diagnosing technical challenges in machine learning pipelines and full-stack code." },
  { name: "Creative Innovation", icon: "💡", desc: "Combining analytical problem-solving with creative design and AI-powered workflows." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working effectively in hackathons, group projects, and volunteer camps." },
  { name: "Adaptability", icon: "🌟", desc: "Quickly learning emerging frameworks like LangChain, RAG architectures, and Azure AI." },
  { name: "Communication", icon: "💬", desc: "Articulating complex technical concepts clearly to team members and stakeholders." },
  { name: "Time Management", icon: "⏰", desc: "Balancing degree coursework, AI internships, and building full-stack applications." },
  { name: "Continuous Learning", icon: "🚀", desc: "Constantly enhancing skills across Python, Deep Learning, and Full-Stack development." }
];

export const projects = [
  {
    id: "ai-rag-assistant",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "AI Multi-Format RAG Intelligence System",
    description:
      "Developed an AI-powered Multi-Format RAG Assistant using Python, LangChain, and Retrieval-Augmented Generation (RAG). Capable of processing PDFs, Word documents, Excel spreadsheets, and unstructured data files for precise vector search and instant natural language responses.",
    techTags: [
      "Python",
      "LangChain",
      "RAG",
      "NLP",
      "Vector DB",
      "AI/ML",
    ],
    links: {
      github: "https://github.com/JABBARABDUL18/AI-RAG-Assistant",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "docspot",
    number: "02",
    badge: null,
    title: "DocSpot Seamless Appointment Booking for Health",
    description:
      "Built DocSpot, a full-stack doctor appointment booking application using React, Node.js, and MongoDB. Features real-time appointment scheduling, role-based access control (User, Doctor, Admin), and a clean, responsive user interface.",
    techTags: ["React", "Node.js", "MongoDB", "Express", "REST API"],
    links: {
      github: "https://github.com/JABBARABDUL18/docspot-seamless-appointment-booking-for-health",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "stopwatch",
    number: "03",
    badge: null,
    title: "Stopwatch Application",
    description:
      "Developed a Python-based desktop stopwatch application featuring start, stop, and reset functionality. Designed with Tkinter for event-driven GUI development and precise time handling.",
    techTags: ["Python", "Tkinter", "GUI", "Desktop App"],
    links: {
      github: "https://github.com/JABBARABDUL18/Stopwatch",
      demo: null,
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Deep Learning",
      issuer: "Swayam NPTEL (Sep 2025)",
      icon: "🧠",
    },
    {
      name: "Microsoft Copilot",
      issuer: "Microsoft (Feb 2025)",
      icon: "🤖",
    },
    {
      name: "HTML, CSS, JavaScript",
      issuer: "Infosys Springboard (Dec 2024)",
      icon: "💻",
    },
  ],
  viewAllUrl: "https://github.com/JABBARABDUL18",
};

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Computer Science & Engineering",
  institution: "Daita Madhusudana Sastry Sri Venkateswara Hindu College of Engineering",
  cgpa: "6.3 / 10.00",
  graduation: "2022 - 2026",
};

export const footerContent = {
  taglines: [
    "AI/ML & Full Stack Engineering",
    "Python · LangChain · RAG · React",
    "Scalable Digital Solutions",
  ],
  credential: "B.Tech CSE (2022-2026)",
  copyright: `© ${new Date().getFullYear()} Abdul Jabbar | Built with React`,
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};

