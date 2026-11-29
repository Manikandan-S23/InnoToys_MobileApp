/**
 * App.js — entry point
 * ----------------------
 * Two context providers wrap the whole app:
 *   - AuthContext: the signed-in user's profile, roles, pet name, and mode
 *   - OnboardingContext: transient wizard state (pet name draft, selected
 *     role chips) that only exists WHILE a new user is signing up
 *
 * RootNavigator reads AuthContext to decide what to render (see its own
 * comments for the exact routing logic).
 */
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import { OnboardingProvider } from './src/context/OnboardingContext';
import { OfficeDataProvider } from './src/context/OfficeDataContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <AuthProvider>
      <OnboardingProvider>
        <OfficeDataProvider>
          <StatusBar style="dark" />
          <RootNavigator />
        </OfficeDataProvider>
      </OnboardingProvider>
    </AuthProvider>
  );
}
