/**
 * ModeTabsNavigator
 * ------------------
 * Once a user has picked a mode (Home / Office / Parent / Teacher), this
 * renders a single Home/Chat/Settings bottom tab bar, but swaps in a
 * different set of 3 screens depending on `user.mode`. This keeps the
 * "shape" of the app identical across modes while each mode's content
 * lives in its own folder under src/screens/modes/<mode>/.
 */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/theme';
import { useAuth } from '../context/AuthContext';

import HomeModeHomeScreen from '../screens/modes/home/HomeModeHomeScreen';
import HomeModeChatScreen from '../screens/modes/home/HomeModeChatScreen';
import HomeModeSettingsScreen from '../screens/modes/home/HomeModeSettingsScreen';

import ParentModeHomeScreen from '../screens/modes/parent/ParentModeHomeScreen';
import ParentModeChatScreen from '../screens/modes/parent/ParentModeChatScreen';
import ParentModeSettingsScreen from '../screens/modes/parent/ParentModeSettingsScreen';

import OfficeModeHomeStack from './OfficeModeHomeStack';
import OfficeModeChatScreen from '../screens/modes/office/OfficeModeChatScreen';
import OfficeModeSettingsScreen from '../screens/modes/office/OfficeModeSettingsScreen';

import TeacherModeHomeScreen from '../screens/modes/teacher/TeacherModeHomeScreen';
import TeacherModeChatScreen from '../screens/modes/teacher/TeacherModeChatScreen';
import TeacherModeSettingsScreen from '../screens/modes/teacher/TeacherModeSettingsScreen';

const Tab = createBottomTabNavigator();

// Central lookup: mode key -> { Home, Chat, Settings, tint }.
// Adding a 5th mode later just means adding one more entry here.
const SCREENS_BY_MODE = {
  home: {
    Home: HomeModeHomeScreen,
    Chat: HomeModeChatScreen,
    Settings: HomeModeSettingsScreen,
    tint: colors.homeMode,
  },
  parent: {
    Home: ParentModeHomeScreen,
    Chat: ParentModeChatScreen,
    Settings: ParentModeSettingsScreen,
    tint: colors.parentMode,
  },
  office: {
    Home: OfficeModeHomeStack,
    Chat: OfficeModeChatScreen,
    Settings: OfficeModeSettingsScreen,
    tint: colors.officeMode,
  },
  teacher: {
    Home: TeacherModeHomeScreen,
    Chat: TeacherModeChatScreen,
    Settings: TeacherModeSettingsScreen,
    tint: colors.teacherMode,
  },
};

const ICONS = {
  Home: 'home',
  Chat: 'chatbubble',
  Settings: 'settings',
};

export default function ModeTabsNavigator() {
  const { user } = useAuth();
  // Falls back to 'parent' only as a safety net; RootNavigator should
  // never render this without a mode already chosen.
  const set = SCREENS_BY_MODE[user?.mode] || SCREENS_BY_MODE.parent;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: set.tint,
        tabBarInactiveTintColor: colors.slate,
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={focused ? ICONS[route.name] : `${ICONS[route.name]}-outline`}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Home" component={set.Home} />
      <Tab.Screen name="Chat" component={set.Chat} />
      <Tab.Screen name="Settings" component={set.Settings} />
    </Tab.Navigator>
  );
}
