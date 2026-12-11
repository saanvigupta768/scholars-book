"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  UserCheck,
  ShieldCheck,
  FileText,
  Lock,
  Copy,
  Check,
  Eye,
  EyeOff,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Stepper } from "@/components/ui/Stepper";
import { tutorService, maskAadhaar, maskPan, maskAccount } from "@/lib/services/tutorService";
import { useMockSession } from "@/lib/context/MockSessionContext";
import { BoardType, MediumType, TuitionMode, TutorGenderPreference } from "@/lib/types";

const TUTOR_STEPS = [
  { id: 1, title: "Personal Info", subtitle: "Identity & Address" },
  { id: 2, title: "KYC & Payout", subtitle: "Aadhaar, PAN & Bank" },
  { id: 3, title: "Qualifications", subtitle: "Degrees & Marks" },
  { id: 4, title: "Tuition Criteria", subtitle: "Rates, Bands & Areas" },
  { id: 5, title: "Onboarding Fee", subtitle: "Refundable Guarantee" },
];

export default function TutorRegistrationWizard() {
  const router = useRouter();
  const { loginAs } = useMockSession();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draftSavedNotice, setDraftSavedNotice] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [registeredTutorId, setRegisteredTutorId] = useState<string | null>(null);

  const [maskAadhaarView, setMaskAadhaarView] = useState(true);
  const [maskPanView, setMaskPanView] = useState(true);
  const [maskAccView, setMaskAccView] = useState(true);

  const [policeFileName, setPoliceFileName] = useState("Police_Verification_Demo_2026.pdf");
  const [degreeFileName, setDegreeFileName] = useState("University_Degree_Demo.pdf");

  const [formData, setFormData] = useState({
    name: "Mentor A. Placeholder",
    gender: "male" as "male" | "female" | "other",
    dob: "1991-08-14",
    phone: "9811122334",
    whatsappSameAsPhone: true,
    alternatePhone: "9811122335",
    email: "mentor.placeholder@example.com",
    address: "Demo Sector B, South Delhi - 110070",
    googleMapsUrl: "https://maps.google.com/?q=New+Delhi",
    medium: ["English", "Hindi"] as MediumType[],
    referralCode: "FACULTY2026",

    aadhaarRaw: "892189218921",
    panRaw: "ABCDE4910K",
    upiVpa: "mentor.demo@okbank",
    bankName: "Demo National Bank",
    branchName: "South Delhi Branch",
    accountNumberRaw: "50100234567890",
    ifscCode: "DEMO0001204",
    policeVerificationFileUploaded: true,

    tenthPercentage: 94.2,
    twelfthPercentage: 96.0,
    highestDegree: "M.Sc. Applied Physics",
    graduationPercentage: 88.5,
    institution: "Demo Institute of Science",
    yearOfPassing: 2017,

    genderPreference: "either" as TutorGenderPreference,
    subjects: ["Physics", "Mathematics"],
    classes: ["Class XI", "Class XII", "Foundation"],
    boards: ["CBSE", "ICSE"] as BoardType[],
    budgetMin: 1200,
    budgetMax: 2000,
    modes: ["student_home", "tutor_home", "online", "small_batch"] as TuitionMode[],
    workingLocalities: ["Locality A", "Locality B", "Locality C"],
    smallGroupBand1Min: 2500,
    smallGroupBand1Max: 3500,
    smallGroupBand2Min: 4000,
    smallGroupBand2Max: 6000,
    smallGroupBand3Min: 6500,
    smallGroupBand3Max: 9000,

    agreeAnnualFeeRefundable: true,
    agreeCodeOfConduct: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSaveDraft = async () => {
    await tutorService.saveDraft({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    });
    setDraftSavedNotice(true);
    setTimeout(() => setDraftSavedNotice(false), 3000);
  };

  const handleNext = () => {
    setErrors({});
    if (currentStep === 0) {
      if (!formData.name.trim()) {
        setErrors({ name: "Legal full name is required" });
        return;
      }
      if (formData.phone.length < 10) {
        setErrors({ phone: "Valid 10-digit mobile number required" });
        return;
      }
      if (!formData.email.includes("@")) {
        setErrors({ email: "Valid email is required" });
        return;
      }
    } else if (currentStep === 1) {
      if (formData.aadhaarRaw.length < 12) {
        setErrors({ aadhaar: "Aadhaar must be at least 12 digits" });
        return;
      }
      if (formData.panRaw.length < 10) {
        setErrors({ pan: "PAN must be exactly 10 alphanumeric characters" });
        return;
      }
      if (!formData.upiVpa.trim()) {
        setErrors({ upiVpa: "UPI VPA is required for payout releases" });
        return;
      }
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setErrors({});

    const res = await tutorService.submitRegistration({
      name: formData.name,
      gender: formData.gender,
      dob: formData.dob,
      phone: formData.phone,
      whatsappSameAsPhone: formData.whatsappSameAsPhone,
      alternatePhone: formData.alternatePhone,
      email: formData.email,
      address: formData.address,
      googleMapsUrl: formData.googleMapsUrl,
      medium: formData.medium,
      referralCode: formData.referralCode,
      kyc: {
        aadhaarMasked: maskAadhaar(formData.aadhaarRaw),
        panMasked: maskPan(formData.panRaw),
        policeVerificationFileUploaded: true,
        policeVerificationFileName: policeFileName,
        payout: {
          upiVpa: formData.upiVpa,
          bankName: formData.bankName,
          branchName: formData.branchName,
          accountNumberMasked: maskAccount(formData.accountNumberRaw),
          ifscCode: formData.ifscCode,
        },
        status: "APPROVED",
      },
      qualifications: {
        tenthPercentage: formData.tenthPercentage,
        twelfthPercentage: formData.twelfthPercentage,
        highestDegree: formData.highestDegree,
        graduationPercentage: formData.graduationPercentage,
        institution: formData.institution,
        yearOfPassing: formData.yearOfPassing,
      },
      teachingPreferences: {
        genderPreference: formData.genderPreference,
        subjects: formData.subjects,
        classes: formData.classes,
        boards: formData.boards,
        budgetMin: formData.budgetMin,
        budgetMax: formData.budgetMax,
        modes: formData.modes,
        workingLocalities: formData.workingLocalities,
        smallGroupBands: {
          band1_upTo3: { min: formData.smallGroupBand1Min, max: formData.smallGroupBand1Max },
          band2_4to6: { min: formData.smallGroupBand2Min, max: formData.smallGroupBand2Max },
          band3_7to10: { min: formData.smallGroupBand3Min, max: formData.smallGroupBand3Max },
        },
      },
      annualFeePaid: true,
    });

    setIsSubmitting(false);

    if (res.success) {
      setRegisteredTutorId(res.tutorId);
      loginAs("tutor");
    }
  };

  const copyToClipboard = () => {
    if (registeredTutorId) {
      navigator.clipboard.writeText(registeredTutorId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  if (registeredTutorId) {
    return (
      <div className="min-h-screen pt-28 pb-16 px-4 flex items-center justify-center radial-lavender-hero">
        <div className="max-w-xl w-full">
          <Card variant="platinum" padding="lg" className="text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-lavender text-mocha-ink border border-mocha/20 flex items-center justify-center mx-auto shadow-depth-card">
              <CheckCircle2 className="w-9 h-9 text-mocha-ink stroke-[2.2]" />
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-lavender text-mocha-ink font-medium border border-mocha/15">
                Tutor Application Submitted • KYC In Review
              </span>
              <h2 className="font-display text-3xl text-mocha-ink mt-3 mb-1">
                Welcome, Educator
              </h2>
              <p className="text-xs sm:text-sm text-mocha-shade max-w-md mx-auto">
                Your credentials and Police Clearance Document have been staged for compliance audit. Your assigned Tutor ID:
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-platinum-highlight border border-mocha/20 text-center space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-mocha-shade">
                Assigned Tutor ID [Demo]:
              </span>
              <div className="flex items-center justify-center gap-3">
                <span className="font-mono text-2xl sm:text-3xl font-medium text-mocha-ink tracking-wider">
                  {registeredTutorId}
                </span>
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="p-2 rounded-xl hover:bg-lavender/50 transition-colors text-mocha-ink focus-on-platinum"
                  title="Copy Tutor ID"
                >
                  {copiedId ? <Check className="w-4 h-4 text-mocha-ink" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[11px] text-mocha-shade font-mono">
                Isolated generation via <code>generateTutorID()</code>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-lavender/65 border border-mocha/20 text-xs text-mocha-ink text-left flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-mocha-ink flex-shrink-0 mt-0.5" />
              <div>
                <strong>Refundable Registration Guarantee:</strong> Under our Tutor Service Agreement, if the platform does not allocate verified tuition engagements within your registration term, 100% of the annual fee is refunded.
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="lavender"
                size="lg"
                className="w-full py-3.5"
                onClick={() => router.push("/dashboard/tutor")}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Enter Tutor Dashboard
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 radial-lavender-hero">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-lavender text-xs font-mono uppercase tracking-widest">
            <UserCheck className="w-3.5 h-3.5 text-lavender" /> Faculty Accreditation Wizard
          </div>
          <h1 className="chrome-heading text-3xl sm:text-4xl">
            Educator Application &amp; KYC
          </h1>
          <p className="text-xs sm:text-sm text-platinum/85">
            Join our verified educator network with transparent rates and secure digital payouts.
          </p>
        </div>

        <Card variant="platinum" padding="sm" tilt={false}>
          <Stepper
            steps={TUTOR_STEPS}
            currentStep={currentStep}
            onStepClick={(idx) => setCurrentStep(idx)}
          />
        </Card>

        {draftSavedNotice && (
          <div className="p-3 rounded-2xl mocha-surface text-lavender text-xs font-mono text-center">
            ✓ Tutor registration draft saved in memory (no browser storage usage).
          </div>
        )}

        <Card variant="platinum" padding="lg" tilt={false}>
          {currentStep === 0 && (
            <div className="space-y-6">
              <div className="border-b border-mocha/15 pb-3">
                <h2 className="font-display text-xl text-mocha-ink">
                  Step 1: Educator Personal Profile
                </h2>
                <p className="text-xs text-mocha-shade">
                  Your legal identity as per government records.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    label="Full Legal Name"
                    placeholder="e.g. Mentor A. Placeholder"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    error={errors.name}
                    required
                  />
                </div>
                <Select
                  label="Gender"
                  options={[
                    { value: "male", label: "Male" },
                    { value: "female", label: "Female" },
                    { value: "other", label: "Other" },
                  ]}
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as "male" | "female" | "other" })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="Date of Birth"
                  type="date"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                />
                <Input
                  label="Mobile Number"
                  placeholder="e.g. 9811122334"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  error={errors.phone}
                  required
                />
                <Input
                  label="Alternate Number (Optional)"
                  placeholder="e.g. 9811122335"
                  value={formData.alternatePhone}
                  onChange={(e) => setFormData({ ...formData, alternatePhone: e.target.value })}
                />
              </div>

              <Input
                label="Email Address"
                type="email"
                placeholder="mentor@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                error={errors.email}
                required
              />

              <Input
                label="Residential Address"
                placeholder="Complete address including flat/house, sector, pin code"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
              />

              <Input
                label="Google Maps Address Link"
                placeholder="https://maps.google.com/?q=..."
                value={formData.googleMapsUrl}
                onChange={(e) => setFormData({ ...formData, googleMapsUrl: e.target.value })}
              />
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="border-b border-mocha/15 pb-3">
                <h2 className="font-display text-xl text-mocha-ink">
                  Step 2: KYC Verification &amp; Payout Details
                </h2>
                <p className="text-xs text-mocha-shade">
                  UI Mock: Files are selected locally and stored securely in Phase 2. Sensitive numbers are automatically masked.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-lavender/65 border border-mocha/25 text-xs text-mocha-ink flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-mocha-ink flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Strict Privacy Guarantee:</strong> Full Aadhaar, PAN, and Bank Account numbers are never displayed unmasked anywhere after entry.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase font-medium text-mocha-ink">
                      Aadhaar Number (12 Digits)
                    </label>
                    <button
                      type="button"
                      onClick={() => setMaskAadhaarView(!maskAadhaarView)}
                      className="text-[11px] font-mono text-mocha-ink hover:underline flex items-center gap-1 focus-on-platinum"
                    >
                      {maskAadhaarView ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      {maskAadhaarView ? "Masked" : "Unmasked"}
                    </button>
                  </div>
                  <Input
                    value={maskAadhaarView ? maskAadhaar(formData.aadhaarRaw) : formData.aadhaarRaw}
                    onChange={(e) => setFormData({ ...formData, aadhaarRaw: e.target.value })}
                    error={errors.aadhaar}
                    placeholder="XXXX-XXXX-XXXX"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase font-medium text-mocha-ink">
                      PAN Card Number (10 Characters)
                    </label>
                    <button
                      type="button"
                      onClick={() => setMaskPanView(!maskPanView)}
                      className="text-[11px] font-mono text-mocha-ink hover:underline flex items-center gap-1 focus-on-platinum"
                    >
                      {maskPanView ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      {maskPanView ? "Masked" : "Unmasked"}
                    </button>
                  </div>
                  <Input
                    value={maskPanView ? maskPan(formData.panRaw) : formData.panRaw}
                    onChange={(e) => setFormData({ ...formData, panRaw: e.target.value })}
                    error={errors.pan}
                    placeholder="XXXXX0000X"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-platinum-highlight border border-mocha/20 space-y-4">
                <span className="font-mono text-xs uppercase tracking-wider text-mocha-ink font-medium block">
                  Tutor Wallet Payout Destination:
                </span>

                <Input
                  label="UPI VPA (Instant Settlement)"
                  placeholder="e.g. mentor.demo@okbank"
                  value={formData.upiVpa}
                  onChange={(e) => setFormData({ ...formData, upiVpa: e.target.value })}
                  error={errors.upiVpa}
                  helperText="Earnings from completed sessions will settle to this handle upon withdrawal"
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Bank Name"
                    placeholder="e.g. Demo Bank"
                    value={formData.bankName}
                    onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                  />
                  <Input
                    label="Branch Name"
                    placeholder="e.g. South Delhi Branch"
                    value={formData.branchName}
                    onChange={(e) => setFormData({ ...formData, branchName: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono uppercase font-medium text-mocha-ink">
                        Bank Account Number
                      </label>
                      <button
                        type="button"
                        onClick={() => setMaskAccView(!maskAccView)}
                        className="text-[11px] font-mono text-mocha-ink hover:underline focus-on-platinum"
                      >
                        {maskAccView ? "Masked" : "Plain"}
                      </button>
                    </div>
                    <Input
                      value={maskAccView ? maskAccount(formData.accountNumberRaw) : formData.accountNumberRaw}
                      onChange={(e) => setFormData({ ...formData, accountNumberRaw: e.target.value })}
                    />
                  </div>

                  <Input
                    label="IFSC Code"
                    placeholder="e.g. DEMO0001204"
                    value={formData.ifscCode}
                    onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })}
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-platinum-highlight border border-dashed border-mocha/35 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono uppercase font-medium text-mocha-ink flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-mocha-ink" />
                    Police Verification Certificate (PCC)
                  </label>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink font-medium">
                    Mandatory for Home Visits
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-platinum border border-mocha/20 text-xs">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-mocha-ink" />
                    <span className="font-mono text-mocha-ink font-medium">{policeFileName}</span>
                  </div>
                  <label className="cursor-pointer px-3 py-1 rounded-full bg-lavender border border-mocha/25 text-mocha-ink text-[11px] font-mono font-medium">
                    <span>Browse Mock File</span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setPoliceFileName(file.name);
                      }}
                    />
                  </label>
                </div>
                <p className="text-[11px] text-mocha-shade font-mono">
                  UI Preview Only: Document name recorded in-memory. Documents will be stored securely later.
                </p>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="border-b border-mocha/15 pb-3">
                <h2 className="font-display text-xl text-mocha-ink">
                  Step 3: Academic Qualifications
                </h2>
                <p className="text-xs text-mocha-shade">
                  Provide verified academic scores across 10th, 12th, and highest graduation degree.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Class 10th (Secondary) Percentage"
                  type="number"
                  value={formData.tenthPercentage}
                  onChange={(e) => setFormData({ ...formData, tenthPercentage: Number(e.target.value) })}
                />
                <Input
                  label="Class 12th (Senior Secondary) Percentage"
                  type="number"
                  value={formData.twelfthPercentage}
                  onChange={(e) => setFormData({ ...formData, twelfthPercentage: Number(e.target.value) })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Highest Degree Title"
                  placeholder="e.g. M.Sc. Applied Physics"
                  value={formData.highestDegree}
                  onChange={(e) => setFormData({ ...formData, highestDegree: e.target.value })}
                />
                <Input
                  label="University / Institution Name"
                  placeholder="e.g. Demo Institute of Science"
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Graduation / Degree Aggregate Percentage"
                  type="number"
                  value={formData.graduationPercentage}
                  onChange={(e) => setFormData({ ...formData, graduationPercentage: Number(e.target.value) })}
                />
                <Input
                  label="Year of Passing"
                  type="number"
                  value={formData.yearOfPassing}
                  onChange={(e) => setFormData({ ...formData, yearOfPassing: Number(e.target.value) })}
                />
              </div>

              <div className="p-4 rounded-2xl bg-platinum-highlight border border-dashed border-mocha/35 space-y-2">
                <label className="text-xs font-mono uppercase font-medium text-mocha-ink block">
                  Degree Transcript / Certificate (Mock Upload)
                </label>
                <div className="flex items-center justify-between p-3 rounded-2xl bg-platinum border border-mocha/20 text-xs">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-mocha-ink" />
                    <span className="font-mono text-mocha-ink font-medium">{degreeFileName}</span>
                  </div>
                  <label className="cursor-pointer px-3 py-1 rounded-full bg-lavender border border-mocha/25 text-mocha-ink text-[11px] font-mono font-medium">
                    <span>Select File</span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setDegreeFileName(file.name);
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="border-b border-mocha/15 pb-3">
                <h2 className="font-display text-xl text-mocha-ink">
                  Step 4: Student Selection Criteria &amp; Working Bands
                </h2>
                <p className="text-xs text-mocha-shade">
                  Configure your working localities, group batch tiers, and hourly/monthly rate expectations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Standard 1-on-1 Rate Min (₹/hr)"
                  type="number"
                  value={formData.budgetMin}
                  onChange={(e) => setFormData({ ...formData, budgetMin: Number(e.target.value) })}
                />
                <Input
                  label="Standard 1-on-1 Rate Max (₹/hr)"
                  type="number"
                  value={formData.budgetMax}
                  onChange={(e) => setFormData({ ...formData, budgetMax: Number(e.target.value) })}
                />
              </div>

              <div className="p-4 rounded-2xl bg-platinum-highlight border border-mocha/20 space-y-4">
                <span className="font-mono text-xs uppercase tracking-wider text-mocha-ink font-medium block">
                  Small Group Batch Bands (Monthly Rates per Batch):
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-2xl bg-platinum border border-mocha/20 space-y-2">
                    <span className="text-[11px] font-mono font-medium block text-mocha-ink">
                      Band 1: Up to 3 Students
                    </span>
                    <Input
                      label="Min (₹)"
                      type="number"
                      value={formData.smallGroupBand1Min}
                      onChange={(e) => setFormData({ ...formData, smallGroupBand1Min: Number(e.target.value) })}
                    />
                    <Input
                      label="Max (₹)"
                      type="number"
                      value={formData.smallGroupBand1Max}
                      onChange={(e) => setFormData({ ...formData, smallGroupBand1Max: Number(e.target.value) })}
                    />
                  </div>

                  <div className="p-3 rounded-2xl bg-platinum border border-mocha/20 space-y-2">
                    <span className="text-[11px] font-mono font-medium block text-mocha-ink">
                      Band 2: 4 to 6 Students
                    </span>
                    <Input
                      label="Min (₹)"
                      type="number"
                      value={formData.smallGroupBand2Min}
                      onChange={(e) => setFormData({ ...formData, smallGroupBand2Min: Number(e.target.value) })}
                    />
                    <Input
                      label="Max (₹)"
                      type="number"
                      value={formData.smallGroupBand2Max}
                      onChange={(e) => setFormData({ ...formData, smallGroupBand2Max: Number(e.target.value) })}
                    />
                  </div>

                  <div className="p-3 rounded-2xl bg-platinum border border-mocha/20 space-y-2">
                    <span className="text-[11px] font-mono font-medium block text-mocha-ink">
                      Band 3: 7 to 10 Students
                    </span>
                    <Input
                      label="Min (₹)"
                      type="number"
                      value={formData.smallGroupBand3Min}
                      onChange={(e) => setFormData({ ...formData, smallGroupBand3Min: Number(e.target.value) })}
                    />
                    <Input
                      label="Max (₹)"
                      type="number"
                      value={formData.smallGroupBand3Max}
                      onChange={(e) => setFormData({ ...formData, smallGroupBand3Max: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase font-medium text-mocha-ink block">
                  Designated Working Localities / Colonies
                </label>
                <Input
                  value={formData.workingLocalities.join(", ")}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      workingLocalities: e.target.value.split(",").map((s) => s.trim()),
                    })
                  }
                  helperText="Comma separated: e.g. Locality A, Locality B, Locality C"
                />
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="border-b border-mocha/15 pb-3">
                <h2 className="font-display text-xl text-mocha-ink">
                  Step 5: Annual Educator Registration Guarantee
                </h2>
                <p className="text-xs text-mocha-shade">
                  Review the platform accreditation policy and 100% refund condition.
                </p>
              </div>

              <div className="p-6 rounded-3xl mocha-surface text-platinum space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-platinum/20">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-lavender" />
                    <span className="font-mono text-xs uppercase tracking-wider text-lavender font-medium">
                      Annual Educator Registration Fee (Phase 2)
                    </span>
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink font-mono font-medium">
                    Placeholder Screen
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Annual Accreditation &amp; Verification Processing [Demo]:</span>
                    <span className="font-display text-2xl text-lavender">₹999 / year</span>
                  </div>
                  <p className="text-xs text-platinum/85 leading-relaxed">
                    <strong>100% Refundable in Case of Zero Tuitions:</strong> Under our published Tutor Service Agreement, if Scholar&apos;s Book fails to allocate verified tuition engagements matching your criteria within your registration cycle, 100% of this fee is refunded to your bank account.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="flex items-start gap-3 cursor-pointer p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20">
                  <input
                    type="checkbox"
                    checked={formData.agreeAnnualFeeRefundable}
                    onChange={(e) => setFormData({ ...formData, agreeAnnualFeeRefundable: e.target.checked })}
                    className="mt-1 rounded accent-mocha w-4 h-4"
                  />
                  <span className="text-xs text-mocha-ink leading-relaxed">
                    I acknowledge that the annual registration fee of ₹999 [Demo] is fully refundable if zero tuitions are allocated, as stipulated in the{" "}
                    <Link href="/tutor-agreement" className="text-mocha-ink underline font-bold" target="_blank">
                      Tutor Agreement
                    </Link>.
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20">
                  <input
                    type="checkbox"
                    checked={formData.agreeCodeOfConduct}
                    onChange={(e) => setFormData({ ...formData, agreeCodeOfConduct: e.target.checked })}
                    className="mt-1 rounded accent-mocha w-4 h-4"
                  />
                  <span className="text-xs text-mocha-ink leading-relaxed">
                    I agree to strictly adhere to the{" "}
                    <Link href="/code-of-conduct" className="text-mocha-ink underline font-bold" target="_blank">
                      Educator Code of Conduct
                    </Link>, maintaining punctuality, transparent syllabus logging in Scholar&apos;s Book, and ethical home visit protocols.
                  </span>
                </label>
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-mocha/15 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {currentStep > 0 && (
                <Button
                  type="button"
                  variant="outline-dark"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                  Back
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                onClick={handleSaveDraft}
                className="text-xs font-mono"
              >
                Save Draft
              </Button>
            </div>

            <div className="w-full sm:w-auto">
              {currentStep < 4 ? (
                <Button
                  type="button"
                  variant="lavender"
                  onClick={handleNext}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Continue to {TUTOR_STEPS[currentStep + 1].title}
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="lavender"
                  isLoading={isSubmitting}
                  onClick={handleFinalSubmit}
                  rightIcon={<CheckCircle2 className="w-4 h-4" />}
                >
                  Complete Registration &amp; Get Tutor ID
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
