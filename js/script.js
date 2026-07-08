// ============================================
// PAGE TRANSITION SYSTEM (MULTI-PAGE)
// ============================================
class PageTransition {
    constructor() {
        // Elemen DOM
        this.loader = document.getElementById('pageLoader');
        this.progressFill = document.getElementById('progressFill');
        this.loaderText = document.getElementById('loaderText');
        this.loaderPercent = document.getElementById('loaderPercent');
        this.topProgress = document.getElementById('topProgress');
        
        // State
        this.isTransitioning = false;
        this.progressInterval = null;
        
        // Konfigurasi
        this.config = {
            duration: 800,
            showPercentage: true,
            showTopBar: true,
            menuTexts: {
                'beranda': 'Menyiapkan halaman utama...',
                'tentang': 'Memuat informasi sekolah...',
                'program': 'Menampilkan program unggulan...',
                'guru': 'Memuat data guru...',
                'galeri': 'Menyiapkan galeri foto...',
                'berita': 'Memuat berita terbaru...',
                'kontak': 'Menyiapkan form kontak...'
            },
            defaultText: 'Memuat halaman...'
        };
        
        this.init();
    }
    
    init() {
        // Pasang listener ke semua link internal
        this.attachListeners();
        
        // Tampilkan loading awal saat halaman pertama dibuka
        this.showInitialLoading();
        
        // Setup navbar scroll
        this.setupNavbarScroll();
        
        // Setup mobile menu
        this.setupMobileMenu();
        
        // Setup back to top
        this.setupBackToTop();
        
        // Setup counter animation
        this.setupCounters();
        
        // Setup contact form
        this.setupContactForm();
        
        console.log('%c✅ Page Transition Initialized', 'color: #10b981; font-weight: bold;');
    }
    
    // ============================================
    // ATTACH LISTENERS
    // ============================================
    attachListeners() {
        // Semua link internal (ke file HTML lain)
        document.querySelectorAll('a[href]').forEach(link => {
            const href = link.getAttribute('href');
            
            // Skip: external, mailto, tel, javascript, anchor
            if (this.shouldIntercept(href)) {
                link.addEventListener('click', (e) => this.handleLinkClick(e, link));
            }
        });
        
        // Handle browser back/forward
        window.addEventListener('pageshow', (e) => {
            if (e.persisted) {
                // Halaman dibuka dari cache (back button)
                this.hideLoader();
            }
        });
    }
    
    shouldIntercept(href) {
        if (!href) return false;
        if (href.startsWith('#')) return false;
        if (href.startsWith('mailto:')) return false;
        if (href.startsWith('tel:')) return false;
        if (href.startsWith('javascript:')) return false;
        if (href.startsWith('http') && !href.includes(window.location.hostname)) return false;
        return true;
    }
    
    handleLinkClick(e, link) {
        e.preventDefault();
        
        if (this.isTransitioning) return;
        this.isTransitioning = true;
        
        const href = link.getAttribute('href');
        const pageName = link.getAttribute('data-page') || link.textContent.trim();
        
        this.showTransition(href, pageName);
    }
    
    // ============================================
    // SHOW/HIDE TRANSITION
    // ============================================
    showInitialLoading() {
        // Cek apakah ini pertama kali buka website
        if (!sessionStorage.getItem('loaded')) {
            this.showLoader('Selamat datang...', () => {
                sessionStorage.setItem('loaded', 'true');
            });
        }
    }
    
    showTransition(url, pageName) {
        const loadingText = this.config.menuTexts[pageName] || this.config.defaultText;
        
        this.showLoader(loadingText, () => {
            // Navigate ke halaman baru
            window.location.href = url;
        });
    }
    
    showLoader(text, callback) {
        // Set text
        if (this.loaderText) {
            this.loaderText.textContent = text;
        }
        
        // Reset progress
        if (this.progressFill) {
            this.progressFill.style.width = '0%';
        }
        if (this.loaderPercent) {
            this.loaderPercent.textContent = '0%';
        }
        
        // Show top bar
        if (this.config.showTopBar && this.topProgress) {
            this.topProgress.classList.add('active');
        }
        
        // Disable scroll
        document.body.classList.add('loading-active');
        
        // Show loader
        if (this.loader) {
            this.loader.classList.remove('exit');
            this.loader.classList.add('active', 'enter');
        }
        
        // Animate progress
        this.animateProgress();
        
        // Hide setelah durasi
        setTimeout(() => {
            this.hideLoader(callback);
        }, this.config.duration);
    }
    
