# Siddhi Khalate — Java Full Stack Developer Portfolio

**Live Site:** [https://portfolio-coral-one-77.vercel.app/](https://portfolio-coral-one-77.vercel.app/)

![Portfolio Hero Preview](docs/portfolio-preview.png)

## Tech Stack

- **Frontend:** Semantic HTML5, CSS3 (Dark Navy + Electric Blue/Violet palette, mobile-first responsive layout), Vanilla ES Modules (`Vite 6`)
- **3D Hero Scene:** Lazy-loaded `Three.js` connected-node topology (`Java 21`, `Spring Boot`, `React + TS`, `PostgreSQL`, `GitHub`) with `IntersectionObserver` off-screen pause and a static SVG fallback for `prefers-reduced-motion` or non-WebGL browsers
- **Assets & Resume:** Optimized WebP project screenshots, Open Graph social preview (`public/og-image.png`), and bundled PDF resume (`public/SIDDHI_KHALATE_Resume.pdf`)

## Featured Projects Highlighted

1. **FinGuard AI** — Six-service Java 21 / Spring Boot 3.3.5 event-driven transaction monitoring platform (Apache Kafka, Redis, PostgreSQL, Flyway, Spring AI with deterministic fallback, React)
2. **PulseChat** — Real-time 1-to-1 and group chat with Java 17, Spring Boot 3.5.3, STOMP WebSockets, JWT auth on REST & WebSocket frames, PostgreSQL, Redis TTL presence, and React + TypeScript
3. **LakeSide Hotel** — Full-stack room booking platform with Java 17, Spring Boot 3.2.5, Spring Security JWT, PESSIMISTIC_WRITE double-booking prevention, Flyway + Neon PostgreSQL 16, Cloudinary media URLs, React 18, and GitHub Actions CI

## Run Locally

```bash
npm install
npm run dev
```

To test the production build locally:

```bash
npm run build
npm run preview
```

## Deploy

Configured as a standard Vite static app (`npm run build` → `dist/`):

1. Connect `https://github.com/siddhikhalate/-portfolio` to Vercel (`portfolio-coral-one-77`).
2. Vercel auto-detects **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
3. Push to `main` to trigger production deployment.

## Contact

- **Email:** siddhi.khalate2000@gmail.com
- **Phone:** +91 8999919346
- **LinkedIn:** [linkedin.com/in/siddhi-khalate-04462a224](https://www.linkedin.com/in/siddhi-khalate-04462a224/)
- **GitHub:** [github.com/siddhikhalate](https://github.com/siddhikhalate)
