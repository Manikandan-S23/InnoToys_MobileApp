import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import ModeSettingsBase from '../../../components/ModeSettingsBase';
import FieldInput from '../../../components/FieldInput';
import { colors, spacing, radii, shadow } from '../../../theme/theme';

export default function OfficeModeSettingsScreen() {
  const [autoSchedule, setAutoSchedule] = useState(true);
  const [dailySummary, setDailySummary] = useState(true);
  const [workStart, setWorkStart] = useState('09:00');
  const [workEnd, setWorkEnd] = useState('18:00');

  return (
    <ModeSettingsBase title="Office Mode settings">
      <Text style={styles.sectionTitle}>Working hours</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Start</Text>
          <FieldInput value={workStart} onChangeText={setWorkStart} style={styles.miniInput} />
        </View>
        <View style={[styles.row, styles.rowBorder]}>
          <Text style={styles.rowLabel}>End</Text>
          <FieldInput value={workEnd} onChangeText={setWorkEnd} style={styles.miniInput} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Assistant</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Auto-schedule meetings</Text>
          <Switch value={autoSchedule} onValueChange={setAutoSchedule} trackColor={{ true: colors.officeMode }} />
        </View>
        <View style={[styles.row, styles.rowBorder]}>
          <Text style={styles.rowLabel}>Daily summary email</Text>
          <Switch value={dailySummary} onValueChange={setDailySummary} trackColor={{ true: colors.officeMode }} />
        </View>
      </View>
    </ModeSettingsBase>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 15, fontWeight: '800', color: colors.ink, marginBottom: spacing(1.5) },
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
    alignItems: 'center',
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.line },
  rowLabel: { fontSize: 14, fontWeight: '600', color: colors.ink },
  miniInput: { width: 90, marginBottom: 0 },
});
