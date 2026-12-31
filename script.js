// ===== Yang boleh diganti =====
const NAMA_BENAR = 'lidiya';
const SLIDE = [
    "Isn't this the girl who keeps getting sick all day?",
    "Hey, don't be mad, I was just joking.",
    "This is the name of a girl.",
    "A girl's smile that can bring me happiness.",
    "A girl's laugh that can bring me joy.",
    "A girl's cuteness that can bring me affections towards her.",
    "And that person is YOU. My FAVORITE person."
];

// ===== Persiapan =====
const isi = document.getElementById('isi');
const cari = (s) => isi.querySelector(s);

function pindah(id) {
    isi.querySelectorAll('.layar').forEach((l) => l.classList.toggle('aktif', l.id === id));
}

// ===== Boneka berjatuhan =====
for (let i = 0; i < 18; i++) {
    const lebar = 40 + Math.random() * 45;
    const lama = 7 + Math.random() * 7;
    cari('.hujan').insertAdjacentHTML('beforeend',
    '<svg class="boneka" viewBox="0 0 100 100" width="' + lebar + '" height="' + lebar + '" ' +
    'style="left:' + (i * 5.4 + Math.random() * 4 - 4) + '%;animation-duration:' + lama + 's;' +
    'animation-delay:-' + Math.random() * lama + 's"><use href="#' + (i % 2 ? 'capybara' : 'beruang') + '"/></svg>');
}

// ===== Lagu (diulang terus, mulai setelah nama benar) =====
function putarLagu() {
    document.getElementById('lagu').play().catch(() => {});
}

// ===== 1. Cek nama (huruf besar/kecil bebas) =====
cari('.kotak-nama').onsubmit = (e) => {
    e.preventDefault();
    if (cari('#nama').value.trim().toLowerCase() === NAMA_BENAR) {
        pindah('layar-slide');
        putarLagu();
        return;
    }
    cari('.salah').textContent = 'Come on, it\'s not that and you know it 🙈';
    const kotak = cari('.kotak-nama');
    kotak.classList.remove('goyang');
    void kotak.offsetWidth;                         // ulangi animasi
    kotak.classList.add('goyang');
};

// ===== 2. Slide, maju dan mundur satu-satu =====
let nomor = 0;

function tampilSlide() {
    const teks = cari('.kalimat');
    teks.textContent = SLIDE[nomor];
    teks.classList.remove('ganti');
    void teks.offsetWidth;
    teks.classList.add('ganti');
    cari('.mundur').disabled = nomor === 0;
}

cari('.mundur').onclick = () => { 
    nomor--; tampilSlide(); 
};
cari('.maju').onclick = () => {
    if (nomor === SLIDE.length - 1) { 
        pindah('layar-surat'); return; 
    }
    nomor++;
    tampilSlide();
};

// ===== 3. Buka surat =====
function hamburkan(daftar, jumlah) {
    for (let i = 0; i < jumlah; i++) {
        const s = document.createElement('span');
        s.className = 'terbang';
        s.textContent = daftar[i % daftar.length];
        s.style.left = Math.random() * 95 + 'vw';
        s.style.top = '-40px';
        s.style.fontSize = 16 + Math.random() * 22 + 'px';
        s.style.animationDelay = Math.random() * 1.5 + 's';
        s.style.setProperty('--arah', '110vh');
        document.body.append(s);
        setTimeout(() => s.remove(), 5000);
    }
}

cari('.sampul').onclick = () => {
    cari('.kartu').classList.add('terbuka');
    hamburkan(['🎉', '🎊', '✨', '💖', '🎆'], 50);
};

tampilSlide();