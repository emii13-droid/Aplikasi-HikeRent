import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PartnerTripScreen({ onBack }) {
  const [tripName, setTripName] = useState('');
  const [price, setPrice] = useState('');
  const [quota, setQuota] = useState('');

  const handleCreateTrip = () => {
    if(!tripName || !price || !quota) return Alert.alert('Eror', 'Harap isi semua kolom!');
    Alert.alert('Sukses', `Open Trip "${tripName}" Berhasil Dipublikasikan!`);
    setTripName(''); setPrice(''); setQuota('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>⛺ DASHBOARD MITRA</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={onBack}>
          <Text style={styles.logoutText}>⬅ Beranda</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Buat Open Trip Baru</Text>
        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Nama/Tujuan Gunung" value={tripName} onChangeText={setTripName} />
          <TextInput style={styles.input} placeholder="Harga Per Pack (Rp)" keyboardType="numeric" value={price} onChangeText={setPrice} />
          <TextInput style={styles.input} placeholder="Kuota Peserta (Orang)" keyboardType="numeric" value={quota} onChangeText={setQuota} />
          <TouchableOpacity style={styles.submitBtn} onPress={handleCreateTrip}>
            <Text style={styles.submitText}>Publish Jasa Open Trip</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#D35400' },
  headerTitle: { fontSize: 15, fontWeight: 'bold', color: '#FFF' },
  logoutBtn: { backgroundColor: '#34495E', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 4 },
  logoutText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  content: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#2C3E50', marginBottom: 15 },
  form: { backgroundColor: '#F9F9F9', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#EEE' },
  input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', padding: 12, borderRadius: 6, marginBottom: 15 },
  submitBtn: { backgroundColor: '#D35400', padding: 15, borderRadius: 6, alignItems: 'center' },
  submitText: { color: '#FFF', fontWeight: 'bold' }
});