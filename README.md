# Astra Cognix Solutions Pvt Ltd — Corporate Website DEMO

Premium, frontend-only corporate IT company website built with React, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React** (Vite)
- **Tailwind CSS v4**
- **Framer Motion** — scroll reveal, hover, floating animations
- **React Icons**
- No backend, database, or APIs

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, WhatsApp
│   ├── sections/     # Page sections (Hero, About, etc.)
│   └── ui/           # Reusable UI (Button, Logo, etc.)
├── data/             # Static content
├── App.jsx
├── main.jsx
└── index.css
```

## Features

- Fully responsive, mobile-first design
- Sticky navbar with mobile drawer
- 12 service cards, portfolio, pricing, testimonials slider
- Contact form (UI only, HTML5 validation)
- FAQ accordion, blog cards, client logo marquee
- WhatsApp floating button

## Note

This is a **static frontend demo**. Form submission and newsletter signup show UI feedback only — connect a backend or form service when ready for production.
