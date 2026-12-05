
const kuliner = [
    {
        id: 1,
        nama: "Warung Nasi Bu Sari",
        lokasi: "Salatiga",
        jenis: "Makanan Berat",
        harga: 12000,
        rentang: "Rp10.000 - Rp18.000",
        rating: 4.8,
        gambar: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
        deskripsi: "Menyediakan berbagai menu makanan rumahan dengan lauk yang beragam. Cocok untuk makan siang."
    },
    {
        id: 2,
        nama: "Bakso Pak Darto",
        lokasi: "Salatiga",
        jenis: "Makanan Berat",
        harga: 18000,
        rentang: "Rp15.000 - Rp25.000",
        rating: 4.7,
        gambar: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
        deskripsi: "Bakso dengan kuah gurih dan pilihan mi yang cocok dinikmati bersama keluarga."
    },
    {
        id: 3,
        nama: "Pisang Cokelat Lumer",
        lokasi: "Pati",
        jenis: "Jajanan",
        harga: 12000,
        rentang: "Rp8.000 - Rp15.000",
        rating: 4.6,
        gambar: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600",
        deskripsi: "Jajanan pisang dengan cokelat lumer dan rasa manis yang nikmat."
    },
    {
        id: 4,
        nama: "Kedai Es Kopi Nusa",
        lokasi: "Semarang",
        jenis: "Minuman",
        harga: 22000,
        rentang: "Rp15.000 - Rp28.000",
        rating: 4.9,
        gambar: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
        deskripsi: "Menyediakan kopi susu dan berbagai minuman kekinian dengan pilihan rasa."
    },
    {
        id: 5,
        nama: "Dapur Mie Jawa",
        lokasi: "Pati",
        jenis: "Makanan Berat",
        harga: 16000,
        rentang: "Rp12.000 - Rp25.000",
        rating: 4.5,
        gambar: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
        deskripsi: "Menyediakan mi Jawa dengan bumbu khas dan cita rasa tradisional."
    },
    {
        id: 6,
        nama: "Puding Ceria",
        lokasi: "Semarang",
        jenis: "Dessert",
        harga: 32000,
        rentang: "Rp25.000 - Rp40.000",
        rating: 4.7,
        gambar: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600",
        deskripsi: "Aneka puding dan dessert dengan berbagai pilihan topping."
    },
    {
        id: 7,
        nama: "Tahu Walik Mbak Lina",
        lokasi: "Salatiga",
        jenis: "Jajanan",
        harga: 10000,
        rentang: "Rp8.000 - Rp15.000",
        rating: 4.6,
        gambar: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
        deskripsi: "Tahu walik renyah dengan pilihan sambal pedas dan original."
    },
    {
        id: 8,
        nama: "Jus Buah Segar",
        lokasi: "Pati",
        jenis: "Minuman",
        harga: 13000,
        rentang: "Rp8.000 - Rp15.000",
        rating: 4.5,
        gambar: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
        deskripsi: "Berbagai jus buah segar yang dibuat ketika dipesan."
    },
    {
        id: 9,
        nama: "Roti Bakar Sudut Kota",
        lokasi: "Salatiga",
        jenis: "Dessert",
        harga: 35000,
        rentang: "Rp25.000 - Rp40.000",
        rating: 4.8,
        gambar: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600",
        deskripsi: "Roti bakar dengan berbagai pilihan topping manis dan gurih."
    },
    {
         id: 10,
        nama: "Nasi Goreng Mas Dimas",
        lokasi: "Semarang",
        jenis: "Makanan Berat",
        harga: 15000,
        rentang: "Rp10.000 - Rp20.000",
        rating: 4.9,
        gambar: "nasi goreng.jpg",
        deskripsi: "Nasi goreng josjis, enak, gurih, mantep, menggoda selera."
    },
    {
        id: 11,
        nama: "Sate Babi Aboy",
        lokasi: "Salatiga",
        jenis: "Makanan Berat",
        harga: 25000,
        rentang: "Rp20.000 - Rp30.000",
        rating: 4.5,
        gambar: "satebabi.jpg",
        deskripsi: "Sate Babi daging yang lembut, juicy, haram dikit gak ngaruh."
    },
    {
        id: 12,
        nama: "Rica-rica Nyambek Bang Din",
        lokasi: "Pati",
        jenis: "Makanan Berat",
        harga: 15000,
        rentang: "Rp15.000 - Rp30.000",
        rating: 4.4,
        gambar: "ricarica.jpg",
        deskripsi: "Rica-rica nyambek empuk, gurih, mantappp, cocok buat tambul."

    },
    {
        id: 13,
        nama: "Swike Bro Bolet",
        lokasi: "Pati",
        jenis: "Makanan Berat",
        harga: 25000,
        rentang: "Rp20.000 - Rp30.000",
        rating: 4.9,
        gambar: "swike.jpg",
        deskripsi: "Swike Bro Bolet empuk, lembut, kenyal, nyenengin."
    },
    {
        id: 14,
        nama: "Mie Ayam Mas Gondrong",
        lokasi: "Semarang",
        jenis: "Makanan Berat",
        harga: 10000,
        rentang: "Rp10.000 - Rp20.000",
        rating: 4.6,
        gambar: "mieayam.jpg",
        deskripsi: "Mie Ayam lezat dan bergizi."
    },
    {
        id: 15,
        nama: "Ikan Bakar Tiara Iblis",
        lokasi: "Semarang",
        jenis: "Makanan Berat",
        harga: 25000,
        rentang: "Rp20.000 - Rp40.000",
        rating: 4.8,
        gambar: "ikanbakar.jpg",
        deskripsi: "Ikan Bakar daging lembut, ikan impor dari jepang, manis dan gurih."
    },
    {
        id: 16,
        nama: "Dimsum Supri",
        lokasi: "Semarang",
        jenis: "Jajanan",
        harga: 3000,
        rentang: "Rp3.000 - Rp10.000",
        rating: 4.2,
        gambar: "dimsum.jpg",
        deskripsi: "Dimsum enak, kualitas china, harga indonesia."
    },
     {
        id: 17,
        nama: "Piscok Dian",
        lokasi: "Semarang",
        jenis: "Jajanan",
        harga: 10000,
        rentang: "Rp10.000 - Rp15.000",
        rating: 4.8,
        gambar: "piscok.jpg",
        deskripsi: "Piscok coklat lumer, pisang raja, kualitas Premium."
    },
    {
        id: 18,
        nama: "Kukusan Zikran, Dio, dan Bolet",
        lokasi: "Semarang",
        jenis: "Jajanan",
        harga: 2000,
        rentang: "Rp2.000 - Rp5.000",
        rating: 4.7,
        gambar: "kukusan.jpg",
        deskripsi: "Kukusan sehat, buat diet, rendah kalori, dan seret."
    },
    {
        id: 19,
        nama: "Croissant Pati",
        lokasi: "Pati",
        jenis: "Jajanan",
        harga: 2000,
        rentang: "Rp2.000 - Rp5.000",
        rating: 5.0,
        gambar: "croissant.jpg",
        deskripsi: "Jajanan enak asal pati, pernah dimakan Koko Seto."
    },
    {
        id: 20,
        nama: "Otak-otak Mba Davina",
        lokasi: "Pati",
        jenis: "Jajanan",
        harga: 1000,
        rentang: "Rp1.000 - Rp2.000",
        rating: 4.8,
        gambar: "otakotak.jpg",
        deskripsi: "Murah, enak, berkualitas eropa, Prabowo pernah makan disini."
    },
    {
        id: 21,
        nama: "Cilor Mba Anya geraldine",
        lokasi: "Salatiga",
        jenis: "Jajanan",
        harga: 1000,
        rentang: "Rp1.000 - Rp5.000",
        rating: 4.1,
        gambar: "cilor.jpg",
        deskripsi: "Cilor enak, lembut, dan nggak alot kayak sebelah."
    },
    {
        id: 22,
        nama: "Batagor Tante Amanda zahra",
        lokasi: "Salatiga",
        jenis: "Jajanan",
        harga: 5000,
        rentang: "Rp5.000 - Rp15.000",
        rating: 4.1,
        gambar: "batagor.jpg",
        deskripsi: "Sambal kacang yang josjis, rasa yang gak pernah hilang."
    },
    {
        id: 23,
        nama: "Es Teh Desa",
        lokasi: "Salatiga",
        jenis: "Minuman",
        harga: 2500,
        rentang: "Rp2.500 - Rp15.000",
        rating: 4.9,
        gambar: "es teh.jpg",
        deskripsi: "Minuman yang cocok dikala waktu panas."
    },
    {
        id: 24,
        nama: "Es Teler Mas Zaidan",
        lokasi: "Salatiga",
        jenis: "Minuman",
        harga: 5000,
        rentang: "Rp5.000 - Rp10.000",
        rating: 4.6,
        gambar: "esteler.jpg",
        deskripsi: "Seger bikin nagih banyak varian dan banyak toping."
    },
    {
        id: 25,
        nama: "Jus Buah Pulutan",
        lokasi: "Salatiga",
        jenis: "Minuman",
        harga: 5000,
        rentang: "Rp5.000 - Rp10.000",
        rating: 4.9,
        gambar: "jusbuah.jpg",
        deskripsi: "Menggunakan buah yang brkulitas dan segar saat diminum."
    },
    {
        id: 26,
        nama: "Jamu Bu Tutik",
        lokasi: "Pati",
        jenis: "Minuman",
        harga: 3000,
        rentang: "Rp3.000 - Rp5.000",
        rating: 4.7,
        gambar: "jamu.jpg",
        deskripsi: "Dapat menyehatkan badan dan menguatkan badan."
    },
    {
        id: 27,
        nama: "Kopi Susu Gula Aren Pati",
        lokasi: "Pati",
        jenis: "Minuman",
        harga: 15000,
        rentang: "Rp15.000 - Rp25.000",
        rating: 4.8,
        gambar: "kopsu.jpg",
        deskripsi: "Minuman yang cocok saat anda lagi galau."
    },
    {
        id: 28,
        nama: "Kulkas Babe Semarang",
        lokasi: "Semarang",
        jenis: "Minuman",
        harga: 20000,
        rentang: "Rp20.000 - Rp40.000",
        rating: 5.0,
        gambar: "kulkas.jpg",
        deskripsi: "Menyediakan minuman untuk menemani anda disaat galau."
    },
    {
        id: 29,
        nama: "Outlet Kopi 23",
        lokasi: "Semarang",
        jenis: "Minuman",
        harga: 15000,
        rentang: "Rp15.000 - Rp25.000",
        rating: 4.8,
        gambar: "outlet.jpg",
        deskripsi: "Kopi yang enak murah dan ramah dikantong."
    },
    {
        id: 30,
        nama: "Churos Bu Gita Asolole",
        lokasi: "Semarang",
        jenis: "Dessert",
        harga: 10000,
        rentang: "Rp10.000 - Rp20.000",
        rating: 4.8,
        gambar: "churos.jpg",
        deskripsi: "Rasa yang manais dan ramah dikantong."
    },
    {
        id: 31,
        nama: "Crepes Cece Giyanti",
        lokasi: "Pati",
        jenis: "Dessert",
        harga: 5000,
        rentang: "Rp5.000 - Rp20.000",
        rating: 4.9,
        gambar: "crepes.jpg",
        deskripsi: "Adonan tepung tipis atau tebal yang dipanggang di atas wajan datar, disajikan dengan sirup mapel, madu, es krim, atau potongan buah."
    },
    {
        id: 32,
        nama: "Es Krim Full Topping",
        lokasi: "Semarang",
        jenis: "Dessert",
        harga: 8000,
        rentang: "Rp8.000 - Rp20.000",
        rating: 4.9,
        gambar: "eskrim.jpg",
        deskripsi: "Es Krim yang memiliki banyak varian dan enak pastinya."
    },
    {
        id: 33,
        nama: "Brownies Coklat Josjis",
        lokasi: "Salatiga",
        jenis: "Dessert",
        harga: 5000,
        rentang: "Rp5.000 - Rp15.000",
        rating: 4.8,
        gambar: "brownies.jpg",
        deskripsi: "Lembut saat dimakan dan lumer saat dimulut."
    },
    {
        id: 34,
        nama: "Kue Tiramisu Koko Seto",
        lokasi: "Salatiga",
        jenis: "Dessert",
        harga: 12000,
        rentang: "Rp12.000 - Rp30.000",
        rating: 4.5,
        gambar: "tiramisu.jpg",
        deskripsi: "Kue yang cocok untuk menemani pagi anda."
    },
    {
        id: 35,
        nama: "Cheesecake Koko Joko",
        lokasi: "Pati",
        jenis: "Dessert",
        harga: 15000,
        rentang: "Rp15.000 - Rp30.000",
        rating: 4.7,
        gambar: "cheesecake.jpg",
        deskripsi: "Kue yang lembut dan keju yang josjis."
    },
    {
        id: 36,
        nama: "Macaron Koko Supri",
        lokasi: "Pati",
        jenis: "Dessert",
        harga: 20000,
        rentang: "Rp20.000 - Rp40.000",
        rating: 4.8,
        gambar: "macaron.jpg",
        deskripsi: "Kue kering khas Prancis berbentuk bulat kecil yang renyah di luar, lembut di dalam, dan diisi krim atau selai di bagian tengahnya."
    },
    
];

