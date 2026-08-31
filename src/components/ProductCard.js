import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onPress }) {
  const { addToCart } = useCart();

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress && onPress(product)} activeOpacity={0.85}>
      <View style={styles.emojiBox}>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
        <View style={styles.row}>
          <Text style={styles.rating}>⭐ {product.rating}</Text>
          <Text style={styles.reviews}>({product.reviews})</Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={(e) => { e.stopPropagation(); addToCart(product); }}
          >
            <Text style={styles.addBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: 'row',
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  emojiBox: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: '#f0f4ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  emoji: { fontSize: 36 },
  info: { flex: 1, justifyContent: 'space-between' },
  name: { fontSize: 15, fontWeight: '600', color: '#1a1a2e', marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontSize: 13, color: '#f59e0b' },
  reviews: { fontSize: 12, color: '#9ca3af' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  price: { fontSize: 17, fontWeight: '700', color: '#0a7ea4' },
  addBtn: {
    backgroundColor: '#0a7ea4',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: '#fff', fontSize: 20, fontWeight: '700', lineHeight: 22 },
});
