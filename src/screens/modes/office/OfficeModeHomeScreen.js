/**
 * OfficeModeHomeScreen
 * ---------------------
 * PROFESSION-AWARE (NEW): originally this dashboard only ever spoke to a
 * doctor. It now reads `profession` from OfficeDataContext and renders
 * one of two layouts:
 *   - 'doctor' — appointments / tasks / voice notes / knowledge library
 *     (the original spec, unchanged)
 *   - 'lawyer' — hearings / tasks / deadlines / my cases (matches the
 *     "Office mode - Lawyer" spec PDF)
 * Both share the same shell (sync banner, schedule + tasks cards, next
 * reminder) so the two feel like one consistent product, just tuned to
 * the profession.
 */
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import { useAuth } from '../../../context/AuthContext';
import { useOfficeData } from '../../../context/OfficeDataContext';

export default function OfficeModeHomeScreen({ navigation }) {
  const { user } = useAuth();
  const { profession, schedule, tasks, toggleTask, voiceNotes, cases, sync } = useOfficeData();
  const isLawyer = profession === 'lawyer';

  const doneCount = tasks.filter((t) => t.done).length;
  const pendingCount = tasks.length - doneCount;
  const appointmentsCompleted = 2; // demo figure — would derive from "past" schedule items
  const nextTask = tasks.find((t) => !t.done);
  const needsSync = !sync.calendarConnected || !sync.emailConnected;

  const activeCases = cases.filter((c) => !c.archived);
  const upcomingHearing = activeCases
    .map((c) => c.nextHearing && { ...c.nextHearing, caseName: c.name })
    .find(Boolean);
  const deadlinesCount = schedule.filter((s) => /deadline/i.test(s.title)).length + (isLawyer ? 1 : 0);

  const go = (screen) => navigation && navigation.navigate(screen);

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll}>
      <Text style={styles.eyebrow}>OFFICE MODE</Text>
      <Text style={styles.greeting}>
        Hi, {isLawyer ? 'Adv.' : 'Dr.'} {user?.name || 'there'}
      </Text>
      <Text style={styles.subGreeting}>Today's overview</Text>

      {needsSync && (
        <Pressable style={styles.syncBanner} onPress={() => go('OfficeSyncApps')}>
          <View style={styles.syncIconWrap}>
            <Ionicons name="sync" size={18} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.syncBannerTitle}>Sync your calendar & email</Text>
            <Text style={styles.syncBannerBody}>
              Connect Google or Outlook so I can help you stay on schedule.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#fff" />
        </Pressable>
      )}

      <View style={styles.overviewRow}>
        {isLawyer ? (
          <>
            <OverviewStat icon="briefcase-outline" value={schedule.length} label="Hearings" />
            <OverviewStat icon="checkbox-outline" value={tasks.length} label="Tasks" />
            <OverviewStat icon="alarm-outline" value={deadlinesCount} label="Deadlines" />
          </>
        ) : (
          <>
            <OverviewStat icon="calendar-outline" value={appointmentsCompleted} label="Appointments completed" />
            <OverviewStat icon="checkbox-outline" value={pendingCount} label="Pending tasks" />
            <OverviewStat icon="mic-outline" value={voiceNotes.length} label="Voice notes recorded" />
          </>
        )}
      </View>

      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Today's schedule</Text>
        <Pressable onPress={() => go('OfficeSchedule')}>
          <Text style={styles.viewAll}>View all</Text>
        </Pressable>
      </View>
      <View style={styles.card}>
        {schedule.slice(0, 4).map((m, i) => (
          <View key={m.id} style={[styles.meetingRow, i < 3 && styles.rowBorder]}>
            <View style={styles.timeBadge}>
              <Text style={styles.timeBadgeText}>{m.time}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.meetingTitle}>{m.title}</Text>
              <Text style={styles.meetingSub}>{m.location}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Today's Tasks</Text>
        <Pressable onPress={() => go('OfficeTasks')}>
          <Text style={styles.viewAll}>View all</Text>
        </Pressable>
      </View>
      <View style={styles.card}>
        {tasks.slice(0, 3).map((t, i) => (
          <Pressable
            key={t.id}
            onPress={() => toggleTask(t.id)}
            style={[styles.taskRow, i < 2 && styles.rowBorder]}
          >
            <View style={[styles.checkbox, t.done && styles.checkboxDone]}>
              {t.done && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.taskLabel, t.done && styles.taskLabelDone]}>{t.label}</Text>
              {!!t.sub && <Text style={styles.taskSub}>{t.sub}</Text>}
            </View>
          </Pressable>
        ))}
      </View>

      {isLawyer && upcomingHearing && (
        <View style={styles.reminderCard}>
          <Ionicons name="alarm-outline" size={18} color={colors.officeMode} />
          <View style={{ marginLeft: spacing(1.5) }}>
            <Text style={styles.reminderTitle}>Next Hearing</Text>
            <Text style={styles.reminderBody}>
              {upcomingHearing.caseName} · {upcomingHearing.date}
              {upcomingHearing.time ? `, ${upcomingHearing.time}` : ''}
            </Text>
          </View>
        </View>
      )}
      {!isLawyer && nextTask && (
        <View style={styles.reminderCard}>
          <Ionicons name="alarm-outline" size={18} color={colors.officeMode} />
          <View style={{ marginLeft: spacing(1.5) }}>
            <Text style={styles.reminderTitle}>Next reminder</Text>
            <Text style={styles.reminderBody}>{nextTask.label}{nextTask.time ? ` · ${nextTask.time}` : ''}</Text>
          </View>
        </View>
      )}

      {isLawyer ? (
        <>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>My cases</Text>
            <Pressable onPress={() => go('OfficeMyCases')}>
              <Text style={styles.viewAll}>View all</Text>
            </Pressable>
          </View>
          <View style={styles.card}>
            {activeCases.slice(0, 4).map((c, i) => (
              <Pressable
                key={c.id}
                onPress={() => navigation && navigation.navigate('OfficeCaseDetail', { caseId: c.id })}
                style={[styles.caseRow, i < Math.min(activeCases.length, 4) - 1 && styles.rowBorder]}
              >
                <Ionicons name="briefcase-outline" size={18} color={colors.officeMode} style={{ marginRight: spacing(1.5) }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.meetingTitle}>{c.name}</Text>
                  <Text style={styles.meetingSub}>{[c.type, c.court].filter(Boolean).join(' · ')}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.slate} />
              </Pressable>
            ))}
          </View>
        </>
      ) : (
        <>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Voice notes</Text>
            <Pressable onPress={() => go('OfficeVoiceNotes')}>
              <Text style={styles.viewAll}>View all</Text>
            </Pressable>
          </View>

          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Knowledge library</Text>
            <Pressable onPress={() => go('OfficeKnowledgeLibrary')}>
              <Text style={styles.viewAll}>View all</Text>
            </Pressable>
          </View>
        </>
      )}

      <View style={styles.assistantCard}>
        <Text style={styles.assistantEyebrow}>AI ASSISTANT</Text>
        <Text style={styles.assistantTitle}>
          {isLawyer ? 'Want me to prep for a hearing?' : 'Want me to schedule something?'}
        </Text>
        <Text style={styles.assistantBody}>
          {isLawyer
            ? "Ask in Chat and I'll pull the case file, flag deadlines, and set reminders."
            : "Ask in Chat and I'll find a slot, send invites, and add reminders."}
        </Text>
      </View>
    </ScrollView>
  );
}

