# GuidesDesign — Design Documentation

## Project Overview

**GuidesDesign** is a Nuxt 4 web application scaffolded with shadcn-vue, Tailwind CSS v4, and TypeScript. It follows a component-driven architecture with a centralized design token system using CSS custom properties in the OKLCH color space.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Nuxt 4 (`nuxt ^4.0.0`) |
| UI Language | Vue 3 (`vue ^3.5.13`) |
| Component Library | shadcn-vue `^2.6.2` (style: `reka-vega`) |
| Primitive Layer | Reka UI `^2.9.6` |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animation | tw-animate-css `^1.4.0` |
| Icons | Lucide Vue Next `^1.0.0` |
| Variant Utility | class-variance-authority `^0.7.1` |
| Class Merging | clsx + tailwind-merge |
| Language | TypeScript `^5.7.2` |

---

## Directory Structure

```
GuidesDesign/
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── tailwind.css       # Global styles & token definitions
│   ├── lib/
│   │   └── utils.ts               # cn() utility (clsx + twMerge)
│   ├── pages/
│   │   └── index.vue              # Root page
│   └── app.vue                    # App shell (NuxtPage router outlet)
├── server/
│   └── tsconfig.json              # Server-side TS config
├── components.json                # shadcn-vue CLI config
├── nuxt.config.ts                 # Nuxt + Vite + shadcn module config
├── tsconfig.json                  # Root TS config
└── package.json
```

### Component directories (convention from shadcn config)

| Alias | Path |
|---|---|
| `@/components` | All app components |
| `@/components/ui` | shadcn-generated UI primitives (prefix: `Ui`) |
| `@/lib` | Shared utilities |
| `@/composables` | Vue composables |

---

## Design Tokens

Tokens are defined as CSS custom properties in `app/assets/css/tailwind.css` and consumed through the `@theme inline` block, which maps them into Tailwind's utility class system.

### Typography

| Token | Value |
|---|---|
| `--font-sans` | `'Inter Variable', sans-serif` |
| `--font-heading` | Inherits `--font-sans` |

Font is loaded from Google Fonts at weight 400, 500, 600, 700.

### Radius Scale

| Token | Computed Value |
|---|---|
| `--radius` | `0.625rem` (base) |
| `--radius-sm` | `calc(var(--radius) - 4px)` → ~`0.375rem` |
| `--radius-md` | `calc(var(--radius) - 2px)` → ~`0.5rem` |
| `--radius-lg` | `var(--radius)` → `0.625rem` |
| `--radius-xl` | `calc(var(--radius) + 4px)` → ~`0.875rem` |

### Color System

Colors are expressed in **OKLCH** (`oklch(L C H)`), which provides perceptually uniform lightness and wide gamut support. The base hue is **olive/warm neutral** (`H ≈ 107`).

#### Light Mode (`:root`)

| Role | Token | OKLCH Value | ~Hex Equivalent |
|---|---|---|---|
| Background | `--background` | `oklch(1 0 0)` | `#ffffff` |
| Foreground | `--foreground` | `oklch(0.153 0.006 107.1)` | `#1c1c18` |
| Card | `--card` | `oklch(1 0 0)` | `#ffffff` |
| Card Foreground | `--card-foreground` | `oklch(0.153 0.006 107.1)` | `#1c1c18` |
| Popover | `--popover` | `oklch(1 0 0)` | `#ffffff` |
| Popover Foreground | `--popover-foreground` | `oklch(0.153 0.006 107.1)` | `#1c1c18` |
| Primary | `--primary` | `oklch(0.228 0.013 107.4)` | `#2a2a22` |
| Primary Foreground | `--primary-foreground` | `oklch(0.988 0.003 106.5)` | `#fafaf8` |
| Secondary | `--secondary` | `oklch(0.966 0.005 106.5)` | `#f5f5f2` |
| Secondary Foreground | `--secondary-foreground` | `oklch(0.228 0.013 107.4)` | `#2a2a22` |
| Muted | `--muted` | `oklch(0.966 0.005 106.5)` | `#f5f5f2` |
| Muted Foreground | `--muted-foreground` | `oklch(0.58 0.031 107.3)` | `#737368` |
| Accent | `--accent` | `oklch(0.966 0.005 106.5)` | `#f5f5f2` |
| Accent Foreground | `--accent-foreground` | `oklch(0.228 0.013 107.4)` | `#2a2a22` |
| Destructive | `--destructive` | `oklch(0.577 0.245 27.325)` | `#dc2626` |
| Border | `--border` | `oklch(0.93 0.007 106.5)` | `#ebebе7` |
| Input | `--input` | `oklch(0.93 0.007 106.5)` | `#ebebе7` |
| Ring | `--ring` | `oklch(0.737 0.021 106.9)` | `#b3b3a8` |

