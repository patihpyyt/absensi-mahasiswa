// 1. untuk nge cek Login Admin 
    if (localStorage.getItem("statusLogin") !== "admin") {
        alert("Silahkan login terlebih dahulu ya! Jangan nembak langsung.");
        window.location.href = "index.html"; 
    }

    const mSelect = document.getElementById('selMatkul');
    const tbody = document.getElementById('listSiswa');

    // ni tuk nampilken daftar matkul di dropdown
    listMatkul.forEach(m => mSelect.innerHTML += `<option value="${m.id}">${m.nama}</option>`);

    // 3. ni untuk nampilkan semua nama mahasiswa di tabel
    dataSiswa.forEach((s, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${i+1}</td>
                <td class="nama-link" onclick="keProfil('${s.nim}')">${s.nama}</td>
                <td>${s.nim}</td>
                <td>
                    <button class="btn-absen" onclick="gasAbsen('${s.nim}', 'Masuk', this)">Masuk</button>
                    <button class="btn-absen" onclick="gasAbsen('${s.nim}', 'Izin', this)">Izin</button>
                    <button class="btn-absen" onclick="gasAbsen('${s.nim}', 'Sakit', this)">Sakit</button>
                    <button class="btn-absen" onclick="gasAbsen('${s.nim}', 'Alpa', this)">Alpa</button>
                </td>
            </tr>`;
    });

    /**
     * Fungsi ne dipanggil pas di klik tombol absen e (Masuk/Izin/Sakit/Alpa)
     */
    function gasAbsen(nim, st, btn) {
        const matkulId = mSelect.value;
        
        // Ambik data absen dari memori
        let db = JSON.parse(localStorage.getItem("db_absen_trpl")) || {};

        // tuk nyimpen status baru e
        if (!db[nim]) db[nim] = {};
        db[nim][matkulId] = st;

        // ni tuk masukken balik ke memori browser
        localStorage.setItem("db_absen_trpl", JSON.stringify(db));

        // --- BAGIAN NE BIAR TOMBOL BERUBAH WARNE ---
        // Cari semua tombol di baris tu, hapus class 'aktif' e
        const barisTombol = btn.parentElement.querySelectorAll('.btn-absen');
        barisTombol.forEach(b => b.classList.remove('aktif'));
        
        // Kasih class 'aktif' cuma di tombol yang di klik tadi
        btn.classList.add('aktif');

        // Update angka statistik di kotak atas
        hitungRekap();
        
        console.log(`Sip! ${nim} lah diabsen ${st}`);
    }

    /**
     * Ni fungsi biar angka di kotak Statistik te-update otomatis
     */
    function hitungRekap() {
        const matkulId = mSelect.value;
        const db = JSON.parse(localStorage.getItem("db_absen_trpl")) || {};
        
        let rekap = { Masuk: 0, Izin: 0, Sakit: 0, Alpa: 0 };

        Object.keys(db).forEach(nim => {
            const status = db[nim][matkulId];
            if (status && rekap[status] !== undefined) {
                rekap[status]++;
            }
        });

        // Masukkn angka hasil hitungan e ke HTML
        document.getElementById('countMasuk').innerText = rekap.Masuk;
        document.getElementById('countIzin').innerText = rekap.Izin;
        document.getElementById('countSakit').innerText = rekap.Sakit;
        document.getElementById('countAlpa').innerText = rekap.Alpa;
    }

    /** 
        ni fungsi pas ganti matkul, tombol yang lah diklik tetep warna biru
     */
    function updateTampilanTombol() {
        const matkulId = mSelect.value;
        const db = JSON.parse(localStorage.getItem("db_absen_trpl")) || {};
        const barisTabel = document.querySelectorAll('#listSiswa tr');

        barisTabel.forEach(tr => {
            const nim = tr.cells[2].innerText; 
            const tombols = tr.querySelectorAll('.btn-absen');
            
            // Bersihkan dulu warna aktif e
            tombols.forEach(b => b.classList.remove('aktif'));

            // Kalo ade data absen, nyalakan warna tombol yang pas
            if (db[nim] && db[nim][matkulId]) {
                const statusSimpanan = db[nim][matkulId];
                tombols.forEach(b => {
                    if (b.innerText === statusSimpanan) {
                        b.classList.add('aktif');
                    }
                });
            }
        });
    }

    // ni tuk event pas ganti matkul: Biar Update warno tombol & update angko rekap
    mSelect.addEventListener('change', () => {
        updateTampilanTombol();
        hitungRekap();
    });

    // Pas halaman baru dibuka: Jalankan semua pengecekan
    window.onload = function() {
        updateTampilanTombol();
        hitungRekap();
    };

    // Fungsi pindah ke profil e
    function keProfil(nim) {
        localStorage.setItem("targetNim", nim);
        window.location.href = "profil.html";
    }