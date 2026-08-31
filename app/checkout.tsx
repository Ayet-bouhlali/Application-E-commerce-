import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '@/src/context/CartContext';

export default function CheckoutScreen() {
  const router = useRouter();
  const { cartItems, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Confirm
  const [address, setAddress] = useState({ name: '', street: '', city: '', zip: '' });
  const [payMethod, setPayMethod] = useState('card');

  const handleOrder = () => {
    Alert.alert(
      '🎉 Order Placed!',
      'Your order has been confirmed. Thank you for shopping with us!',
      [{ text: 'Back to Home', onPress: () => { clearCart(); router.replace('/(tabs)/index'); } }]
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      {/* Steps */}
      <View style={styles.steps}>
        {['Shipping', 'Payment', 'Confirm'].map((s, i) => (
          <React.Fragment key={s}>
            <TouchableOpacity style={styles.stepItem} onPress={() => i + 1 < step && setStep(i + 1)}>
              <View style={[styles.stepCircle, step === i + 1 && styles.stepActive, step > i + 1 && styles.stepDone]}>
                <Text style={[styles.stepNum, (step === i + 1 || step > i + 1) && styles.stepNumActive]}>
                  {step > i + 1 ? '✓' : i + 1}
                </Text>
              </View>
              <Text style={[styles.stepLabel, step === i + 1 && styles.stepLabelActive]}>{s}</Text>
            </TouchableOpacity>
            {i < 2 && <View style={[styles.stepLine, step > i + 1 && styles.stepLineDone]} />}
          </React.Fragment>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Step 1: Shipping */}
        {step === 1 && (
          <View>
            <Text style={styles.sectionTitle}>Shipping Address</Text>
            {[
              { field: 'name', label: 'Full Name', placeholder: 'John Doe' },
              { field: 'street', label: 'Street Address', placeholder: '123 Main St' },
              { field: 'city', label: 'City', placeholder: 'Tunis' },
              { field: 'zip', label: 'ZIP Code', placeholder: '1000' },
            ].map(({ field, label, placeholder }) => (
              <View key={field} style={styles.field}>
                <Text style={styles.fieldLabel}>{label}</Text>
                <TextInput
                  style={styles.input}
                  placeholder={placeholder}
                  value={address[field]}
                  onChangeText={(v) => setAddress({ ...address, [field]: v })}
                  placeholderTextColor="#9ca3af"
                />
              </View>
            ))}
          </View>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <View>
            <Text style={styles.sectionTitle}>Payment Method</Text>
            {[
              { key: 'card', label: 'Credit / Debit Card', icon: '💳' },
              { key: 'paypal', label: 'PayPal', icon: '🅿️' },
              { key: 'cash', label: 'Cash on Delivery', icon: '💵' },
            ].map((m) => (
              <TouchableOpacity key={m.key} style={[styles.payOption, payMethod === m.key && styles.payOptionActive]} onPress={() => setPayMethod(m.key)}>
                <Text style={styles.payIcon}>{m.icon}</Text>
                <Text style={[styles.payLabel, payMethod === m.key && styles.payLabelActive]}>{m.label}</Text>
                <View style={[styles.radio, payMethod === m.key && styles.radioActive]}>
                  {payMethod === m.key && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <View>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            {cartItems.map((item) => (
              <View key={item.id} style={styles.orderItem}>
                <Text style={styles.orderEmoji}>{item.emoji}</Text>
                <Text style={styles.orderName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.orderQty}>x{item.quantity}</Text>
                <Text style={styles.orderPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
              </View>
            ))}
            <View style={styles.totalBox}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${cartTotal.toFixed(2)}</Text>
            </View>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity style={styles.prevBtn} onPress={() => setStep(step - 1)}>
            <Text style={styles.prevBtnText}>← Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.nextBtn, step === 1 && { flex: 1 }]}
          onPress={() => step < 3 ? setStep(step + 1) : handleOrder()}
        >
          <Text style={styles.nextBtnText}>{step === 3 ? '🎉 Place Order' : 'Continue →'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  steps: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#fff', marginBottom: 8 },
  stepItem: { alignItems: 'center', flex: 0 },
  stepCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  stepActive: { backgroundColor: '#0a7ea4' },
  stepDone: { backgroundColor: '#059669' },
  stepNum: { fontSize: 14, fontWeight: '700', color: '#9ca3af' },
  stepNumActive: { color: '#fff' },
  stepLabel: { fontSize: 11, color: '#9ca3af' },
  stepLabelActive: { color: '#0a7ea4', fontWeight: '600' },
  stepLine: { flex: 1, height: 2, backgroundColor: '#e5e7eb', marginBottom: 16, marginHorizontal: 4 },
  stepLineDone: { backgroundColor: '#059669' },
  content: { flex: 1, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1a1a2e', marginBottom: 16, marginTop: 8 },
  field: { marginBottom: 16 },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, fontSize: 15, color: '#1a1a2e', borderWidth: 1, borderColor: '#e5e7eb' },
  payOption: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 12, borderWidth: 2, borderColor: 'transparent' },
  payOptionActive: { borderColor: '#0a7ea4', backgroundColor: '#f0f9ff' },
  payIcon: { fontSize: 24, marginRight: 12 },
  payLabel: { flex: 1, fontSize: 15, color: '#374151', fontWeight: '500' },
  payLabelActive: { color: '#0a7ea4', fontWeight: '600' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#d1d5db', alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: '#0a7ea4' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#0a7ea4' },
  orderItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 8 },
  orderEmoji: { fontSize: 24, marginRight: 10 },
  orderName: { flex: 1, fontSize: 14, color: '#374151' },
  orderQty: { fontSize: 13, color: '#9ca3af', marginRight: 8 },
  orderPrice: { fontSize: 14, fontWeight: '700', color: '#0a7ea4' },
  totalBox: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#0a7ea4', borderRadius: 14, padding: 16, marginTop: 8 },
  totalLabel: { fontSize: 16, fontWeight: '700', color: '#fff' },
  totalValue: { fontSize: 18, fontWeight: '800', color: '#fff' },
  footer: { flexDirection: 'row', padding: 16, gap: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  prevBtn: { backgroundColor: '#f3f4f6', borderRadius: 14, paddingVertical: 16, paddingHorizontal: 20, alignItems: 'center' },
  prevBtnText: { color: '#374151', fontSize: 15, fontWeight: '600' },
  nextBtn: { flex: 2, backgroundColor: '#0a7ea4', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  nextBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
