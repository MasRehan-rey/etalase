import { ScrollView, StyleSheet, Text, View } from "react-native";
import BannerPromo from "@/components/BannerPromo";
import KartuProduk from "@/components/KartuProduk";
import { WARNA } from "@/constants/warna";
import { DAFTAR_PRODUK } from "@/data/produk";

export default function Beranda() {
  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
      <Text style={styles.judul}>Temukan produk favoritmu</Text>

      <BannerPromo
        judul="Diskon Akhir Pekan"
        keterangan="Hemat hingga 30% untuk produk pilihan"
      />

      <View style={styles.grid}>
        {DAFTAR_PRODUK.map((produk) => (
          <KartuProduk key={produk.id} produk={produk} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  isi: {
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: "bold",
    color: WARNA.teks,
    marginTop: 4,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
