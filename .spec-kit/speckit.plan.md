# speckit.plan - Technical Strategy (Balanced Modern)

## Architecture
- **Framework**: Vite + React 19 + TypeScript.
- **Styling**: Tailwind CSS v4 (Native Theme).
- **Library**: shadcn/ui (Modified to 1px borders).

## Structure
- `src/components/ui/`: Atomic UI components (Card, Button, Input, etc.).
- `src/components/Dashboard/`: Layout and page sections.
- `src/index.css`: Design tokens and global theme.

## Deployment & Build
- **Build Tool**: Vite.
- **Router**: standard React routing (main dashboard vs onboarding).
- **Icons**: Lucide React.
- **State Management**: React `useState` / `useEffect` for current dashboard logic.
