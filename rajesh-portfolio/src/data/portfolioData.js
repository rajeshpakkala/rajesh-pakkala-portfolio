export const personal = {
  name: "Rajesh Pakkala",
  title: "Java Full Stack Developer",
  email: "pakkalarajesh786@gmail.com",
  phone: "+91 7729955925",
  location: "Lucknow, Uttar Pradesh",
  summary:
    "Experienced Java Full Stack Developer with 2+ years of hands-on experience designing, developing, and maintaining scalable, high-performance web applications. Strong expertise in Microservices Architecture, Apache Kafka, Spring Boot, and React.js.",
};

export const skills = [
  {
    category: "AI & Generative AI",
    featured: true,
    desc: "Modern AI stack for building intelligent, agentic, and LLM-powered applications",
    items: [
      "Spring AI",
      "LangChain4j",
      "RAG (Retrieval-Augmented Generation)",
      "Vector Databases",
      "Tool Calling",
      "Prompt Engineering",
      "Google ADK",
      "Multi-Agentic AI",
    ],
  },
  {
    category: "Frontend",
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    category: "Backend",
    items: [
      "Java",
      "Spring Boot",
      "Spring Cloud",
      "REST APIs",
      "Microservices",
      "Apache Kafka",
      "Spring WebFlux",
      "Spring Data JPA",
      "Hibernate",
    ],
  },
  {
    category: "Security & Payments",
    items: ["JWT", "RBAC", "Spring Security", "Stripe", "Razorpay"],
  },
  {
    category: "Database & Cloud",
    items: ["MySQL", "AWS", "Linux"],
  },
  {
    category: "Tools & IDEs",
    items: ["Git", "GitHub", "IntelliJ IDEA", "VS Code", "Postman", "Jira"],
  },
  {
    category: "Principles",
    items: ["OOP", "SOLID Principles", "Design Patterns", "Event-Driven Architecture"],
  },
];

export const experience = [
  {
    company: "Secure Edge Fintech Pvt Ltd",
    role: "Java Full Stack Developer",
    period: "Oct 2025 – Present",
    location: "Lucknow, Uttar Pradesh",
    desc: "Building Railway Automation and Mobile Banking systems using Spring Boot, WebSocket, Spring WebFlux, and JWT-based security for enterprise-grade applications.",
  },
  {
    company: "Precision TechServe Pvt Ltd",
    role: "Java Full Stack Developer",
    period: "Apr 2025 – Sep 2025",
    location: "Hyderabad, Telangana",
    desc: "Developed and maintained enterprise web applications using Java, Spring Boot, and Microservices architecture with RESTful API integrations.",
  },
  {
    company: "Better Analytics Pvt Ltd",
    role: "Java Full Stack Developer",
    period: "May 2024 – Apr 2025",
    location: "Hyderabad, Telangana",
    desc: "Built scalable backend services and RESTful APIs, worked with event-driven architecture using Apache Kafka for asynchronous microservices communication.",
  },
];

export const projects = [
  {
    icon: "🚆",
    title: "Samay Rail Automation System",
    company: "Secure Edge Fintech · Indian Railways (Bihar)",
    desc: "A centralized Railway Station Automation System for Indian Railways to digitize and automate daily Station Master operations — real-time train tracking, platform assignment, LC gate control, and signal register maintenance.",
    highlights: [
      "Real-time train movement tracking & platform allocation",
      "WebSocket-based live notifications between stations",
      "JWT authentication with role-based access for railway officials",
      "Signal operations, track maintenance block management",
      "Secure private key exchange between stations",
    ],
    tech: ["Java", "Spring Boot", "WebSocket", "JWT", "MySQL", "REST APIs", "RBAC"],
  },
  {
    icon: "🏦",
    title: "Mobile Banking Application",
    company: "Secure Edge Fintech Pvt Ltd",
    desc: "A secure Mobile Banking Backend integrating external Banking APIs for customer profile management, fund transfers, and transaction history retrieval using Spring Boot WebClient for non-blocking async communication.",
    highlights: [
      "Async external Banking API integration via Spring WebClient",
      "Secure fund transfer workflows with request validation",
      "JWT authentication & role-based authorization",
      "Transaction logs and user data management in MySQL",
      "Reactive non-blocking communication with WebFlux",
    ],
    tech: ["Java", "Spring Boot", "Spring WebFlux", "WebClient", "JWT", "MySQL"],
  },
];

export const education = {
  degree: "MCA — Master of Computer Applications",
  university: "Mohan Babu University, Tirupati, AP",
  period: "Aug 2022 – May 2024",
  cgpa: "9.7 CGPA",
};
