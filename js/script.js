// ============================================================
// 1. DATA MASTER DOKTER (Pertemuan 3: Array berisi Objek)
// Angka hariPraktik: 0 = Minggu, 1 = Senin, 2 = Selasa, 3 = Rabu, 4 = Kamis, 5 = Jumat, 6 = Sabtu
// ============================================================
const dataDokter = [
  {
    id: "D01",
    nama: "dr. Ahmad Fauzi",
    poli: "Umum",
    hariTeks: "Senin - Kamis",
    hariPraktik: [1, 2, 3, 4],
    jam: "08.00 - 13.00 WIB"
  },
  {
    id: "D02",
    nama: "dr. Rina Kartika",
    poli: "Umum",
    hariTeks: "Jumat - Sabtu",
    hariPraktik: [5, 6],
    jam: "08.00 - 12.00 WIB"
  },
  {
    id: "D03",
    nama: "drg. Siti Nurhaliza",
    poli: "Gigi",
    hariTeks: "Senin, Rabu, Jumat",
    hariPraktik: [1, 3, 5],
    jam: "09.00 - 14.00 WIB"
  },
  {
    id: "D04",
    nama: "dr. Dewa Pratama, Sp.A",
    poli: "KIA",
    hariTeks: "Selasa - Kamis",
    hariPraktik: [2, 3, 4],
    jam: "08.30 - 13.00 WIB"
  },
  {
    id: "D05",
    nama: "dr. Larasati Putri, Sp.GK",
    poli: "Gizi",
    hariTeks: "Rabu & Sabtu",
    hariPraktik: [3, 6],
    jam: "09.00 - 13.00 WIB"
  }
];

const namaHariIndonesia = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

// ============================================================
// 2. FUNGSI UTILITAS (Pertemuan 3)
// ============================================================
function dapatkanSapaan() {
  const jam = new Date().getHours();
  if (jam >= 4 && jam < 11) return "Selamat Pagi";
  if (jam >= 11 && jam < 15) return "Selamat Siang";
  if (jam >= 15 && jam < 18) return "Selamat Sore";
  return "Selamat Malam";
}

function hitungUsia(tglLahirStr) {
  const lahir = new Date(tglLahirStr);
  const hariIni = new Date();
  let usia = hariIni.getFullYear() - lahir.getFullYear();
  const selisihBulan = hariIni.getMonth() - lahir.getMonth();
  if (selisihBulan < 0 || (selisihBulan === 0 && hariIni.getDate() < lahir.getDate())) {
    usia--;
  }
  return usia;
}

function buatNomorAntrean(poli) {
  const kode = poli.toUpperCase();
  const nomor = String(Math.floor(Math.random() * 50) + 1).padStart(3, "0");
  return `${kode}-${nomor}`;
}

// Mengecek apakah dokter praktik pada tanggal YYYY-MM-DD tertentu
function cekJadwalDokterPadaTanggal(dokterId, tanggalStr) {
  const dokter = dataDokter.find((d) => d.id === dokterId);
  if (!dokter || !tanggalStr) return { valid: false, pesan: "" };

  // Gunakan pemecahan string YYYY-MM-DD agar tidak terkena pergeseran zona waktu UTC
  const [tahun, bulan, hari] = tanggalStr.split("-").map(Number);
  const objekTanggal = new Date(tahun, bulan - 1, hari);
  const indeksHari = objekTanggal.getDay(); // 0 - 6
  const namaHari = namaHariIndonesia[indeksHari];

  if (!dokter.hariPraktik.includes(indeksHari)) {
    return {
      valid: false,
      pesan: `Pendaftaran tidak valid: Hari ${namaHari}, ${dokter.nama} tidak ada jadwal praktik. Jadwal praktik dokter ini hanya hari ${dokter.hariTeks}.`
    };
  }
  return { valid: true, pesan: "" };
}

