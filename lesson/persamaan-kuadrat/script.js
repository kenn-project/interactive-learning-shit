// i don't understand all this
// kinda feel bad actually
// blind vibe coder
// what is this school actually want
// programmer? developer? or a vibe coder

// const canvas = document.getElementById("grafikKuadrat")
// const contex = canvas.getContext("2d")

// const sliderA = document.getElementById("sliderA")
// const sliderB = document.getElementById("sliderB")
// const sliderC = document.getElementById("sliderC")

// const valA = document.getElementById('valA');
// const valB = document.getElementById('valB');
// const valC = document.getElementById('valC');
// const infoBox = document.getElementById('infoBox');



// // Canvas berukuran 400x400 px -> titik tengah (0,0) ada di (200, 200)
// const centerX = canvas.width / 2;
// const centerY = canvas.height / 2;
// const skala = 25; // 1 satuan di grafik = 25 piksel




// Ambil elemen HTML misi
// const missionBadge = document.getElementById('missionBadge');
// const missionStatus = document.getElementById('missionStatus');
// const missionText = document.getElementById('missionText');

// const progressBar = document.getElementById('progressBar');
// const slideCounter = document.getElementById('slideCounter');
// const prevBtn = document.getElementById('prevBtn');
// const nextBtn = document.getElementById('nextBtn');

// let currentLevel = 0;
// let slideSekarang = 1;
// const totalSlide = 6;












let semuaKursus = []

// what it does? ambil data kursus
// how's the i/o flow? saat fungsi dipanggil. js fetch ke .json. ubah ke objek js. simpan ke variabeel lokal.
async function muatKursus() {
    try {
        const response = await fetch("../../assets/course/persamaan-kuadrat.json")
        if (!response.ok) {
            throw new Error(`Gagal memuat JSON (Status: ${response.status}`);
        }
        semuaKursus = await response.json()
        console.log('Data kursus berhasil dimuat:', semuaKursus);
        renderRoadmap()

    } catch (error) {
        console.error('Error:', error);
    }
}

function renderRoadmap() {
    const roadmapContainer = document.getElementById("roadmapContainer")
    roadmapContainer.innerHTML = ""

    semuaKursus.forEach((kursus, index) => {
        const isLocked = kursus.defaultStatus === "locked"

        // Buat pembungkus tiap node (tombol bulat + judul)
        const node = document.createElement('div');
        node.className = 'd-flex flex-column align-items-center';

        // Buat tombol bulat ala Duolingo
        const btn = document.createElement('button');
        btn.className = `btn rounded-circle fw-bold shadow-sm d-flex align-items-center justify-content-center ${
            isLocked ? 'btn-secondary' : 'btn-primary'
        }`;

        btn.style.width = '72px';
        btn.style.height = '72px';
        btn.style.fontSize = '1.25rem';
        btn.disabled = isLocked;
        btn.textContent = isLocked ? '🔒' : index + 1;

        // Nanti pas diklik akan membuka slide kursus tersebut
        btn.addEventListener('click', () => {
            console.log('Buka kursus:', kursus.id);
        });

        // Label judul kursus di bawah tombol
        const label = document.createElement('span');
        label.className = `mt-2 fw-semibold small ${isLocked ? 'text-muted' : 'text-dark'}`;
        label.textContent = kursus.title;

        node.appendChild(btn);
        node.appendChild(label);
        roadmapContainer.appendChild(node);
    })
}

muatKursus()
































// Fungsi utama untuk menggambar ulang semuanya
// what it does? gambar grafik, grid, sumbu dan parabola
// how is the i/o flow? ambil input slider, panggil fungsi gambarGridDanSumbu, 
// function gambarGrafik() {
//     // Ambil nilai terbaru dari slider (ubah dari teks ke angka desimal)
//     const a = parseFloat(sliderA.value);
//     const b = parseFloat(sliderB.value);
//     const c = parseFloat(sliderC.value);

