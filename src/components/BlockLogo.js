import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { colors, radii } from '../theme/theme';

// Signature element: three stacked "toy blocks" that gently settle into
// place, one per accent color — a physical nod to building/innovating.
export default function BlockLogo({ size = 64, showWordmark = true }) {
  const drops = useRef([0, 1, 2].map(() => new Animated.Value(-18))).current;
  const fades = useRef([0, 1, 2].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const anims = drops.map((drop, i) =>
      Animated.parallel([
        Animated.timing(drop, {
          toValue: 0,
          duration: 420,
          delay: i * 120,
          easing: Easing.out(Easing.back(1.6)),
          useNativeDriver: true,
        }),
        Animated.timing(fades[i], {
          toValue: 1,
          duration: 260,
          delay: i * 120,
          useNativeDriver: true,
        }),
      ])
    );
    Animated.stagger(0, anims).start();
  }, []);

  const blockColors = [colors.sunburst, colors.bubblegum, colors.mint];
  const block = size * 0.34;

  return (
    <View style={styles.wrap}>
      <View style={[styles.row, { width: size, height: block }]}>
        {blockColors.map((c, i) => (
          <Animated.View
            key={i}
            style={[
              styles.block,
              {
                width: block,
                height: block,
                backgroundColor: c,
                borderRadius: radii.sm * (block / 24),
                marginLeft: i === 0 ? 0 : 6,
                opacity: fades[i],
                transform: [{ translateY: drops[i] }],
              },
            ]}
          />
        ))}
      </View>
      {showWordmark && (
        <Text style={styles.wordmark}>
          Inno<Text style={{ color: colors.bubblegum }}>Toys</Text>
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'flex-end' },
  block: {
    shadowColor: '#1A1A2E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  wordmark: {
    marginTop: 14,
    fontSize: 26,
    fontWeight: '800',
    color: '#2B4C7E',
    letterSpacing: 0.2,
  },
});
