import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '@/src/context/CartContext';

const MENU_ITEMS = [
  { icon: '📦', label: 'My Orders', sub: '3 orders placed' },
  { icon: '❤️', label: 'Wishlist', sub: '12 items saved' },
  { icon: '📍', label: 'Addresses', sub: '2 addresses saved' },
  { icon: '💳', label: 'Payment Methods', sub: 'Visa ending in 4242' },
  { icon: '🔔', label: 'Notifications', sub: 'All notifications on' },
  { icon: '🔒', label: 'Privacy & Security', sub: '' },
  { icon: '❓', label: 'Help & Support', sub: '' },
  { icon: '⚙️', label: 'Settings', sub: '' },
];

export default function ProfileScreen() {
  const { cartCount, cartTotal } = useCart();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Hero */}
        <View style={styles.hero}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <Text style={styles.name}>Guest User</Text>
          <Text style={styles.email}>guest@example.com</Text>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{cartCount}</Text>
            <Text style={styles.statLabel}>In Cart</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menu}>
          {MENU_ITEMS.map((item, i) => (
            <TouchableOpacity key={i} style={[styles.menuItem, i < MENU_ITEMS.length - 1 && styles.menuItemBorder]}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <View style={styles.menuText}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                {item.sub ? <Text style={styles.menuSub}>{item.sub}</Text> : null}
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>🚪 Sign Out</Text>
        </TouchableOpacity>
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  hero: { alignItems: 'center', padding: 24, backgroundColor: '#fff', marginBottom: 16 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#e0f2fe', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 40 },
  name: { fontSize: 20, fontWeight: '700', color: '#1a1a2e', marginBottom: 4 },
  email: { fontSize: 14, color: '#6b7280', marginBottom: 16 },
  editBtn: { backgroundColor: '#e0f2fe', borderRadius: 10, paddingHorizontal: 24, paddingVertical: 8 },
  editBtnText: { color: '#0a7ea4', fontWeight: '600', fontSize: 14 },
  statsRow: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, marginHorizontal: 16,
    padding: 16, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '800', color: '#0a7ea4', marginBottom: 2 },
  statLabel: { fontSize: 12, color: '#6b7280' },
  statDivider: { width: 1, backgroundColor: '#e5e7eb', marginVertical: 4 },
  menu: {
    backgroundColor: '#fff', borderRadius: 16, marginHorizontal: 16, marginBottom: 16,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2, overflow: 'hidden',
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  menuIcon: { fontSize: 22, marginRight: 14, width: 28 },
  menuText: { flex: 1 },
  menuLabel: { fontSize: 15, fontWeight: '500', color: '#1a1a2e' },
  menuSub: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  menuArrow: { fontSize: 22, color: '#d1d5db' },
  logoutBtn: { marginHorizontal: 16, backgroundColor: '#fff', borderRadius: 14, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: '#fecaca' },
  logoutText: { fontSize: 15, fontWeight: '600', color: '#ef4444' },
});
