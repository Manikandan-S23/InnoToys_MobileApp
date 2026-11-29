/**
 * Screen 4 — Which role defines you?
 * ------------------------------------
 * Multi-select chip picker (a user can be e.g. both "Parent" and
 * "Software Developer"). Selected roles are stored in OnboardingContext
 * and later decide:
 *   - whether Signup (screen 5) asks for a child's name/age
 *   - nothing else is gated by role right now, but it's there for future
 *     personalization (e.g. surfacing a "Doctor" or "Lawyer" quick-tile).
 */
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors, spacing } from '../../theme/theme';
import RoleChips from '../../components/RoleChips';
import PillButton from '../../components/PillButton';
import { useOnboarding, ROLE_OPTIONS } from '../../context/OnboardingContext';

export default function UserRoleScreen({ navigation }) {
  const { roles, toggleRole } = useOnboarding();

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Which role defines you?</Text>
        <Text style={styles.subtitle}>Select all that apply! I'm a…</Text>

        <RoleChips options={ROLE_OPTIONS} selected={roles} onToggle={toggleRole} />
      </ScrollView>

      <View style={styles.footer}>
        <PillButton
          title="Continue"
          disabled={roles.length === 0}
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  content: { paddingHorizontal: spacing(3), paddingTop: spacing(6), paddingBottom: spacing(3) },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink, marginBottom: 6 },
  subtitle: { fontSize: 14, color: colors.slate, marginBottom: spacing(3) },
  footer: { paddingHorizontal: spacing(3), paddingBottom: spacing(4) },
});
