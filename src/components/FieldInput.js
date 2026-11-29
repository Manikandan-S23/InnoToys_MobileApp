import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { colors, radii, spacing } from '../theme/theme';

export default function FieldInput({
  label,
  error,
  secureToggle = false,
  style,
  ...inputProps
}) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(secureToggle);

  return (
    <View style={[{ marginBottom: spacing(2.5) }, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View
        style={[
          styles.inputWrap,
          focused && styles.inputWrapFocused,
          error && styles.inputWrapError,
        ]}
      >
        <TextInput
          {...inputProps}
          secureTextEntry={secureToggle ? hidden : inputProps.secureTextEntry}
          onFocus={(e) => {
            setFocused(true);
            inputProps.onFocus && inputProps.onFocus(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            inputProps.onBlur && inputProps.onBlur(e);
          }}
          placeholderTextColor={colors.slate}
          style={styles.input}
        />
        {secureToggle && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
            <Text style={styles.toggle}>{hidden ? 'Show' : 'Hide'}</Text>
          </Pressable>
        )}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.ink,
    marginBottom: 6,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radii.md,
    paddingHorizontal: spacing(2),
    height: 52,
  },
  inputWrapFocused: {
    borderColor: colors.cobalt,
  },
  inputWrapError: {
    borderColor: colors.danger,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.ink,
    height: '100%',
  },
  toggle: {
    color: colors.cobalt,
    fontWeight: '700',
    fontSize: 13,
  },
  error: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 6,
  },
});
