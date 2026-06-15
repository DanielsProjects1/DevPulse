# DevPulse

DevPulse is a live developer dashboard that gives you an instant snapshot of what's happening in your tech stack. Select a stack (React, Java, Python, or Rust) and see real-time data across five categories:

- 🔥 **Trending Repos** — the most starred GitHub repositories created this week for your stack
- 🛡️ **Recent CVEs** — known security vulnerabilities affecting your stack's packages
- 📦 **NPM Packages** — popular npm packages related to your stack
- ☕ **Maven Releases** — the latest Apache Maven release information
- 📰 **Developer News** — today's top developer news headlines

This project was built to explore and market [Ekkoe](https://ekkoe.vercel.app), an AI-powered platform that turns plain-language questions into live HTTP API endpoints.

---

## Requirements

Before you begin, make sure you have the following installed on your computer:

- [Node.js](https://nodejs.org) (version 18 or higher)
- [Git](https://git-scm.com)
- A free Ekkoe account and API key from [ekkoe.vercel.app](https://ekkoe.vercel.app)

---

## Setup

### 1. Clone the repository

Open a terminal and run:

```bash
git clone https://github.com/DanielsProjects1/DevPulse.git
cd DevPulse/my-app
```

### 2. Install dependencies

```bash
npm install
```

This downloads all the libraries the project needs. It may take a minute.

### 3. Set up your environment variables

Create a file called `.env.local` inside the `my-app` folder. You can do this by running:

```bash
echo "EKKOE_API_KEY=your_key_here" > .env.local
```

Replace `your_key_here` with your actual Ekkoe API key. You can find your key in your Ekkoe workspace under API settings.

> ⚠️ Never share this file or commit it to GitHub. It contains your private API key.

### 4. Run the development server

```bash
npm run dev
```

### 5. Open the app

Open your browser and go to: http://localhost:3000

You should see the DevPulse dashboard. Click the stack buttons at the top to switch between React, Java, Python, and Rust.

---

## Project Structure
my-app/

├── app/

│   ├── api/              # Server-side API routes (data fetching)

│   │   ├── github/       # GitHub trending repos

│   │   ├── cves/         # Security vulnerabilities (OSV)

│   │   ├── npm/          # NPM packages

│   │   ├── maven/        # Maven releases (Ekkoe)

│   │   └── ekkoe/        # Ekkoe-powered endpoints

│   │       └── dev-news/ # Developer news headlines

│   ├── layout.tsx        # Root layout

│   └── page.tsx          # Home page

├── components/           # UI components

└── lib/                  # Shared types and utilities

---

## Data Sources

| Card | Source |
|---|---|
| Trending Repos | [GitHub API](https://docs.github.com/en/rest) |
| Recent CVEs | [OSV API](https://osv.dev) by Google |
| NPM Packages | [NPM Registry API](https://registry.npmjs.org) |
| Maven Releases | [Ekkoe](https://ekkoe.vercel.app) |
| Developer News | [Ekkoe](https://ekkoe.vercel.app) |

---

## Built With

- [Next.js](https://nextjs.org) — React framework
- [Tailwind CSS](https://tailwindcss.com) — Styling
- [Ekkoe](https://ekkoe.vercel.app) — AI-powered API platform
- [Lucide](https://lucide.dev) — Icons