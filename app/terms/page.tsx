import { PolicyLayout } from "@/components/layout/PolicyLayout";

export default function TermsOfServicePage() {
  const toc = [
    { id: "platform-nature", title: "1. Nature of Platform Services" },
    { id: "account-eligibility", title: "2. Account Registration & Eligibility" },
    { id: "scholars-book-rules", title: "3. The Scholar's Book Register Rules" },
    { id: "fee-payments", title: "4. Secure Payments & Processing" },
    { id: "cancellations", title: "5. Session Rescheduling & Cancellations" },
    { id: "limitation-liability", title: "6. Limitation of Liability" },
  ];

  return (
    <PolicyLayout
      title="Terms of Service"
      subtitle="Standard Platform Terms Governing Parents, Students, and Verified Educators"
      toc={toc}
    >
      <section id="platform-nature" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          1. Nature of Platform Services
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          <em>DRAFT - to be reviewed by a qualified lawyer before launch.</em> Scholar&apos;s Book is a verified technology intermediary that facilitates structured connections between parents, students, and accredited academic tutors across India. All tuition cycles are organized into 12-session digital milestones tracked in the proprietary Scholar&apos;s Book register.
        </p>
      </section>

      <section id="account-eligibility" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          2. Account Registration &amp; Eligibility
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Parents registering on behalf of minors represent and warrant that they possess legal authority to consent on behalf of the child. Tutors represent that all degree certificates, Aadhaar records, and police non-involvement documents submitted are bona fide and unaltered.
        </p>
      </section>

      <section id="scholars-book-rules" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          3. The Scholar&apos;s Book Register Rules
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Both tutor and parent agree to abide by the digital Scholar&apos;s Book as the authoritative record of academic attendance and progress. Tutors must log topics and notes within 12 hours of session conclusion. Parents are requested to review and sign off within 48 hours.
        </p>
      </section>

      <section id="fee-payments" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          4. Secure Payments &amp; Processing
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          All financial transactions are processed securely through the platform. Direct cash settlements outside the platform are prohibited and nullify platform verification safeguards and refund policies.
        </p>
      </section>

      <section id="cancellations" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          5. Session Rescheduling &amp; Cancellations
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Either party may request a reschedule with at least 12 hours advance notice. Cancellations with less than 2 hours notice without medical or emergency grounds may be subject to a nominal platform rescheduling fee.
        </p>
      </section>

      <section id="limitation-liability" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          6. Limitation of Liability
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          While Scholar&apos;s Book conducts exhaustive identity, police, and qualification checks, the platform acts as an intermediary under Section 79 of the Information Technology Act, 2000.
        </p>
      </section>
    </PolicyLayout>
  );
}
