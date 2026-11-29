import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { colors, spacing, radii, shadow } from '../theme/theme';
import { useAuth } from '../context/AuthContext';

// `children` renders the mode-specific controls (toggles, hours, etc.)
// above the shared account / switch-mode / sign-out block.
export default function ModeSettingsBase({ title, children }) {
  const { user, clearMode, signOut } = useAuth();

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>{title}</Text>

      {children}

      <Text style={styles.sectionTitle}>Account</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Name</Text>
          <Text style={styles.rowValue}>{user?.name || '—'}</Text>
        </View>
        <View style={[styles.row, styles.rowBorder]}>
          <Text style={styles.rowLabel}>Email</Text>
          <Text style={styles.rowValue}>{user?.email || '—'}</Text>
        </View>
        {user?.petName ? (
          <View style={[styles.row, styles.rowBorder]}>
            <Text style={styles.rowLabel}>Buddy's name</Text>
            <Text style={styles.rowValue}>{user.petName}</Text>
          </View>
        ) : null}
      </View>

      <Pressable style={styles.linkRow} onPress={clearMode}>
        <Text style={styles.linkText}>Switch mode</Text>
      </Pressable>
      <Pressable style={styles.linkRow} onPress={signOut}>
        <Text style={[styles.linkText, { color: colors.danger }]}>Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: { padding: spacing(3), paddingBottom: spacing(6) },
  title: { fontSize: 22, fontWeight: '800', color: colors.ink, marginBottom: spacing(3) },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: spacing(1.5),
    marginTop: spacing(1),
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1),
    marginBottom: spacing(3),
    ...shadow.card,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.line },
  rowLabel: { fontSize: 14, color: colors.slate },
  rowValue: { fontSize: 14, fontWeight: '700', color: colors.ink },
  linkRow: {
    backgroundColor: colors.card,
    borderRadius: radii.md,
    paddingVertical: spacing(1.75),
    alignItems: 'center',
    marginBottom: spacing(1.5),
    ...shadow.card,
  },
  linkText: { fontSize: 14, fontWeight: '700', color: colors.cobalt },
});
