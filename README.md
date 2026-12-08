# SWEETORA
Website pemesanan dessert dan minuman (UAS Pemrograman Web 1, tema Digital Food Ordering, nomor absen 27).

## Fitur
1. Katalog 16 produk
2. Filter kategori (cake, pastry, dessert, minuman) dan pencarian
3. Pilihan varian dengan harga otomatis
4. Keranjang: tambah, ubah jumlah, hapus
5. Formulir pemesanan dengan validasi
6. Hitung subtotal, jumlah produk, diskon 10% (minimal Rp100.000), total
7. Riwayat dan detail transaksi

## Teknologi
HTML5 semantik, CSS3 responsif, JavaScript, jQuery 3.7.1 (CDN), LocalStorage.

## Struktur folder
- index.html, menu.html, pesanan.html, riwayat.html
- css/style.css
- js/script.js (data dan fungsi bersama), menu.js, pesanan.js, riwayat.js
- assets/images (ilustrasi produk), assets/icons (logo)

## Cara menjalankan
Ekstrak ZIP, lalu buka `index.html` di Chrome, Edge, atau Firefox.
Internet diperlukan agar jQuery dari CDN termuat.

## LocalStorage
- `keranjang`: array item {key, nama, gambar, varian, harga, jumlah}
- `riwayat`: array pesanan {kode, tanggal, pelanggan, item, jumlah, subtotal, diskon, total}

Data tetap ada setelah halaman dimuat ulang. Disimpan dengan `JSON.stringify`, dibaca dengan `JSON.parse`.

## Alur pemesanan
Menu > pilih kategori > pilih varian dan jumlah > keranjang > isi formulir > validasi > konfirmasi > tersimpan > riwayat.

## Letak materi (untuk presentasi)
| Materi | Lokasi |
|---|---|
| Function | tambahKeranjang (menu.js), hitungTotal (script.js) |
| Selection | tambahKeranjang, validasiForm |
| Looping | tampilkanKatalog, tampilkanKeranjang |
| Object | daftarProduk, pesanan |
| DOM | innerHTML, textContent |
| EventListener | click, change, submit |
| jQuery | saringProduk, detail riwayat, notifikasi |
| Validasi | validasiForm (pesanan.js) |
