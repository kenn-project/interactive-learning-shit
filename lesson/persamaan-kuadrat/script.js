let courseResponse
let roadmapContainer
let semuaKursus = []

let kursusAktif = null;
let indexSlide = 0;

let currentSlide
let totalSlide = 0
let slideContainer


// what it does? ambil data kursus
// how's the i/o flow? saat fungsi dipanggil. js fetch ke .json. ubah ke objek js. simpan ke variabeel lokal.
async function muatKursus() {
    try {
        courseResponse = await fetch("../../assets/course/persamaan-kuadrat.json")
        if (!courseResponse.ok) {
            throw new Error(`Gagal memuat JSON (Status: ${response.status}`);
        }
        semuaKursus = await courseResponse.json()
        console.log('Data kursus berhasil dimuat:', semuaKursus);
        renderRoadmap()

    } catch (error) {
        console.error('Error:', error);
    }
}


// what it does?
// how's the i/o flow?
function renderRoadmap() {
    roadmapContainer = document.getElementById("roadmapContainer")
    roadmapContainer.innerHTML = ""

    semuaKursus.forEach((kursus, index) => {
        const isLocked = kursus.defaultStatus === "locked"

        const node = document.createElement('div');
        node.className = 'd-flex flex-column align-items-center';

        const btn = document.createElement('button');
        btn.className = `btn rounded-circle fw-bold shadow-sm d-flex align-items-center justify-content-center ${
            isLocked ? 'btn-secondary' : 'btn-primary'
        }`;
        btn.style.width = '72px';
        btn.style.height = '72px';
        btn.style.fontSize = '1.25rem';
        btn.disabled = isLocked;
        btn.textContent = isLocked ? '🔒' : index + 1;

        btn.addEventListener('click', () => {
            bukaKursus(kursus)
        });

        const label = document.createElement('span');
        label.className = `mt-2 fw-semibold small ${isLocked ? 'text-muted' : 'text-dark'}`;
        label.textContent = kursus.title;

        node.appendChild(btn);
        node.appendChild(label);
        roadmapContainer.appendChild(node);
    })
}


// what it does?
// how is the i/o flow?
function bukaKursus(kursus) {
    kursusAktif = kursus;
    indexSlide = 0;

    document.getElementById('roadmapView').classList.add('d-none');
    document.getElementById('lessonView').classList.remove('d-none');
    document.getElementById('progressWrapper').classList.remove('d-none');
    document.getElementById('slideCounter').classList.remove('d-none');

    renderSlide();
}


// what it does?
// how is the i/o flow?
function renderSlide() {
    currentSlide = kursusAktif.content[indexSlide];
    totalSlide = kursusAktif.content.length;
    slideContainer = document.getElementById('slideContainer');

    document.getElementById('progressBar').style.width = `${((indexSlide + 1) / totalSlide) * 100}%`;
    document.getElementById('slideCounter').textContent = `${indexSlide + 1} / ${totalSlide}`;
    document.getElementById('prevBtn').disabled = indexSlide === 0;
    document.getElementById('nextBtn').textContent = indexSlide === totalSlide - 1 ? 'Selesai ✓' : 'Lanjut →';

    if (currentSlide.type === 'material') {
        slideContainer.innerHTML = `
            <div class="card p-4 shadow-sm">
                <span class="badge bg-primary mb-2 align-self-start">${currentSlide.category}</span>
                <p class="fs-5 mb-0">${currentSlide.text}</p>
            </div>
        `;

    } else if (currentSlide.type === 'multiple-choice') {
        // map digunakan supaya setiap elemn di dalam array bisa dimodifikasi atau diapain kek tanpa harus pakai for loop panjang
        const opsiHtml = currentSlide.options.map(opsi =>
            `<button class="btn btn-outline-primary w-100 text-start mb-2" onclick="cekPilihan('${opsi}')">${opsi}</button>`
        ).join('');

        slideContainer.innerHTML = `
            <div class="card p-4 shadow-sm">
                <span class="badge bg-warning text-dark mb-2 align-self-start">${currentSlide.category}</span>
                <h5 class="mb-3">${currentSlide.question}</h5>
                ${opsiHtml}
                <div id="feedbackBox" class="mt-2 small fw-semibold"></div>
            </div>
        `;

    } else if (currentSlide.type === 'graph-slider') {
        slideContainer.innerHTML = `
            <div class="card p-4 shadow-sm">
                <span class="badge bg-success mb-2 align-self-start">${currentSlide.category}</span>
                <h5 class="mb-2">${currentSlide.question}</h5>
                <p class="text-muted small mb-0">(Canvas grafik & slider nanti ditempel di sini)</p>
            </div>
        `;
    }
}


// what it does?
// how is the i/o flow?
function cekPilihan(pilihan) {
    currentSlide = kursusAktif.content[indexSlide];
    feedback = document.getElementById('feedbackBox');
    
    if (pilihan === currentSlide.answer) {
        feedback.className = 'mt-2 small fw-semibold text-success';
        feedback.textContent = `Benar! ${currentSlide.explanation}`;
    } else {
        feedback.className = 'mt-2 small fw-semibold text-danger';
        feedback.textContent = 'Belum tepat, coba lagi.';
    }
}


// what it does?
// how is the i/o flow?
function gantiSlide(arah) {
    totalSlide = kursusAktif.content.length
    if (indexSlide + arah >= totalSlide) {
        document.getElementById('lessonView').classList.add('d-none');
        document.getElementById('progressWrapper').classList.add('d-none');
        document.getElementById('slideCounter').classList.add('d-none');
        document.getElementById('roadmapView').classList.remove('d-none');
        return;
    }
    indexSlide += arah
    renderSlide()
}


muatKursus()