// Mengambil ulasan dari penyimpanan browser
let reviews = JSON.parse(localStorage.getItem("reviewsRasaLokal")) || [];

// Menghitung rating termasuk ulasan pengguna
function hitungRating(item) {
    const data = reviews.filter(r => r.id === item.id);

    if (data.length === 0) {
        return item.rating;
    }

    const total = item.rating + data.reduce((sum, r) => sum + r.rating, 0);

    return (total / (data.length + 1)).toFixed(1);
}

// Menampilkan daftar kuliner
function renderKuliner() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const lokasi = document.getElementById("lokasiFilter").value;
    const jenis = document.getElementById("jenisFilter").value;
    const harga = document.getElementById("hargaFilter").value;
    const rating = document.getElementById("ratingFilter").value;

    const hasil = kuliner.filter(item => {

        const cocokNama = item.nama.toLowerCase().includes(keyword) ||
                          item.lokasi.toLowerCase().includes(keyword) ||
                          item.jenis.toLowerCase().includes(keyword);

        const cocokLokasi = !lokasi || item.lokasi === lokasi;

        const cocokJenis = !jenis || item.jenis === jenis;

        let cocokHarga = true;

        if (harga === "murah") {
            cocokHarga = item.harga < 15000;
        } else if (harga === "sedang") {
            cocokHarga = item.harga >= 15000 && item.harga <= 30000;
        } else if (harga === "mahal") {
            cocokHarga = item.harga > 30000;
        }

        const cocokRating = !rating ||
            Number(hitungRating(item)) >= Number(rating);

        return cocokNama && cocokLokasi && cocokJenis &&
               cocokHarga && cocokRating;
    });

    const list = document.getElementById("kulinerList");

    document.getElementById("jumlahHasil").textContent =
        hasil.length + " kuliner ditemukan";

    if (hasil.length === 0) {
        list.innerHTML = `
            <div class="empty">
                <h3>Kuliner tidak ditemukan</h3>
                <p>Coba gunakan kata kunci atau filter lainnya.</p>
            </div>
        `;
        return;
    }

    list.innerHTML = hasil.map(item => `
        <div class="kuliner-card">

            <img src="${item.gambar}" alt="${item.nama}"
                 onerror="this.src='https://placehold.co/600x400?text=Kuliner'">

            <div class="card-content">

                <span class="category">${item.jenis}</span>

                <h3>${item.nama}</h3>

                <div class="card-info">
                    📍 ${item.lokasi}<br>
                    <span class="rating">
                        ★ ${hitungRating(item)} / 5
                    </span><br>
                    💬 ${reviews.filter(r => r.id === item.id).length} ulasan
                </div>

                <div class="price">${item.rentang}</div>

                <button class="detail-btn"
                    onclick="lihatDetail(${item.id})">
                    Lihat Detail
                </button>

            </div>
        </div>
    `).join("");
}

