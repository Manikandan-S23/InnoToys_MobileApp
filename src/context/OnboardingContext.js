/**
 * OnboardingContext
 * -----------------
 * Holds the "in-progress" answers a new user gives while walking through
 * the onboarding wizard (Splash -> Assemble -> Name pet -> Roles -> Signup).
 *
 * Why a separate context from AuthContext?
 * The wizard answers (pet name, selected roles) are collected across
 * several screens BEFORE the account technically exists. Once the user
 * hits "Confirm" on the Signup screen, RegisterScreen reads everything
 * out of here and bundles it into a single AuthContext.signUp(...) call.
 * After that, AuthContext.user is the single source of truth and this
 * context's job is done (it simply gets reset if the user signs out).
 */
import React, { createContext, useContext, useState, useMemo } from 'react';

const OnboardingContext = createContext(null);

// The exact chip set from the "Which role defines you?" screen.
export const ROLE_OPTIONS = [
  { key: 'doctor', label: 'Doctor' },
  { key: 'parent', label: 'Parent' },
  { key: 'teacher', label: 'Teacher' },
  { key: 'lawyer', label: 'Lawyer' },
  { key: 'software_developer', label: 'Software Developer' },
  { key: 'entrepreneur', label: 'Entrepreneur' },
  { key: 'ios_developer', label: 'iOS Developer' },
  { key: 'project_manager', label: 'Project Manager' },
  { key: 'health_wellness', label: 'Health & Wellness' },
  { key: 'arts_creativity', label: 'Arts & Creativity' },
];

// Roles that imply the user is responsible for a specific child, so the
// Signup screen should ask for the child's name + age ("if applicable").
export const CHILD_RELATED_ROLES = ['parent', 'teacher'];

export function OnboardingProvider({ children }) {
  const [petName, setPetName] = useState('');
  // Multi-select: an array of role keys, e.g. ['parent', 'teacher'].
  const [roles, setRoles] = useState([]);

  // Toggle a single role chip on/off — used by UserRoleScreen.
  const toggleRole = (key) => {
    setRoles((prev) =>
      prev.includes(key) ? prev.filter((r) => r !== key) : [...prev, key]
    );
  };

  // Clears wizard state — called after sign-out so a new onboarding run
  // (or a different account on the same device) starts fresh.
  const resetOnboarding = () => {
    setPetName('');
    setRoles([]);
  };

  const value = useMemo(
    () => ({ petName, setPetName, roles, toggleRole, resetOnboarding }),
    [petName, roles]
  );

  return (
    <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider');
  return ctx;
}
