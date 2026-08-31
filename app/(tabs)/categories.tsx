import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/src/components/ProductCard';
import { CATEGORIES, getProductsByCategory } from '@/src/data/products';

export default function CategoriesScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [selectedCat, setSelectedCat] = useState(params.categoryId ?? '1');

  const products = getProductsByCategory(selectedCat as string);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Categories</Text>
      </View>

      {/* Category Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.tab, selectedCat === cat.id && styles.tabActive]}
            onPress={() => setSelectedCat(cat.id)}
          >
            <Text style={styles.tabEmoji}>{cat.icon}</Text>
            <Text style={[styles.tabLabel, selectedCat === cat.id && styles.tabLabelActive]}>
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        <Text style={styles.count}>{products.length} products found</Text>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onPress={(p) => router.push({ pathname: '/product/[id]', params: { id: p.id } })}
          />
        ))}
        {products.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyText}>No products in this category</Text>
          </View>
        )}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  title: { fontSize: 24, fontWeight: '800', color: '#1a1a2e' },
  tabs: { paddingHorizontal: 12, marginBottom: 8, maxHeight: 80 },
  tab: {
    alignItems: 'center', backgroundColor: '#fff', borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 8, marginHorizontal: 4,
    borderWidth: 2, borderColor: 'transparent',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  tabActive: { borderColor: '#0a7ea4', backgroundColor: '#e0f2fe' },
  tabEmoji: { fontSize: 20, marginBottom: 2 },
  tabLabel: { fontSize: 11, color: '#6b7280', fontWeight: '500' },
  tabLabelActive: { color: '#0a7ea4', fontWeight: '700' },
  list: { flex: 1, paddingHorizontal: 16 },
  count: { fontSize: 13, color: '#9ca3af', marginBottom: 12, marginTop: 4 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyEmoji: { fontSize: 50, marginBottom: 12 },
  emptyText: { fontSize: 16, color: '#9ca3af' },
});
