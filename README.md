# Project Handoff: Interactive Learning — Persamaan Kuadrat

## 1. Goal & Scope
Build a simple, single-topic interactive learning web app (inspired by Brilliant.org / Duolingo) for the math topic **Persamaan Kuadrat** ($y = ax^2 + bx + c$) using:
- **HTML5** (including `<canvas>` for graphing)
- **CSS / Bootstrap 5 CDN**
- **Vanilla JavaScript** (no frameworks)

## 2. Repository Structure & Deployment
- Deployed on GitHub Pages at: `https://kenn-project.github.io/interactive-learning-shit/`
- Key folders/files:
  - `README.md`
  - `index.html` (root landing page / card with SVG parabola illustration, title **"Persamaan Kuadrat"**, and **"Go To Lesson"** button linking to `lesson/persamaan-kuadrat/`)
  - `lesson/persamaan-kuadrat/index.html`
  - `lesson/persamaan-kuadrat/style.css`
  - `lesson/persamaan-kuadrat/script.js`
  - `lesson/garis/` (empty/planned folder for a future second topic)

## 3. Intended Learning Flow (6-Slide Brilliant-Style)
All 6 slides live inside a single `lesson/persamaan-kuadrat/index.html` using Bootstrap's `d-none` class to toggle visibility, plus a top progress bar (`1 / 6` to `6 / 6`) and bottom **Sebelumnya / Lanjut** buttons.

1. **Slide 1 — Pemanasan (Warm-up):** Guess whether `y = -2x² + 3` opens upward or downward before seeing the theory.
2. **Slide 2 — Konsep Inti:** Short explanation of the roles of `a` (direction), `b` (horizontal shift of vertex), and `c` (Y-intercept `(0, c)`).
3. **Slide 3 — Level 1:** Make the graph open downward (`a < 0`) and cross the Y-axis at `2` (`c === 2`).
4. **Slide 4 — Level 2:** Make the graph touch the X-axis at exactly 1 point ($D = b^2 - 4ac = 0$, `a !== 0`).
5. **Slide 5 — Level 3:** Make the graph open upward with vertex at `(0, -4)` (`a > 0 && b === 0 && c === -4`).
6. **Slide 6 — Materi Lanjutan / Ringkasan:** Short wrap-up on the discriminant ($D > 0$, $D = 0$, $D < 0$), with buttons to return to menu or restart at Slide 1.

*Note:* Slides 3–5 share one `#slideLab` container with a single `<canvas id="grafikKuadrat" width="400" height="400">` and 3 range sliders (`sliderA`, `sliderB`, `sliderC`, `min="-5"`, `max="5"`, `step="0.5"`).

## 4. Current State of `lesson/persamaan-kuadrat/script.js`
- Canvas context variable is named **`contex`** (not `ctx`).
- Variables initialized at the top include: `prevBtn`, `nextBtn`, `currentLevel = 0`, `slideSekarang = 1`, `totalSlide = 6`, `centerX = canvas.width / 2`, `centerY = canvas.height / 2`, `skala = 25`.
- `cekMisi(a, b, c)` has been defined above `gambarGrafik()`.
- Core functions used: `gambarGrafik()`, `gambarGridDanSumbu()`, `gambarParabola(a, b, c)`, `updateInfoBox(a, b, c)`, `cekMisi(a, b, c)`, `loadLevel()`, `jawabPemanasan(pilihan)`, `pergiKeSlide(nomor)`, `gantiSlide(arah)`.


Bentuk Umum & Peran Variabel — kenalan sama $y = ax^2 + bx + c$ dan efek geser nilai a, b, c.
Arah Bukaan & Titik Puncak — bedain kurva terbuka ke atas/bawah serta cara geser titik puncak.
Titik Potong Sumbu X & Y — cari di mana kurva motong sumbu Y dan akar-akar di sumbu X.
Diskriminan — pakai $D = b^2 - 4ac$ buat nentuin kurva motong di 2 titik, nempel 1 titik, atau melayang.
Ulangan Akhir — tantangan campuran dari semua materi di atas.


## Next Small Step
- pecah keseluruan materi persamaan kuadrat - v
- hapus fungsi lama yang gak kepake
- hapus elemen lama


2. **Tarik Data (Fetch):** Di `script.js`, tambahkan `fetch('../../assets/course/persamaan-kuadrat.json')` dan cek hasilnya dulu di `console.log()` biar yakin file terbaca.
3. **Render Peta Jalur:** Looping isi array JSON tadi pakai `.forEach()` untuk bikin tombol-tombol bulat kursus secara otomatis di halaman depan `persamaan-kuadrat`.
4. **Sambungkan ke Slide:** Bikin fungsi saat tombol kursus diklik, isi `content` dari kursus tersebut langsung dimuat ke tampilan slide/kuis sesuai `type`-nya (`multiple-choice`, `material`, atau `graph-slider`).
5. **Kunci Progres (`localStorage`):** Simpan `id` kursus yang sudah selesai ke `localStorage` supaya kursus berikutnya (`defaultStatus: "locked"`) otomatis terbuka.