import { Image, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WARNA } from "@/constants/warna";

export default function KartuProduk({ produk }) {
  return (
    <View style={styles.kartu}>
      <View style={styles.wadahGambar}>
        <Image
          source={{ uri: produk.thumbnail }}
          style={styles.gambar}
          resizeMode="contain"
        />
      </View>
      <View style={styles.info}>
        <Text style={styles.kategori} numberOfLines={1}>
          {produk.category.split('-').join(' ')}
        </Text>
        <Text style={styles.nama} numberOfLines={2}>
          {produk.title}
        </Text>
        <View style={styles.baris}>
          <Text style={styles.harga}>${produk.price}</Text>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color={WARNA.bintang} />
            <Text style={styles.teksRating}>{produk.rating.toFixed(1)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kartu: {
    width: "48%",
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    marginBottom: 16,
    boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
  },
  wadahGambar: {
    backgroundColor: WARNA.latarGambar,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 12,
  },
  gambar: {
    width: "100%",
    aspectRatio: 1,
  },
  info: {
    padding: 12,
    gap: 4,
  },
  kategori: {
    fontSize: 11,
    fontWeight: "bold",
    color: WARNA.utama,
    textTransform: "uppercase",
  },
  nama: {
    fontSize: 14,
    fontWeight: "600",
    color: WARNA.teks,
    lineHeight: 18,
    minHeight: 36,
  },
  baris: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  harga: {
    fontSize: 16,
    fontWeight: "bold",
    color: WARNA.utama,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  teksRating: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
});
