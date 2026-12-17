import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import GarmentPlaceholder from '../components/GarmentPlaceholder';
import PrimaryButton from '../components/PrimaryButton';
import { formatPrice } from '../data/products';
import { layout } from '../theme/layout';
import { colors, radius, shadow, spacing } from '../theme/theme';
import { Product } from '../types';

interface Props {
  product: Product;
  personUri: string;
  onGenerate: () => void;
  onChangePhoto: () => void;
  onChangeGarment: () => void;
}

export default function ConfirmScreen({
  product,
  personUri,
  onGenerate,
  onChangePhoto,
  onChangeGarment,
}: Props) {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Confirm your selection</Text>
        <Text style={styles.subtitle}>
          Check your photo and garment, then generate the demo preview.
        </Text>

        <View style={styles.row}>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Your photo</Text>
            <Image
              source={{ uri: personUri }}
              style={styles.personImage}
              resizeMode="cover"
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Garment</Text>
            <GarmentPlaceholder
              color={product.color}
              accent={product.accent}
              emoji={product.emoji}
              style={styles.garment}
            />
            <Text style={styles.garmentName} numberOfLines={2}>
              {product.name}
            </Text>
            <Text style={styles.garmentPrice}>{formatPrice(product.price)}</Text>
          </View>
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Demo Mode: no AI is used. The preview shows your photo alongside the
            garment you selected.
          </Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton title="Generate Try-On" onPress={onGenerate} />
          <PrimaryButton
            title="Change Photo"
            variant="secondary"
            onPress={onChangePhoto}
          />
          <PrimaryButton
            title="Change Garment"
            variant="outline"
            onPress={onChangeGarment}
          />
        </View>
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
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    ...shadow,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  personImage: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: radius.md,
    backgroundColor: colors.border,
  },
  garment: {
    aspectRatio: 3 / 4,
  },
  garmentName: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.xs,
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  garmentPrice: {
    paddingHorizontal: spacing.xs,
    paddingBottom: spacing.xs,
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  notice: {
    backgroundColor: colors.warningSoft,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  noticeText: {
    fontSize: 13,
    color: colors.warning,
  },
  actions: {
    gap: spacing.sm,
  },
});