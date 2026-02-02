const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');
const fotoCinta = document.getElementById('fotoCinta');
const pesanCustom = document.getElementById('pesanCustom');

// --- PENGATURAN WA ---
const nomorHP = "6282294191447"; // GANTI JADI NOMOR WA KAU YA LEK!

// 1. Tombol Mau diklik
yesBtn.addEventListener('click', () => {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
});

// 2. Foto diklik (Ambil isi textarea terus kirim ke WA)
fotoCinta.addEventListener('click', () => {
    const isiPesan = pesanCustom.value;
    
    // Kalau dia ngetik, kirim ketikannya. Kalau kosong, kirim pesan standar.
    const pesanFinal = isiPesan.trim() !== "" ? isiPesan : "Mau laaaahhh....! ❤️";
    
    const urlWA = `https://api.whatsapp.com/send?phone=${nomorHP}&text=${encodeURIComponent(pesanFinal)}`;
    window.open(urlWA, '_blank');
});

// 3. Tombol Gak yang lari-lari pas didekati
function lari() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 20);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 20);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.position = 'fixed';
}

noBtn.addEventListener('mouseover', lari);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    lari();
});