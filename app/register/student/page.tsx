"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  Sparkles,
  Lock,
  Copy,
  Check,
  RotateCcw,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Stepper } from "@/components/ui/Stepper";
import { studentService } from "@/lib/services/studentService";
import { useMockSession } from "@/lib/context/MockSessionContext";
import { StudentProfile, BoardType, MediumType, TuitionMode, TutorGenderPreference, UrgencyType } from "@/lib/types";

const STEPS = [
  { id: 1, title: "Parent & Student", subtitle: "Basic Info & DPDP" },
  { id: 2, title: "Requirements", subtitle: "Mode, Budget & Board" },
  { id: 3, title: "Demo Booking", subtitle: "Refundable Trial" },
];

const AVAILABLE_SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Computer Science / Python",
  "Social Science / History",
  "Economics",
  "Accountancy",
  "Business Studies",
];

const AVAILABLE_MODES: { id: TuitionMode; label: string; desc: string }[] = [
  { id: "student_home", label: "Student Home (Offline)", desc: "Tutor visits child's residence" },
  { id: "tutor_home", label: "Tutor Home (Offline)", desc: "Student attends at tutor's study space" },
  { id: "online", label: "Online 1-on-1 (Interactive)", desc: "Live video & virtual whiteboard" },
  { id: "institute", label: "Nearby Institute", desc: "Small center classroom" },
  { id: "small_batch", label: "Nearby Small Batch (3-6 students)", desc: "Collaborative peer learning" },
];