//     // Update teks badge angka di sebelah label slider
//     valA.textContent = a;
//     valB.textContent = b;
//     valC.textContent = c;

//     // Bersihkan seluruh canvas sebelum menggambar ulang
//     contex.clearRect(0, 0, canvas.width, canvas.height);

//     // Panggil fungsi-fungsi pembantu
//     gambarGridDanSumbu();
//     gambarParabola(a, b, c);
//     updateInfoBox(a, b, c);
//     cekMisi(a, b, c);
// }


// // Fungsi untuk menggambar kotak grid dan garis sumbu X / Y
// // what it does?
// // how is the i/o flow?
// function gambarGridDanSumbu() {
//     // Gambar garis kotak-kotak tipis (grid)
//     contex.strokeStyle = '#e9ecef';
//     contex.lineWidth = 1;

//     for (let x = centerX % skala; x <= canvas.width; x += skala) {
//         contex.beginPath();
//         contex.moveTo(x, 0);
//         contex.lineTo(x, canvas.height);
//         contex.stroke();
//     }
//     for (let y = centerY % skala; y <= canvas.height; y += skala) {
//         contex.beginPath();
//         contex.moveTo(0, y);
//         contex.lineTo(canvas.width, y);
//         contex.stroke();
//     }

//     // Gambar sumbu X dan Y utama (warna gelap)
//     contex.strokeStyle = '#343a40';
//     contex.lineWidth = 2;

//     // Sumbu X (horizontal)
//     contex.beginPath();
//     contex.moveTo(0, centerY);
//     contex.lineTo(canvas.width, centerY);
//     contex.stroke();

//     // Sumbu Y (vertikal)
//     contex.beginPath();
//     contex.moveTo(centerX, 0);
//     contex.lineTo(centerX, canvas.height);
//     contex.stroke();
// }


// // Fungsi untuk menggambar kurva y = ax^2 + bx + c
// // what it does?
// // how is the i/o flow?
// function gambarParabola(a, b, c) {
//     contex.strokeStyle = '#0d6efd'; // Biru Bootstrap
//     contex.lineWidth = 3;
//     contex.beginPath();

//     // Looping setiap piksel dari ujung kiri (0) sampai ujung kanan (400)
//     for (let px = 0; px <= canvas.width; px++) {
//         // Konversi posisi piksel ke nilai x matematika
//         const x = (px - centerX) / skala;

//         // Hitung nilai y menggunakan rumus persamaan kuadrat
//         const y = a * x * x + b * x + c;

//         // Konversi balik nilai y matematika ke posisi piksel canvas
//         // (Tanda MINUS karena di canvas, arah Y ke bawah itu makin besar)
//         const py = centerY - (y * skala);

//         if (px === 0) {
//             contex.moveTo(px, py);
//         } else {
//             contex.lineTo(px, py);
//         }
//     }
//     contex.stroke();
// }


// // Fungsi untuk mengubah teks penjelasan di kotak bawah
// // what it does?
// // how is the i/o flow?
// function updateInfoBox(a, b, c) {
//     if (a > 0) {
//         infoBox.className = 'alert alert-info mt-3 mb-0';
//         infoBox.textContent = `Karena a > 0 (${a}), parabola terbuka ke atas. Titik potong sumbu Y di (0, ${c}).`;
//     } else if (a < 0) {
//         infoBox.className = 'alert alert-warning mt-3 mb-0';
//         infoBox.textContent = `Karena a < 0 (${a}), parabola terbuka ke bawah. Titik potong sumbu Y di (0, ${c}).`;
//     } else {
//         infoBox.className = 'alert alert-secondary mt-3 mb-0';
//         infoBox.textContent = `Karena a = 0, ini bukan persamaan kuadrat lagi melainkan garis lurus!`;
//     }
// }

