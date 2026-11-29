/**
 * OfficeVoiceNotesScreen — NEW FEATURE
 * --------------------------------------
 * Matches "4. Voice notes" from the spec: searchable list of recorded
 * notes grouped by day, each with a tag, duration and delete action, plus
 * a floating record button. Recording/playback is mocked (no real audio
 * pipeline in this prototype) — tapping record just adds a demo entry.
 */
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import { useOfficeData } from '../../../context/OfficeDataContext';

const TAG_COLORS = {
  'Ward round': '#EAF0FB',
  Reminder: '#FFF3E0',
  Patient: '#F1E9FB',
  Discussion: '#EAF7F6',
  Lab: '#FDEBEC',
  New: '#E7F3EC',
};

export default function OfficeVoiceNotesScreen({ navigation }) {
  const { voiceNotes, addVoiceNote, deleteVoiceNote } = useOfficeData();
  const [query, setQuery] = useState('');
  const [playingId, setPlayingId] = useState(null);

  const filtered = useMemo(
    () => voiceNotes.filter((n) => n.title.toLowerCase().includes(query.toLowerCase())),
    [voiceNotes, query]
  );
  const today = filtered.filter((n) => n.day === 'Today');
  const yesterday = filtered.filter((n) => n.day === 'Yesterday');

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        {navigation && (
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.ink} />
          </Pressable>
        )}
        <Text style={styles.headerTitle}>Voice notes</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color={colors.slate} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search notes..."
          placeholderTextColor={colors.slate}
          style={styles.searchInput}
        />
        <Ionicons name="mic-outline" size={16} color={colors.slate} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {today.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Today</Text>
            <View style={styles.card}>
              {today.map((n, i) => (
                <NoteRow
                  key={n.id}
                  note={n}
                  last={i === today.length - 1}
                  playing={playingId === n.id}
                  onPlay={() => setPlayingId((p) => (p === n.id ? null : n.id))}
                  onDelete={() => deleteVoiceNote(n.id)}
                />
              ))}
            </View>
          </>
        )}

        {yesterday.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Yesterday</Text>
            <View style={styles.card}>
              {yesterday.map((n, i) => (
                <NoteRow
                  key={n.id}
                  note={n}
                  last={i === yesterday.length - 1}
                  playing={playingId === n.id}
                  onPlay={() => setPlayingId((p) => (p === n.id ? null : n.id))}
                  onDelete={() => deleteVoiceNote(n.id)}
                />
              ))}
            </View>
          </>
        )}

        {filtered.length === 0 && <Text style={styles.emptyText}>No voice notes match "{query}".</Text>}
      </ScrollView>

      <Pressable style={styles.recordBtn} onPress={() => addVoiceNote('New patient note')}>
        <Ionicons name="mic" size={22} color="#fff" />
      </Pressable>
    </View>
  );
}

function NoteRow({ note, last, playing, onPlay, onDelete }) {
  return (
    <View style={[styles.noteRow, !last && styles.rowBorder]}>
      <Pressable onPress={onPlay} style={styles.playBtn}>
        <Ionicons name={playing ? 'pause' : 'play'} size={14} color={colors.officeMode} />
      </Pressable>
      <View style={{ flex: 1 }}>
        <Text style={styles.noteTitle}>{note.title}</Text>
        <Text style={styles.noteSub}>{note.time} · {note.duration}</Text>
      </View>
      <View style={[styles.tag, { backgroundColor: TAG_COLORS[note.tag] || '#EEE' }]}>
        <Text style={styles.tagText}>{note.tag}</Text>
      </View>
      <Pressable onPress={onDelete} hitSlop={8} style={{ marginLeft: spacing(1.5) }}>
        <Ionicons name="trash-outline" size={16} color={colors.slate} />
      </Pressable>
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

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.pill,
    paddingHorizontal: spacing(2),
    height: 44,
    marginHorizontal: spacing(3),
    marginBottom: spacing(2),
    ...shadow.card,
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.ink, marginHorizontal: spacing(1) },

  scroll: { paddingHorizontal: spacing(3), paddingBottom: spacing(10) },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: colors.ink, marginBottom: spacing(1) },
  emptyText: { fontSize: 13, color: colors.slate, textAlign: 'center', marginTop: spacing(3) },

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1),
    marginBottom: spacing(3),
    ...shadow.card,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },

  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  playBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EAF0FB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing(1.5),
  },
  noteTitle: { fontSize: 14, fontWeight: '700', color: colors.ink },
  noteSub: { fontSize: 12, color: colors.slate, marginTop: 2 },
  tag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radii.pill },
  tagText: { fontSize: 10, fontWeight: '700', color: colors.ink },

  recordBtn: {
    position: 'absolute',
    right: spacing(3),
    bottom: spacing(4),
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.officeMode,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
});
