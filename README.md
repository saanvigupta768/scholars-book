# Scholar's Book — Phase 1 (Frontend & 3D Interactive Web Platform)

> **Verified tutors. Tracked progress. Safe payments.**  
> India's premier verified home and online tutoring ecosystem connecting parents with accredited academic tutors.

---

## 1. Project Overview & Phase 1 Scope

Phase 1 delivers the complete **Frontend Architecture, Procedural 3D Storytelling, Shared UI Primitives, Multi-Step Registration Wizards, Dashboards, and Legal Policies** with an **In-Memory Mock Services Layer**.

### Hard Rules Strictly Enforced in Phase 1:
- **Zero Live Credentials:** No real Supabase, Razorpay, or SMS API keys. A clean `.env.example` is provided with empty placeholders.
- **Data Access Behind Services Layer (`/lib/services`):** All UI components consume TypeScript service interfaces. Real backend adapters can be swapped in without modifying UI components.
- **Mock Registry (`MOCKS.md`):** Every mock is annotated with `// MOCK:` and documented in `MOCKS.md`.
- **Zero Sensitive Data in Web Storage:** No passwords, full Aadhaar, PAN, or bank credentials are ever stored in `localStorage` or `sessionStorage`. All mock sessions run in memory with a dev-only role switcher (`student` | `tutor` | `admin`).
- **DPDP Act 2023 & Minor Protection:** Explicit parental consent frameworks for minor learners and data masking (`XXXX-XXXX-1234`).

---

## 2. Tech Stack

- **Framework:** Next.js 14 (App Router) + TypeScript (strict mode)
- **Styling & Tokens:** Tailwind CSS with custom dark luxury tokens:
  - Deep Charcoal background (`#0B0B0C` to `#151413`)
  - Warm Gold accents & bloom (`#D9A441`, `#F2C879`)
  - Soft Cream readable surfaces (`#F1ECE4`) with 24–32px rounded corners
  - Stone textures (`#1E1D1B`)
