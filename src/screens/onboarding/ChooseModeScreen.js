/**
 * Screen 6 — Choose mode
 * ------------------------
 * Four tappable rows (Home / Office / Parent / Teacher), each with an
 * icon, title, one-line description, and a chevron — tapping a row
 * immediately commits that mode via AuthContext.setMode(), which is what
 * flips RootNavigator over to ModeTabsNavigator.
 *
 * A small numbered badge (matching the reference art) hints at pending
 * notifications in that mode, purely cosmetic/mock for now.
 */
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Pressable,
  ScrollView,
  Image,
  ImageBackground,
} from "react-native";
import { colors, spacing, radii, shadow } from "../../theme/theme";
import { useAuth } from "../../context/AuthContext";
import choosemode from "../../../assets/images/choose mode.png";

const MODES = [
  {
    key: "home",
    emoji: "🏠",
    title: "Home mode",
    body: "Emotional companion and home safety",
    tint: colors.homeMode,
    badge: 1,
  },
  {
    key: "office",
    emoji: "💼",
    title: "Office mode",
    body: "Your AI assistant to help you get work done",
    tint: colors.officeMode,
  },
  {
    key: "parent",
    emoji: "👪",
    title: "Parent mode",
    body: "Support your kids learning, play and safety",
    tint: colors.parentMode,
    badge: 1,
  },
  {
    key: "teacher",
    emoji: "🍎",
    title: "Teacher mode",
    body: "Your teaching assistant to engage and educate",
    tint: colors.teacherMode,
  },
];

export default function ChooseModeScreen() {
  const { setMode } = useAuth();

  return (
   
    <SafeAreaView style={styles.flex}>
      <ImageBackground
        source={choosemode}
        style={styles.background}
        resizeMode="cover"
      >
        
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Choose mode</Text>

          <View style={styles.bottomContainer}>
            {MODES.map((m) => (
              <Pressable
                key={m.key}
                onPress={() => setMode(m.key)}
                style={styles.row}
              >
                <View style={[styles.iconWrap, { backgroundColor: m.tint }]}>
                  <Text style={styles.icon}>{m.emoji}</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <View style={styles.titleRow}>
                    <Text style={styles.rowTitle}>{m.title}</Text>
                    {m.badge ? (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{m.badge}</Text>
                      </View>
                    ) : null}
                  </View>

                  <Text style={styles.rowBody}>{m.body}</Text>
                </View>

                <Text style={styles.chevron}>›</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing(3), paddingBottom: spacing(5) },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.ink,
    marginBottom: spacing(2),
  },
  hero: {
    height: 140,
    borderRadius: radii.lg,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing(3),
    ...shadow.card,
  },
  heroEmoji: { fontSize: 64 },

  heroImage: {
    width: "100%",
    height: "100%",
    borderRadius: radii.lg,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2),
    marginBottom: spacing(1.5),
    ...shadow.card,
  },
  content: {
    flexGrow: 1,
    padding: spacing(3),
    paddingBottom: spacing(5),
  },
  bottomContainer: {
    marginTop: 300,
    paddingBottom: 30,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radii.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing(2),
  },
  icon: { fontSize: 22 },
  titleRow: { flexDirection: "row", alignItems: "center" },
  rowTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.ink,
    marginRight: 8,
  },
  rowBody: { fontSize: 12, color: colors.slate, marginTop: 2, lineHeight: 17 },
  badge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 5,
    backgroundColor: colors.bubblegum,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { fontSize: 10, fontWeight: "800", color: "#fff" },
  chevron: { fontSize: 24, color: colors.slate, marginLeft: spacing(1) },
});
