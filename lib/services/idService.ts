// MOCK: ID Generation Services for Scholar's Book
// Isolated in one module so formatting logic can easily change in Phase 2

/**
 * Generates formatted Student ID like "Ro2512Sh_"
 * Format: First 2 chars of name + 2-digit day + 2-digit month + last 2 chars of name + "_"
 */
export function generateStudentID(fullName: string): string {
  const clean = fullName.trim().replace(/[^a-zA-Z]/g, "") || "Student";
  const prefix = (clean.slice(0, 2) || "St").charAt(0).toUpperCase() + (clean.slice(1, 2) || "t").toLowerCase();
  const suffix = (clean.slice(-2) || "nt").charAt(0).toUpperCase() + (clean.slice(-1) || "t").toLowerCase();
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${prefix}${day}${month}${suffix}_`;
}

/**
 * Generates formatted Tutor ID like "He0111ya"
 * Format: First 2 chars of name + 2-digit day + 2-digit month + 2 random letters
 */
export function generateTutorID(fullName: string): string {
  const clean = fullName.trim().replace(/[^a-zA-Z]/g, "") || "Tutor";
  const prefix = (clean.slice(0, 2) || "Tu").charAt(0).toUpperCase() + (clean.slice(1, 2) || "u").toLowerCase();
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const suffix = (clean.slice(-2) || "or").toLowerCase();
  return `${prefix}${day}${month}${suffix}`;
}

/**
 * Generates composite Tuition ID: tutorId-studentId
 */
export function generateTuitionID(tutorId: string, studentId: string): string {
  return `${tutorId}-${studentId}`;
}