// ============================================================
// 3. MANIPULASI DOM HALAMAN DOKTER (Pertemuan 4 & 6)
// ============================================================
function renderDaftarDokter(filterPoli = "Semua") {
  const containerKartu = document.getElementById("container-kartu-dokter");
  const tbodyJadwal = document.getElementById("tbody-jadwal-dokter");
  if (!containerKartu || !tbodyJadwal) return;

  const hasilFilter = filterPoli === "Semua"
    ? dataDokter
    : dataDokter.filter((d) => d.poli === filterPoli);

  containerKartu.innerHTML = "";
  tbodyJadwal.innerHTML = "";

  hasilFilter.forEach((dok) => {
    // Render Kartu
    containerKartu.innerHTML += `
      <div class="col-md-6 col-lg-4">
        <div class="card-klinik p-4 h-100">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <span class="badge badge-poli">Poli ${dok.poli}</span>
            <span class="badge badge-status">Terjadwal</span>
          </div>
          <h3 class="h5 fw-bold mb-1">${dok.nama}</h3>
          <p class="small mb-2" style="color: var(--text-muted);">Hari: <strong>${dok.hariTeks}</strong></p>
          <p class="small mb-3" style="color: var(--text-muted);">Jam: ${dok.jam}</p>
          <a href="pendaftaran.html" class="btn btn-sm btn-tosca w-100">Buat Janji Temu</a>
        </div>
      </div>
    `;

    // Render Baris Tabel
    tbodyJadwal.innerHTML += `
      <tr>
        <td class="fw-semibold">${dok.nama}</td>
        <td>Poli ${dok.poli}</td>
        <td>${dok.hariTeks}</td>
        <td>${dok.jam}</td>
      </tr>
    `;
  });
}

