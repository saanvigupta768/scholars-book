import { PolicyLayout } from "@/components/layout/PolicyLayout";

export default function PrivacyPolicyPage() {
  const toc = [
    { id: "dpdp-framework", title: "1. DPDP Act 2023 Statutory Framework" },
    { id: "parental-consent", title: "2. Minor Data & Parental Consent" },
    { id: "data-collected", title: "3. Categories of Data Collected" },
    { id: "purpose-processing", title: "4. Specified Purpose of Processing" },
    { id: "masking-security", title: "5. Masking of Sensitive Identifiers" },
    { id: "retention-deletion", title: "6. Data Retention & Erasure Rights" },
    { id: "grievance-contact", title: "7. Data Protection Officer Contact" },
  ];

  return (
    <PolicyLayout
      title="Privacy Policy"
      subtitle="Digital Personal Data Protection (DPDP) Act 2023 Compliance & Privacy Framework"
      toc={toc}
    >
      <section id="dpdp-framework" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          1. DPDP Act 2023 Statutory Framework
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          <em>DRAFT - to be reviewed by a qualified lawyer before launch.</em> Scholar&apos;s Book (&ldquo;Platform&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) operates as a Data Fiduciary in full compliance with the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) and the Information Technology Act, 2000. This privacy framework explains how digital personal data is gathered, processed, and safeguarded.
        </p>
      </section>

      <section id="parental-consent" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          2. Minor Data &amp; Verifiable Parental Consent
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          A significant portion of our learners are minors (under 18 years of age). Pursuant to Section 9 of the DPDP Act 2023, Scholar&apos;s Book strictly prohibits processing the digital personal data of a minor without verifiable consent from the parent or lawful guardian.
        </p>
        <ul className="list-disc pl-5 text-xs text-mocha-shade space-y-1.5">
          <li>Minor student records are mandatorily linked to a verified parent or legal guardian phone number.</li>
          <li>Direct marketing, behavioural tracking, or targeted advertising directed at minor learners is strictly prohibited on the platform.</li>
          <li>Residential addresses are never published in any public directory and are shared exclusively with the mutually matched, police-verified tutor for the purpose of doorstep tutoring visits.</li>
        </ul>
      </section>

      <section id="data-collected" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          3. Categories of Data Collected
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          We collect only such information as is strictly necessary for academic matching and compliance auditing:
        </p>
        <ul className="list-disc pl-5 text-xs text-mocha-shade space-y-1.5">
          <li><strong>Identity &amp; Contact:</strong> Parent legal name, student name, primary phone number, alternate contact, and residential address.</li>
          <li><strong>Academic Profile:</strong> Grade, curriculum board (CBSE, ICSE, State), chosen subjects, and language medium.</li>
          <li><strong>Educator Verification Data:</strong> Masked Aadhaar and PAN numbers, university degree certificates, and state police non-involvement clearance certificates.</li>
          <li><strong>Pedagogical Ledger:</strong> Timestamps, session topics, ratings, and tutor observations logged within the 12-session Scholar&apos;s Book register.</li>
        </ul>
      </section>

      <section id="purpose-processing" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          4. Specified Purpose of Processing
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Data collected is processed solely for verified educator allocation, attendance logging, syllabus monitoring, and secure payments. Personal data is never sold, leased, or monetized to third-party advertisers.
        </p>
      </section>

      <section id="masking-security" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          5. Masking of Sensitive Identifiers
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          In adherence to cybersecurity and UIDAI circulars, full Aadhaar, PAN, and Bank Account numbers are never rendered in cleartext in any user interface. All display surfaces utilize cryptographic masking (e.g., <code>XXXX-XXXX-1234</code>) to prevent accidental shoulder-surfing or identity exposure.
        </p>
      </section>

      <section id="retention-deletion" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          6. Data Retention &amp; Erasure Rights
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Data Principals have the statutory right to request summary correction, data withdrawal, or complete account erasure upon completion of all active tuition commitments, subject to retention requirements under Indian financial accounting statutes.
        </p>
      </section>

      <section id="grievance-contact" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          7. Data Protection Officer Contact
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          For any data protection concerns, parental inquiries, or withdrawal of consent, contact our designated Data Protection &amp; Grievance Redressal Desk at: <code>grievance@scholarsbook.demo</code>.
        </p>
      </section>
    </PolicyLayout>
  );
}
