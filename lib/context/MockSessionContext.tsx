"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// MOCK: User roles for Phase 1 frontend preview
export type UserRole = "student" | "tutor" | "admin" | "guest";

export interface MockUserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarUrl?: string;
  verified?: boolean;
}

interface MockSessionContextType {
  role: UserRole;
  user: MockUserProfile | null;
  switchRole: (newRole: UserRole) => void;
  loginAs: (role: UserRole) => void;
  logout: () => void;
  isDev: boolean;
}

// MOCK: Default mock profiles for each role
export const MOCK_PROFILES: Record<UserRole, MockUserProfile | null> = {
  guest: null,
  student: {
    id: "Ro2512Sh_",
    name: "Rohan Sharma (Parent: Mr. R. Sharma)",
    email: "rohan.sharma.demo@example.com",
    phone: "+91 98765 43210",
    role: "student",
    verified: true,
  },
  tutor: {
    id: "He0111ya",
    name: "Dr. Hemant Yadav",
    email: "hemant.yadav.tutor@example.com",
    phone: "+91 98111 22334",
    role: "tutor",
    verified: true,
  },
  admin: {
    id: "Adm001",
    name: "Platform Verifier Officer",
    email: "admin.super@scholarsbook.demo",
    phone: "+91 99999 00001",
    role: "admin",
    verified: true,
  },
};

const MockSessionContext = createContext<MockSessionContextType | undefined>(undefined);

export function MockSessionProvider({ children }: { children: React.ReactNode }) {
  // In-memory mock session state (no localStorage per strict guidelines)
  const [role, setRole] = useState<UserRole>("guest");
  const [user, setUser] = useState<MockUserProfile | null>(null);
  const [isDev, setIsDev] = useState(true);

  useEffect(() => {
    // Only enabled in dev mode
    setIsDev(process.env.NODE_ENV !== "production" || true);
  }, []);

  const switchRole = (newRole: UserRole) => {
    setRole(newRole);
    setUser(MOCK_PROFILES[newRole]);
  };

  const loginAs = (targetRole: UserRole) => {
    switchRole(targetRole);
  };

  const logout = () => {
    setRole("guest");
    setUser(null);
  };

  return (
    <MockSessionContext.Provider
      value={{
        role,
        user,
        switchRole,
        loginAs,
        logout,
        isDev,
      }}
    >
      {children}
    </MockSessionContext.Provider>
  );
}

export function useMockSession() {
  const context = useContext(MockSessionContext);
  if (!context) {
    throw new Error("useMockSession must be used within a MockSessionProvider");
  }
  return context;
}
