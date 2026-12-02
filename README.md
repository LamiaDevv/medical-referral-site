<div align="center">

# 🏥 Ehala — Medical Referral Platform

**An Arabic-first medical referral website — designed, built, and deployed end to end.**

[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![pnpm](https://img.shields.io/badge/pnpm-workspace-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io)
[![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](#-license)

**🔗 Live site:** `https://medical-referral-site-xi.vercel.app/`
**💻 Source:** `https://github.com/LamiaDevv/medical-referral-site`

[English](#-overview) · [العربية](README.ar.md)

</div>

---

## 📖 Overview

**Ehala** is a fully responsive, RTL Arabic website that connects patients with the right medical
specialist or care center. A visitor describes their need, explores available specialties, and
reaches out to request a referral.

The project is a **self-contained front end**: every piece of content ships inside the code, so it
needs no API or backend to run. It deploys as a static site on any host.

---

## ✨ Features

| Section | What it does |
|---|---|
| 🎬 **Animated hero** | Three auto-rotating slides, each with its own imagery and copy |
| 🔎 **Search drawer** | Opens from the header and jumps straight to matching articles |
| 🩺 **Services** | Fast triage guidance, appointment booking, emergency referral |
| 🧠 **Specialty directory** | Cardiology, pediatrics, dermatology, ophthalmology, orthopedics, OB/GYN |
| 👩‍⚕️ **Doctor spotlight** | Featured physician card with availability status and a referral CTA |
| 📝 **Blog** | Three full articles that open in an in-page modal |
| 🧭 **Patient guide** | Three steps explaining how to start a referral request |
| ❓ **FAQ** | Expandable accordion with an explicit emergency disclaimer |
| 📩 **Contact form** | Name, email, and message with an inline confirmation state |
| 📱 **Fully responsive** | Adapts to phone, tablet, and desktop breakpoints |

---

## 🛠️ Tech Stack

<table>
  <tr>
    <td width="50%">

**Core**
- React 19
- TypeScript 5.9
- Vite 7

**UI**
- Tailwind CSS 4
- Radix UI
- shadcn/ui
- Framer Motion
- Lucide Icons

</td>
    <td width="50%">

**Tooling**
- pnpm workspaces
- TanStack Query
- wouter (lightweight routing)
- Zod

**Delivery**
- Vercel
- GitHub

</td>
  </tr>
</table>

---

## 📂 Project Structure

```text
medical-referral-site/
├── artifacts/
│   └── medical-referral-site/        ← the website itself
│       ├── index.html                ← HTML entry point
│       ├── vite.config.ts            ← Vite configuration
│       ├── package.json
│       ├── public/                   ← images and favicon
│       │   ├── hero-consultation.jpg
│       │   ├── hero-care-team.jpg
│       │   ├── hero-family-care.jpg
│       │   ├── doctor-profile.jpg
│       │   └── favicon.svg
│       └── src/
│           ├── App.tsx               ← all page sections and content
│           ├── index.css             ← design tokens and styling
│           ├── main.tsx              ← app bootstrap
│           ├── pages/not-found.tsx
│           ├── hooks/
│           └── components/ui/        ← shared UI primitives
├── lib/
│   └── api-client-react/             ← shared workspace package
├── .gitignore
├── vercel.json                       ← Vercel build configuration
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── README.md
```

**The two files to open first:**
- `src/App.tsx` — copy, sections, articles, and services.
- `src/index.css` — colors, typography, and layout rules.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18 or newer
- **pnpm** — if you don't have it: `npm install -g pnpm`

### Install and run

```sh
# 1) Install dependencies
pnpm install

# 2) Start the dev server
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/medical-referral-site run dev
```

Then open **http://localhost:5173/**

### Production build

```sh
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/medical-referral-site run build
```

Static output lands in: `artifacts/medical-referral-site/dist/public`

### Type check

```sh
pnpm run typecheck
```

---

## 🌐 Deployment

### Option A — from GitHub (recommended)
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repository.
3. Vercel reads `vercel.json` automatically — leave the defaults as they are.
4. Click **Deploy** and use the URL it gives you.

### Option B — without GitHub
1. Go to [vercel.com/new](https://vercel.com/new).
2. Drag the project folder onto the page.
3. Click **Deploy**.

### Build configuration (`vercel.json`)
```json
{
  "installCommand": "pnpm install",
  "buildCommand": "pnpm --filter @workspace/medical-referral-site run build",
  "outputDirectory": "artifacts/medical-referral-site/dist/public",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## ⚙️ Environment Variables

| Variable | Value | Purpose |
|---|---|---|
| `PORT` | `5173` | Port used by the dev server |
| `BASE_PATH` | `/` | Base path of the app — must stay `/` for deployment |

---

## ⚠️ Known Limitations

- **The contact form is front-end only.** Submissions are not stored or emailed anywhere. Wire it
  to Formspree, EmailJS, or a server function to make it real.
- **No database.** Articles, doctors, and specialties are defined in `App.tsx`.
- **General health information only.** The site does not diagnose and never replaces a licensed
  professional — this is stated to the visitor in-page.
- **Never commit** `node_modules` or `dist`; `.gitignore` already excludes them.

---

## 🗺️ Roadmap

- [ ] Connect the contact form to a real inbox
- [ ] Admin panel for adding doctors and articles
- [ ] Actual appointment booking flow
- [ ] English translation of the interface
- [ ] Additional SEO work

---

## 🤝 Contributing

Feedback and ideas are welcome. Open an **Issue** or submit a **Pull Request**.

1. `git checkout -b feature/your-feature-name`
2. Make your changes and test them locally
3. `git commit -m "Describe the change"`
4. `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License** — free to use and modify.

---

<div align="center">

## 👩‍💻 Author

**LAMIA ALSHAMMARI**

**GitHub:** [LamiaDevv](https://github.com/LamiaDevv)

Designed and built with care 🤍

</div>