#### Dark Mode (`.dark`)

| Role | Token | OKLCH Value |
|---|---|---|
| Background | `--background` | `oklch(0.153 0.006 107.1)` |
| Foreground | `--foreground` | `oklch(0.988 0.003 106.5)` |
| Card | `--card` | `oklch(0.228 0.013 107.4)` |
| Primary | `--primary` | `oklch(0.93 0.007 106.5)` |
| Primary Foreground | `--primary-foreground` | `oklch(0.228 0.013 107.4)` |
| Secondary | `--secondary` | `oklch(0.286 0.016 107.4)` |
| Muted Foreground | `--muted-foreground` | `oklch(0.737 0.021 106.9)` |
| Destructive | `--destructive` | `oklch(0.704 0.191 22.216)` |
| Border | `--border` | `oklch(1 0 0 / 10%)` |
| Input | `--input` | `oklch(1 0 0 / 15%)` |

#### Chart Palette (shared Light/Dark)

| Token | OKLCH |
|---|---|
| `--chart-1` | `oklch(0.88 0.011 106.6)` — lightest |
| `--chart-2` | `oklch(0.58 0.031 107.3)` |
| `--chart-3` | `oklch(0.466 0.025 107.3)` |
| `--chart-4` | `oklch(0.394 0.023 107.4)` |
| `--chart-5` | `oklch(0.286 0.016 107.4)` — darkest |

#### Sidebar Tokens (Light)

| Token | OKLCH |
|---|---|
| `--sidebar` | `oklch(0.988 0.003 106.5)` |
| `--sidebar-foreground` | `oklch(0.153 0.006 107.1)` |
| `--sidebar-primary` | `oklch(0.228 0.013 107.4)` |
| `--sidebar-primary-foreground` | `oklch(0.988 0.003 106.5)` |
| `--sidebar-accent` | `oklch(0.966 0.005 106.5)` |
| `--sidebar-border` | `oklch(0.93 0.007 106.5)` |
| `--sidebar-ring` | `oklch(0.737 0.021 106.9)` |

> **Dark sidebar note:** The sidebar primary shifts to a blue accent in dark mode — `oklch(0.488 0.243 264.376)` — the only deliberate hue departure from the warm-neutral palette.

---

## shadcn-vue Configuration

File: `components.json`

```json
{
  "style": "reka-vega",
  "font": "inter",
  "typescript": true,
  "tailwind": {
    "baseColor": "olive",
    "cssVariables": true
  },
  "iconLibrary": "lucide",
  "rtl": false
}
```

- **Style preset:** `reka-vega` — the Reka UI-based variant of shadcn-vue
- **Base color:** `olive` — drives the warm yellow-green neutral hue across all tokens
- **Component prefix:** `Ui` (e.g. `<UiButton>`, `<UiCard>`)
- **CSS variables:** enabled — all color decisions are token-driven, not hardcoded

---

## Utility Function

`app/lib/utils.ts` exports a single `cn()` helper used throughout for conditional class composition:

```ts
import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

Use this everywhere instead of raw string concatenation for class names.

---

## Dark Mode

Dark mode is activated by the `.dark` class on any ancestor element (configured via `@custom-variant dark (&:is(.dark *))`). This means dark mode is class-driven, not media-query-driven — ideal for user-controlled theme toggles.

---

## Conventions & Notes

- All new UI components go under `app/components/ui/` and must use the `Ui` prefix.
- Avoid hardcoded color values — reference only CSS custom property tokens.
- Use `cn()` for all dynamic/conditional classname logic.
- Tailwind v4 is configured via the Vite plugin (`@tailwindcss/vite`), not a `tailwind.config.js` file.
- The project uses **Nuxt 4's `app/` directory structure**, not the legacy root-level `pages/` layout.
