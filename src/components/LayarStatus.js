import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

// Ditampilkan saat data sedang diambil dari internet.
export function LayarMemuat() {
  return (
    <View style={styles.tengah}>
      <ActivityIndicator size="large" color={WARNA.utama} />
      <Text style={styles.teks}>Memuat data...</Text>
    </View>
  );
}

// Ditampilkan saat pengambilan data gagal.
export function LayarError({ pesan, onCobaLagi }) {
  return (
    <View style={styles.tengah}>
      <Ionicons name="cloud-offline-outline" size={64} color={WARNA.teksRedup} />
      <Text style={styles.judul}>Gagal memuat data</Text>
      <Text style={styles.teks}>Periksa koneksi internet, lalu coba lagi.</Text>
      <Text style={styles.detail}>{pesan}</Text>
      <Pressable style={styles.tombol} onPress={onCobaLagi}>
        <Ionicons name="refresh" size={18} color="#FFFFFF" />
        <Text style={styles.teksTombol}>Coba Lagi</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tengah: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  judul: {
    fontSize: 18,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 16,
  },
  teks: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 8,
  },
  detail: {
    fontSize: 12,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 12,
    opacity: 0.7,
  },
  tombol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.utama,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 24,
  },
  teksTombol: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

