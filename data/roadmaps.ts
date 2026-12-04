export interface RoadmapStage {
  id: string;
  title: string;
  description: string;
  topics: string[];
}

export interface Roadmap {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  level: string;
  category: "Frontend" | "Backend" | "Full Stack" | "Language" | "Database" | "Mobile";
  estimatedStages: number;
  stages: RoadmapStage[];
}

export const roadmaps: Roadmap[] = [
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    tagline: "Master HTML, CSS, JavaScript, React and modern frontend development.",
    description:
      "A structured path to becoming a confident frontend developer — from how the web works to shipping production React applications.",
    level: "Beginner → Advanced",
    category: "Frontend",
    estimatedStages: 12,
    stages: [
      {
        id: "internet-basics",
        title: "Internet & Web Basics",
        description: "Understand how the web works before writing a single line of code.",
        topics: ["How the Internet works", "HTTP & HTTPS", "DNS & domains", "Browsers & rendering", "What is an API"],
      },
      {
        id: "html",
        title: "HTML",
        description: "Structure content the right way, with meaning and accessibility in mind.",
        topics: ["Semantic HTML", "Forms & validation", "Accessibility (a11y)", "SEO basics", "Meta tags"],
      },
      {
        id: "css",
        title: "CSS",
        description: "Style and lay out pages for every screen size.",
        topics: ["Box model", "Flexbox", "Grid", "Responsive design", "Animations & transitions"],
      },
      {
        id: "javascript",
        title: "JavaScript",
        description: "Add interactivity and logic to the pages you build.",
        topics: ["Syntax & basics", "DOM manipulation", "Events", "Fetch & APIs", "ES6+ features"],
      },
      {
        id: "git-github",
        title: "Version Control (Git & GitHub)",
        description: "Track changes and collaborate on code like a professional.",
        topics: ["Git basics", "Branching & merging", "GitHub workflow", "Pull requests", ".gitignore"],
      },
      {
        id: "package-managers",
        title: "Package Managers",
        description: "Manage project dependencies and scripts.",
        topics: ["npm", "pnpm / yarn", "package.json", "Semantic versioning"],
      },
      {
        id: "css-frameworks",
        title: "CSS Frameworks",
        description: "Build interfaces faster with a utility-first workflow.",
        topics: ["Tailwind CSS", "Utility-first approach", "Component libraries", "Responsive utilities"],
      },
      {
        id: "build-tools",
        title: "Frontend Build Tools",
        description: "Bundle, transpile and optimize your code for production.",
        topics: ["Vite", "Webpack basics", "Babel", "Environment variables"],
      },
      {
        id: "react",
        title: "React",
        description: "Build component-based, interactive user interfaces.",
        topics: ["Components & props", "State & hooks", "Conditional rendering", "Lists & keys", "Context API"],
      },
      {
        id: "typescript",
        title: "TypeScript",
        description: "Catch bugs before runtime with a typed superset of JavaScript.",
        topics: ["Types & interfaces", "Generics", "Type narrowing", "React + TypeScript"],
      },
      {
        id: "testing",
        title: "Testing",
        description: "Ensure your UI behaves correctly as it grows.",
        topics: ["Unit testing (Jest)", "React Testing Library", "E2E testing (Playwright / Cypress)"],
      },
      {
        id: "deployment-performance",
        title: "Deployment & Performance",
        description: "Ship your app and keep it fast in production.",
        topics: ["Vercel / Netlify", "Lighthouse audits", "Code splitting", "Caching strategies"],
      },
    ],
  },
  {
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    tagline: "Build complete applications from frontend interfaces to backend APIs and databases.",
    description:
      "The complete journey — frontend fundamentals, backend services, databases and deployment — to build and ship full applications end to end.",
    level: "Beginner → Advanced",
    category: "Full Stack",
    estimatedStages: 18,
    stages: [
      {
        id: "internet-basics",
        title: "Internet & Web Basics",
        description: "Understand how the web works before writing any code.",
        topics: ["How the Internet works", "HTTP & HTTPS", "DNS & domains", "What is an API"],
      },
      {
        id: "html",
        title: "HTML",
        description: "Structure content with meaning and accessibility.",
        topics: ["Semantic HTML", "Forms", "Accessibility", "SEO basics"],
      },
      {
        id: "css",
        title: "CSS",
        description: "Style and lay out interfaces for every screen.",
        topics: ["Box model", "Flexbox", "Grid", "Responsive design"],
      },
      {
        id: "javascript",
        title: "JavaScript",
        description: "The language that powers both browser and server.",
        topics: ["Syntax & basics", "DOM manipulation", "Async JavaScript", "ES6+ features"],
      },
      {
        id: "git-github",
        title: "Git & GitHub",
        description: "Track changes and collaborate on code.",
        topics: ["Git basics", "Branching & merging", "Pull requests", "GitHub workflow"],
      },
      {
        id: "package-managers",
        title: "Package Managers",
        description: "Manage dependencies across frontend and backend.",
        topics: ["npm", "package.json", "Semantic versioning"],
      },
      {
        id: "css-frameworks",
        title: "CSS Frameworks",
        description: "Build interfaces faster with utility-first CSS.",
        topics: ["Tailwind CSS", "Component libraries", "Responsive utilities"],
      },
      {
        id: "react",
        title: "React",
        description: "Build the interactive frontend layer of your app.",
        topics: ["Components & props", "State & hooks", "Context API", "Routing"],
      },
      {
        id: "typescript",
        title: "TypeScript",
        description: "Share safer types across frontend and backend.",
        topics: ["Types & interfaces", "Generics", "Type narrowing"],
      },
      {
        id: "nodejs",
        title: "Node.js Fundamentals",
        description: "Run JavaScript on the server.",
        topics: ["Event loop", "Modules (CommonJS/ESM)", "File system", "npm ecosystem"],
      },
      {
        id: "expressjs",
        title: "Express.js",
        description: "Build fast, structured APIs.",
        topics: ["Routing", "Middleware", "Error handling", "Project structure"],
      },
      {
        id: "rest-apis",
        title: "REST APIs",
        description: "Design clean, predictable APIs for your frontend to consume.",
        topics: ["CRUD endpoints", "Status codes", "Request validation", "API versioning"],
      },
      {
        id: "auth",
        title: "Authentication & Authorization",
        description: "Identify users and control what they can access.",
        topics: ["JWT", "Sessions & cookies", "OAuth", "Role-based access"],
      },
      {
        id: "sql-databases",
        title: "SQL Databases",
        description: "Model and query relational data.",
        topics: ["MySQL / PostgreSQL", "Schema design", "Joins", "Migrations"],
      },
      {
        id: "nosql-databases",
        title: "NoSQL Databases",
        description: "Work with flexible, document-based data.",
        topics: ["MongoDB", "Document modeling", "Aggregation pipeline"],
      },
      {
        id: "testing",
        title: "Testing",
        description: "Verify both your API and UI behave correctly.",
        topics: ["Unit tests", "Integration tests", "API testing (Postman / Supertest)"],
      },
      {
        id: "docker-deployment",
        title: "Docker & Deployment",
        description: "Package and ship your application reliably.",
        topics: ["Dockerfile basics", "Docker Compose", "CI/CD", "Cloud hosting"],
      },
      {
        id: "system-design",
        title: "System Design Basics",
        description: "Think about how your app behaves at scale.",
        topics: ["Client-server architecture", "Load balancing", "Caching", "Scalability basics"],
      },
    ],
  },
  {
    slug: "backend-developer",
    title: "Backend Developer",
    tagline: "Learn servers, APIs, authentication, databases and scalable backend systems.",
    description:
      "Go deep on the systems behind the interface — APIs, databases, authentication, caching and the infrastructure that keeps it all running.",
    level: "Intermediate → Advanced",
    category: "Backend",
    estimatedStages: 14,
    stages: [
      {
        id: "programming-fundamentals",
        title: "Programming Fundamentals",
        description: "Solid fundamentals make everything after this easier.",
        topics: ["Variables & control flow", "Functions", "OOP basics", "Error handling"],
      },
      {
        id: "git-version-control",
        title: "Git & Version Control",
        description: "Manage code changes and collaborate with a team.",
        topics: ["Git basics", "Branching strategies", "Pull requests"],
      },
      {
        id: "nodejs-runtime",
        title: "Node.js Runtime",
        description: "Understand how JavaScript runs outside the browser.",
        topics: ["Event loop", "Streams", "Modules", "Async patterns"],
      },
      {
        id: "expressjs",
        title: "Express.js Framework",
        description: "Structure server applications cleanly.",
        topics: ["Routing", "Middleware", "Error handling", "Project structure"],
      },
      {
        id: "rest-api-design",
        title: "REST API Design",
        description: "Design APIs that are predictable and easy to consume.",
        topics: ["Resource modeling", "HTTP methods", "Status codes", "Pagination"],
      },
      {
        id: "sql-databases",
        title: "SQL Databases",
        description: "Model and query relational data reliably.",
        topics: ["Relational design", "Joins & indexes", "Migrations", "Transactions"],
      },
      {
        id: "nosql-databases",
        title: "NoSQL Databases",
        description: "Know when flexible schemas make more sense.",
        topics: ["Document stores", "Schema flexibility", "Aggregation", "When to use NoSQL"],
      },
      {
        id: "orms",
        title: "ORMs & Query Builders",
        description: "Work with databases without writing raw SQL everywhere.",
        topics: ["Prisma / Sequelize", "Query builders (Knex)", "Schema migrations"],
      },
      {
        id: "auth",
        title: "Authentication & Authorization",
        description: "Secure who can access what in your system.",
        topics: ["JWT & sessions", "OAuth2", "Role-based access control", "Password hashing"],
      },
      {
        id: "caching",
        title: "Caching",
        description: "Reduce load and speed up responses.",
        topics: ["Redis basics", "Cache invalidation", "Session storage"],
      },
      {
        id: "testing",
        title: "Testing",
        description: "Catch issues before they reach production.",
        topics: ["Unit testing", "Integration testing", "Mocking", "Test coverage"],
      },
      {
        id: "docker-containers",
        title: "Docker & Containers",
        description: "Package your services so they run anywhere.",
        topics: ["Dockerfile", "Docker Compose", "Container networking"],
      },
      {
        id: "cicd",
        title: "CI/CD Pipelines",
        description: "Automate testing and deployment.",
        topics: ["GitHub Actions", "Automated testing", "Deployment pipelines"],
      },
      {
        id: "system-design-scalability",
        title: "System Design & Scalability",
        description: "Design systems that hold up under real traffic.",
        topics: ["Load balancing", "Horizontal scaling", "Message queues", "Rate limiting"],
      },
    ],
  },
  {
    slug: "javascript-developer",
    title: "JavaScript Developer",
    tagline: "Go from JavaScript fundamentals to advanced concepts and real-world development.",
    description:
      "A focused, step-by-step path through JavaScript itself — from variables to modules — mirroring the DevAtlas JavaScript learning track.",
    level: "Beginner → Advanced",
    category: "Language",
    estimatedStages: 15,
    stages: [
      { id: "introduction", title: "Introduction", description: "Understand what JavaScript is and how it works.", topics: ["What is JavaScript", "Where it runs", "Adding JS to a page"] },
      { id: "variables", title: "Variables", description: "Learn let, const and var.", topics: ["var vs let vs const", "Hoisting", "Naming conventions"] },
      { id: "data-types", title: "Data Types", description: "Understand JavaScript's data types.", topics: ["Primitives", "Objects", "Type coercion", "typeof"] },
      { id: "operators", title: "Operators", description: "Arithmetic, comparison and logical operators.", topics: ["Arithmetic operators", "Comparison operators", "Logical operators", "Ternary operator"] },
      { id: "conditions", title: "Conditions", description: "Learn how JavaScript makes decisions.", topics: ["if / else", "switch", "Truthy & falsy values"] },
      { id: "loops", title: "Loops", description: "Learn how to repeat code.", topics: ["for loop", "while / do-while", "for...of / for...in", "break & continue"] },
      { id: "functions", title: "Functions", description: "Reusable blocks of code.", topics: ["Function declarations", "Arrow functions", "Parameters & defaults", "Closures"] },
      { id: "arrays", title: "Arrays", description: "Work with collections of values.", topics: ["Array methods", "map / filter / reduce", "Destructuring"] },
      { id: "objects", title: "Objects", description: "JavaScript objects and key-value data.", topics: ["Object literals", "Methods & this", "Destructuring", "Spread & rest"] },
      { id: "scope", title: "Scope", description: "Understand global, function and block scope.", topics: ["Global scope", "Function scope", "Block scope", "The scope chain"] },
      { id: "dom", title: "DOM", description: "Learn how JavaScript interacts with HTML.", topics: ["Selecting elements", "Modifying content", "Creating elements"] },
      { id: "events", title: "Events", description: "Handle user interactions and browser events.", topics: ["Event listeners", "Event bubbling", "Event delegation"] },
      { id: "promises", title: "Promises", description: "Understand asynchronous operations with Promises.", topics: ["Creating promises", "then / catch / finally", "Promise.all"] },
      { id: "async-await", title: "Async / Await", description: "Write cleaner asynchronous JavaScript.", topics: ["async functions", "await", "Error handling with try/catch"] },
      { id: "modules", title: "Modules", description: "Learn import and export in modern JavaScript.", topics: ["ES modules", "Named vs default exports", "Module bundlers"] },
    ],
  },
  {
    slug: "database-developer",
    title: "Database Developer",
    tagline: "Understand SQL, NoSQL, data modeling, queries and database architecture.",
    description:
      "From modeling data correctly to keeping it fast, safe and available — a complete path through relational and non-relational databases.",
    level: "Beginner → Advanced",
    category: "Database",
    estimatedStages: 10,
    stages: [
      {
        id: "data-modeling",
        title: "Data Modeling Basics",
        description: "Represent real-world data before you store it.",
        topics: ["Entities & relationships", "ER diagrams", "Choosing data types"],
      },
      {
        id: "sql-fundamentals",
        title: "SQL Fundamentals",
        description: "Read and write data with SQL.",
        topics: ["SELECT / INSERT / UPDATE / DELETE", "Filtering & sorting", "Aggregate functions"],
      },
      {
        id: "relational-design",
        title: "Relational Database Design",
        description: "Structure tables so data stays consistent.",
        topics: ["Primary & foreign keys", "Table relationships", "Constraints"],
      },
      {
        id: "advanced-sql",
        title: "Advanced SQL",
        description: "Combine and query data across tables efficiently.",
        topics: ["Joins (inner / outer)", "Subqueries", "Indexes", "Views"],
      },
      {
        id: "transactions-acid",
        title: "Transactions & ACID",
        description: "Keep data correct even when things go wrong.",
        topics: ["Atomicity", "Isolation levels", "Locking", "Rollbacks"],
      },
      {
        id: "normalization",
        title: "Normalization",
        description: "Reduce redundancy without losing performance.",
        topics: ["1NF / 2NF / 3NF", "Denormalization trade-offs", "Redundancy reduction"],
      },
      {
        id: "nosql-databases",
        title: "NoSQL Databases",
        description: "Know when a flexible schema is the better fit.",
        topics: ["MongoDB", "Key-value stores", "Document vs column stores"],
      },
      {
        id: "query-optimization",
        title: "Query Optimization",
        description: "Make slow queries fast.",
        topics: ["Execution plans", "Index strategy", "Query tuning"],
      },
      {
        id: "backup-replication",
        title: "Backup & Replication",
        description: "Keep data safe and available.",
        topics: ["Backup strategies", "Master-replica setup", "Failover"],
      },
      {
        id: "database-security",
        title: "Database Security",
        description: "Protect data from unauthorized access.",
        topics: ["Access control", "SQL injection prevention", "Encryption at rest"],
      },
    ],
  },
  {
    slug: "mobile-developer",
    title: "Mobile Developer",
    tagline: "Explore the fundamentals required to build modern mobile applications.",
    description:
      "From choosing a platform to shipping to the app stores — the essentials for building real mobile applications.",
    level: "Beginner → Advanced",
    category: "Mobile",
    estimatedStages: 10,
    stages: [
      {
        id: "mobile-fundamentals",
        title: "Mobile Dev Fundamentals",
        description: "Understand what makes mobile UX different from web.",
        topics: ["Mobile UX principles", "Screen sizes & density", "Platform guidelines"],
      },
      {
        id: "choosing-platform",
        title: "Choosing a Platform",
        description: "Decide between native and cross-platform development.",
        topics: ["Native vs cross-platform", "React Native vs Flutter", "iOS vs Android basics"],
      },
      {
        id: "react-native-basics",
        title: "React Native Basics",
        description: "Build UI with JavaScript and native components.",
        topics: ["Core components", "Styling (StyleSheet)", "Flexbox layout"],
      },
      {
        id: "ui-components-layouts",
        title: "UI Components & Layouts",
        description: "Assemble real screens from reusable pieces.",
        topics: ["Lists & ScrollViews", "Forms", "Custom components"],
      },
      {
        id: "navigation",
        title: "Navigation",
        description: "Move users between screens.",
        topics: ["Stack navigation", "Tab navigation", "Deep linking"],
      },
      {
        id: "state-management",
        title: "State Management",
        description: "Manage data as your app grows.",
        topics: ["Context API", "Redux / Zustand", "Async state"],
      },
      {
        id: "api-integration",
        title: "API Integration",
        description: "Connect your app to real data.",
        topics: ["Fetch / Axios", "Handling loading & errors", "Caching responses"],
      },
      {
        id: "offline-storage",
        title: "Local Storage & Offline Support",
        description: "Keep the app useful without a connection.",
        topics: ["AsyncStorage", "SQLite", "Offline-first patterns"],
      },
      {
        id: "push-notifications",
        title: "Push Notifications",
        description: "Re-engage users outside the app.",
        topics: ["Firebase Cloud Messaging", "Local notifications", "Permissions"],
      },
      {
        id: "app-store-deployment",
        title: "App Store Deployment",
        description: "Ship your app to real users.",
        topics: ["Build configs", "App signing", "Play Store & App Store submission"],
      },
    ],
  },
];

export function getRoadmap(slug: string): Roadmap | undefined {
  return roadmaps.find((r) => r.slug === slug);
}

export function getAllRoadmapSlugs(): string[] {
  return roadmaps.map((r) => r.slug);
}