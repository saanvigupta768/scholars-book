# Scholar's Book — Mock Services & Demo Data Registry (Phase 1)

This document tracks all frontend mock services, in-memory stores, and simulated datasets used in Phase 1 of **Scholar's Book**. In accordance with Phase 1 architectural rules, zero real backend, database, payment, or auth calls exist. Every mock interface is defined under `/lib/services` and marked with `// MOCK:`.

---

## 1. Mock Session & Role Context (`/lib/context/MockSessionContext.tsx`)
- **`MockSessionProvider`**: In-memory user session with instantaneous role switching (`student` | `tutor` | `admin`).
- **`switchRole(role)`**: Available only in development mode via the dev switcher bar.
- **`currentSession`**: Contains active simulated profile, IDs (`Ro2512Sh_`, `He0111ya`, `Adm001`), and session tokens.

---

## 2. Authentication Mock Service (`/lib/services/authService.ts`)
- **`sendOtp(phone)`**: Returns `{ success: true, otp: "123456" }` with an artificial 600ms latency.
- **`verifyOtp(phone, otp)`**: Checks against dummy code `"123456"` (or any 6 digits in demo mode) and produces a mock JWT-like token.
- **`loginWithEmail(email, password)`**: Returns mock authenticated user with simulated role.
- **`logout()`**: Resets in-memory session.

---

## 3. ID Generation Utility (`/lib/services/idService.ts`)
- **`generateStudentID(name)`**: Generates structured format `Ro2512Sh_` (prefix letters + timestamp/random + initials).
- **`generateTutorID(name)`**: Generates structured format `He0111ya`.
- **`generateTuitionID(tutorId, studentId)`**: Creates composite Tuition ID: `tutorId-studentId`.

---

## 4. Student & Registration Mock Service (`/lib/services/studentService.ts`)
- **`saveStudentRegistrationDraft(data)`**: In-memory temporary draft store (does not persist sensitive info).
- **`submitStudentRegistration(data)`**: Validates and assigns new `Student ID`, creates student profile record.
- **`getStudentProfile(studentId)`**: Fetches simulated student details (grade, subjects, board, parent info).
- **`getEnrolledTuitions(studentId)`**: Returns tuition agreements linked to tutor profiles.

---

## 5. Tutor & KYC Mock Service (`/lib/services/tutorService.ts`)
- **`saveTutorRegistrationDraft(data)`**: In-memory temporary draft store.
- **`submitTutorRegistration(data)`**: Validates and assigns `Tutor ID` with `PENDING_VERIFICATION` status.
- **`getTutorProfile(tutorId)`**: Returns simulated tutor qualifications, rating (4.9/5.0), badges (Police verified, KYC complete).
- **`getFeaturedTutors()`**: Curated list of verified teachers for matching and directory display.
- **`maskAadhaar(num)`**: Masks identity inputs to `XXXX-XXXX-1234`.
- **`maskPan(pan)`**: Masks PAN to `XXXXX1234X`.
- **`maskAccount(acc)`**: Masks bank account numbers to `XXXXXX1234`.

---

## 6. Tuitions & Scholar's Book Mock Service (`/lib/services/tuitionService.ts`)
- **`getTuitionDetails(tuitionId)`**: Returns parent tuition agreement and terms.
- **`getScholarBookSessions(tuitionId)`**: Returns the 12-session digital ledger (dates, timings, ratings, student & tutor notes).
- **`updateSessionStatus(tuitionId, sessionNumber, status, comments, rating)`**: Updates log in-memory.
- **`getWeeklyTests(tuitionId)`**: Returns 1% weekly test assessments, scores, and dates.
- **`submitWeeklyTestScore(tuitionId, testId, score, feedback)`**: In-memory test score logging.

---

## 7. Payments & Wallet Mock Service (`/lib/services/walletService.ts`)
- **`getTutorWallet(tutorId)`**: Returns mock available balance (e.g. ₹28,400), pending clearance, and lifetime earnings.
- **`requestWithdrawal(tutorId, amount)`**: Adds a pending withdrawal transaction in-memory.
- **`getWalletTransactions(tutorId)`**: Returns simulated fee transfers, 1% weekly test allocations, and payouts.
- **`getStudentFeeStatus(studentId)`**: Returns fee schedule, refundable demo fee status (₹199 held in platform escrow).

---

## 8. Admin & Verification Mock Service (`/lib/services/adminService.ts`)
- **`getAdminOverviewMetrics()`**: Total verified tutors, active tuitions, escrow balance, weekly tests administered.
- **`getPendingKycQueue()`**: Queue of tutor applicants with masked document previews and verification badges.
- **`approveKyc(tutorId)` / `rejectKyc(tutorId, reason)`**: Updates tutor status in-memory.
- **`getPaymentQueries()`**: List of HOLD / RELEASE payment dispute queries.
- **`resolvePaymentHold(queryId, action)`**: Releases or refunds escrow in-memory.
- **`getAuditLogs()`**: Simulated immutable audit trail with timestamp, admin actor, and action type.

---

## 9. Policy & Legal Content (`/app/(policies)/*`)
- All policy documents (/privacy, /terms, /refund-cancellation, /tutor-agreement, /code-of-conduct, /cookies, /grievance) are labeled:
  `"DRAFT - to be reviewed by a qualified lawyer before launch"`.
