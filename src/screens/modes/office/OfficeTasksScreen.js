/**
 * OfficeTasksScreen — NEW FEATURE
 * --------------------------------
 * Matches "2. Tasks" from the spec: a dedicated Tasks screen reachable
 * from Home's "Today's Tasks -> View all" link, with Today / All Tasks
 * tabs and collapsible Pending / Completed sections.
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import { useOfficeData } from '../../../context/OfficeDataContext';

export default function OfficeTasksScreen({ navigation }) {
  const { tasks, toggleTask } = useOfficeData();
  const [tab, setTab] = useState('today'); // 'today' | 'all'
  const [pendingOpen, setPendingOpen] = useState(true);
  const [completedOpen, setCompletedOpen] = useState(true);

  const pending = tasks.filter((t) => !t.done);
  const completed = tasks.filter((t) => t.done);

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        {navigation && (
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.ink} />
          </Pressable>
        )}
        <Text style={styles.headerTitle}>Tasks</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.tabRow}>
        <Pressable
          style={[styles.tab, tab === 'today' && styles.tabActive]}
          onPress={() => setTab('today')}
        >
          <Text style={[styles.tabText, tab === 'today' && styles.tabTextActive]}>Today</Text>
        </Pressable>
        <Pressable
          style={[styles.tab, tab === 'all' && styles.tabActive]}
          onPress={() => setTab('all')}
        >
          <Text style={[styles.tabText, tab === 'all' && styles.tabTextActive]}>All Tasks</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Section
          title="Pending"
          dotColor={colors.danger}
          open={pendingOpen}
          onToggle={() => setPendingOpen((v) => !v)}
        >
          {pending.length === 0 ? (
            <Text style={styles.emptyText}>Nothing pending — nice work.</Text>
          ) : (
            pending.map((t, i) => (
              <TaskRow key={t.id} task={t} last={i === pending.length - 1} onPress={() => toggleTask(t.id)} />
            ))
          )}
        </Section>

        <Section
          title="Completed"
          dotColor={colors.success}
          open={completedOpen}
          onToggle={() => setCompletedOpen((v) => !v)}
        >
          {completed.length === 0 ? (
            <Text style={styles.emptyText}>No tasks completed yet.</Text>
          ) : (
            completed.map((t, i) => (
              <TaskRow key={t.id} task={t} last={i === completed.length - 1} onPress={() => toggleTask(t.id)} />
            ))
          )}
        </Section>
      </ScrollView>
    </View>
  );
}

function Section({ title, dotColor, open, onToggle, children }) {
  return (
    <View style={styles.section}>
      <Pressable style={styles.sectionHeader} onPress={onToggle}>
        <View style={styles.sectionTitleRow}>
          <View style={[styles.dot, { backgroundColor: dotColor }]} />
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.slate} />
      </Pressable>
      {open && <View style={styles.card}>{children}</View>}
    </View>
  );
}

function TaskRow({ task, last, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.taskRow, !last && styles.rowBorder]}>
      <View style={[styles.checkbox, task.done && styles.checkboxDone]}>
        {task.done && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.taskLabel, task.done && styles.taskLabelDone]}>{task.label}</Text>
        {!!task.time && <Text style={styles.taskTime}>{task.time}</Text>}
      </View>
    </Pressable>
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

  tabRow: {
    flexDirection: 'row',
    marginHorizontal: spacing(3),
    backgroundColor: '#EFEAE0',
    borderRadius: radii.pill,
    padding: 4,
    marginBottom: spacing(2),
  },
  tab: { flex: 1, paddingVertical: spacing(1), borderRadius: radii.pill, alignItems: 'center' },
  tabActive: { backgroundColor: colors.officeMode },
  tabText: { fontSize: 13, fontWeight: '700', color: colors.slate },
  tabTextActive: { color: '#fff' },

  scroll: { paddingHorizontal: spacing(3), paddingBottom: spacing(6) },

  section: { marginBottom: spacing(1) },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing(1.5),
  },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: spacing(1) },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: colors.ink },

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1),
    marginBottom: spacing(2),
    ...shadow.card,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  emptyText: { fontSize: 13, color: colors.slate, padding: spacing(1.5) },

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
  taskLabel: { fontSize: 14, fontWeight: '600', color: colors.ink },
  taskLabelDone: { color: colors.slate, textDecorationLine: 'line-through' },
  taskTime: { fontSize: 12, color: colors.slate, marginTop: 2 },
});
