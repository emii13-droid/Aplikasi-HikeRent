import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ role, userName, onLogout }) {
  
  // Handlers untuk masing-masing POV ketika menekan menu
  const handleTokoSewaPress = () => {
    if (role === 'admin' || role === 'staff') {
      alert('Membuka Panel Manajemen Inventaris & Validasi Sewa Alat Toko (Mode Staf/Admin)');
    } else {
      alert('Membuka Marketplace Rental Alat: Tenda, Carrier, Sepatu Daki');
    }
  };

  const handleOpenTripPress = () => {
    if (role === 'admin' || role === 'partner') {
      alert('Membuka Dashboard Mitra: Upload Trip & Kelola Data Peserta');
    } else {
      alert('Membuka List Open Trip Populer Terverifikasi');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* ======================================================== */}
        {/* HEADER AREA (HIJAU TUA MELENGKUNG)                       */}
        {/* ======================================================== */}
        <View style={styles.headerBackground}>
          <SafeAreaView style={styles.headerSafe}>
            <View style={styles.topBar}>
              <View>
                <Text style={styles.welcomeText}>Halo, {userName}!</Text>
                <Text style={styles.roleBadgeText}>Akses Role: {role.toUpperCase()}</Text>
              </View>
              
              {/* Grup Ikon Kanan (Cart, Notif, Logout) */}
              <View style={styles.iconGroup}>
                <TouchableOpacity style={styles.iconCircle} onPress={() => alert('Keranjang Belanja')}>
                  <Text style={styles.iconEmoji}>🛒</Text>
                  <View style={styles.badgeCount}><Text style={styles.badgeText}>1</Text></View>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.iconCircle} onPress={() => alert('Notifikasi')}>
                  <Text style={styles.iconEmoji}>🔔</Text>
                  <View style={[styles.badgeCount, { backgroundColor: '#E74C3C' }]} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
                  <Text style={styles.logoutText}>Keluar</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* NOTIFIKASI KHUSUS STAFF / ADMIN (URGENT UPDATE) */}
            {(role === 'staff' || role === 'admin') && (
              <View style={styles.staffAlertBox}>
                <Text style={styles.staffAlertText}>⚠️ [NOTIF INTERNAL]: Ada 3 pengajuan sewa alat baru butuh ACC!</Text>
              </View>
            )}

            {/* MOUNTAIN STATUS WIDGET */}
            <View style={styles.mountainWidget}>
              <View style={styles.mountainRow}>
                <View style={styles.mountainNameGroup}>
                  <Text style={styles.mountainIconGreen}>▲</Text>
                  <Text style={styles.mountainName}>Gunung Merbabu <Text style={styles.viaText}>(Via Selo)</Text></Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: '#2ECC71' }]}>
                  <Text style={styles.statusText}>BUKA / AMAN</Text>
                </View>
              </View>

              <View style={[styles.mountainRow, { marginBottom: 0, marginTop: 10 }]}>
                <View style={styles.mountainNameGroup}>
                  <Text style={styles.mountainIconRed}>▲</Text>
                  <Text style={styles.mountainName}>Gunung Merapi</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: '#E74C3C' }]}>
                  <Text style={styles.statusText}>SIAGA / TUTUP</Text>
                </View>
              </View>
            </View>
          </SafeAreaView>
        </View>

        {/* ======================================================== */}
        {/* MAIN MENU / GRID AKSES (4 PILAR KONTEN)                  */}
        {/* ======================================================== */}
        <View style={styles.contentArea}>
          <View style={styles.gridContainer}>
            
            {/* Tombol 1: Toko Sewa / Validasi Sewa */}
            <TouchableOpacity style={styles.gridCard} onPress={handleTokoSewaPress}>
              <View style={styles.gridIconCircle}>
                <Text style={styles.gridEmoji}>⛺</Text>
              </View>
              <Text style={styles.gridTitle}>
                {role === 'admin' || role === 'staff' ? 'Validasi Sewa' : 'Toko Sewa'}
              </Text>
              <Text style={styles.gridSub}>
                {role === 'admin' || role === 'staff' ? 'Manajemen barang & konfirmasi' : 'Marketplace untuk Tenda, Carrier, dll.'}
              </Text>
            </TouchableOpacity>

            {/* Tombol 2: Open Trip / Kelola Trip */}
            <TouchableOpacity style={styles.gridCard} onPress={handleOpenTripPress}>
              <View style={styles.gridIconCircle}>
                <Text style={styles.gridEmoji}>👥</Text>
              </View>
              <Text style={styles.gridTitle}>
                {role === 'admin' || role === 'partner' ? 'Kelola Open Trip' : 'Open Trip'}
              </Text>
              <Text style={styles.gridSub}>
                {role === 'admin' || role === 'partner' ? 'Upload trip baru & data peserta' : 'Agencies verified Admin Admin'}
              </Text>
            </TouchableOpacity>

            {/* Tombol 3: Status Jalur */}
            <TouchableOpacity style={styles.gridCard} onPress={() => alert('Membuka peta & status seluruh jalur gunung')}>
              <View style={styles.gridIconCircle}>
                <Text style={styles.gridEmoji}>🗺️</Text>
              </View>
              <Text style={styles.gridTitle}>Status Jalur</Text>
              <Text style={styles.gridSub}>Search semua status gunung Indonesia</Text>
            </TouchableOpacity>

            {/* Tombol 4: Info Cuaca */}
            <TouchableOpacity style={styles.gridCard} onPress={() => alert('Membuka prakiraan cuaca BMKG basecamp')}>
              <View style={styles.gridIconCircle}>
                <Text style={styles.gridEmoji}>☀️</Text>
              </View>
              <Text style={styles.gridTitle}>Info Cuaca</Text>
              <Text style={styles.gridSub}>Real-time basecamp weather csia</Text>
            </TouchableOpacity>

          </View>

          {/* ======================================================== */}
          {/* REKOMENDASI DESTINASI & OPEN TRIP TERPOPULER             */}
          {/* ======================================================== */}
          <Text style={styles.sectionHeading}>Rekomendasi Destinasi & Open Trip Terpopuler</Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carouselContainer}>
            
            {/* Card 1 */}
            <View style={styles.carouselCard}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?q=80&w=500' }} 
                style={styles.carouselImage} 
              />
              <View style={styles.verifiedTag}>
                <Text style={styles.verifiedText}>✓ VERIFIED</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTripTitle}>Puncak Rinjani Adventure</Text>
                <View style={styles.cardMetaRow}>
                  <Text style={styles.metaText}>📅 Aug 15-18</Text>
                  <Text style={styles.metaTextAlert}>Sisa: 4/12</Text>
                </View>
              </View>
            </View>

            {/* Card 2 */}
            <View style={styles.carouselCard}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1626082896492-766af4eb6501?q=80&w=500' }} 
                style={styles.carouselImage} 
              />
              <View style={styles.verifiedTag}>
                <Text style={styles.verifiedText}>✓ VERIFIED</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTripTitle}>Puncak Semeru Expedition</Text>
                <View style={styles.cardMetaRow}>
                  <Text style={styles.metaText}>📅 Aug 20-23</Text>
                  <Text style={styles.metaTextAlert}>Sisa: 2/10</Text>
                </View>
              </View>
            </View>

          </ScrollView>
        </View>
      </ScrollView>

      {/* ======================================================== */}
      {/* FLOATING ACTION BUTTON (KHUSUS ADMIN)                     */}
      {/* ======================================================== */}
      {role === 'admin' && (
        <TouchableOpacity style={styles.adminFloatingBtn} onPress={() => alert('Membuka Pusat Manajemen Finansial & Data Keuangan Hikerent')}>
          <Text style={styles.adminFloatingText}>⚙️ PANEL KEUANGAN ADMIN</Text>
        </TouchableOpacity>
      )}

      {/* ======================================================== */}
      {/* BOTTOM NAVIGATION BAR (FIXED)                            */}
      {/* ======================================================== */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={[styles.navIcon, { color: '#2F4F2F' }]}>🏠</Text>
          <Text style={[styles.navLabel, { color: '#2F4F2F', fontWeight: 'bold' }]}>Beranda</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={() => alert('Navigasi ke Marketplace')}>
          <Text style={styles.navIcon}>🛍️</Text>
          <Text style={styles.navLabel}>Marketplace</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={() => alert('Navigasi ke Trip')}>
          <Text style={styles.navIcon}>🧭</Text>
          <Text style={styles.navLabel}>Trip</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={() => alert('Navigasi ke Profil')}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profil</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAF9' },
  scrollContainer: { flexGrow: 1, paddingBottom: 110 },
  
  // Header Hijau Melengkung
  headerBackground: {
    backgroundColor: '#1B331B',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: 20,
    paddingBottom: 25,
    paddingTop: 10,
  },
  headerSafe: { paddingTop: 0 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  welcomeText: { fontSize: 22, fontWeight: 'bold', color: '#FFF' },
  roleBadgeText: { color: '#F1C40F', fontSize: 11, fontWeight: 'bold', marginTop: 2, letterSpacing: 0.5 },
  
  // Ikon Atas (Cart & Notif)
  iconGroup: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: { width: 38, height: 38, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 19, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  iconEmoji: { fontSize: 16 },
  badgeCount: { position: 'absolute', right: -2, top: -2, backgroundColor: '#2ECC71', width: 14, height: 14, borderRadius: 7, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: '#FFF', fontSize: 9, fontWeight: 'bold' },
  logoutBtn: { marginLeft: 12, backgroundColor: 'rgba(231,76,60,0.3)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  logoutText: { color: '#FFA3A3', fontSize: 11, fontWeight: 'bold' },
  
  // Alert Box Khusus Staff
  staffAlertBox: { backgroundColor: 'rgba(241,196,15,0.2)', borderWidth: 1, borderColor: '#F1C40F', padding: 10, borderRadius: 12, marginBottom: 15 },
  staffAlertText: { color: '#F1C40F', fontSize: 11, fontWeight: 'bold', textAlign: 'center' },

  // Mountain Status Widget Style
  mountainWidget: { backgroundColor: '#FFF', borderRadius: 16, padding: 15, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  mountainRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mountainNameGroup: { flexDirection: 'row', alignItems: 'center' },
  mountainIconGreen: { fontSize: 18, color: '#2ECC71', marginRight: 8 },
  mountainIconRed: { fontSize: 18, color: '#E74C3C', marginRight: 8 },
  mountainName: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  viaText: { fontSize: 11, color: '#777', fontWeight: 'normal' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  statusText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  // Area Konten Utama Bawah
  contentArea: { paddingHorizontal: 20, marginTop: 25 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  
  // Cards Grid 4 Pilar Menu
  gridCard: { backgroundColor: '#FFF', width: '48%', borderRadius: 16, padding: 15, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2 },
  gridIconCircle: { width: 40, height: 40, backgroundColor: '#EBF5EB', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  gridEmoji: { fontSize: 20 },
  gridTitle: { fontSize: 14, fontWeight: 'bold', color: '#1B331B', marginBottom: 4 },
  gridSub: { fontSize: 10, color: '#7F8C8D', lineHeight: 14 },

  // Carousel Rekomendasi Destinasi
  sectionHeading: { fontSize: 15, fontWeight: 'bold', color: '#1B331B', marginVertical: 15, letterSpacing: 0.2 },
  carouselContainer: { flexDirection: 'row', marginBottom: 10 },
  carouselCard: { backgroundColor: '#FFF', width: width * 0.65, borderRadius: 16, marginRight: 15, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2 },
  carouselImage: { width: '100%', height: 130, resizeMode: 'cover' },
  verifiedTag: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(255,255,255,0.9)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  verifiedText: { color: '#27AE60', fontSize: 9, fontWeight: 'bold' },
  cardInfo: { padding: 12 },
  cardTripTitle: { fontSize: 13, fontWeight: 'bold', color: '#333', marginBottom: 6 },
  cardMetaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaText: { fontSize: 10, color: '#7F8C8D' },
  metaTextAlert: { fontSize: 10, color: '#C0392B', fontWeight: 'bold' },

  // Floating Action Button Khusus Admin
  adminFloatingBtn: { position: 'absolute', bottom: 85, right: 20, backgroundColor: '#2C3E50', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 25, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.3, shadowRadius: 4 },
  adminFloatingText: { color: '#F1C40F', fontWeight: 'bold', fontSize: 11, letterSpacing: 0.5 },

  // Bottom Navigation Bar
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 65, backgroundColor: '#FFF', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#ECF0F1', paddingBottom: 5 },
  navItem: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  navIcon: { fontSize: 20, color: '#BDC3C7', marginBottom: 2 },
  navLabel: { fontSize: 10, color: '#BDC3C7' }
});