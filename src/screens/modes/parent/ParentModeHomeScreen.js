import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Pressable } from 'react-native';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import FieldInput from '../../../components/FieldInput';
import { useAuth } from '../../../context/AuthContext';

/**
 * Parent Mode — Home tab
 * -----------------------
 * The main parent dashboard: today's interaction minutes, session count,
 * the allowed usage window, 4 activity tiles, and the "Quick controls"
 * panel (pause, daily limit, allowed window, session/break length).
 *
 * Tapping "Study" (or Stories/Quizz) jumps to the Settings tab, which
 * doubles as the "Sessions" content-management screen (see
 * ParentModeSettingsScreen.js). Tapping "Happy" jumps to the Chat tab,
 * which shows the Conversations feed (ParentModeChatScreen.js) — this
 * mirrors the arrows drawn in the reference design between these screens.
 */

// `target` says which sibling tab tapping this tile should open.
const ACTIVITY = [
  { id: 'a1', emoji: '📖', label: 'Stories', note: '2 stories completed', target: 'Settings' },
  { id: 'a2', emoji: '🧠', label: 'Quizz', note: '2 quizzes completed', target: 'Settings' },
  { id: 'a3', emoji: '🎒', label: 'Study', note: '1 task completed', target: 'Settings' },
  { id: 'a4', emoji: '😊', label: 'Happy', note: 'is happy, view chat', target: 'Chat' },
];

export default function ParentModeHomeScreen({ navigation }) {
  const { user } = useAuth();
  const kidName = user?.kidName || 'Your kid';
  const minutesUsed = 120;
  const minutesLimit = 240;
  const progress = minutesUsed / minutesLimit;

  const [paused, setPaused] = useState(false);
  const [dailyLimit, setDailyLimit] = useState('60');
  const [windowStart, setWindowStart] = useState('15:00');
  const [windowEnd, setWindowEnd] = useState('19:00');
  const [sessionLength, setSessionLength] = useState('12');
  const [breakLength, setBreakLength] = useState('3');

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll}>
      <Text style={styles.eyebrow}>Learning &amp; child support</Text>
      <Text style={styles.title}>Parent Mode</Text>

      <View style={styles.heroCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.heroGreeting}>Hi, {user?.name || 'there'}</Text>
          <Text style={styles.heroSub}>{kidName}, interacted today</Text>
          <Text style={styles.heroMinutes}>
            {minutesUsed}/{minutesLimit} min
          </Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
        </View>
        <Text style={styles.heroMascot}>🐿️</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Sessions</Text>
          <Text style={styles.statValue}>3</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Allowed</Text>
          <Text style={styles.statValue}>{windowStart.slice(0, 2)}–{windowEnd.slice(0, 2)}pm</Text>
        </View>
      </View>

      <View style={styles.activityGrid}>
        {ACTIVITY.map((a) => (
          <Pressable
            key={a.id}
            style={styles.activityCard}
            onPress={() => navigation.navigate(a.target)}
          >
            <Text style={styles.activityEmoji}>{a.emoji}</Text>
            <Text style={styles.activityLabel}>{a.label}</Text>
            <Text style={styles.activityNote}>
              {a.label === 'Happy' ? `${kidName} ${a.note}` : a.note}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.controlsCard}>
        <Text style={styles.controlsTitle}>Quick controls</Text>

        <View style={styles.controlRow}>
          <Text style={styles.controlLabel}>Pause {kidName} now</Text>
          <Switch value={paused} onValueChange={setPaused} trackColor={{ true: colors.parentMode }} />
        </View>

        <View style={styles.controlRow}>
          <Text style={styles.controlLabel}>Daily time limit (min)</Text>
          <FieldInput
            value={dailyLimit}
            onChangeText={setDailyLimit}
            keyboardType="number-pad"
            style={styles.miniInput}
          />
        </View>

        <View style={styles.controlRow}>
          <Text style={styles.controlLabel}>Allowed window</Text>
          <View style={styles.timeRow}>
            <FieldInput value={windowStart} onChangeText={setWindowStart} style={styles.timeInput} />
            <FieldInput value={windowEnd} onChangeText={setWindowEnd} style={styles.timeInput} />
          </View>
        </View>

        <View style={styles.controlRow}>
          <Text style={styles.controlLabel}>Study session length (min)</Text>
          <FieldInput
            value={sessionLength}
            onChangeText={setSessionLength}
            keyboardType="number-pad"
            style={styles.miniInput}
          />
        </View>

        <View style={styles.controlRow}>
          <Text style={styles.controlLabel}>Break length (min)</Text>
          <FieldInput
            value={breakLength}
            onChangeText={setBreakLength}
            keyboardType="number-pad"
            style={styles.miniInput}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: { padding: spacing(3), paddingBottom: spacing(6) },
  eyebrow: { fontSize: 13, color: colors.slate, marginBottom: 2 },
  title: { fontSize: 24, fontWeight: '800', color: colors.ink, marginBottom: spacing(2.5) },

  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2.5),
    marginBottom: spacing(2.5),
    ...shadow.card,
  },
  heroGreeting: { fontSize: 18, fontWeight: '800', color: colors.ink },
  heroSub: { fontSize: 13, color: colors.slate, marginTop: 2, marginBottom: spacing(1) },
  heroMinutes: { fontSize: 28, fontWeight: '800', color: colors.ink, marginBottom: spacing(1) },
  progressTrack: {
    height: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.line,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: radii.pill, backgroundColor: colors.sunburst },
  heroMascot: { fontSize: 44, marginLeft: spacing(1.5) },

  statsRow: { flexDirection: 'row', marginBottom: spacing(2.5), gap: spacing(1.5) },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2),
    ...shadow.card,
  },
  statLabel: { fontSize: 13, color: colors.slate, marginBottom: 6 },
  statValue: { fontSize: 20, fontWeight: '800', color: colors.ink },

  activityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing(2.5),
  },
  activityCard: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: radii.md,
    padding: spacing(1.75),
    marginBottom: spacing(1.5),
    alignItems: 'center',
    ...shadow.card,
  },
  activityEmoji: { fontSize: 24, marginBottom: 6 },
  activityLabel: { fontSize: 14, fontWeight: '700', color: colors.ink, marginBottom: 2 },
  activityNote: { fontSize: 11, color: colors.success, textAlign: 'center' },

  controlsCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2.5),
    ...shadow.card,
  },
  controlsTitle: { fontSize: 16, fontWeight: '800', color: colors.ink, marginBottom: spacing(2) },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(2),
  },
  controlLabel: { fontSize: 14, color: colors.ink, flex: 1, paddingRight: spacing(1) },
  miniInput: { width: 76, marginBottom: 0 },
  timeRow: { flexDirection: 'row', gap: spacing(1) },
  timeInput: { width: 76, marginBottom: 0 },
});