// Menampilkan detail usaha kuliner
function lihatDetail(id) {
    const item = kuliner.find(k => k.id === id);

    const ulasanItem = reviews.filter(r => r.id === id);

    document.getElementById("detailContent").innerHTML = `
        <h2>${item.nama}</h2>

        <img src="${item.gambar}" alt="${item.nama}">

        <p>📍 Lokasi: ${item.lokasi}</p>
        <p>🍜 Jenis: ${item.jenis}</p>
        <p>💰 Kisaran harga: ${item.rentang}</p>
        <p>⭐ Rating: ${hitungRating(item)} / 5</p>

        <h3>Deskripsi Usaha</h3>
        <p>${item.deskripsi}</p>

        <h3>Ulasan Pelanggan</h3>

        ${
            ulasanItem.length > 0
            ? ulasanItem.map(r => `
                <div class="review-item">
                    <strong>${r.nama}</strong>
                    <p>⭐ ${r.rating} / 5</p>
                    <p>${r.komentar}</p>
                </div>
            `).join("")
            : "<p>Belum ada ulasan dari pengguna.</p>"
        }
    `;

    document.getElementById("detailModal").classList.add("active");
}

// Menutup detail
function tutupDetail() {
    document.getElementById("detailModal").classList.remove("active");
}

// Mengatur pilihan UMKM pada formulir ulasan
function isiPilihanKuliner() {
    const select = document.getElementById("pilihKuliner");

    select.innerHTML = `
        <option value="">Pilih usaha kuliner</option>
        ${kuliner.map(item => `
            <option value="${item.id}">${item.nama}</option>
        `).join("")}
    `;
}

