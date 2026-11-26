export const personalInfo = {
  name: "Gopisetty Venkata Sai Sankaravarshit",
  shortName: "Varshith Gopisetty",
  headline: "CSE (AI & ML) Student",
  subheading: "Passionate about AI, Web Development and solving real-world problems.",
  location: "Vijayawada, Andhra Pradesh, India",
  phone: "+91 7671991389",
  email: "g.v.s.s.varshith@gmail.com",
  linkedin: "https://www.linkedin.com/in/gvss-varshith",
  github: "https://github.com/gvssvarshith-maker",
  instagram: "https://instagram.com",
  credlyAws: "https://www.credly.com/badges/f0e32d95-84f4-4d6f-9969-669e9acb6179/public_url",
  additionalCert: "https://drive.google.com/file/d/1natYJjpJ2pvAZe4OiWz_TWzz73XLV-MS/view",
  resumeUrl: "https://drive.google.com/file/d/1natYJjpJ2pvAZe4OiWz_TWzz73XLV-MS/view",
  summary: "Computer Science undergraduate specializing in AI & Machine Learning. Passionate about real-time Generative AI solutions, low-latency LLM applications using Groq and Llama 3.1, and biomedical computer vision models. Known for rapid prototyping, agile problem solving, and proactive technical leadership.",
  stats: [
    { label: "Degree Focus", value: "B.Tech CSE", subtitle: "Kalasalingam University ('27)" },
    { label: "Cloud Certification", value: "AWS CCP", subtitle: "Certified Cloud Practitioner" },
    { label: "AI Core Focus", value: "Groq / Llama", subtitle: "Real-time Voice & GenAI" },
    { label: "Leadership", value: "CSI Club", subtitle: "Technical Event Coordinator" }
  ]
};

export const projects = [
  {
    id: "jarvis",
    title: "JARVIS – AI-Powered Voice Assistant",
    tagline: "Ultra-low-latency conversational AI with real-time speech and natural language reasoning",
    category: "Generative AI",
    featured: true,
    badge: "Flagship GenAI Project",
    tech: ["Groq API", "Llama 3.1", "Python", "SpeechRecognition", "pyttsx3", "Prompt Engineering"],
    description: "Architected a next-generation voice-driven autonomous assistant inspired by Iron Man's JARVIS. Integrated the Groq Inference Engine and Llama 3.1 model to achieve instantaneous, sub-second responses with conversational contextual awareness.",
    highlights: [
      "Sub-second voice response time using Groq's high-throughput Llama 3.1 70B/8B inference.",
      "Custom conversational state machine managing context, system commands, and queries.",
      "Real-time dual-mode input: Seamless toggle between voice speech-to-text and terminal command prompts.",
      "Engineered optimized prompt instructions for precise, persona-driven assistance."
    ],
    demoAvailable: true,
    metrics: { latency: "< 350ms", model: "Llama 3.1 (Groq)", interaction: "Voice + Text" }
  },
  {
    id: "conjunctiva",
    title: "Non-Invasive Conjunctiva Prediction Using Images",
    tagline: "Biomedical computer vision pipeline for automated ocular and systemic condition screening",
    category: "Computer Vision",
    featured: true,
    badge: "Healthcare AI",
    tech: ["Python", "OpenCV", "Image Processing", "Feature Extraction", "Machine Learning"],
    description: "Designed a non-invasive computer vision system that analyzes digital eye photos to assess palpebral conjunctiva color patterns. Aims to provide an accessible, pain-free screening tool for conditions like anemia and ocular disorders.",
    highlights: [
      "Automated Region of Interest (ROI) extraction focusing specifically on conjunctiva vascular zones.",
      "Color space transformation (RGB to HSV / LAB) to quantify hemoglobin-correlated erythema levels.",
      "Eliminates reliance on invasive blood draws for preliminary high-risk triage in remote clinics.",
      "Robust preprocessing pipeline to handle varying lighting conditions and camera qualities."
    ],
    demoAvailable: false,
    metrics: { nonInvasive: "100%", domain: "Healthcare Diagnostics", modality: "Ocular Imaging" }
  },
  {
    id: "cctv-booking",
    title: "CCTV Technician Booking Web Application",
    tagline: "Interactive service management platform connecting clients with security installation specialists",
    category: "Full Stack & Web",
    featured: true,
    badge: "Full Stack Web",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "Service Scheduling", "CRUD Logic"],
    description: "Built a responsive, user-friendly booking platform that simplifies scheduling verified CCTV technicians for residential and commercial security setup, troubleshooting, and camera calibration.",
    highlights: [
      "Intuitive booking flow allowing customers to choose service type, preferred time slots, and equipment needs.",
      "Technician profile viewer displaying specialization, verified credentials, and customer ratings.",
      "Clean, mobile-first responsive layout engineered for rapid loading across devices.",
      "State-driven form validation preventing scheduling overlaps and incomplete submissions."
    ],
    demoAvailable: false,
    metrics: { platform: "Web (Mobile/Desktop)", efficiency: "Seamless Dispatch", role: "Frontend & Architecture" }
  }
];

