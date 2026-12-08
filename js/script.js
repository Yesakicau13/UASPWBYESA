// ===== DATA DAN FUNGSI BERSAMA (dipakai semua halaman) =====

// Kelompok varian: [label pilihan, tambahan harga]
const ukuranCake = { nama: "Ukuran", opsi: [["Slice", 0], ["Whole 18 cm", 150000]] };
const ukuranMinum = { nama: "Ukuran", opsi: [["Regular", 0], ["Large", 5000]] };
const topping = { nama: "Topping", opsi: [["Tanpa topping", 0], ["Keju", 4000], ["Cokelat", 3000]] };
const toppingMinum = { nama: "Topping", opsi: [["Tanpa topping", 0], ["Boba", 4000], ["Cheese foam", 5000]] };
const suhu = { nama: "Penyajian", opsi: [["Dingin", 0], ["Panas", 0]] };

// Fungsi pembuat object produk
function buatProduk(id, nama, kategori, harga, deskripsi, varian) {
  return { id, nama, kategori, harga, deskripsi, varian, gambar: "assets/images/p" + id + ".svg" };
}

const daftarProduk = [
  buatProduk(1, "Chocolate Cake", "cake", 28000, "Cake cokelat lembut dengan ganache.", [ukuranCake]),
  buatProduk(2, "Red Velvet Cake", "cake", 30000, "Red velvet dengan krim keju.", [ukuranCake]),
  buatProduk(3, "Brownies", "cake", 20000, "Brownies fudgy dan pekat.", [topping]),
  buatProduk(4, "Tiramisu", "dessert", 32000, "Lapisan kopi dan krim mascarpone.", [{ nama: "Ukuran", opsi: [["Cup", 0], ["Box", 45000]] }]),
  buatProduk(5, "Cheesecake", "cake", 33000, "Cheesecake panggang yang creamy.", [{ nama: "Rasa", opsi: [["Original", 0], ["Blueberry", 4000]] }]),
  buatProduk(6, "Pudding Cokelat", "dessert", 15000, "Pudding halus dengan vla vanila.", [topping]),
  buatProduk(7, "Donat", "pastry", 10000, "Donat empuk berlapis glaze.", [{ nama: "Rasa", opsi: [["Stroberi", 0], ["Cokelat", 0], ["Matcha", 2000]] }]),
  buatProduk(8, "Croffle", "pastry", 18000, "Croissant waffle yang renyah.", [topping]),
  buatProduk(9, "Matcha Latte", "minuman", 24000, "Matcha dengan susu segar.", [ukuranMinum, suhu, toppingMinum]),
  buatProduk(10, "Chocolate Milk", "minuman", 20000, "Susu cokelat yang kaya rasa.", [ukuranMinum, suhu]),
  buatProduk(11, "Strawberry Milk", "minuman", 21000, "Susu segar dengan saus stroberi.", [ukuranMinum, toppingMinum]),
  buatProduk(12, "Iced Coffee", "minuman", 18000, "Es kopi susu gula aren.", [ukuranMinum]),
  buatProduk(13, "Taro Latte", "minuman", 22000, "Latte talas yang lembut.", [ukuranMinum, suhu, toppingMinum]),
  buatProduk(14, "Thai Tea", "minuman", 17000, "Teh Thailand dengan susu.", [ukuranMinum, toppingMinum]),
  buatProduk(15, "Lemon Tea", "minuman", 15000, "Teh segar dengan lemon.", [ukuranMinum, suhu]),
  buatProduk(16, "Vanilla Milkshake", "minuman", 25000, "Milkshake vanila yang kental.", [ukuranMinum, toppingMinum])
];

// ----- LocalStorage -----
function ambilData(kunci) {
  try {
    return JSON.parse(localStorage.getItem(kunci)) || [];
  } catch (error) {
    return []; // data rusak dianggap kosong
  }
}
function simpanData(kunci, data) {
  localStorage.setItem(kunci, JSON.stringify(data));
}

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// Menghitung jumlah produk, subtotal, diskon, dan total
function hitungTotal(keranjang) {
  let jumlah = 0;
  let subtotal = 0;
  for (const item of keranjang) {
    jumlah += item.jumlah;
    subtotal += item.harga * item.jumlah;
  }
  const diskon = subtotal >= 100000 ? subtotal * 0.1 : 0;
  return { jumlah, subtotal, diskon, total: subtotal - diskon };
}

function perbaruiBadge() {
  document.getElementById("badge").textContent = hitungTotal(ambilData("keranjang")).jumlah;
}

// Notifikasi memakai jQuery
function tampilkanNotif(pesan) {
  $("#notif").stop(true, true).text(pesan).fadeIn(200).delay(1800).fadeOut(300);
}

// Produk unggulan (hanya ada di beranda)
const wadahUnggulan = document.getElementById("unggulan");
if (wadahUnggulan) {
  for (const produk of daftarProduk.filter(p => [1, 8, 9, 12].includes(p.id))) {
    wadahUnggulan.innerHTML += `
      <article class="kartu">
        <img src="${produk.gambar}" alt="${produk.nama}">
        <div class="isi">
          <h3>${produk.nama}</h3>
          <p class="harga">${formatRupiah(produk.harga)}</p>
          <a class="tombol" href="menu.html?kategori=${produk.kategori}">Pilih varian</a>
        </div>
      </article>`;
  }
}

perbaruiBadge();
