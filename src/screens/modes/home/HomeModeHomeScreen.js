/**
 * Home Mode — Home tab
 * ---------------------
 * Matches the PDF's "Home mode" screens 4A/4B/4C, which are really one
 * screen with two accordion sections that expand in place:
 *   1. Notifications — collapsed shows a one-line teaser; expanded shows
 *      the fuller activity summary.
 *   2. Routine — a schedule of patrols the pet runs, with add/edit/delete
 *      and a small "new routine" form (title + time + Schedule/Cancel).
 *
 * Both accordions are driven by simple local `useState` — there's no
 * navigation involved, everything happens inline on this one screen,
 * exactly like the reference mockup.
 */
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
  Image
} from "react-native";
import { colors, spacing, radii, shadow } from "../../../theme/theme";
import FieldInput from "../../../components/FieldInput";
import { useAuth } from "../../../context/AuthContext";

// The 4 quick-status tiles under the pet's mood card.
const QUICK_TILES = [
  { id: "monitor", emoji: "🏠", label: "Home Monitor", value: "Active" },
  { id: "sound", emoji: "🔊", label: "Sound Alert", value: "Silent" },
  {
    id: "routine",
    emoji: "📋",
    label: "Routine",
    value: "Morning & evening patrols",
  },
  { id: "live", emoji: "📡", label: "Live", value: "Live home view" },
];

