/**
 * OfficeCaseDetailScreen — NEW FEATURE (Lawyer)
 * -------------------------------------------------
 * Matches "3. case details - documents and notes" from the spec:
 * Overview / Documents / Notes tabs for a single case.
 *   - Overview: case number/name/client, next hearing, upcoming hearings
 *     list, and an "Add hearing" inline form (date, time, court).
 *   - Documents: searchable list with edit/delete + an uploader (mocked,
 *     no real file picker in this prototype).
 *   - Notes: searchable list with edit/delete + a form to type a topic
 *     and notes, or "upload a PDF" (mocked).
 */
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import { useOfficeData } from '../../../context/OfficeDataContext';

export default function OfficeCaseDetailScreen({ navigation, route }) {
  const { caseId } = route?.params || {};
  const { getCase, addHearing, addCaseDocument, deleteCaseDocument, addCaseNote, deleteCaseNote } =
    useOfficeData();
  const theCase = getCase(caseId);
  const [tab, setTab] = useState('overview'); // 'overview' | 'documents' | 'notes'

  if (!theCase) {
    return (
      <View style={styles.flex}>
        <View style={styles.header}>
          {navigation && (
            <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backBtn}>
              <Ionicons name="chevron-back" size={22} color={colors.ink} />
            </Pressable>
          )}
          <Text style={styles.headerTitle}>Case not found</Text>
          <View style={{ width: 22 }} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        {navigation && (
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.ink} />
          </Pressable>
        )}
        <Text style={styles.headerTitle}>{theCase.name}</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.tabRow}>
        <TabButton label="Overview" active={tab === 'overview'} onPress={() => setTab('overview')} />
        <TabButton label="Documents" active={tab === 'documents'} onPress={() => setTab('documents')} />
        <TabButton label="Notes" active={tab === 'notes'} onPress={() => setTab('notes')} />
      </View>

      {tab === 'overview' && (
        <OverviewTab theCase={theCase} addHearing={addHearing} />
      )}
      {tab === 'documents' && (
        <DocumentsTab theCase={theCase} addCaseDocument={addCaseDocument} deleteCaseDocument={deleteCaseDocument} />
      )}
      {tab === 'notes' && (
        <NotesTab theCase={theCase} addCaseNote={addCaseNote} deleteCaseNote={deleteCaseNote} />
      )}
    </View>
  );
}

function TabButton({ label, active, onPress }) {
  return (
    <Pressable style={[styles.tab, active && styles.tabActive]} onPress={onPress}>
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
    </Pressable>
  );
}

// ------------------------------------------------------------------
// Overview
// ------------------------------------------------------------------
function OverviewTab({ theCase, addHearing }) {
  const [addOpen, setAddOpen] = useState(false);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [court, setCourt] = useState('');

  const canSave = date.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;
    addHearing(theCase.id, { date: date.trim(), time: time.trim(), court: court.trim() });
    setDate('');
    setTime('');
    setCourt('');
    setAddOpen(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.card}>
        <InfoRow label="Case number:" value={theCase.caseNumber} />
        <InfoRow label="Case name:" value={theCase.name} />
        <InfoRow label="Client name:" value={theCase.clientName} />
      </View>

      {theCase.nextHearing && (
        <View style={styles.nextHearingCard}>
          <Ionicons name="calendar-outline" size={18} color={colors.officeMode} />
          <View style={{ marginLeft: spacing(1.5), flex: 1 }}>
            <Text style={styles.nextHearingTitle}>Next Hearing</Text>
            <Text style={styles.nextHearingBody}>
              {theCase.nextHearing.date}
              {theCase.nextHearing.time ? `, ${theCase.nextHearing.time}` : ''}
              {theCase.nextHearing.court ? ` · ${theCase.nextHearing.court}` : ''}
            </Text>
          </View>
        </View>
      )}

      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Upcoming hearings:</Text>
        <Pressable onPress={() => setAddOpen((v) => !v)}>
          <Text style={styles.addLink}>{addOpen ? 'Close' : 'ADD >'}</Text>
        </Pressable>
      </View>

      {theCase.hearings.length === 0 ? (
        <Text style={styles.emptyText}>No hearings scheduled yet.</Text>
      ) : (
        theCase.hearings.map((h) => (
          <View key={h.id} style={styles.hearingRow}>
            <View style={styles.timeBadge}>
              <Text style={styles.timeBadgeText}>{h.time || '—'}</Text>
            </View>
            <View style={styles.hearingCard}>
              <Ionicons name="calendar-outline" size={16} color={colors.officeMode} style={{ marginRight: spacing(1) }} />
              <View>
                <Text style={styles.hearingDate}>{h.date}</Text>
                {!!h.court && <Text style={styles.hearingCourt}>{h.court}</Text>}
              </View>
            </View>
          </View>
        ))
      )}

      {addOpen && (
        <View style={styles.addCard}>
          <Text style={styles.addCardTitle}>Add hearing</Text>
          <Field label="Date">
            <TextInput
              value={date}
              onChangeText={setDate}
              placeholder="Select date"
              placeholderTextColor={colors.slate}
              style={styles.input}
            />
          </Field>
          <Field label="Time">
            <TextInput
              value={time}
              onChangeText={setTime}
              placeholder="Select Time"
              placeholderTextColor={colors.slate}
              style={styles.input}
            />
          </Field>
          <Field label="Court">
            <TextInput
              value={court}
              onChangeText={setCourt}
              placeholder="Enter Court name"
              placeholderTextColor={colors.slate}
              style={styles.input}
            />
          </Field>
          <View style={styles.actionRow}>
            <Pressable style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]} onPress={handleSave} disabled={!canSave}>
              <Text style={styles.saveBtnText}>Save</Text>
            </Pressable>
            <Pressable style={styles.cancelBtn} onPress={() => setAddOpen(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || '—'}</Text>
    </View>
  );
}

