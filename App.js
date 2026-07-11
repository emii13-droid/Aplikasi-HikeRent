import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import DashboardScreen from './src/screens/customer/DashboardScreen';
import MarketplaceScreen from './src/screens/customer/MarketplaceScreen';
import CheckoutScreen from './src/screens/customer/CheckoutScreen'; 

export default function App() {
  const [activeTab, setActiveTab] = useState('marketplace'); 
  const [userRole, setUserRole] = useState('customer');
  const [userName, setUserName] = useState('Emi');
  
  const [isCheckoutMode, setIsCheckoutMode] = useState(false); 
  const [orderStatus, setOrderStatus] = useState('Belum Ada Pesanan'); 
  const [orderData, setOrderData] = useState(null);

  const handleCreateOrder = (totalBayar, lamaSewa, unit, stringRentangTanggal) => {
    setOrderStatus('Pending (Menunggu ACC Staff)');
    setOrderData({
      item: 'Tenda Dome Kapasitas 4 Orang',
      duration: lamaSewa,
      qty: unit,
      total: totalBayar,
      date: stringRentangTanggal
    });
    setIsCheckoutMode(false);
    setActiveTab('profil');
  };

  return (
    <SafeAreaProvider>
      {/* Mengatur StatusBar atas agar serasi dengan aplikasi */}
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        
        {/* Konten Utama Layar Aplikasi */}
        <View style={styles.mainContent}>
          {activeTab === 'beranda' && (
            <DashboardScreen role={userRole} userName={userName} onLogout={() => alert('Logout')} />
          )}
          
          {activeTab === 'marketplace' && (
            isCheckoutMode ? (
              <CheckoutScreen 
                onBackToMarketplace={() => setIsCheckoutMode(false)} 
                onOrderSuccess={handleCreateOrder} 
              />
            ) : (
              <MarketplaceScreen 
                role={userRole} 
                onProductSelect={() => setIsCheckoutMode(true)} 
              />
            )
          )}

          {activeTab === 'trip' && (
            <View style={styles.placeholderCenter}><Text>🧭 Halaman Open Trip (Coming Soon)</Text></View>
          )}

          {activeTab === 'profil' && (
            <ScrollView contentContainerStyle={styles.profileContainer} showsVerticalScrollIndicator={false}>
              <Text style={styles.sectionTitle}>Akun Saya</Text>
              <View style={styles.profileCard}>
                <Text style={styles.profileName}>👤 {userName}</Text>
                <Text style={styles.profileEmail}>emitya13@gmail.com</Text>
              </View>

              <Text style={styles.sectionTitle}>Status Pesanan Sewa Terbaru</Text>
              {orderData ? (
                <View style={styles.orderCard}>
                  <Text style={styles.orderItem}>{orderData.item}</Text>
                  <Text style={styles.orderMeta}>{orderData.date} • {orderData.qty} Unit ({orderData.duration} Hari)</Text>
                  <Text style={styles.orderPrice}>Total Tagihan: Rp {orderData.total.toLocaleString('id-ID')}</Text>
                  
                  <View style={[
                    styles.statusBadge, 
                    orderStatus.includes('Pending') ? styles.badgePending : styles.badgeSuccess
                  ]}>
                    <Text style={styles.statusText}>{orderStatus}</Text>
                  </View>

                  <TouchableOpacity 
                    style={styles.simulasiBtn} 
                    onPress={() => setOrderStatus('Disetujui (Silakan Ambil di Toko ✔️)')}
                  >
                    <Text style={styles.simulasiBtnText}>⚡ Simulasi: Staff Klik ACC Pesanan</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.emptyOrderBox}>
                  <Text style={styles.emptyText}>Belum ada riwayat transaksi penyewaan.</Text>
                </View>
              )}
            </ScrollView>
          )}
        </View>

        {/* GLOBAL BOTTOM NAVIGATION */}
        {!isCheckoutMode && (
          <View style={styles.bottomNav}>
            <TouchableOpacity style={styles.navItem} onPress={() => { setActiveTab('beranda'); setIsCheckoutMode(false); }}>
              <Text style={[styles.navIcon, activeTab === 'beranda' && styles.activeIcon]}>🏠</Text>
              <Text style={[styles.navLabel, activeTab === 'beranda' && styles.activeLabel]}>Beranda</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.navItem} onPress={() => { setActiveTab('marketplace'); setIsCheckoutMode(false); }}>
              <Text style={[styles.navIcon, activeTab === 'marketplace' && styles.activeIcon]}>🛍️</Text>
              <Text style={[styles.navLabel, activeTab === 'marketplace' && styles.activeLabel]}>Marketplace</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.navItem} onPress={() => { setActiveTab('trip'); setIsCheckoutMode(false); }}>
              <Text style={[styles.navIcon, activeTab === 'trip' && styles.activeIcon]}>🧭</Text>
              <Text style={[styles.navLabel, activeTab === 'trip' && styles.activeLabel]}>Trip</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.navItem} onPress={() => { setActiveTab('profil'); setIsCheckoutMode(false); }}>
              <Text style={[styles.navIcon, activeTab === 'profil' && styles.activeIcon]}>👤</Text>
              <Text style={[styles.navLabel, activeTab === 'profil' && styles.activeLabel]}>Profil</Text>
            </TouchableOpacity>
          </View>
        )}

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  mainContent: { flex: 1 },
  placeholderCenter: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  profileContainer: { padding: 20, paddingTop: 20 }, 
  sectionTitle: { fontSize: 13, fontWeight: 'bold', color: '#1B331B', marginBottom: 10, marginTop: 20 },
  profileCard: { backgroundColor: '#F9FAF9', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#ECECEC' },
  profileName: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  profileEmail: { fontSize: 12, color: '#777', marginTop: 2 },
  
  orderCard: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#ECECEC', elevation: 2 },
  orderItem: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  orderMeta: { fontSize: 11, color: '#666', marginTop: 4 },
  orderPrice: { fontSize: 13, fontWeight: 'bold', color: '#27AE60', marginTop: 6 },
  statusBadge: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6, alignSelf: 'flex-start', marginTop: 12 },
  badgePending: { backgroundColor: '#FFF3CD', borderWidth: 1, borderColor: '#FFEBAA' },
  badgeSuccess: { backgroundColor: '#D4EDDA', borderWidth: 1, borderColor: '#C3E6CB' },
  statusText: { fontSize: 11, fontWeight: 'bold', color: '#856404' },
  
  simulasiBtn: { backgroundColor: '#E74C3C', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 15 },
  simulasiBtnText: { color: '#FFF', fontSize: 11, fontWeight: 'bold' },
  emptyOrderBox: { backgroundColor: '#F9FAF9', padding: 20, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#ECECEC' },
  emptyText: { fontSize: 12, color: '#999' },

  bottomNav: { height: 60, backgroundColor: '#FFF', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#ECF0F1', paddingBottom: 2 },
  navItem: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  navIcon: { fontSize: 18, color: '#BDC3C7' },
  navLabel: { fontSize: 9, color: '#BDC3C7', marginTop: 2 },
  activeIcon: { color: '#1B331B' },
  activeLabel: { color: '#1B331B', fontWeight: 'bold' }
});