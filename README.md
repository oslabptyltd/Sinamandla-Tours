# Sinamandla Express Tours (Mandlenkosi Express Tours)

Official web application for **Sinamandla / Mandlenkosi Express Tours**, designed and engineered by **OS LAB (Pty) Ltd**.

This project provides a responsive, accessible frontend for tour information, booking terms & conditions, and future tour/product catalog pages—built with modern React, TypeScript, Vite, and Tailwind CSS.

---

## 🛠️ Tech Stack

- **Framework:** [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vite.dev/) (HMR & fast production builds)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Linting:** [ESLint](https://eslint.org/) (TypeScript & React rules)

---

## 📁 Project Structure

```text
Sinamandla-Tours/
├── public/                 # Static assets
├── src/
│   ├── components/         # Shared UI components (Navbar, Footer, etc.)
│   ├── data/               # Typed content & configuration (e.g., termsData.ts)
│   ├── pages/              # Page-level views (TermsPage, ProductPage, etc.)
│   ├── App.tsx             # Root component / routing
│   ├── index.css           # Tailwind directives & global styles
│   └── main.tsx            # Application entry point
├── index.html
├── package.json
├── tailwind.config.js
└── tsconfig.json