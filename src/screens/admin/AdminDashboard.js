import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminDashboard({ onBack }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛡️ PANEL SUPER ADMIN</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={onBack}>
          <Text style={styles.logoutText}>⬅ Beranda</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Statistik Sistem HIKERENT</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}><Text style={styles.boxNumber}>Rp 4.5M</Text><Text style={styles.boxLabel}>Omset Bln Ini</Text></View>
          <View style={styles.statBox}><Text style={styles.boxNumber}>1,240</Text><Text style={styles.boxLabel}>Total User</Text></View>
        </View>
        <View style={styles.menuItem}><Text style={styles.menuText}>👥 Kelola Akun Karyawan & Mitra</Text></View>
        <View style={styles.menuItem}><Text style={styles.menuText}>📊 Audit Keuangan & Transaksi</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A1A' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderColor: '#333' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFF' },
  logoutBtn: { backgroundColor: '#444', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 5 },
  logoutText: { color: '#FFF', fontWeight: 'bold' },
  content: { padding: 20 },
  sectionTitle: { fontSize: 16, color: '#AAA', marginBottom: 15 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  statBox: { backgroundColor: '#2A2A2A', width: '48%', padding: 20, borderRadius: 10, alignItems: 'center' },
  boxNumber: { fontSize: 22, fontWeight: 'bold', color: '#E67E22' },
  boxLabel: { color: '#FFF', fontSize: 12, marginTop: 5 },
  menuItem: { backgroundColor: '#2A2A2A', padding: 18, borderRadius: 8, marginBottom: 12 },
  menuText: { color: '#FFF', fontSize: 15 }
});