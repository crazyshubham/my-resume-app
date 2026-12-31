# SkillScraper

A modern Next.js application for extracting and visualizing key skills from uploaded resumes. Built with TypeScript, Tailwind CSS, shadcn/ui, and GenKit for AI-powered skill parsing.

---

## 📋 Table of Contents

1. [Demo](#-demo)  
2. [Features](#-features)  
3. [Tech Stack](#-tech-stack)  
4. [Prerequisites](#-prerequisites)  
5. [Getting Started](#-getting-started)  
   - [1. Clone the Repo](#1-clone-the-repo)  
   - [2. Install Dependencies](#2-install-dependencies)  
   - [3. Configure Environment](#3-configure-environment)  
   - [4. Run Locally](#4-run-locally)  
6. [Development with Nix](#-development-with-nix)  
7. [Building & Production](#-building--production)  
8. [Project Structure](#-project-structure)  
9. [Contributing](#-contributing)  
10. [License](#-license)  
11. [Contact](#-contact)  

---

## 🚀 Demo

Run the local demo at http://localhost:9002 after setup. No hosted demo is configured here.

## ✨ Features

- **Resume Upload**: PDF or text file upload.  
- **AI-Powered Skill Extraction**: Leverages an external API (via GenKit) to parse and extract skills.  
- **Skill Tags**: Displays parsed skills as interactive, styled chips.  
- **Clean UI**: Built with Tailwind CSS and shadcn/ui for consistent components.  
- **Responsive**: Mobile-friendly layouts and accessible design.  

---

## 🛠 Tech Stack

- **Framework**: Next.js 14+ (App Router)  
- **Styling**: Tailwind CSS + Tailwind Animations  
- **Components**: shadcn/ui (Radix + Tailwind)  
- **State & Forms**: React Hook Form + Zod Validators  
- **AI Integration**: GenKit (`@genkit-ai/next`, `@genkit-ai/googleai`)  
- **Charts**: Recharts  
- **Backend**: Next.js server actions
- **Dev Environment**: Nix (`.idx/dev.nix`)  

---

## 🔧 Prerequisites

- Node.js ≥ 20  
- npm or yarn  
- (Optional) Nix & direnv  

---

## 🏁 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/crazyshubham/my-resume-app.git
cd my-resume-app
```

### 2. Install Dependencies

Using npm:
\`\`\`bash
npm install
\`\`\`
Or with yarn:
\`\`\`bash
yarn
\`\`\`

### 3. Configure Environment

Create a \`.env.local\` at project root and add:

\`\`\`bash
GEMINI_API_KEY=replace_with_server_side_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Keep the key server-side. The extraction flow does not require Firebase.
Only submit documents you can share with Google Gemini. Use synthetic data for testing.
Supported formats are PDF, TXT, JPEG, PNG and WebP (5 MiB maximum). Export DOCX to PDF first.

### 4. Run Locally

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Run offline checks with Node.js 22:

```sh
npm run typecheck
node --import tsx --test src/ai/resume-validation.test.ts src/ai/flows/skill-extraction.test.ts
npm run build
```

Open [http://localhost:9002](http://localhost:9002) in your browser.

---

## 💻 Development with Nix

This repo includes a \`dev.nix\` for reproducible environments:

1. Install [Nix](https://nixos.org/download.html).  
2. Enter the shell:
   \`\`\`bash
   nix develop
   \`\`\`
3. \`npm install\` (or \`yarn\`) and \`npm run dev\` as usual.

---

## 📦 Building & Production

Build the optimized production bundle:

\`\`\`bash
npm run build
npm run start
\`\`\`

Consider using Vercel or Firebase Hosting for zero-config deployments.

---

## 📂 Project Structure

\`\`\`
/
├── .vscode/           # Editor settings
├── docs/              # Design blueprints, specs
├── src/
│   ├── app/           # Next.js App Router
│   ├── components/    # UI & layout components
│   ├── hooks/         # Custom React hooks
│   └── lib/           # Utility functions
├── public/            # Static assets
├── .idx/dev.nix       # Nix environment
├── next.config.ts     # Next.js settings
├── tailwind.config.ts # Tailwind CSS config
├── package.json       # Scripts & dependencies
└── README.md          # ← You are here
\`\`\`

---

## 🤝 Contributing

1. Fork the repository  
2. Create a feature branch: \`git checkout -b feat/YourFeature\`  
3. Commit your changes: \`git commit -m "feat: add YourFeature"\`  
4. Push to your branch: \`git push origin feat/YourFeature\`  
5. Open a Pull Request  

Please make sure to run linting and type checks before submitting.

---

## 📄 License

This project is licensed under the **MIT License**. See [LICENSE](./LICENSE) for details.

---

## 📬 Contact

- **Author**: Shubham Upadhyay
- **Repo**: [github.com/crazyshubham/my-resume-app](https://github.com/crazyshubham/my-resume-app)

Feel free to open issues or discussion threads for questions and feature requests. Happy coding! 🚀