// // what it does?
// // how is the i/o flow?
// function cekMisi(a, b, c) {
//     const level = levels[currentLevel];
//     if (level.cek(a, b, c)) {
//         missionStatus.textContent = "✅ Berhasil!";
//         missionStatus.className = "text-success fw-bold small";
        
//         if (currentLevel === levels.length - 1) {
//             missionStatus.textContent = "🎉 Semua Level Selesai!";
//         }
//     }
// }

















// // Daftar Misi Level 1-3
// const levels = [
//     {
//         text: "Buat grafiknya terbuka ke bawah dan memotong sumbu Y tepat di angka 2.",
//         cek: (a, b, c) => a < 0 && c === 2
//     },
//     {
//         text: "Atur grafiknya supaya menyentuh sumbu X tepat di satu titik (tidak memotong 2 titik, tidak melayang).",
//         cek: (a, b, c) => {
//             if (a === 0) return false;
//             const D = b * b - 4 * a * c; // Rumus Diskriminan
//             return D === 0;
//         }
//     },
//     {
//         text: "Bikin kurva terbuka ke atas dengan titik puncak tepat di (0, -4).",
//         cek: (a, b, c) => a > 0 && b === 0 && c === -4
//     }
// ];


// // Tampilkan misi sesuai level aktif
// // what it does?
// // how is the i/o flow?
// function loadLevel() {
//     const level = levels[currentLevel];
//     missionBadge.textContent = `Level ${currentLevel + 1} / ${levels.length}`;
//     missionText.textContent = level.text;
//     missionStatus.textContent = "Belum selesai";
//     missionStatus.className = "text-muted small";
// }


// // 3. Pasang pendengar event (event listener) ke setiap slider
// // Setiap kali digeser ('input'), fungsi gambarGrafik() langsung dijalankan
// sliderA.addEventListener('input', gambarGrafik);
// sliderB.addEventListener('input', gambarGrafik);
// sliderC.addEventListener('input', gambarGrafik);


// // what it does?
// // how is the i/o flow?
// function jawabPemanasan(pilihan) {
//     const fb = document.getElementById('feedbackPemanasan');
//     fb.className = 'alert alert-info mt-3 mb-0';
//     fb.textContent = pilihan === 'bawah'
//         ? 'Tebakanmu menarik! Yuk kita cek alasannya di slide berikutnya.'
//         : 'Hmm, belum tepat — tapi santai aja! Yuk lihat kenapa di slide berikutnya.';
// }


// // what it does?
// // how is the i/o flow?
// function pergiKeSlide(nomor) {
//     slideSekarang = nomor;

//     // Sembunyikan semua slide
//     document.querySelectorAll('.slide').forEach(el => el.classList.add('d-none'));

//     if (slideSekarang === 1) {
//         document.getElementById('slide1').classList.remove('d-none');
//     } else if (slideSekarang === 2) {
//         document.getElementById('slide2').classList.remove('d-none');
//     } else if (slideSekarang >= 3 && slideSekarang <= 5) {
//         document.getElementById('slideLab').classList.remove('d-none');
//         currentLevel = slideSekarang - 3; // Slide 3=Level 0, Slide 4=Level 1, Slide 5=Level 2
//         loadLevel();
//         gambarGrafik();
//     } else if (slideSekarang === 6) {
//         document.getElementById('slide6').classList.remove('d-none');
//     }

//     // Update progress bar & tombol navigasi
//     progressBar.style.width = `${(slideSekarang / totalSlide) * 100}%`;
//     slideCounter.textContent = `${slideSekarang} / ${totalSlide}`;
//     prevBtn.disabled = slideSekarang === 1;
//     nextBtn.disabled = slideSekarang === totalSlide;
// }


// // what it does?
// // how is the i/o flow?
// function gantiSlide(arah) {
//     const target = slideSekarang + arah;
//     if (target >= 1 && target <= totalSlide) {
//         pergiKeSlide(target);
//     }
// }


// // Jalankan slide pertama saat halaman dibuka
// pergiKeSlide(1);