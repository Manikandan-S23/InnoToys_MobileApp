import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import ModeSettingsBase from '../../../components/ModeSettingsBase';
import { colors, spacing, radii, shadow } from '../../../theme/theme';

export default function HomeModeSettingsScreen() {
  const [notifyMotion, setNotifyMotion] = useState(true);
  const [notifyDoors, setNotifyDoors] = useState(true);
  const [nightMode, setNightMode] = useState(false);

  return (
    <ModeSettingsBase title="Home Mode settings">
      <Text style={styles.sectionTitle}>Alerts</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Motion detected</Text>
          <Switch value={notifyMotion} onValueChange={setNotifyMotion} trackColor={{ true: colors.homeMode }} />
        </View>
        <View style={[styles.row, styles.rowBorder]}>
          <Text style={styles.rowLabel}>Door / window opened</Text>
          <Switch value={notifyDoors} onValueChange={setNotifyDoors} trackColor={{ true: colors.homeMode }} />
        </View>
        <View style={[styles.row, styles.rowBorder]}>
          <Text style={styles.rowLabel}>Night mode (extra sensitive)</Text>
          <Switch value={nightMode} onValueChange={setNightMode} trackColor={{ true: colors.homeMode }} />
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
});
