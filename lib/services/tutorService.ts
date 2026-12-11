// MOCK: Tutor & KYC Service
import { TutorProfile } from "@/lib/types";
import { generateTutorID } from "./idService";

/**
 * Masking utilities to guarantee sensitive identity data is never exposed in the UI
 */
export function maskAadhaar(aadhaar: string): string {
  const clean = aadhaar.replace(/\D/g, "");
  if (clean.length < 4) return "XXXX-XXXX-XXXX";
  const last4 = clean.slice(-4);
  return `XXXX-XXXX-${last4}`;
}

export function maskPan(pan: string): string {
  const clean = pan.trim().toUpperCase();
  if (clean.length < 4) return "XXXXX0000X";
  const last4 = clean.slice(-4);
  return `XXXXX${last4}`;
}

export function maskAccount(account: string): string {
  const clean = account.replace(/\D/g, "");
  if (clean.length < 4) return "XXXXXX0000";
  const last4 = clean.slice(-4);
  return `XXXXXX${last4}`;
}

// MOCK: In-memory store for registered tutors
const inMemoryTutors: Map<string, TutorProfile> = new Map([
  [
    "He0111ya",
    {
      tutorId: "He0111ya",
      name: "Dr. Hemant Yadav",
      gender: "male",
      dob: "1991-08-14",
      phone: "+91 98111 22334",
      whatsappSameAsPhone: true,
      alternatePhone: "+91 98111 22335",
      email: "hemant.yadav.tutor@example.com",
      address: "Pocket 2, Sector B, Vasant Kunj, New Delhi - 110070",
      googleMapsUrl: "https://maps.google.com/?q=Vasant+Kunj+New+Delhi",
      medium: ["English", "Hindi"],
      referralCode: "FACULTY2026",
      kyc: {
        aadhaarMasked: "XXXX-XXXX-8921",
        panMasked: "XXXXX4910K",
        policeVerificationFileUploaded: true,
        policeVerificationFileName: "Delhi_Police_PCC_Yadav_2026.pdf",
        payout: {
          upiVpa: "hemant.yadav@okhdfcbank",
          bankName: "HDFC Bank",
          branchName: "Vasant Vihar Branch",
          accountNumberMasked: "XXXXXX4512",
          ifscCode: "HDFC0001204",
        },
        status: "APPROVED",
      },
      qualifications: {
        tenthPercentage: 94.2,
        twelfthPercentage: 96.0,
        highestDegree: "Ph.D. Applied Physics",
        graduationPercentage: 88.5,
        institution: "Indian Institute of Technology Delhi (IIT-D)",
        yearOfPassing: 2017,
      },
      teachingPreferences: {
        genderPreference: "either",
        subjects: ["Physics", "Mathematics"],
        classes: ["Class XI", "Class XII", "NEET/JEE Foundation"],
        boards: ["CBSE", "ICSE"],
        budgetMin: 1200,
        budgetMax: 2000,
        modes: ["student_home", "tutor_home", "online", "small_batch"],
        workingLocalities: ["Vasant Kunj", "Safdarjung Enclave", "Hauz Khas", "Chanakyapuri"],
        smallGroupBands: {
          band1_upTo3: { min: 2500, max: 3500 },
          band2_4to6: { min: 4000, max: 6000 },
          band3_7to10: { min: 6500, max: 9000 },
        },
      },
      annualFeePaid: true,
      rating: 4.96,
      totalSessionsCompleted: 48,
      createdAt: "2026-09-15T09:00:00.000Z",
    },
  ],
]);

// MOCK: Temporary in-memory draft (not stored in localStorage)
let tutorDraftCache: Partial<TutorProfile> = {};

export const tutorService = {
  // MOCK: Save in-memory temporary draft
  async saveDraft(data: Partial<TutorProfile>): Promise<{ success: boolean }> {
    tutorDraftCache = { ...tutorDraftCache, ...data };
    return { success: true };
  },

  // MOCK: Get current in-memory draft
  getDraft(): Partial<TutorProfile> {
    return tutorDraftCache;
  },

  // MOCK: Clear draft
  clearDraft(): void {
    tutorDraftCache = {};
  },

  // MOCK: Submit final registration
  async submitRegistration(data: Omit<TutorProfile, "tutorId" | "createdAt" | "rating" | "totalSessionsCompleted">): Promise<{
    success: boolean;
    tutorId: string;
    profile: TutorProfile;
  }> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const tutorId = generateTutorID(data.name || "Tutor");
    const newProfile: TutorProfile = {
      ...data,
      tutorId,
      rating: 5.0,
      totalSessionsCompleted: 0,
      createdAt: new Date().toISOString(),
    };

    inMemoryTutors.set(tutorId, newProfile);
    tutorDraftCache = {}; // clear draft

    return {
      success: true,
      tutorId,
      profile: newProfile,
    };
  },

  // MOCK: Get tutor profile
  async getProfile(tutorId: string): Promise<TutorProfile | null> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return inMemoryTutors.get(tutorId) || inMemoryTutors.get("He0111ya") || null;
  },

  // MOCK: List all tutors (for admin and directory)
  async getAllTutors(): Promise<TutorProfile[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return Array.from(inMemoryTutors.values());
  },
};