    animateProgress() {
        let progress = 0;
        
        this.progressInterval = setInterval(() => {
            progress += Math.random() * 15 + 5;
            
            if (progress >= 95) {
                progress = 95;
                clearInterval(this.progressInterval);
            }
            
            if (this.progressFill) {
                this.progressFill.style.width = progress + '%';
            }
            
            if (this.config.showPercentage && this.loaderPercent) {
                this.loaderPercent.textContent = Math.floor(progress) + '%';
            }
        }, 100);
    }
    
    hideLoader(callback) {
        // Complete progress
        if (this.progressFill) {
            this.progressFill.style.width = '100%';
        }
        if (this.loaderPercent) {
            this.loaderPercent.textContent = '100%';
        }
        
        // Hide top bar
        if (this.topProgress) {
            this.topProgress.classList.remove('active');
        }
        
        // Exit animation
        setTimeout(() => {
            if (this.loader) {
                this.loader.classList.remove('enter');
                this.loader.classList.add('exit');
                
                setTimeout(() => {
                    this.loader.classList.remove('active', 'exit');
                    document.body.classList.remove('loading-active');
                    this.isTransitioning = false;
                    
                    if (callback) callback();
                }, 700);
            }
        }, 200);
    }
    
    // ============================================
    // NAVBAR SCROLL
    // ============================================
    setupNavbarScroll() {
        const navbar = document.getElementById('navbar');
        const backToTop = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar?.classList.add('scrolled');
            } else {
                navbar?.classList.remove('scrolled');
            }
            
            if (window.scrollY > 500) {
                backToTop?.classList.add('visible');
            } else {
                backToTop?.classList.remove('visible');
            }
        });
    }
    
    // ============================================
    // MOBILE MENU
    // ============================================
    setupMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        
        if (!hamburger || !navMenu) return;
        
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
    
    // ============================================
    // BACK TO TOP
    // ============================================
    setupBackToTop() {
        const backToTop = document.getElementById('backToTop');
        if (!backToTop) return;
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // ============================================
    // COUNTER ANIMATION
    // ============================================
    setupCounters() {
        const counters = document.querySelectorAll('.stat-number');
        if (counters.length === 0) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
    }
    
    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const update = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(update);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        update();
    }
    
    // ============================================
    // CONTACT FORM
    // ============================================
    setupContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Pesan Terkirim!';
                btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                    form.reset();
                }, 2000);
            }, 1500);
        });
    }
}

