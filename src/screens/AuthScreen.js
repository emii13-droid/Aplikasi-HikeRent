import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthScreen({ onLoginSuccess }) {
  // 'welcome', 'login', 'signup'
  const [authState, setAuthState] = useState('welcome'); 
  
  // Input States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [createPassword, setCreatePassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Interactive UI States
  const [secureText, setSecureText] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Eror', 'Harap isi semua kolom login!');
      return;
    }
    // Logika deteksi POV/Role berdasarkan email
    if (email === 'admin@hikerent.com') onLoginSuccess('admin', email);
    else if (email === 'karyawan@hikerent.com') onLoginSuccess('staff', email);
    else if (email === 'mitra@hikerent.com') onLoginSuccess('partner', email);
    else onLoginSuccess('customer', email);
  };

  const handleSignUp = () => {
    if (!fullName || !email || !phoneNumber || !createPassword || !confirmPassword) {
      Alert.alert('Eror', 'Harap lengkapi semua kolom pendaftaran!');
      return;
    }
    if (createPassword !== confirmPassword) {
      Alert.alert('Eror', 'Konfirmasi password tidak cocok!');
      return;
    }
    if (!agreeTerms) {
      Alert.alert('Peringatan', 'Anda harus menyetujui Terms of Service dan Privacy Policy.');
      return;
    }
    
    Alert.alert('Sukses', 'Akun berhasil dibuat! Silakan masuk.');
    setAuthState('login');
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200' }} 
      style={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <SafeAreaView style={styles.safeContainer}>
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            
            {/* ======================================================== */}
            {/* 1. TAMPILAN WELCOME SCREEN                               */}
            {/* ======================================================== */}
            {authState === 'welcome' && (
              <View style={styles.centerContainer}>
                <View style={styles.logoContainer}>
                  <Text style={styles.logoMountain}>▲</Text>
                  <Text style={styles.logoText}>HIKERENT</Text>
                </View>
                
                <Text style={styles.tagline}>
                  Your Gateway to Mountain Adventures.{"\n"}Rent Gear, Find Trips.
                </Text>

                <TouchableOpacity style={styles.primaryButton} onPress={() => setAuthState('login')}>
                  <Text style={styles.primaryBtnText}>GET STARTED</Text>
                </TouchableOpacity>

                <View style={styles.bottomLinkGroup}>
                  <Text style={styles.whiteText}>ALREADY HAVE AN ACCOUNT? </Text>
                  <TouchableOpacity onPress={() => setAuthState('login')}>
                    <Text style={styles.greenLink}>LOG IN</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.subLinkBtn} onPress={() => setAuthState('signup')}>
                  <Text style={styles.lightLinkText}>CREATE A NEW ACCOUNT</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* ======================================================== */}
            {/* 2. TAMPILAN LOG IN                                      */}
            {/* ======================================================== */}
            {authState === 'login' && (
              <View style={styles.cardContainer}>
                <Text style={styles.cardHeaderTitle}>LOG IN</Text>
                
                <View style={styles.innerWhiteCard}>
                  <Text style={styles.inputLabel}>EMAIL</Text>
                  <TextInput 
                    style={styles.inputField} 
                    placeholder="name@email.com" 
                    placeholderTextColor="#A0A0A0"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                  />

                  <Text style={styles.inputLabel}>PASSWORD</Text>
                  <View style={styles.passwordWrapper}>
                    <TextInput 
                      style={[styles.inputField, { flex: 1, marginBottom: 0, borderBottomWidth: 0 }]} 
                      placeholder="••••••••" 
                      placeholderTextColor="#A0A0A0"
                      secureTextEntry={secureText}
                      value={password}
                      onChangeText={setPassword}
                    />
                    <TouchableOpacity onPress={() => setSecureText(!secureText)} style={styles.eyeIcon}>
                      <Text style={{ fontSize: 16 }}>{secureText ? '👁️' : '🙈'}</Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity style={styles.forgotBtn} onPress={() => alert('Fitur reset password')}>
                    <Text style={styles.forgotText}>Forgot Password?</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
                    <Text style={styles.primaryBtnText}>LOG IN</Text>
                  </TouchableOpacity>
                  
                  <View style={styles.dividerRow}>
                    <View style={styles.line} />
                    <Text style={styles.dividerText}>OR LOG IN WITH</Text>
                    <View style={styles.line} />
                  </View>

                  <View style={styles.socialRow}>
                    <TouchableOpacity style={styles.socialBtn} onPress={() => alert('Google Auth')}>
                      <Text style={styles.socialIcon}> G </Text>
                      <Text style={styles.socialLabel}>GOOGLE</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialBtn} onPress={() => alert('Facebook Auth')}>
                      <Text style={styles.socialIconFacebook}> f </Text>
                      <Text style={styles.socialLabel}>FACEBOOK</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={[styles.bottomLinkGroup, { justifyContent: 'center', marginTop: 20 }]}>
                  <Text style={styles.whiteText}>DON'T HAVE AN ACCOUNT? </Text>
                  <TouchableOpacity onPress={() => setAuthState('signup')}>
                    <Text style={styles.greenLink}>CREATE ONE</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* ======================================================== */}
            {/* 3. TAMPILAN SIGN UP                                     */}
            {/* ======================================================== */}
            {authState === 'signup' && (
              <View style={styles.cardContainer}>
                <Text style={styles.cardHeaderTitle}>SIGN UP</Text>
                
                <View style={styles.innerWhiteCard}>
                  <Text style={styles.inputLabel}>FULL NAME</Text>
                  <TextInput 
                    style={styles.inputField} 
                    placeholder="e.g., Emi Widi Listyani" 
                    placeholderTextColor="#A0A0A0"
                    value={fullName}
                    onChangeText={setFullName}
                  />

                  <Text style={styles.inputLabel}>EMAIL</Text>
                  <TextInput 
                    style={styles.inputField} 
                    placeholder="name@email.com" 
                    placeholderTextColor="#A0A0A0"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                  />

                  <Text style={styles.inputLabel}>PHONE NUMBER</Text>
                  <TextInput 
                    style={styles.inputField} 
                    placeholder="08xxxxxxxxxx" 
                    placeholderTextColor="#A0A0A0"
                    keyboardType="phone-pad"
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                  />

                  <Text style={styles.inputLabel}>CREATE PASSWORD</Text>
                  <TextInput 
                    style={styles.inputField} 
                    placeholder="••••••••" 
                    placeholderTextColor="#A0A0A0"
                    secureTextEntry={true}
                    value={createPassword}
                    onChangeText={setCreatePassword}
                  />

                  <Text style={styles.inputLabel}>CONFIRM PASSWORD</Text>
                  <TextInput 
                    style={styles.inputField} 
                    placeholder="••••••••" 
                    placeholderTextColor="#A0A0A0"
                    secureTextEntry={true}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                  />

                  {/* Checkbox Interaktif */}
                  <TouchableOpacity style={styles.checkboxRow} onPress={() => setAgreeTerms(!agreeTerms)}>
                    <View style={[styles.checkboxBox, agreeTerms && styles.checkboxChecked]}>
                      {agreeTerms && <Text style={styles.checkMark}>✓</Text>}
                    </View>
                    <Text style={styles.checkboxText}>
                      I AGREE TO THE <Text style={styles.underlineGreen}>TERMS OF SERVICE</Text> AND <Text style={styles.underlineGreen}>PRIVACY POLICY</Text>
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.primaryButton} onPress={handleSignUp}>
                    <Text style={styles.primaryBtnText}>CREATE ACCOUNT</Text>
                  </TouchableOpacity>
                  
                  <View style={styles.dividerRow}>
                    <View style={styles.line} />
                    <Text style={styles.dividerText}>OR SIGN UP WITH</Text>
                    <View style={styles.line} />
                  </View>

                  <View style={styles.socialRow}>
                    <TouchableOpacity style={styles.socialBtn} onPress={() => alert('Google Auth')}>
                      <Text style={styles.socialIcon}> G </Text>
                      <Text style={styles.socialLabel}>GOOGLE</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialBtn} onPress={() => alert('Facebook Auth')}>
                      <Text style={styles.socialIconFacebook}> f </Text>
                      <Text style={styles.socialLabel}>FACEBOOK</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={[styles.bottomLinkGroup, { justifyContent: 'center', marginTop: 20 }]}>
                  <Text style={styles.whiteText}>ALREADY HAVE AN ACCOUNT? </Text>
                  <TouchableOpacity onPress={() => setAuthState('login')}>
                    <Text style={styles.greenLink}>LOG IN</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

          </ScrollView>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: { flex: 1, resizeMode: 'cover' },
  overlay: { flex: 1, backgroundColor: 'rgba(23, 38, 23, 0.82)' }, // Warna hijau tua transparan khas alam
  safeContainer: { flex: 1 },
  scrollContainer: { flexGrow: 1, paddingHorizontal: 25, justifyContent: 'center', paddingVertical: 20 },
  
  // Style Welcome Screen
  centerContainer: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  logoContainer: { alignItems: 'center', marginBottom: 20 },
  logoMountain: { fontSize: 75, color: '#FFF', fontWeight: '200', lineHeight: 80 },
  logoText: { fontSize: 32, fontWeight: 'bold', color: '#FFF', letterSpacing: 3, marginTop: -10 },
  tagline: { color: '#E0E0E0', fontSize: 16, textAlign: 'center', lineHeight: 24, marginBottom: 50, fontWeight: '400' },
  
  // Input Card Global Style
  cardContainer: { width: '100%', paddingVertical: 10 },
  cardHeaderTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFF', textAlign: 'center', letterSpacing: 1.5, marginBottom: 20 },
  innerWhiteCard: { backgroundColor: '#E2E6E2', padding: 20, borderRadius: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 6 },
  inputLabel: { fontSize: 11, fontWeight: 'bold', color: '#2F4F2F', marginBottom: 6, letterSpacing: 0.5 },
  inputField: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#C4CDC4', paddingHorizontal: 15, paddingVertical: 11, borderRadius: 10, fontSize: 14, color: '#333', marginBottom: 15 },
  
  // Password layout dengan icon mata
  passwordWrapper: { flexDirection: 'row', backgroundColor: '#FFF', borderWidth: 1, borderColor: '#C4CDC4', borderRadius: 10, alignItems: 'center', marginBottom: 5 },
  eyeIcon: { paddingHorizontal: 12, justifyContent: 'center' },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: 20, marginTop: 4 },
  forgotText: { color: '#666', fontSize: 12, textDecorationLine: 'underline' },
  
  // Button Utama (Hijau Terang)
  primaryButton: { backgroundColor: '#2ECC71', paddingVertical: 14, borderRadius: 12, alignItems: 'center', width: '100%', shadowColor: '#2ECC71', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.4, shadowRadius: 3, elevation: 3 },
  primaryBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 15, letterSpacing: 1 },
  
  // Tautan & Teks Bawah
  bottomLinkGroup: { flexDirection: 'row', marginTop: 30, alignItems: 'center' },
  whiteText: { color: '#FFF', fontSize: 12, fontWeight: '500' },
  greenLink: { color: '#2ECC71', fontSize: 12, fontWeight: 'bold', textDecorationLine: 'underline' },
  subLinkBtn: { marginTop: 15, padding: 5 },
  lightLinkText: { color: '#B0C4B0', fontSize: 12, fontWeight: 'bold', textDecorationLine: 'underline' },
  
  // Pembatas "OR CONNECT WITH"
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  line: { flex: 1, height: 1, backgroundColor: '#B8C2B8' },
  dividerText: { color: '#6A776A', fontSize: 11, fontWeight: 'bold', paddingHorizontal: 10, letterSpacing: 0.5 },
  
  // Struktur Tombol Sosial Media
  socialRow: { flexDirection: 'row', justifyContent: 'space-between' },
  socialBtn: { flexDirection: 'row', backgroundColor: '#EAEAEA', width: '48%', paddingVertical: 12, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#DDD' },
  socialIcon: { fontSize: 16, fontWeight: 'bold', color: '#EA4335', marginRight: 6 },
  socialIconFacebook: { fontSize: 16, fontWeight: 'bold', color: '#3B5998', marginRight: 6 },
  socialLabel: { fontSize: 11, fontWeight: 'bold', color: '#444', letterSpacing: 0.5 },

  // Checkbox Khusus Sign Up
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, marginTop: 5, paddingRight: 10 },
  checkboxBox: { width: 18, height: 18, borderWidth: 1.5, borderColor: '#2F4F2F', borderRadius: 4, marginRight: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF' },
  checkboxChecked: { backgroundColor: '#2F4F2F' },
  checkMark: { color: '#FFF', fontSize: 12, fontWeight: 'bold', marginTop: -2 },
  checkboxText: { flex: 1, fontSize: 10, color: '#2F4F2F', fontWeight: 'bold', lineHeight: 14 },
  underlineGreen: { textDecorationLine: 'underline', color: '#2ECC71' }
});