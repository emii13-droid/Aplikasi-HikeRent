import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DashboardScreen({ role, name, onNavigateToRental, onNavigateToAdmin, onNavigateToStaff, onNavigateToPartner, onLogout }) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Atas */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Halo, {name}! 👋</Text>
          <Text style={styles.subWelcome}>Akses Role: {role.toUpperCase()}</Text>
        </View>
        <TouchableOpacity style={styles.logoutLink} onPress={onLogout}>
          <Text style={styles.logoutLinkText}>Keluar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.body}>
        {/* Fitur Utama yang Bisa Dilihat KARYAWAN, MITRA, ADMIN, & CUSTOMER */}
        <Text style={styles.sectionTitle}>Layanan Utama (Semua Peran)</Text>
        <View style={styles.menuRow}>
          <TouchableOpacity style={styles.menuCard} onPress={onNavigateToRental}>
            <Text style={styles.menuIcon}>⛺</Text>
            <Text style={styles.menuLabel}>Lihat Katalog Sewa</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuCard} onPress={() => alert('Fitur Open Trip')}>
            <Text style={styles.menuIcon}>🗺️</Text>
            <Text style={styles.menuLabel}>Eksplor Open Trip</Text>
          </TouchableOpacity>
        </View>

        {/* ======================================================== */}
        {/* TAMPILAN TAMBAHAN YANG MUNCUL BERDASARKAN MASING-MASING POV */}
        {/* ======================================================== */}

        {/* 1. Tambahan Khusus STAFF TOKO */}
        {role === 'staff' && (
          <View style={styles.specialSection}>
            <Text style={styles.specialTitle}>🛠️ Fitur Kerja Karyawan</Text>
            <TouchableOpacity style={styles.actionButtonStaff} onPress={onNavigateToStaff}>
              <Text style={styles.btnText}>Buka Panel Validasi & ACC Pesanan</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* 2. Tambahan Khusus MITRA TRIP */}
        {role === 'partner' && (
          <View style={styles.specialSection}>
            <Text style={styles.specialTitle}>📈 Fitur Kemitraan</Text>
            <TouchableOpacity style={styles.actionButtonPartner} onPress={onNavigateToPartner}>
              <Text style={styles.btnText}>Buat / Upload Jasa Open Trip Baru</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* 3. Tambahan Khusus SUPER ADMIN */}
        {role === 'admin' && (
          <View style={styles.specialSection}>
            <Text style={styles.specialTitle}>🛡️ Kontrol Sistem Pemilik</Text>
            <TouchableOpacity style={styles.actionButtonAdmin} onPress={onNavigateToAdmin}>
              <Text style={styles.btnText}>Masuk Panel Manajemen & Keuangan</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, backgroundColor: '#1E4D2B' },
  welcome: { fontSize: 20, fontWeight: 'bold', color: '#FFF' },
  subWelcome: { color: '#FFD700', fontSize: 12, marginTop: 2, fontWeight: 'bold' },
  logoutLink: { justifyContent: 'center' },
  logoutLinkText: { color: '#FFF', fontWeight: 'bold', textDecorationLine: 'underline' },
  body: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  menuRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  menuCard: { backgroundColor: '#FFF', width: '48%', padding: 20, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#EEE' },
  menuIcon: { fontSize: 30, marginBottom: 8 },
  menuLabel: { fontWeight: 'bold', color: '#1E4D2B', fontSize: 13, textAlign: 'center' },
  
  specialSection: { marginTop: 10, padding: 15, backgroundColor: '#F9F9F9', borderRadius: 10, borderWidth: 1, borderColor: '#EAEAEA' },
  specialTitle: { fontSize: 15, fontWeight: 'bold', marginBottom: 12, color: '#2C3E50' },
  actionButtonStaff: { backgroundColor: '#2C3E50', padding: 15, borderRadius: 8, alignItems: 'center' },
  actionButtonPartner: { backgroundColor: '#D35400', padding: 15, borderRadius: 8, alignItems: 'center' },
  actionButtonAdmin: { backgroundColor: '#1A1A1A', padding: 15, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 }
});