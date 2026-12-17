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
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Panggil fungsi-fungsi pembantu
    gambarGridDanSumbu();
    gambarParabola(a, b, c);
    updateInfoBox(a, b, c);
}

// Fungsi untuk menggambar kotak grid dan garis sumbu X / Y
function gambarGridDanSumbu() {
    // Gambar garis kotak-kotak tipis (grid)
    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 1;

    for (let x = centerX % skala; x <= canvas.width; x += skala) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = centerY % skala; y <= canvas.height; y += skala) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    // Gambar sumbu X dan Y utama (warna gelap)
    ctx.strokeStyle = '#343a40';
    ctx.lineWidth = 2;

    // Sumbu X (horizontal)
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(canvas.width, centerY);
    ctx.stroke();

    // Sumbu Y (vertikal)
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, canvas.height);
    ctx.stroke();
}

// Fungsi untuk menggambar kurva y = ax^2 + bx + c
function gambarParabola(a, b, c) {
    ctx.strokeStyle = '#0d6efd'; // Biru Bootstrap
    ctx.lineWidth = 3;
    ctx.beginPath();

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
            ctx.moveTo(px, py);
        } else {
            ctx.lineTo(px, py);
        }
    }
    ctx.stroke();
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