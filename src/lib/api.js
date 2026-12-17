// Semua kode yang berhubungan dengan API dikumpulkan di file ini.
const ALAMAT_API = 'https://dummyjson.com';

// Mengambil daftar produk, diurutkan dari rating tertinggi.
export async function ambilDaftarProduk() {
  const respons = await fetch(
    `${ALAMAT_API}/products?sortBy=rating&order=desc`
  );
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  const data = await respons.json();
  return data.products;
}

// Mengambil detail satu produk berdasarkan id-nya.
export async function ambilDetailProduk(id) {
  const respons = await fetch(`${ALAMAT_API}/products/${id}`);
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  return await respons.json();
}

