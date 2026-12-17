import { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDetailProduk } from '@/lib/api';

export default function DetailProduk() {
  const { id } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const [produk, setProduk] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [indeksGambar, setIndeksGambar] = useState(0);

  const idProduk = Array.isArray(id) ? id[0] : id;

  async function muatDetail() {
    if (!idProduk) return;
    setMemuat(true);
    setPesanError('');
    setIndeksGambar(0);
    try {
      const data = await ambilDetailProduk(idProduk);
      setProduk(data);
    } catch (error) {
      setPesanError(error.message || 'Terjadi kesalahan saat memuat data');
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatDetail();
  }, [idProduk]);

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatDetail} />;
  }

  if (!produk) {
    return null;
  }

  const daftarGambar =
    produk.images?.length > 0 ? produk.images : [produk.thumbnail];

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <View style={styles.wadahGambar}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(event) => {
            const posisiX = event.nativeEvent.contentOffset.x;
            setIndeksGambar(Math.round(posisiX / width));
          }}
        >
          {daftarGambar.map((alamatGambar, indeks) => (
            <View
              key={`${alamatGambar}-${indeks}`}
              style={[styles.slideGambar, { width }]}
            >
              <Image
                source={{ uri: alamatGambar }}
                style={styles.gambar}
                resizeMode="contain"
              />
            </View>
          ))}
        </ScrollView>

        {daftarGambar.length > 1 && (
          <View style={styles.indikatorGaleri}>
            {daftarGambar.map((_, indeks) => (
              <View
                key={indeks}
                style={[
                  styles.titikGaleri,
                  indeks === indeksGambar && styles.titikGaleriAktif,
                ]}
              />
            ))}
          </View>
        )}
      </View>

      <View style={styles.panel}>
        <Text style={styles.kategori}>{produk.category}</Text>
        <Text style={styles.nama}>{produk.title}</Text>

        <View style={styles.baris}>
          <Ionicons name="star" size={16} color={WARNA.bintang} />
          <Text style={styles.teksRating}>{produk.rating.toFixed(1)}</Text>
          <Text style={styles.teksRedup}>• Stok {produk.stock}</Text>
        </View>

        <View style={styles.baris}>
          <Text style={styles.harga}>${produk.price}</Text>
          <View style={styles.labelDiskon}>
            <Text style={styles.teksDiskon}>
              Diskon {Math.round(produk.discountPercentage ?? 0)}%
            </Text>
          </View>
        </View>

        <Text style={styles.subjudul}>Deskripsi</Text>
        <Text style={styles.deskripsi}>{produk.description}</Text>

        <Text style={styles.subjudul}>Informasi Produk</Text>
        <BarisInfo label="Merek" nilai={produk.brand ?? '-'} />
        <BarisInfo label="Garansi" nilai={produk.warrantyInformation} />
        <BarisInfo label="Pengiriman" nilai={produk.shippingInformation} />
        <BarisInfo label="Pengembalian" nilai={produk.returnPolicy} />
      </View>
    </ScrollView>
  );
}

// Komponen kecil untuk satu baris informasi (label di kiri, nilai di kanan).
function BarisInfo({ label, nilai }) {
  return (
    <View style={styles.barisInfo}>
      <Text style={styles.labelInfo}>{label}</Text>
      <Text style={styles.nilaiInfo}>{nilai}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    backgroundColor: WARNA.kartu,
  },
  isi: {
    paddingBottom: 32,
  },
  wadahGambar: {
    backgroundColor: WARNA.latarGambar,
    paddingTop: 24,
    paddingBottom: 48,
    alignItems: 'center',
  },
  slideGambar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  gambar: {
    width: '70%',
    aspectRatio: 1,
  },
  indikatorGaleri: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
  },
  titikGaleri: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: WARNA.garis,
  },
  titikGaleriAktif: {
    width: 16,
    backgroundColor: WARNA.utama,
  },
  panel: {
    backgroundColor: WARNA.kartu,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -28,
    padding: 24,
    gap: 8,
  },
  kategori: {
    alignSelf: 'flex-start',
    backgroundColor: WARNA.utamaMuda,
    color: WARNA.utama,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  nama: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  baris: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  teksRating: {
    fontSize: 14,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  teksRedup: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  harga: {
    fontSize: 28,
    fontWeight: 'bold',
    color: WARNA.utama,
    marginRight: 6,
  },
  labelDiskon: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  teksDiskon: {
    color: WARNA.favorit,
    fontSize: 12,
    fontWeight: 'bold',
  },
  subjudul: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 16,
  },
  deskripsi: {
    fontSize: 15,
    lineHeight: 22,
    color: WARNA.teksRedup,
  },
  barisInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: WARNA.garis,
  },
  labelInfo: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  nilaiInfo: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.teks,
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 16,
  },
});

