# Mohammed Faiz — Portfolio

A high-performance personal portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Designed with an editorial, Swiss-inspired aesthetic, fluid typography, dark and light theme switching, and accessible interactive project demonstrations.

---

## Live Website

- **Production URL**: [faizlotiya.tech](https://faizlotiya.tech)
- **Repository**: [github.com/faizyyy07/my-vision](https://github.com/faizyyy07/my-vision)

---

## Core Features & Architecture

- **Front Page & Hero**: Bold display typography (`MOHD FAIZ`), live availability badge, and fluid viewport clamps (`clamp(...)`).
- **Dark & Light Mode**: Built-in CSS custom properties with one-click theme switcher, syncing with system preferences and persisting in `localStorage`.
- **Interactive Project Case Studies**:
  - **SignBridge**: Real-time sign language gesture recognition pipeline modeled using Python, OpenCV, and MediaPipe, paired with an interactive client-side vector demonstration and speech synthesis.
  - **CSE Faculty Evaluation Platform**: Authenticated academic feedback system with MongoDB aggregation metrics and role-based access.
  - **Vizilti Salon & Studio**: Commercial web solution with pre-formatted WhatsApp booking dispatch and service catalogs.
  - **Stryde Assistive Device**: Engineering ideathon prototype combining ultrasonic proximity sensing and haptic alerts.
- **Official Resume Modal**: Interactive modal with dedicated **A4-print styling** (`window.print()`) that isolates the resume, plus direct PDF download and HTML version access.
- **Accessibility & UX**:
  - Full keyboard navigation with `Escape` key listeners on all modals and drawers.
  - ARIA attributes (`role="dialog"`, `aria-modal="true"`, `aria-expanded`).
  - `@media (prefers-reduced-motion: reduce)` support.
  - Non-intrusive cursor: normal system cursor on touch and desktop, accompanied by a subtle desktop-only magnetic follower.
- **Transparent Contact Form**: Direct pre-formatted email composition opening the visitor's mail client with robust validation and error handling.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React Framework & App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Utility-first styling & dark mode tokens |
| **Framer Motion** | Accessible animations & transitions |
| **Lucide React** | Consistent iconography |

---

## Getting Started

### Prerequisites

- Node.js 18.17+ or later
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/faizyyy07/my-vision.git
cd faiz-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
faiz-portfolio/
├── app/
│   ├── globals.css         # Custom tokens, A4 print styles, reduced-motion rules
│   ├── layout.tsx          # Google fonts, metadata, OpenGraph tags
│   └── page.tsx            # Root view: state, theme provider & cursor
├── components/
│   ├── Contact.tsx         # Direct email composition & clipboard utilities
│   ├── Experience.tsx      # Chronological journey & engineering milestones
│   ├── Experiments.tsx     # AI research notes (Agentic AI, MCP, RAG)
│   ├── Footer.tsx          # Social links & copyright
│   ├── Hero.tsx            # MOHD FAIZ display hero & status tags
│   ├── Loader.tsx          # Minimalist monogram initial loader
│   ├── Navbar.tsx          # Responsive navigation & dark mode switcher
│   ├── ResumeModal.tsx     # Printable A4 resume & PDF download
│   ├── Skills.tsx          # Categorized engineering toolkit
│   ├── WhoAmI.tsx          # About narrative & core focus cards
│   └── Work.tsx            # Featured case studies & interactive simulators
├── lib/
│   └── soundFX.ts          # Safe Web Audio API utility (muted by default)
├── public/
│   ├── resume.html         # Standalone HTML resume
│   └── resume.pdf          # Official PDF resume
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Verification & Build

```bash
# Type check & lint
npm run lint

# Production build
npm run build
```

---

## Contact

- **Mohammed Faiz**
- **Email**: [lotiyafaiz@gmail.com](mailto:lotiyafaiz@gmail.com)
- **Phone / WhatsApp**: [+91 9663404058](tel:+919663404058)
- **LinkedIn**: [linkedin.com/in/mohammed-faiz-827033291](https://www.linkedin.com/in/mohammed-faiz-827033291)
- **GitHub**: [github.com/faizyyy07](https://github.com/faizyyy07)
