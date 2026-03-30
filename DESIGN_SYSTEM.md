# Tamayyoz Design System - Spec Kit Constitution (Brutalist v1)

## Overview
This document serves as the **Project Constitution**. It defines the core rules, languages, and formatting for the Tamayyoz Teacher Portal, matching the specific Figma design architecture.

## /speckit.constitution
### Core Technologies
- **Logic**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + Vanilla CSS
- **Components**: shadcn/ui v4 (New York)
- **Icons**: Lucide React

### Design Tokens (Figma Exact)
| Property | Value | Usage |
|---|---|---|
| **Primary** | `#615EF0` | Main buttons, active links, brand highlights |
| **Accent (Blue)** | `#1CB0F6` | Secondary actions, informative elements |
| **Warning (Orange)** | `#FF9600` | Alert states, pending indicators |
| **Background** | `#FFFFFF` | Main page background |
| **Card / Surface** | `#FFFFFF` | Card backgrounds |
| **Border** | `#000000` | All borders (2px width) |
| **Typography** | `Alexandria` | Headers and body text |

### Brutalist Formatting Rules
1.  **Borders**: All interactive elements (Cards, Buttons, Inputs) must have a `2px` solid black border.
2.  **Shadows**: Use the "Brutal Md" shadow: `4px 4px 0px 0px #000000`. No blur allowed.
3.  **Border Radius**: Fixed at `12px` (`0.75rem`) for cards and buttons.
4.  **Transitions**: Smooth `150ms` transitions for hover states, usually shifting the shadow or slightly changing the background.

---

## The `cn()` Utility
Every component uses the `cn()` function from `@/lib/utils`:
```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

## Component Specifications

### Buttons (`@/components/ui/button`)
Buttons must feature the 2px border and hard shadow.
```tsx
// CSS Utility used: border-2 border-black shadow-[4px_4px_0px_0px_#000000]
```

### Cards (`@/components/ui/card`)
```tsx
// Figma Spec: 
// Background: #FFFFFF
// Border: 2px solid #000000
// Shadow: 4px 4px 0px 0px #000000
```

### Typography
- **Headings**: Alexandria, Bold (700).
- **Body**: Alexandria, Regular (400).

---

## RTL Support
- Root element must have `dir="rtl"`.
- Use logical Tailwind classes (e.g., `ps-4` instead of `pl-4`).
- Ensure all Lucide icons are flipped if directionally sensitive.

