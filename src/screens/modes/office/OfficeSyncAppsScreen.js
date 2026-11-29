/**
 * OfficeSyncAppsScreen — NEW FEATURE
 * -----------------------------------
 * Matches "1. Sync apps" from the Office mode (Doctors) spec: a new user
 * connects their calendar and email so the assistant can read meetings,
 * deadlines, and reminders. Reachable from the Home screen banner, and
 * also from Settings at any time to reconnect / adjust sync preferences.
 */
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radii, shadow } from "../../../theme/theme";
import { useAuth } from "../../../context/AuthContext";
import { useOfficeData } from "../../../context/OfficeDataContext";
import googlecalender from "../../../../assets/images/google_calender.png";
import outlookcalender from "../../../../assets/images/outlook_calender.png";

export default function OfficeSyncAppsScreen({ navigation }) {
  const { user } = useAuth();
  const { profession, sync, toggleCalendarConnect, toggleEmailConnect, toggleSyncPref } =
    useOfficeData();
  const petName = user?.petName || "<PET NAME/>";
  const honorific = profession === "lawyer" ? "Adv." : "Dr.";

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll}>
      <Text style={styles.eyebrow}>OFFICE MODE</Text>
      <Text style={styles.title}>Hi, {honorific} {user?.name || "there"}</Text>

      <Text style={styles.sectionTitle}>Sync your calendar</Text>
      <Text style={styles.sectionSub}>
        Connect your calendar so {petName} can see your schedule and keep you on
        track.
      </Text>
      <View style={styles.card}>
        <SyncRow
          image={googlecalender}
          iconBg="#EAF0FB"
          label="Google Calendar"
          sub="Sync your events, meetings and appointments."
          connected={sync.calendarConnected}
          onPress={toggleCalendarConnect}
        />
        <View style={styles.rowBorder} />

        <SyncRow
          image={outlookcalender}
          iconBg="#EAF0FB"
          label="Google Calendar"
          sub="Sync your events, meetings and appointments."
          connected={sync.calendarConnected}
          onPress={toggleCalendarConnect}
        />
      </View>

      <Text style={styles.sectionTitle}>Sync your email</Text>
      <Text style={styles.sectionSub}>
        Allow {petName} to read important emails and extract meetings, deadlines
        and reminders.
      </Text>
      <View style={styles.card}>
       
        <SyncRow
          image={googlecalender}
          iconBg="#EAF7F6"
          label="Gmail"
          sub="Sync your emails and appointments."
          connected={sync.emailConnected}
          onPress={toggleEmailConnect}
        />
        <View style={styles.rowBorder} />
      
        <SyncRow
          image={outlookcalender}
          iconBg="#EAF7F6"
          label="Outlook Mail"
          sub="Sync your emails and appointments."
          connected={sync.emailConnected}
          onPress={toggleEmailConnect}
        />
      </View>

      <Text style={styles.sectionTitle}>Sync preferences</Text>
      <View style={styles.card}>
        {/* <PrefRow
          icon="mail-unread-outline"
          label="Meeting invites"
          sub="Add meetings to your calendar"
          value={sync.meetingInvites}
          onToggle={() => toggleSyncPref("meetingInvites")}
        /> */}
        <PrefRow
          image={googlecalender}
          label="Meeting invites"
          sub="Add meetings to your calendar"
          value={sync.meetingInvites}
          onToggle={() => toggleSyncPref("meetingInvites")}
        />
        <View style={styles.rowBorder} />
        {/* <PrefRow
          icon="alarm-outline"
          label="Deadlines & reminders"
          sub="Create tasks and reminders"
          value={sync.deadlineReminders}
          onToggle={() => toggleSyncPref("deadlineReminders")}
        /> */}
        <PrefRow
          image={outlookcalender}
          label="Deadlines & reminders"
          sub="Add meetings to your calendar"
          value={sync.deadlineReminders}
          onToggle={() => toggleSyncPref("deadlineReminders")}
        />
      </View>

      <View style={styles.privacyCard}>
        <Ionicons name="shield-checkmark" size={18} color={colors.success} />
        <View style={{ flex: 1, marginLeft: spacing(1.5) }}>
          <Text style={styles.privacyTitle}>
            Your data is private and secure
          </Text>
          <Text style={styles.privacyBody}>
            {petName} only accesses what it needs to keep you organized. You're
            in control.
          </Text>
        </View>
      </View>

      {navigation && (
        <Pressable
          style={styles.doneButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.doneButtonText}>Done</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

function SyncRow({
  icon,
  iconBg,
  iconColor,
  label,
  sub,
  connected,
  onPress,
  image,
}) {
  return (
    <View style={styles.syncRow}>
      <View style={[styles.iconWrap, { backgroundColor: iconBg }]}>
        {image ? (
          <Image source={image} style={styles.iconImage} resizeMode="contain" />
        ) : (
          <Ionicons name={icon} size={18} color={iconColor} />
        )}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.syncLabel}>{label}</Text>
        <Text style={styles.syncSub}>{sub}</Text>
      </View>
      <Pressable
        onPress={onPress}
        style={[styles.connectBtn, connected && styles.connectedBtn]}
      >
        <Text
          style={[styles.connectBtnText, connected && styles.connectedBtnText]}
        >
          {connected ? "Connected" : "Connect"}
        </Text>
      </Pressable>
    </View>
  );
}

function PrefRow({ image, icon, label, sub, value, onToggle }) {
  return (
    <Pressable style={styles.prefRow} onPress={onToggle}>
      <Ionicons
        name={icon}
        size={18}
        color={colors.slate}
        style={{ marginRight: spacing(1.5) }}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.syncLabel}>{label}</Text>
        <Text style={styles.syncSub}>{sub}</Text>
      </View>
      <View style={[styles.toggleTrack, value && styles.toggleTrackOn]}>
        <View style={[styles.toggleThumb, value && styles.toggleThumbOn]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  iconImage: {
    width: 22,
    height: 22,
  },
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: { padding: spacing(3), paddingBottom: spacing(6) },
  eyebrow: {
    fontSize: 12,
    fontWeight: "800",
    color: colors.slate,
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.ink,
    marginBottom: spacing(2.5),
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.ink,
    marginBottom: 4,
  },
  sectionSub: {
    fontSize: 13,
    color: colors.slate,
    marginBottom: spacing(1.5),
    lineHeight: 18,
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1),
    marginBottom: spacing(3),
    ...shadow.card,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    marginHorizontal: spacing(1.5),
  },

  syncRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing(1.5),
  },
  syncLabel: { fontSize: 14, fontWeight: "700", color: colors.ink },
  syncSub: { fontSize: 12, color: colors.slate, marginTop: 2 },

  connectBtn: {
    backgroundColor: colors.officeMode,
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1),
    borderRadius: radii.pill,
  },
  connectedBtn: { backgroundColor: "#E7F3EC" },
  connectBtnText: { fontSize: 12, fontWeight: "700", color: "#fff" },
  connectedBtnText: { color: colors.success },

  prefRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  toggleTrack: {
    width: 44,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.line,
    padding: 3,
  },
  toggleTrackOn: { backgroundColor: colors.officeMode },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  toggleThumbOn: { transform: [{ translateX: 18 }] },

  privacyCard: {
    flexDirection: "row",
    backgroundColor: "#FFC26757",
    borderRadius: radii.lg,
    padding: spacing(2),
    marginBottom: spacing(3),
    alignItems: "flex-start",
  },
  privacyTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.ink,
    marginBottom: 2,
  },
  privacyBody: { fontSize: 12, color: colors.slate, lineHeight: 17 },

  doneButton: {
    backgroundColor: colors.officeMode,
    borderRadius: radii.pill,
    paddingVertical: spacing(1.75),
    alignItems: "center",
  },
  doneButtonText: { fontSize: 15, fontWeight: "700", color: "#fff" },
});
