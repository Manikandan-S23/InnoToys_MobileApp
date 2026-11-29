import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import ModeSettingsBase from '../../../components/ModeSettingsBase';
import { colors, spacing, radii, shadow } from '../../../theme/theme';

export default function TeacherModeSettingsScreen() {
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [autoGrade, setAutoGrade] = useState(true);

  return (
    <ModeSettingsBase title="Teacher Mode settings">
      <Text style={styles.sectionTitle}>Classroom</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Weekly progress digest</Text>
          <Switch value={weeklyDigest} onValueChange={setWeeklyDigest} trackColor={{ true: colors.teacherMode }} />
        </View>
        <View style={[styles.row, styles.rowBorder]}>
          <Text style={styles.rowLabel}>Auto-grade quizzes</Text>
          <Switch value={autoGrade} onValueChange={setAutoGrade} trackColor={{ true: colors.teacherMode }} />
        </View>
      </View>
    </ModeSettingsBase>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 15, fontWeight: '800', color: colors.ink, marginBottom: spacing(1.5) },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, padding: spacing(1), marginBottom: spacing(3), ...shadow.card },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing(1.5), paddingHorizontal: spacing(1.5) },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.line },
  rowLabel: { fontSize: 14, fontWeight: '600', color: colors.ink },
});
