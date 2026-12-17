import { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import BannerPromo from "@/components/BannerPromo";
import KartuProduk from "@/components/KartuProduk";
import { LayarError, LayarMemuat } from "@/components/LayarStatus";
import { WARNA } from "@/constants/warna";
import { ambilDaftarProduk } from "@/lib/api";

export default function Beranda() {
  const router = useRouter();
  const [daftarProduk, setDaftarProduk] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState("");
  const [menyegarkan, setMenyegarkan] = useState(false);
  // State penanda/favorit disimpan di Beranda sebagai array ID produk.
  const [favorit, setFavorit] = useState([]);
  const [kataKunci, setKataKunci] = useState("");
  const [kategoriAktif, setKategoriAktif] = useState("semua");
  const [urutTermurah, setUrutTermurah] = useState(false);

  const daftarKategori = useMemo(
    () => ["semua", ...new Set(daftarProduk.map((produk) => produk.category))],
    [daftarProduk]
  );

  async function muatProduk() {
    setMemuat(true);
    setPesanError("");
    try {
      const data = await ambilDaftarProduk();
      setDaftarProduk(data);
    } catch (error) {
      setPesanError(error.message || "Terjadi kesalahan saat memuat data");
    } finally {
      setMemuat(false);
    }
  }

  async function segarkan() {
    setMenyegarkan(true);
    try {
      const data = await ambilDaftarProduk();
      setDaftarProduk(data);
      setPesanError("");
    } catch (error) {
      setPesanError(error.message || "Terjadi kesalahan saat memuat data");
    } finally {
      setMenyegarkan(false);
    }
  }

  useEffect(() => {
    muatProduk();
  }, []);

  function ubahFavorit(id) {
    setFavorit((favoritSaatIni) =>
      favoritSaatIni.includes(id)
        ? favoritSaatIni.filter((idFavorit) => idFavorit !== id)
        : [...favoritSaatIni, id]
    );
  }

  const produkTampil = useMemo(() => {
    const kata = kataKunci.trim().toLowerCase();
    const hasilFilter = daftarProduk.filter((produk) => {
      const cocokNama = produk.title.toLowerCase().includes(kata);
      const cocokKategori =
        kategoriAktif === "semua" || produk.category === kategoriAktif;
      return cocokNama && cocokKategori;
    });

    return urutTermurah
      ? [...hasilFilter].sort((a, b) => a.price - b.price)
      : hasilFilter;
  }, [daftarProduk, kataKunci, kategoriAktif, urutTermurah]);

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatProduk} />;
  }

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
        <Text style={styles.judul}>Temukan produk favoritmu</Text>

        <BannerPromo
          judul="Diskon Akhir Pekan"
          keterangan="Hemat hingga 30% untuk produk pilihan"
        />

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari nama produk..."
            placeholderTextColor={WARNA.teksRedup}
            value={kataKunci}
            onChangeText={setKataKunci}
            returnKeyType="search"
          />
          {kataKunci !== "" && (
            <Pressable onPress={() => setKataKunci("")} hitSlop={8}>
              <Ionicons
                name="close-circle"
                size={20}
                color={WARNA.teksRedup}
              />
            </Pressable>
          )}
        </View>

        <Text style={styles.labelBagian}>Kategori</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daftarKategori}
        >
          {daftarKategori.map((kategori) => {
            const aktif = kategoriAktif === kategori;
            return (
              <Pressable
                key={kategori}
                style={[styles.chipKategori, aktif && styles.chipAktif]}
                onPress={() => setKategoriAktif(kategori)}
              >
                <Text
                  style={[styles.teksChip, aktif && styles.teksChipAktif]}
                >
                  {kategori === "semua"
                    ? "Semua"
                    : kategori.split("-").join(" ")}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.barisKontrol}>
          <Text style={styles.jumlah}>
            {produkTampil.length} produk ditemukan
          </Text>
          <Pressable
            style={[styles.tombolUrut, urutTermurah && styles.tombolUrutAktif]}
            onPress={() => setUrutTermurah((aktif) => !aktif)}
          >
            <Ionicons
              name="swap-vertical"
              size={15}
              color={urutTermurah ? "#FFFFFF" : WARNA.utama}
            />
            <Text
              style={[
                styles.teksTombolUrut,
                urutTermurah && styles.teksTombolUrutAktif,
              ]}
            >
              {urutTermurah ? "Termurah aktif" : "Termurah"}
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={produkTampil}
        keyExtractor={(produk) => produk.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        showsVerticalScrollIndicator={false}
        refreshing={menyegarkan}
        onRefresh={segarkan}
        renderItem={({ item }) => (
          <KartuProduk
            produk={item}
            favorit={favorit.includes(item.id)}
            onTekan={() => router.push(`/produk/${item.id}`)}
            onTekanFavorit={() => ubahFavorit(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons
              name="search-outline"
              size={56}
              color={WARNA.garis}
            />
            <Text style={styles.judulKosong}>Produk tidak ditemukan</Text>
            <Text style={styles.teksKosong}>
              Coba kata kunci lain atau pilih kategori yang berbeda.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
  kotakCari: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  labelBagian: {
    fontSize: 13,
    fontWeight: "bold",
    color: WARNA.teks,
    marginTop: 16,
    marginBottom: 8,
  },
  daftarKategori: {
    gap: 8,
    paddingBottom: 4,
  },
  chipKategori: {
    borderWidth: 1,
    borderColor: WARNA.garis,
    backgroundColor: WARNA.kartu,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chipAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teksChip: {
    color: WARNA.teksRedup,
    fontSize: 12,
    textTransform: "capitalize",
  },
  teksChipAktif: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  barisKontrol: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
    marginBottom: 12,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  tombolUrut: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: WARNA.utama,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tombolUrutAktif: {
    backgroundColor: WARNA.utama,
  },
  teksTombolUrut: {
    color: WARNA.utama,
    fontSize: 12,
    fontWeight: "600",
  },
  teksTombolUrutAktif: {
    color: "#FFFFFF",
  },
  isiDaftar: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  barisKolom: {
    justifyContent: "space-between",
  },
  kosong: {
    alignItems: "center",
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: "bold",
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: "center",
    marginTop: 4,
  },
});
