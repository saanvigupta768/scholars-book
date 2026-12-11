import { PolicyLayout } from "@/components/layout/PolicyLayout";

export default function CookiePolicyPage() {
  const toc = [
    { id: "what-are-cookies", title: "1. What Are Cookies" },
    { id: "how-we-use", title: "2. How We Use Cookies" },
    { id: "types-of-cookies", title: "3. Categories of Cookies Used" },
    { id: "managing-cookies", title: "4. Managing Your Cookie Preferences" },
    { id: "third-parties", title: "5. Third-Party Integrations" },
  ];

  return (
    <PolicyLayout
      title="Cookie Policy"
      subtitle="Information on How Digital Tracking and Session Storage Are Handled"
      toc={toc}
    >
      <section id="what-are-cookies" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          1. What Are Cookies
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          <em>DRAFT - to be reviewed by a qualified lawyer before launch.</em> Cookies are small text files stored on your computer or mobile device when you browse modern websites. They enable session continuity, remember interface preferences, and guarantee authentication state security.
        </p>
      </section>

      <section id="how-we-use" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          2. How We Use Cookies
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Scholar&apos;s Book adheres to a strict data-minimization approach. In accordance with our Phase 1 architectural rules, sensitive personal information, banking details, or full Aadhaar credentials are never stored in cookies or web storage.
        </p>
      </section>

      <section id="types-of-cookies" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          3. Categories of Cookies Used
        </h2>
        <ul className="list-disc pl-5 text-xs text-mocha-shade space-y-2">
          <li><strong>Strictly Necessary:</strong> Essential for cryptographic session authentication and role verification across Student, Tutor, and Admin dashboards.</li>
          <li><strong>Functional Preferences:</strong> Remembers your chosen language medium and accessibility preferences (such as reduced-motion settings).</li>
          <li><strong>Performance &amp; Diagnostics:</strong> Anonymous diagnostic telemetry to maintain smooth 3D canvas performance and monitor latency across Indian network providers.</li>
        </ul>
      </section>

      <section id="managing-cookies" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          4. Managing Your Cookie Preferences
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          You can configure your web browser to refuse or alert you about cookies. Disabling strictly necessary cookies may impair portal authentication functionality.
        </p>
      </section>

      <section id="third-parties" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          5. Third-Party Integrations
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Phase 2 payment and map integrations (Razorpay, Google Maps) may deploy their respective secured cookies upon transaction checkout.
        </p>
      </section>
    </PolicyLayout>
  );
}
