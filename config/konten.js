const KONTEN = {
    
    // ========================================
    // DATA GURU
    // ========================================

    // ⚡ TAMBAHKAN DATA SEKOLAH (termasuk logo)
    sekolah: {
        nama: "SMK Nusantara",
        namaPendek: "SMK NUS",
        tagline: "Sekolah Unggulan Masa Depan",
        
        // Logo bisa pakai gambar atau teks
        logo: {
            tipe: "gambar",  // "gambar" atau "teks"
            teks: {
                bagian1: "SMK",
                highlight: "Nusantara",
                icon: "fa-graduation-cap"  // Icon FontAwesome (jika tipe: "teks")
            }
        }
    },

    // ⚡ TAMBAHKAN DATA HERO DI SINI
    hero: {
        badge: {
            icon: "fa-star",
            teks: "Akreditasi A - Sekolah  2026"
        },
        judul: {
            bagian1: "Membangun Generasi",
            highlight: "Unggul & Berkarakter",
            bagian2: "Untuk Masa Depan"
        },
        deskripsi: "SMK Nusantara menghadirkan pendidikan berkualitas dengan kurikulum terkini, fasilitas modern, dan tenaga pengajar profesional.",
        tombol: [
            {
                teks: "Jelajahi Program",
                link: "program.html",
                icon: "fa-rocket",
                style: "btn-primary"
            },
            {
                teks: "Tentang Kami",
                link: "tentang.html",
                icon: "fa-info-circle",
                style: "btn-outline"
            }
        ],
        statistik: [
            { angka: 800, label: "Siswa Aktif" },
            { angka: 70, label: "Guru Profesional" },
            { angka: 98, label: "% Lulus PTN" }
        ],
        floatingCards: [
            { icon: "fa-trophy", angka: "200+", label: "Prestasi", class: "card-1" },
            { icon: "fa-globe", angka: "50+", label: "Mitra Industri", class: "card-2" },
            { icon: "fa-medal", angka: "#1", label: "Terbaik Kota", class: "card-3" }
        ]
    },

    

    guru: [
        {
            nama: "Dr. Ahmad",
            jabatan: "Kepala Sekolah",
            gelar: "S3 Pendidikan",
            foto: "images/foto-guru/kepala-sekolah.jpg",
            sosial: {
                linkedin: "#",
                twitter: "#",
                email: "mailto:fauzi@smknusantara.sch.id"
            }
        },
        {
            nama: "Dr. Siti Rahayu, M.Kom",
            jabatan: "Ketua Program RPL",
            gelar: "S3 Informatika",
            foto: "images/foto-guru/guru-rpl.jpg",
            sosial: {
                linkedin: "#",
                twitter: "#",
                email: "mailto:rahayu@smknusantara.sch.id"
            }
        },
        {
            nama: "Budi Santoso, M.Des",
            jabatan: "Ketua Program DKV",
            gelar: "S2 Desain",
            foto: "images/foto-guru/guru-dkv.jpg",
            sosial: {
                linkedin: "#",
                twitter: "#",
                email: "mailto:budi@smknusantara.sch.id"
            }
        },
        {
            nama: "Dewi Lestari, M.Pd",
            jabatan: "Wakil Kepala Sekolah",
            gelar: "S2 Manajemen",
            foto: "images/foto-guru/guru-wakil.jpg",
            sosial: {
                linkedin: "#",
                twitter: "#",
                email: "mailto:dewi@smknusantara.sch.id"
            }
        }
    ],
    
    // ========================================
    // DATA TENTANG
    // ========================================
    tentang: {
        about: {
            gambarUtama: "images/tentang/gedung-sekolah.jpg",
            gambarKedua: "images/tentang/kegiatan-belajar.jpg",
            pengalaman: {
                angka: "30+",
                teks: "Tahun<br>Pengalaman"
            },
            judul: "Sekolah Terbaik untuk Masa Depan Cerah",
            deskripsi: "SMK Nusantara didirikan pada tahun 2001 dengan visi menjadi lembaga pendidikan unggulan yang menghasilkan lulusan berkarakter, kompeten, dan siap bersaing di era global. Kami berkomitmen memberikan pendidikan terbaik.",
            keunggulan: [
                { judul: "Kurikulum Terkini", desk: "Merdeka Belajar & Cambridge" },
                { judul: "Fasilitas Lengkap", desk: "Lab, perpustakaan, olahraga" },
                { judul: "Guru Berkualitas", desk: "Sertifikasi nasional & internasional" }
            ]
        },
        
        visi: "Menjadi lembaga pendidikan unggulan yang menghasilkan lulusan berkarakter, kompeten, dan siap bersaing di era global pada tahun 2030.",
        
        misi: [
            "Menyelenggarakan pendidikan berkualitas berbasis teknologi",
            "Mengembangkan karakter siswa yang berakhlak mulia",
            "Membangun kerjasama dengan dunia industri",
            "Menciptakan lingkungan belajar yang kondusif"
        ],
        
        nilai: [
            { icon: "fa-star", judul: "Excellence", desk: "Berprestasi terbaik dalam setiap aspek" },
            { icon: "fa-users", judul: "Integrity", desk: "Jujur dan bertanggung jawab" },
            { icon: "fa-lightbulb", judul: "Innovation", desk: "Kreatif dan selalu berinovasi" },
            { icon: "fa-hands-helping", judul: "Collaboration", desk: "Kerjasama tim yang solid" }
        ]
    },

     // ⚡ TAMBAHKAN DATA PROGRAM DI SINI
    program: [
        {
            nama: "Rekayasa Perangkat Lunak",
            singkatan: "RPL",
            deskripsi: "Pelajari pemrograman, web development, mobile apps, dan database untuk menjadi developer handal.",
            icon: "fa-code",
            warna: "linear-gradient(135deg, #667eea, #764ba2)",
            populer: false,
            fitur: [
                "Web & Mobile Development",
                "UI/UX Design",
                "Database Management"
            ]
        },
        {
            nama: "Desain Visual Grafis",
            singkatan: "DKV",
            deskripsi: "Kuasai desain grafis, animasi, videografi, dan fotografi untuk industri kreatif digital.",
            icon: "fa-palette",
            warna: "linear-gradient(135deg, #f093fb, #f5576c)",
            populer: true,
            fitur: [
                "Graphic Design",
                "Animation & VFX",
                "Photography & Video"
            ]
        },
        {
            nama: "Teknik Komputer & Jaringan",
            singkatan: "TKJ",
            deskripsi: "Pelajari networking, server administration, cybersecurity, dan cloud computing.",
            icon: "fa-network-wired",
            warna: "linear-gradient(135deg, #4facfe, #00f2fe)",
            populer: false,
            fitur: [
                "Network Engineering",
                "Cybersecurity",
                "Cloud Computing"
            ]
        },
        {
            nama: "Akuntansi & Keuangan",
            singkatan: "AKL",
            deskripsi: "Kuasai akuntansi digital, perpajakan, dan manajemen keuangan untuk dunia bisnis.",
            icon: "fa-chart-line",
            warna: "linear-gradient(135deg, #43e97b, #38f9d7)",
            populer: false,
            fitur: [
                "Digital Accounting",
                "Taxation",
                "Financial Management"
            ]
        },
        {
            nama: "Perhotelan & Pariwisata",
            singkatan: "PHP",
            deskripsi: "Pelajari hospitality, tour guide, food & beverage, dan front office profesional.",
            icon: "fa-hotel",
            warna: "linear-gradient(135deg, #fa709a, #fee140)",
            populer: false,
            fitur: [
                "Hotel Management",
                "Tour & Travel",
                "F&B Service"
            ]
        },
        {
            nama: "Keperawatan",
            singkatan: "KEP",
            deskripsi: "Program kesehatan dengan praktik langsung di rumah sakit dan puskesmas mitra.",
            icon: "fa-briefcase-medical",
            warna: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
            populer: false,
            fitur: [
                "Patient Care",
                "Medical Equipment",
                "Health Education"
            ]
        }
    ],

    // ⚡ TAMBAHKAN DATA GALERI DI SINI
    galeri: [
        {
            foto: "images/galeri/fasilitas/perpustakaan.jpg",
            judul: "Perpustakaan Modern",
            kategori: "fasilitas"
        },
        {
            foto: "images/galeri/kegiatan/seminar.jpg",
            judul: "Seminar Nasional",
            kategori: "kegiatan"
        },
        {
            foto: "images/galeri/fasilitas/lab-komputer.jpg",
            judul: "Laboratorium Komputer",
            kategori: "fasilitas"
        },
        {
            foto: "images/galeri/prestasi/juara-lks.jpg",
            judul: "Juara LKS Nasional",
            kategori: "prestasi"
        },
        {
            foto: "images/galeri/kegiatan/upacara.jpg",
            judul: "Upacara Bendera",
            kategori: "kegiatan"
        },
        {
            foto: "images/galeri/fasilitas/lab-ipa.jpg",
            judul: "Laboratorium IPA",
            kategori: "fasilitas"
        }
    ],

    // ⚡ TAMBAHKAN DATA KONTAK DI SINI
    kontak: {
        info: [
            {
                icon: "fa-map-marker-alt",
                judul: "Alamat",
                konten: ["Jl. Pendidikan No. 123, Kota , Indonesia 12345"]
            },
            {
                icon: "fa-phone-alt",
                judul: "Telepon",
                konten: ["(021) 1234-5678", "+62 812-3456-7890"]
            },
            {
                icon: "fa-envelope",
                judul: "Email",
                konten: ["info@smknusantara.sch.id", "ppdb@smknusantara.sch.id"]
            },
            {
                icon: "fa-clock",
                judul: "Jam Operasional",
                konten: ["Senin - Jumat: 07.00 - 16.00", "Sabtu: 07.00 - 12.00"]
            }
        ],
        
        sosialMedia: [
            { icon: "fab fa-facebook-f", url: "https://facebook.com/smknusantara", label: "Facebook" },
            { icon: "fab fa-instagram", url: "https://instagram.com/smknusantara", label: "Instagram" },
            { icon: "fab fa-youtube", url: "https://youtube.com/smknusantara", label: "YouTube" },
            { icon: "fab fa-tiktok", url: "https://tiktok.com/@smknusantara", label: "TikTok" },
            { icon: "fab fa-whatsapp", url: "https://wa.me/6281234567890", label: "WhatsApp" }
        ]
    },

    // ⚡ TAMBAHKAN DATA BERITA DI SINI
    berita: [
        {
            judul: "Siswa RPL Raih Medali Emas Olimpiade IT Nasional",
            gambar: "images/berita/berita-1.jpg",
            kategori: "Prestasi",
            tanggal: "20 Juni 2026",
            penulis: "Admin",
            ringkasan: "Tim RPL SMK Nusantara berhasil meraih medali emas dalam kompetisi IT tingkat nasional yang diselenggarakan di Jakarta. Prestasi ini membanggakan sekolah dan menunjukkan kualitas pendidikan kami."
        },
        {
            judul: "Workshop Kewirausahaan Bersama CEO Startup Unicorn",
            gambar: "images/berita/berita-2.jpg",
            kategori: "Kegiatan",
            tanggal: "18 Juni 2026",
            penulis: "Admin",
            ringkasan: "SMK Nusantara mengadakan workshop kewirausahaan dengan menghadirkan CEO dari beberapa startup unicorn Indonesia. Siswa mendapatkan inspirasi dan ilmu langsung dari para sukses muda."
        },
        {
            judul: "Pendaftaran Siswa Baru Tahun Ajaran 2026/2027 Dibuka",
            gambar: "images/berita/berita-3.jpg",
            kategori: "Pengumuman",
            tanggal: "15 Juni 2026",
            penulis: "Admin",
            ringkasan: "SMK Nusantara membuka pendaftaran siswa baru untuk tahun ajaran 2026/2027 dengan berbagai jalur masuk. Segera daftarkan diri Anda dan bergabung dengan keluarga besar SMK Nusantara."
        }
    ],

    

    
};