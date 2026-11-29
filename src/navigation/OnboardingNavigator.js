/**
 * OnboardingNavigator
 * --------------------
 * The stack a brand-new (signed-out) user walks through, screens 1-5 from
 * the PDF: Splash -> Assemble -> Name pet -> Which role -> Signup.
 * Sign In / Forgot Password are also included here so a RETURNING user
 * can skip the wizard entirely via the "Log in" link on the splash screen.
 */
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import OnboardingScreen from '../screens/onboarding/OnboardingScreen';
import AssembleToyScreen from '../screens/onboarding/AssembleToyScreen';
import NamePetScreen from '../screens/onboarding/NamePetScreen';
import UserRoleScreen from '../screens/onboarding/UserRoleScreen';
import RegisterScreen from '../screens/onboarding/RegisterScreen';
import SignInScreen from '../screens/SignInScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';

const Stack = createNativeStackNavigator();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="AssembleToy" component={AssembleToyScreen} />
      <Stack.Screen name="NamePet" component={NamePetScreen} />
      <Stack.Screen name="UserRole" component={UserRoleScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
}
