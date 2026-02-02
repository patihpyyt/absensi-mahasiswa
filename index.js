    function prosesLogin() {
                // ni ngambik input dari form
                const uInput = document.getElementById('user').value.trim().toUpperCase();
                const pInput = document.getElementById('pass').value.trim();

                // untuk nge cek input e cocok kek dataAdmin yang ade di data.js
                if (uInput === dataAdmin.username && pInput === dataAdmin.password) {
            
                // Kalo bener, simpen tanda login Admin e di memori
                    localStorage.setItem("statusLogin", "admin");
                    localStorage.setItem("userAktif", "Administrator TRPL");
            
                // ni biar langsung ngarah ke dashboard
                    window.location.href = "dashboard.html";
            
                 } 
            
                else {
                // ne kalo salah
                    alert("Maaf, Username atau Password Admin salah! Khusus Admin yang bisa masuk.");
                }
             }