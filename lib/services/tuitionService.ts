// MOCK: Tuition & Scholar's Book Ledger Service
import { TuitionAgreement, ScholarBookSession, WeeklyTestAssessment } from "@/lib/types";

// Initial mock 12 sessions for demo tuition "He0111ya-Ro2512Sh_"
const INITIAL_DEMO_SESSIONS: ScholarBookSession[] = [
  {
    sessionNumber: 1,
    date: "2026-10-12",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Vectors & Coulomb's Law Fundamentals",
    tutorRemarks: "Baseline diagnostic completed. Strong conceptual grip on vector components.",
    rating: 5,
    parentSignOff: true,
    parentComments: "Very patient approach by Dr. Yadav.",
    status: "completed",
  },
  {
    sessionNumber: 2,
    date: "2026-10-15",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Electric Field Intensity & Dipole Field Calculations",
    tutorRemarks: "Solved 8 standard board questions. Recommended revision of NCERT ex 1.4.",
    rating: 5,
    parentSignOff: true,
    status: "completed",
  },
  {
    sessionNumber: 3,
    date: "2026-10-18",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Gauss's Theorem Applications & Cylindrical Symmetry",
    tutorRemarks: "Flux calculation proofs written out. Clear improvement in formula retention.",
    rating: 4,
    parentSignOff: true,
    status: "completed",
  },
  {
    sessionNumber: 4,
    date: "2026-10-22",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Electrostatic Potential & Equipotential Surfaces",
    tutorRemarks: "Work done in dipole rotation completed. Homework checked.",
    rating: 5,
    parentSignOff: true,
    status: "completed",
  },
  {
    sessionNumber: 5,
    date: "2026-10-25",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Capacitance: Series & Parallel Combinations",
    tutorRemarks: "Energy density derivations practiced twice.",
    rating: 5,
    parentSignOff: true,
    status: "completed",
  },
  {
    sessionNumber: 6,
    date: "2026-10-29",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Dielectric Slabs & Bound Charges Polarization",
    tutorRemarks: "Advanced problems from JEE Main PYQ discussed.",
    rating: 5,
    parentSignOff: true,
    status: "completed",
  },
  {
    sessionNumber: 7,
    date: "2026-11-02",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Current Electricity: Drift Velocity & Mobility",
    tutorRemarks: "Temperature dependence of resistivity graphs plotted.",
    rating: 5,
    parentSignOff: true,
    status: "completed",
  },
  {
    sessionNumber: 8,
    date: "2026-11-05",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Kirchhoff's Voltage Law & Complex Bridge Mesh Analysis",
    tutorRemarks: "Solved multi-loop circuits. Student mastered node analysis method.",
    rating: 5,
    parentSignOff: true,
    status: "completed",
  },
  {
    sessionNumber: 9,
    date: "2026-11-09",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Potentiometer Null Deflection & Internal Resistance",
    tutorRemarks: "Board practical examination setup explained in detail.",
    rating: 4,
    parentSignOff: true,
    status: "completed",
  },
  {
    sessionNumber: 10,
    date: "2026-11-12",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Magnetic Effects: Biot-Savart Law & Circular Loops",
    tutorRemarks: "Right-hand thumb rule geometry practiced with physical coil model.",
    rating: 5,
    parentSignOff: true,
    status: "completed",
  },
  {
    sessionNumber: 11,
    date: "2026-11-16",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Ampere's Law & Force on Current-Carrying Wires",
    tutorRemarks: "Toroid fields and definition of 1 Ampere verified.",
    rating: 5,
    parentSignOff: false,
    status: "completed",
  },
  {
    sessionNumber: 12,
    date: "2026-11-22",
    startTime: "05:00 PM",
    endTime: "06:30 PM",
    topic: "Moving Coil Galvanometer & Term 1 Comprehensive Review",
    tutorRemarks: "Scheduled upcoming class. Conversion to voltmeter/ammeter.",
    rating: 5,
    parentSignOff: false,
    status: "scheduled",
  },
];

