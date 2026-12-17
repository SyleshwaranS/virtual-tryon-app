import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme/theme';

interface Props {
  onDone: () => void;
}

const STEPS = [
  'Preparing your photo…',
  'Lining up the selected garment…',
  'Building your demo preview…',
];

const STEP_MS = 900;

export default function LoadingScreen({ onDone }: Props) {
  const [step, setStep] = useState(0);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
    }, STEP_MS);
    const timeout = setTimeout(() => onDoneRef.current(), STEP_MS * STEPS.length);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.step}>{STEPS[step]}</Text>
      <Text style={styles.note}>Demo Mode · no AI processing</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  step: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  note: {
    fontSize: 13,
    color: colors.textMuted,
  },
});