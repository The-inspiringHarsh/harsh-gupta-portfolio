export const PERSONAL = {
  name: "Harsh Gupta",
  title: "Full-Stack Developer & AI/ML Enthusiast",
  subtitle: "Computer Science and Data Science Student",
  location: "Chennai, Tamil Nadu, India",
  email: "the.harshgupta23@gmail.com",
  github: "https://github.com/The-inspiringHarsh",
  linkedin: "https://www.linkedin.com/in/harsh-gupta-837390272",
  resumeUrl: "/assets/harsh-gupta-resume.pdf",
  photoUrl: "/assets/harsh-gupta-profile.jpg",
  availability: "Open to All Opportunities",
  tagline: "Building practical products with code, data and AI",
  heroHeading: "Turning ideas into useful digital experiences",
  heroHighlight: "Full-Stack Development, AI and Data Science",
  heroParagraph: "I'm Harsh Gupta, a Computer Science and Data Science student building full-stack applications, intelligent systems, computer-vision solutions and data-driven platforms.",
  bio: "I am pursuing Computer Science and Engineering at VIT Chennai alongside a BS in Data Science and Applications from IIT Madras. I enjoy building useful products across frontend development, backend systems, databases, data analysis, computer vision and artificial intelligence. My learning is strongly project-driven, and I actively contribute to research, technical communities and campus initiatives.",
};

