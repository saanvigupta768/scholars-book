import { PolicyLayout } from "@/components/layout/PolicyLayout";

export default function TutorAgreementPage() {
  const toc = [
    { id: "independent-educator", title: "1. Independent Educator Status" },
    { id: "kyc-compliance", title: "2. KYC & Police Verification Obligations" },
    { id: "academic-standards", title: "3. Academic Rigor & Scholar's Book" },
    { id: "wallet-payouts", title: "4. Wallet Balance & Payout Mechanics" },
    { id: "annual-fee-guarantee", title: "5. Annual Fee 100% Refund Guarantee" },
    { id: "confidentiality", title: "6. Minor Safety & Confidentiality" },
  ];

  return (
    <PolicyLayout
      title="Tutor Service Agreement"
      subtitle="Comprehensive Educator Terms Governing Platform Accreditation and Home Visits"
      toc={toc}
    >
      <section id="independent-educator" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          1. Independent Educator Status
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          <em>DRAFT - to be reviewed by a qualified lawyer before launch.</em> Educators listed on Scholar&apos;s Book operate as independent professional educators. Tutors retain total autonomy over their tuition rates, working localities, and mode of teaching.
        </p>
      </section>

      <section id="kyc-compliance" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          2. KYC &amp; Police Verification Obligations
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          To maintain listing status, educators must maintain verified Aadhaar, PAN, and local police non-involvement clearance certificates. Any change in residential address or criminal proceedings must be reported to the platform compliance officer within 48 hours.
        </p>
      </section>

      <section id="academic-standards" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          3. Academic Rigor &amp; Scholar&apos;s Book Logging
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Educators covenant to adhere to the prescribed curriculum syllabus (CBSE, ICSE, or State board). Every delivered lesson must be faithfully recorded in the 12-session Scholar&apos;s Book logbook with chapters taught, homework assigned, and pedagogical observations.
        </p>
      </section>

      <section id="wallet-payouts" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          4. Wallet Balance &amp; Payout Mechanics
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Course fee payouts are credited systematically to the educator&apos;s in-app digital wallet upon milestone completion. Tutors may initiate withdrawals to their registered bank account or UPI handle with zero unreasonable holding periods.
        </p>
      </section>

      <section id="annual-fee-guarantee" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          5. Annual Registration Fee 100% Refund Guarantee
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          In consideration of educator onboarding costs, an annual fee of ₹999 [Demo] is paid upon registration. If Scholar&apos;s Book fails to provide verified student tuition opportunities within the active term, 100% of this fee is refunded upon request.
        </p>
      </section>

      <section id="confidentiality" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          6. Minor Safety &amp; Confidentiality
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Tutors must maintain the highest standards of decorum and professional boundaries during home visits. Student addresses and contact numbers must remain strictly confidential and may not be shared with third parties under any circumstances.
        </p>
      </section>
    </PolicyLayout>
  );
}
