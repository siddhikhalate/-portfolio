export const PROFILE = {
  name: 'Siddhi Khalate',
  title: 'Java Full Stack Developer',
  location: 'Pune, India',
  availability: 'Open to opportunities',
  intro:
    'Spring Boot first, React second. I build secured REST APIs, event-driven Java backends with PostgreSQL and Kafka, and responsive React + TypeScript interfaces.',
  email: 'siddhi.khalate2000@gmail.com',
  phoneDisplay: '+91 8999919346',
  phoneHref: 'tel:+918999919346',
  linkedin: 'https://www.linkedin.com/in/siddhi-khalate-04462a224/',
  github: 'https://github.com/siddhikhalate',
  hackerrank: 'https://www.hackerrank.com/profile/siddhi_khalate21',
  resumeUrl: '/SIDDHI_KHALATE_Resume.pdf',
  resumeFilename: 'SIDDHI_KHALATE_Resume.pdf',
};

export const ABOUT_PARAGRAPHS = [
  'I am a Java Full Stack Developer based in Pune with a B.E. in Information Technology (2023, CGPA 8.6, First Class with Distinction) and trainee and internship experience across Java backend and web teams.',
  'My primary focus is building Spring Boot REST APIs, stateless JWT and role-based security, and relational data models in MySQL and PostgreSQL with Spring Data JPA/Hibernate, paired with React and TypeScript frontends.',
  'Across my independent repositories, I have built a six-service event-driven microservices platform using Kafka, Redis, and Docker Compose, alongside a real-time STOMP WebSocket chat application automated with GitHub Actions CI/CD.',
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
      'REST APIs & Swagger / OpenAPI',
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
    badge: 'Data & Caching',
    items: [
      'PostgreSQL',
      'MySQL',
      'Flyway Migrations',
      'Redis (TTL Presence & Sliding Window)',
      'MongoDB (ShopHub starter)',
      'SQL Schema Design',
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
    problemSolved:
      'Synchronous monoliths struggle to score high-velocity transaction bursts in real time without risking dual-write inconsistencies between database writes and event streams.',
    myRole:
      'Designed and built the 6-service Spring Boot 3.3.5 microservices architecture, Kafka event flow, React operations dashboard, Docker Compose setup, and GitHub Actions CI workflow.',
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
      'Vercel hosts the React dashboard in built-in sample-data demo mode; the 6 Spring Boot microservices, Kafka, Redis, and PostgreSQL run locally via Docker Compose.',
    screenshots: [
      {
        src: '/images/finguard-dashboard.webp',
        fallback: '/screens/finguard.png',
        thumb: '/images/finguard-dashboard-thumb.webp',
        alt: 'FinGuard AI executive fraud monitoring overview dashboard in demo mode',
        caption: 'Operations Overview & Transaction Event Simulator',
      },
      {
        src: '/images/finguard-transactions.webp',
        fallback: '/screens/finguard.png',
        thumb: '/images/finguard-transactions-thumb.webp',
        alt: 'FinGuard AI transaction management hub table showing sample transactions',
        caption: 'Transaction Management Hub',
      },
      {
        src: '/images/finguard-incident.webp',
        fallback: '/screens/finguard.png',
        thumb: '/images/finguard-incident-thumb.webp',
        alt: 'FinGuard AI incident investigation workbench with deterministic fallback explainer',
        caption: 'Incident Workbench & AI Explainer',
      },
    ],
    details: {
      architectureSvg: `
        <svg viewBox="0 0 760 220" class="arch-svg" role="img" aria-label="FinGuard AI architecture: React UI connects to API Gateway on port 8080 routing to Auth, Transaction, Fraud Detection with Redis, Incident, and AI Explanation services over Apache Kafka">
          <rect x="10" y="78" width="118" height="62" rx="10" class="arch-node"/>
          <text x="69" y="105" text-anchor="middle" class="arch-title">React Console</text>
          <text x="69" y="123" text-anchor="middle" class="arch-sub">Vite + Tailwind</text>

          <line x1="128" y1="109" x2="170" y2="109" class="arch-line"/>
          <rect x="170" y="70" width="136" height="78" rx="10" class="arch-node arch-accent"/>
          <text x="238" y="99" text-anchor="middle" class="arch-title">API Gateway</text>
          <text x="238" y="117" text-anchor="middle" class="arch-sub">:8080 · JWT + RBAC</text>
          <text x="238" y="133" text-anchor="middle" class="arch-sub">Gateway Key Header</text>

          <line x1="306" y1="86" x2="352" y2="38" class="arch-line"/>
          <line x1="306" y1="109" x2="352" y2="109" class="arch-line"/>
          <line x1="306" y1="132" x2="352" y2="180" class="arch-line"/>

          <rect x="352" y="12" width="160" height="52" rx="9" class="arch-node"/>
          <text x="432" y="34" text-anchor="middle" class="arch-title">Auth (:8081)</text>
          <text x="432" y="51" text-anchor="middle" class="arch-sub">auth_db · Refresh Hash</text>

          <rect x="352" y="80" width="160" height="58" rx="9" class="arch-node"/>
          <text x="432" y="104" text-anchor="middle" class="arch-title">Transaction (:8082)</text>
          <text x="432" y="122" text-anchor="middle" class="arch-sub">txn_db · Outbox + Idemp.</text>

          <rect x="352" y="156" width="160" height="52" rx="9" class="arch-node"/>
          <text x="432" y="178" text-anchor="middle" class="arch-title">AI Explainer (:8085)</text>
          <text x="432" y="195" text-anchor="middle" class="arch-sub">Spring AI + Fallback Map</text>

          <line x1="512" y1="109" x2="554" y2="109" class="arch-line-dashed"/>
          <rect x="554" y="14" width="196" height="54" rx="10" class="arch-node arch-violet"/>
          <text x="652" y="37" text-anchor="middle" class="arch-title">Fraud Engine (:8083)</text>
          <text x="652" y="55" text-anchor="middle" class="arch-sub">fraud_db + Redis 7.2</text>

          <rect x="554" y="84" width="196" height="50" rx="10" class="arch-node arch-violet"/>
          <text x="652" y="106" text-anchor="middle" class="arch-title">Kafka (KRaft Bus)</text>
          <text x="652" y="123" text-anchor="middle" class="arch-sub">3 Event Topics</text>

          <rect x="554" y="150" width="196" height="56" rx="10" class="arch-node arch-violet"/>
          <text x="652" y="174" text-anchor="middle" class="arch-title">Incident Service (:8084)</text>
          <text x="652" y="192" text-anchor="middle" class="arch-sub">incident_db · Audit Log</text>
        </svg>`,
      backend:
        'Six Spring Boot 3.3.5 services (API Gateway, Auth, Transaction, Fraud Detection, Incident, AI Explanation). Transaction Service writes ledger records and OutboxEvent entries atomically; Fraud Engine runs 4 Strategy rules and Redis sliding-window checks; AI Explainer uses Spring AI with DeterministicFallbackExplainer.',
      frontend:
        'React 18 + Tailwind CSS operations console with Overview Dashboard, event scenario simulator, Transaction Hub, Fraud Risk Feed, Incident Investigation Workbench, and Fraud Rules Engine.',
      database:
        'Dedicated PostgreSQL 16 databases (auth_db, txn_db, fraud_db, incident_db) versioned via Flyway migrations, Redis 7.2 for sliding-window velocity tracking, and an in-memory ConcurrentHashMap in AI Explanation Service.',
      security:
        'API Gateway validates JWTs, enforces role rules (USER, ANALYST, ADMIN), strips spoofable X-User-* headers, and forwards X-Internal-Gateway-Key verified by downstream services with MessageDigest.isEqual. Refresh tokens are stored as SHA-256 hashes with 15-minute lockout after 5 failed logins.',
      testing:
        '15 JUnit 5 & Mockito test classes across all 6 services (52 @Test annotations in source; README suite documents 57 tests with H2 integration checks) plus .github/workflows/ci.yml running Maven tests against PostgreSQL 16 & Redis 7.2 containers.',
      deployment:
        'Frontend hosted on Vercel in demo mode (built-in sample fallback when localhost:8080 is unreachable); full backend stack runs locally via multi-stage Dockerfiles and docker-compose.yml.',
      learned:
        'Implementing the Transactional Outbox in transaction-service showed how to avoid dual-write race conditions between PostgreSQL and Kafka, and building DeterministicFallbackExplainer reinforced why assistive AI needs rule-grounded fallbacks.',
    },
  },
  {
    id: 'pulsechat',
    eyebrow: 'Featured · Real-Time WebSocket + REST',
    title: 'PulseChat — Real-Time 1-to-1 & Group Chat',
    problemSolved:
      'HTTP polling adds latency and overhead for messaging, while basic WebSocket apps often omit frame-level JWT verification, room-membership authorization, and duplicate-send protection.',
    myRole:
      'Built the Spring Boot 3 REST + STOMP WebSocket backend, React + TypeScript client, PostgreSQL schema, Redis TTL presence tracking, test suites, and GitHub Actions CI/CD workflow.',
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
      'Verified live end-to-end (Vercel UI + Render Spring Boot backend + WSS STOMP + Neon + Upstash). Render free tier takes ~30–60s to wake after idle; demo accounts: alex / priya.',
    screenshots: [
      {
        src: '/images/pulsechat-demo.webp',
        fallback: '/screens/pulsechat.png',
        alt: 'PulseChat real-time group chat interface showing live STOMP messages and online presence',
        caption: 'General Lounge Real-Time Chat & Redis Online Presence',
      },
    ],
    details: {
      architectureSvg: `
        <svg viewBox="0 0 760 186" class="arch-svg" role="img" aria-label="PulseChat architecture: React TypeScript clients connect over HTTPS REST and WSS STOMP to Spring Boot 3 backend with Neon PostgreSQL and Upstash Redis">
          <rect x="14" y="22" width="172" height="56" rx="10" class="arch-node"/>
          <text x="100" y="46" text-anchor="middle" class="arch-title">Browser Tab 1</text>
          <text x="100" y="64" text-anchor="middle" class="arch-sub">React 18 + TypeScript</text>

          <rect x="14" y="106" width="172" height="56" rx="10" class="arch-node"/>
          <text x="100" y="130" text-anchor="middle" class="arch-title">Browser Tab 2</text>
          <text x="100" y="148" text-anchor="middle" class="arch-sub">@stomp/stompjs Client</text>

          <line x1="186" y1="50" x2="262" y2="88" class="arch-line"/>
          <line x1="186" y1="134" x2="262" y2="96" class="arch-line"/>

          <rect x="262" y="46" width="224" height="92" rx="10" class="arch-node arch-accent"/>
          <text x="374" y="76" text-anchor="middle" class="arch-title">Spring Boot 3 Backend</text>
          <text x="374" y="96" text-anchor="middle" class="arch-sub">REST + STOMP Broker (:8080)</text>
          <text x="374" y="114" text-anchor="middle" class="arch-sub">JwtAuthenticationFilter +</text>
          <text x="374" y="130" text-anchor="middle" class="arch-sub">StompAuthChannelInterceptor</text>

          <line x1="486" y1="72" x2="554" y2="50" class="arch-line"/>
          <line x1="486" y1="112" x2="554" y2="134" class="arch-line"/>

          <rect x="554" y="22" width="192" height="56" rx="10" class="arch-node arch-violet"/>
          <text x="650" y="46" text-anchor="middle" class="arch-title">PostgreSQL (Neon)</text>
          <text x="650" y="64" text-anchor="middle" class="arch-sub">Rooms, Members, Messages</text>

          <rect x="554" y="106" width="192" height="56" rx="10" class="arch-node arch-violet"/>
          <text x="650" y="130" text-anchor="middle" class="arch-title">Redis (Upstash TLS)</text>
          <text x="650" y="148" text-anchor="middle" class="arch-sub">presence:user:{id} 60s TTL</text>
        </svg>`,
      backend:
        'Spring Boot 3.5.3 REST controllers and STOMP WebSocket controller with paginated history, canonical direct_key (DM:<min>:<max>) to prevent duplicate 1-to-1 rooms, typing indicators, unread counters, and springdoc OpenAPI docs.',
      frontend:
        'React 18 + TypeScript + Tailwind CSS v4 SPA with user directory search, live online dots, 1-to-1 and group chats, auto-reconnect STOMP client, unread badges, and quick demo accounts (alex / priya).',
      database:
        'PostgreSQL (users, chat_rooms, room_members, messages) with unique (sender_id, client_message_id) idempotency constraint, plus Redis TTL keys refreshed via /app/presence.ping heartbeats.',
      security:
        'BCrypt password hashing, stateless JWT on REST endpoints, StompAuthChannelInterceptor validating Bearer JWT on STOMP CONNECT, room-membership enforcement on SUBSCRIBE/SEND (403 for non-members), and server-derived sender Principal.',
      testing:
        '17 backend @Test methods across 5 test classes (JUnit 5, Mockito, MockMvc, STOMP WebSocket integration) + 4 frontend Vitest / React Testing Library tests, automated via .github/workflows/ci-cd.yml.',
      deployment:
        'Frontend hosted on Vercel; Dockerized Spring Boot backend deployed on Render with PostgreSQL on Neon and TLS Redis on Upstash.',
      learned:
        'Validating JWTs and room membership inside the STOMP ChannelInterceptor closed WebSocket subscription gaps, and pairing client UUIDs with a composite database unique constraint eliminated duplicate messages on retries.',
    },
  },
];

