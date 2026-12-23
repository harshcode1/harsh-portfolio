# Harsh Soni — Portfolio

Personal portfolio of Harsh Soni, Software Engineer | Agentic AI Engineer.

Live at: [harsh-portfolio-psi-one.vercel.app](https://harsh-portfolio-psi-one.vercel.app)

---

## Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animations | Framer Motion v12 |
| Icons | Lucide React |
| Contact | EmailJS |

---

## Features

- Hero with award badge, typewriter roles and an animated agent loop
- Project cards with previews and expandable engineering notes
- Moving skill rows, count-up numbers, scroll progress bar and card cursor glow
- EmailJS contact form with a fallback when env vars are missing
- Honors `prefers-reduced-motion`

---

## Getting Started

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

---

## Environment Variables

Create a `.env` file at the project root. The contact form degrades gracefully if these are missing — it shows a warning instead of throwing.

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
```

---

## Build & Lint

```bash
npm run build   # production build → dist/
npm run lint    # ESLint flat config
```

---

## Deployment

Configured for Vercel (zero-config). Any static host that serves a Vite `dist/` output works.

```bash
npm run build
# deploy dist/
```

Place `Harsh-Soni-Resume.pdf` in `public/` — it is served at `/Harsh-Soni-Resume.pdf` and referenced by the resume download button and contact sidebar.
