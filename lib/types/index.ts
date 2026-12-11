// TypeScript Interfaces for Scholar's Book (Phase 1 Frontend Data Architecture)

export type UserRole = "student" | "tutor" | "admin" | "guest";

export type BoardType = "CBSE" | "ICSE" | "State" | "Other";
export type TuitionMode = "online" | "student_home" | "tutor_home" | "institute" | "small_batch";
export type TutorGenderPreference = "male" | "female" | "either";
export type UrgencyType = "immediately" | "next_month" | "next_session";
export type MediumType = "English" | "Hindi" | "Bilingual" | "Other";

export interface StudentProfile {
  studentId: string; // Format: Ro2512Sh_
  studentName: string;
  parentName: string;
  parentPhone: string;
  whatsappSameAsPhone: boolean;
  alternatePhone?: string;
  parentMinorConsent: boolean;
  gender: "male" | "female" | "other";
  classGrade: string; // e.g. "Class 10", "Class 12"
  subjects: string[];
  board: BoardType;
  medium: MediumType;
  fullAddress: string;
  googleMapsUrl?: string;
  referralCode?: string;
  requirements: {
    mode: TuitionMode[];
    budgetMin: number;
    budgetMax: number;
    budgetType: "per_hour" | "per_month";
    tutorPreferences: string[];
    tutorGenderPreference: TutorGenderPreference;
    urgency: UrgencyType;
  };
  demoBookingStatus: "not_booked" | "pending" | "scheduled" | "completed";
  createdAt: string;
}

export type KycStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface TutorProfile {
  tutorId: string; // Format: He0111ya
  name: string;
  gender: "male" | "female" | "other";
  dob: string;
  phone: string;
  whatsappSameAsPhone: boolean;
  alternatePhone?: string;
  email: string;
  address: string;
  googleMapsUrl?: string;
  medium: MediumType[];
  referralCode?: string;
  kyc: {
    aadhaarMasked: string; // e.g. "XXXX-XXXX-4589"
    panMasked: string; // e.g. "ABCDE1234F" masked
    policeVerificationFileUploaded: boolean;
    policeVerificationFileName?: string;
    payout: {
      upiVpa: string;
      bankName: string;
      branchName: string;
      accountNumberMasked: string; // e.g. "XXXXXX7890"
      ifscCode: string;
    };
    status: KycStatus;
  };
  qualifications: {
    tenthPercentage: number;
    twelfthPercentage: number;
    highestDegree: string;
    graduationPercentage: number;
    institution: string;
    yearOfPassing: number;
  };
  teachingPreferences: {
    genderPreference: TutorGenderPreference;
    subjects: string[];
    classes: string[];
    boards: BoardType[];
    budgetMin: number;
    budgetMax: number;
    modes: TuitionMode[];
    workingLocalities: string[];
    smallGroupBands: {
      band1_upTo3: { min: number; max: number };
      band2_4to6: { min: number; max: number };
      band3_7to10: { min: number; max: number };
    };
  };
  annualFeePaid: boolean;
  rating: number; // e.g. 4.95
  totalSessionsCompleted: number;
  createdAt: string;
}

export interface ScholarBookSession {
  sessionNumber: number; // 1 to 12
  date: string;
  startTime: string;
  endTime: string;
  topic: string;
  tutorRemarks: string;
  rating: number; // 1 to 5
  parentSignOff: boolean;
  parentComments?: string;
  status: "scheduled" | "completed" | "cancelled";
}

export interface WeeklyTestAssessment {
  testId: string;
  testNumber: number;
  date: string;
  subject: string;
  chapter: string;
  maxMarks: number;
  scoredMarks?: number;
  tutorEvaluationRemarks?: string;
  status: "upcoming" | "graded";
}

export interface TuitionAgreement {
  tuitionId: string; // Format: tutorId-studentId, e.g. "He0111ya-Ro2512Sh_"
  tutorId: string;
  studentId: string;
  tutorName: string;
  studentName: string;
  subject: string;
  grade: string;
  mode: TuitionMode;
  ratePerMonth: number;
  sessionsTotal: number; // 12
  sessionsCompleted: number;
  weeklyTestOpted: boolean;
  status: "active" | "completed" | "on_hold";
  sessions: ScholarBookSession[];
  weeklyTests: WeeklyTestAssessment[];
  startDate: string;
}

export interface WalletTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: "credit" | "debit";
  status: "completed" | "pending" | "processing";
  tuitionId?: string;
}

export interface TutorWallet {
  tutorId: string;
  availableBalance: number;
  pendingClearance: number;
  lifetimeEarnings: number;
  transactions: WalletTransaction[];
}

export interface PaymentHoldQuery {
  id: string;
  tuitionId: string;
  studentName: string;
  tutorName: string;
  amount: number;
  reason: string;
  status: "HOLD" | "RELEASED" | "REFUNDED";
  createdAt: string;
}

export interface AdminAuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  targetId: string;
  details: string;
}
