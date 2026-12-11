import { PolicyLayout } from "@/components/layout/PolicyLayout";

export default function RefundCancellationPage() {
  const toc = [
    { id: "demo-refund", title: "1. 100% Refundable Demo Class Policy" },
    { id: "secure-tuition-fees", title: "2. Secure Tuition Fee Handling" },
    { id: "tutor-annual-refund", title: "3. Tutor Annual Fee Refund Policy" },
    { id: "weekly-test-refund", title: "4. Weekly Diagnostic Test (1%) Policy" },
    { id: "refund-timeline", title: "5. Processing Timelines & Bank Mode" },
    { id: "disputes", title: "6. Resolution of Disputed Milestones" },
  ];

  return (
    <PolicyLayout
      title="Refund &amp; Cancellation Policy"
      subtitle="Terms Governing Demo Bookings, Tuition Fees, and Educator Registrations"
      toc={toc}
    >
      <section id="demo-refund" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          1. 100% Refundable Demo Class Policy
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          <em>DRAFT - to be reviewed by a qualified lawyer before launch.</em> Scholar&apos;s Book operates on a zero-risk principle for trial evaluations. When a family books an initial demo session, the booking fee (typically ₹199 [Demo]) is processed securely through the platform.
        </p>
        <div className="p-4 rounded-2xl bg-lavender/70 border border-mocha/20 text-xs text-mocha-ink leading-relaxed">
          <strong>Full Refund Guarantee:</strong> If the parent or student determines that the matched educator is not a mutual pedagogical fit for any reason, 100% of the demo booking deposit is refunded to the original payment source with zero deduction.
        </div>
      </section>

      <section id="secure-tuition-fees" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          2. Secure Tuition Fee Handling
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          For regular 12-session academic cycles, tuition fees are processed securely through the platform. Payouts are transferred to the educator&apos;s digital wallet for sessions that have been conducted and verified by parental sign-off in the Scholar&apos;s Book register. Unconsumed class credits are fully refundable upon notice.
        </p>
      </section>

      <section id="tutor-annual-refund" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          3. Tutor Annual Fee Refund Policy (Zero Tuition Guarantee)
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Educators pay a nominal annual onboarding and verification fee (₹999/year [Demo]) to cover state police non-involvement processing and credential audits.
        </p>
        <div className="p-4 rounded-2xl bg-lavender/70 border border-mocha/20 text-xs text-mocha-ink leading-relaxed">
          <strong>The Zero-Tuition Guarantee:</strong> If Scholar&apos;s Book fails to allocate verified tuition opportunities matching the tutor&apos;s designated subject, class, and locality parameters during the registration term, 100% of the annual registration fee is refunded directly to the tutor&apos;s bank account.
        </div>
      </section>

      <section id="weekly-test-refund" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          4. Weekly Diagnostic Test (1%) Policy
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          The optional 1% weekly test assessment fee covers question paper curation and analytical diagnostic scorecard generation. In the event a test is cancelled due to medical grounds, the test credit rolls forward to the following week.
        </p>
      </section>

      <section id="refund-timeline" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          5. Processing Timelines &amp; Bank Settlement
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Approved refunds are processed via Razorpay or direct NEFT/UPI refund rails within 3 to 5 business days, in compliance with RBI settlement standards.
        </p>
      </section>

      <section id="disputes" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          6. Resolution of Disputed Milestones
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          If a parent or tutor disputes a logged session entry, the associated milestone payout is temporarily placed on &ldquo;HOLD&rdquo; by our compliance desk until attendance timestamps and Scholar&apos;s Book notes are investigated.
        </p>
      </section>
    </PolicyLayout>
  );
}