// ============================================
// RENDER GURU DARI CONFIG
// ============================================
function renderGuru() {
    const container = document.getElementById('guruGrid');
    if (!container) return; // Jika tidak ada di halaman ini, skip
    
    if (typeof KONTEN === 'undefined' || !KONTEN.guru) {
        console.error('❌ KONTEN.guru tidak ditemukan!');
        return;
    }
    
    const defaultImg = (typeof GAMBAR !== 'undefined' && GAMBAR.guru) 
        ? GAMBAR.guru.default 
        : 'images/foto-guru/default.jpg';
    
    const html = KONTEN.guru.map(g => `
        <div class="teacher-card">
            <div class="teacher-img">
                <img src="${g.foto}" alt="${g.nama}" 
                     onerror="this.src='${defaultImg}'">
                <div class="teacher-social">
                    ${g.sosial.linkedin ? `<a href="${g.sosial.linkedin}" target="_blank"><i class="fab fa-linkedin-in"></i></a>` : ''}
                    ${g.sosial.twitter ? `<a href="${g.sosial.twitter}" target="_blank"><i class="fab fa-twitter"></i></a>` : ''}
                    ${g.sosial.email ? `<a href="${g.sosial.email}"><i class="fas fa-envelope"></i></a>` : ''}
                </div>
            </div>
            <div class="teacher-info">
                <h3>${g.nama}</h3>
                <p>${g.jabatan}</p>
                <span class="teacher-badge">${g.gelar}</span>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
    console.log('✅ Data guru berhasil di-render:', KONTEN.guru.length, 'guru');
}

// ============================================
// RENDER TENTANG DARI CONFIG
// ============================================
function renderTentang() {
    // Cek apakah ada di halaman ini
    const aboutImages = document.getElementById('aboutImages');
    const aboutContent = document.getElementById('aboutContent');
    const visiMisiGrid = document.getElementById('visiMisiGrid');
    const valuesGrid = document.getElementById('valuesGrid');
    
    // Jika tidak ada container, skip (halaman lain)
    if (!aboutImages && !aboutContent && !visiMisiGrid && !valuesGrid) return;
    
    if (typeof KONTEN === 'undefined' || !KONTEN.tentang) {
        console.error('❌ KONTEN.tentang tidak ditemukan!');
        return;
    }
    
    const data = KONTEN.tentang;
    const defaultImg = (typeof GAMBAR !== 'undefined' && GAMBAR.tentang) 
        ? GAMBAR.tentang.default 
        : 'images/tentang/default.jpg';
    
    // ========================================
    // RENDER ABOUT IMAGES
    // ========================================
    if (aboutImages) {
        aboutImages.innerHTML = `
            <div class="about-img-main">
                <img src="${data.about.gambarUtama}" alt="School" 
                     onerror="this.src='${defaultImg}'">
                <div class="experience-badge">
                    <h3>${data.about.pengalaman.angka}</h3>
                    <p>${data.about.pengalaman.teks}</p>
                </div>
            </div>
            <div class="about-img-secondary">
                <img src="${data.about.gambarKedua}" alt="Students"
                     onerror="this.src='${defaultImg}'">
            </div>
        `;
    }
    
    // ========================================
    // RENDER ABOUT CONTENT
    // ========================================
    if (aboutContent) {
        const keunggulanHTML = data.about.keunggulan.map(k => `
            <div class="about-feature">
                <div class="about-feature-icon"><i class="fas fa-check"></i></div>
                <div>
                    <h4>${k.judul}</h4>
                    <p>${k.desk}</p>
                </div>
            </div>
        `).join('');
        
        aboutContent.innerHTML = `
            <div class="section-tag">
                <i class="fas fa-info-circle"></i>
                <span>Profil Sekolah</span>
            </div>
            <h2 class="section-title">
                ${data.about.judul}
            </h2>
            <p class="about-text">
                ${data.about.deskripsi}
            </p>
            <div class="about-features">
                ${keunggulanHTML}
            </div>
        `;
    }
    
    // ========================================
    // RENDER VISI MISI
    // ========================================
    if (visiMisiGrid) {
        const misiListHTML = data.misi.map(m => `
            <li><i class="fas fa-check-circle"></i> ${m}</li>
        `).join('');
        
        visiMisiGrid.innerHTML = `
            <div class="visi-card">
                <div class="visi-icon">
                    <i class="fas fa-eye"></i>
                </div>
                <h3>Visi</h3>
                <p>${data.visi}</p>
            </div>
            <div class="misi-card">
                <div class="visi-icon">
                    <i class="fas fa-bullseye"></i>
                </div>
                <h3>Misi</h3>
                <ul class="misi-list">
                    ${misiListHTML}
                </ul>
            </div>
        `;
    }
    
    // ========================================
    // RENDER NILAI-NILAI
    // ========================================
    if (valuesGrid) {
        const nilaiHTML = data.nilai.map(n => `
            <div class="value-card">
                <div class="value-icon"><i class="fas ${n.icon}"></i></div>
                <h4>${n.judul}</h4>
                <p>${n.desk}</p>
            </div>
        `).join('');
        
        valuesGrid.innerHTML = nilaiHTML;
    }
    
    console.log('✅ Data tentang berhasil di-render');
}

// ============================================
// RENDER PROGRAM DARI CONFIG
// ============================================
function renderProgram() {
    const container = document.getElementById('programGrid');
    if (!container) return; // Jika tidak ada di halaman ini, skip
    
    if (typeof KONTEN === 'undefined' || !KONTEN.program) {
        console.error('❌ KONTEN.program tidak ditemukan!');
        return;
    }
    
    const html = KONTEN.program.map((p, index) => `
        <div class="program-card ${p.populer ? 'featured' : ''}" data-aos="fade-up" data-aos-delay="${index * 100}">
            ${p.populer ? '<div class="program-badge">Populer</div>' : ''}
            <div class="program-icon" style="background: ${p.warna};">
                <i class="fas ${p.icon}"></i>
            </div>
            <h3>${p.nama}</h3>
            <p>${p.deskripsi}</p>
            <ul class="program-features">
                ${p.fitur.map(f => `
                    <li><i class="fas fa-check-circle"></i> ${f}</li>
                `).join('')}
            </ul>
            <a href="#" class="program-link">
                Selengkapnya <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `).join('');
    
    container.innerHTML = html;
    console.log('✅ Data program berhasil di-render:', KONTEN.program.length, 'program');
}

// ============================================
// RENDER GALERI DARI CONFIG
// ============================================
function renderGaleri() {
    const container = document.getElementById('galeriGrid');
    if (!container) return; // Jika tidak ada di halaman ini, skip
    
    if (typeof KONTEN === 'undefined' || !KONTEN.galeri) {
        console.error('❌ KONTEN.galeri tidak ditemukan!');
        return;
    }
    
    const defaultImg = (typeof GAMBAR !== 'undefined' && GAMBAR.galeri) 
        ? GAMBAR.galeri.default 
        : 'images/galeri/default.jpg';
    
    const html = KONTEN.galeri.map(g => `
        <div class="gallery-item" data-category="${g.kategori}">
            <img src="${g.foto}" alt="${g.judul}" 
                 onerror="this.src='${defaultImg}'">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
                <h4>${g.judul}</h4>
                <p>${g.kategori.charAt(0).toUpperCase() + g.kategori.slice(1)}</p>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
    console.log('✅ Data galeri berhasil di-render:', KONTEN.galeri.length, 'foto');
    
    // ⚡ PENTING: Setup filter setelah render
    setupGalleryFilter();
}

// ============================================
// SETUP GALLERY FILTER (Dipanggil setelah render)
// ============================================
function setupGalleryFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterBtns.length === 0 || galleryItems.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ============================================
// RENDER KONTAK DARI CONFIG
// ============================================
function renderKontak() {
    const container = document.getElementById('contactInfo');
    if (!container) return; // Jika tidak ada di halaman ini, skip
    
    if (typeof KONTEN === 'undefined' || !KONTEN.kontak) {
        console.error('❌ KONTEN.kontak tidak ditemukan!');
        return;
    }
    
    const data = KONTEN.kontak;
    
    // Render info kontak
    const infoHTML = data.info.map(item => `
        <div class="contact-info-card">
            <div class="contact-icon">
                <i class="fas ${item.icon}"></i>
            </div>
            <div>
                <h4>${item.judul}</h4>
                ${item.konten.map(k => `<p>${k}</p>`).join('')}
            </div>
        </div>
    `).join('');
    
    // Render social media
    const socialHTML = data.sosialMedia.map(s => `
        <a href="${s.url}" class="social-link" target="_blank" rel="noopener noreferrer" title="${s.label}">
            <i class="${s.icon}"></i>
        </a>
    `).join('');
    
    // Gabungkan semua
    container.innerHTML = infoHTML + `<div class="contact-socials">${socialHTML}</div>`;
    
    console.log('✅ Data kontak berhasil di-render');
}

// ============================================
// RENDER BERITA DARI CONFIG
// ============================================
function renderBerita() {
    const container = document.getElementById('beritaGrid');
    if (!container) return; // Jika tidak ada di halaman ini, skip
    
    if (typeof KONTEN === 'undefined' || !KONTEN.berita) {
        console.error('❌ KONTEN.berita tidak ditemukan!');
        return;
    }
    
    const defaultImg = (typeof GAMBAR !== 'undefined' && GAMBAR.berita) 
        ? GAMBAR.berita.default 
        : 'images/berita/default.jpg';
    
    const html = KONTEN.berita.map(b => `
        <div class="news-card">
            <div class="news-img">
                <img src="${b.gambar}" alt="${b.judul}"
                     onerror="this.src='${defaultImg}'">
                <span class="news-category">${b.kategori}</span>
            </div>
            <div class="news-content">
                <div class="news-meta">
                    <span><i class="fas fa-calendar"></i> ${b.tanggal}</span>
                    <span><i class="fas fa-user"></i> ${b.penulis}</span>
                </div>
                <h3>${b.judul}</h3>
                <p>${b.ringkasan}</p>
                <a href="#" class="news-link">
                    Baca Selengkapnya <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
    console.log('✅ Data berita berhasil di-render:', KONTEN.berita.length, 'berita');
}

// ============================================
// RENDER LOGO DARI CONFIG
// ============================================
function renderLogo() {
    if (typeof KONTEN === 'undefined' || !KONTEN.sekolah) {
        console.error('❌ KONTEN.sekolah tidak ditemukan!');
        return;
    }
    
    const sekolah = KONTEN.sekolah;
    const logo = sekolah.logo;
    const logoImages = (typeof GAMBAR !== 'undefined' && GAMBAR.logo) ? GAMBAR.logo : null;
    
    // Render logo di navbar
    const navbarLogo = document.querySelector('.navbar .logo');
    if (navbarLogo && logoImages) {
        if (logo.tipe === "gambar") {
            // Pakai gambar logo
            navbarLogo.innerHTML = `
                <img src="${logoImages.navbar}" alt="${sekolah.nama}" class="logo-img">
                <span>${logo.teks.bagian1} <span class="highlight">${logo.teks.highlight}</span></span>
            `;
        } else {
            // Pakai icon + teks
            navbarLogo.innerHTML = `
                <i class="fas ${logo.teks.icon}"></i>
                <span>${logo.teks.bagian1} <span class="highlight">${logo.teks.highlight}</span></span>
            `;
        }
    }
    
    // Render logo di footer (opsional)
    const footerLogo = document.querySelector('.footer .footer-logo');
    if (footerLogo && logoImages) {
        if (logo.tipe === "gambar") {
            footerLogo.innerHTML = `
                <img src="${logoImages.footer || logoImages.navbar}" alt="${sekolah.nama}" class="logo-img">
                <span>${logo.teks.bagian1} <span class="highlight">${logo.teks.highlight}</span></span>
            `;
        } else {
            footerLogo.innerHTML = `
                <i class="fas ${logo.teks.icon}"></i>
                <span>${logo.teks.bagian1} <span class="highlight">${logo.teks.highlight}</span></span>
            `;
        }
    }
    
    console.log('✅ Logo berhasil di-render');
}

// ============================================
// RENDER HERO DARI CONFIG
// ============================================
function renderHero() {
    const heroContent = document.getElementById('heroContent');
    const heroImage = document.getElementById('heroImage');
    
    if (!heroContent || !heroImage) return; // Jika tidak ada di halaman ini, skip
    
    if (typeof KONTEN === 'undefined' || !KONTEN.hero) {
        console.error('❌ KONTEN.hero tidak ditemukan!');
        return;
    }
    
    const hero = KONTEN.hero;
    const defaultImg = (typeof GAMBAR !== 'undefined' && GAMBAR.hero) 
        ? GAMBAR.hero.default 
        : 'images/hero/default.jpg';
    
    const heroImg = (typeof GAMBAR !== 'undefined' && GAMBAR.hero) 
        ? GAMBAR.hero.utama 
        : 'images/hero/hero-utama.jpg';
    
    // ========================================
    // RENDER HERO CONTENT
    // ========================================
    const buttonsHTML = hero.tombol.map(t => `
        <a href="${t.link}" class="btn ${t.style} btn-lg page-link">
            <i class="fas ${t.icon}"></i> ${t.teks}
        </a>
    `).join('');
    
    const statsHTML = hero.statistik.map((stat, i) => `
        ${i > 0 ? '<div class="stat-divider"></div>' : ''}
        <div class="stat-item">
            <h3 class="stat-number" data-target="${stat.angka}">0</h3>
            <p class="stat-label">${stat.label}</p>
        </div>
    `).join('');
    
    heroContent.innerHTML = `
        <div class="hero-badge animate-item">
            <i class="fas ${hero.badge.icon}"></i>
            <span>${hero.badge.teks}</span>
        </div>
        <h1 class="hero-title animate-item">
            ${hero.judul.bagian1}
            <span class="gradient-text">${hero.judul.highlight}</span>
            ${hero.judul.bagian2}
        </h1>
        <p class="hero-description animate-item">
            ${hero.deskripsi}
        </p>
        <div class="hero-buttons animate-item">
            ${buttonsHTML}
        </div>
        <div class="hero-stats animate-item">
            ${statsHTML}
        </div>
    `;
    
    // ========================================
    // RENDER HERO IMAGE
    // ========================================
    const cardsHTML = hero.floatingCards.map(card => `
        <div class="floating-card ${card.class}">
            <i class="fas ${card.icon}"></i>
            <div><strong>${card.angka}</strong><span>${card.label}</span></div>
        </div>
    `).join('');
    
    heroImage.innerHTML = `
        <div class="hero-img-wrapper">
            <img src="${heroImg}" alt="Students" 
                 onerror="this.src='${defaultImg}'">
            ${cardsHTML}
        </div>
    `;
    
    console.log('✅ Data hero berhasil di-render');
    
    // ⚡ PENTING: Setup counter animation setelah render
    setupCounterAnimation();
}

// ============================================
// SETUP COUNTER ANIMATION (Dipanggil setelah render hero)
// ============================================
function setupCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ============================================
// JALANKAN SAAT DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Render logo
    renderLogo();
    
    // Render konten dari config
    renderHero();       // ⚡ TAMBAHKAN INI
    renderGuru();
    renderTentang();
    renderProgram();
    renderGaleri();
    renderKontak();
    renderBerita();
    
    // Fungsi lain yang sudah ada tetap jalan...
});


// ============================================
// INITIALIZE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    window.pageTransition = new PageTransition();
});