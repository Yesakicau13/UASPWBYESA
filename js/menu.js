// ===== HALAMAN MENU =====
const katalog = document.getElementById("katalog");
let kategoriAktif = new URLSearchParams(location.search).get("kategori") || "semua";

// Membuat dropdown untuk setiap kelompok varian
function buatPilihan(produk) {
  let html = "";
  for (const kelompok of produk.varian) {
    let opsi = "";
    for (const [label, tambah] of kelompok.opsi) {
      const info = tambah > 0 ? ` (+${formatRupiah(tambah)})` : "";
      opsi += `<option value="${label}" data-tambah="${tambah}">${label}${info}</option>`;
    }
    html += `<label>${kelompok.nama}<select data-nama="${kelompok.nama}">${opsi}</select></label>`;
  }
  return html;
}

function tampilkanKatalog() {
  for (const produk of daftarProduk) {
    katalog.innerHTML += `
      <article class="kartu" data-id="${produk.id}" data-kategori="${produk.kategori}">
        <img src="${produk.gambar}" alt="${produk.nama}">
        <div class="isi">
          <h3>${produk.nama}</h3>
          <p>Kategori: ${produk.kategori}. ${produk.deskripsi}</p>
          ${buatPilihan(produk)}
          <label>Jumlah<input type="number" class="qty" value="1" min="1" max="99"></label>
          <p class="harga">${formatRupiah(produk.harga)}</p>
          <button class="tombol tambah">Tambah ke keranjang</button>
        </div>
      </article>`;
  }
}

// Membaca varian yang dipilih dan menghitung harga satuannya
function bacaPilihan(kartu) {
  const produk = daftarProduk.find(p => p.id === Number(kartu.dataset.id));
  let harga = produk.harga;
  const varian = [];
  for (const select of kartu.querySelectorAll("select")) {
    harga += Number(select.selectedOptions[0].dataset.tambah);
    varian.push(select.dataset.nama + ": " + select.value);
  }
  return { produk, harga, varian: varian.join(", ") };
}

function tambahKeranjang(kartu) {
  const jumlah = Number(kartu.querySelector(".qty").value);
  if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 99) {
    tampilkanNotif("Jumlah harus angka 1 sampai 99.");
    return;
  }
  const { produk, harga, varian } = bacaPilihan(kartu);
  const keranjang = ambilData("keranjang");
  // key membedakan produk yang sama dengan varian berbeda
  const key = produk.id + "|" + varian;
  const itemLama = keranjang.find(item => item.key === key);

  if (itemLama) {
    itemLama.jumlah = Math.min(itemLama.jumlah + jumlah, 99);
  } else {
    keranjang.push({ key, nama: produk.nama, gambar: produk.gambar, varian, harga, jumlah });
  }
  simpanData("keranjang", keranjang);
  perbaruiBadge();
  tampilkanNotif(produk.nama + " masuk keranjang.");
}

// jQuery: filter kategori + pencarian dengan efek fade
function saringProduk() {
  const kata = $("#cari").val().toLowerCase().trim();
  let ditemukan = 0;
  $("#katalog .kartu").each(function () {
    const cocokKategori = kategoriAktif === "semua" || $(this).data("kategori") === kategoriAktif;
    const cocokNama = $(this).find("h3").text().toLowerCase().includes(kata);
    if (cocokKategori && cocokNama) {
      $(this).fadeIn(200);
      ditemukan++;
    } else {
      $(this).hide();
    }
  });
  $("#kosong").prop("hidden", ditemukan > 0);
  $("#filter button").removeClass("aktif");
  $(`#filter button[data-kategori="${kategoriAktif}"]`).addClass("aktif");
}

tampilkanKatalog();
saringProduk();

$("#filter button").on("click", function () {
  kategoriAktif = $(this).data("kategori");
  saringProduk();
});
$("#cari").on("input", saringProduk);

// EventListener: harga berubah saat varian diganti
katalog.addEventListener("change", function (event) {
  if (event.target.tagName === "SELECT") {
    const kartu = event.target.closest(".kartu");
    kartu.querySelector(".harga").textContent = formatRupiah(bacaPilihan(kartu).harga);
  }
});
katalog.addEventListener("click", function (event) {
  if (event.target.classList.contains("tambah")) {
    tambahKeranjang(event.target.closest(".kartu"));
  }
});
