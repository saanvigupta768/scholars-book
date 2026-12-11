"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  Star,
  CheckCircle2,
  FileSpreadsheet,
  HelpCircle,
  ShieldCheck,
  Send,
  Check,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { tuitionService } from "@/lib/services/tuitionService";
import { TuitionAgreement, ScholarBookSession } from "@/lib/types";
import { formatTutorDisplayName, formatStudentDisplayName } from "@/lib/utils/displayCopy";

export default function StudentDashboardPage() {
  const [tuition, setTuition] = useState<TuitionAgreement | null>(null);
  const [loading, setLoading] = useState(true);
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [supportSubject, setSupportSubject] = useState("");
  const [supportCategory, setSupportCategory] = useState("session_dispute");
  const [supportMsg, setSupportMsg] = useState("");
  const [supportSubmitted, setSupportSubmitted] = useState(false);
  const [selectedSession, setSelectedSession] = useState<ScholarBookSession | null>(null);
  const [parentSignOffComments, setParentSignOffComments] = useState("");
  const [signOffSuccess, setSignOffSuccess] = useState(false);

  useEffect(() => {
    loadTuitionData();
  }, []);

  const loadTuitionData = async () => {
    setLoading(true);
    const data = await tuitionService.getTuition("He0111ya-Ro2512Sh_");
    setTuition(data);
    setLoading(false);
  };

  const handleSignOffSession = async (sessionNumber: number) => {
    if (!tuition) return;
    await tuitionService.parentSignOffSession(tuition.tuitionId, sessionNumber, parentSignOffComments);
    setSignOffSuccess(true);
    setTimeout(() => {
      setSignOffSuccess(false);
      setSelectedSession(null);
      loadTuitionData();
    }, 1200);
  };

  const handleSendSupportQuery = (e: React.FormEvent) => {
    e.preventDefault();
    setSupportSubmitted(true);
    setTimeout(() => {
      setSupportSubmitted(false);
      setSupportModalOpen(false);
      setSupportSubject("");
      setSupportMsg("");
    }, 1500);
  };

  if (loading || !tuition) {
    return (
      <div className="min-h-screen pt-32 pb-16 px-4 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-platinum/40 border-t-lavender rounded-full animate-spin" />
          <span className="font-mono text-xs text-lavender uppercase tracking-wider">
            Loading Student Register...
          </span>
        </div>
      </div>
    );
  }

  const displayTutor = formatTutorDisplayName(tuition.tutorName);
  const displayStudent = formatStudentDisplayName(tuition.studentName);

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Profile Banner */}
      <div className="p-6 sm:p-8 rounded-4xl mocha-surface metallic-border-frame flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="lavender">Parent &amp; Student Portal [Demo]</Badge>
            <span className="font-mono text-xs text-platinum/85">
              Student ID: <strong className="text-lavender">{tuition.studentId}</strong>
            </span>
          </div>

          <h1 className="headline-chunky text-2xl sm:text-3xl text-platinum">
            {displayStudent}
          </h1>

          <p className="text-xs sm:text-sm text-platinum/85">
            Parent / Guardian: <strong>Guardian A. (Demo)</strong> • {tuition.grade} • Demo Locality, New Delhi
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSupportModalOpen(true)}
            leftIcon={<HelpCircle className="w-4 h-4 text-lavender" />}
          >
            Support &amp; Dispute Query
          </Button>

          <Link href="/#how-it-works" className="focus-on-mocha rounded-full">
            <Button variant="secondary" size="sm">
              Tuition Terms
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <Card variant="platinum" padding="lg" tilt={false}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-mocha/15 gap-4 mb-5">
              <div>
                <span className="font-mono text-[10px] uppercase text-mocha-shade tracking-wider block">
                  Active Tuition Agreement [Demo]
                </span>
                <h2 className="font-display text-xl sm:text-2xl text-mocha-ink">
                  Tuition ID: {tuition.tuitionId}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-lavender text-mocha-ink font-medium border border-mocha/20 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-mocha" />
                  Active Progress
                </span>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-mocha text-platinum font-medium">
                  Class 11 of 12 Logged
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20">
                <span className="font-mono text-[10px] uppercase text-mocha-shade block">Assigned Faculty:</span>
                <span className="font-display text-mocha-ink text-base">{displayTutor}</span>
                <span className="text-[11px] font-mono text-mocha-shade block mt-0.5">✓ Police &amp; KYC Verified [Demo]</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20">
                <span className="font-mono text-[10px] uppercase text-mocha-shade block">Subjects Covered:</span>
                <span className="font-display text-mocha-ink text-base">{tuition.subject}</span>
                <span className="text-[11px] font-mono text-mocha-shade block mt-0.5">CBSE Senior Secondary</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20">
                <span className="font-mono text-[10px] uppercase text-mocha-shade block">Learning Mode:</span>
                <span className="font-display text-mocha-ink text-base">Student Home Visit</span>
                <span className="text-[11px] font-mono text-mocha-shade block mt-0.5">3 Classes / Week</span>
              </div>
            </div>

            <div className="p-4 rounded-3xl bg-lavender/70 border border-mocha/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-mocha text-lavender flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5 text-lavender" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-mocha-shade font-medium block">
                    Upcoming Class (Session 12 of 12):
                  </span>
                  <div className="font-display text-mocha-ink text-base">
                    Moving Coil Galvanometer &amp; Term Review
                  </div>
                  <div className="text-xs font-mono text-mocha-shade flex items-center gap-2 mt-0.5">
                    <span>Date: 22 Nov 2026</span>
                    <span>•</span>
                    <span>05:00 PM – 06:30 PM</span>
                  </div>
                </div>
              </div>

              <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-platinum-highlight text-mocha-ink font-medium border border-mocha/20 shadow-sm">
                Home Visit Confirmed
              </span>
            </div>
          </Card>
        </div>

        {/* Right Column: Secure Payments & Weekly Test Status */}
        <div className="lg:col-span-4 space-y-6">
          <Card variant="platinum" padding="md">
            <div className="flex items-center justify-between pb-3 border-b border-mocha/15 mb-3">
              <span className="font-mono text-xs uppercase font-medium text-mocha-ink">
                Secure Payments Status [Demo]
              </span>
              <ShieldCheck className="w-4 h-4 text-mocha-ink" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-mocha-shade">Cycle Fee Deposited:</span>
                <span className="font-mono font-medium text-mocha-ink">₹18,000</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-mocha-shade">Refundable Demo Fee:</span>
                <span className="font-mono font-medium text-mocha-ink">₹199 Adjusted</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-mocha-shade">Milestones Released:</span>
                <span className="font-mono font-medium text-mocha-ink">10 of 12 classes</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-mocha/15">
                <span className="font-medium text-mocha-ink">Remaining Balance Held:</span>
                <span className="font-mono font-medium text-mocha-ink">₹3,000</span>
              </div>
            </div>

            <p className="text-[11px] text-mocha-shade mt-3 font-mono leading-tight">
              Payments are processed securely through the platform following parent sign-off in Scholar&apos;s Book.
            </p>
          </Card>

          <Card variant="platinum" padding="md">
            <div className="flex items-center justify-between pb-3 border-b border-mocha/15 mb-3">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-mocha-ink" />
                <span className="font-mono text-xs uppercase font-medium text-mocha-ink">
                  Weekly Test Diagnostic (1%)
                </span>
              </div>
              <Badge variant="lavender">Active</Badge>
            </div>

            <p className="text-xs text-mocha-shade mb-3">
              Weekly diagnostic assessments mapped to CBSE syllabus.
            </p>

            <div className="space-y-2">
              {tuition.weeklyTests.map((t) => (
                <div
                  key={t.testId}
                  className="p-2.5 rounded-2xl bg-platinum-highlight border border-mocha/20 text-xs flex items-center justify-between"
                >
                  <div>
                    <div className="font-medium text-mocha-ink">{t.chapter}</div>
                    <div className="text-[10px] text-mocha-shade font-mono">Date: {t.date}</div>
                  </div>
                  <div className="text-right">
                    {t.status === "graded" ? (
                      <span className="font-mono font-medium text-mocha-ink">
                        {t.scoredMarks} / {t.maxMarks}
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] text-mocha-shade font-medium">
                        Upcoming
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* THE SCHOLAR'S BOOK SESSIONS 1-12 TABLE */}
      <Card variant="platinum" padding="lg" tilt={false}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-mocha/15 gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-mocha text-lavender flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-lavender" />
            </div>
            <div>
              <h2 className="font-display text-2xl text-mocha-ink">
                The Scholar&apos;s Book — 12 Session Register
              </h2>
              <p className="text-xs text-mocha-shade">
                Inspect topics covered, tutor observations, and record parental sign-offs.
              </p>
            </div>
          </div>

          <div className="text-xs font-mono text-mocha-ink bg-lavender/75 px-3 py-1.5 rounded-full border border-mocha/20">
            10 / 12 Sessions Parent Verified [Demo]
          </div>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-mocha/20 bg-platinum-highlight/70">
          <table className="w-full text-left text-xs">
            <thead className="bg-lavender/65 text-mocha-ink font-mono uppercase text-[11px] border-b border-mocha/20">
              <tr>
                <th className="p-3.5">#</th>
                <th className="p-3.5">Date &amp; Time</th>
                <th className="p-3.5">Curriculum Topic</th>
                <th className="p-3.5">Tutor Pedagogical Remarks</th>
                <th className="p-3.5">Rating</th>
                <th className="p-3.5 text-right">Parent Sign-Off</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mocha/15">
              {tuition.sessions.map((sess) => (
                <tr key={sess.sessionNumber} className="hover:bg-lavender/30 transition-colors">
                  <td className="p-3.5 font-mono font-medium text-mocha-ink">
                    #{sess.sessionNumber}
                  </td>
                  <td className="p-3.5 whitespace-nowrap">
                    <div className="font-mono text-mocha-ink font-medium">{sess.date}</div>
                    <div className="text-[10px] text-mocha-shade font-mono">
                      {sess.startTime} – {sess.endTime}
                    </div>
                  </td>
                  <td className="p-3.5 font-medium text-mocha-ink max-w-[200px]">
                    {sess.topic}
                  </td>
                  <td className="p-3.5 text-mocha-shade italic max-w-[260px]">
                    &ldquo;{sess.tutorRemarks}&rdquo;
                  </td>
                  <td className="p-3.5 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < sess.rating ? "fill-mocha text-mocha" : "text-mocha/25"
                          }`}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="p-3.5 text-right whitespace-nowrap">
                    {sess.parentSignOff ? (
                      <span className="inline-flex items-center gap-1 text-mocha-ink font-mono text-[11px] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Confirmed
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedSession(sess)}
                        className="px-3 py-1 rounded-full metallic-cta-btn font-mono text-[11px] focus-on-platinum"
                      >
                        Sign Off Now
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* MODAL: Parent Sign-off */}
      {selectedSession && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedSession(null)}
          title={`Sign Off on Session #${selectedSession.sessionNumber}`}
          description={`Verify that the lesson on "${selectedSession.topic}" was conducted satisfactorily.`}
        >
          {signOffSuccess ? (
            <div className="p-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-mocha-ink mx-auto" />
              <h4 className="font-display text-xl text-mocha-ink">
                Session Signed Off
              </h4>
              <p className="text-xs text-mocha-shade">
                Milestone recorded in the Scholar&apos;s Book register.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20 text-xs space-y-1 text-mocha-ink">
                <div><strong>Tutor:</strong> {displayTutor}</div>
                <div><strong>Date &amp; Time:</strong> {selectedSession.date} • {selectedSession.startTime} – {selectedSession.endTime}</div>
                <div><strong>Tutor Notes:</strong> <em>&ldquo;{selectedSession.tutorRemarks}&rdquo;</em></div>
              </div>

              <Input
                label="Parent Feedback or Remarks (Optional)"
                placeholder="e.g. Student felt confident with formula derivations."
                value={parentSignOffComments}
                onChange={(e) => setParentSignOffComments(e.target.value)}
              />

              <div className="pt-2 flex justify-end gap-2">
                <Button variant="outline-dark" size="sm" onClick={() => setSelectedSession(null)}>
                  Cancel
                </Button>
                <Button
                  variant="lavender"
                  size="sm"
                  onClick={() => handleSignOffSession(selectedSession.sessionNumber)}
                  rightIcon={<Check className="w-4 h-4" />}
                >
                  Confirm &amp; Sign Off
                </Button>
              </div>
            </div>
          )}
        </Modal>
      )}

      {/* MODAL: Support & Dispute Form */}
      <Modal
        isOpen={supportModalOpen}
        onClose={() => setSupportModalOpen(false)}
        title="Submit Support or Tuition Query"
        description="Our academic compliance desk resolves timetable, syllabus, or payment queries."
      >
        {supportSubmitted ? (
          <div className="p-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-mocha-ink mx-auto" />
            <h4 className="font-display text-xl text-mocha-ink">
              Query Registered (Mock)
            </h4>
            <p className="text-xs text-mocha-shade">
              Ticket #SQ-2026-89 assigned. Compliance desk notified.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSendSupportQuery} className="space-y-4">
            <Select
              label="Query Category"
              options={[
                { value: "session_dispute", label: "Session Timing / Attendance Dispute" },
                { value: "payment_query", label: "Secure Payment or Refund Query" },
                { value: "reschedule", label: "Reschedule Request" },
                { value: "syllabus_concern", label: "Syllabus Progress Review" },
                { value: "general", label: "General Inquiry" },
              ]}
              value={supportCategory}
              onChange={(e) => setSupportCategory(e.target.value)}
            />

            <Input
              label="Subject"
              placeholder="e.g. Rescheduling Session 12 due to school exams"
              value={supportSubject}
              onChange={(e) => setSupportSubject(e.target.value)}
              required
            />

            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase font-medium text-mocha-ink block">
                Detailed Message
              </label>
              <textarea
                rows={4}
                className="w-full p-3.5 rounded-2xl border border-mocha/25 bg-platinum-highlight text-mocha-ink text-sm focus:outline-none focus:border-mocha-ink focus:ring-2 focus:ring-mocha-ink/25"
                placeholder="Provide details for our academic officer..."
                value={supportMsg}
                onChange={(e) => setSupportMsg(e.target.value)}
                required
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button variant="outline-dark" size="sm" type="button" onClick={() => setSupportModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="lavender" size="sm" type="submit" rightIcon={<Send className="w-4 h-4" />}>
                Submit Query
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
