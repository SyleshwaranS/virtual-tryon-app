import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { radius } from '../theme/theme';

interface Props {
  color: string;
  accent: string;
  emoji: string;
  emojiSize?: number;
  style?: StyleProp<ViewStyle>;
}

export default function GarmentPlaceholder({
  color,
  accent,
  emoji,
  emojiSize = 56,
  style,
}: Props) {
  return (
    <View style={[styles.container, { backgroundColor: color }, style]}>
      <View style={[styles.circle, { backgroundColor: accent, opacity: 0.12 }]} />
      <Text style={[styles.emoji, { fontSize: emojiSize }]}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    width: '80%',
    aspectRatio: 1,
    borderRadius: radius.pill,
  },
  emoji: {
    textAlign: 'center',
  },
});