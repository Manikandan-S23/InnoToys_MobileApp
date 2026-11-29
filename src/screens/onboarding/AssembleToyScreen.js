/**
 * Screen 2 — Assembly guide
 * -------------------------
 * Exactly 3 steps, matching the PDF: Unbox -> Assemble me -> Charge & connect.
 * One step is shown per screen with an orange progress bar up top, and a
 * single "Continue" button that either advances the step or, on the last
 * step, moves on to "Name your pet".
 */
import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Image } from "react-native";
import { colors, spacing, radii } from "../../theme/theme";
import PillButton from "../../components/PillButton";

const STEPS = [
  {
    label: "Step 1",
    title: "Unbox",

    image: require("../../../assets/images/unbox.png"),
    body: "Take out the robot, charging dock, fur shell, and tail from the package.",
  },
  {
    label: "Step 2",
    title: "Assemble me",
    image: require("../../../assets/images/assemble.png"),
    body: "Attach the fur shell and tail to bring your companion to life.",
  },
  {
    label: "Step 3",
    title: "Charge & connect",

    image: require("../../../assets/images/charge and connect.png"),
    body: 'Charge your companion to 100%, then connect it to the app via Bluetooth and say "Hello!"',
  },
];

export default function AssembleToyScreen({ navigation }) {
  const [step, setStep] = useState(0);
  const isLast = step === STEPS.length - 1;
  const current = STEPS[step];
  const progress = (step + 1) / STEPS.length;

  const onContinue = () => {
    if (isLast) {
      navigation.navigate("NamePet");
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <SafeAreaView style={styles.flex}>
      {/* Loading/progress bar — fills a third more with each step */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      <View style={styles.header}>
        <Text style={styles.title}>{current.title}</Text>
        <Text style={styles.stepLabel}>{current.label}</Text>
      </View>

      <View style={styles.center}>
        <View style={styles.iconBadge}>
          <Image
            source={current.image}
            style={styles.iconImage}
            resizeMode="contain"
             style={{ width: 300, height: 200 }}
          />
        </View>

        <Text style={styles.body}>{current.body}</Text>
      </View>

      <View style={styles.footer}>
        <PillButton title="Continue" onPress={onContinue} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  progressTrack: {
    height: 6,
    backgroundColor: colors.line,
    marginTop: spacing(1),
  },
  progressFill: { height: "100%", backgroundColor: colors.sunburst },

  header: { paddingHorizontal: spacing(3), paddingTop: spacing(3) },
  title: { fontSize: 22, fontWeight: "800", color: colors.ink },
  stepLabel: { fontSize: 13, color: colors.slate, marginTop: 4 },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing(4),
  },
  iconBadge: {
    width: 140,
    height: 140,
    borderRadius: radii.lg,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing(3),
  },
  icon: { fontSize: 64 },
  body: {
    fontSize: 15,
    color: colors.slate,
    textAlign: "center",
    lineHeight: 21,
    paddingHorizontal: spacing(2),
  },

  footer: { paddingHorizontal: spacing(3), paddingBottom: spacing(4) },
});
