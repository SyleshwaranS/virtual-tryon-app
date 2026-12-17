import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CategoryChips from '../components/CategoryChips';
import GarmentPlaceholder from '../components/GarmentPlaceholder';
import PrimaryButton from '../components/PrimaryButton';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS, formatPrice } from '../data/products';
import { colors, radius, shadow, spacing } from '../theme/theme';
import { layout } from '../theme/layout';
import { CategoryFilter, Product } from '../types';

interface Props {
  selectedProduct: Product | null;
  onSelectProduct: (product: Product) => void;
  onContinue: () => void;
}

export default function HomeScreen({
  selectedProduct,
  onSelectProduct,
  onContinue,
}: Props) {
  const [category, setCategory] = useState<CategoryFilter>('all');

  const visibleProducts = useMemo(
    () =>
      category === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === category),
    [category]
  );

  // Pad odd-length lists so the last card keeps the same width as the others
  const listData: (Product | null)[] =
    visibleProducts.length % 2 === 1 ? [...visibleProducts, null] : visibleProducts;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Virtual Try-On</Text>
        <Text style={styles.subtitle}>
          Pick a garment, then add your photo to see a demo preview.
        </Text>
      </View>

      <CategoryChips
        categories={CATEGORIES}
        selected={category}
        onSelect={setCategory}
      />

      <FlatList
        data={listData}
        keyExtractor={(item, index) => item?.id ?? `spacer-${index}`}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: selectedProduct ? 140 : spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) =>
          item ? (
            <ProductCard
              product={item}
              selected={selectedProduct?.id === item.id}
              onPress={onSelectProduct}
            />
          ) : (
            <View style={styles.spacer} />
          )
        }
        ListEmptyComponent={
          <Text style={styles.empty}>No items in this category yet.</Text>
        }
      />

      {selectedProduct && (
        <View style={styles.bottomBar}>
          <View style={styles.selectedRow}>
            <View style={styles.thumb}>
              <GarmentPlaceholder
                color={selectedProduct.color}
                accent={selectedProduct.accent}
                emoji={selectedProduct.emoji}
                emojiSize={24}
              />
            </View>
            <View style={styles.selectedInfo}>
              <Text style={styles.selectedLabel}>Selected</Text>
              <Text style={styles.selectedName} numberOfLines={1}>
                {selectedProduct.name}
              </Text>
            </View>
            <Text style={styles.selectedPrice}>
              {formatPrice(selectedProduct.price)}
            </Text>
          </View>
          <PrimaryButton title="Continue" onPress={onContinue} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: layout.topInset,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    marginTop: spacing.xs,
    fontSize: 14,
    color: colors.textMuted,
  },
  list: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  row: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  spacer: {
    flex: 1,
  },
  empty: {
    textAlign: 'center',
    marginTop: spacing.xl,
    color: colors.textMuted,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: layout.bottomInset,
    gap: spacing.md,
    ...shadow,
  },
  selectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  thumb: {
    width: 44,
  },
  selectedInfo: {
    flex: 1,
  },
  selectedLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  selectedName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  selectedPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
});