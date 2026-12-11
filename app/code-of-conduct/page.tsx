import { PolicyLayout } from "@/components/layout/PolicyLayout";

export default function CodeOfConductPage() {
  const toc = [
    { id: "core-values", title: "1. Core Pedagogical Values" },
    { id: "home-visit-rules", title: "2. Home Tutoring Decorum & Safety" },
    { id: "child-protection", title: "3. Child Protection & Zero Tolerance" },
    { id: "punctuality-logging", title: "4. Punctuality & Scholar's Book Integrity" },
    { id: "anti-solicitation", title: "5. Anti-Solicitation & Direct Payment Ban" },
    { id: "reporting-violations", title: "6. Violation Reporting & Enforcement" },
  ];

  return (
    <PolicyLayout
      title="Code of Conduct"
      subtitle="Ethical, Safety, and Professional Standards for Academic Educators and Families"
      toc={toc}
    >
      <section id="core-values" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          1. Core Pedagogical Values
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          <em>DRAFT - to be reviewed by a qualified lawyer before launch.</em> Scholar&apos;s Book is committed to cultivating a safe, dignified, and intellectually rigorous learning environment. All educators, parents, and platform staff are expected to treat one another with mutual respect.
        </p>
      </section>

      <section id="home-visit-rules" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          2. Home Tutoring Decorum &amp; Safety
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          For in-person doorstep tuitions:
        </p>
        <ul className="list-disc pl-5 text-xs text-mocha-shade space-y-1.5">
          <li>Sessions must be conducted in an open, well-lit study room or designated learning area with parent awareness.</li>
          <li>Tutors must carry their official platform digital accreditation card on their mobile device.</li>
          <li>Households agree to provide a calm, disturbance-free academic setting conducive to focused mentorship.</li>
        </ul>
      </section>

      <section id="child-protection" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          3. Child Protection &amp; Zero Tolerance
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          The platform enforces a zero-tolerance policy against any form of verbal reprimand, corporal punishment, inappropriate communication, or boundary violation with minor learners. Violations result in immediate platform blacklisting and referral to law enforcement under the POCSO Act.
        </p>
      </section>

      <section id="punctuality-logging" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          4. Punctuality &amp; Scholar&apos;s Book Integrity
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Tutors must arrive promptly for all scheduled classes. Every class duration must be honored in full (typically 60 to 90 minutes). Fabrication of session attendance or falsification of Scholar&apos;s Book log entries constitutes a material breach of conduct.
        </p>
      </section>

      <section id="anti-solicitation" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          5. Anti-Solicitation &amp; Direct Payment Ban
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          All financial disbursements must remain processed securely through the platform. Direct cash payments or off-platform solicitation between parents and educators undermine trust safeguards and are grounds for account termination.
        </p>
      </section>

      <section id="reporting-violations" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          6. Violation Reporting &amp; Enforcement
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Any party experiencing a breach of this code may submit an emergency confidential report via the student or tutor dashboard, or contact our Grievance Desk directly.
        </p>
      </section>
    </PolicyLayout>
  );
}
