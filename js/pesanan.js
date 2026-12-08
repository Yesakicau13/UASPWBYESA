// ===== HALAMAN KERANJANG DAN CHECKOUT =====
const wadah = document.getElementById("keranjang");
const form = document.getElementById("form");

function tampilkanKeranjang() {
  const keranjang = ambilData("keranjang");
  wadah.innerHTML = keranjang.length ? "" :
    '<p class="kotak">Keranjang masih kosong. <a href="menu.html"><u>Pilih menu</u></a></p>';

  keranjang.forEach(function (item, index) {
    wadah.innerHTML += `
      <article class="kotak item">
        <img src="${item.gambar}" alt="${item.nama}">
        <div>
          <strong>${item.nama}</strong><br>${item.varian}<br>
          ${formatRupiah(item.harga)} per item<br>
          Subtotal: <strong>${formatRupiah(item.harga * item.jumlah)}</strong>
        </div>
        <input type="number" min="1" max="99" value="${item.jumlah}" data-index="${index}" aria-label="Jumlah ${item.nama}">
        <button class="kecil sekunder" data-hapus="${index}">Hapus</button>
      </article>`;
  });

  const hasil = hitungTotal(keranjang);
  document.getElementById("ringkasan").innerHTML = `
    Jumlah produk: ${hasil.jumlah}<br>
    Subtotal: ${formatRupiah(hasil.subtotal)}<br>
    Diskon: ${formatRupiah(hasil.diskon)}
    <h2>Total: ${formatRupiah(hasil.total)}</h2>`;
  perbaruiBadge();
}

// Ubah jumlah
wadah.addEventListener("change", function (event) {
  const index = event.target.dataset.index;
  if (index === undefined) return;
  const keranjang = ambilData("keranjang");
  const jumlah = Math.floor(Number(event.target.value));
  if (jumlah >= 1 && jumlah <= 99) {
    keranjang[index].jumlah = jumlah;
    simpanData("keranjang", keranjang);
  } else {
    tampilkanNotif("Jumlah harus angka 1 sampai 99.");
  }
  tampilkanKeranjang();
});

// Hapus item
wadah.addEventListener("click", function (event) {
  const index = event.target.dataset.hapus;
  if (index === undefined) return;
  const keranjang = ambilData("keranjang");
  keranjang.splice(Number(index), 1);
  simpanData("keranjang", keranjang);
  tampilkanKeranjang();
});

// Validasi form: mengembalikan true jika semua data benar
function validasiForm(data) {
  const error = { nama: "", telepon: "", metode: "", alamat: "" };
  if (data.nama.length < 3) error.nama = "Isi nama minimal 3 karakter.";
  if (!/^08\d{8,11}$/.test(data.telepon)) error.telepon = "Gunakan 10–13 angka, diawali 08.";
  if (data.metode === "") error.metode = "Pilih metode pemesanan.";
  if (data.alamat.length < 5) error.alamat = "Isi alamat atau keterangan minimal 5 karakter.";

  let valid = true;
  for (const kolom in error) {
    document.getElementById("error-" + kolom).textContent = error[kolom];
    if (error[kolom]) valid = false;
  }
  return valid;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // halaman tidak dimuat ulang
  const keranjang = ambilData("keranjang");
  if (keranjang.length === 0) {
    tampilkanNotif("Keranjang masih kosong.");
    return;
  }
  const pelanggan = {};
  for (const id of ["nama", "telepon", "metode", "alamat"]) {
    pelanggan[id] = document.getElementById(id).value.trim();
  }
  if (!validasiForm(pelanggan)) return;

  const hasil = hitungTotal(keranjang);
  if (!confirm("Konfirmasi pesanan senilai " + formatRupiah(hasil.total) + "?")) return;

  // Object pesanan
  const pesanan = {
    kode: "SWT-" + Date.now(),
    tanggal: new Date().toLocaleString("id-ID"),
    pelanggan: pelanggan,
    item: keranjang,
    ...hasil // menyalin jumlah, subtotal, diskon, total
  };
  const riwayat = ambilData("riwayat");
  riwayat.unshift(pesanan); // pesanan terbaru di atas
  simpanData("riwayat", riwayat);
  localStorage.removeItem("keranjang");
  location.href = "riwayat.html";
});

tampilkanKeranjang();
