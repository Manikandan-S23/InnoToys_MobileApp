/**
 * Screen 1 — Splash / onboarding intro
 * -------------------------------------
 * Matches the PDF's "Splash screen": squirrel mascot waving with a "Hi!"
 * speech bubble, sparkle decorations, and the "Companion" wordmark below
 * it. This is the very first screen a new user sees; "Get started" moves
 * into the physical assembly guide (screen 2).
 */
import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  Image,
} from "react-native";
import { colors, spacing, radii } from "../../theme/theme";
import splashscreen from "../../../assets/images/splash screen and naming pet screen.png";

// How long to show the splash before auto-navigating to Sign In.
const SPLASH_DELAY_MS = 10000;

export default function OnboardingScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("SignIn");
    }, SPLASH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.flex}>
      {/* Decorative sparkles, positioned absolutely like the reference art */}
      <Text style={[styles.sparkle, styles.sparkleTopRight]}>✦</Text>
      <Text style={[styles.sparkle, styles.sparkleBottomLeft]}>✦</Text>

      <View style={styles.center}>
        <View style={styles.mascotWrap}>
         
          <Image
            source={require("../../../assets/images/splash screen and naming pet screen.png")}
            style={{ width: 300, height: 300 }}
          />
        </View>

        <Text style={styles.wordmark}>Companion</Text>
      </View>

      <View style={styles.footer}>
        <Pressable
          style={styles.loginLink}
          onPress={() => navigation.navigate("SignIn")}
        >
          <Text style={styles.loginText}>
            Already have an account?{" "}
            <Text style={styles.loginTextStrong}>Log in</Text>
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.sand,
    justifyContent: "space-between",
  },
  sparkle: { position: "absolute", fontSize: 28, color: colors.sunburst },
  sparkleTopRight: { top: 60, right: 32 },
  sparkleBottomLeft: { bottom: 140, left: 28 },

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
    ...cardShadow(),
  },
  speechText: { fontSize: 14, fontWeight: "700", color: colors.ink },
  mascotEmoji: { fontSize: 96 },

  wordmark: {
    fontSize: 34,
    fontWeight: "800",
    color: colors.ink,
    marginBottom: 6,
  },
  tagline: { fontSize: 15, color: colors.slate, textAlign: "center" },

  footer: { paddingHorizontal: spacing(3), paddingBottom: spacing(4) },
  loginLink: { alignSelf: "center", marginTop: spacing(2) },
  loginText: { color: colors.slate, fontSize: 14 },
  loginTextStrong: { color: colors.cobalt, fontWeight: "700" },
});

// Small helper so we don't have to repeat the same shadow object everywhere
// in this file — kept local since it's only used twice here.
function cardShadow() {
  return {
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  };
}