export const skillCategories = [
  {
    category: "AI & Generative AI",
    icon: "Brain",
    skills: [
      { name: "Groq API & Llama 3.1", level: "Advanced", desc: "Ultra-fast inference & integration" },
      { name: "Prompt Engineering", level: "Advanced", desc: "Few-shot, CoT & structured outputs" },
      { name: "Real-time AI Integration", level: "Intermediate", desc: "Voice, streaming APIs & agents" },
      { name: "Computer Vision (OpenCV)", level: "Intermediate", desc: "Image analysis & ROI extraction" },
      { name: "Machine Learning Basics", level: "Intermediate", desc: "Classification & predictive models" }
    ]
  },
  {
    category: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Python", level: "Advanced", desc: "Primary language for AI, data & backend" },
      { name: "Java", level: "Proficient", desc: "OOP, data structures & backend foundations" },
      { name: "JavaScript / React", level: "Intermediate", desc: "Interactive frontend & dynamic dashboards" },
      { name: "HTML5 & CSS3", level: "Proficient", desc: "Modern semantic web & responsive layouts" }
    ]
  },
  {
    category: "Cloud, Tools & Practices",
    icon: "Cloud",
    skills: [
      { name: "AWS Cloud (Certified CCP)", level: "Certified", desc: "EC2, S3, IAM, CloudWatch, VPC" },
      { name: "Git & GitHub", level: "Proficient", desc: "Version control, branching & collaboration" },
      { name: "Rapid Prototyping", level: "Advanced", desc: "Vibe coding, fast MVPs & iterations" },
      { name: "VS Code & CLI Tools", level: "Proficient", desc: "Power developer workflow & debugging" }
    ]
  },
  {
    category: "Core Computer Science",
    icon: "Cpu",
    skills: [
      { name: "Data Structures", level: "Intermediate", desc: "Arrays, Linked Lists, Trees, Stacks/Queues" },
      { name: "Algorithms", level: "Intermediate", desc: "Sorting, Searching, Complexity analysis" },
      { name: "Object-Oriented Programming (OOP)", level: "Proficient", desc: "Encapsulation, Inheritance, Polymorphism" },
      { name: "Problem Solving", level: "Proficient", desc: "Algorithmic thinking & clean code design" }
    ]
  }
];

