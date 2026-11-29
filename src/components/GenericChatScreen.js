import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import FieldInput from './FieldInput';
import { colors, spacing, radii } from '../theme/theme';

export default function GenericChatScreen({ title, subtitle, tint, initialMessages, replyFor }) {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const userMsg = { id: `u${Date.now()}`, from: 'user', text };
    setDraft('');
    setMessages((prev) => [...prev, userMsg]);
    // Mock assistant reply so the screen feels alive without a backend.
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `a${Date.now()}`, from: 'assistant', text: replyFor(text) },
      ]);
    }, 500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.from === 'user'
                ? [styles.bubbleUser, { backgroundColor: tint }]
                : styles.bubbleAssistant,
            ]}
          >
            <Text style={[styles.bubbleText, item.from === 'user' && styles.bubbleTextUser]}>
              {item.text}
            </Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <FieldInput
          placeholder="Type a message…"
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={send}
          style={{ flex: 1, marginBottom: 0 }}
        />
        <Pressable onPress={send} style={[styles.sendBtn, { backgroundColor: tint }]}>
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  header: { paddingHorizontal: spacing(3), paddingTop: spacing(3), paddingBottom: spacing(1.5) },
  title: { fontSize: 20, fontWeight: '800', color: colors.ink },
  subtitle: { fontSize: 13, color: colors.slate, marginTop: 2 },
  list: { paddingHorizontal: spacing(3), paddingBottom: spacing(2) },
  bubble: {
    maxWidth: '80%',
    borderRadius: radii.md,
    paddingHorizontal: spacing(1.75),
    paddingVertical: spacing(1.25),
    marginBottom: spacing(1.25),
  },
  bubbleAssistant: {
    backgroundColor: colors.card,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  bubbleUser: {
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  bubbleText: { fontSize: 14, color: colors.ink, lineHeight: 20 },
  bubbleTextUser: { color: '#fff' },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(3),
    paddingBottom: spacing(2),
    gap: spacing(1),
  },
  sendBtn: {
    paddingHorizontal: spacing(2),
    height: 52,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
