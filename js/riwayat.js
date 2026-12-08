// ===== HALAMAN RIWAYAT =====
const wadahRiwayat = document.getElementById("riwayat");
const tombolHapus = document.getElementById("hapus-riwayat");

// Mengamankan teks ketikan pengguna sebelum masuk ke innerHTML
function amankan(teks) {
  const div = document.createElement("div");
  div.textContent = teks;
  return div.innerHTML;
}

function tampilkanRiwayat() {
  const riwayat = ambilData("riwayat");
  wadahRiwayat.innerHTML = riwayat.length ? "" : '<p class="kotak">Belum ada pesanan.</p>';
  tombolHapus.hidden = riwayat.length === 0;

  for (const pesanan of riwayat) {
    let daftar = "";
    for (const item of pesanan.item) {
      daftar += `<li>${item.nama} (${item.varian})<br>
        ${item.jumlah} × ${formatRupiah(item.harga)} = ${formatRupiah(item.jumlah * item.harga)}</li>`;
    }
    const p = pesanan.pelanggan;
    wadahRiwayat.innerHTML += `
      <article class="kotak">
        <h3>${pesanan.kode}</h3>
        <p>${pesanan.tanggal}<br>Total (${pesanan.jumlah} produk): <strong>${formatRupiah(pesanan.total)}</strong></p>
        <button class="kecil">Lihat detail</button>
        <div class="detail" style="display:none">
          <p>Nama: ${amankan(p.nama)}<br>Telepon: ${amankan(p.telepon)}<br>
          Metode: ${amankan(p.metode)}<br>Alamat/keterangan: ${amankan(p.alamat)}</p>
          <ul>${daftar}</ul>
          <p>Subtotal: ${formatRupiah(pesanan.subtotal)}<br>Diskon: ${formatRupiah(pesanan.diskon)}</p>
        </div>
      </article>`;
  }
}

// jQuery: buka/tutup detail transaksi
$("#riwayat").on("click", "button", function () {
  $(this).next(".detail").slideToggle();
});

tombolHapus.addEventListener("click", function () {
  if (confirm("Hapus semua riwayat pesanan?")) {
    localStorage.removeItem("riwayat");
    tampilkanRiwayat();
  }
});

tampilkanRiwayat();
