export const PROFILE = {
  name: 'Siddhi Khalate',
  title: 'Java Full Stack Developer',
  location: 'Pune, India',
  availability: 'Open to opportunities',
  intro:
    'Java Full Stack Developer specializing in Spring Boot microservices, secured REST APIs, and relational databases, paired with React and TypeScript frontends.',
  email: 'Siddh.khalate2000@gmail.com',
  phoneDisplay: '+91 8999919346',
  phoneHref: 'tel:+918999919346',
  linkedin: 'https://www.linkedin.com/in/siddhi-khalate-04462a224/',
  github: 'https://github.com/siddhikhalate',
  hackerrank: 'https://www.hackerrank.com/profile/siddhi_khalate21',
  resumeUrl: '/SIDDHI_KHALATE_Resume.pdf',
  resumeFilename: 'SIDDHI_KHALATE_Resume.pdf',
};

export const ABOUT_PARAGRAPHS = [
  'I am a Java Full Stack Developer based in Pune with a B.E. in Information Technology (2023, CGPA 8.6, First Class with Distinction) and trainee/internship experience across Java backend and web teams.',
  'My core focus is designing Spring Boot REST APIs, enforcing stateless JWT and role-based security, modeling relational schemas in PostgreSQL and MySQL with Spring Data JPA/Hibernate, and connecting them cleanly to React and TypeScript interfaces.',
  'Across my independent builds, I have implemented a six-service event-driven platform using Kafka, Redis, and Docker Compose, as well as a real-time STOMP WebSocket chat application deployed with GitHub Actions CI/CD.',
];