export default function HomeModeHomeScreen() {
  const { user } = useAuth();
  const petName = user?.petName || "Your buddy";

  // Single accordion toggle: expanding "Notifications" also reveals the
  // Routine editor beneath it, matching the reference flow.
  const [expanded, setExpanded] = useState(false);
  const [liveViewOn, setLiveViewOn] = useState(true);

  const [routines, setRoutines] = useState([
    { id: "r1", title: "Morning patrol", time: "10:00", done: true },
    { id: "r2", title: "Evening patrol", time: "16:00", done: false },
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("");

  const removeRoutine = (id) =>
    setRoutines((prev) => prev.filter((r) => r.id !== id));

  const scheduleRoutine = () => {
    if (!newTitle.trim()) return;
    setRoutines((prev) => [
      ...prev,
      {
        id: `r${Date.now()}`,
        title: newTitle.trim(),
        time: newTime || "—",
        done: false,
      },
    ]);
    setNewTitle("");
    setNewTime("");
  };

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Home mode</Text>
          <Text style={styles.subtitle}>
            Personal companion &amp; Home safety
          </Text>
        </View>
        <View style={styles.headerIcons}>
          <Text style={styles.headerIcon}>▤</Text>
          <Text style={styles.headerIcon}>☰</Text>
        </View>
      </View>

      {/* Pet mood card */}
      <View style={styles.moodCard}>
       
        <Image
          source={require("../../../../assets/images/home mode- bg.png")}
          style={{ width: 300, height: 300 }}
        />
        <Text style={styles.moodTitle}>{petName} is happy 😊</Text>
        <Text style={styles.moodSub}>I am here with you!</Text>
        <View style={styles.moodBadges}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🔋 100%</Text>
          </View>
          <View style={[styles.badge, styles.badgeHeart]}>
            <Text style={styles.badgeText}>❤️</Text>
          </View>
        </View>
      </View>

      {/* Quick status tiles */}
      <View style={styles.tileRow}>
        {QUICK_TILES.map((t) => (
          <Pressable
            key={t.id}
            style={styles.tile}
            onPress={() => t.id === "routine" && setExpanded((e) => !e)}
          >
            <Text style={styles.tileEmoji}>{t.emoji}</Text>
            <Text style={styles.tileLabel}>{t.label}</Text>
            <Text style={styles.tileValue} numberOfLines={1}>
              {t.value}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Notifications accordion */}
      <Pressable
        style={styles.sectionCard}
        onPress={() => setExpanded((e) => !e)}
      >
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Notifications 🔴</Text>
          <Text style={styles.chevron}>{expanded ? "⌃" : "⌄"}</Text>
        </View>
        <Text style={styles.notificationText}>
          {expanded
            ? "Completed morning patrol — no unusual activity, one parcel at doorstep."
            : "Battery 100% charged, unplug charger"}
        </Text>
      </Pressable>

      {/* Routine editor — only shown once the accordion is expanded */}
      {expanded && (
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Routine</Text>
          </View>

          {routines.map((r) => (
            <View key={r.id} style={styles.routineRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.routineTitle}>
                  {r.title} {r.time !== "—" ? r.time : ""}
                </Text>
              </View>
              <View
                style={[
                  styles.statusPill,
                  r.done ? styles.statusDone : styles.statusPending,
                ]}
              >
                <Text style={styles.statusPillText}>
                  {r.done ? "completed" : "Pending"}
                </Text>
              </View>
              <Pressable onPress={() => removeRoutine(r.id)} hitSlop={8}>
                <Text style={styles.deleteIcon}>🗑️</Text>
              </Pressable>
            </View>
          ))}

          <Text style={styles.addLabel}>Add</Text>
          <FieldInput
            placeholder="write title here"
            value={newTitle}
            onChangeText={setNewTitle}
          />
          <FieldInput
            placeholder="Schedule time (e.g. 18:00)"
            value={newTime}
            onChangeText={setNewTime}
          />
          <View style={styles.routineActions}>
            <Pressable style={styles.scheduleBtn} onPress={scheduleRoutine}>
              <Text style={styles.scheduleBtnText}>Schedule</Text>
            </Pressable>
            <Pressable
              style={styles.cancelBtn}
              onPress={() => {
                setNewTitle("");
                setNewTime("");
              }}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Live home view */}
      <View style={styles.liveCard}>
        <View style={styles.liveHeaderRow}>
          <Text style={styles.sectionTitle}>Live home view</Text>
          <View style={styles.liveControls}>
            <Text style={styles.downloadIcon}>⬇️</Text>
            <Switch
              value={liveViewOn}
              onValueChange={setLiveViewOn}
              trackColor={{ true: colors.homeMode }}
            />
          </View>
        </View>
        <View style={styles.livePreview}>
          <Text style={styles.livePreviewText}>
            {liveViewOn ? "📷 Streaming living room…" : "Live view paused"}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: { padding: spacing(3), paddingBottom: spacing(6) },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: spacing(2.5),
  },
  title: { fontSize: 20, fontWeight: "800", color: colors.ink },
  subtitle: { fontSize: 12, color: colors.slate, marginTop: 2 },
  headerIcons: { flexDirection: "row", gap: spacing(1.5) },
  headerIcon: { fontSize: 18, color: colors.ink },

  moodCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    alignItems: "center",
    padding: spacing(3),
    marginBottom: spacing(2.5),
    ...shadow.card,
  },
  moodEmoji: { fontSize: 72, marginBottom: spacing(1) },
  moodTitle: { fontSize: 16, fontWeight: "800", color: colors.ink },
  moodSub: {
    fontSize: 12,
    color: colors.slate,
    marginTop: 2,
    marginBottom: spacing(1.5),
  },
  moodBadges: { flexDirection: "row", gap: spacing(1) },
  badge: {
    backgroundColor: "#E6F7F5",
    borderRadius: radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeHeart: { backgroundColor: "#FFE8E8" },
  badgeText: { fontSize: 12, fontWeight: "700", color: colors.ink },

  tileRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: spacing(2.5),
  },
  tile: {
    width: "23.5%",
    backgroundColor: colors.card,
    borderRadius: radii.md,
    paddingVertical: spacing(1.25),
    paddingHorizontal: 4,
    alignItems: "center",
    ...shadow.card,
  },
  tileEmoji: { fontSize: 18, marginBottom: 4 },
  tileLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.ink,
    textAlign: "center",
  },
  tileValue: {
    fontSize: 9,
    color: colors.slate,
    textAlign: "center",
    marginTop: 2,
  },

  sectionCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2),
    marginBottom: spacing(2),
    ...shadow.card,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  sectionTitle: { fontSize: 14, fontWeight: "800", color: colors.ink },
  chevron: { fontSize: 16, color: colors.slate },
  notificationText: { fontSize: 13, color: colors.slate, lineHeight: 18 },

  routineRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing(1),
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  routineTitle: { fontSize: 13, fontWeight: "600", color: colors.ink },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radii.pill,
    marginRight: spacing(1),
  },
  statusDone: { backgroundColor: "#E6F7F5" },
  statusPending: { backgroundColor: "#FFE8E8" },
  statusPillText: { fontSize: 10, fontWeight: "700", color: colors.ink },
  deleteIcon: { fontSize: 14 },

  addLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.slate,
    marginTop: spacing(1),
    marginBottom: spacing(1),
  },
  routineActions: { flexDirection: "row", gap: spacing(1) },
  scheduleBtn: {
    flex: 1,
    backgroundColor: colors.success,
    borderRadius: radii.pill,
    paddingVertical: 12,
    alignItems: "center",
  },
  scheduleBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  cancelBtn: {
    flex: 1,
    backgroundColor: colors.line,
    borderRadius: radii.pill,
    paddingVertical: 12,
    alignItems: "center",
  },
  cancelBtnText: { color: colors.ink, fontWeight: "700", fontSize: 13 },

  liveCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(2),
    ...shadow.card,
  },
  liveHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing(1.5),
  },
  liveControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing(1.5),
  },
  downloadIcon: { fontSize: 16 },
  livePreview: {
    height: 120,
    borderRadius: radii.md,
    backgroundColor: colors.sand,
    alignItems: "center",
    justifyContent: "center",
  },
  livePreviewText: { fontSize: 13, color: colors.slate },
});
