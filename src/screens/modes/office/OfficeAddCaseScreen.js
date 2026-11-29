/**
 * OfficeAddCaseScreen — NEW FEATURE (Lawyer)
 * ---------------------------------------------
 * Matches the "Add new case" form from the spec: case name, case
 * number, client name, next hearing date, and optional notes. Saves
 * into OfficeDataContext's `cases` list and returns to My cases.
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import { useOfficeData } from '../../../context/OfficeDataContext';

export default function OfficeAddCaseScreen({ navigation }) {
  const { addCase } = useOfficeData();
  const [name, setName] = useState('');
  const [caseNumber, setCaseNumber] = useState('');
  const [clientName, setClientName] = useState('');
  const [nextHearingDate, setNextHearingDate] = useState('');
  const [notes, setNotes] = useState('');

  const canSave = name.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;
    addCase({
      name: name.trim(),
      caseNumber: caseNumber.trim(),
      clientName: clientName.trim(),
      nextHearingDate: nextHearingDate.trim(),
      notes: notes.trim(),
    });
    navigation && navigation.goBack();
  };

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        {navigation && (
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.ink} />
          </Pressable>
        )}
        <View>
          <Text style={styles.headerTitle}>Add new case</Text>
          <Text style={styles.headerSub}>Enter basic details, to create a new case</Text>
        </View>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Field label="Case name">
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter case name"
            placeholderTextColor={colors.slate}
            style={styles.input}
          />
        </Field>

        <Field label="Case number">
          <TextInput
            value={caseNumber}
            onChangeText={setCaseNumber}
            placeholder="Enter case number"
            placeholderTextColor={colors.slate}
            style={styles.input}
          />
        </Field>

        <Field label="Client Name">
          <TextInput
            value={clientName}
            onChangeText={setClientName}
            placeholder="Enter client name"
            placeholderTextColor={colors.slate}
            style={styles.input}
          />
        </Field>

        <Field label="Next Hearing">
          <View style={styles.dateRow}>
            <TextInput
              value={nextHearingDate}
              onChangeText={setNextHearingDate}
              placeholder="Select date"
              placeholderTextColor={colors.slate}
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
            />
            <Ionicons name="calendar-outline" size={18} color={colors.slate} style={{ marginLeft: spacing(1.5) }} />
          </View>
        </Field>

        <Field label="Notes(optional)">
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Write your notes here"
            placeholderTextColor={colors.slate}
            multiline
            style={styles.notesInput}
          />
        </Field>

        <View style={styles.actionRow}>
          <Pressable
            style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
            onPress={handleSave}
            disabled={!canSave}
          >
            <Text style={styles.saveBtnText}>Save case</Text>
          </Pressable>
          <Pressable style={styles.cancelBtn} onPress={() => navigation && navigation.goBack()}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

function Field({ label, children }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: spacing(3),
    paddingTop: spacing(6),
    paddingBottom: spacing(2),
  },
  backBtn: { width: 22, marginTop: 2 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: colors.ink },
  headerSub: { fontSize: 12, color: colors.slate, marginTop: 2 },

  scroll: { paddingHorizontal: spacing(3), paddingBottom: spacing(6) },

  field: { marginBottom: spacing(2) },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: colors.ink, marginBottom: spacing(1) },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radii.md,
    paddingHorizontal: spacing(2),
    height: 46,
    fontSize: 14,
    color: colors.ink,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radii.md,
    paddingHorizontal: spacing(2),
    height: 46,
  },
  notesInput: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radii.md,
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1.5),
    minHeight: 90,
    fontSize: 14,
    color: colors.ink,
    textAlignVertical: 'top',
  },

  actionRow: { flexDirection: 'row', marginTop: spacing(1) },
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
