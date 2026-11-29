/**
 * RoleChips
 * ---------
 * Flow-wrap of pill-shaped, multi-select chips used on the
 * "Which role defines you?" onboarding screen. Selected chips get a
 * solid orange fill; unselected ones are a plain gray outline.
 */
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radii, spacing } from '../theme/theme';

export default function RoleChips({ options, selected, onToggle }) {
  return (
    <View style={styles.wrap}>
      {options.map((opt) => {
        const active = selected.includes(opt.key);
        return (
          <Pressable
            key={opt.key}
            onPress={() => onToggle(opt.key)}
            style={[styles.chip, active && styles.chipActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing(1.25) },
  chip: {
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radii.pill,
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1.25),
    backgroundColor: colors.card,
  },
  chipActive: {
    backgroundColor: colors.sunburst,
    borderColor: colors.sunburst,
  },
  label: { fontSize: 14, fontWeight: '600', color: colors.ink },
  labelActive: { color: colors.ink, fontWeight: '800' },
});
