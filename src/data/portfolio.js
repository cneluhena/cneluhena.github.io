export const personalInfo = {
  name: "Chamod Neluhena",
  fullName: "Malindu Chamod Neluhena",
  title: "Full Stack Developer",
  subtitle: "& Machine Learning Enthusiast",
  bio: "I am a passionate full stack developer with a knack for crafting robust and scalable web applications. With hands-on experience in front-end technologies like React and Next.js, as well as back-end technologies like Spring Boot and Node.js, my goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experiences.",

  email: "cneluhena@gmail.com",
  phone: "+94713805613",
  github: "https://github.com/cneluhena",
  linkedin: "https://www.linkedin.com/in/cneluhena/",
  cvUrl: "/cv/Chamod_Neluhena.pdf",
  location: "Negombo, Sri Lanka",
};

export const skills = [
  { name: "React", category: "frontend", color: "#61dafb" },
  { name: "Next.js", category: "frontend", color: "#ffffff" },
  { name: "Node.js", category: "backend", color: "#68a063" },
  { name: "Python", category: "language", color: "#f7c948" },
  { name: "Java", category: "language", color: "#f89820" },
  { name: "MongoDB", category: "database", color: "#47a248" },
  { name: "PostgreSQL", category: "database", color: "#336791" },
  { name: "MySQL", category: "database", color: "#4479a1" },
  { name: "Spring Boot", category: "backend", color: "#6db33f" },
  { name: "Machine Learning", category: "ml", color: "#ff6b6b" },
  { name: "OpenCV", category: "ml", color: "#5c3ee8" },
  { name: "Docker", category: "devops", color: "#2496ed" },
];

export const experience = [
  {
    role: "Intern Software Engineer",
    company: "IronOne Technologies (Pvt) Ltd",
    period: "2024 Dec - 2025 Jul",
    description:
      "Served as a Full Stack Developer for the Atrad Broker Back Office and Atrad Primary Dealer systems, contributing to both front-end and back-end development.",
    technologies: ["Java", "Quarkus", "React", "Keycloak", "JSP", "Oracle", "PostgreSQL"],
    type: "industry",
  },
  {
    role: "Freelance Web Scraper",
    company: "Upwork",
    period: "2022 – Present",
    description:
      "Work as a freelance web scraper and build scraping bots for various clients worldwide. Automate data extraction pipelines for e-commerce, research, and analytics use cases.",
    technologies: ["Python", "Selenium", "BeautifulSoup", "Scrapy"],
    type: "freelance",
  },
];

export const education = [
  {
    degree: "BSc in Computer Science and Engineering",
    institution: "University of Moratuwa",
    period: "2022 - Present",
    description:
      "Pursuing a degree in Computer Science and Engineering with strong foundations in software engineering and data science.",
    gpa: "3.53/4.0",
  },
  {
    degree: "School Education",
    institution: "Maris Stella College, Negombo",
    period: "2006 - 2020",
    description:
      "Completed secondary education at Maris Stella College. Successfully passed the GCE Advanced Level (A/L) examination in the Physical Science stream, achieving A grades in Combined Mathematics, Physics, and Chemistry, and secured District Rank 31."
  },
];

