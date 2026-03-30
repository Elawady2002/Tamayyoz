# speckit.constitution - Project Rules (Balanced Modern)

## Core Technologies
- **Logic**: React 19 + TypeScript.
- **Styling**: Tailwind CSS v4 (Using modern @theme approach).
- **Icons**: Lucide React.
- **Language**: Arabic (RTL support via `dir="rtl"`).

## Formatting Rules (Balanced Modern Architecture)
1.  **Borders**: All primary containers (Cards, Tables, Modals) must use **1px** borders (Utility: `border`).
2.  **Border Color**: Standard light grey `border-border` (`#e4e7ec`).
3.  **Shadows**: Use the custom **`shadow-brutal`** token: `2px 2px 0px 0px rgba(0,0,0,0.08)`. (Muted version of high-contrast brutalist shadows).
4.  **Rounded Corners**: Fixed at **12px** (`rounded-[12px]`) for almost all UI elements.
5.  **Colors**:
    - **Primary**: `#615EF0` (Purple).
    - **Header/Nav Active**: `#f6e96b` (Yellow).
    - **Logo/Success**: `#4ade80` (Green).
    - **Input Background**: `#fffdf7` (Off-white).

## Component Guidelines
- Use `@/lib/utils` for conditional classes (`cn`).
- Prefer standard `Card`, `Button`, and `Input` components from `@/components/ui/` to ensure global style synchronization.
