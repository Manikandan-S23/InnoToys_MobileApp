/**
 * Teacher Mode — Home tab
 * -------------------------
 * Not detailed in the reference PDF (which only spec'd Home mode and
 * Parent mode home screens in depth), but the app's "Choose mode" list
 * does include Teacher mode, so this follows the same visual language
 * as the other dashboards: a stats strip, a scrollable list of students
 * with progress, and a way to assign a lesson kit to the whole class.
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, FlatList } from 'react-native';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import { useAuth } from '../../../context/AuthContext';

const STUDENTS = [
  { id: 's1', name: 'Sam K.', progress: 0.8 },
  { id: 's2', name: 'Priya R.', progress: 0.55 },
  { id: 's3', name: 'Marcus T.', progress: 0.3 },
  { id: 's4', name: 'Aiko N.', progress: 0.95 },
];

const LESSONS = [
  { id: 'l1', label: 'Story time', emoji: '📖' },
  { id: 'l2', label: 'Science quiz', emoji: '🔬' },
  { id: 'l3', label: 'Math drill', emoji: '🔢' },
];

export default function TeacherModeHomeScreen() {
  const { user } = useAuth();
  const [assignedLesson, setAssignedLesson] = useState(null);
  const classAverage = Math.round(
    (STUDENTS.reduce((sum, s) => sum + s.progress, 0) / STUDENTS.length) * 100
  );

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll}>
      <Text style={styles.eyebrow}>TEACHER MODE</Text>
      <Text style={styles.greeting}>Hi {user?.name || 'Teacher'} 🍎</Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{STUDENTS.length}</Text>
          <Text style={styles.statLabel}>Students</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{classAverage}%</Text>
          <Text style={styles.statLabel}>Avg. progress</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Assign to the class</Text>
      <FlatList
        data={LESSONS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingRight: spacing(2) }}
        renderItem={({ item }) => {
          const active = assignedLesson === item.id;
          return (
            <Pressable
              onPress={() => setAssignedLesson(item.id)}
              style={[styles.lessonCard, active && styles.lessonCardActive]}
            >
              <Text style={styles.lessonEmoji}>{item.emoji}</Text>
              <Text style={styles.lessonLabel}>{item.label}</Text>
              {active && <Text style={styles.lessonAssigned}>Assigned ✓</Text>}
            </Pressable>
          );
        }}
      />

      <Text style={styles.sectionTitle}>Class roster</Text>
      <View style={styles.card}>
        {STUDENTS.map((s, i) => (
          <View key={s.id} style={[styles.row, i < STUDENTS.length - 1 && styles.rowBorder]}>
            <Text style={styles.rowLabel}>{s.name}</Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${s.progress * 100}%` }]} />
            </View>
            <Text style={styles.rowPct}>{Math.round(s.progress * 100)}%</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: { padding: spacing(3), paddingBottom: spacing(6) },
  eyebrow: { fontSize: 12, fontWeight: '800', color: colors.slate, letterSpacing: 1, marginBottom: 4 },
  greeting: { fontSize: 22, fontWeight: '800', color: colors.ink, marginBottom: spacing(2.5) },

  statsRow: { flexDirection: 'row', gap: spacing(1.5), marginBottom: spacing(3) },
  statCard: { flex: 1, backgroundColor: colors.card, borderRadius: radii.md, paddingVertical: spacing(2), alignItems: 'center', ...shadow.card },
  statValue: { fontSize: 20, fontWeight: '800', color: colors.teacherMode },
  statLabel: { fontSize: 11, color: colors.slate, marginTop: 2 },

  sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.ink, marginBottom: spacing(1.5) },

  lessonCard: {
    width: 120,
    height: 100,
    borderRadius: radii.md,
    backgroundColor: colors.card,
    marginRight: spacing(1.5),
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  lessonCardActive: { borderWidth: 2, borderColor: colors.teacherMode },
  lessonEmoji: { fontSize: 26, marginBottom: 6 },
  lessonLabel: { fontSize: 12, fontWeight: '700', color: colors.ink, textAlign: 'center' },
  lessonAssigned: { fontSize: 10, fontWeight: '800', color: colors.teacherMode, marginTop: 4 },

  card: { backgroundColor: colors.card, borderRadius: radii.lg, padding: spacing(1), ...shadow.card },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing(1.5), paddingHorizontal: spacing(1.5) },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  rowLabel: { fontSize: 14, fontWeight: '700', color: colors.ink, width: 90 },
  barTrack: { flex: 1, height: 6, borderRadius: radii.pill, backgroundColor: colors.line, marginHorizontal: spacing(1.5), overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: radii.pill, backgroundColor: colors.teacherMode },
  rowPct: { fontSize: 12, fontWeight: '700', color: colors.ink, width: 34, textAlign: 'right' },
});
