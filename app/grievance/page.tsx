"use client";

import React, { useState } from "react";
import { PolicyLayout } from "@/components/layout/PolicyLayout";
import { Award, CheckCircle2, Send } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

export default function GrievanceRedressalPage() {
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nature, setNature] = useState("data_privacy");
  const [statement, setStatement] = useState("");

  const toc = [
    { id: "statutory-mandate", title: "1. Statutory Mandate & Scope" },
    { id: "officer-details", title: "2. Grievance Officer Details" },
    { id: "escalation-procedure", title: "3. Escalation & Timelines (72 Hours)" },
    { id: "redressal-form", title: "4. Official Redressal Submission Form" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `GR-${Math.floor(10000 + Math.random() * 90000)}`;
    setTicketId(id);
    setSubmitted(true);
  };

  return (
    <PolicyLayout
      title="Grievance Redressal Mechanism"
      subtitle="Statutory Compliance Under Information Technology Act, 2000 & DPDP Act, 2023"
      toc={toc}
    >
      <section id="statutory-mandate" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          1. Statutory Mandate &amp; Scope
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          <em>DRAFT - to be reviewed by a qualified lawyer before launch.</em> Pursuant to Rule 3(2) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 and Section 13 of the Digital Personal Data Protection Act, 2023, Scholar&apos;s Book has appointed a designated Grievance Officer to address user complaints and data privacy disputes.
        </p>
      </section>

      <section id="officer-details" className="space-y-4">
        <h2 className="font-display text-2xl text-mocha-ink">
          2. Grievance Officer Details (Placeholder)
        </h2>

        <div className="p-5 rounded-3xl bg-platinum-highlight border border-mocha/20 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-mocha-ink font-mono font-medium uppercase text-[11px]">
            <Award className="w-4 h-4" /> Designated Grievance &amp; Compliance Officer [Placeholder]
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-mocha-ink">
            <div>
              <span className="text-mocha-shade block font-mono text-[10px]">Officer Name:</span>
              <strong>Grievance Officer Placeholder (To Be Appointed)</strong>
            </div>
            <div>
              <span className="text-mocha-shade block font-mono text-[10px]">Email Address:</span>
              <code className="text-mocha-ink font-semibold">grievance@scholarsbook.demo</code>
            </div>
            <div>
              <span className="text-mocha-shade block font-mono text-[10px]">Registered Office:</span>
              <span>Office Address Placeholder, New Delhi, India</span>
            </div>
            <div>
              <span className="text-mocha-shade block font-mono text-[10px]">Operating Hours:</span>
              <span>Monday to Friday (10:00 AM – 06:00 PM IST)</span>
            </div>
          </div>
        </div>
      </section>

      <section id="escalation-procedure" className="space-y-3">
        <h2 className="font-display text-2xl text-mocha-ink">
          3. Escalation &amp; Resolution Timelines
        </h2>
        <p className="text-sm leading-relaxed text-mocha-shade">
          Every grievance submitted through this channel will receive an automated ticket acknowledgement within 24 hours. Under statutory requirements, complaints will be investigated and resolved within a maximum period of 72 hours from receipt.
        </p>
      </section>

      <section id="redressal-form" className="space-y-4 pt-2">
        <h2 className="font-display text-2xl text-mocha-ink">
          4. Official Redressal Submission Form
        </h2>
        <p className="text-xs text-mocha-shade">
          Please submit all pertinent details regarding session disputes, privacy concerns, or educator conduct.
        </p>

        {submitted ? (
          <div className="p-6 rounded-3xl bg-lavender/75 border border-mocha/25 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-mocha-ink mx-auto" />
            <h4 className="font-display text-xl text-mocha-ink">
              Grievance Registered (Mock)
            </h4>
            <p className="text-xs text-mocha-shade">
              Your mock grievance reference number is <strong>{ticketId}</strong>. Our compliance desk placeholder has logged your query.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStatement("");
              }}
              className="text-xs font-mono text-mocha-ink underline focus-on-platinum"
            >
              Submit another grievance
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 rounded-3xl bg-platinum-highlight border border-mocha/20 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Legal Name"
                placeholder="e.g. Guardian A. Placeholder"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="contact@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Mobile Phone Number"
                type="tel"
                placeholder="9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <Select
                label="Nature of Grievance"
                options={[
                  { value: "data_privacy", label: "DPDP Act / Personal Data Privacy Request" },
                  { value: "tutor_conduct", label: "Educator Code of Conduct Concern" },
                  { value: "financial_dispute", label: "Secure Payment Dispute / Refund Query" },
                  { value: "syllabus_breach", label: "Syllabus Non-Compliance in Scholar's Book" },
                  { value: "other", label: "Other Grievance" },
                ]}
                value={nature}
                onChange={(e) => setNature(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase font-medium text-mocha-ink block">
                Detailed Statement of Facts
              </label>
              <textarea
                rows={4}
                className="w-full p-3.5 rounded-2xl border border-mocha/25 bg-platinum-highlight text-mocha-ink text-sm focus:outline-none focus:border-mocha-ink focus:ring-2 focus:ring-mocha-ink/25 placeholder:text-mocha/60"
                placeholder="Describe dates, tuition ID, and factual circumstances..."
                value={statement}
                onChange={(e) => setStatement(e.target.value)}
                required
              />
            </div>

            <div className="pt-2 flex justify-end">
              <Button variant="lavender" size="md" type="submit" rightIcon={<Send className="w-4 h-4" />}>
                Submit Official Grievance
              </Button>
            </div>
          </form>
        )}
      </section>
    </PolicyLayout>
  );
}
