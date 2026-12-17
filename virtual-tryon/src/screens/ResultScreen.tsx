import React, { useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import GarmentPlaceholder from '../components/GarmentPlaceholder';
import PrimaryButton from '../components/PrimaryButton';
import { formatPrice } from '../data/products';
import { layout } from '../theme/layout';
import { colors, radius, shadow, spacing } from '../theme/theme';
import { Product } from '../types';

interface Props {
  product: Product;
  personUri: string;
  onTryAgain: () => void;
  onHome: () => void;
}

export default function ResultScreen({
  product,
  personUri,
  onTryAgain,
  onHome,
}: Props) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const permission = await MediaLibrary.requestPermissionsAsync(true);
      if (!permission.granted) {
        Alert.alert(
          'Permission needed',
          'Allow photo access in Settings to save this image to your gallery.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ]
        );
        return;
      }
      await MediaLibrary.saveToLibraryAsync(personUri);
      setSaved(true);
      Alert.alert('Saved', 'Your photo was saved to your gallery.');
    } catch {
      Alert.alert(
        'Could not save',
        'Saving is not supported in this environment or the file could not be written. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <Text style={styles.title}>Your preview</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>DEMO PREVIEW</Text>
          </View>
        </View>

        <View style={styles.previewCard}>
          <Image
            source={{ uri: personUri }}
            style={styles.personImage}
            resizeMode="cover"
          />
          <View style={styles.garmentChip}>
            <View style={styles.chipThumb}>
              <GarmentPlaceholder
                color={product.color}
                accent={product.accent}
                emoji={product.emoji}
                emojiSize={22}
              />
            </View>
            <View style={styles.chipInfo}>
              <Text style={styles.chipName} numberOfLines={1}>
                {product.name}
              </Text>
              <Text style={styles.chipPrice}>{formatPrice(product.price)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>This is not an AI-generated image</Text>
          <Text style={styles.noticeText}>
            Demo Mode shows your selected photo together with the selected
            garment. The garment is not rendered onto your body. Real try-on
            generation will come in a later version.
          </Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            title={saved ? 'Saved to Gallery ✓' : 'Save Photo to Gallery'}
            variant="secondary"
            onPress={handleSave}
            loading={saving}
            disabled={saved}
          />
          <PrimaryButton title="Try Again" onPress={onTryAgain} />
          <PrimaryButton title="Home" variant="outline" onPress={onHome} />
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
  },
  badge: {
    backgroundColor: colors.warningSoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
    color: colors.warning,
  },
  previewCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    ...shadow,
  },
  personImage: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: radius.md,
    backgroundColor: colors.border,
  },
  garmentChip: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderRadius: radius.md,
    padding: spacing.sm,
  },
  chipThumb: {
    width: 40,
  },
  chipInfo: {
    flex: 1,
  },
  chipName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  chipPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  notice: {
    backgroundColor: colors.warningSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.warning,
  },
  noticeText: {
    fontSize: 13,
    color: colors.warning,
  },
  actions: {
    gap: spacing.sm,
  },
});