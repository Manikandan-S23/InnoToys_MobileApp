/**
 * OfficeModeHomeStack
 * ---------------------
 * NEW: Office mode's Home tab used to be a single flat screen. The
 * doctor-focused spec adds several drill-down screens reached via
 * "View all" links and a sync banner, each with its own back arrow —
 * that's a stack, not more tabs. This wraps OfficeModeHomeScreen as the
 * root and adds the new screens as pushes on top of it, while Chat and
 * Settings (in ModeTabsNavigator) stay exactly as they were.
 */
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import OfficeModeHomeScreen from '../screens/modes/office/OfficeModeHomeScreen';
import OfficeSyncAppsScreen from '../screens/modes/office/OfficeSyncAppsScreen';
import OfficeTasksScreen from '../screens/modes/office/OfficeTasksScreen';
import OfficeScheduleScreen from '../screens/modes/office/OfficeScheduleScreen';
import OfficeVoiceNotesScreen from '../screens/modes/office/OfficeVoiceNotesScreen';
import OfficeKnowledgeLibraryScreen from '../screens/modes/office/OfficeKnowledgeLibraryScreen';
// NEW — Lawyer persona's "My cases" flow (list, add form, case detail).
import OfficeMyCasesScreen from '../screens/modes/office/OfficeMyCasesScreen';
import OfficeAddCaseScreen from '../screens/modes/office/OfficeAddCaseScreen';
import OfficeCaseDetailScreen from '../screens/modes/office/OfficeCaseDetailScreen';

const Stack = createNativeStackNavigator();

export default function OfficeModeHomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OfficeHomeRoot" component={OfficeModeHomeScreen} />
      <Stack.Screen name="OfficeSyncApps" component={OfficeSyncAppsScreen} />
      <Stack.Screen name="OfficeTasks" component={OfficeTasksScreen} />
      <Stack.Screen name="OfficeSchedule" component={OfficeScheduleScreen} />
      <Stack.Screen name="OfficeVoiceNotes" component={OfficeVoiceNotesScreen} />
      <Stack.Screen name="OfficeKnowledgeLibrary" component={OfficeKnowledgeLibraryScreen} />
      <Stack.Screen name="OfficeMyCases" component={OfficeMyCasesScreen} />
      <Stack.Screen name="OfficeAddCase" component={OfficeAddCaseScreen} />
      <Stack.Screen name="OfficeCaseDetail" component={OfficeCaseDetailScreen} />
    </Stack.Navigator>
  );
}
