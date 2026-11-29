/**
 * OfficeKnowledgeLibraryScreen — NEW FEATURE
 * ---------------------------------------------
 * Matches "5. Knowledge library" from the spec: a searchable list of
 * saved guidelines/notes, with an "Add" form to type a new topic/notes
 * or upload a PDF (mocked — no real file picker wired up in this demo).
 */
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import { useOfficeData } from '../../../context/OfficeDataContext';

export default function OfficeKnowledgeLibraryScreen({ navigation }) {
  const { knowledgeDocs, addKnowledgeDoc, deleteKnowledgeDoc } = useOfficeData();
  const [query, setQuery] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [uploadedName, setUploadedName] = useState(null);

  const filtered = useMemo(
    () => knowledgeDocs.filter((d) => d.title.toLowerCase().includes(query.toLowerCase())),
    [knowledgeDocs, query]
  );

  const canSave = topic.trim().length > 0 || !!uploadedName;

  const handleSave = () => {
    if (!canSave) return;
    addKnowledgeDoc(topic.trim() || uploadedName, notes.trim());
    setTopic('');
    setNotes('');
    setUploadedName(null);
    setAddOpen(false);
  };

  const handleMockUpload = () => {
    // No real file picker in this prototype — simulate a chosen PDF.
    setUploadedName(`Clinical_Notes_${Math.floor(Math.random() * 900 + 100)}.pdf`);
  };

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        {navigation && (
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.ink} />
          </Pressable>
        )}
        <Text style={styles.headerTitle}>Knowledge library</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color={colors.slate} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search guidelines, drugs, topics..."
          placeholderTextColor={colors.slate}
          style={styles.searchInput}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>All</Text>
        <View style={styles.card}>
          {filtered.length === 0 ? (
            <Text style={styles.emptyText}>No documents match "{query}".</Text>
          ) : (
            filtered.map((d, i) => (
              <View key={d.id} style={[styles.docRow, i < filtered.length - 1 && styles.rowBorder]}>
                <Ionicons name="document-text-outline" size={18} color={colors.officeMode} style={{ marginRight: spacing(1.5) }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.docTitle}>{d.title}</Text>
                  <Text style={styles.docSub}>{d.updatedLabel}</Text>
                </View>
                <Pressable hitSlop={8} style={{ marginRight: spacing(2) }}>
                  <Ionicons name="pencil-outline" size={16} color={colors.slate} />
                </Pressable>
                <Pressable hitSlop={8} onPress={() => deleteKnowledgeDoc(d.id)}>
                  <Ionicons name="trash-outline" size={16} color={colors.slate} />
                </Pressable>
              </View>
            ))
          )}
        </View>

        <Pressable style={styles.addToggle} onPress={() => setAddOpen((v) => !v)}>
          <Text style={styles.addToggleText}>Add</Text>
          <Ionicons name={addOpen ? 'chevron-up' : 'chevron-down'} size={16} color={colors.ink} />
        </Pressable>

        {addOpen && (
          <View style={styles.addCard}>
            <TextInput
              value={topic}
              onChangeText={setTopic}
              placeholder="Write topic here"
              placeholderTextColor={colors.slate}
              style={styles.topicInput}
            />
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Write your notes here"
              placeholderTextColor={colors.slate}
              multiline
              style={styles.notesInput}
            />

            <Text style={styles.orText}>or</Text>

            <Pressable style={styles.uploadBox} onPress={handleMockUpload}>
              <Ionicons name="cloud-upload-outline" size={22} color={colors.slate} />
              <Text style={styles.uploadText}>
                {uploadedName ? uploadedName : 'Upload PDF file'}
              </Text>
              {!uploadedName && <Text style={styles.uploadSub}>Drag here or tap to browse</Text>}
            </Pressable>

            <View style={styles.actionRow}>
              <Pressable
                style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
                onPress={handleSave}
                disabled={!canSave}
              >
                <Text style={styles.saveBtnText}>Upload</Text>
              </Pressable>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => {
                  setAddOpen(false);
                  setTopic('');
                  setNotes('');
                  setUploadedName(null);
                }}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        )}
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
  searchInput: { flex: 1, fontSize: 14, color: colors.ink, marginLeft: spacing(1) },

  scroll: { paddingHorizontal: spacing(3), paddingBottom: spacing(6) },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: colors.ink, marginBottom: spacing(1) },
  emptyText: { fontSize: 13, color: colors.slate, padding: spacing(1.5) },

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1),
    marginBottom: spacing(2),
    ...shadow.card,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  docTitle: { fontSize: 14, fontWeight: '700', color: colors.ink },
  docSub: { fontSize: 12, color: colors.slate, marginTop: 2 },

  addToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(2),
    marginBottom: spacing(2),
    ...shadow.card,
  },
  addToggleText: { fontSize: 14, fontWeight: '800', color: colors.ink },

  addCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2),
    marginBottom: spacing(4),
    ...shadow.card,
  },
  topicInput: {
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radii.md,
    paddingHorizontal: spacing(2),
    height: 46,
    fontSize: 14,
    color: colors.ink,
    marginBottom: spacing(1.5),
  },
  notesInput: {
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radii.md,
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1.5),
    minHeight: 90,
    fontSize: 14,
    color: colors.ink,
    textAlignVertical: 'top',
    marginBottom: spacing(1.5),
  },
  orText: { textAlign: 'center', fontSize: 12, color: colors.slate, marginBottom: spacing(1.5) },
  uploadBox: {
    borderWidth: 1.5,
    borderColor: colors.line,
    borderStyle: 'dashed',
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing(3),
    marginBottom: spacing(2.5),
  },
  uploadText: { fontSize: 13, fontWeight: '700', color: colors.ink, marginTop: spacing(1) },
  uploadSub: { fontSize: 11, color: colors.slate, marginTop: 2 },

  actionRow: { flexDirection: 'row' },
  saveBtn: {
    flex: 1,
    backgroundColor: colors.success,
    borderRadius: radii.pill,
    paddingVertical: spacing(1.5),
    alignItems: 'center',
    marginRight: spacing(1.5),
  },
  saveBtnDisabled: { opacity: 0.5 },
  saveBtnText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#EFEAE0',
    borderRadius: radii.pill,
    paddingVertical: spacing(1.5),
    alignItems: 'center',
  },
  cancelBtnText: { fontSize: 14, fontWeight: '700', color: colors.ink },
});
