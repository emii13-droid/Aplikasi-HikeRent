import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function StaffOrderScreen({ onBack }) {
  const [orders, setOrders] = useState([
    { id: '101', name: 'Pelanggan Emi', item: 'Tenda Dome 4P + 2 Matras' },
    { id: '102', name: 'Rizky', item: 'Carrier Eiger 65L' }
  ]);

  const handleApprove = (id) => {
    Alert.alert('Berhasil', `Pesanan #${id} telah DISETUJUI.`);
    setOrders(orders.filter(order => order.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📦 PANEL VALIDATOR STAF</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={onBack}>
          <Text style={styles.logoutText}>⬅ Beranda</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Antrean ACC Persewaan Alat Gunung</Text>
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View>
                <Text style={styles.orderId}>Pesanan #{item.id} - {item.name}</Text>
                <Text style={styles.orderItem}>{item.item}</Text>
              </View>
              <TouchableOpacity style={styles.accBtn} onPress={() => handleApprove(item.id)}>
                <Text style={styles.accText}>ACC</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#2C3E50' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFF' },
  logoutBtn: { backgroundColor: '#34495E', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 4 },
  logoutText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  content: { padding: 20, flex: 1 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  card: { backgroundColor: '#FFF', padding: 15, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#DDD' },
  orderId: { fontWeight: 'bold', fontSize: 14, color: '#2C3E50' },
  orderItem: { color: '#666', fontSize: 13, marginTop: 4 },
  accBtn: { backgroundColor: '#2ECC71', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 5 },
  accText: { color: '#FFF', fontWeight: 'bold' }
});