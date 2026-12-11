import { z } from "zod";

// --- STUDENT REGISTRATION SCHEMAS ---

export const studentStep1Schema = z.object({
  parentName: z.string().min(2, "Parent or guardian name is required"),
  parentPhone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[0-9+ -]{10,14}$/, "Please enter a valid phone number"),
  whatsappSameAsPhone: z.boolean().default(true),
  alternatePhone: z.string().optional(),
  parentMinorConsent: z.boolean().refine((val) => val === true, {
    message: "Parental consent is mandatory for student tuition services under the DPDP Act",
  }),
  studentName: z.string().min(2, "Student full name is required"),
  gender: z.enum(["male", "female", "other"], {
    message: "Please select student gender",
  }),
  classGrade: z.string().min(1, "Please select academic class"),
  subjects: z.array(z.string()).min(1, "Please select at least one subject"),
  board: z.enum(["CBSE", "ICSE", "State", "Other"], {
    message: "Please select curriculum board",
  }),
  medium: z.enum(["English", "Hindi", "Bilingual", "Other"], {
    message: "Please select medium of instruction",
  }),
  fullAddress: z.string().min(10, "Please provide complete residential address"),
  googleMapsUrl: z.string().optional(),
  referralCode: z.string().optional(),
});

export const studentStep2Schema = z.object({
  modes: z.array(z.string()).min(1, "Select at least one preferred mode of tuition"),
  budgetMin: z.number().min(300, "Minimum budget must be at least ₹300"),
  budgetMax: z.number().min(500, "Maximum budget must be greater than minimum"),
  budgetType: z.enum(["per_hour", "per_month"]).default("per_hour"),
  tutorPreferences: z.array(z.string()).default([]),
  tutorGenderPreference: z.enum(["male", "female", "either"]),
  urgency: z.enum(["immediately", "next_month", "next_session"]),
});

export const studentStep3Schema = z.object({
  agreeRefundableDemoFee: z.boolean().refine((val) => val === true, {
    message: "You must acknowledge the refundable demo booking terms",
  }),
  preferredDemoTimeSlot: z.string().min(1, "Please select a preferred time slot"),
  preferredDemoDate: z.string().min(1, "Please select a preferred date"),
  specialRequests: z.string().optional(),
});

// Full combined student schema
export const studentRegistrationSchema = studentStep1Schema
  .merge(studentStep2Schema)
  .merge(studentStep3Schema);

// --- TUTOR REGISTRATION SCHEMAS ---

export const tutorStep1Schema = z.object({
  name: z.string().min(2, "Full legal name is required"),
  gender: z.enum(["male", "female", "other"]),
  dob: z.string().min(1, "Date of birth is required"),
  phone: z.string().min(10, "Valid 10-digit mobile number is required"),
  whatsappSameAsPhone: z.boolean().default(true),
  alternatePhone: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(10, "Residential address is required for verification"),
  googleMapsUrl: z.string().optional(),
  medium: z.array(z.string()).min(1, "Select at least one medium of instruction"),
  referralCode: z.string().optional(),
});

export const tutorStep2KycSchema = z.object({
  aadhaarNumber: z
    .string()
    .min(12, "Aadhaar must be 12 digits")
    .max(16, "Aadhaar number invalid"),
  panNumber: z
    .string()
    .length(10, "PAN must be exactly 10 alphanumeric characters")
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i, "Invalid Indian PAN format"),
  upiVpa: z.string().min(3, "Valid UPI VPA is required for instant payouts"),
  bankName: z.string().min(2, "Bank name is required"),
  branchName: z.string().min(2, "Branch name is required"),
  accountNumber: z.string().min(9, "Bank account number must be at least 9 digits"),
  ifscCode: z
    .string()
    .length(11, "IFSC must be 11 characters")
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/i, "Invalid Indian IFSC format"),
  policeVerificationUploaded: z.boolean().refine((val) => val === true, {
    message: "Police verification clearance document is required",
  }),
});

export const tutorStep3QualificationSchema = z.object({
  tenthPercentage: z.number().min(35).max(100, "Percentage must be between 35 and 100"),
  twelfthPercentage: z.number().min(35).max(100, "Percentage must be between 35 and 100"),
  highestDegree: z.string().min(2, "Degree name is required"),
  institution: z.string().min(2, "Institution or University name is required"),
  graduationPercentage: z.number().min(35).max(100, "Percentage must be between 35 and 100"),
  yearOfPassing: z.number().min(1970).max(2027),
});

export const tutorStep4TeachingSchema = z.object({
  genderPreference: z.enum(["male", "female", "either"]),
  subjects: z.array(z.string()).min(1, "Select at least one subject you teach"),
  classes: z.array(z.string()).min(1, "Select at least one class grade"),
  boards: z.array(z.string()).min(1, "Select at least one curriculum board"),
  budgetMin: z.number().min(300),
  budgetMax: z.number().min(500),
  modes: z.array(z.string()).min(1, "Select at least one teaching mode"),
  workingLocalities: z.array(z.string()).min(1, "Specify at least one working area"),
  smallGroupBand1Min: z.number().default(2000),
  smallGroupBand1Max: z.number().default(3500),
  smallGroupBand2Min: z.number().default(3500),
  smallGroupBand2Max: z.number().default(5500),
  smallGroupBand3Min: z.number().default(5500),
  smallGroupBand3Max: z.number().default(8500),
});

export const tutorStep5AgreementSchema = z.object({
  agreeAnnualFeeRefundable: z.boolean().refine((val) => val === true, {
    message: "You must acknowledge the refundable annual registration policy",
  }),
  agreeCodeOfConduct: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Educator Code of Conduct",
  }),
});

// --- AUTH SCHEMAS ---

export const sendOtpSchema = z.object({
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit mobile number")
    .regex(/^[0-9]{10}$/, "Only 10-digit Indian numbers allowed"),
});

export const verifyOtpSchema = z.object({
  otp: z.string().length(6, "OTP must be exactly 6 digits"),
});

export const emailLoginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// --- SUPPORT QUERY SCHEMA ---

export const supportQuerySchema = z.object({
  subject: z.string().min(4, "Subject is required"),
  category: z.enum(["session_dispute", "payment_query", "reschedule", "syllabus_concern", "general"]),
  message: z.string().min(15, "Please describe your query in detail"),
});