function OverviewStat({ icon, value, label }) {
  return (
    <View style={styles.statCard}>
      <Ionicons name={icon} size={18} color={colors.officeMode} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: { padding: spacing(3), paddingBottom: spacing(6) },
  eyebrow: { fontSize: 12, fontWeight: '800', color: colors.slate, letterSpacing: 1, marginBottom: 4 },
  greeting: { fontSize: 22, fontWeight: '800', color: colors.ink },
  subGreeting: { fontSize: 13, color: colors.slate, marginBottom: spacing(2), marginTop: 2 },

  syncBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.officeMode,
    borderRadius: radii.lg,
    padding: spacing(2),
    marginBottom: spacing(3),
    ...shadow.card,
  },
  syncIconWrap: {
    width: 34,
    height: 34,
    borderRadius: radii.sm,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing(1.5),
  },
  syncBannerTitle: { fontSize: 13, fontWeight: '800', color: '#fff' },
  syncBannerBody: { fontSize: 11, color: '#D9E2F1', marginTop: 2 },

  overviewRow: { flexDirection: 'row', marginBottom: spacing(3) },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1.5),
    marginRight: spacing(1),
    alignItems: 'flex-start',
    ...shadow.card,
  },
  statValue: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: spacing(1) },
  statLabel: { fontSize: 10, color: colors.slate, marginTop: 2 },

  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(1.5),
  },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.ink },
  viewAll: { fontSize: 13, fontWeight: '700', color: colors.officeMode },

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1),
    marginBottom: spacing(3),
    ...shadow.card,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },

  meetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  timeBadge: {
    backgroundColor: '#EEF3FA',
    borderRadius: radii.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: spacing(1.5),
  },
  timeBadgeText: { fontSize: 12, fontWeight: '700', color: colors.cobalt },
  meetingTitle: { fontSize: 14, fontWeight: '700', color: colors.ink },
  meetingSub: { fontSize: 12, color: colors.slate, marginTop: 2 },

  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing(1.5),
  },
  checkboxDone: { backgroundColor: colors.officeMode, borderColor: colors.officeMode },
  checkmark: { color: '#fff', fontSize: 13, fontWeight: '800' },
  taskLabel: { fontSize: 14, color: colors.ink, flex: 1 },
  taskLabelDone: { color: colors.slate, textDecorationLine: 'line-through' },
  taskSub: { fontSize: 11, color: colors.slate, marginTop: 2 },

  caseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },

  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    borderRadius: radii.lg,
    padding: spacing(2),
    marginBottom: spacing(3),
  },
  reminderTitle: { fontSize: 11, fontWeight: '800', color: colors.slate },
  reminderBody: { fontSize: 13, fontWeight: '700', color: colors.ink, marginTop: 2 },

  assistantCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2.5),
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  assistantEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.officeMode,
    letterSpacing: 1,
    marginBottom: 6,
  },
  assistantTitle: { fontSize: 15, fontWeight: '800', color: colors.ink, marginBottom: 4 },
  assistantBody: { fontSize: 13, color: colors.slate, lineHeight: 19 },
});
