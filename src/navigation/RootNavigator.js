/**
 * RootNavigator
 * --------------
 * The single place that decides which "phase" of the app to show, based
 * purely on AuthContext state:
 *
 *   1. No signed-in user           -> OnboardingNavigator (wizard + sign in)
 *   2. Signed in, no mode picked    -> ChooseModeScreen
 *   3. Signed in, mode picked       -> ModeTabsNavigator (Home/Chat/Settings
 *                                      for whichever mode they chose)
 *
 * Nothing else in the app needs to know about this branching — screens
 * just call `signUp`/`signIn`/`setMode`/`clearMode`/`signOut` from
 * AuthContext, and this component reacts automatically.
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';

import OnboardingNavigator from './OnboardingNavigator';
import ChooseModeScreen from '../screens/onboarding/ChooseModeScreen';
import ModeTabsNavigator from './ModeTabsNavigator';

export default function RootNavigator() {
  const { user } = useAuth();

  let content;
  if (!user) {
    content = <OnboardingNavigator />;
  } else if (!user.mode) {
    content = <ChooseModeScreen />;
  } else {
    content = <ModeTabsNavigator />;
  }

  return <NavigationContainer>{content}</NavigationContainer>;
}
