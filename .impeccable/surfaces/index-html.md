---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/App.jsx"]
---

# Surface Brief — Portfolio (`index.html` / `src/App.jsx`)

- **Scope & Mode:** Single-page personal engineering portfolio (`persuade`).
- **Audience & Job:** Software engineering recruiters, hiring managers (backend/full-stack/systems), and cryptography research collaborators assessing technical depth, project architecture, published research, and academic standing.
- **Primary Actions:** View Projects, Read Research, Download Resume (`/resume.pdf` placeholder), Copy Email (`priyanshu.barik76@gmail.com`), and access GitHub / LinkedIn / Codolio.
- **Constraints:** No generic AI gradients, neon glows, skill progress bars, or broken stock images. All portfolio data centralized in `src/data/portfolio.js`. Dark-first (`#09090B` / `#111113`) with optional Light Mode toggle.

## Direction contract

THESIS: An engineering dossier built like technical systems documentation—proving backend, cryptographic, and distributed-consensus depth directly on the surface instead of wrapping resume bullets in marketing hero chrome or skill bars.

OWN-WORLD: Dark-first `#09090B` canvas with `#111113` elevated panels, 1px `#27272A` borders, crisp off-white `#FAFAFA` ink, `#A1A1AA` secondary ink, and restrained emerald (`#10B981`) accent (plus clean light-mode token parity), set in `Geist` for prose/headings and `JetBrains Mono` for metrics, stack tokens, and dates.

STORY: Within one scroll, a recruiter or researcher grasps Priyanshu Barik's systems engineering stack (`Java`, `Spring Boot`, `React`), inspects three architectural case studies and first-author Post-Quantum BFT research, and copies email or downloads the resume in one click.

FIRST VIEWPORT: Sticky minimalist topbar (`#navbar`) with section links and theme toggle; balanced editorial hero (`#hero`) showing `Priyanshu Barik`, role headline, DTU summary, `New Delhi, India`, monospace verified stats strip (`9.278 CGPA (Top 5%) · SSR 2026 First Author · SIH 2025 Winner · 1000+ DSA | 1795 LeetCode`), primary CTAs (`View Projects`, `Download Resume`), and icon links (`GitHub`, `LinkedIn`, `Codolio`, `Copy Email`) alongside a subtle geometric BFT/network coordinate schematic.

FORM: Editorial systems-dossier single-page layout with pinned aesthetics (`seed: none (pinned)` — "Crisp, technical, editorial minimalism—inspired by Linear, Stripe, and Vercel", "Dark-first (`#09090B` / `#111113` surfaces, crisp subtle 1px borders, high-contrast off-white text, and a single restrained accent color like emerald or electric blue) with an optional Light Mode toggle", "Clean geometric sans-serif (e.g., Geist or Inter) paired with a monospace font (JetBrains Mono)", "Clean single-page architecture with a sticky minimalist navbar"). Signature interaction: one-click clipboard email copy with live state confirmation, interactive architecture/protocol detail expansion or tab inspection on projects/research, and crisp dark/light theme persistence.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