export const SKILL_GROUPS = [
  {
    category: 'Backend',
    badge: 'Primary',
    items: [
      'Java 8 / 17 / 21',
      'Spring Boot 3',
      'Spring MVC',
      'Spring Security (JWT)',
      'Spring Data JPA & Hibernate',
      'Spring Cloud Gateway',
      'REST APIs & OpenAPI / Swagger',
      'Apache Kafka',
      'WebSocket (STOMP)',
      'Spring AI (with deterministic fallback)',
    ],
  },
  {
    category: 'Frontend',
    badge: 'Secondary',
    items: [
      'React 18',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5 & Semantic Markup',
      'CSS3 & Tailwind CSS',
      'Bootstrap 5',
      'Vite',
      'Axios & REST Integration',
    ],
  },
  {
    category: 'Database',
    badge: 'Persistence & Cache',
    items: [
      'PostgreSQL',
      'MySQL',
      'Flyway Migrations',
      'Redis (TTL Presence & Sliding Window)',
      'MongoDB (ShopHub starter)',
      'SQL Schema & Indexing',
    ],
  },
  {
    category: 'Tools',
    badge: 'Testing & DevOps',
    items: [
      'JUnit 5 & Mockito',
      'MockMvc & STOMP Integration Tests',
      'Vitest & React Testing Library',
      'Maven',
      'Docker & Docker Compose',
      'Git & GitHub',
      'GitHub Actions (CI/CD)',
      'Postman & Jira',
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'finguard',
    eyebrow: 'Featured · Event-Driven Microservices',
    title: 'FinGuard AI — Transaction Monitoring Platform',
    summary:
      'Six-service Java 21 & Spring Boot 3.3.5 platform using Kafka events, Transactional Outbox, Redis sliding-window fraud scoring, and a React operations console.',
    stack: [
      'Java 21',
      'Spring Boot 3.3.5',
      'Spring Cloud Gateway',
      'Apache Kafka',
      'Redis 7.2',
      'PostgreSQL 16',
      'Flyway',
      'Spring AI',
      'React 18',
      'Docker Compose',
    ],
    githubUrl: 'https://github.com/siddhikhalate/finguard-platform',
    liveUrl: 'https://finguard-platform.vercel.app/',
    liveLabel: 'Live UI Demo (Sample Data)',
    liveNote:
      'Vercel hosts the React operations dashboard in built-in sample-data demo mode; the 6-service Spring Boot, Kafka, Redis, and PostgreSQL backend runs locally via Docker Compose.',
    screenshots: [
      {
        src: '/images/finguard-dashboard.webp',
        thumb: '/images/finguard-dashboard-thumb.webp',
        alt: 'FinGuard AI executive fraud monitoring overview dashboard in demo mode',
        caption: 'Operations Overview & Transaction Event Simulator',
      },
      {
        src: '/images/finguard-transactions.webp',
        thumb: '/images/finguard-transactions-thumb.webp',
        alt: 'FinGuard AI transaction management hub table showing flagged synthetic transactions',
        caption: 'Transaction Management Hub (Sample Ledger)',
      },
      {
        src: '/images/finguard-incident.webp',
        thumb: '/images/finguard-incident-thumb.webp',
        alt: 'FinGuard AI incident investigation view with deterministic fallback explainer',
        caption: 'Incident Workbench & Deterministic AI Explainer',
      },
    ],
    details: {
      problem:
        'Synchronous monoliths struggle to evaluate velocity rules across transaction bursts while keeping database ledger writes and downstream event publishing consistent.',
      role:
        'Designed and implemented the 6-service Spring Boot microservices architecture, Kafka event flow, React operations console, Docker Compose stack, and GitHub Actions CI workflow.',
      architectureSvg: `
        <svg viewBox="0 0 760 230" class="arch-svg" role="img" aria-label="FinGuard AI architecture diagram showing React UI, API Gateway, 5 downstream Spring Boot services, Kafka event bus, PostgreSQL databases, and Redis">
          <rect x="12" y="84" width="118" height="62" rx="10" class="arch-node"/>
          <text x="71" y="111" text-anchor="middle" class="arch-title">React Console</text>
          <text x="71" y="129" text-anchor="middle" class="arch-sub">Vite + Tailwind</text>

          <line x1="130" y1="115" x2="172" y2="115" class="arch-line"/>
          <rect x="172" y="76" width="134" height="78" rx="10" class="arch-node arch-accent"/>
          <text x="239" y="105" text-anchor="middle" class="arch-title">API Gateway</text>
          <text x="239" y="123" text-anchor="middle" class="arch-sub">:8080 · JWT + RBAC</text>
          <text x="239" y="139" text-anchor="middle" class="arch-sub">Gateway Key Header</text>

          <line x1="306" y1="92" x2="352" y2="42" class="arch-line"/>
          <line x1="306" y1="115" x2="352" y2="115" class="arch-line"/>
          <line x1="306" y1="138" x2="352" y2="188" class="arch-line"/>

          <rect x="352" y="16" width="160" height="52" rx="9" class="arch-node"/>
          <text x="432" y="38" text-anchor="middle" class="arch-title">Auth (:8081)</text>
          <text x="432" y="55" text-anchor="middle" class="arch-sub">auth_db · SHA-256 Refresh</text>

          <rect x="352" y="86" width="160" height="58" rx="9" class="arch-node"/>
          <text x="432" y="110" text-anchor="middle" class="arch-title">Transaction (:8082)</text>
          <text x="432" y="128" text-anchor="middle" class="arch-sub">txn_db · Outbox + Idempotency</text>

          <rect x="352" y="162" width="160" height="52" rx="9" class="arch-node"/>
          <text x="432" y="184" text-anchor="middle" class="arch-title">AI Explainer (:8085)</text>
          <text x="432" y="201" text-anchor="middle" class="arch-sub">Spring AI + Fallback Map</text>

          <line x1="512" y1="115" x2="554" y2="115" class="arch-line-dashed"/>
          <rect x="554" y="20" width="194" height="56" rx="10" class="arch-node arch-violet"/>
          <text x="651" y="43" text-anchor="middle" class="arch-title">Fraud Engine (:8083)</text>
          <text x="651" y="61" text-anchor="middle" class="arch-sub">fraud_db + Redis 7.2 Window</text>

          <rect x="554" y="90" width="194" height="50" rx="10" class="arch-node arch-violet"/>
          <text x="651" y="112" text-anchor="middle" class="arch-title">Kafka (KRaft Bus)</text>
          <text x="651" y="129" text-anchor="middle" class="arch-sub">3 Event Topics</text>

          <rect x="554" y="156" width="194" height="58" rx="10" class="arch-node arch-violet"/>
          <text x="651" y="180" text-anchor="middle" class="arch-title">Incident Service (:8084)</text>
          <text x="651" y="198" text-anchor="middle" class="arch-sub">incident_db · Audit Log</text>
        </svg>`,
      backend:
        'Spring Cloud Gateway validates JWTs, enforces role rules (USER, ANALYST, ADMIN), strips spoofed headers, and signs downstream requests with X-Internal-Gateway-Key verified via MessageDigest.isEqual. Transaction Service persists ledger rows and OutboxEvent entries atomically with idempotency keys. Fraud Detection evaluates 4 Strategy rules and Redis velocity; AI Explanation Service uses Spring AI with DeterministicFallbackExplainer.',
      frontend:
        'React 18 + Tailwind CSS operations console with Overview Dashboard, live scenario simulator, Transaction Management Hub, Fraud Risk Feed, Incident Investigation Workbench, and Fraud Rules Engine.',
      database:
        'Dedicated PostgreSQL 16 databases per relational service (auth_db, txn_db, fraud_db, incident_db) managed by Flyway migrations, Redis 7.2 for 120s/300s sliding-window tracking, and an in-memory ConcurrentHashMap in AI Explanation Service.',
      testing:
        '15 JUnit 5 & Mockito test classes across all 6 services (52 @Test methods verified in source; README suite lists 57 tests including H2 integration runs) plus .github/workflows/ci.yml running Maven tests with PostgreSQL & Redis containers and frontend build.',
      deployment:
        'Frontend hosted on Vercel in demo mode (built-in sample fallback when localhost:8080 is unreachable); full backend stack packaged with multi-stage Dockerfiles and docker-compose.yml.',
      learned:
        'Implementing the Transactional Outbox in transaction-service clarified how to avoid PostgreSQL/Kafka dual-write bugs, and building DeterministicFallbackExplainer reinforced why risk tooling needs predictable fallbacks when LLM APIs are absent.',
    },
  },
  {
    id: 'pulsechat',
    eyebrow: 'Featured · Real-Time WebSocket + REST',
    title: 'PulseChat — Real-Time 1-to-1 & Group Chat',
    summary:
      'Production-style Spring Boot 3 & STOMP WebSocket messaging app with JWT verification on REST and WebSocket frames, PostgreSQL chat history, and Redis TTL presence.',
    stack: [
      'Java 17',
      'Spring Boot 3.5.3',
      'Spring Security',
      'JWT (JJWT 0.12.6)',
      'WebSocket STOMP',
      'PostgreSQL (Neon)',
      'Redis (Upstash)',
      'Swagger / OpenAPI',
      'React 18 + TypeScript',
      'GitHub Actions',
    ],
    githubUrl: 'https://github.com/siddhikhalate/pulsechat-realtime-app',
    liveUrl: 'https://frontend-zeta-murex-40.vercel.app/',
    liveLabel: 'Live Demo',
    swaggerUrl: 'https://pulsechat-backend-jnvi.onrender.com/swagger-ui.html',
    liveNote:
      'Verified live end-to-end (Vercel UI + Render Spring Boot backend + WSS STOMP + Neon + Upstash). Render free tier may take ~30–60s to wake after idle; seeded demo accounts: alex / priya.',
    screenshots: [
      {
        src: '/images/pulsechat-demo.webp',
        alt: 'PulseChat real-time group chat interface showing live STOMP messages and presence indicator',
        caption: 'General Lounge Real-Time Chat & Redis Online Presence',
      },
    ],
    details: {
      problem:
        'HTTP polling wastes bandwidth for messaging, while basic WebSocket tutorials often skip frame-level JWT authentication, room membership authorization, and duplicate-send protection.',
      role:
        'Built the Spring Boot REST + STOMP WebSocket backend, React + TypeScript UI, PostgreSQL schema, Redis TTL presence service, automated tests, and GitHub Actions CI/CD workflow.',
      architectureSvg: `
        <svg viewBox="0 0 760 190" class="arch-svg" role="img" aria-label="PulseChat architecture diagram showing React TypeScript browsers connecting over HTTPS REST and WSS STOMP to Spring Boot backend backed by Neon PostgreSQL and Upstash Redis">
          <rect x="16" y="24" width="170" height="56" rx="10" class="arch-node"/>
          <text x="101" y="48" text-anchor="middle" class="arch-title">Browser Tab 1</text>
          <text x="101" y="66" text-anchor="middle" class="arch-sub">React 18 + TypeScript</text>

          <rect x="16" y="108" width="170" height="56" rx="10" class="arch-node"/>
          <text x="101" y="132" text-anchor="middle" class="arch-title">Browser Tab 2</text>
          <text x="101" y="150" text-anchor="middle" class="arch-sub">@stomp/stompjs Client</text>

          <line x1="186" y1="52" x2="262" y2="90" class="arch-line"/>
          <line x1="186" y1="136" x2="262" y2="98" class="arch-line"/>

          <rect x="262" y="48" width="224" height="92" rx="10" class="arch-node arch-accent"/>
          <text x="374" y="78" text-anchor="middle" class="arch-title">Spring Boot 3 Backend</text>
          <text x="374" y="98" text-anchor="middle" class="arch-sub">REST + STOMP Broker (:8080)</text>
          <text x="374" y="116" text-anchor="middle" class="arch-sub">JwtAuthenticationFilter +</text>
          <text x="374" y="132" text-anchor="middle" class="arch-sub">StompAuthChannelInterceptor</text>

          <line x1="486" y1="74" x2="554" y2="52" class="arch-line"/>
          <line x1="486" y1="114" x2="554" y2="136" class="arch-line"/>

          <rect x="554" y="24" width="190" height="56" rx="10" class="arch-node arch-violet"/>
          <text x="649" y="48" text-anchor="middle" class="arch-title">PostgreSQL (Neon)</text>
          <text x="649" y="66" text-anchor="middle" class="arch-sub">Rooms, Members, Messages</text>

          <rect x="554" y="108" width="190" height="56" rx="10" class="arch-node arch-violet"/>
          <text x="649" y="132" text-anchor="middle" class="arch-title">Redis (Upstash TLS)</text>
          <text x="649" y="150" text-anchor="middle" class="arch-sub">presence:user:{id} 60s TTL</text>
        </svg>`,
      backend:
        'BCrypt password hashing, stateless JWT filter on REST endpoints, StompAuthChannelInterceptor validating Bearer tokens on CONNECT and membership on SUBSCRIBE/SEND, server-derived sender Principal (no client spoofing), canonical direct_key for 1-to-1 rooms, and OpenAPI/Swagger UI docs.',
      frontend:
        'React 18 + TypeScript + Tailwind v4 client featuring 1-to-1 & group room creation, live user search with green Redis presence indicators, typing notifications, unread counters, paginated history, and STOMP auto-reconnect.',
      database:
        'PostgreSQL (users, chat_rooms, room_members, messages) with unique (sender_id, client_message_id) constraint for retry idempotency, plus Redis TTL keys refreshed by /app/presence.ping heartbeats.',
      testing:
        '17 backend @Test methods across 5 test classes (JUnit 5, Mockito, MockMvc, STOMP WebSocket integration) + 4 frontend Vitest / React Testing Library tests, automated in .github/workflows/ci-cd.yml.',
      deployment:
        'Backend Docker container deployed on Render with PostgreSQL on Neon and TLS Redis on Upstash; frontend SPA deployed on Vercel.',
      learned:
        'Securing WebSocket traffic requires intercepting STOMP CONNECT and SUBSCRIBE frames in ChannelInterceptor—not just HTTP filters—and pairing a client UUID with a database unique constraint prevents duplicate messages on reconnect.',
    },
  },
];

export const MORE_WORK = [
  {
    id: 'lakeside-hotel',
    title: 'Lakeside Hotel — Room Booking System',
    tag: 'Java 17 · Spring Boot 3 · PostgreSQL · React',
    summary:
      'Full-stack hotel room catalog, reservation confirmation flow, and JWT role-based admin CRUD built with Spring Boot 3.2.5 and React.',
    stack: ['Java 17', 'Spring Boot 3.2.5', 'Spring Security', 'JJWT 0.11.5', 'Spring Data JPA', 'PostgreSQL', 'React 18', 'Bootstrap 5'],
    githubUrl: 'https://github.com/siddhikhalate/Hotel-management',
    liveNote:
      'Backend API on Render was unresponsive during testing (rooms request timed out), so Live Demo is omitted in favor of source code and UI capture.',
    screenshots: [
      {
        src: '/images/hotel-home.webp',
        alt: 'Lakeside Hotel landing view with room search bar and navigation',
        caption: 'Lakeside Hotel Frontend Interface',
      },
    ],
    details: {
      problem:
        'Hotels need a role-separated workflow where guests can search available rooms by date and type while administrators manage room inventory and reservations.',
      role:
        'Built the Spring Boot REST API, JPA entities (Room, BookedRoom, User, Role), JWT authentication filter, and React + Bootstrap booking interface.',
      architectureSvg: `
        <svg viewBox="0 0 680 140" class="arch-svg" role="img" aria-label="Lakeside Hotel architecture showing React frontend communicating via Axios with Spring Boot REST API and PostgreSQL">
          <rect x="18" y="38" width="168" height="64" rx="10" class="arch-node"/>
          <text x="102" y="66" text-anchor="middle" class="arch-title">React + Bootstrap</text>
          <text x="102" y="84" text-anchor="middle" class="arch-sub">Room Search &amp; Booking</text>

          <line x1="186" y1="70" x2="256" y2="70" class="arch-line"/>
          <rect x="256" y="30" width="190" height="80" rx="10" class="arch-node arch-accent"/>
          <text x="351" y="60" text-anchor="middle" class="arch-title">Spring Boot 3.2.5</text>
          <text x="351" y="78" text-anchor="middle" class="arch-sub">Spring Security + JWT</text>
          <text x="351" y="95" text-anchor="middle" class="arch-sub">/auth · /rooms · /bookings</text>

          <line x1="446" y1="70" x2="508" y2="70" class="arch-line"/>
          <rect x="508" y="38" width="154" height="64" rx="10" class="arch-node arch-violet"/>
          <text x="585" y="66" text-anchor="middle" class="arch-title">PostgreSQL</text>
          <text x="585" y="84" text-anchor="middle" class="arch-sub">JPA / Hibernate Entities</text>
        </svg>`,
      backend:
        'Spring Boot 3.2.5 controllers (/auth, /rooms, /bookings, /roles, /users) with stateless AuthTokenFilter (JJWT 0.11.5), BCrypt passwords, @PreAuthorize("hasRole(\'ROLE_ADMIN\')") room CRUD, and booking confirmation code generation.',
      frontend:
        'React 18 + React Router + Bootstrap 5 UI with date-range availability search, room carousel, checkout flow, booking lookup by confirmation code, and admin management routes.',
      database:
        'PostgreSQL configured in application.yml and pom.xml (migrated from MySQL in git history) using Spring Data JPA / Hibernate entities and multipart room photo byte[] storage.',
      testing:
        'Includes spring-boot-starter-test scaffold; no custom automated unit or integration test suite has been written in this repository yet.',
      deployment:
        'Frontend build exists on Vercel, while the Render backend is currently down/unreachable; therefore only the repository source and screenshot are linked.',
      learned:
        'Migrating the database from MySQL to PostgreSQL exposed Hibernate reserved-keyword table conflicts (user/role) and Large Object photo handling differences that required switching Blob columns to byte[].',
    },
  },
  {
    id: 'shophub',
    title: 'ShopHub — Full-Stack E-Commerce Starter',
    tag: 'Java 17 · Spring Boot 3.3.2 · MongoDB · React',
    summary:
      'Catalog, cart, checkout, order history, and admin API built with Spring Boot 3.3.2, Spring Data MongoDB, Spring Security (JWT), and a React frontend.',
    stack: ['Java 17', 'Spring Boot 3.3.2', 'Spring Data MongoDB', 'Spring Security (JWT)', 'React', 'JavaScript'],
    githubUrl: 'https://github.com/siddhikhalate/E-commerce',
  },
];

export const GITHUB_REPOS = [
  {
    name: 'finguard-platform',
    description: 'Event-driven financial transaction monitoring & fraud platform with 6 Spring Boot services, Kafka, Redis, and Spring AI.',
    languages: ['Java 21', 'React / JS', 'PostgreSQL'],
    url: 'https://github.com/siddhikhalate/finguard-platform',
  },
  {
    name: 'pulsechat-realtime-app',
    description: 'Real-time 1-to-1 and group chat using Spring Boot 3, STOMP WebSockets, JWT frame auth, PostgreSQL, and Redis presence.',
    languages: ['Java 17', 'TypeScript', 'PostgreSQL'],
    url: 'https://github.com/siddhikhalate/pulsechat-realtime-app',
  },
  {
    name: 'Hotel-management',
    description: 'Hotel room booking REST API and admin/guest portal using Spring Boot 3, Spring Security JWT, JPA, PostgreSQL, and React.',
    languages: ['Java 17', 'JavaScript', 'PostgreSQL'],
    url: 'https://github.com/siddhikhalate/Hotel-management',
  },
  {
    name: 'E-commerce',
    description: 'ShopHub full-stack e-commerce catalog, cart, and order management built with Spring Boot 3, MongoDB, JWT auth, and React.',
    languages: ['Java 17', 'JavaScript', 'MongoDB'],
    url: 'https://github.com/siddhikhalate/E-commerce',
  },
];

export const EXPERIENCE = [
  {
    period: 'Aug 2024 – Feb 2025',
    role: 'Trainee Software Engineer',
    org: 'SETTribe LLP, Pune',
    bullets: [
      'Developed, debugged, and maintained backend modules in Java and Spring Boot using MySQL and Hibernate/JPA.',
      'Built and consumed REST APIs integrating React frontend screens with the Java backend.',
      'Prepared API documentation and worked through Agile/Scrum sprint tasks tracked in Jira and Git.',
    ],
  },
  {
    period: 'Jan 2024 – Feb 2024',
    role: 'Java Developer Intern',
    org: 'PRS Software Services',
    bullets: [
      'Wrote Java applications applying Core Java, object-oriented design, and relational database concepts.',
      'Followed team coding workflows and tracked assigned tasks in Jira under mentor guidance.',
    ],
  },
  {
    period: '2023 – 2024',
    role: 'Java Full Stack Development Course (6 Months)',
    org: 'SEED Infotech',
    bullets: [
      'Completed a 6-month full-stack curriculum covering Core Java, Spring Boot, Hibernate/JPA, REST APIs, MySQL, React, and Angular.',
    ],
  },
  {
    period: 'Dec 2021 – Jan 2022',
    role: 'Web Developer Intern',
    org: 'The Spark Foundation',
    bullets: [
      'Built responsive web pages and interactive UI components using HTML, CSS, JavaScript, and Bootstrap.',
      'Completed internship deliverables using Git and tested basic front-end integration workflows.',
    ],
  },
];

export const EDUCATION = [
  {
    year: '2023',
    degree: 'B.E., Information Technology',
    institution: "Vidya Pratishthan's Kamalnayan Bajaj Institute of Engineering and Technology, Baramati",
    detail: 'CGPA: 8.6 / 10 — First Class with Distinction',
  },
  {
    year: '2020',
    degree: 'Diploma, Information Technology',
    institution: "SVPM's Institute of Technology and Engineering, Malegaon (BK)",
    detail: '84.5%',
  },
];

export const CREDENTIALS = [
  { kind: 'Certificate', title: 'HackerRank Java (Basic)' },
  { kind: 'Certificate', title: 'HackerRank SQL (Basic)' },
  { kind: 'Certificate', title: 'Java Full Stack Developer Course — SEED Infotech' },
  { kind: 'Certificate', title: 'Azure Fundamentals — Infosys Springboard' },
  { kind: 'Certificate', title: 'Programming in Java — NPTEL' },
  {
    kind: 'Badge',
    title: 'HackerRank Java 5-Star Badge',
    url: 'https://www.hackerrank.com/profile/siddhi_khalate21',
  },
];
