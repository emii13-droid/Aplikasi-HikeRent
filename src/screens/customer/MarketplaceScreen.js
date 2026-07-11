import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';

export default function MarketplaceScreen({ role, onProductSelect }) {
  // Data dummy produk sesuai desain kamu
  const products = [
    { id: 1, title: 'Tenda Dome Kapasitas 4 Orang', price: 'Rp 45.000', status: 'Sewa', img: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=300' },
    { id: 2, title: 'Ransel Hiking 60L', price: 'Rp 45.000', status: 'Sewa', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=300' },
    { id: 3, title: 'Sepatu Trekking', price: 'Rp 45.000', status: 'Sewa', img: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=300' },
    { id: 4, title: 'Jaket Gunung', price: 'Rp 45.000', status: 'Stok Habis', img: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=300' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sewa Alat Outdoor</Text>
        <View style={styles.headerIcons}>
          <Text style={styles.icon}>🛒</Text>
          <Text style={styles.icon}>🔔</Text>
        </View>
      </View>

      {/* Search Bar */}
      <TextInput style={styles.searchBar} placeholder="Cari tenda, carrier, jaket..." placeholderTextColor="#999" />

      {/* Filter Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsContainer}>
        {['All', 'Tenda', 'Tas Carrier', 'Sepatu'].map((category, index) => (
          <View key={index} style={[styles.chip, index === 0 && styles.activeChip]}>
            <Text style={[styles.chipText, index === 0 && styles.activeChipText]}>{category}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Product Grid */}
      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {products.map((product) => (
          <View key={product.id} style={styles.card}>
            <Image source={{ uri: product.img }} style={styles.productImg} />
            <Text style={styles.productTitle} numberOfLines={2}>{product.title}</Text>
            <Text style={styles.productPrice}>{product.price} <Text style={{fontWeight: 'normal', color: '#777', fontSize: 11}}>/ hari</Text></Text>
            
            {product.status === 'Sewa' ? (
              <TouchableOpacity style={styles.sewaBtn} onPress={onProductSelect}>
                <Text style={styles.sewaBtnText}>Sewa</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.disabledBtn}>
                <Text style={styles.disabledBtnText}>Stok Habis</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', paddingHorizontal: 15, paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1B331B' },
  headerIcons: { flexDirection: 'row' },
  icon: { fontSize: 18, marginLeft: 15 },
  searchBar: { backgroundColor: '#F2F4F2', paddingVertical: 10, paddingHorizontal: 15, borderRadius: 10, marginBottom: 15, fontSize: 14 },
  chipsContainer: { flexDirection: 'row', marginBottom: 15, maxHeight: 40 },
  chip: { backgroundColor: '#F2F4F2', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8, height: 34 },
  activeChip: { backgroundColor: '#27AE60' },
  chipText: { color: '#555', fontSize: 12 },
  activeChipText: { color: '#FFF', fontWeight: 'bold' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingBottom: 80 },
  card: { backgroundColor: '#FFF', width: '48%', borderRadius: 12, padding: 10, marginBottom: 15, borderWidth: 1, borderColor: '#F0F2F0' },
  productImg: { width: '100%', height: 110, resizeMode: 'cover', borderRadius: 8, backgroundColor: '#F9FAF9' },
  productTitle: { fontSize: 13, fontWeight: 'bold', color: '#333', marginTop: 8, height: 36 },
  productPrice: { fontSize: 13, fontWeight: 'bold', color: '#27AE60', marginVertical: 6 },
  sewaBtn: { backgroundColor: '#27AE60', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  sewaBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
  disabledBtn: { backgroundColor: '#BDC3C7', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  disabledBtnText: { color: '#FFF', fontSize: 12 }
});