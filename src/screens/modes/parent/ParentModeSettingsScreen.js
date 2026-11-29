/**
 * Parent Mode — Settings tab ("Sessions")
 * ------------------------------------------
 * Doubles as the content-management screen from the reference design:
 * three accordion sections (Study, Stories & Rhymes, Quizz) where a
 * parent can see what's been assigned/completed, remove an item, or add
 * a new one. Account info + "Switch mode" / "Sign out" live below via
 * the shared ModeSettingsBase wrapper.
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import ModeSettingsBase from '../../../components/ModeSettingsBase';
import FieldInput from '../../../components/FieldInput';
import { colors, spacing, radii, shadow } from '../../../theme/theme';

// One reusable accordion section: a header (title + completed count +
// chevron) that expands to show its item list and an "Add new" form.
function SessionSection({ title, countLabel, expanded, onToggle, items, onRemove, children }) {
  return (
    <View style={styles.card}>
      <Pressable style={styles.sectionHeader} onPress={onToggle}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.headerRight}>
          <View style={styles.countPill}>
            <Text style={styles.countPillText}>{countLabel}</Text>
          </View>
          <Text style={styles.chevron}>{expanded ? '⌃' : '⌄'}</Text>
        </View>
      </Pressable>

      {expanded && (
        <View style={styles.sectionBody}>
          {items.map((item, i) => (
            <View key={item.id} style={[styles.itemRow, i < items.length - 1 && styles.itemRowBorder]}>
              <Text style={styles.itemLabel}>{item.label}</Text>
              {item.status && (
                <View style={[styles.statusPill, item.status === 'completed' ? styles.statusDone : styles.statusPending]}>
                  <Text style={styles.statusPillText}>{item.status}</Text>
                </View>
              )}
              <Pressable onPress={() => onRemove(item.id)} hitSlop={8} style={{ marginLeft: spacing(1) }}>
                <Text style={styles.itemIcon}>{item.status ? '🗑️' : '✏️'}</Text>
              </Pressable>
            </View>
          ))}

          <Text style={styles.addLabel}>Add new</Text>
          {children}
        </View>
      )}
    </View>
  );
}

export default function ParentModeSettingsScreen() {
  // --- Study section ---------------------------------------------------
  const [studyOpen, setStudyOpen] = useState(true);
  const [studyItems, setStudyItems] = useState([
    { id: 's1', label: 'Science Lesson 1', status: 'completed' },
    { id: 's2', label: 'Maths homework', status: 'Pending' },
  ]);

  // --- Stories & Rhymes section -----------------------------------------
  const [storiesOpen, setStoriesOpen] = useState(false);
  const [storiesItems, setStoriesItems] = useState([
    { id: 'st1', label: 'The sleeping star' },
    { id: 'st2', label: 'Bouncy ball rhyme' },
  ]);
  const [storyTopic, setStoryTopic] = useState('');
  const [storyBody, setStoryBody] = useState('');

  // --- Quizz section (collapsed by default, matching the reference) -----
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizItems, setQuizItems] = useState([
    { id: 'q1', label: 'Science quiz — Chapter 2', status: 'completed' },
    { id: 'q2', label: 'Times tables quiz', status: 'completed' },
  ]);

  const removeItem = (setter) => (id) =>
    setter((prev) => prev.filter((item) => item.id !== id));

  const addStory = () => {
    if (!storyTopic.trim()) return;
    setStoriesItems((prev) => [...prev, { id: `st${Date.now()}`, label: storyTopic.trim() }]);
    setStoryTopic('');
    setStoryBody('');
  };

  return (
    <ModeSettingsBase title="Sessions">
      <SessionSection
        title="Study"
        countLabel={`${studyItems.filter((i) => i.status === 'completed').length} task completed`}
        expanded={studyOpen}
        onToggle={() => setStudyOpen((o) => !o)}
        items={studyItems}
        onRemove={removeItem(setStudyItems)}
      >
        {/* A real app would open a document picker here; this mock button
            just simulates "a file was chosen" for demo purposes. */}
        <Pressable
          style={styles.uploadZone}
          onPress={() =>
            setStudyItems((prev) => [
              ...prev,
              { id: `s${Date.now()}`, label: 'New homework.pdf', status: 'Pending' },
            ])
          }
        >
          <Text style={styles.uploadZoneText}>📄 Upload Study/HW PDF file</Text>
        </Pressable>
        <View style={styles.formActions}>
          <Pressable style={styles.uploadBtn}>
            <Text style={styles.uploadBtnText}>Upload</Text>
          </Pressable>
          <Pressable style={styles.cancelBtn}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </Pressable>
        </View>
      </SessionSection>

      <SessionSection
        title="Stories & Rhymes"
        countLabel={`${storiesItems.length} completed`}
        expanded={storiesOpen}
        onToggle={() => setStoriesOpen((o) => !o)}
        items={storiesItems}
        onRemove={removeItem(setStoriesItems)}
      >
        <FieldInput
          placeholder="write your story/rhyme topic here"
          value={storyTopic}
          onChangeText={setStoryTopic}
        />
        <FieldInput
          placeholder="write your story/rhyme here"
          value={storyBody}
          onChangeText={setStoryBody}
        />
        <View style={styles.formActions}>
          <Pressable style={styles.uploadBtn} onPress={addStory}>
            <Text style={styles.uploadBtnText}>Upload</Text>
          </Pressable>
          <Pressable
            style={styles.cancelBtn}
            onPress={() => {
              setStoryTopic('');
              setStoryBody('');
            }}
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </Pressable>
        </View>
      </SessionSection>

      <SessionSection
        title="Quizz"
        countLabel={`${quizItems.length} quiz completed`}
        expanded={quizOpen}
        onToggle={() => setQuizOpen((o) => !o)}
        items={quizItems}
        onRemove={removeItem(setQuizItems)}
      >
        <Text style={styles.emptyHint}>New quizzes generate automatically from Study lessons.</Text>
      </SessionSection>
    </ModeSettingsBase>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1.75),
    marginBottom: spacing(2),
    ...shadow.card,
  },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: colors.ink },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: spacing(1) },
  countPill: { backgroundColor: '#E6F7F5', borderRadius: radii.pill, paddingHorizontal: 8, paddingVertical: 3 },
  countPillText: { fontSize: 11, fontWeight: '700', color: colors.success },
  chevron: { fontSize: 16, color: colors.slate },

  sectionBody: { marginTop: spacing(1.5) },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(1),
  },
  itemRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  itemLabel: { fontSize: 13, color: colors.ink, flex: 1 },
  itemIcon: { fontSize: 14 },
  statusPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radii.pill },
  statusDone: { backgroundColor: '#E6F7F5' },
  statusPending: { backgroundColor: '#FFE8E8' },
  statusPillText: { fontSize: 10, fontWeight: '700', color: colors.ink },

  addLabel: { fontSize: 12, fontWeight: '700', color: colors.slate, marginTop: spacing(1), marginBottom: spacing(1) },
  uploadZone: {
    borderWidth: 1.5,
    borderColor: colors.line,
    borderStyle: 'dashed',
    borderRadius: radii.md,
    paddingVertical: spacing(2.5),
    alignItems: 'center',
    marginBottom: spacing(1.5),
  },
  uploadZoneText: { fontSize: 13, color: colors.slate },
  formActions: { flexDirection: 'row', gap: spacing(1) },
  uploadBtn: {
    flex: 1,
    backgroundColor: colors.success,
    borderRadius: radii.pill,
    paddingVertical: 12,
    alignItems: 'center',
  },
  uploadBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  cancelBtn: {
    flex: 1,
    backgroundColor: colors.line,
    borderRadius: radii.pill,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelBtnText: { color: colors.ink, fontWeight: '700', fontSize: 13 },
  emptyHint: { fontSize: 12, color: colors.slate, fontStyle: 'italic' },
});