- **3D Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei` (100% procedural geometry and shaders; zero heavy 3D asset downloads)
- **Smooth Animation:** Lenis Smooth Scroll, GSAP, Framer Motion
- **Form Validation:** React Hook Form + Zod (reusable server/client schemas in `/lib/schemas`)
- **Icons:** `lucide-react`

---

## 3. Directory Structure

```
scholars-book/
├── app/
│   ├── (policies)/
│   │   ├── privacy/            # DPDP Act 2023 consent & policy
│   │   ├── terms/              # Terms of Service
│   │   ├── refund-cancellation/# 100% refundable demo fee terms
│   │   ├── tutor-agreement/    # 100% refundable annual tutor fee terms
│   │   ├── code-of-conduct/    # In-home decorum & POCSO guidelines
│   │   ├── cookies/            # Cookie policy
│   │   └── grievance/          # Statutory Grievance Redressal Officer
│   ├── admin/                  # Admin console (2FA mock gate, KYC queue, holds)
│   ├── dashboard/
│   │   ├── student/            # Student & Parent dashboard with 12-session register
│   │   └── tutor/              # Faculty dashboard with wallet & session logger
│   ├── login/                  # Phone OTP & email mock auth
│   ├── register/
│   │   ├── student/            # Multi-step parent/student onboarding wizard
│   │   └── tutor/              # Multi-step educator KYC & payout wizard
│   ├── signup/                 # Audience entry gateway
│   ├── error.tsx               # Luxury styled error boundary
│   ├── not-found.tsx           # Luxury styled 404 page
│   ├── layout.tsx              # Root layout with navbar, footer, grain, lenis
│   └── page.tsx                # 3D storytelling landing page
├── components/
│   ├── 3d/
│   │   ├── HeroScene.tsx       # Procedural Three.js book, orbiting ribbons, dust
│   │   └── Hero3DCanvas.tsx    # Capped dpr, Suspense, reduced-motion fallback
│   ├── common/
│   │   └── DevRoleSwitcher.tsx # Floating in-memory role switcher (Dev only)
│   ├── layout/
│   │   ├── Navbar.tsx          # Floating glass pill navbar
│   │   ├── Footer.tsx          # Comprehensive legal & trust footer
│   │   ├── PolicyLayout.tsx    # Table of contents sticky sidebar layout
│   │   └── SmoothScroll.tsx    # Lenis smooth scroll provider
│   ├── sections/
│   │   ├── HeroSection.tsx     # Dual CTAs, 3D book scene, floating cream cards
│   │   ├── HowItWorksSection.tsx # 3-step progress with gold drawing path
│   │   ├── SmartMatchingSection.tsx # 7-parameter card alignment
│   │   ├── ScholarsBookSection.tsx # Interactive 12-session digital flip book
│   │   ├── TrustAndSafetySection.tsx # 5 pillars of verification
│   │   ├── PaymentsAndWalletSection.tsx # Escrow flow, refundable demo, 1% weekly test
│   │   ├── ForTutorsSection.tsx # Earnings transparency & small group bands
│   │   └── FaqSection.tsx      # Accordion FAQs & grievance link
│   └── ui/                     # Reusable typed UI kit
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── Select.tsx
│       ├── Stepper.tsx
│       ├── Table.tsx
│       ├── Badge.tsx
│       └── Modal.tsx
├── lib/
│   ├── context/
│   │   └── MockSessionContext.tsx # In-memory session provider
│   ├── schemas/                # Zod validation schemas
│   ├── services/               # Mock data access layer (MOCKS.md)
│   │   ├── idService.ts        # Isolated ID generator (Ro2512Sh_, He0111ya)
│   │   ├── authService.ts      # Simulated OTP & email auth
│   │   ├── studentService.ts   # In-memory student profiles & draft store
│   │   ├── tutorService.ts     # In-memory tutor KYC & masking functions
│   │   ├── tuitionService.ts   # 12-session Scholar's Book ledger
│   │   ├── walletService.ts    # Tutor wallet balance & withdrawal
│   │   └── adminService.ts     # Compliance queue & payment disputes
│   └── types/                  # Strict TypeScript definitions
├── MOCKS.md                    # Registry of all mock services
├── .env.example                # Safe environment variable template
└── README.md
```

---

## 4. How to Swap Mock Services for Real Ones (Phase 2 Roadmap)

Every data interaction is encapsulated behind `/lib/services`. To connect Supabase, Razorpay, or live microservices:

1. **Database & Auth (Supabase):**
   - Create `lib/services/supabaseClient.ts` using `@supabase/supabase-js`.
   - Update `lib/services/authService.ts` to call `supabase.auth.signInWithOtp()`.
   - In `studentService.ts` and `tutorService.ts`, replace the `inMemoryStudents` and `inMemoryTutors` `Map` stores with queries:
     ```typescript
     // Example Phase 2 swap:
     const { data, error } = await supabase
       .from('students')
       .insert([payload])
       .select()
       .single();
     ```
2. **Payment Gateway (Razorpay):**
   - In `register/student` (Step 3) and `register/tutor` (Step 5), replace the placeholder payment boxes with the Razorpay Checkout SDK (`options = { key, amount, currency: "INR", order_id }`).
   - When payment succeeds, verify webhook signature server-side.
3. **Document Uploads (Supabase Storage / S3):**
   - In `register/tutor` (Step 2), replace the local file name state with a private bucket upload (`supabase.storage.from('pcc_documents').upload(...)`).
4. **UI Components Remain Untouched:**
   - Because UI components only consume `studentService.submitRegistration(...)`, `walletService.requestWithdrawal(...)`, etc., changing the service implementation requires **zero changes to UI components**.

---

## 5. Development & Verification Commands

```bash
# Navigate to project
cd scholars-book

# Install packages
npm install

# Run development server
npm run dev
# Open http://localhost:3000

# Run production build
npm run build

# Run linting check
npm run lint
```
