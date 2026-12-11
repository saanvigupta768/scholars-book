"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  FileText,
  Search,
  CheckCircle,
  XCircle,
  Lock,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useMockSession } from "@/lib/context/MockSessionContext";
import { adminService, PendingKycApplicant } from "@/lib/services/adminService";
import { PaymentHoldQuery, AdminAuditLog } from "@/lib/types";
import { formatTutorDisplayName, formatStudentDisplayName } from "@/lib/utils/displayCopy";

export default function AdminDashboardPage() {
  const { role, loginAs } = useMockSession();

  const [twoFactorPin, setTwoFactorPin] = useState("");
  const [twoFactorPassed, setTwoFactorPassed] = useState(role === "admin");
  const [twoFactorError, setTwoFactorError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<"kyc" | "payments" | "users" | "audit" | "reports">("kyc");

  const [metrics, setMetrics] = useState({
    totalStudents: 1420,
    verifiedTutors: 684,
    activeTuitions: 912,
    escrowFundsHeld: 4850000,
    totalSessionsTracked: 10944,
    pendingKycCount: 2,
    activePaymentHolds: 1,
  });

  const [kycQueue, setKycQueue] = useState<PendingKycApplicant[]>([]);
  const [paymentQueries, setPaymentQueries] = useState<PaymentHoldQuery[]>([]);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>([]);
  const [userSearchTerm, setUserSearchTerm] = useState("");
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  useEffect(() => {
    if (role === "admin") {
      setTwoFactorPassed(true);
    }
  }, [role]);

  useEffect(() => {
    if (twoFactorPassed) {
      loadAdminData();
    }
  }, [twoFactorPassed]);

  const loadAdminData = async () => {
    const [m, k, p, a] = await Promise.all([
      adminService.getMetrics(),
      adminService.getKycQueue(),
      adminService.getPaymentQueries(),
      adminService.getAuditLogs(),
    ]);
    setMetrics(m);
    setKycQueue(k);
    setPaymentQueries(p);
    setAuditLogs(a);
  };

  const handle2FASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (twoFactorPin === "9999" || twoFactorPin.length === 4) {
      loginAs("admin");
      setTwoFactorPassed(true);
      setTwoFactorError(null);
    } else {
      setTwoFactorError("Invalid PIN. Enter 9999 for mock compliance access.");
    }
  };

  const handleApproveKyc = async (tutorId: string) => {
    await adminService.approveKyc(tutorId);
    setActionNotice(`Accreditation approved for ${tutorId}`);
    setTimeout(() => setActionNotice(null), 2500);
    loadAdminData();
  };

  const handleRejectKyc = async (tutorId: string) => {
    await adminService.rejectKyc(tutorId, "Documents failed police verification criteria");
    setActionNotice(`Accreditation rejected for ${tutorId}`);
    setTimeout(() => setActionNotice(null), 2500);
    loadAdminData();
  };

  const handleResolvePayment = async (queryId: string, action: "RELEASED" | "REFUNDED") => {
    await adminService.resolvePaymentQuery(queryId, action);
    setActionNotice(`Query ${queryId} marked as ${action}`);
    setTimeout(() => setActionNotice(null), 2500);
    loadAdminData();
  };

  if (!twoFactorPassed) {
    return (
      <div className="min-h-screen pt-28 pb-16 px-4 flex items-center justify-center radial-lavender-hero">
        <div className="max-w-md w-full">
          <Card variant="mocha" padding="lg" className="text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-lavender/15 text-lavender flex items-center justify-center mx-auto border border-platinum/35">
              <Lock className="w-8 h-8 text-lavender stroke-[2]" />
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-lavender text-mocha-ink font-medium">
                Admin Area Restricted
              </span>
              <h1 className="headline-chunky text-2xl sm:text-3xl text-platinum mt-3 mb-1">
                2FA Required
              </h1>
              <p className="text-xs text-platinum/85">
                Administrator console is role-guarded. Enter your 4-digit security PIN to proceed.
              </p>
            </div>

            <form onSubmit={handle2FASubmit} className="space-y-4 text-left">
              <Input
                label="Security Officer PIN"
                theme="mocha"
                type="password"
                maxLength={4}
                placeholder="••••"
                value={twoFactorPin}
                onChange={(e) => setTwoFactorPin(e.target.value)}
                helperText="Phase 1 Demo PIN: 9999"
                required
              />

              {twoFactorError && (
                <p className="text-xs text-lavender font-mono underline">{twoFactorError}</p>
              )}

              <Button
                variant="lavender"
                type="submit"
                className="w-full py-3"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Authenticate Session
              </Button>
            </form>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => {
                  setTwoFactorPin("9999");
                  loginAs("admin");
                  setTwoFactorPassed(true);
                }}
                className="text-xs font-mono text-lavender hover:underline focus-on-mocha"
              >
                One-Click Quick Admin Bypass (9999)
              </button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-4xl mocha-surface metallic-border-frame flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-lavender text-mocha-ink font-medium flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-mocha-ink" />
              Administrator &amp; Compliance Console [Demo]
            </span>
            <span className="font-mono text-xs text-platinum/85">
              Actor: <strong className="text-lavender">admin_super (Adm001)</strong>
            </span>
          </div>

          <h1 className="headline-chunky text-2xl sm:text-3xl text-platinum">
            Platform Operations &amp; Verification
          </h1>

          <p className="text-xs sm:text-sm text-platinum/85">
            Monitor statutory compliance, police verification queues, and payment hold/release resolutions.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={loadAdminData}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Refresh Feed
          </Button>
        </div>
      </div>

      {actionNotice && (
        <div className="p-3.5 rounded-2xl mocha-surface text-lavender text-xs font-mono text-center">
          ✓ {actionNotice}
        </div>
      )}

      {/* KPI Overview Metrics Cards (Labelled [Demo]) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-3xl mocha-surface space-y-1">
          <span className="font-mono text-[10px] uppercase text-platinum/80 block">
            Verified Tutors [Demo]
          </span>
          <div className="font-display text-2xl text-platinum">
            {metrics.verifiedTutors}
          </div>
          <span className="text-[10px] font-mono text-lavender">100% KYC Approved</span>
        </div>

        <div className="p-4 rounded-3xl mocha-surface space-y-1">
          <span className="font-mono text-[10px] uppercase text-platinum/80 block">
            Active Tuitions [Demo]
          </span>
          <div className="font-display text-2xl text-platinum">
            {metrics.activeTuitions}
          </div>
          <span className="text-[10px] font-mono text-lavender">12-Class Cycles</span>
        </div>

        <div className="p-4 rounded-3xl mocha-surface space-y-1">
          <span className="font-mono text-[10px] uppercase text-platinum/80 block">
            Payments Held [Demo]
          </span>
          <div className="font-display text-2xl text-platinum">
            ₹{(metrics.escrowFundsHeld / 100000).toFixed(1)}L
          </div>
          <span className="text-[10px] font-mono text-lavender">Secure Payments</span>
        </div>

        <div className="p-4 rounded-3xl mocha-surface space-y-1">
          <span className="font-mono text-[10px] uppercase text-platinum/80 block">
            Sessions Logged [Demo]
          </span>
          <div className="font-display text-2xl text-platinum">
            {metrics.totalSessionsTracked.toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-platinum/85">Scholar&apos;s Book</span>
        </div>

        <div className="p-4 rounded-3xl mocha-surface space-y-1">
          <span className="font-mono text-[10px] uppercase text-platinum/80 block">
            Pending KYC [Demo]
          </span>
          <div className="font-display text-2xl text-lavender">
            {metrics.pendingKycCount}
          </div>
          <span className="text-[10px] font-mono text-platinum/85">Awaiting Inspection</span>
        </div>

        <div className="p-4 rounded-3xl mocha-surface space-y-1">
          <span className="font-mono text-[10px] uppercase text-platinum/80 block">
            Payment Holds [Demo]
          </span>
          <div className="font-display text-2xl text-lavender">
            {metrics.activePaymentHolds}
          </div>
          <span className="text-[10px] font-mono text-platinum/85">Dispute Desk</span>
        </div>
      </div>

      {/* Admin Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-3xl mocha-surface">
        <button
          type="button"
          onClick={() => setActiveTab("kyc")}
          className={`px-4 py-2 rounded-2xl text-xs font-mono uppercase tracking-wider transition-all focus-on-mocha ${
            activeTab === "kyc"
              ? "bg-platinum text-mocha-ink font-medium shadow-sm"
              : "text-platinum/90 hover:text-lavender"
          }`}
        >
          KYC Verification Queue ({kycQueue.filter((k) => k.status === "PENDING").length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("payments")}
          className={`px-4 py-2 rounded-2xl text-xs font-mono uppercase tracking-wider transition-all focus-on-mocha ${
            activeTab === "payments"
              ? "bg-platinum text-mocha-ink font-medium shadow-sm"
              : "text-platinum/90 hover:text-lavender"
          }`}
        >
          Hold / Release Queries ({paymentQueries.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("users")}
          className={`px-4 py-2 rounded-2xl text-xs font-mono uppercase tracking-wider transition-all focus-on-mocha ${
            activeTab === "users"
              ? "bg-platinum text-mocha-ink font-medium shadow-sm"
              : "text-platinum/90 hover:text-lavender"
          }`}
        >
          User Registry &amp; Directory
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("audit")}
          className={`px-4 py-2 rounded-2xl text-xs font-mono uppercase tracking-wider transition-all focus-on-mocha ${
            activeTab === "audit"
              ? "bg-platinum text-mocha-ink font-medium shadow-sm"
              : "text-platinum/90 hover:text-lavender"
          }`}
        >
          Immutable Audit Logs
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reports")}
          className={`px-4 py-2 rounded-2xl text-xs font-mono uppercase tracking-wider transition-all focus-on-mocha ${
            activeTab === "reports"
              ? "bg-platinum text-mocha-ink font-medium shadow-sm"
              : "text-platinum/90 hover:text-lavender"
          }`}
        >
          Analytics Reports
        </button>
      </div>

      {/* TAB 1: KYC VERIFICATION QUEUE */}
      {activeTab === "kyc" && (
        <Card variant="platinum" padding="lg" tilt={false}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-mocha/15 mb-6 gap-2">
            <div>
              <h2 className="font-display text-2xl text-mocha-ink">
                Tutor Accreditation Queue
              </h2>
              <p className="text-xs text-mocha-shade">
                Inspect masked government IDs, police clearance letters, and university credentials.
              </p>
            </div>
            <span className="font-mono text-xs text-mocha-ink font-medium">
              Masking Active: Sensitive Identifiers Concealed
            </span>
          </div>

          <div className="space-y-4">
            {kycQueue.map((item) => (
              <div
                key={item.tutorId}
                className="p-5 rounded-3xl bg-platinum-highlight border border-mocha/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-mocha-ink text-lg">
                      {formatTutorDisplayName(item.name)}
                    </span>
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-platinum border border-mocha/20 text-mocha-ink font-medium">
                      ID: {item.tutorId}
                    </span>
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink border border-mocha/20 font-medium">
                      {item.status}
                    </span>
                  </div>

                  <p className="text-xs text-mocha-shade">
                    {item.highestDegree} • {item.institution} • Contact: {item.phone}
                  </p>

                  <div className="flex flex-wrap gap-2 text-[11px] font-mono text-mocha-ink pt-1">
                    <span className="px-2.5 py-1 rounded-xl bg-platinum border border-mocha/20">
                      Aadhaar: <strong>{item.aadhaarMasked}</strong>
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-platinum border border-mocha/20">
                      PAN: <strong>{item.panMasked}</strong>
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-lavender/75 text-mocha-ink border border-mocha/20 flex items-center gap-1">
                      <FileText className="w-3 h-3" /> PCC: {item.policeVerificationFile}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {item.status === "PENDING" ? (
                    <>
                      <Button
                        variant="lavender"
                        size="sm"
                        onClick={() => handleApproveKyc(item.tutorId)}
                        leftIcon={<CheckCircle className="w-3.5 h-3.5" />}
                      >
                        Approve KYC
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleRejectKyc(item.tutorId)}
                        leftIcon={<XCircle className="w-3.5 h-3.5" />}
                      >
                        Reject
                      </Button>
                    </>
                  ) : (
                    <span className="font-mono text-xs text-mocha-ink font-medium">
                      Action Recorded
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* TAB 2: HOLD / RELEASE PAYMENT QUERIES */}
      {activeTab === "payments" && (
        <Card variant="platinum" padding="lg" tilt={false}>
          <div className="flex items-center justify-between pb-4 border-b border-mocha/15 mb-6">
            <div>
              <h2 className="font-display text-2xl text-mocha-ink">
                Payment Hold &amp; Release Queries
              </h2>
              <p className="text-xs text-mocha-shade">
                Payment dispute resolution table for timetable changes, refunds, and milestone holds.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-mocha/20 bg-platinum-highlight/70">
            <table className="w-full text-left text-xs">
              <thead className="bg-lavender/65 text-mocha-ink font-mono uppercase text-[11px] border-b border-mocha/20">
                <tr>
                  <th className="p-3.5">Query ID</th>
                  <th className="p-3.5">Tuition ID</th>
                  <th className="p-3.5">Parties Involved</th>
                  <th className="p-3.5">Amount</th>
                  <th className="p-3.5">Dispute Reason</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mocha/15">
                {paymentQueries.map((q) => (
                  <tr key={q.id} className="hover:bg-lavender/30 transition-colors">
                    <td className="p-3.5 font-mono font-medium text-mocha-ink">{q.id}</td>
                    <td className="p-3.5 font-mono text-mocha-ink">{q.tuitionId}</td>
                    <td className="p-3.5">
                      <div className="font-medium text-mocha-ink">{formatStudentDisplayName(q.studentName)}</div>
                      <div className="text-[10px] text-mocha-shade">Tutor: {formatTutorDisplayName(q.tutorName)}</div>
                    </td>
                    <td className="p-3.5 font-mono font-medium text-mocha-ink">
                      ₹{q.amount.toLocaleString("en-IN")}
                    </td>
                    <td className="p-3.5 text-mocha-shade max-w-[240px]">
                      {q.reason}
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink border border-mocha/20 font-medium">
                        {q.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right whitespace-nowrap">
                      {q.status === "HOLD" ? (
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleResolvePayment(q.id, "RELEASED")}
                            className="px-3 py-1 rounded-full metallic-cta-btn font-mono text-[11px] focus-on-platinum"
                          >
                            Release
                          </button>
                          <button
                            type="button"
                            onClick={() => handleResolvePayment(q.id, "REFUNDED")}
                            className="px-3 py-1 rounded-full bg-mocha-deep text-platinum font-mono text-[11px] hover:bg-mocha-ink focus-on-platinum"
                          >
                            Refund
                          </button>
                        </div>
                      ) : (
                        <span className="font-mono text-[11px] text-mocha-ink font-medium">
                          Resolved
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 3: USER REGISTRY */}
      {activeTab === "users" && (
        <Card variant="platinum" padding="lg" tilt={false}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-mocha/15 gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl text-mocha-ink">
                Platform User Registry
              </h2>
              <p className="text-xs text-mocha-shade">
                Search and audit active parent accounts and accredited tutors.
              </p>
            </div>

            <div className="w-full sm:w-72">
              <Input
                placeholder="Search by ID or name..."
                leftIcon={<Search className="w-4 h-4" />}
                value={userSearchTerm}
                onChange={(e) => setUserSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-3xl bg-platinum-highlight border border-mocha/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase font-medium text-mocha-shade">
                  Student Account [Demo]
                </span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink font-medium">
                  Enrolled
                </span>
              </div>
              <h3 className="font-display text-mocha-ink text-base">
                Learner A. (Parent: Guardian A.)
              </h3>
              <p className="text-xs text-mocha-shade">
                Student ID: <strong>Ro2512Sh_</strong> • Class XII (CBSE) • Demo Locality
              </p>
              <div className="text-[11px] font-mono text-mocha-ink pt-1 border-t border-mocha/15 flex justify-between">
                <span>Active Tuitions: 1</span>
                <span>DPDP Consent: Granted</span>
              </div>
            </div>

            <div className="p-4 rounded-3xl bg-platinum-highlight border border-mocha/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase font-medium text-mocha-shade">
                  Faculty Account [Demo]
                </span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink font-medium">
                  Verified Shield
                </span>
              </div>
              <h3 className="font-display text-mocha-ink text-base">
                Mentor A. (Demo Tutor)
              </h3>
              <p className="text-xs text-mocha-shade">
                Tutor ID: <strong>He0111ya</strong> • M.Sc. Applied Physics • Working Radius A
              </p>
              <div className="text-[11px] font-mono text-mocha-ink pt-1 border-t border-mocha/15 flex justify-between">
                <span>Active Batches: 1 Home + 1 Batch</span>
                <span>Annual Fee: Paid (Refundable)</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* TAB 4: IMMUTABLE AUDIT LOG */}
      {activeTab === "audit" && (
        <Card variant="platinum" padding="lg" tilt={false}>
          <div className="flex items-center justify-between pb-4 border-b border-mocha/15 mb-6">
            <div>
              <h2 className="font-display text-2xl text-mocha-ink">
                Platform Compliance Audit Trail
              </h2>
              <p className="text-xs text-mocha-shade">
                Chronological immutable event ledger of verification and financial disbursements.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono"
              >
                <div>
                  <span className="text-mocha-shade">[{log.timestamp}]</span>{" "}
                  <strong className="text-mocha-ink">{log.actor}</strong>:{" "}
                  <span className="text-mocha-ink font-medium">{log.action}</span> on{" "}
                  <span className="underline">{log.targetId}</span>
                </div>
                <div className="text-[11px] text-mocha-shade sm:text-right max-w-sm">
                  {log.details}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* TAB 5: REPORTS PLACEHOLDER */}
      {activeTab === "reports" && (
        <Card variant="platinum" padding="lg" tilt={false} className="text-center py-12 space-y-4">
          <FileText className="w-12 h-12 text-mocha-ink mx-auto" />
          <h2 className="font-display text-2xl text-mocha-ink">
            Operational Analytics &amp; Reports (Phase 2)
          </h2>
          <p className="text-xs sm:text-sm text-mocha-shade max-w-md mx-auto leading-relaxed">
            Automated compliance reports, GST tax invoices for tutor payouts, and board-level syllabus completion analytics will be generated in Phase 2 with Supabase server functions.
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender text-mocha-ink font-mono text-xs font-medium border border-mocha/20">
            Mock Placeholder Module
          </div>
        </Card>
      )}
    </div>
  );
}
