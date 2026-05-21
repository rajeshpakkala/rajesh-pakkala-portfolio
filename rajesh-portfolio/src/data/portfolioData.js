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
    category: "Agentic AI & Gen AI",
    featured: true,
    desc: "Modern AI stack for building intelligent, agentic, and LLM-powered Java applications",
    items: [
      { name: "Spring AI",            icon: "🌱", note: "Java-native AI framework for LLM integration" },
      { name: "LangChain4j",          icon: "🔗", note: "LLM orchestration & chain building for Java" },
      { name: "RAG",                  icon: "🔍", note: "Retrieval-Augmented Generation pipelines" },
      { name: "Vector Databases",     icon: "🗄️", note: "Semantic search & embedding storage" },
      { name: "Tool Calling",         icon: "🛠️", note: "Agent function invocation & execution" },
      { name: "Prompt Engineering",   icon: "✍️", note: "Precision LLM prompt design & optimization" },
      { name: "Google ADK",           icon: "🤖", note: "Agent Development Kit for multi-agent apps" },
      { name: "Multi-Agentic AI",     icon: "🧠", note: "Autonomous multi-agent orchestration systems" },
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
  {
    icon: "🛒",
    title: "E-Commerce Microservices Backend",
    company: "Personal Project · Open Source",
    github: "https://github.com/rajeshpakkala/microservices-ecommerce-backend",
    desc: "A fully distributed e-commerce backend built with a microservices architecture — independently deployable services communicating via REST and Kafka, secured with JWT and RBAC, with a centralised API Gateway and Eureka-based service discovery.",
    highlights: [
      "API Gateway for unified routing & Eureka Server for service discovery",
      "Auth Service with JWT authentication & role-based access control",
      "Product, Cart, Order & Payment services with Feign Client inter-service calls",
      "Kafka-driven async communication for order and payment events",
      "Mail Service integration for order confirmations & notifications",
      "Review System for product ratings and customer feedback",
    ],
    tech: [
      "Java", "Spring Boot", "Microservices", "Apache Kafka",
      "Eureka Server", "API Gateway", "Feign Client",
      "JWT", "RBAC", "Mail Service", "Notification System", "MySQL",
    ],
  },
];

export const education = {
  degree: "MCA — Master of Computer Applications",
  university: "Mohan Babu University, Tirupati, AP",
  period: "Aug 2022 – May 2024",
  cgpa: "9.7 CGPA",
};
