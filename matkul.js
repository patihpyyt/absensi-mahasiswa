 /**
         * Fungsi renderMatkul()
         * untuk mindahin data dari 'data.js' ke tabel HTML di atas.
         */
        function renderMatkul() {
            // untuk nyari elemen tabel dari id 'tabelMatkul'
            const tbody = document.getElementById('tabelMatkul');
            
            // untuk ngosongkn isi e biar data dak nambah terus pas di-refresh
            tbody.innerHTML = ""; 

            /**
             * ForEach ne art e "tiap data matkul yang ade, tolong gawe n..."
             * m  tu data matakuliah e (id, name, dosen)
             * index tu nomor urut e (misal mulai dari 0)
             */
            listMatkul.forEach((m, index) => {
                // Tambahkan baris baru ke dalam tabel secara otomatis
                tbody.innerHTML += `
                    <tr>
                        <td>${index + 1}</td>
                        
                        <td style="font-weight: bold; color: #003366;">${m.id.toUpperCase()}</td>
                        
                        <td style="text-align: left; padding-left: 30px;">${m.nama}</td>
                        
                        <td>${m.dosen}</td>
                    </tr>
                `;
            });
        }

        /**
         * Perintah ne arti e: "Pas halaman lah selesai loading,
         * langsung jalankan fungsi renderMatkul di atas tadi."
         */
        window.onload = renderMatkul;