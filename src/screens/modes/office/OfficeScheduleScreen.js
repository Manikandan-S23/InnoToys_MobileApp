/**
 * OfficeScheduleScreen — NEW FEATURE
 * ------------------------------------
 * Matches "3. Schedule" from the spec: a vertical day-timeline of
 * appointments/surgery/meetings, reachable from Home's
 * "Today's schedule -> View all" link. Simple day-forward/back arrows
 * are mocked (single day of demo data) but wired up for future dates.
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import { useOfficeData } from '../../../context/OfficeDataContext';

const DAY_LABEL = 'May 20, Monday';

export default function OfficeScheduleScreen({ navigation }) {
  const { schedule } = useOfficeData();
  const [dayLabel] = useState(DAY_LABEL);

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        {navigation && (
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.ink} />
          </Pressable>
        )}
        <Text style={styles.headerTitle}>Schedule</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.dayNav}>
        <Pressable hitSlop={10}>
          <Ionicons name="chevron-back" size={18} color={colors.slate} />
        </Pressable>
        <Text style={styles.dayLabel}>{dayLabel}</Text>
        <Pressable hitSlop={10}>
          <Ionicons name="chevron-forward" size={18} color={colors.slate} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {schedule.map((item, i) => (
          <View key={item.id} style={styles.row}>
            <View style={styles.timeCol}>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            <View style={styles.lineCol}>
              <View style={[styles.dot, { backgroundColor: item.color }]} />
              {i < schedule.length - 1 && <View style={styles.line} />}
            </View>
            <View style={styles.eventCard}>
              <View style={[styles.eventIcon, { backgroundColor: `${item.color}22` }]}>
                <Ionicons name={item.icon} size={16} color={item.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.eventTitle}>{item.title}</Text>
                <Text style={styles.eventSub}>{item.location}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing(3),
    paddingTop: spacing(6),
    paddingBottom: spacing(2),
  },
  backBtn: { width: 22 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: colors.ink },

  dayNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing(2),
  },
  dayLabel: { fontSize: 14, fontWeight: '700', color: colors.ink, marginHorizontal: spacing(2) },

  scroll: { paddingHorizontal: spacing(3), paddingBottom: spacing(6) },

  row: { flexDirection: 'row' },
  timeCol: { width: 64, paddingTop: spacing(1.5) },
  time: { fontSize: 12, fontWeight: '700', color: colors.slate },

  lineCol: { width: 20, alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, marginTop: spacing(1.75) },
  line: { width: 2, flex: 1, backgroundColor: colors.line, marginTop: 2 },

  eventCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1.5),
    marginBottom: spacing(2),
    marginLeft: spacing(1),
    ...shadow.card,
  },
  eventIcon: {
    width: 34,
    height: 34,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing(1.5),
  },
  eventTitle: { fontSize: 14, fontWeight: '700', color: colors.ink },
  eventSub: { fontSize: 12, color: colors.slate, marginTop: 2 },
});
