// 1. Tombol "GO" untuk Masuk ke Portofolio
const goBtn = document.getElementById('goBtn');
const introGateway = document.getElementById('introGateway');
const mainPortfolio = document.getElementById('mainPortfolio');

goBtn.addEventListener('click', () => {
    introGateway.classList.add('exit');
    setTimeout(() => {
        introGateway.style.display = 'none';
        mainPortfolio.classList.remove('hidden');
    }, 550);
});

// 2. Toggle Dark / Light Mode
const themeBtn = document.getElementById('themeBtn');
const themeIcon = document.getElementById('themeIcon');
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem('cyber-portfolio-theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeBtn.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('cyber-portfolio-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
});

// 3. Kontrol Musik Latar (di dekat tombol Dark Mode)
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const musicText = document.getElementById('musicText');
let isPlaying = false;
bgMusic.volume = 0.5;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('active-music');
        musicText.textContent = 'Play';
    } else {
        bgMusic.play().catch(() => {
            alert('Pastikan file "musik.mp3" sudah tersedia di folder proyek Anda.');
        });
        musicBtn.classList.add('active-music');
        musicText.textContent = 'Pause';
    }
    isPlaying = !isPlaying;
});

// 4. Hamburger Menu Mobile
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');

hamburgerBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 5. Render Proyek Dinamis (Web Kasir, Topologi, Database)
const projects = [
    {
        code: "PRJ-01 // WEB POS",
        tagClass: "tag-cyan",
        title: "Aplikasi Web Kasir",
        desc: "Sistem kasir berbasis web untuk pencatatan transaksi penjualan, kalkulasi otomatis, dan pengelolaan data produk."
    },
    {
        code: "PRJ-02 // NETWORK",
        tagClass: "tag-pink",
        title: "Topologi Jaringan",
        desc: "Perancangan dan simulasi topologi jaringan komputer lengkap dengan pengalamatan IP, subnetting, dan alur konektivitas."
    },
    {
        code: "PRJ-03 // DATABASE",
        tagClass: "tag-purple",
        title: "Database",
        desc: "Perancangan skema tabel, relasi antar data, dan query basis data terstruktur untuk mendukung aplikasi sistem informasi."
    }
];

const projectGrid = document.getElementById('projectGrid');
projects.forEach(prj => {
    const card = document.createElement('div');
    card.className = 'cyber-card';
    card.innerHTML = `
        <div class="card-top">
            <span class="${prj.tagClass}">${prj.code}</span>
            <span class="year-tag">ACTIVE</span>
        </div>
        <h3>${prj.title}</h3>
        <p>${prj.desc}</p>
    `;
    projectGrid.appendChild(card);
});

// 6. Form Kontak
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Pesan berhasil dikirim! Terima kasih telah menghubungi Fando Andrafi Naufal Athaa.');
    this.reset();
});