export const projects = [
  {
    id: "yathra-ticket",
    title: "Concert Booking and Reservation System",
    shortDesc:
      "A complete ticket booking system developed for Yathra 2025 musical concert.",
    fullDesc:
      "This project was developed as the ticket booking system for Yathra 2025, a musical concert. It delivers a complete end-to-end workflow featuring online ticket booking, secure payments via Master/Visa through the BOC Internet Payment Gateway (IPG), OTP verification, confirmation emails, and QR-code based entry. The system also supports ticket counter reservations, real-time monitoring of ticket sales, and comprehensive user account management. The entire application is deployed on AWS, ensuring reliability, scalability, and high performance. give a short description",
    tech: ["React", "Java", "SpringBoot", "PostgreSQL", "RabbitMQ", "AWS", "Docker"],
    github: "https://www.linkedin.com/posts/cneluhena_official-ticket-booking-system-yathra-ugcPost-7399366501234896896-jDKR?utm_source=share&utm_medium=member_desktop&rcm=ACoAADuduNcB-xlDYMtmkkM13vB5nv2SI7Ks9P0",
    live: null,
    category: "Full Stack",
    featured: true,
    images: [
      "/images/tickets/home.png",
      "/images/tickets/dashboard.png",
      "/images/tickets/tickets.png",
      "/images/tickets/payments.png",
    ],
    highlights: [
      "Online Ticket Reservation",
      "On Premise Ticket Counter Booking",
      "QR code Based Entry Management",
      "Master/Visa Payments with BOC IPG",
      "Email Confirmations and OTP Verification",
    ],
  },
  {
    id: "stock-pulse",
    title: "Stock Pulse",
    shortDesc:
      "Developed StockPulse, a real-time stock data processing pipeline for live market analytics.",
    fullDesc:
      "StockPulse is a real-time data processing system designed to ingest live market tick data using the Finnhub API and generate OHLC aggregates through Kafka and Spark Structured Streaming, while leveraging Docker for scalable deployment, reproducibility, and reliable streaming performance.",
    tech: ["Python", "Go", "PostgreSQL", "Kafka", "Spark", "Docker"],
    github: "https://github.com/cneluhena/StockPulse",
    live: null,
    category: "Data Engineering",
    featured: true,
    images: [
      "/images/stockpulse/stockpulse.jpg",

    ],
    highlights: [
      "Real Time Data Processing",
      "Kafka and Spark Integration",
      "PostgreSQL Data Storage",
      "Go for High-Performance Processing",
    ],
  },
  {
    id: "treasury-tracker",
    title: "TreasuryTracker",
    shortDesc:
      "Web app for managing Treasury Bills & Bonds with AI-powered interest rate forecasting.",
    fullDesc:
      "TreasuryTracker is a comprehensive web application designed to help investors manage their Treasury Bills and Treasury Bonds portfolio. It features advanced forecasting of future interest rates for government securities using machine learning models and provides personalized investment strategies to optimize returns based on market trends.",
    tech: ["React", "Node.js", "MongoDB", "Python"],
    github: "https://github.com/cneluhena/TreasuryTracker",
    live: null,
    category: "Full Stack",
    featured: true,
    images: [
      "/images/treasury/home.jpg",
      "/images/treasury/dashboard.jpg"
    ],
    highlights: [
      "Real-time treasury bill and bond portfolio management",
      "ML-powered interest rate forecasting",
      "Personalized investment strategy recommendations",
      "Interactive data visualizations and charts",
    ],
  },

  {
    "id": "medsync",
    "title": "MedSync",
    "shortDesc": "Microservices-based hospital management backend with secure and scalable architecture.",
    "fullDesc": "MedSync is a hospital management system backend built using a microservices architecture to ensure scalability and maintainability. It leverages gRPC for efficient synchronous communication between services and Apache Kafka for asynchronous, event-driven workflows such as notifications and account creation. The system is secured using Keycloak for centralized authentication and authorization across all services.",
    "tech": ["Java", "Spring Boot", "PostgreSQL", "Kafka", "Docker", "Keycloak", "gRPC"],
    "github": "https://github.com/cneluhena/Hospital-Management-System",
    "live": null,
    "category": "Backend",
    "featured": true,
    "images": [
      "/images/medsync/medsync.png"
    ],
    "highlights": [
      "Microservices-based scalable backend architecture",
      "gRPC for synchronous inter-service communication",
      "Kafka-based event-driven workflows",
      "Centralized authentication and authorization with Keycloak"
    ]
  },
  {
    id: "bank-management",
    title: "Bank Management System",
    shortDesc:
      "Full-featured banking system with transaction handling, reporting, and branch management.",
    fullDesc:
      "Developed a Bank Management System for a Database Systems group project, supporting functionalities such as account management, transaction processing, loan handling, and financial report generation. Applied key database concepts including transactions, indexing, stored procedures, and triggers to ensure data integrity and optimize system performance.",
    tech: ["Next.js", "Node.js", "MySQL"],
    github: "https://github.com/Sadeesha-Sath/backend_express",
    live: null,
    category: "Full Stack",
    featured: true,
    images: [
      "/images/bank/bank.jpg",

    ],
    highlights: [
      "Complete user transaction management",
      "Detailed financial report generation",
      "Branch and employee operations dashboard",
      "Role-based access control (Admin, Teller, Manager)",
    ],
  },
  {
    id: "license-plate-detector",
    title: "License Plate Detector",
    shortDesc:
      "Computer vision app to detect & read Sri Lankan license plates using YOLOv8.",
    fullDesc:
      "A computer vision application capable of detecting and reading license plates from images and video streams. Utilizes YOLOv8 for object detection model training, with the ability to separately identify the number and letter sections of Sri Lankan license plates using custom-trained models.",
    tech: ["Python", "OpenCV", "EasyOCR", "YOLOv8"],
    github: "https://github.com/cneluhena/Sri-Lankan-Number-Plate-Recognizer",
    live: null,
    category: "Machine Learning",
    featured: false,
    images: [
      "/images/plate/plate.png",
    ],
    highlights: [
      "YOLOv8-powered license plate detection",
      "Separate number and letter section recognition",
      "Custom-trained model for Sri Lankan plates",
    ],
  },
  {
    id: "rpal-interpreter",
    title: "RPAL Interpreter",
    shortDesc:
      "Full interpreter for the RPAL programming language with AST and CSE machine.",
    fullDesc:
      "A complete interpreter for the RPAL (Right-reference Pedagogic Algorithmic Language) programming language. Implements a full compilation pipeline including lexical analysis (tokenization), parsing, abstract syntax tree (AST) construction, standardization tree, and a Control Stack Environment (CSE) machine for execution.",
    tech: ["Python"],
    github: "https://github.com/cneluhena/RPAL-Interpreter",
    live: null,
    category: "Other",
    featured: false,
    images: [
      "/images/rpal/rpal.jpg",
    ],
    highlights: [
      "Complete lexical analyzer (tokenizer)",
      "Recursive descent parser",
      "Abstract Syntax Tree construction and standardization",
      "CSE machine for program execution",
    ],
  },
];