// ------------------------------------------------------------------
// Documents
// ------------------------------------------------------------------
function DocumentsTab({ theCase, addCaseDocument, deleteCaseDocument }) {
  const [query, setQuery] = useState('');
  const [addOpen, setAddOpen] = useState(false);

  const filtered = useMemo(
    () => theCase.documents.filter((d) => d.title.toLowerCase().includes(query.toLowerCase())),
    [theCase.documents, query]
  );

  const handleMockUpload = () => {
    addCaseDocument(theCase.id, `Document_${Math.floor(Math.random() * 900 + 100)}.pdf`);
    setAddOpen(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color={colors.slate} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search Documents"
          placeholderTextColor={colors.slate}
          style={styles.searchInput}
        />
      </View>

      <View style={styles.card}>
        {filtered.length === 0 ? (
          <Text style={styles.emptyText}>No documents yet.</Text>
        ) : (
          filtered.map((d, i) => (
            <View key={d.id} style={[styles.docRow, i < filtered.length - 1 && styles.rowBorder]}>
              <Ionicons name="document-text-outline" size={18} color={colors.officeMode} style={{ marginRight: spacing(1.5) }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.docTitle}>{d.title}</Text>
                <Text style={styles.docSub}>{d.meta}</Text>
              </View>
              <Pressable hitSlop={8} style={{ marginRight: spacing(2) }}>
                <Ionicons name="pencil-outline" size={16} color={colors.slate} />
              </Pressable>
              <Pressable hitSlop={8} onPress={() => deleteCaseDocument(theCase.id, d.id)}>
                <Ionicons name="trash-outline" size={16} color={colors.slate} />
              </Pressable>
            </View>
          ))
        )}
      </View>

      <Pressable style={styles.addToggle} onPress={() => setAddOpen((v) => !v)}>
        <Text style={styles.addToggleText}>Add new</Text>
        <Ionicons name={addOpen ? 'chevron-up' : 'chevron-down'} size={16} color={colors.ink} />
      </Pressable>

      {addOpen && (
        <View style={styles.addCard}>
          <Pressable style={styles.uploadBox} onPress={handleMockUpload}>
            <Ionicons name="cloud-upload-outline" size={22} color={colors.slate} />
            <Text style={styles.uploadText}>Upload document</Text>
            <Text style={styles.uploadSub}>Drop file to browse or tap to choose</Text>
          </Pressable>
          <View style={styles.actionRow}>
            <Pressable style={styles.saveBtn} onPress={handleMockUpload}>
              <Text style={styles.saveBtnText}>Add</Text>
            </Pressable>
            <Pressable style={styles.cancelBtn} onPress={() => setAddOpen(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

// ------------------------------------------------------------------
// Notes
// ------------------------------------------------------------------
function NotesTab({ theCase, addCaseNote, deleteCaseNote }) {
  const [query, setQuery] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [topic, setTopic] = useState('');
  const [body, setBody] = useState('');
  const [uploadedName, setUploadedName] = useState(null);

  const filtered = useMemo(
    () => theCase.notes.filter((n) => n.title.toLowerCase().includes(query.toLowerCase())),
    [theCase.notes, query]
  );

  const canSave = topic.trim().length > 0 || !!uploadedName;

  const handleSave = () => {
    if (!canSave) return;
    addCaseNote(theCase.id, topic.trim() || uploadedName, body.trim());
    setTopic('');
    setBody('');
    setUploadedName(null);
    setAddOpen(false);
  };

  const handleMockUpload = () => {
    setUploadedName(`Case_Notes_${Math.floor(Math.random() * 900 + 100)}.pdf`);
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color={colors.slate} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search Notes"
          placeholderTextColor={colors.slate}
          style={styles.searchInput}
        />
      </View>

      <View style={styles.card}>
        {filtered.length === 0 ? (
          <Text style={styles.emptyText}>No notes yet.</Text>
        ) : (
          filtered.map((n, i) => (
            <View key={n.id} style={[styles.docRow, i < filtered.length - 1 && styles.rowBorder]}>
              <Ionicons name="document-text-outline" size={18} color={colors.officeMode} style={{ marginRight: spacing(1.5) }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.docTitle}>{n.title}</Text>
                <Text style={styles.docSub}>{n.time}</Text>
              </View>
              <Pressable hitSlop={8} style={{ marginRight: spacing(2) }}>
                <Ionicons name="pencil-outline" size={16} color={colors.slate} />
              </Pressable>
              <Pressable hitSlop={8} onPress={() => deleteCaseNote(theCase.id, n.id)}>
                <Ionicons name="trash-outline" size={16} color={colors.slate} />
              </Pressable>
            </View>
          ))
        )}
      </View>

      <Pressable style={styles.addToggle} onPress={() => setAddOpen((v) => !v)}>
        <Text style={styles.addToggleText}>Add new</Text>
        <Ionicons name={addOpen ? 'chevron-up' : 'chevron-down'} size={16} color={colors.ink} />
      </Pressable>

      {addOpen && (
        <View style={styles.addCard}>
          <TextInput
            value={topic}
            onChangeText={setTopic}
            placeholder="Write topic here"
            placeholderTextColor={colors.slate}
            style={styles.input}
          />
          <View style={{ height: spacing(1.5) }} />
          <TextInput
            value={body}
            onChangeText={setBody}
            placeholder="Write your notes here"
            placeholderTextColor={colors.slate}
            multiline
            style={styles.notesInput}
          />
          <Text style={styles.orText}>or</Text>
          <Pressable style={styles.uploadBox} onPress={handleMockUpload}>
            <Ionicons name="cloud-upload-outline" size={22} color={colors.slate} />
            <Text style={styles.uploadText}>{uploadedName || 'Upload PDF file'}</Text>
            {!uploadedName && <Text style={styles.uploadSub}>Drop file to browse or tap to choose</Text>}
          </Pressable>
          <View style={styles.actionRow}>
            <Pressable style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]} onPress={handleSave} disabled={!canSave}>
              <Text style={styles.saveBtnText}>Add</Text>
            </Pressable>
            <Pressable
              style={styles.cancelBtn}
              onPress={() => {
                setAddOpen(false);
                setTopic('');
                setBody('');
                setUploadedName(null);
              }}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

function Field({ label, children }) {
  return (
    <View style={{ marginBottom: spacing(1.5) }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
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

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1),
    marginBottom: spacing(2),
    ...shadow.card,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing(1.25),
    paddingHorizontal: spacing(1.5),
  },
  infoLabel: { fontSize: 13, color: colors.slate },
  infoValue: { fontSize: 13, fontWeight: '700', color: colors.ink },

  nextHearingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    borderRadius: radii.lg,
    padding: spacing(2),
    marginBottom: spacing(2.5),
  },
  nextHearingTitle: { fontSize: 11, fontWeight: '800', color: colors.slate },
  nextHearingBody: { fontSize: 13, fontWeight: '700', color: colors.ink, marginTop: 2 },

  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(1.5),
  },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: colors.ink },
  addLink: { fontSize: 13, fontWeight: '700', color: colors.officeMode },
  emptyText: { fontSize: 13, color: colors.slate, marginBottom: spacing(2) },

  hearingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing(1.5) },
  timeBadge: {
    backgroundColor: '#EEF3FA',
    borderRadius: radii.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: spacing(1.5),
    width: 76,
    alignItems: 'center',
  },
  timeBadgeText: { fontSize: 11, fontWeight: '700', color: colors.cobalt },
  hearingCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: spacing(1.25),
    ...shadow.card,
  },
  hearingDate: { fontSize: 13, fontWeight: '700', color: colors.ink },
  hearingCourt: { fontSize: 11, color: colors.slate, marginTop: 2 },

  addCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2),
    marginTop: spacing(1),
    marginBottom: spacing(3),
    ...shadow.card,
  },
  addCardTitle: { fontSize: 14, fontWeight: '800', color: colors.ink, marginBottom: spacing(1.5) },
  fieldLabel: { fontSize: 12, fontWeight: '700', color: colors.ink, marginBottom: 6 },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radii.md,
    paddingHorizontal: spacing(2),
    height: 44,
    fontSize: 14,
    color: colors.ink,
  },
  notesInput: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radii.md,
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1.5),
    minHeight: 80,
    fontSize: 14,
    color: colors.ink,
    textAlignVertical: 'top',
  },
  orText: { textAlign: 'center', fontSize: 12, color: colors.slate, marginVertical: spacing(1.5) },

  actionRow: { flexDirection: 'row', marginTop: spacing(2) },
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

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.pill,
    paddingHorizontal: spacing(2),
    height: 44,
    marginBottom: spacing(2),
    ...shadow.card,
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.ink, marginLeft: spacing(1) },

  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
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

  uploadBox: {
    borderWidth: 1.5,
    borderColor: colors.line,
    borderStyle: 'dashed',
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing(3),
  },
  uploadText: { fontSize: 13, fontWeight: '700', color: colors.ink, marginTop: spacing(1) },
  uploadSub: { fontSize: 11, color: colors.slate, marginTop: 2 },
});
