# Tamayyoz Teacher Portal - Architecture & Design System

## 🚀 Tech Stack
- **Core:** React 18 (TypeScript)
- **Styling:** Tailwind CSS (Vanilla configuration)
- **Animations:** Framer Motion (motion/react)
- **Icons:** Lucide React
- **Charts:** Recharts

## 🎨 Design System (The "Tamayyoz" Style)
The project follows a **Neo-Brutalist / Modern Premium** aesthetic:
- **Primary Color:** `#FFFF00` (Electric Yellow)
- **Secondary Color:** `#000000` (Pure Black)
- **Background:** `#F8F9FA` (Soft Gray)
- **Borders:** `2px solid #000000` (Default for containers and inputs)
- **Shadows:** Hard shadows, not blurred. Example: `shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`
- **Border Radius:** 
  - Buttons/Small Cards: `16px` (`rounded-2xl`)
  - Large Containers: `40px` (`rounded-[40px]`)
  - Modals: `40px` (`rounded-[40px]`)

## 🧱 Component Patterns

### 1. Modals
All modals use `AnimatePresence` and `motion.div` for smooth entry/exit. They are placed at the global scope of the dashboard to avoid stacking context issues.
- **Animation:** `initial={{ y: 50, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1 }}`

### 2. State Management
Currently uses local React `useState` and `useEffect`. Data is handled via mock arrays (e.g., `initialSales`, `digitalLibraryResources`).

### 3. Navigation
Handled via an `activeTab` state in `TeacherDashboard.tsx`. Each tab corresponds to a conditional rendering block.

## 📂 Project Structure
- `src/components/`: Core UI components.
  - `TeacherDashboard.tsx`: The main orchestrator.
- `src/App.tsx`: App entry and high-level routing/auth logic.
- `src/assets/`: Static assets and global CSS.

## 📝 Coding Principles
1. **No Placeholders:** Every "Coming Soon" section should be replaced with a functional UI mockup.
2. **Standardized Inputs:** Use `border-2 border-black rounded-xl p-4 font-bold text-sm bg-gray-50 focus:bg-white transition-all outline-none`.
3. **Arabic Support:** Full RTL support with `dir="rtl"` and appropriate fonts.
