import { StyleSheet, Text, View } from 'react-native';

export default function Beranda() {
  return (
    <View style={styles.layar}>
      <Text style={styles.judul}>
        Selamat datang di Etalase!
      </Text>

      <Text style={styles.keterangan}>
        Jika tulisan ini muncul di HP Anda,
        persiapan praktikum berhasil.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  judul: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  keterangan: {
    fontSize: 16,
    textAlign: 'center',
  },
});
