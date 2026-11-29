import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
} from 'react-native';
import { colors, spacing, radii } from '../theme/theme';
import BlockLogo from '../components/BlockLogo';
import FieldInput from '../components/FieldInput';
import PillButton from '../components/PillButton';
import { useAuth } from '../context/AuthContext';

export default function ForgotPasswordScreen({ navigation }) {
  const { sendResetEmail } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      await sendResetEmail(email.trim());
      setSent(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <BlockLogo size={60} />
        </View>

        {!sent ? (
          <>
            <Text style={styles.title}>Reset your password</Text>
            <Text style={styles.subtitle}>
              Enter the email on your account and we'll send a link to reset it.
            </Text>

            <FieldInput
              label="Email"
              placeholder="you@example.com"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

            <PillButton title="Send reset link" onPress={onSubmit} loading={loading} />
          </>
        ) : (
          <View style={styles.confirmCard}>
            <Text style={styles.confirmEmoji}>✉️</Text>
            <Text style={styles.title}>Check your inbox</Text>
            <Text style={styles.subtitle}>
              If an account exists for {email}, a reset link is on its way.
            </Text>
            <PillButton
              title="Back to sign in"
              onPress={() => navigation.navigate('SignIn')}
              style={{ marginTop: spacing(2) }}
            />
          </View>
        )}

        <Pressable
          onPress={() => navigation.navigate('SignIn')}
          style={styles.backLink}
        >
          <Text style={styles.backText}>← Back to sign in</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing(3),
    paddingTop: spacing(8),
    paddingBottom: spacing(4),
  },
  header: { alignItems: 'center', marginBottom: spacing(4) },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.ink,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: colors.slate,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: spacing(3.5),
    lineHeight: 21,
  },
  errorBanner: {
    color: colors.danger,
    fontSize: 13,
    marginBottom: spacing(2),
    textAlign: 'center',
  },
  confirmCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(3),
    alignItems: 'center',
  },
  confirmEmoji: { fontSize: 40, marginBottom: spacing(1.5) },
  backLink: { alignSelf: 'center', marginTop: spacing(3) },
  backText: { color: colors.cobalt, fontWeight: '600', fontSize: 14 },
});