// ============================================================
// 4. INISIALISASI EVENT HANDLER & VALIDASI FORM (Pertemuan 6 & 8)
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  // Event: Dark Mode Toggle (Bonus)
  const btnDark = document.getElementById("btn-darkmode");
  if (btnDark) {
    btnDark.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      btnDark.textContent = document.body.classList.contains("dark-mode") ? "Mode Terang" : "Mode Gelap";
    });
  }

  // Sapaan Otomatis di Beranda
  const elSapaan = document.getElementById("teks-sapaan");
  if (elSapaan) {
    elSapaan.textContent = `${dapatkanSapaan()}, Sahabat Sehat Nusantara!`;
  }

  // Halaman Dokter: Render Awal & Event Filter
  renderDaftarDokter("Semua");
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("btn-tosca");
        b.classList.add("btn-outline-tosca");
      });
      btn.classList.remove("btn-outline-tosca");
      btn.classList.add("btn-tosca");
      renderDaftarDokter(btn.dataset.poli);
    });
  });

  // Event Click: Sembunyikan/Tampilkan Tabel Jadwal
  const btnToggleTabel = document.getElementById("btn-toggle-tabel");
  const wrapperTabel = document.getElementById("wrapper-tabel-jadwal");
  if (btnToggleTabel && wrapperTabel) {
    btnToggleTabel.addEventListener("click", () => {
      wrapperTabel.classList.toggle("d-none");
      btnToggleTabel.textContent = wrapperTabel.classList.contains("d-none")
        ? "Tampilkan Ringkasan Tabel"
        : "Sembunyikan Ringkasan Tabel";
    });
  }

  // Halaman Pendaftaran
  const formPendaftaran = document.getElementById("formPendaftaran");
  if (!formPendaftaran) return;

  const inputTglLahir = document.getElementById("tglLahir");
  const infoUsia = document.getElementById("info-usia");
  const selectPoli = document.getElementById("poliklinik");
  const selectDokter = document.getElementById("dokter");
  const infoJadwalDokter = document.getElementById("info-jadwal-dokter");
  const inputTglKunjungan = document.getElementById("tglKunjungan");
  const inputKeluhan = document.getElementById("keluhan");
  const hitungKarakter = document.getElementById("hitung-karakter");

  // Helper tampilkan/sembunyikan error
  function setError(inputId, errId, pesan) {
    const elInput = inputId ? document.getElementById(inputId) : null;
    const elErr = document.getElementById(errId);
    if (pesan) {
      if (elInput) elInput.classList.add("input-invalid");
      elErr.textContent = `⚠ ${pesan}`;
      elErr.style.display = "block";
      return false;
    } else {
      if (elInput) elInput.classList.remove("input-invalid");
      elErr.textContent = "";
      elErr.style.display = "none";
      return true;
    }
  }

  // Event Change: Hitung Usia Otomatis saat Tanggal Lahir diisi
  inputTglLahir.addEventListener("change", () => {
    if (!inputTglLahir.value) {
      infoUsia.classList.add("d-none");
      return;
    }
    const usia = hitungUsia(inputTglLahir.value);
    if (usia >= 0) {
      infoUsia.textContent = `Usia Pasien: ${usia} tahun`;
      infoUsia.classList.remove("d-none");
    } else {
      infoUsia.classList.add("d-none");
    }
  });

  // Event Change: Ubah Daftar Dokter Otomatis sesuai Poliklinik
  selectPoli.addEventListener("change", () => {
    const poli = selectPoli.value;
    selectDokter.innerHTML = "";
    infoJadwalDokter.textContent = "";
    setError("tglKunjungan", "err-tglKunjungan", "");

    if (!poli) {
      selectDokter.disabled = true;
      selectDokter.innerHTML = `<option value="">-- Pilih Poliklinik Terlebih Dahulu --</option>`;
      return;
    }

    selectDokter.disabled = false;
    selectDokter.innerHTML = `<option value="">-- Pilih Dokter --</option>`;
    const dokterPoli = dataDokter.filter((d) => d.poli === poli);
    dokterPoli.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = `${d.nama} (${d.hariTeks})`;
      selectDokter.appendChild(opt);
    });
  });

  // Validasi Langsung Jadwal Dokter ketika Dokter atau Tanggal Kunjungan berubah
  function validasiHariPraktikLangsung() {
    const dokterId = selectDokter.value;
    const tglVal = inputTglKunjungan.value;

    if (dokterId) {
      const dok = dataDokter.find((d) => d.id === dokterId);
      infoJadwalDokter.textContent = `Jadwal praktik ${dok.nama}: ${dok.hariTeks} (${dok.jam})`;
    } else {
      infoJadwalDokter.textContent = "";
    }

    if (dokterId && tglVal) {
      const cek = cekJadwalDokterPadaTanggal(dokterId, tglVal);
      if (!cek.valid) {
        setError("tglKunjungan", "err-tglKunjungan", cek.pesan);
        return false;
      } else {
        setError("tglKunjungan", "err-tglKunjungan", "");
      }
    }
    return true;
  }

  selectDokter.addEventListener("change", validasiHariPraktikLangsung);
  inputTglKunjungan.addEventListener("change", validasiHariPraktikLangsung);

  // Event Input: Penghitung Karakter Kolom Keluhan
  inputKeluhan.addEventListener("input", () => {
    const panjang = inputKeluhan.value.length;
    hitungKarakter.textContent = `${panjang} / 200 karakter`;
  });

  // Event Submit: Validasi Keseluruhan 11 Kolom (Tabel A.4)
  formPendaftaran.addEventListener("submit", (e) => {
    e.preventDefault();
    let semuaValid = true;

    // 1. Nama lengkap: wajib, hanya huruf dan spasi, minimal 3 karakter
    const nama = document.getElementById("nama").value.trim();
    if (!/^[a-zA-Z\s]{3,}$/.test(nama)) {
      semuaValid = setError("nama", "err-nama", "Nama wajib diisi minimal 3 karakter (hanya huruf dan spasi).");
    } else {
      setError("nama", "err-nama", "");
    }

    // 2. NIK: wajib, tepat 16 digit angka
    const nik = document.getElementById("nik").value.trim();
    if (!/^\d{16}$/.test(nik)) {
      semuaValid = setError("nik", "err-nik", "NIK wajib diisi tepat 16 digit angka.");
    } else {
      setError("nik", "err-nik", "");
    }

    // 3. Tanggal lahir: wajib, tidak boleh di masa depan
    const tglLahir = inputTglLahir.value;
    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0);
    if (!tglLahir) {
      semuaValid = setError("tglLahir", "err-tglLahir", "Tanggal lahir wajib diisi.");
    } else {
      const [thn, bln, hr] = tglLahir.split("-").map(Number);
      const objLahir = new Date(thn, bln - 1, hr);
      if (objLahir > hariIni) {
        semuaValid = setError("tglLahir", "err-tglLahir", "Tanggal lahir tidak boleh di masa depan.");
      } else {
        setError("tglLahir", "err-tglLahir", "");
      }
    }

    // 4. Jenis kelamin: wajib dipilih
    const jkTerpilih = document.querySelector('input[name="jenisKelamin"]:checked');
    if (!jkTerpilih) {
      semuaValid = setError(null, "err-jk", "Silakan pilih jenis kelamin.");
    } else {
      setError(null, "err-jk", "");
    }

    // 5. Nomor HP: wajib, diawali 08 atau 62, panjang 10-14 digit
    const noHp = document.getElementById("noHp").value.trim();
    if (!/^(08|62)\d{8,12}$/.test(noHp)) {
      semuaValid = setError("noHp", "err-noHp", "Nomor HP wajib diawali 08 atau 62 dengan panjang 10–14 digit.");
    } else {
      setError("noHp", "err-noHp", "");
    }

    // 6. Email: opsional; jika diisi harus format email benar
    const email = document.getElementById("email").value.trim();
    if (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      semuaValid = setError("email", "err-email", "Format alamat email tidak valid.");
    } else {
      setError("email", "err-email", "");
    }

    // 7. Poliklinik: wajib dipilih
    const poli = selectPoli.value;
    if (!poli) {
      semuaValid = setError("poliklinik", "err-poli", "Silakan pilih poliklinik tujuan.");
    } else {
      setError("poliklinik", "err-poli", "");
    }

    // 8. Dokter: wajib dipilih
    const dokterId = selectDokter.value;
    if (!dokterId) {
      semuaValid = setError("dokter", "err-dokter", "Silakan pilih dokter pemeriksa.");
    } else {
      setError("dokter", "err-dokter", "");
    }

    // 9. Tanggal kunjungan: hari ini s.d. +14 hari DAN sesuai hari praktik dokter
    const tglKunjungan = inputTglKunjungan.value;
    if (!tglKunjungan) {
      semuaValid = setError("tglKunjungan", "err-tglKunjungan", "Tanggal kunjungan wajib diisi.");
    } else {
      const [thnK, blnK, hrK] = tglKunjungan.split("-").map(Number);
      const objKunjungan = new Date(thnK, blnK - 1, hrK);
      const batasMax = new Date(hariIni);
      batasMax.setDate(hariIni.getDate() + 14);

      if (objKunjungan < hariIni || objKunjungan > batasMax) {
        semuaValid = setError("tglKunjungan", "err-tglKunjungan", "Tanggal kunjungan harus antara hari ini hingga maksimal 14 hari ke depan.");
      } else if (dokterId) {
        const cekJadwal = cekJadwalDokterPadaTanggal(dokterId, tglKunjungan);
        if (!cekJadwal.valid) {
          semuaValid = setError("tglKunjungan", "err-tglKunjungan", cekJadwal.pesan);
        } else {
          setError("tglKunjungan", "err-tglKunjungan", "");
        }
      }
    }

    // 10. Keluhan: wajib, 10-200 karakter
    const keluhan = inputKeluhan.value.trim();
    if (keluhan.length < 10 || keluhan.length > 200) {
      semuaValid = setError("keluhan", "err-keluhan", "Keluhan wajib diisi minimal 10 karakter dan maksimal 200 karakter.");
    } else {
      setError("keluhan", "err-keluhan", "");
    }

    // 11. Persetujuan data: wajib dicentang
    const setuju = document.getElementById("persetujuan").checked;
    if (!setuju) {
      semuaValid = setError("persetujuan", "err-persetujuan", "Anda wajib menyetujui pernyataan perlindungan data pasien.");
    } else {
      setError("persetujuan", "err-persetujuan", "");
    }

    // Jika semua valid, tampilkan Modal Ringkasan
    if (semuaValid) {
      const dokterObj = dataDokter.find((d) => d.id === dokterId);
      const nomorAntrean = buatNomorAntrean(poli);
      const usiaAkhir = hitungUsia(tglLahir);

      document.getElementById("modal-antrean").textContent = nomorAntrean;
      document.getElementById("modal-nama").textContent = nama;
      document.getElementById("modal-usia").textContent = `${usiaAkhir} tahun`;
      document.getElementById("modal-poli").textContent = `Poliklinik ${poli}`;
      document.getElementById("modal-dokter").textContent = dokterObj.nama;
      document.getElementById("modal-tanggal").textContent = `${tglKunjungan} (${dokterObj.jam})`;

      const modal = new bootstrap.Modal(document.getElementById("modalRingkasan"));
      modal.show();
    }
  });
});