export const PROJECTS = [
  {
    id: "pose-estimation",
    title: "AI-Based Human Pose Estimation & Squat Analysis",
    tagline: "Computer-vision system for analysing exercise posture and movement stability.",
    description: "A human pose-estimation and movement-analysis project that evaluates squat videos, compares multiple pose models and identifies issues such as inward knee movement, knee instability and heel lifting.",
    image: "/assets/projects/human-squat-analysis.png",
    technologies: ["Python", "OpenCV", "MediaPipe", "MoveNet", "YOLO Pose", "Keypoint R-CNN", "Pandas", "Matplotlib"],
    contributions: ["Pose-model comparison", "Joint-angle analysis", "Knee-stability evaluation", "Knee-valgus detection", "Heel-lift detection", "Squat-view analysis", "Performance ranking", "Structured report and Excel generation"],
    status: "Research Project",
    github: null,
    demo: null,
    featured: true,
    problem: "Evaluating exercise form requires expert observation. This project explores how computer vision can assist in identifying common squat errors automatically.",
    users: "Fitness enthusiasts, coaches, and researchers studying movement quality.",
    approach: "Compared multiple pose estimation models (MediaPipe, MoveNet, YOLO Pose, Keypoint R-CNN) on the same squat videos, then built joint-angle analysis pipelines to detect valgus, instability and heel-lift patterns.",
    challenges: "Handling varying camera angles, occlusion, and model confidence thresholds across different subjects and lighting conditions.",
    learnings: "Gained deep understanding of pose estimation pipelines, joint-angle geometry, and model performance trade-offs in real-world conditions.",
    detail: "This is a research-oriented project. It does not constitute a medically validated diagnostic tool."
  },
  {
    id: "aquabot",
    title: "AquaBot",
    tagline: "AI-powered groundwater data analysis and reporting platform.",
    description: "A Flask-based groundwater chatbot that analyses district- and block-level data and generates structured reports, projections and visualisations.",
    image: "/assets/projects/aquabot.png",
    technologies: ["Python", "Flask", "Pandas", "Matplotlib", "Data Analysis"],
    contributions: ["Groundwater-data analysis", "Recharge analytics", "Extraction statistics", "Projection generation", "Dynamic graph generation", "Structured report generation"],
    status: "Completed",
    github: null,
    demo: null,
    featured: false,
    problem: "Groundwater data is publicly available but hard to query and interpret without technical expertise.",
    users: "Researchers, policymakers, and environmentally focused developers.",
    approach: "Built a conversational Flask interface backed by Pandas data pipelines that parse district-level groundwater datasets and return structured text reports with Matplotlib graphs.",
    challenges: "Handling varied data quality and missing values across districts while keeping report generation reliable.",
    learnings: "Strengthened skills in data cleaning, Pandas aggregation, and building structured output pipelines.",
    detail: ""
  },
  {
    id: "saas-dashboard",
    title: "SaaS Dashboard",
    tagline: "Responsive dashboard for business metrics, reporting and application management.",
    description: "A modern React dashboard featuring KPI tracking, reports, analytics, billing, settings, support and insight-based interfaces.",
    image: "/assets/projects/saas-dashboard.png",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    contributions: ["Reusable React components", "Responsive layouts", "Client-side routing", "Icon-based navigation", "Animations", "Notifications"],
    status: "Completed",
    github: "https://github.com/The-inspiringHarsh/SaaS_Dashboard",
    demo: null,
    featured: false,
    problem: "SaaS products need polished, responsive admin dashboards that are easy to navigate and extend.",
    users: "SaaS product teams and developers needing a reference dashboard implementation.",
    approach: "Built with React and Vite, componentised UI into reusable parts with Tailwind for styling, added client-side routing and responsive layouts.",
    challenges: "Keeping component interfaces clean and reusable while supporting varied dashboard sections.",
    learnings: "Improved React component architecture skills and responsive Tailwind layout patterns.",
    detail: ""
  },
  {
    id: "ai-customer-service",
    title: "AI Chatbot for NGO Website",
    tagline: "Multilingual AI assistant for NGO information, volunteering, donations and support.",
    description: "A multilingual NGO website assistant grounded in the organisation's knowledge base, designed to answer questions about projects, donations, volunteering, internships, contact information and FAQs.",
    image: "/assets/projects/ngo-chatbot.png",
    technologies: ["Node.js", "Express.js", "Azure AI", "REST APIs", "NLP", "RAG"],
    contributions: ["Knowledge-base question answering", "English, Hindi and Tamil support", "Donation and volunteering guidance", "Internship and contact support", "Voice-ready chat interface", "Structured API responses"],
    status: "Completed",
    github: null,
    demo: null,
    featured: false,
    problem: "NGO visitors often need quick, accessible answers about programmes, volunteering, donations and ways to contact the organisation.",
    users: "Donors, volunteers, beneficiaries, internship applicants and other NGO website visitors.",
    approach: "Built with Node.js and Express.js, integrating Azure AI with an NGO knowledge base to provide grounded multilingual responses through a responsive chat interface.",
    challenges: "Keeping answers grounded in organisation-specific information while supporting varied phrasing across multiple languages.",
    learnings: "Learned Azure AI integration patterns, knowledge-grounded chat design, multilingual interaction flows and REST API design.",
    detail: ""
  },
];

export const EXPERIENCE = [
  {
    id: "atavishaala",
    company: "Atavishaala Agro Exports Pvt Ltd",
    role: "UI Design Intern",
    period: "June 2026 – Present",
    type: "Internship",
    location: "Remote",
    responsibilities: [
      "Conducting user research",
      "Collaborating with developers",
      "Supporting product-feature improvements",
      "Conducting usability testing",
      "Maintaining design consistency",
      "Supporting startup branding"
    ]
  },
  {
    id: "vit-research",
    company: "VIT Chennai",
    role: "Summer Research Intern",
    period: "May 2026 – Present",
    type: "Research",
    location: "Chennai",
    responsibilities: [
      "Selected for SRIP 2026 discussion session at CeHMA",
      "Computer vision and human movement analytics",
      "AI research in healthcare and assistive technology applications"
    ]
  },
  {
    id: "udrcrafts",
    company: "UdrCrafts",
    role: "Full Stack Engineer",
    period: "November 2025 – April 2026",
    type: "Full-time",
    location: "Udaipur",
    responsibilities: [
      "Worked on frontend interfaces and backend workflows",
      "Contributed to APIs and database-driven functionality",
      "Built reusable UI components",
      "Worked with forms and validation",
      "Performed debugging and testing",
      "Used Git and GitHub workflows"
    ]
  },
  {
    id: "gdg",
    company: "GDG on Campus, VIT Chennai",
    role: "Core Team Member",
    period: "September 2024 – Present",
    type: "Community",
    location: "Chennai",
    responsibilities: [
      "Technical events and developer workshops",
      "Hackathon organisation",
      "Community initiatives",
      "Peer collaboration and developer-focused activities"
    ]
  },
  {
    id: "sangam",
    company: "Sangam VITC",
    role: "Member",
    period: "October 2024 – May 2025",
    type: "Community",
    location: "Chennai",
    responsibilities: [
      "Club coordination and event operations",
      "Team planning",
      "Technical and cultural event support"
    ]
  }
];

