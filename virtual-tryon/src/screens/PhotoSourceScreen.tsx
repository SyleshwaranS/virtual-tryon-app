import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import GarmentPlaceholder from '../components/GarmentPlaceholder';
import PrimaryButton from '../components/PrimaryButton';
import { formatPrice } from '../data/products';
import { useImageSource } from '../hooks/useImageSource';
import { layout } from '../theme/layout';
import { colors, radius, shadow, spacing } from '../theme/theme';
import { Product } from '../types';

interface Props {
  product: Product;
  onPhotoSelected: (uri: string) => void;
  onBack: () => void;
}

export default function PhotoSourceScreen({
  product,
  onPhotoSelected,
  onBack,
}: Props) {
  const { busy, pickFromGallery, takePhoto } = useImageSource(onPhotoSelected);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Add your photo</Text>
        <Text style={styles.subtitle}>
          Upload or capture a clear, front-facing photo of yourself.
        </Text>

        <View style={styles.summary}>
          <View style={styles.thumb}>
            <GarmentPlaceholder
              color={product.color}
              accent={product.accent}
              emoji={product.emoji}
              emojiSize={28}
            />
          </View>
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryLabel}>Selected garment</Text>
            <Text style={styles.summaryName} numberOfLines={1}>
              {product.name}
            </Text>
            <Text style={styles.summaryPrice}>{formatPrice(product.price)}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            title="Upload from Gallery"
            onPress={pickFromGallery}
            loading={busy}
          />
          <PrimaryButton
            title="Take a Photo"
            variant="secondary"
            onPress={takePhoto}
            disabled={busy}
          />
        </View>

        <View style={styles.tips}>
          <Text style={styles.tipsTitle}>Tips for a good photo</Text>
          <Text style={styles.tip}>• Stand straight, facing the camera</Text>
          <Text style={styles.tip}>• Use good lighting and a plain background</Text>
          <Text style={styles.tip}>• Make sure your upper body is visible</Text>
        </View>

        <PrimaryButton title="Back" variant="outline" onPress={onBack} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: layout.topInset,
  },
  content: {
    padding: spacing.md,
    paddingBottom: layout.bottomInset + spacing.md,
    gap: spacing.md,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    ...shadow,
  },
  thumb: {
    width: 64,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  summaryName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  summaryPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  actions: {
    gap: spacing.sm,
  },
  tips: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primaryDark,
    marginBottom: spacing.xs,
  },
  tip: {
    fontSize: 13,
    color: colors.primaryDark,
  },
});