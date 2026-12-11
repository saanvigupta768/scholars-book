// MOCK: Student & Registration Service
import { StudentProfile } from "@/lib/types";
import { generateStudentID } from "./idService";

// MOCK: In-memory store for registered students
const inMemoryStudents: Map<string, StudentProfile> = new Map([
  [
    "Ro2512Sh_",
    {
      studentId: "Ro2512Sh_",
      studentName: "Rohan Sharma",
      parentName: "Rajesh Sharma",
      parentPhone: "+91 98765 43210",
      whatsappSameAsPhone: true,
      alternatePhone: "+91 98765 43211",
      parentMinorConsent: true,
      gender: "male",
      classGrade: "Class XII",
      subjects: ["Physics", "Mathematics"],
      board: "CBSE",
      medium: "English",
      fullAddress: "B-4/210, Safdarjung Enclave, New Delhi - 110029",
      googleMapsUrl: "https://maps.google.com/?q=Safdarjung+Enclave+New+Delhi",
      referralCode: "SCHOLAR2026",
      requirements: {
        mode: ["student_home", "online"],
        budgetMin: 1200,
        budgetMax: 1500,
        budgetType: "per_hour",
        tutorPreferences: ["Experience 5+ Years", "IIT/NIT Background", "Board Topper Coach"],
        tutorGenderPreference: "either",
        urgency: "immediately",
      },
      demoBookingStatus: "completed",
      createdAt: "2026-10-01T10:00:00.000Z",
    },
  ],
]);

// MOCK: Temporary in-memory draft (not stored in localStorage)
let studentDraftCache: Partial<StudentProfile> = {};

export const studentService = {
  // MOCK: Save in-memory temporary draft
  async saveDraft(data: Partial<StudentProfile>): Promise<{ success: boolean }> {
    studentDraftCache = { ...studentDraftCache, ...data };
    return { success: true };
  },

  // MOCK: Get current in-memory draft
  getDraft(): Partial<StudentProfile> {
    return studentDraftCache;
  },

  // MOCK: Clear draft
  clearDraft(): void {
    studentDraftCache = {};
  },

  // MOCK: Submit final registration
  async submitRegistration(data: Omit<StudentProfile, "studentId" | "createdAt" | "demoBookingStatus">): Promise<{
    success: boolean;
    studentId: string;
    profile: StudentProfile;
  }> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const studentId = generateStudentID(data.studentName || "Student");
    const newProfile: StudentProfile = {
      ...data,
      studentId,
      demoBookingStatus: "scheduled",
      createdAt: new Date().toISOString(),
    };

    inMemoryStudents.set(studentId, newProfile);
    studentDraftCache = {}; // clear draft

    return {
      success: true,
      studentId,
      profile: newProfile,
    };
  },

  // MOCK: Get student profile
  async getProfile(studentId: string): Promise<StudentProfile | null> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return inMemoryStudents.get(studentId) || inMemoryStudents.get("Ro2512Sh_") || null;
  },
};