export const EDUCATION = [
  {
    id: "vit",
    institution: "Vellore Institute of Technology, Chennai",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    period: "2024 – Present",
    cgpa: "8.72 / 10",
    location: "Chennai, Tamil Nadu, India",
    priority: "primary"
  },
  {
    id: "iitm",
    institution: "Indian Institute of Technology Madras",
    degree: "BS in Data Science and Applications",
    period: "2024 – Present",
    stage: "Diploma Level",
    cgpa: "7.45 / 10",
    location: "Chennai, Tamil Nadu, India",
    priority: "primary"
  },
  {
    id: "dhumari",
    institution: "Dhumari Public School",
    degree: "Senior Secondary Education (CBSE)",
    period: "2022",
    score: "96.4%",
    priority: "secondary"
  },
  {
    id: "mehtabrai",
    institution: "Mehtabrai U.M. Vidyalaya",
    degree: "Secondary Education (CBSE)",
    period: "2020",
    score: "93.2%",
    priority: "secondary"
  }
];

export const SKILLS = {
  Programming: ["Java", "JavaScript", "TypeScript", "Python", "C", "C++", "HTML5", "CSS3"],
  Frontend: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Responsive Web Design", "Reusable UI Components", "UI Optimization", "Jinja2"],
  Backend: ["Node.js", "Express.js", "Flask", "REST APIs", "Authentication", "CRUD Operations", "API Integration", "Role-Based Access Control"],
  Databases: ["MySQL", "MongoDB", "SQLite", "Database Design", "Query Handling"],
  "AI, ML & Data": ["OpenCV", "MediaPipe", "MoveNet", "YOLO Pose", "Pandas", "Matplotlib", "Data Analysis", "Human Pose Estimation", "Generative AI"],
  "Cloud & DevOps": ["AWS EC2", "AWS S3", "Google Cloud Platform", "Azure AI", "Git", "GitHub", "GitHub Actions", "CI/CD", "Vercel", "VS Code"]
};

export const CERTIFICATIONS = [
  { title: "Completion of C Training", issuer: "Training Programme", credentialUrl: null },
  { title: "Certificate for Completion of Python Training", issuer: "Training Programme", credentialUrl: null },
  { title: "Google Cloud Skills Boost Arcade — Level 3: Generative AI", issuer: "Google Cloud", credentialUrl: null },
  { title: "Forests and their Management", issuer: "Certification Programme", credentialUrl: null }
];

export const COMMUNITY = [
  { name: "GDG on Campus, VIT Chennai", role: "Core Team Member", period: "Sept 2024 – Present" },
  { name: "Linux User Group", role: "Member", period: "Sept 2025 – Present" },
  { name: "Sangam VITC", role: "Member", period: "Oct 2024 – May 2025" },
  { name: "Shine Hackathon", role: "Event Organizer / Volunteer", period: "Completed" },
  { name: "Coast Guard Fitness Festival", role: "Event Organizer / Volunteer", period: "Completed" },
  { name: "BIS Club Quality Week", role: "Contributor / Volunteer", period: "Completed" }
];

export const TECH_MARQUEE = ["React", "Python", "OpenCV", "Node.js", "TypeScript", "Flask", "AWS", "MongoDB", "Tailwind CSS", "MediaPipe", "Express.js", "MySQL"];