export const educationList = [
  {
    institution: "Kalasalingam Academy of Research and Education",
    location: "Tamil Nadu, India",
    degree: "B. Tech in Computer Science and Engineering",
    duration: "Expected 2027",
    score: "Class of 2027",
    highlights: "Focus on AI & Machine Learning, Data Structures, Software Engineering, and Cloud Technologies."
  },
  {
    institution: "Sarada Educational Institutions",
    location: "Andhra Pradesh, India",
    degree: "Higher Secondary (Intermediate) - MPC",
    duration: "2021 – 2023",
    score: "Percentage: 83.40%",
    highlights: "Mathematics, Physics, and Chemistry foundation."
  },
  {
    institution: "Nirmala High School",
    location: "Vijayawada, Andhra Pradesh, India",
    degree: "Secondary School Certificate (SSC)",
    duration: "2020 – 2021",
    score: "Marks: 409",
    highlights: "Solid academic foundation and leadership in school activities."
  }
];

export const leadershipAndActivities = [
  {
    role: "Event Coordinator",
    organization: "CSI Club (Computer Society of India)",
    period: "Active",
    desc: "Organized technical workshops, coding contests, and tech symposiums. Led team logistics, speaker coordination, and student engagement."
  },
  {
    role: "Hackathons & Collaborative Development",
    organization: "University & National Competitions",
    period: "Ongoing",
    desc: "Active participant in software hackathons, building rapid prototypes, brainstorming innovative AI products, and working in agile team sprints."
  },
  {
    role: "Sports & Extracurricular Team Player",
    organization: "University Athletics & Clubs",
    period: "Ongoing",
    desc: "Engaged in competitive university sports and athletic events, fostering discipline, teamwork, high-pressure decision making, and leadership."
  }
];

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Certified",
    badgeUrl: "https://images.credly.com/images/b9feab85-1a43-4f6c-99a5-631b04d5012e/image.png",
    credlyUrl: "https://www.credly.com/badges/f0e32d95-84f4-4d6f-9969-669e9acb6179/public_url",
    description: "Demonstrated fundamental understanding of AWS Cloud concepts, security, architecture, pricing, and scalable compute/storage deployment.",
    skillsCovered: ["AWS Cloud Architecture", "Security & IAM", "Compute (EC2, Lambda)", "Storage & Database Services"]
  },
  {
    name: "Technical Course Completion Certificate",
    issuer: "Verified Academic / Industry Certificate",
    date: "Completed",
    credlyUrl: "https://drive.google.com/file/d/1natYJjpJ2pvAZe4OiWz_TWzz73XLV-MS/view",
    description: "Professional certification validating specialized technical competence in software engineering principles and applications.",
    skillsCovered: ["Software Engineering", "Technical Foundations", "Applied Problem Solving"]
  }
];

export const jarvisPresetQA = [
  {
    query: "Who is Varshit?",
    response: "Varshit (Gopisetty Venkata Sai Sankaravarshit) is a Computer Science undergraduate at Kalasalingam University (class of '27). He is an AWS Certified Cloud Practitioner and AI engineer passionate about Generative AI, Groq-powered low-latency LLMs, and biomedical Computer Vision."
  },
  {
    query: "Tell me about his JARVIS project",
    response: "JARVIS is an AI-powered conversational voice assistant built by Varshit. It integrates the ultra-fast Groq Inference API running Llama 3.1 to deliver conversational voice interaction and real-time task automation with sub-second response times!"
  },
  {
    query: "What is his Conjunctiva Eye Prediction project?",
    response: "It's a healthcare AI project! Varshit developed a Python and OpenCV pipeline that analyzes ocular images to non-invasively detect conjunctiva conditions (such as anemia symptoms) by examining blood vessel patterns and color metrics without needle pricks."
  },
  {
    query: "Is Varshit AWS Certified?",
    response: "Yes! Varshit earned the AWS Certified Cloud Practitioner credential, verified on Credly (Badge ID: f0e32d95-84f4-4d6f-9969-669e9acb6179). He understands core cloud infrastructure, security, and scalable cloud deployment."
  },
  {
    query: "What are his primary programming languages?",
    response: "Varshit is highly proficient in Python (used for his AI, OpenCV, and voice assistant projects) and Java (strong OOP and data structures foundation), alongside modern web technologies like React, JavaScript, HTML5, and CSS3."
  }
];
