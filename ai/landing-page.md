# Plan: Refactor landing-custom เป็น Best Practice

## Context

`landing-custom/` ถูกสร้างโดย copy ไฟล์ทั้งหมด 12 ไฟล์จาก `landing/components/` แบบ byte-for-byte identical ทำให้เกิด code duplication อย่างหนัก Boss ต้องการสร้าง landing page สำหรับ **Brand/Product ใหม่** (ไม่ใช่ UBold template) โดยต้องการแค่ 4 sections: **Header, CTA, Features, Footer**

## สิ่งที่ต้องทำ

### Step 1: ลบ unused component files (8 ไฟล์)

ลบไฟล์ที่ไม่ได้ใช้ใน `src/app/landing-custom/components/`:

- `Contact.jsx`, `Hero.jsx`, `PricingPlans.jsx`, `ServiceCard.jsx`
- `Services.jsx`, `TestimonialCard.jsx`, `Testimonials.jsx`, `types.js`

### Step 2: เขียน `page.jsx` ใหม่

เหลือแค่ 4 components: Header → CTA → Features → Footer

```jsx
// src/app/landing-custom/page.jsx
import Header from './components/Header'
import CTA from './components/CTA'
import Features from './components/Features'
import Footer from './components/Footer'

export const metadata = { title: 'Landing' }

const LandingCustom = () => (
  <div className="bg-body-secondary">
    <Header />
    <CTA />
    <Features />
    <Footer />
  </div>
)
export default LandingCustom
```

### Step 3: Rewrite `Header.jsx`

สร้างใหม่เป็น clean stub — เก็บ structure (`'use client'`, `useLayoutContext` theme toggle, Bootstrap Navbar) แต่เปลี่ยน content เป็น brand ใหม่:

- Nav items: เปลี่ยนเป็น section links ของ brand ใหม่
- Logo: ใช้ placeholder ไปก่อน
- CTA button: เปลี่ยน text/link

**ไฟล์อ้างอิง**: `src/app/landing/components/Header.jsx`, `src/context/useLayoutContext.jsx`

### Step 4: Rewrite `CTA.jsx`

Clean stub — ใช้ structure เดิม (`.section-cta`, overlay) แต่เปลี่ยน heading, description, button:

- Background image: placeholder หรือรูปใหม่
- Text content: brand ใหม่

**ไฟล์อ้างอิง**: `src/app/landing/components/CTA.jsx`

### Step 5: Rewrite `Features.jsx`

Clean stub — ใช้ Bootstrap grid layout + `.section-custom` class:

- เปลี่ยน heading, body text, illustrations
- ตัดสินใจว่าจะใช้ CountUp stats ไหม (ถ้าใช้ → `'use client'`, ไม่ใช้ → server component)

**ไฟล์อ้างอิง**: `src/app/landing/components/Features.jsx`, `src/components/client-wrapper/CountUpClient.jsx`

### Step 6: Rewrite `Footer.jsx`

Clean stub — เก็บ structure (`.section-footer`, logo, link columns, social icons, copyright):

- เปลี่ยน description, link data, social links
- ใช้ `currentYear` จาก `@/helpers`

**ไฟล์อ้างอิง**: `src/app/landing/components/Footer.jsx`, `src/helpers/index.js`

### Step 7: สร้าง `_landing-custom.scss`

สร้าง `src/assets/scss/pages/_landing-custom.scss` — ไว้ใส่ brand-specific color overrides (navbar background, footer color ฯลฯ)

### Step 8: เพิ่ม import ใน `app.scss`

เพิ่ม `@import "pages/landing-custom";` หลังบรรทัด `@import "pages/landing";` ใน `src/assets/scss/app.scss`

## โครงสร้างไฟล์สุดท้าย

```
src/app/landing-custom/
  page.jsx                  # Rewrite
  components/
    Header.jsx              # Rewrite (use client)
    CTA.jsx                 # Rewrite (server component)
    Features.jsx            # Rewrite
    Footer.jsx              # Rewrite (server component)
src/assets/scss/pages/
  _landing-custom.scss      # NEW
src/assets/scss/
  app.scss                  # MODIFY: +1 import line
```

## สิ่งที่ไม่แตะ

- `src/app/landing/` — original ไม่ยุ่งด้วย
- `src/assets/scss/pages/_landing.scss` — ใช้ร่วมกัน (class names เดียวกัน)

## Verification

1. `npm run dev` → เปิด `/landing-custom` ได้ 4 sections แสดงผลถูกต้อง
2. `/landing` → หน้าเดิมยังทำงานปกติ
3. ไม่มี console errors
4. Dark/light theme toggle ทำงานใน Header
