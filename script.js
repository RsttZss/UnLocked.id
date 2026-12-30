// GANTI nomor WA dan data paket di sini
const WA = "6289653917963";
const PAKET = [
  {
    nama: "Pulau Morotai",
    id: "morotai",
    gambar: "img/morotai.jpg",
    durasi: "4 hari 3 malam",
    harga: "Rp4.500.000",
    info: "Pantai pasir putih, pulau kecil, dan jejak sejarah Perang Dunia II di Maluku Utara.",
    jadwal: [
      "Tiba dan keliling Daruba",
      "Jelajah pulau, termasuk Dodola",
      "Wisata sejarah dan snorkeling",
      "Pulang"
    ]
  },
  {
    nama: "Wae Rebo",
    id: "waerebo",
    gambar: "img/waerebo1.jpg",
    durasi: "3 hari 2 malam",
    harga: "Rp3.200.000",
    info: "Desa adat di pegunungan Flores dengan rumah kerucut Mbaru Niang.",
    jadwal: [
      "Perjalanan dari Labuan Bajo ke Denge",
      "Trekking dan menginap di Wae Rebo",
      "Turun dan kembali"
    ]
  },
  {
    nama: "Kepulauan Kei",
    id: "kei",
    gambar: "img/kei1.jpg",
    durasi: "4 hari 3 malam",
    harga: "Rp5.000.000",
    info: "Pasir halus dan laut jernih di Maluku Tenggara.",
    jadwal: [
      "Tiba di Langgur",
      "Pantai Ngurbloat",
      "Pulau Bair",
      "Pulang"
    ]
  },
  {
    nama: "Labuan Cermin",
    id: "labuan",
    gambar: "img/labuan1.jpg",
    durasi: "3 hari 2 malam",
    harga: "Rp2.800.000",
    info: "Danau sebening kaca di Berau, Kalimantan Timur.",
    jadwal: [
      "Perjalanan menuju Biduk-Biduk",
      "Main air di Labuan Cermin",
      "Pulang"
    ]
  }
];
// Daftar paket: klik foto untuk masuk ke halaman rinciannya
const grid = document.getElementById("paket");
if (grid) {
  PAKET.forEach(p => {
    const a = grid.appendChild(document.createElement("a"));
    a.className = "card";
    a.href = `${p.id}.html`;
    a.innerHTML = `
      <img src="${p.gambar}" alt="${p.nama}">
      <h3>${p.nama}</h3>
      <span>${p.durasi}, mulai ${p.harga}/orang</span>
    `;
  });
}

// Halaman rincian: jadwal, harga, dan form pesan
const rincian = document.getElementById("rincian");
if (rincian) {
  const p = PAKET.find(x => x.id === rincian.dataset.paket);
  rincian.innerHTML = `
    <h2 class="jarak">Jadwal perjalanan</h2>
    <ul>
      ${p.jadwal.map((j, i) => `<li>Hari ${i+1}: ${j}</li>`).join("")}
    </ul>
    <p><b>${p.durasi}, mulai ${p.harga}/orang</b></p>
    <p>
      Termasuk: pemandu, penginapan, transportasi lokal, makan.
      Belum termasuk tiket pesawat.
    </p>
    <p class="tengah"><button class="btn">Pesan sekarang</button></p>
  `;
  const d = document.body.appendChild(document.createElement("dialog"));
  d.innerHTML = `
    <button class="x" aria-label="Tutup">×</button>
    <h2>Pesan ${p.nama}</h2>
    <form>
      <label>Nama lengkap
        <input name="nama" required>
      </label>
      <label>Tanggal berangkat
        <input type="date" name="tgl" required>
      </label>
      <label>Jumlah peserta
        <input type="number" name="orang" min="1" value="2" required>
      </label>
      <label>Kota asal
        <input name="kota" required>
      </label>
      <label>Catatan (alergi, anak-anak, permintaan khusus)
        <textarea name="catatan"></textarea>
      </label>
      <button class="btn">Pesan lewat WhatsApp</button>
      </form>
  `;
  rincian.querySelector(".btn").onclick = () => d.showModal();
  d.querySelector(".x").onclick = () => d.close();
  d.querySelector("form").onsubmit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
        const pesan = `Halo Kak Nadila, saya mau pesan paket dari UnLocked.id.

Paket: ${p.nama} (${p.durasi})
Nama: ${f.nama}
Tanggal berangkat: ${f.tgl}
Jumlah peserta: ${f.orang} orang
Kota asal: ${f.kota}
Catatan: ${f.catatan || "-"}

Mohon info ketersediaan, total biaya, dan cara \
pembayarannya. Terima kasih.`;
        window.open(`https://wa.me/${WA}?text=${encodeURIComponent(pesan)}`, "_blank");
  };
}
