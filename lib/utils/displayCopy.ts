// Presentation helpers for UI copy consistency (does not alter /lib/services data logic)

/**
 * Replaces real-sounding mock doctor/personal names with clearly fictional demo labels in UI surfaces.
 */
export function formatTutorDisplayName(name?: string): string {
  if (!name) return "Mentor A. (Demo Tutor)";
  if (name.toLowerCase().includes("hemant") || name.toLowerCase().includes("yadav")) {
    return "Mentor A. (Demo Tutor)";
  }
  return name;
}

export function formatStudentDisplayName(name?: string): string {
  if (!name) return "Student A. (Demo)";
  if (name.toLowerCase().includes("rohan") || name.toLowerCase().includes("sharma")) {
    return "Learner A. (Demo)";
  }
  return name;
}

export function formatParentDisplayName(name?: string): string {
  if (!name) return "Guardian A. (Demo)";
  if (name.toLowerCase().includes("rajesh") || name.toLowerCase().includes("sharma")) {
    return "Guardian A. (Demo)";
  }
  return name;
}

export const DEMO_TUTOR_CARD = {
  initials: "MA",
  name: "Mentor A. (Demo Tutor)",
  credentials: "M.Sc. Physics • Demo Profile [Demo]",
  rating: "4.9 / 5.0 [Demo]",
  badge: "KYC Verified [Demo]",
};
