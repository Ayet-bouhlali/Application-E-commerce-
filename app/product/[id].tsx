import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getProductById } from '@/src/data/products';
import { useCart } from '@/src/context/CartContext';

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  const product = getProductById(id as string);

  if (!product) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>😕</Text>
          <Text style={styles.notFoundText}>Product not found</Text>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backBtnText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    Alert.alert('Added to Cart ✅', `${quantity}x ${product.name} added to your cart`, [
      { text: 'Continue Shopping', style: 'cancel' },
      { text: 'View Cart', onPress: () => router.push('/(tabs)/cart') },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={styles.imageBg}>
          <Text style={styles.productEmoji}>{product.emoji}</Text>
          <TouchableOpacity style={styles.wishBtn} onPress={() => setWishlisted(!wishlisted)}>
            <Text style={styles.wishIcon}>{wishlisted ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.body}>
          <Text style={styles.name}>{product.name}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.stars}>{'⭐'.repeat(Math.round(product.rating))}</Text>
            <Text style={styles.ratingNum}>{product.rating}</Text>
            <Text style={styles.reviews}>({product.reviews} reviews)</Text>
          </View>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>In Stock ✓</Text>
            </View>
          </View>

          {/* Quantity */}
          <Text style={styles.label}>Quantity</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(Math.max(1, quantity - 1))}>
              <Text style={styles.qtyBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qty}>{quantity}</Text>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(quantity + 1)}>
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
            <Text style={styles.subtotal}>= ${(product.price * quantity).toFixed(2)}</Text>
          </View>

          {/* Features */}
          <View style={styles.features}>
            {['Free Shipping 🚚', '30-day Return Policy 🔄', 'Secure Payment 🔒'].map((f) => (
              <View key={f} style={styles.featureRow}>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.addBtn} onPress={handleAddToCart}>
          <Text style={styles.addBtnText}>🛒  Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn} onPress={() => {
          addToCart(product);
          router.push('/checkout');
        }}>
          <Text style={styles.buyBtnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  imageBg: { backgroundColor: '#e0f2fe', height: 260, alignItems: 'center', justifyContent: 'center' },
  productEmoji: { fontSize: 100 },
  wishBtn: { position: 'absolute', top: 16, right: 16, backgroundColor: '#fff', borderRadius: 20, padding: 8 },
  wishIcon: { fontSize: 22 },
  body: { padding: 20 },
  name: { fontSize: 24, fontWeight: '800', color: '#1a1a2e', marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  stars: { fontSize: 14 },
  ratingNum: { fontSize: 15, fontWeight: '700', color: '#f59e0b' },
  reviews: { fontSize: 13, color: '#9ca3af' },
  description: { fontSize: 15, color: '#4b5563', lineHeight: 24, marginBottom: 16 },
  priceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  price: { fontSize: 28, fontWeight: '800', color: '#0a7ea4' },
  badge: { backgroundColor: '#d1fae5', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { color: '#059669', fontWeight: '600', fontSize: 13 },
  label: { fontSize: 15, fontWeight: '600', color: '#374151', marginBottom: 10 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  qtyBtn: { backgroundColor: '#e0f2fe', borderRadius: 10, width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { fontSize: 20, color: '#0a7ea4', fontWeight: '700' },
  qty: { fontSize: 20, fontWeight: '700', color: '#1a1a2e', minWidth: 28, textAlign: 'center' },
  subtotal: { fontSize: 18, fontWeight: '700', color: '#0a7ea4', marginLeft: 8 },
  features: { gap: 8 },
  featureRow: { backgroundColor: '#f0fdf4', borderRadius: 10, padding: 10 },
  featureText: { fontSize: 14, color: '#374151' },
  footer: { flexDirection: 'row', padding: 16, gap: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  addBtn: { flex: 1, backgroundColor: '#e0f2fe', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  addBtnText: { color: '#0a7ea4', fontSize: 15, fontWeight: '700' },
  buyBtn: { flex: 1, backgroundColor: '#0a7ea4', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  buyBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  notFoundEmoji: { fontSize: 60 },
  notFoundText: { fontSize: 18, color: '#6b7280' },
  backBtn: { backgroundColor: '#0a7ea4', borderRadius: 10, paddingHorizontal: 24, paddingVertical: 12 },
  backBtnText: { color: '#fff', fontWeight: '600' },
});