export const MORE_WORK = [
  {
    id: 'lakeside-hotel',
    title: 'Lakeside Hotel — Room Booking System',
    tag: 'Java 17 · Spring Boot 3 · PostgreSQL · React',
    problemSolved:
      'Enables hotel guests to search available rooms by dates and reserve stays while administrators manage room inventory and bookings.',
    myRole:
      'Built the Spring Boot 3.2.5 REST API, JPA entities, JWT role-based authentication, and React + Bootstrap booking UI.',
    stack: ['Java 17', 'Spring Boot 3.2.5', 'Spring Security', 'JJWT 0.11.5', 'Spring Data JPA', 'PostgreSQL', 'React 18', 'Bootstrap 5'],
    githubUrl: 'https://github.com/siddhikhalate/Hotel-management',
    liveNote:
      'The Render backend was unresponsive during live verification (rooms API timed out), so Live Demo is omitted and source code + screenshot are provided instead.',
    screenshots: [
      {
        src: '/images/hotel-home.webp',
        fallback: '/screens/lakeside.png',
        alt: 'Lakeside Hotel landing view with navigation and hero section',
        caption: 'Lakeside Hotel Frontend Interface',
      },
    ],
    details: {
      architectureSvg: `
        <svg viewBox="0 0 680 140" class="arch-svg" role="img" aria-label="Lakeside Hotel architecture: React Bootstrap frontend connects via Axios to Spring Boot 3.2.5 REST API and PostgreSQL">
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
        'Spring Boot 3.2.5 REST controllers (/auth, /rooms, /bookings, /roles, /users) with room CRUD, confirmation-code booking lookup, and multipart image handling.',
      frontend:
        'React 18 + React Router + Bootstrap 5 UI with date-range availability search, room carousel, booking checkout, reservation lookup, and admin room management.',
      database:
        'PostgreSQL configured in pom.xml and application.yml (migrated from MySQL in git history) using Spring Data JPA / Hibernate entities and byte[] room photos.',
      security:
        'Stateless AuthTokenFilter (JJWT 0.11.5), BCryptPasswordEncoder, and @PreAuthorize("hasRole(\'ROLE_ADMIN\')") guarding admin room and booking endpoints.',
      testing:
        'Includes spring-boot-starter-test dependency scaffold; no custom automated unit or integration tests are implemented in this repository.',
      deployment:
        'Frontend build exists on Vercel, while the Render backend is unreachable; only source code and screenshot are shown.',
      learned:
        'Migrating from MySQL to PostgreSQL exposed reserved-keyword table conflicts (user/role) and Large Object photo differences resolved by moving Blob columns to byte[].',
    },
  },
  {
    id: 'shophub',
    title: 'ShopHub — Full-Stack E-Commerce Starter',
    tag: 'More Work · Java 17 · Spring Boot 3.3.2 · MongoDB · React',
    problemSolved:
      'Provides product browsing, cart state, checkout, order history, and admin catalog management.',
    myRole:
      'Built the Spring Boot 3.3.2 REST backend with Spring Data MongoDB and JWT auth alongside a React storefront.',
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
];

export const EXPERIENCE = [
  {
    period: 'Aug 2024 – Feb 2025',
    role: 'Trainee Software Engineer',
    org: 'SETTribe LLP, Pune',
    bullets: [
      'Developed, debugged, and maintained Java and Spring Boot backend modules with MySQL and Hibernate/JPA.',
      'Built and consumed REST APIs connecting React frontend screens with the Java backend.',
      'Prepared API documentation and worked through Agile/Scrum sprint tasks using Jira and Git.',
    ],
  },
  {
    period: 'Jan 2024 – Feb 2024',
    role: 'Java Developer Intern',
    org: 'PRS Software Services',
    bullets: [
      'Built Java programs applying Core Java, OOP, and relational database concepts under mentor guidance.',
      'Followed team coding workflows and tracked internship tasks using Jira.',
    ],
  },
  {
    period: '2023 – 2024',
    role: 'Java Full Stack Development Training (6 Months)',
    org: 'SEED Infotech',
    bullets: [
      'Completed a 6-month training course covering Core Java, Spring Boot, Hibernate/JPA, REST APIs, MySQL, React, and Angular.',
    ],
  },
  {
    period: 'Dec 2021 – Jan 2022',
    role: 'Web Developer Intern',
    org: 'The Spark Foundation',
    bullets: [
      'Built responsive web pages and front-end UI components using HTML, CSS, JavaScript, and Bootstrap.',
      'Completed internship tasks using Git and tested front-end integration flows.',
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
