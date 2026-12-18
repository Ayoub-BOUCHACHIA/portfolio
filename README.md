# Ayoub Bouchachia - Data & Platform Engineer Portfolio

Bespoke obsidian-theme developer portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide React, and custom vector technology SVGs.

## Architecture & Directory Structure

- `src/data/portfolio.ts` - Centralized, strongly typed configuration for profile metadata, Hero Bezier DAG pipeline nodes, dual-row marquee items, asymmetric Bento stack matrix, featured project micro-visuals, career timeline, education, and languages.
- `src/components/TechIcons.tsx` - Custom-colored vector SVG logos for Apache NiFi, Apache Superset, Kubernetes, Docker, Python, PostgreSQL, Airflow, Kafka, dbt, PySpark, React, TypeScript, Django, Flask, Grafana, Prometheus, AWS/S3, GitLab CI, GitHub, Git, Linux, Terraform, Playwright, Jupyter, Nginx, and Sentry.
- `src/components/SpotlightCard.tsx` - Cursor-tracking radial spotlight glass surface (`useMotionValue` + `useMotionTemplate`) and spring-physics `Magnetic` wrapper.
- `src/components/` - Interactive UI sections (`Navbar.tsx`, `Hero.tsx`, `TechStack.tsx`, `Projects.tsx`, `Experience.tsx`, `Footer.tsx`).
- `src/app/layout.tsx` & `src/app/globals.css` - `#050507` obsidian atmosphere, `Plus Jakarta Sans` + `JetBrains Mono` typography, blueprint mesh, marquee keyframes, and SEO metadata.
- `public/cv/Ayoub_Bouchachia_CV.pdf` - Static downloadable resume served by the "Resume / CV" actions.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Verification

```bash
npm run typecheck
npm run build
npm run start
```

## GitHub Actions CI/CD (Vercel)

`.github/workflows/deploy.yml` runs `npm ci`, `npm run typecheck`, `vercel build`, and `vercel deploy --prebuilt`:

- **Pull Requests to `main`:** builds and deploys a Vercel Preview environment and comments the preview URL on the PR.
- **Pushes to `main` (or manual `workflow_dispatch`):** builds and deploys to Vercel Production.

Configure these three repository secrets under **GitHub Repository -> Settings -> Secrets and variables -> Actions**:

- `VERCEL_TOKEN` - Personal access token created at `https://vercel.com/account/tokens`
- `VERCEL_ORG_ID` - Your Vercel Team / Org ID
- `VERCEL_PROJECT_ID` - Your Vercel Project ID

