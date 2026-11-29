// /**
//  * AuthContext
//  * -----------
//  * A MOCK auth + profile layer so the whole app works with zero backend.
//  * Everything here is in-memory (nothing is persisted to disk), so state
//  * resets whenever the app reloads — that's fine for prototyping, but
//  * swap it for real network calls (Firebase, Supabase, your own API, etc.)
//  * before shipping.
//  *
//  * `user` shape once signed up:
//  * {
//  *   name, email,
//  *   roles: ['parent', 'teacher', ...],  // from the "Which role defines you?" screen
//  *   petName,                            // from the "Name your pet" screen
//  *   kidName, age,                       // only asked when roles include parent/teacher
//  *   mode: 'home' | 'parent' | 'office' | 'teacher' | null,
//  * }
//  */
// import React, { createContext, useContext, useState, useMemo } from 'react';

// const AuthContext = createContext(null);

// const FAKE_DELAY = 900; // simulates network latency so loading states are visible
// const wait = (ms) => new Promise((res) => setTimeout(res, ms));

// // In-memory "database" keyed by email, so a returning user lands back on
// // the profile + mode they set up last time in this session.
// const mockUserDirectory = {};

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);

//   // --- Sign in with an existing (mock) account -----------------------
//   const signIn = async (email, password) => {
//     await wait(FAKE_DELAY);
//     if (!email || !password) throw new Error('Enter your email and password.');
//     if (password.length < 6) throw new Error('Incorrect email or password.');
//     const key = email.toLowerCase();
//     const known = mockUserDirectory[key];
//     const newUser = known || {
//       name: email.split('@')[0],
//       email,
//       roles: [],
//       petName: null,
//       kidName: null,
//       age: null,
//       mode: null,
//     };
//     setUser(newUser);
//     return newUser;
//   };

//   // --- Create a new account from the onboarding wizard ---------------
//   // profile: { name, email, password, roles, petName, kidName, age }
//   const signUp = async (profile) => {
//     await wait(FAKE_DELAY);
//     const { name, email, password, roles, petName, kidName, age } = profile;
//     if (!name || !email || !password) throw new Error('Fill in every field to continue.');
//     if (password.length < 6) throw new Error('Password must be at least 6 characters.');
//     const newUser = {
//       name,
//       email,
//       roles: roles || [],
//       petName: petName || null,
//       kidName: kidName || null,
//       age: age || null,
//       mode: null, // chosen next, on the Choose Mode screen
//     };
//     mockUserDirectory[email.toLowerCase()] = newUser;
//     setUser(newUser);
//     return newUser;
//   };

//   const sendResetEmail = async (email) => {
//     await wait(FAKE_DELAY);
//     if (!email || !email.includes('@')) throw new Error('Enter a valid email address.');
//     return true;
//   };

//   // Called from ChooseModeScreen once a user taps Home / Office / Parent / Teacher.
//   const setMode = (mode) => {
//     setUser((prev) => {
//       if (!prev) return prev;
//       const updated = { ...prev, mode };
//       const key = prev.email?.toLowerCase();
//       if (key) mockUserDirectory[key] = updated;
//       return updated;
//     });
//   };

//   // Lets a signed-in user jump back to mode selection (e.g. "Switch mode" in Settings).
//   const clearMode = () => setUser((prev) => (prev ? { ...prev, mode: null } : prev));

//   const signOut = () => setUser(null);

//   const value = useMemo(
//     () => ({ user, signIn, signUp, sendResetEmail, setMode, clearMode, signOut }),
//     [user]
//   );

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error('useAuth must be used within AuthProvider');
//   return ctx;
// }


/**
 * AuthContext
 * -----------
 * A MOCK auth + profile layer so the whole app works with zero backend.
 * Everything here is in-memory (nothing is persisted to disk), so state
 * resets whenever the app reloads — that's fine for prototyping, but
 * swap it for real network calls (Firebase, Supabase, your own API, etc.)
 * before shipping.
 *
 * `user` shape once signed up:
 * {
 *   name, email,
 *   roles: ['parent', 'teacher', ...],  // from the "Which role defines you?" screen
 *   petName,                            // from the "Name your pet" screen
 *   kidName, age,                       // only asked when roles include parent/teacher
 *   mode: 'home' | 'parent' | 'office' | 'teacher' | null,
 * }
 */
import React, { createContext, useContext, useState, useMemo } from 'react';

const AuthContext = createContext(null);

const FAKE_DELAY = 900; // simulates network latency so loading states are visible
const wait = (ms) => new Promise((res) => setTimeout(res, ms));

// In-memory "database" keyed by email, so a returning user lands back on
// the profile + mode they set up last time in this session.
const mockUserDirectory = {};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // --- Sign in with an existing (mock) account -----------------------
  const signIn = async (email, password) => {
    await wait(FAKE_DELAY);
    if (!email || !password) throw new Error('Enter your email and password.');
    const key = email.toLowerCase();
    const known = mockUserDirectory[key];

    if (known) {
      // Account exists (e.g. from signup) — password must match.
      if (known.password !== password) throw new Error('Incorrect email or password.');
      setUser(known);
      return known;
    }

    // No account on file — mock a lightweight guest-style login so the
    // rest of the app still has something to show (swap for a real
    // "account not found" error once you have a real backend).
    if (password.length < 6) throw new Error('Incorrect email or password.');
    const newUser = {
      name: email.split('@')[0],
      email,
      password,
      roles: [],
      petName: null,
      kidName: null,
      age: null,
      mode: null,
    };
    setUser(newUser);
    return newUser;
  };

  // --- Create a new account from the onboarding wizard ---------------
  // profile: { name, email, password, roles, petName, kidName, age }
  // NOTE: this saves the account but does NOT sign the user in — after
  // signup, RegisterScreen sends them to the Login screen to sign in
  // with their new credentials.
  const signUp = async (profile) => {
    await wait(FAKE_DELAY);
    const { name, email, password, roles, petName, kidName, age } = profile;
    if (!name || !email || !password) throw new Error('Fill in every field to continue.');
    if (password.length < 6) throw new Error('Password must be at least 6 characters.');
    const newUser = {
      name,
      email,
      password,
      roles: roles || [],
      petName: petName || null,
      kidName: kidName || null,
      age: age || null,
      mode: null, // chosen next, on the Choose Mode screen
    };
    mockUserDirectory[email.toLowerCase()] = newUser;
    return newUser;
  };

  const sendResetEmail = async (email) => {
    await wait(FAKE_DELAY);
    if (!email || !email.includes('@')) throw new Error('Enter a valid email address.');
    return true;
  };

  // Called from ChooseModeScreen once a user taps Home / Office / Parent / Teacher.
  const setMode = (mode) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, mode };
      const key = prev.email?.toLowerCase();
      if (key) mockUserDirectory[key] = updated;
      return updated;
    });
  };

  // Lets a signed-in user jump back to mode selection (e.g. "Switch mode" in Settings).
  const clearMode = () => setUser((prev) => (prev ? { ...prev, mode: null } : prev));

  const signOut = () => setUser(null);

  const value = useMemo(
    () => ({ user, signIn, signUp, sendResetEmail, setMode, clearMode, signOut }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}