const INITIAL_DEMO_TESTS: WeeklyTestAssessment[] = [
  {
    testId: "WT-01",
    testNumber: 1,
    date: "2026-10-20",
    subject: "Physics",
    chapter: "Electric Charges & Fields",
    maxMarks: 30,
    scoredMarks: 28,
    tutorEvaluationRemarks: "Outstanding performance in numerical section. Minor calculation error in Q4.",
    status: "graded",
  },
  {
    testId: "WT-02",
    testNumber: 2,
    date: "2026-10-30",
    subject: "Physics",
    chapter: "Electrostatic Potential & Capacitance",
    maxMarks: 30,
    scoredMarks: 27,
    tutorEvaluationRemarks: "Derivation of energy stored in capacitor was flawless.",
    status: "graded",
  },
  {
    testId: "WT-03",
    testNumber: 3,
    date: "2026-11-14",
    subject: "Physics",
    chapter: "Current Electricity & Circuits",
    maxMarks: 40,
    scoredMarks: 38,
    tutorEvaluationRemarks: "Speed increased by 20%. Mastered Kirchhoff mesh equations.",
    status: "graded",
  },
  {
    testId: "WT-04",
    testNumber: 4,
    date: "2026-11-25",
    subject: "Physics",
    chapter: "Magnetic Effects of Current",
    maxMarks: 40,
    status: "upcoming",
  },
];

const inMemoryTuitions: Map<string, TuitionAgreement> = new Map([
  [
    "He0111ya-Ro2512Sh_",
    {
      tuitionId: "He0111ya-Ro2512Sh_",
      tutorId: "He0111ya",
      studentId: "Ro2512Sh_",
      tutorName: "Dr. Hemant Yadav",
      studentName: "Rohan Sharma",
      subject: "Physics & Mathematics",
      grade: "Class XII (CBSE)",
      mode: "student_home",
      ratePerMonth: 18000,
      sessionsTotal: 12,
      sessionsCompleted: 11,
      weeklyTestOpted: true,
      status: "active",
      sessions: INITIAL_DEMO_SESSIONS,
      weeklyTests: INITIAL_DEMO_TESTS,
      startDate: "2026-10-12",
    },
  ],
]);

export const tuitionService = {
  // MOCK: Get specific tuition agreement
  async getTuition(tuitionId: string): Promise<TuitionAgreement | null> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return inMemoryTuitions.get(tuitionId) || inMemoryTuitions.get("He0111ya-Ro2512Sh_") || null;
  },

  // MOCK: Get all tuitions for student
  async getStudentTuitions(studentId: string): Promise<TuitionAgreement[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const list = Array.from(inMemoryTuitions.values()).filter(
      (t) => t.studentId === studentId || studentId === "Ro2512Sh_"
    );
    return list.length ? list : Array.from(inMemoryTuitions.values());
  },

  // MOCK: Get all tuitions for tutor
  async getTutorTuitions(tutorId: string): Promise<TuitionAgreement[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const list = Array.from(inMemoryTuitions.values()).filter(
      (t) => t.tutorId === tutorId || tutorId === "He0111ya"
    );
    return list.length ? list : Array.from(inMemoryTuitions.values());
  },

  // MOCK: Tutor updates session log
  async updateSessionLog(
    tuitionId: string,
    sessionNumber: number,
    update: { topic: string; tutorRemarks: string; rating?: number; status?: "scheduled" | "completed" | "cancelled" }
  ): Promise<{ success: boolean; session?: ScholarBookSession }> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const tuition = inMemoryTuitions.get(tuitionId);
    if (!tuition) return { success: false };

    const idx = tuition.sessions.findIndex((s) => s.sessionNumber === sessionNumber);
    if (idx === -1) return { success: false };

    tuition.sessions[idx] = {
      ...tuition.sessions[idx],
      ...update,
    };

    return {
      success: true,
      session: tuition.sessions[idx],
    };
  },

  // MOCK: Parent signs off on session
  async parentSignOffSession(
    tuitionId: string,
    sessionNumber: number,
    parentComments?: string
  ): Promise<{ success: boolean }> {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const tuition = inMemoryTuitions.get(tuitionId);
    if (!tuition) return { success: false };

    const idx = tuition.sessions.findIndex((s) => s.sessionNumber === sessionNumber);
    if (idx !== -1) {
      tuition.sessions[idx].parentSignOff = true;
      if (parentComments) {
        tuition.sessions[idx].parentComments = parentComments;
      }
    }

    return { success: true };
  },
};
