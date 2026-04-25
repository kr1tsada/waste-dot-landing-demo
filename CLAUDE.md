# CLAUDE.md — waste-dot-landing

## Project Identity

**project-id**: `waste-dot-landing`
**Purpose**: Landing page สำหรับ WasteDot — แพลตฟอร์มจัดการขยะ
**Stack**: Next.js 16 (App Router) + React 19 + Bootstrap 5.3 + SCSS + TypeScript

---

## Commands

```bash
pnpm dev        # Start dev server (Turbopack)
pnpm build      # tsc + next build
pnpm lint       # ESLint
pnpm format     # Prettier write src/**
```

> **Package manager**: pnpm เท่านั้น — ห้ามใช้ npm/bun/yarn

---

## Architecture

```
src/
├── app/
│   ├── layout.tsx              # Root layout — imports app.scss (global styles)
│   └── landing-custom/         # Landing page หลัก (route: /landing-custom)
│       ├── page.tsx
│       ├── types.ts            # Shared types (footerLinksType, socialLinksType)
│       └── components/
│           ├── Header.tsx      # Sticky navbar
│           ├── CTA.tsx         # Hero section with background image
│           ├── Features.tsx    # Alternating image/text feature rows
│           └── Footer.tsx      # Links + social icons
├── assets/
│   └── scss/
│       ├── app.scss            # Entry point — imports ทุก partial
│       ├── _variables.scss     # Bootstrap variable overrides (font, color, prefix)
│       ├── _fonts-avenir.scss  # @font-face definitions for Avenir Next
│       └── pages/
│           └── _landing.scss   # Landing-specific styles
└── helpers/                    # currentYear, appTitle, appDescription
```

**Route redirect**: `/` → `/dashboard` (next.config.ts)
**Path alias**: `@/` → `src/`

---

## Styling Conventions

- **Framework**: Bootstrap 5.3 + React Bootstrap — ใช้ Bootstrap utilities ก่อน เพิ่ม custom class ใน `_landing.scss` เมื่อจำเป็น
- **ห้ามใช้ Tailwind** หรือ inline style เกินจำเป็น
- **SCSS prefix**: `$prefix: ins-` → CSS variables จะเป็น `--ins-*` (เช่น `--ins-font-sans-serif`)
- **Dark mode**: `html[data-bs-theme="dark"]`

### Custom landing classes (\_landing.scss)
| Class | ใช้สำหรับ |
|---|---|
| `.section-custom` | Section wrapper (padding 3rem mobile / 6.5rem desktop) |
| `.section-cta` | Hero section min-height |
| `.section-footer` | Footer dark background |
| `#landing-navbar` | Sticky navbar (`.top-fixed`, `.top-hide`, `.top-scroll-up`) |
| `.feature-block-title` | Feature title — 24px / 600 / Avenir / #000 |
| `.feature-block-desc` | Feature description — 24px / 500 / Avenir / #000 |
| `.feature-image-placeholder` | Gray placeholder image 600×600 / radius 10px |

---

## Typography

**Primary font**: `Avenir Next Thai Modern` (loaded via `_fonts-avenir.scss` + `/public/fonts/*.otf`)
- Weight 100–900 ครบ
- สำหรับ heading และ body text ใน landing

**Secondary fonts**: `Avenir Next Thai Trad`, `Avenir Next LT Pro` (Condensed)

> **สำคัญ**: Heading tags (`h1`–`h6`) ต้องระบุ `font-family: 'Avenir Next Thai Modern', sans-serif` ใน SCSS class อย่าง explicit เพราะ Bootstrap CSS variable chain (`var(--ins-font-sans-serif)`) อาจ inherit ไม่ถูกต้อง

---

## Icons

- **react-icons** (`react-icons/lu` = Lucide, `react-icons/tb` = Tabler) — ใช้ใน Footer และ social links
- **lucide-react** — ใช้ใน Features component (`ChevronLeft`, `ChevronRight`)

> ห้ามผสม 2 library สำหรับ icon ชุดเดียวกัน — Features ใช้ lucide-react, ส่วนอื่นใช้ react-icons

---

## Features Component Pattern

Features.tsx ใช้ **alternating layout** — 4 items, สลับ image-left/text-right ทุกแถว:

```ts
type FeatureItem = {
  title: string
  description: string
  imagePosition: 'left' | 'right'  // ฝั่งของ image
}
```

- `imagePosition: 'right'` → text ซ้าย + ChevronRight หลัง title
- `imagePosition: 'left'` → text ขวา + ChevronLeft หน้า title + Row ใช้ `flex-row-reverse`
- Image ปัจจุบันเป็น placeholder div (`.feature-image-placeholder`) — รอ assets จริง

---

## Code Style

Prettier config (`.prettierrc.json`):
- `semi: false`, `singleQuote: true`, `printWidth: 150`, `trailingComma: all`
- JSX: `bracketSameLine: true`

ESLint: `@typescript-eslint/no-explicit-any` off, `no-unused-vars` off, `react/no-unescaped-entities` off

---

## Post-Coding Verification

ทำตามลำดับนี้ทุกครั้งหลัง coding เสร็จ:

### 1. Type Check
```bash
pnpm build          # tsc + next build (ครอบคลุมทุกไฟล์)
# หรือเร็วกว่า:
npx tsc --noEmit    # type check อย่างเดียว ไม่ build
```

### 2. Lint
```bash
pnpm lint
```
— warning ใน `app.js`/`config.js` ที่ไม่ใช่ไฟล์ที่แก้ → ข้ามได้

### 3. Format
```bash
pnpm format         # auto-fix ด้วย Prettier
```

### 4. Dev Server
```bash
pnpm dev
```
เปิด `http://localhost:3000/landing-custom` แล้วตรวจ:

| จุดตรวจ | เงื่อนไข |
|---|---|
| Font | Avenir Next Thai Modern แสดงผลถูกต้อง (ไม่ใช่ system font) |
| สี | title/desc เป็น #000 ไม่เป็นสีเทา |
| Layout | Alternating left-right ถูกฝั่ง |
| Icon | ChevronRight อยู่หลัง title ฝั่งซ้าย, ChevronLeft อยู่หน้า title ฝั่งขวา |
| Image placeholder | สี #d9d9d9, radius 10px, ขนาด min 600×600 |
| Navbar | Sticky ทำงาน, scroll up/down animate ถูก |

### 5. Responsive Check
ย่อ viewport < 768px (md breakpoint):
- Feature rows stack เป็น single column
- Image placeholder ไม่ overflow (`min-width: 100%`)
- Font size ลดเป็น 18px

---

## Memory Location

Project memory เก็บที่ `~/Codes/github.com/kr1tsada/t-oracle/ψ/memory/projects/waste-dot-landing/`
