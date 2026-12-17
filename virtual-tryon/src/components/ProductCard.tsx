import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatPrice } from '../data/products';
import { colors, radius, shadow, spacing } from '../theme/theme';
import { Product } from '../types';
import GarmentPlaceholder from './GarmentPlaceholder';

interface Props {
  product: Product;
  selected: boolean;
  onPress: (product: Product) => void;
}

export default function ProductCard({ product, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={() => onPress(product)}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${formatPrice(product.price)}`}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.card,
        selected && styles.cardSelected,
        pressed && styles.pressed,
      ]}
    >
      <View>
        <GarmentPlaceholder
          color={product.color}
          accent={product.accent}
          emoji={product.emoji}
        />
        {selected && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✓</Text>
          </View>
        )}
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.price}>{formatPrice(product.price)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadow,
  },
  cardSelected: {
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  name: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.xs,
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    minHeight: 38,
  },
  price: {
    paddingHorizontal: spacing.xs,
    paddingBottom: spacing.xs,
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 26,
    height: 26,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});