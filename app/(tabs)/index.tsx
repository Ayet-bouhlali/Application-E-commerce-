import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/src/components/ProductCard';
import { getFeaturedProducts, CATEGORIES } from '@/src/data/products';
import { useCart } from '@/src/context/CartContext';

export default function HomeScreen() {
  const router = useRouter();
  const { cartCount } = useCart();
  const featured = getFeaturedProducts();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello 👋</Text>
            <Text style={styles.subtitle}>Find what you need</Text>
          </View>
          <TouchableOpacity style={styles.cartBtn} onPress={() => router.push('/(tabs)/cart')}>
            <Text style={styles.cartIcon}>🛒</Text>
            {cartCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Search bar (decorative) */}
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>Search products...</Text>
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>Summer Sale 🔥</Text>
            <Text style={styles.bannerSub}>Up to 40% off on selected items</Text>
            <TouchableOpacity
              style={styles.bannerBtn}
              onPress={() => router.push('/(tabs)/categories')}
            >
              <Text style={styles.bannerBtnText}>Shop Now →</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.bannerEmoji}>🛍️</Text>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/categories')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.catChip}
              onPress={() => router.push({ pathname: '/(tabs)/categories', params: { categoryId: cat.id } })}
            >
              <Text style={styles.catEmoji}>{cat.icon}</Text>
              <Text style={styles.catName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Products */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
        </View>
        {featured.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onPress={(p) => router.push({ pathname: '/product/[id]', params: { id: p.id } })}
          />
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  container: { flex: 1, paddingHorizontal: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
  greeting: { fontSize: 22, fontWeight: '700', color: '#1a1a2e' },
  subtitle: { fontSize: 14, color: '#6b7280', marginTop: 2 },
  cartBtn: { position: 'relative', padding: 8 },
  cartIcon: { fontSize: 26 },
  badge: {
    position: 'absolute', top: 4, right: 4,
    backgroundColor: '#ef4444', borderRadius: 8,
    width: 18, height: 18, alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 12, padding: 12,
    marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05,
    shadowRadius: 4, elevation: 2,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchPlaceholder: { color: '#9ca3af', fontSize: 15 },
  banner: {
    backgroundColor: '#0a7ea4', borderRadius: 20, padding: 20,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 24,
  },
  bannerText: { flex: 1 },
  bannerTitle: { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 4 },
  bannerSub: { fontSize: 13, color: '#bfdbfe', marginBottom: 12 },
  bannerBtn: { backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8, alignSelf: 'flex-start' },
  bannerBtnText: { color: '#0a7ea4', fontWeight: '700', fontSize: 13 },
  bannerEmoji: { fontSize: 50 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1a1a2e' },
  seeAll: { fontSize: 14, color: '#0a7ea4', fontWeight: '600' },
  catScroll: { marginBottom: 24 },
  catChip: {
    alignItems: 'center', backgroundColor: '#fff', borderRadius: 16,
    paddingHorizontal: 16, paddingVertical: 12, marginRight: 10,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  catEmoji: { fontSize: 24, marginBottom: 4 },
  catName: { fontSize: 12, color: '#374151', fontWeight: '500' },
});
