const canvas = document.getElementById("grafikKuadrat")
const contex = canvas.getContext("2d")

const sliderA = document.getElementById("sliderA")
const sliderB = document.getElementById("sliderB")
const sliderC = document.getElementById("sliderC")

// why is Val
const valA = document.getElementById('valA');
const valB = document.getElementById('valB');
const valC = document.getElementById('valC');
const infoBox = document.getElementById('infoBox');

// 2. Pengaturan skala grafik
// Canvas berukuran 400x400 px -> titik tengah (0,0) ada di (200, 200)
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const skala = 25; // 1 satuan di grafik = 25 piksel

// Fungsi utama untuk menggambar ulang semuanya
function gambarGrafik() {
    // Ambil nilai terbaru dari slider (ubah dari teks ke angka desimal)
    const a = parseFloat(sliderA.value);
    const b = parseFloat(sliderB.value);
    const c = parseFloat(sliderC.value);

    // Update teks badge angka di sebelah label slider
    valA.textContent = a;
    valB.textContent = b;
    valC.textContent = c;

    // Bersihkan seluruh canvas sebelum menggambar ulang
    contex.clearRect(0, 0, canvas.width, canvas.height);

    // Panggil fungsi-fungsi pembantu
    gambarGridDanSumbu();
    gambarParabola(a, b, c);
    updateInfoBox(a, b, c);
}

// Fungsi untuk menggambar kotak grid dan garis sumbu X / Y
function gambarGridDanSumbu() {
    // Gambar garis kotak-kotak tipis (grid)
    contex.strokeStyle = '#e9ecef';
    contex.lineWidth = 1;

    for (let x = centerX % skala; x <= canvas.width; x += skala) {
        contex.beginPath();
        contex.moveTo(x, 0);
        contex.lineTo(x, canvas.height);
        contex.stroke();
    }
    for (let y = centerY % skala; y <= canvas.height; y += skala) {
        contex.beginPath();
        contex.moveTo(0, y);
        contex.lineTo(canvas.width, y);
        contex.stroke();
    }

    // Gambar sumbu X dan Y utama (warna gelap)
    contex.strokeStyle = '#343a40';
    contex.lineWidth = 2;

    // Sumbu X (horizontal)
    contex.beginPath();
    contex.moveTo(0, centerY);
    contex.lineTo(canvas.width, centerY);
    contex.stroke();

    // Sumbu Y (vertikal)
    contex.beginPath();
    contex.moveTo(centerX, 0);
    contex.lineTo(centerX, canvas.height);
    contex.stroke();
}

// Fungsi untuk menggambar kurva y = ax^2 + bx + c
function gambarParabola(a, b, c) {
    contex.strokeStyle = '#0d6efd'; // Biru Bootstrap
    contex.lineWidth = 3;
    contex.beginPath();

    // Looping setiap piksel dari ujung kiri (0) sampai ujung kanan (400)
    for (let px = 0; px <= canvas.width; px++) {
        // Konversi posisi piksel ke nilai x matematika
        const x = (px - centerX) / skala;

        // Hitung nilai y menggunakan rumus persamaan kuadrat
        const y = a * x * x + b * x + c;

        // Konversi balik nilai y matematika ke posisi piksel canvas
        // (Tanda MINUS karena di canvas, arah Y ke bawah itu makin besar)
        const py = centerY - (y * skala);

        if (px === 0) {
            contex.moveTo(px, py);
        } else {
            contex.lineTo(px, py);
        }
    }
    contex.stroke();
}

// Fungsi untuk mengubah teks penjelasan di kotak bawah
function updateInfoBox(a, b, c) {
    if (a > 0) {
        infoBox.className = 'alert alert-info mt-3 mb-0';
        infoBox.textContent = `Karena a > 0 (${a}), parabola terbuka ke atas. Titik potong sumbu Y di (0, ${c}).`;
    } else if (a < 0) {
        infoBox.className = 'alert alert-warning mt-3 mb-0';
        infoBox.textContent = `Karena a < 0 (${a}), parabola terbuka ke bawah. Titik potong sumbu Y di (0, ${c}).`;
    } else {
        infoBox.className = 'alert alert-secondary mt-3 mb-0';
        infoBox.textContent = `Karena a = 0, ini bukan persamaan kuadrat lagi melainkan garis lurus!`;
    }
}

// 3. Pasang pendengar event (event listener) ke setiap slider
// Setiap kali digeser ('input'), fungsi gambarGrafik() langsung dijalankan
sliderA.addEventListener('input', gambarGrafik);
sliderB.addEventListener('input', gambarGrafik);
sliderC.addEventListener('input', gambarGrafik);

// 4. Jalankan sekali di awal saat halaman baru dibuka
gambarGrafik();