// Mengirim ulasan pelanggan
document.getElementById("reviewForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("namaReviewer").value.trim();
    const id = Number(document.getElementById("pilihKuliner").value);
    const rating = Number(document.getElementById("nilaiRating").value);
    const komentar = document.getElementById("isiUlasan").value.trim();

    if (!nama || !id || !rating || !komentar) {
        alert("Mohon lengkapi semua data!");
        return;
    }

    reviews.push({
        nama: nama,
        id: id,
        rating: rating,
        komentar: komentar
    });

    localStorage.setItem("reviewsRasaLokal", JSON.stringify(reviews));

    document.getElementById("reviewMessage").textContent =
        "Terima kasih! Ulasan kamu berhasil ditambahkan.";

    this.reset();

    renderKuliner();
    tampilkanUlasan();
});

// Menampilkan ulasan terbaru
function tampilkanUlasan() {
    const list = document.getElementById("reviewList");

    if (reviews.length === 0) {
        list.innerHTML = "<p>Belum ada ulasan pelanggan.</p>";
        return;
    }

    list.innerHTML = [...reviews].reverse().map(r => {
        const tempat = kuliner.find(k => k.id === r.id);

        return `
            <div class="review-item">
                <strong>${r.nama}</strong>
                <p>📍 ${tempat ? tempat.nama : "UMKM"}</p>
                <span class="rating">★ ${r.rating} / 5</span>
                <p>${r.komentar}</p>
            </div>
        `;
    }).join("");
}

// Reset semua filter
function resetFilter() {
    document.getElementById("searchInput").value = "";
    document.getElementById("lokasiFilter").value = "";
    document.getElementById("jenisFilter").value = "";
    document.getElementById("hargaFilter").value = "";
    document.getElementById("ratingFilter").value = "";

    renderKuliner();
}

// Event pencarian dan filter
document.getElementById("searchInput")
    .addEventListener("input", renderKuliner);

document.getElementById("lokasiFilter")
    .addEventListener("change", renderKuliner);

document.getElementById("jenisFilter")
    .addEventListener("change", renderKuliner);

document.getElementById("hargaFilter")
    .addEventListener("change", renderKuliner);

document.getElementById("ratingFilter")
    .addEventListener("change", renderKuliner);

// Menjalankan website
isiPilihanKuliner();
renderKuliner();
tampilkanUlasan();
