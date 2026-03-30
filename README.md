# Tamayyoz Teacher Portal - Prototype 🚀

A premium, neubrutalist teacher portal built with **React**, **Vite**, **Tailwind CSS**, and **Motion**.

## Features Implemented:
- **Authentication Flow**: Welcome screen, Login, Forgot Password (with simulated SMS verification).
- **Onboarding System**: 5-step registration process for teachers.
- **Rich Dashboard**:
  - **Analytics**: Sales performance charts (Recharts) and KPI cards.
  - **Course Management**: List view, Course creation, and Curriculum builder.
  - **Digital Library**: Centralized shared resource management.
  - **Wallet & Earnings**: Financial overview and withdrawal history.
  - **Student Directory**: Student progress tracking and directory.
- **Mobile Responsive**: Fully responsive design for mobile and desktop.

## Project Structure:
- `src/App.tsx`: Main routing and authentication screen logic.
- `src/components/TeacherDashboard.tsx`: Main dashboard view and its sub-modules.
- `src/components/Onboarding.tsx`: Multi-step registration flow.
- `src/components/Common.tsx`: Reusable neubrutalist UI components (Button, Input, Select).
- `src/types.ts`: Shared TypeScript interfaces.

## How to Run:
If you have Node.js and npm installed, run:
```bash
npm install
npm run dev
```

## 🤖 AI & Development (Spec-Kit)
This project follows a strict design system and technical strategy defined in the [`.spec-kit/`](file:///.spec-kit/) directory.
**Any AI assistant working on this project MUST first read the following files:**
1.  [`.spec-kit/speckit.constitution.md`](file:///.spec-kit/speckit.constitution.md): The core design and architectural rules.
2.  [`.spec-kit/speckit.tasks.md`](file:///.spec-kit/speckit.tasks.md): The current progress and pending tasks.
3.  [`.spec-kit/speckit.plan.md`](file:///.spec-kit/speckit.plan.md): The technical strategy and framework usage.

