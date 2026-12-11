// MOCK: Admin Compliance, KYC Verification & Dispute Audit Service
import { KycStatus, PaymentHoldQuery, AdminAuditLog } from "@/lib/types";

export interface PendingKycApplicant {
  tutorId: string;
  name: string;
  email: string;
  phone: string;
  highestDegree: string;
  institution: string;
  aadhaarMasked: string;
  panMasked: string;
  policeVerificationFile: string;
  submittedAt: string;
  status: KycStatus;
}

const inMemoryKycQueue: PendingKycApplicant[] = [
  {
    tutorId: "He0111ya",
    name: "Dr. Hemant Yadav",
    email: "hemant.yadav.tutor@example.com",
    phone: "+91 98111 22334",
    highestDegree: "Ph.D. Applied Physics",
    institution: "IIT Delhi",
    aadhaarMasked: "XXXX-XXXX-8921",
    panMasked: "XXXXX4910K",
    policeVerificationFile: "Delhi_Police_PCC_Yadav_2026.pdf",
    submittedAt: "2026-11-10",
    status: "APPROVED",
  },
  {
    tutorId: "An0412sh",
    name: "Ananya Sharma",
    email: "ananya.sharma.math@example.com",
    phone: "+91 98711 00223",
    highestDegree: "M.Sc. Pure Mathematics",
    institution: "St. Stephen's College, DU",
    aadhaarMasked: "XXXX-XXXX-3342",
    panMasked: "XXXXX8812M",
    policeVerificationFile: "Police_Clearance_Ananya_Nov26.pdf",
    submittedAt: "2026-11-18",
    status: "PENDING",
  },
  {
    tutorId: "Vi0815ku",
    name: "Vikram Kumar",
    email: "vikram.k.chem@example.com",
    phone: "+91 98990 11445",
    highestDegree: "M.Tech Chemical Engg",
    institution: "BITS Pilani",
    aadhaarMasked: "XXXX-XXXX-9912",
    panMasked: "XXXXX2045P",
    policeVerificationFile: "Verification_Letter_VKumar.pdf",
    submittedAt: "2026-11-19",
    status: "PENDING",
  },
];

const inMemoryPaymentQueries: PaymentHoldQuery[] = [
  {
    id: "HOLD-104",
    tuitionId: "He0111ya-Ro2512Sh_",
    studentName: "Rohan Sharma",
    tutorName: "Dr. Hemant Yadav",
    amount: 1500,
    reason: "Parent rescheduled Session 12; temporary hold during syllabus date change.",
    status: "HOLD",
    createdAt: "2026-11-17",
  },
  {
    id: "HOLD-098",
    tuitionId: "An0412sh-Pr1120Gu_",
    studentName: "Priya Gupta",
    tutorName: "Ananya Sharma",
    amount: 2400,
    reason: "Demo class fee escrow release query under routine audit.",
    status: "RELEASED",
    createdAt: "2026-11-15",
  },
];

const inMemoryAuditLogs: AdminAuditLog[] = [
  {
    id: "AUD-901",
    timestamp: "2026-11-20 14:32:00",
    actor: "compliance_officer_1",
    action: "KYC_APPROVED",
    targetId: "He0111ya",
    details: "Verified Delhi Police PCC and IIT Delhi Ph.D. transcript.",
  },
  {
    id: "AUD-902",
    timestamp: "2026-11-19 11:15:22",
    actor: "finance_escrow_desk",
    action: "PAYMENT_RELEASED",
    targetId: "HOLD-098",
    details: "Released ₹2,400 to tutor wallet following parent confirmation.",
  },
  {
    id: "AUD-903",
    timestamp: "2026-11-18 09:40:10",
    actor: "system_cron",
    action: "WEEKLY_TEST_DISPATCHED",
    targetId: "WT-03",
    details: "Dispatched CBSE Class 12 Physics Current Electricity test.",
  },
];

export const adminService = {
  // MOCK: Overview Platform Metrics
  async getMetrics() {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return {
      totalStudents: 1420,
      verifiedTutors: 684,
      activeTuitions: 912,
      escrowFundsHeld: 4850000,
      totalSessionsTracked: 10944,
      pendingKycCount: inMemoryKycQueue.filter((k) => k.status === "PENDING").length,
      activePaymentHolds: inMemoryPaymentQueries.filter((p) => p.status === "HOLD").length,
    };
  },

  // MOCK: Get KYC Queue
  async getKycQueue(): Promise<PendingKycApplicant[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return inMemoryKycQueue;
  },

  // MOCK: Approve KYC
  async approveKyc(tutorId: string): Promise<{ success: boolean }> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const item = inMemoryKycQueue.find((k) => k.tutorId === tutorId);
    if (item) {
      item.status = "APPROVED";
      inMemoryAuditLogs.unshift({
        id: `AUD-${Date.now().toString().slice(-3)}`,
        timestamp: new Date().toISOString().replace("T", " ").slice(0, 19),
        actor: "admin_super",
        action: "KYC_APPROVED",
        targetId: tutorId,
        details: `Approved verification documents for ${item.name}`,
      });
    }
    return { success: true };
  },

  // MOCK: Reject KYC
  async rejectKyc(tutorId: string, reason: string): Promise<{ success: boolean }> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const item = inMemoryKycQueue.find((k) => k.tutorId === tutorId);
    if (item) {
      item.status = "REJECTED";
      inMemoryAuditLogs.unshift({
        id: `AUD-${Date.now().toString().slice(-3)}`,
        timestamp: new Date().toISOString().replace("T", " ").slice(0, 19),
        actor: "admin_super",
        action: "KYC_REJECTED",
        targetId: tutorId,
        details: `Rejected with remarks: ${reason}`,
      });
    }
    return { success: true };
  },

  // MOCK: Get Payment Hold / Release Queries
  async getPaymentQueries(): Promise<PaymentHoldQuery[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return inMemoryPaymentQueries;
  },

  // MOCK: Resolve Payment Query (Release or Refund)
  async resolvePaymentQuery(
    queryId: string,
    action: "RELEASED" | "REFUNDED"
  ): Promise<{ success: boolean }> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const query = inMemoryPaymentQueries.find((q) => q.id === queryId);
    if (query) {
      query.status = action;
      inMemoryAuditLogs.unshift({
        id: `AUD-${Date.now().toString().slice(-3)}`,
        timestamp: new Date().toISOString().replace("T", " ").slice(0, 19),
        actor: "admin_super",
        action: `PAYMENT_${action}`,
        targetId: queryId,
        details: `${action === "RELEASED" ? "Released funds to tutor wallet" : "Refunded deposit to student source"} for tuition ${query.tuitionId}`,
      });
    }
    return { success: true };
  },

  // MOCK: Get Audit Logs
  async getAuditLogs(): Promise<AdminAuditLog[]> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return inMemoryAuditLogs;
  },
};