export default function StudentRegistrationWizard() {
  const router = useRouter();
  const { loginAs } = useMockSession();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draftSavedNotice, setDraftSavedNotice] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [registeredStudentId, setRegisteredStudentId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    parentName: "Guardian A. Placeholder",
    parentPhone: "9876543210",
    whatsappSameAsPhone: true,
    alternatePhone: "9876543211",
    parentMinorConsent: true,
    studentName: "Learner A. Placeholder",
    gender: "male" as "male" | "female" | "other",
    classGrade: "Class XII",
    subjects: ["Physics", "Mathematics"] as string[],
    board: "CBSE" as BoardType,
    medium: "English" as MediumType,
    fullAddress: "Demo Locality Sector B, New Delhi - 110029",
    googleMapsUrl: "https://maps.google.com/?q=New+Delhi",
    referralCode: "",

    modes: ["student_home", "online"] as TuitionMode[],
    budgetMin: 1200,
    budgetMax: 1500,
    budgetType: "per_hour" as "per_hour" | "per_month",
    tutorPreferences: ["Experience 5+ Years", "Board Exam Focus"] as string[],
    tutorGenderPreference: "either" as TutorGenderPreference,
    urgency: "immediately" as UrgencyType,

    agreeRefundableDemoFee: true,
    preferredDemoDate: "2026-12-10",
    preferredDemoSlot: "05:00 PM – 06:00 PM",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSaveDraft = async () => {
    await studentService.saveDraft(formData as unknown as Partial<StudentProfile>);
    setDraftSavedNotice(true);
    setTimeout(() => setDraftSavedNotice(false), 3000);
  };

  const toggleSubject = (subject: string) => {
    setFormData((prev) => {
      const exists = prev.subjects.includes(subject);
      return {
        ...prev,
        subjects: exists ? prev.subjects.filter((s) => s !== subject) : [...prev.subjects, subject],
      };
    });
  };

  const toggleMode = (mode: TuitionMode) => {
    setFormData((prev) => {
      const exists = prev.modes.includes(mode);
      return {
        ...prev,
        modes: exists ? prev.modes.filter((m) => m !== mode) : [...prev.modes, mode],
      };
    });
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.parentName.trim()) errs.parentName = "Parent / Guardian name is required";
    if (formData.parentPhone.length < 10) errs.parentPhone = "Valid 10-digit mobile number required";
    if (!formData.studentName.trim()) errs.studentName = "Student full name is required";
    if (formData.subjects.length === 0) errs.subjects = "Select at least one subject";
    if (!formData.fullAddress.trim()) errs.fullAddress = "Residential address is required";
    if (!formData.parentMinorConsent) errs.parentMinorConsent = "Consent for minor student is mandatory under DPDP Act";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (formData.modes.length === 0) errs.modes = "Select at least one mode of tuition";
    if (formData.budgetMin < 300) errs.budgetMin = "Minimum budget is ₹300";
    if (formData.budgetMax <= formData.budgetMin) errs.budgetMax = "Maximum budget must exceed minimum";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 0) {
      if (!validateStep1()) return;
      setCurrentStep(1);
    } else if (currentStep === 1) {
      if (!validateStep2()) return;
      setCurrentStep(2);
    }
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setErrors({});

    const res = await studentService.submitRegistration({
      studentName: formData.studentName,
      parentName: formData.parentName,
      parentPhone: formData.parentPhone,
      whatsappSameAsPhone: formData.whatsappSameAsPhone,
      alternatePhone: formData.alternatePhone,
      parentMinorConsent: formData.parentMinorConsent,
      gender: formData.gender,
      classGrade: formData.classGrade,
      subjects: formData.subjects,
      board: formData.board,
      medium: formData.medium,
      fullAddress: formData.fullAddress,
      googleMapsUrl: formData.googleMapsUrl,
      referralCode: formData.referralCode,
      requirements: {
        mode: formData.modes,
        budgetMin: formData.budgetMin,
        budgetMax: formData.budgetMax,
        budgetType: formData.budgetType,
        tutorPreferences: formData.tutorPreferences,
        tutorGenderPreference: formData.tutorGenderPreference,
        urgency: formData.urgency,
      },
    });

    setIsSubmitting(false);

    if (res.success) {
      setRegisteredStudentId(res.studentId);
      loginAs("student");
    }
  };

  const copyToClipboard = () => {
    if (registeredStudentId) {
      navigator.clipboard.writeText(registeredStudentId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  if (registeredStudentId) {
    return (
      <div className="min-h-screen pt-28 pb-16 px-4 flex items-center justify-center radial-lavender-hero">
        <div className="max-w-xl w-full">
          <Card variant="platinum" padding="lg" className="text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-lavender text-mocha-ink border border-mocha/20 flex items-center justify-center mx-auto shadow-depth-card">
              <CheckCircle2 className="w-9 h-9 text-mocha-ink stroke-[2.2]" />
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-lavender text-mocha-ink font-medium border border-mocha/15">
                Registration Successful • Demo Class Scheduled
              </span>
              <h2 className="font-display text-3xl text-mocha-ink mt-3 mb-1">
                Welcome to Scholar&apos;s Book
              </h2>
              <p className="text-xs sm:text-sm text-mocha-shade max-w-md mx-auto">
                Your parent requisition has been registered. You have been assigned a demo Student ID.
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-platinum-highlight border border-mocha/20 text-center space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-mocha-shade">
                Generated Student ID [Demo]:
              </span>
              <div className="flex items-center justify-center gap-3">
                <span className="font-mono text-2xl sm:text-3xl font-medium text-mocha-ink tracking-wider">
                  {registeredStudentId}
                </span>
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="p-2 rounded-xl hover:bg-lavender/50 transition-colors text-mocha-ink focus-on-platinum"
                  title="Copy Student ID"
                >
                  {copiedId ? <Check className="w-4 h-4 text-mocha-ink" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[11px] text-mocha-shade font-mono">
                Isolated generation via <code>generateStudentID()</code>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-lavender/65 border border-mocha/20 text-xs text-mocha-ink text-left flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-mocha-ink flex-shrink-0 mt-0.5" />
              <div>
                <strong>Trial Class Safeguard:</strong> Your demo class has been booked with a verified mentor. The ₹199 [Demo] trial booking fee is handled through secure payments and remains 100% refundable if you do not proceed.
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="lavender"
                size="lg"
                className="w-full py-3.5"
                onClick={() => router.push("/dashboard/student")}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Proceed to Student Dashboard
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
            <GraduationCap className="w-3.5 h-3.5 text-lavender" /> Parent Enrolment Wizard
          </div>
          <h1 className="chrome-heading text-3xl sm:text-4xl">
            Find an Accredited Tutor
          </h1>
          <p className="text-xs sm:text-sm text-platinum/85">
            Configure your student&apos;s academic syllabus, locality, and preferences in 3 simple steps.
          </p>
        </div>

        <Card variant="platinum" padding="sm" tilt={false}>
          <Stepper
            steps={STEPS}
            currentStep={currentStep}
            onStepClick={(idx) => setCurrentStep(idx)}
          />
        </Card>

        {draftSavedNotice && (
          <div className="p-3 rounded-2xl mocha-surface text-lavender text-xs font-mono text-center">
            ✓ Registration draft saved in memory (no browser storage used).
          </div>
        )}

        <Card variant="platinum" padding="lg" tilt={false}>
          {currentStep === 0 && (
            <div className="space-y-6">
              <div className="border-b border-mocha/15 pb-3">
                <h2 className="font-display text-xl text-mocha-ink">
                  Step 1: Parent &amp; Student Information
                </h2>
                <p className="text-xs text-mocha-shade">
                  Under the DPDP Act 2023, data processing of a minor requires explicit parental consent.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Parent / Guardian Legal Name"
                  placeholder="e.g. Guardian A. Placeholder"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  error={errors.parentName}
                  required
                />
                <Input
                  label="Parent Contact Number"
                  placeholder="e.g. 9876543210"
                  type="tel"
                  value={formData.parentPhone}
                  onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                  error={errors.parentPhone}
                  required
                />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20 text-xs">
                <span className="font-medium text-mocha-ink">Is this number active on WhatsApp?</span>
                <label className="flex items-center gap-2 cursor-pointer font-mono text-mocha-ink font-medium">
                  <input
                    type="checkbox"
                    checked={formData.whatsappSameAsPhone}
                    onChange={(e) => setFormData({ ...formData, whatsappSameAsPhone: e.target.checked })}
                    className="rounded accent-mocha w-4 h-4"
                  />
                  <span>Same as WhatsApp</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <Input
                  label="Student Full Name"
                  placeholder="e.g. Learner A. Placeholder"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  error={errors.studentName}
                  required
                />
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
                <Select
                  label="Academic Class"
                  options={[
                    { value: "Class IX", label: "Class IX" },
                    { value: "Class X", label: "Class X (Board)" },
                    { value: "Class XI", label: "Class XI" },
                    { value: "Class XII", label: "Class XII (Board)" },
                    { value: "Dropper / Foundation", label: "Dropper / Foundation" },
                  ]}
                  value={formData.classGrade}
                  onChange={(e) => setFormData({ ...formData, classGrade: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Curriculum Board"
                  options={[
                    { value: "CBSE", label: "CBSE (Central Board)" },
                    { value: "ICSE", label: "ICSE / ISC" },
                    { value: "State", label: "State Board" },
                    { value: "Other", label: "International / IB / Cambridge" },
                  ]}
                  value={formData.board}
                  onChange={(e) => setFormData({ ...formData, board: e.target.value as BoardType })}
                />
                <Select
                  label="Medium of Instruction"
                  options={[
                    { value: "English", label: "English" },
                    { value: "Hindi", label: "Hindi" },
                    { value: "Bilingual", label: "Bilingual (English + Hindi)" },
                    { value: "Other", label: "Regional Language" },
                  ]}
                  value={formData.medium}
                  onChange={(e) => setFormData({ ...formData, medium: e.target.value as MediumType })}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-mono tracking-wider uppercase font-medium text-mocha-ink">
                  Subjects Required (Select one or more):
                </label>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_SUBJECTS.map((sub) => {
                    const isSelected = formData.subjects.includes(sub);
                    return (
                      <button
                        type="button"
                        key={sub}
                        onClick={() => toggleSubject(sub)}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all focus-on-platinum ${
                          isSelected
                            ? "bg-mocha text-platinum font-medium shadow-sm"
                            : "bg-platinum-highlight border border-mocha/25 text-mocha-ink hover:bg-lavender/60"
                        }`}
                      >
                        {isSelected ? `✓ ${sub}` : `+ ${sub}`}
                      </button>
                    );
                  })}
                </div>
                {errors.subjects && <p className="text-xs text-mocha-ink font-mono underline">{errors.subjects}</p>}
              </div>

              <div className="space-y-3 pt-2">
                <Input
                  label="Complete Residential Address"
                  placeholder="House/Flat No., Building, Colony/Area, City, Pincode"
                  value={formData.fullAddress}
                  onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
                  error={errors.fullAddress}
                  required
                />
                <Input
                  label="Google Maps Location Link (Optional)"
                  placeholder="https://maps.google.com/?q=..."
                  value={formData.googleMapsUrl}
                  onChange={(e) => setFormData({ ...formData, googleMapsUrl: e.target.value })}
                  helperText="Helps nearby verified tutors confirm travel feasibility"
                />
              </div>

              <div className="p-4 rounded-2xl bg-lavender/65 border border-mocha/25 space-y-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.parentMinorConsent}
                    onChange={(e) => setFormData({ ...formData, parentMinorConsent: e.target.checked })}
                    className="mt-1 rounded accent-mocha w-4 h-4 flex-shrink-0"
                  />
                  <span className="text-xs text-mocha-ink leading-relaxed">
                    <strong>Statutory DPDP Consent:</strong> I, as the parent or lawful guardian of the minor student, hereby grant explicit consent to Scholar&apos;s Book to process academic profile and address parameters solely for tutor matching and syllabus tracking.
                  </span>
                </label>
                {errors.parentMinorConsent && (
                  <p className="text-xs text-mocha-ink font-mono underline">{errors.parentMinorConsent}</p>
                )}
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="border-b border-mocha/15 pb-3">
                <h2 className="font-display text-xl text-mocha-ink">
                  Step 2: Tuition Requirements &amp; Budget
                </h2>
                <p className="text-xs text-mocha-shade">
                  Specify teaching modes, budget boundaries, and tutor preferences.
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-mono tracking-wider uppercase font-medium text-mocha-ink">
                  Preferred Mode of Tuition (Select all that apply):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {AVAILABLE_MODES.map((mode) => {
                    const isSelected = formData.modes.includes(mode.id);
                    return (
                      <div
                        key={mode.id}
                        onClick={() => toggleMode(mode.id)}
                        className={`cursor-pointer p-3.5 rounded-2xl border transition-all ${
                          isSelected
                            ? "bg-lavender/75 border-mocha-ink shadow-sm"
                            : "bg-platinum-highlight/70 border-mocha/20 hover:bg-platinum-highlight"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-display text-sm text-mocha-ink">
                            {mode.label}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                              isSelected
                                ? "bg-mocha text-platinum border-mocha font-bold"
                                : "border-mocha/35"
                            }`}
                          >
                            {isSelected && "✓"}
                          </span>
                        </div>
                        <p className="text-[11px] text-mocha-shade leading-tight">{mode.desc}</p>
                      </div>
                    );
                  })}
                </div>
                {errors.modes && <p className="text-xs text-mocha-ink font-mono underline">{errors.modes}</p>}
              </div>

              <div className="p-4 rounded-2xl bg-platinum-highlight border border-mocha/20 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono tracking-wider uppercase font-medium text-mocha-ink">
                    Budget Min – Max Range
                  </label>
                  <div className="flex gap-2 text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, budgetType: "per_hour" })}
                      className={`px-3 py-1 rounded-full focus-on-platinum ${
                        formData.budgetType === "per_hour"
                          ? "bg-mocha text-platinum font-medium"
                          : "text-mocha-shade"
                      }`}
                    >
                      Per Hour
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, budgetType: "per_month" })}
                      className={`px-3 py-1 rounded-full focus-on-platinum ${
                        formData.budgetType === "per_month"
                          ? "bg-mocha text-platinum font-medium"
                          : "text-mocha-shade"
                      }`}
                    >
                      Per Month
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Min Budget (₹)"
                    type="number"
                    value={formData.budgetMin}
                    onChange={(e) => setFormData({ ...formData, budgetMin: Number(e.target.value) })}
                    error={errors.budgetMin}
                  />
                  <Input
                    label="Max Budget (₹)"
                    type="number"
                    value={formData.budgetMax}
                    onChange={(e) => setFormData({ ...formData, budgetMax: Number(e.target.value) })}
                    error={errors.budgetMax}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Tutor Gender Preference"
                  options={[
                    { value: "either", label: "Either (No Preference)" },
                    { value: "female", label: "Female Tutor" },
                    { value: "male", label: "Male Tutor" },
                  ]}
                  value={formData.tutorGenderPreference}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      tutorGenderPreference: e.target.value as TutorGenderPreference,
                    })
                  }
                />
                <Select
                  label="Urgency of Commencement"
                  options={[
                    { value: "immediately", label: "Immediately (Within 3 Days)" },
                    { value: "next_month", label: "From Next Month" },
                    { value: "next_session", label: "From Next Academic Session" },
                  ]}
                  value={formData.urgency}
                  onChange={(e) =>
                    setFormData({ ...formData, urgency: e.target.value as UrgencyType })
                  }
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="border-b border-mocha/15 pb-3">
                <h2 className="font-display text-xl text-mocha-ink">
                  Step 3: Refundable Demo Class Booking
                </h2>
                <p className="text-xs text-mocha-shade">
                  Initial evaluation demo class is conducted in Online Mode to assess pedagogical compatibility.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Preferred Demo Date"
                  type="date"
                  value={formData.preferredDemoDate}
                  onChange={(e) => setFormData({ ...formData, preferredDemoDate: e.target.value })}
                />
                <Select
                  label="Preferred Time Slot"
                  options={[
                    { value: "04:00 PM – 05:00 PM", label: "04:00 PM – 05:00 PM" },
                    { value: "05:00 PM – 06:00 PM", label: "05:00 PM – 06:00 PM" },
                    { value: "06:00 PM – 07:00 PM", label: "06:00 PM – 07:00 PM" },
                    { value: "07:00 PM – 08:00 PM", label: "07:00 PM – 08:00 PM" },
                  ]}
                  value={formData.preferredDemoSlot}
                  onChange={(e) => setFormData({ ...formData, preferredDemoSlot: e.target.value })}
                />
              </div>

              <div className="p-6 rounded-3xl mocha-surface text-platinum space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-platinum/20">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-lavender" />
                    <span className="font-mono text-xs uppercase tracking-wider text-lavender font-medium">
                      Payment Integration Pending (Phase 2)
                    </span>
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink font-mono font-medium">
                    Mock Screen
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Refundable Trial Demo Booking Fee [Demo]:</span>
                    <span className="font-display text-xl text-lavender">₹199</span>
                  </div>
                  <p className="text-xs text-platinum/85 leading-relaxed">
                    Payments are processed securely through the platform. This deposit is <strong>100% refundable</strong> to your original payment method if you decide not to proceed with the matched tutor, or will be adjusted against your first 12-session Scholar&apos;s Book cycle.
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-mocha-deep/70 border border-platinum/25 text-xs text-platinum/90 flex items-center gap-2 font-mono">
                  <Sparkles className="w-4 h-4 text-lavender flex-shrink-0" />
                  <span>Clicking &ldquo;Confirm &amp; Generate Student ID&rdquo; simulates successful booking in Phase 1 mock mode.</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreeRefundableDemoFee}
                    onChange={(e) => setFormData({ ...formData, agreeRefundableDemoFee: e.target.checked })}
                    className="rounded accent-mocha w-4 h-4"
                  />
                  <span className="text-xs text-mocha-ink font-medium">
                    I acknowledge that the trial demo booking fee of ₹199 [Demo] is handled via secure payments and is 100% refundable upon request.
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
                Save Draft (In-Memory)
              </Button>
            </div>

            <div className="w-full sm:w-auto">
              {currentStep < 2 ? (
                <Button
                  type="button"
                  variant="lavender"
                  onClick={handleNext}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Continue to {STEPS[currentStep + 1].title}
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="lavender"
                  isLoading={isSubmitting}
                  onClick={handleFinalSubmit}
                  rightIcon={<CheckCircle2 className="w-4 h-4" />}
                >
                  Confirm &amp; Generate Student ID
                </Button>
              )}
            </div>
          </div>
        </Card>

        <div className="text-center text-xs text-platinum/80 font-mono">
          Scholar&apos;s Book verifies all educator credentials prior to home visits.
        </div>
      </div>
    </div>
  );
}
