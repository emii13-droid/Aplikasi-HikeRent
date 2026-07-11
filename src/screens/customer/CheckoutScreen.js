import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { height } = Dimensions.get('window');

export default function CheckoutScreen({ onBackToMarketplace, onOrderSuccess }) {
  const [showBottomSheet, setShowBottomSheet] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedDay, setSelectedDay] = useState(18); // Default tanggal 18 sesuai desain terbaru
  const [currentMonth, setCurrentMonth] = useState('Juli 2026'); // State untuk simulasi bulan
  
  const hargaPerHari = 45000;
  const sisaStok = 3;
  const biayaJasa = 2000;
  const lamaSewa = selectedDay - 12; 
  const totalHargaSewa = hargaPerHari * lamaSewa * quantity;
  const totalPembayaran = totalHargaSewa + biayaJasa;

  const handleNextMonth = () => {
    setCurrentMonth('Agustus 2026');
    Alert.alert("Navigasi Kalender", "Berhasil beralih ke bulan Agustus 2026 untuk booking bulan depan!");
  };

  const handlePrevMonth = () => {
    setCurrentMonth('Juli 2026');
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        {/* Top Navbar */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backCircle} onPress={onBackToMarketplace}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>Sewa Alat Outdoor</Text>
          <View style={styles.iconCircle}><Text>🛒</Text></View>
        </View>

        {/* Background Detail Produk */}
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=500' }} style={styles.mainProductImage} />
          <View style={styles.infoSection}>
            <Text style={styles.productTitle}>Tenda Dome Kapasitas 4 Orang</Text>
            <Text style={styles.productPrice}>Rp 45.000 / hari</Text>
            <Text style={styles.description}>Brand: Consina{"\n"}Waterproof Material: Yes{"\n"}Weight: 3.5kg</Text>
          </View>
        </ScrollView>

        {/* Sticky Button Bawah jika Sheet tertutup */}
        {!showBottomSheet && (
          <View style={styles.stickyFooter}>
            <TouchableOpacity style={styles.sewaSekarangBtn} onPress={() => setShowBottomSheet(true)}>
              <Text style={styles.sewaSekarangText}>Sewa Sekarang</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>

      {/* Checkout Bottom Sheet */}
      {showBottomSheet && (
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.dismissArea} onPress={() => setShowBottomSheet(false)} />
          <View style={styles.bottomSheet}>
            <View style={styles.dragHandle} />
            <ScrollView showsVerticalScrollIndicator={false}>
              
              <Text style={styles.sheetTitle}>Date Picker</Text>
              <View style={styles.dateRow}>
                <View style={styles.dateBox}><Text style={styles.dateLabel}>Mulai</Text><Text style={styles.dateValue}>12 Juli 2026</Text></View>
                <View style={styles.dateBox}><Text style={styles.dateLabel}>Kembali</Text><Text style={styles.dateValue}>{selectedDay} {currentMonth.split(' ')[0]} 2026</Text></View>
              </View>

              {/* Kalender Dinamis */}
              <View style={styles.calendarContainer}>
                <View style={styles.calendarHeaderNav}>
                  <TouchableOpacity onPress={handlePrevMonth}>
                    <Text style={styles.navArrow}>❬</Text>
                  </TouchableOpacity>
                  <Text style={styles.calendarMonthText}>{currentMonth}</Text>
                  <TouchableOpacity onPress={handleNextMonth}>
                    <Text style={styles.navArrow}>❭</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.calendarGrid}>
                  {[11, 12, 13, 14, 15, 16, 17, 18].map((day) => {
                    const isStart = day === 12;
                    const isSelectedEnd = day === selectedDay;
                    const isInRange = day > 12 && day < selectedDay;

                    return (
                      <TouchableOpacity 
                        key={day} 
                        style={[styles.calCell, isStart && styles.cellActive, isSelectedEnd && styles.cellActive, isInRange && styles.cellRange]}
                        onPress={() => day > 12 && setSelectedDay(day)}
                      >
                        <Text style={[styles.calText, (day === 12 || day === selectedDay) && styles.calTextActive]}>{day}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                <View style={styles.durationBadge}><Text style={styles.durationText}>{lamaSewa} Hari</Text></View>
              </View>

              <Text style={styles.sheetTitle}>Quantity Selector</Text>
              <View style={styles.qtyRow}>
                <View>
                  <Text style={styles.qtyText}>Jumlah Unit: {quantity}</Text>
                  <Text style={styles.stockText}>Sisa Stok: {sisaStok} unit</Text>
                </View>
                <View style={styles.stepper}>
                  <TouchableOpacity style={styles.stepBtn} onPress={() => quantity > 1 && setQuantity(quantity - 1)}><Text style={styles.stepperIcon}>−</Text></TouchableOpacity>
                  <TouchableOpacity style={styles.stepBtn} onPress={() => quantity < sisaStok && setQuantity(quantity + 1)}><Text style={styles.stepperIcon}>+</Text></TouchableOpacity>
                </View>
              </View>

              <View style={styles.divider} />
              <Text style={styles.sheetTitle}>Price Summary</Text>
              <View style={styles.priceRow}><Text style={styles.priceLabel}>Harga Sewa</Text><Text style={styles.priceVal}>Rp {totalHargaSewa.toLocaleString('id-ID')}</Text></View>
              <View style={styles.priceRow}><Text style={styles.priceLabel}>Biaya Jasa</Text><Text style={styles.priceVal}>Rp {biayaJasa.toLocaleString('id-ID')}</Text></View>
              <View style={styles.priceRow}><Text style={styles.totalLabel}>TOTAL</Text><Text style={styles.totalVal}>Rp {totalPembayaran.toLocaleString('id-ID')}</Text></View>

              <TouchableOpacity style={styles.konfirmasiBtn} onPress={() => {
                Alert.alert(
                  "Sukses", 
                  "Pesanan diproses! Mengalihkan ke halaman cek status...", 
                  [{ text: "OK", onPress: () => onOrderSuccess(totalPembayaran, lamaSewa, quantity) }]
                );
              }}>
                <Text style={styles.konfirmasiText}>Konfirmasi Pembayaran</Text>
              </TouchableOpacity>

            </ScrollView>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  safeContainer: { flex: 1 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, height: 60, borderBottomWidth: 1, borderBottomColor: '#F0F2F0' },
  backCircle: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#F2F4F2', justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontWeight: 'bold', fontSize: 16, color: '#1B331B' },
  topBarTitle: { fontSize: 14, fontWeight: 'bold', color: '#1B331B' },
  iconCircle: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#F2F4F2', justifyContent: 'center', alignItems: 'center' },
  mainProductImage: { width: '100%', height: 220, resizeMode: 'contain', backgroundColor: '#F9FAF9', marginTop: 10 },
  infoSection: { padding: 20 },
  productTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  productPrice: { fontSize: 16, fontWeight: 'bold', color: '#27AE60', marginTop: 5 },
  description: { color: '#666', marginTop: 10, lineHeight: 20 },
  stickyFooter: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#EEE' },
  sewaSekarangBtn: { backgroundColor: '#27AE60', padding: 15, borderRadius: 10, alignItems: 'center' },
  sewaSekarangText: { color: '#FFF', fontWeight: 'bold' },
  
  // Bottom Sheet
  modalOverlay: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 99 },
  dismissArea: { flex: 1 },
  bottomSheet: { backgroundColor: '#FFF', borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 20, maxHeight: height * 0.78 },
  dragHandle: { width: 40, height: 4, backgroundColor: '#CCC', borderRadius: 2, alignSelf: 'center', marginBottom: 15 },
  sheetTitle: { fontSize: 13, fontWeight: 'bold', color: '#1B331B', marginVertical: 10 },
  dateRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dateBox: { backgroundColor: '#F8F9F8', width: '48%', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#EAEAEA' },
  dateLabel: { fontSize: 10, color: '#888' },
  dateValue: { fontSize: 12, fontWeight: 'bold', color: '#333', marginTop: 2 },
  
  // Calendar styles
  calendarContainer: { backgroundColor: '#F9FAF9', padding: 12, borderRadius: 10, marginTop: 10, borderWidth: 1, borderColor: '#ECECEC' },
  calendarHeaderNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, paddingHorizontal: 5 },
  navArrow: { fontSize: 16, fontWeight: 'bold', color: '#27AE60', paddingHorizontal: 10 },
  calendarMonthText: { fontSize: 12, fontWeight: 'bold', color: '#1B331B' },
  calendarGrid: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 5 },
  calCell: { width: 32, height: 32, justifyContent: 'center', alignItems: 'center', borderRadius: 16 },
  cellActive: { backgroundColor: '#27AE60' },
  cellRange: { backgroundColor: 'rgba(39,174,96,0.15)', borderRadius: 0 },
  calText: { fontSize: 12, color: '#333' },
  calTextActive: { color: '#FFF', fontWeight: 'bold' },
  durationBadge: { backgroundColor: '#EBF5EB', padding: 6, borderRadius: 5, alignItems: 'center', marginTop: 12 },
  durationText: { color: '#27AE60', fontWeight: 'bold', fontSize: 11 },
  
  qtyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 },
  qtyText: { fontSize: 12, fontWeight: 'bold' },
  stockText: { fontSize: 10, color: '#E74C3C' },
  stepper: { flexDirection: 'row', backgroundColor: '#E2E8E2', borderRadius: 6, padding: 2 },
  stepBtn: { width: 30, height: 30, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 4, marginHorizontal: 1 },
  stepperIcon: { fontSize: 14, fontWeight: 'bold', color: '#555' },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 15 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  priceLabel: { fontSize: 11, color: '#666' },
  priceVal: { fontSize: 11, fontWeight: 'bold' },
  totalLabel: { fontWeight: 'bold', color: '#1B331B' },
  totalVal: { fontWeight: 'bold', color: '#27AE60' },
  konfirmasiBtn: { backgroundColor: '#1B331B', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 15 },
  konfirmasiText: { color: '#FFF', fontWeight: 'bold', fontSize: 13 }
});