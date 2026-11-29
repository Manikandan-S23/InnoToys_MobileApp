/**
 * Screen 3 — Name your pet
 * -------------------------
 * The squirrel "asks" what its name should be. The typed name is stashed
 * in OnboardingContext and later shows up all over the app (dashboards,
 * chat headers, etc.) via `user.petName`.
 */
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { colors, spacing, radii } from "../../theme/theme";
import FieldInput from "../../components/FieldInput";
import PillButton from "../../components/PillButton";
import { useOnboarding } from "../../context/OnboardingContext";

export default function NamePetScreen({ navigation }) {
  const { petName, setPetName } = useOnboarding();

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <SafeAreaView style={styles.flex}>
        <View style={styles.center}>
          <View style={styles.mascotWrap}>
            {/* <Text style={styles.mascotEmoji}>🐿️</Text> */}
            <View style={styles.mascotWrap}>
              <Image
                source={require("../../../assets/images/splash screen and naming pet screen.png")}
                style={{ width: 300, height: 300 }}
              />
            </View>
          </View>

          <Text style={styles.title}>How do you call me?</Text>

          <FieldInput
            placeholder="name your pet here…"
            value={petName}
            onChangeText={setPetName}
            autoCapitalize="words"
            style={{ width: "100%", marginTop: spacing(2) }}
          />
        </View>

        <View style={styles.footer}>
          <PillButton
            title="Continue"
            disabled={!petName.trim()}
            onPress={() => navigation.navigate("UserRole")}
          />
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing(4),
  },
  mascotWrap: { alignItems: "center", marginBottom: spacing(2) },
  speechBubble: {
    backgroundColor: colors.card,
    borderRadius: radii.pill,
    paddingHorizontal: spacing(2),
    paddingVertical: 6,
    marginBottom: 6,
  },
  speechText: { fontSize: 14, fontWeight: "700", color: colors.ink },
  mascotEmoji: { fontSize: 80 },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.ink,
    textAlign: "center",
    marginBottom: 8,
  },
  footer: { paddingHorizontal: spacing(3), paddingBottom: spacing(4) },
});
