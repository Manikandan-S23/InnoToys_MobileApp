/**
 * Parent Mode — Chat tab ("Conversations")
 * ------------------------------------------
 * This is NOT a live chat between parent and AI — it's a review feed of
 * what the KID asked the pet today, and the pet's answer, so the parent
 * can step in and "personalize" any answer they want to adjust.
 *
 * Each conversation card is one of two states:
 *   - Not personalized yet: shows the AI's original answer and a
 *     "Personalize this answer" button, which reveals an editable text
 *     box (Update answer / Cancel).
 *   - Already personalized: shows a green "PERSONALIZED" tag and the
 *     parent's edited answer, still editable via "Update answer".
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import FieldInput from '../../../components/FieldInput';
import { useAuth } from '../../../context/AuthContext';

const INITIAL_CONVERSATIONS = [
  {
    id: 'c1',
    question: 'Why is the sky blue?',
    time: '4:12 PM',
    answer: 'Sunlight is made of colors and blue scatters the most across the sky, so that\u2019s the color we see!',
    personalized: false,
  },
  {
    id: 'c2',
    question: 'I feel stressed today due to homework and study session',
    time: '4:12 PM',
    answer: 'Oh no, homework stress is the worst! But guess what — you\u2019ve totally got this. Can we have a 5 min break and then continue?',
    personalized: true,
  },
  {
    id: 'c3',
    question: 'Can I have a snack?',
    time: '4:12 PM',
    answer: 'Apple slices are ready on the counter!',
    personalized: false,
  },
];

export default function ParentModeChatScreen() {
  const { user } = useAuth();
  const kidName = user?.kidName || 'Your kid';
  const petName = user?.petName || 'the pet';

  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  // Tracks which card is currently in "editing" mode, and its draft text.
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState('');

  const startEditing = (item) => {
    setEditingId(item.id);
    setDraft(item.answer);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setDraft('');
  };

  const saveEditing = (id) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, answer: draft, personalized: true } : c))
    );
    cancelEditing();
  };

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll}>
      <Text style={styles.header}>‹ Conversations</Text>

      {conversations.map((item) => {
        const isEditing = editingId === item.id;
        return (
          <View key={item.id} style={styles.card}>
            <Text style={styles.meta}>
              {kidName} Asked · {item.time}
            </Text>
            <Text style={styles.question}>{item.question}</Text>

            {item.personalized && !isEditing && (
              <View style={styles.personalizedTag}>
                <Text style={styles.personalizedTagText}>PERSONALIZED</Text>
              </View>
            )}

            <Text style={styles.answerLabel}>{petName}'s answer</Text>

            {isEditing ? (
              <FieldInput
                value={draft}
                onChangeText={setDraft}
                style={{ marginBottom: spacing(1.5) }}
              />
            ) : (
              <Text style={styles.answerText}>{item.answer}</Text>
            )}

            <View style={styles.actionsRow}>
              {isEditing ? (
                <>
                  <Pressable style={styles.primaryBtn} onPress={() => saveEditing(item.id)}>
                    <Text style={styles.primaryBtnText}>Update answer</Text>
                  </Pressable>
                  <Pressable style={styles.secondaryBtn} onPress={cancelEditing}>
                    <Text style={styles.secondaryBtnText}>Cancel</Text>
                  </Pressable>
                </>
              ) : (
                <Pressable style={styles.outlineBtn} onPress={() => startEditing(item)}>
                  <Text style={styles.outlineBtnText}>
                    {item.personalized ? 'Update answer' : 'Personalize this answer'}
                  </Text>
                </Pressable>
              )}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: { padding: spacing(3), paddingBottom: spacing(6) },
  header: { fontSize: 18, fontWeight: '800', color: colors.ink, marginBottom: spacing(2) },

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2),
    marginBottom: spacing(2),
    ...shadow.card,
  },
  meta: { fontSize: 11, color: colors.slate, marginBottom: 4 },
  question: { fontSize: 15, fontWeight: '800', color: colors.ink, marginBottom: spacing(1) },

  personalizedTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#E6F7F5',
    borderRadius: radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: spacing(1),
  },
  personalizedTagText: { fontSize: 10, fontWeight: '800', color: colors.success },

  answerLabel: { fontSize: 11, color: colors.slate, marginBottom: 4 },
  answerText: { fontSize: 14, color: colors.ink, lineHeight: 20, marginBottom: spacing(1.5) },

  actionsRow: { flexDirection: 'row', gap: spacing(1) },
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: colors.parentMode,
    borderRadius: radii.pill,
    paddingVertical: 10,
    paddingHorizontal: spacing(2),
  },
  outlineBtnText: { fontSize: 13, fontWeight: '700', color: colors.cobalt },
  primaryBtn: {
    flex: 1,
    backgroundColor: colors.success,
    borderRadius: radii.pill,
    paddingVertical: 10,
    alignItems: 'center',
  },
  primaryBtnText: { fontSize: 13, fontWeight: '700', color: '#fff' },
  secondaryBtn: {
    flex: 1,
    backgroundColor: colors.line,
    borderRadius: radii.pill,
    paddingVertical: 10,
    alignItems: 'center',
  },
  secondaryBtnText: { fontSize: 13, fontWeight: '700', color: colors.ink },
});
