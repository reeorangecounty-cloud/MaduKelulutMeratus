// ===== 1. Menu hamburger (semua halaman) =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

if (hamburger && menu) {
  hamburger.addEventListener("click", function () {
    menu.classList.toggle("tampil");
  });
}

// ===== 2. Fungsi format Rupiah =====
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 3. Hitung total + ongkir otomatis (hanya di halaman pesan.html) =====
const form = document.getElementById("formPesan");
const NO_WA_TOKO = "082351256832"; // ganti dengan nomor WA tujuan (format 628xxx tanpa + atau 0 di depan)

if (form) {
  const produk = document.getElementById("produk");
  const jumlah = document.getElementById("jumlah");
  const total = document.getElementById("total");
  const rincianOngkir = document.getElementById("rincianOngkir");

  function hitungTotal() {
    const harga = parseInt(produk.value) || 0;
    const qty = parseInt(jumlah.value) || 0;
    const subtotal = harga * qty;
    const ongkir = subtotal > 0 && subtotal < 100000 ? 10000 : 0;
    const hasil = subtotal + ongkir;

    total.textContent = formatRupiah(hasil);
    if (rincianOngkir) {
      rincianOngkir.textContent =
        "Subtotal: " +
        formatRupiah(subtotal) +
        " + Ongkir: " +
        formatRupiah(ongkir) +
        (subtotal > 0 && subtotal < 100000
          ? " (ongkir Rp10.000 untuk subtotal di bawah Rp100.000)"
          : " (gratis ongkir minimal subtotal Rp100.000)");
    }
    return hasil;
  }

  produk.addEventListener("change", hitungTotal);
  jumlah.addEventListener("input", hitungTotal);
  hitungTotal();

  // ===== 4. Validasi, ringkasan & kirim ke WhatsApp =====
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const wa = document.getElementById("wa").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const tanggalInput = document.getElementById("tanggal").value;
    const metodeBayarEl = document.querySelector('input[name="bayar"]:checked');
    const metodeBayar = metodeBayarEl
      ? metodeBayarEl.value === "cod"
        ? "Bayar di tempat (COD)"
        : "Transfer bank"
      : "COD";
    const pakaiKartu = document.getElementById("kartu") && document.getElementById("kartu").checked;
    const error = document.getElementById("pesanError");

    if (nama.length < 3) {
      error.textContent = "Nama minimal 3 huruf.";
      return;
    }

    if (!/^08[0-9]{8,11}$/.test(wa)) {
      error.textContent = "Nomor WhatsApp harus diawali 08 dan berisi 10-13 angka.";
      return;
    }

    if (!tanggalInput) {
      error.textContent = "Tanggal antar wajib diisi.";
      return;
    }

    const besok = new Date();
    besok.setHours(0, 0, 0, 0);
    besok.setDate(besok.getDate() + 1);

    const bagianTanggal = tanggalInput.split("-");
    const tanggalDipilih = new Date(
      parseInt(bagianTanggal[0], 10),
      parseInt(bagianTanggal[1], 10) - 1,
      parseInt(bagianTanggal[2], 10)
    );

    if (tanggalDipilih < besok) {
      error.textContent = "Tanggal antar minimal besok.";
      return;
    }

    error.textContent = "";

    const hargaSatuan = parseInt(produk.value) || 0;
    const qty = parseInt(jumlah.value) || 0;
    const subtotal = hargaSatuan * qty;
    const ongkir = subtotal > 0 && subtotal < 100000 ? 10000 : 0;
    const totalBayar = hitungTotal();
    const namaProduk = produk.options[produk.selectedIndex].text.split(" - ")[0];
    const ringkasan = document.getElementById("ringkasan");

    const teksWA = [
      "Halo *Madu Kelulut Meratus*, saya ingin memesan:",
      "- Nama: " + nama,
      "- Email: " + email,
      "- No. WhatsApp: " + wa,
      "- Alamat: " + alamat,
      "- Produk: " + qty + " x " + namaProduk,
      "- Tanggal Antar: " + tanggalInput,
      "- Pembayaran: " + metodeBayar,
      "- Kartu Ucapan: " + (pakaiKartu ? "Ya (gratis)" : "Tidak"),
      "- Subtotal: " + formatRupiah(subtotal),
      "- Ongkir: " + formatRupiah(ongkir),
      "- *Total Bayar: " + formatRupiah(totalBayar) + "*"
    ].join("\n");

    const linkWA = "https://wa.me/" + NO_WA_TOKO + "?text=" + encodeURIComponent(teksWA);

    ringkasan.innerHTML =
      "<h3>Terima kasih, " + nama + "!</h3>" +
      "<p>Pesanan: " + qty + " x " + namaProduk + "</p>" +
      "<p>Subtotal: " + formatRupiah(subtotal) + " | Ongkir: " + formatRupiah(ongkir) + "</p>" +
      "<p>Total bayar: <strong>" + formatRupiah(totalBayar) + "</strong></p>" +
      "<p>Konfirmasi akan dikirim ke WhatsApp " + wa + ".</p>" +
      '<a href="' + linkWA + '" target="_blank" rel="noopener noreferrer" class="btn-wa">Kirim Pesanan ke WhatsApp</a>';
    ringkasan.style.display = "block";

    window.open(linkWA, "_blank", "noopener,noreferrer");
  });
}

// ===== 5. Tombol Ke Atas (muncul saat scroll > 300px) =====
const btnKeAtas = document.getElementById("btnKeAtas");

if (btnKeAtas) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      btnKeAtas.classList.add("tampil");
    } else {
      btnKeAtas.classList.remove("tampil");
    }
  });

  btnKeAtas.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}