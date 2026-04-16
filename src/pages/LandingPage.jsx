import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import {
    Check, Lock, Crown, Star, MessageCircle, ArrowRight,
    Users, Award, TrendingUp, Database, Target, Zap,
    ArrowRightCircle, UserCheck, Brain, BarChart3,
    X, Image, Quote, ChevronDown, ChevronUp, Mail, Phone, ExternalLink,
    LineChart, Sparkles, AlertTriangle, ShieldCheck, Send, ShoppingBasket, Trophy,
    Smartphone, Tablet, Monitor, Coffee, Briefcase, Store, ArrowRightLeft, MessageSquare,
    Play, Video
} from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();
    const observerRef = useRef(null);

    // Check if user has logged in before (localStorage)
    const hasLoggedInBefore = localStorage.getItem('hasLoggedIn') === 'true';

    // Modal state
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedTier, setSelectedTier] = useState(null);

    // FAQ state
    const [openFaqIndex, setOpenFaqIndex] = useState(null);

    // Carousel state for auto-looping (Pengaturan section)
    const [carouselIndices, setCarouselIndices] = useState({});

    // FOMO Progress Bar state
    const [soldCount, setSoldCount] = useState(22);

    // Fetch sold count for FOMO Progress Bar
    useEffect(() => {
        const fetchSoldCount = async () => {
            try {
                const { count, error } = await supabase
                    .from('licenses')
                    .select('*', { count: 'exact', head: true })
                    .gte('created_at', '2026-02-25T00:00:00+07:00');

                if (!error) {
                    const total = 22 + (count || 0);
                    setSoldCount(total > 100 ? 100 : total);
                }
            } catch (err) {
                console.error("Failed to fetch sold count:", err);
            }
        };
        fetchSoldCount();
    }, []);

    // Auto-looping effect for carousels
    useEffect(() => {
        if (!showDetailModal || !selectedTier) return;

        const tier = tierData[selectedTier];
        if (!tier) return;

        // Find blocks with carousel
        const carouselBlocks = tier.blocks
            .map((block, index) => ({ block, index }))
            .filter(item => item.block.isCarousel);

        if (carouselBlocks.length === 0) return;

        // Initialize carousel indices
        const initialIndices = {};
        carouselBlocks.forEach(({ index }) => {
            initialIndices[index] = 0;
        });
        setCarouselIndices(initialIndices);

        // Set up interval for auto-looping
        const interval = setInterval(() => {
            setCarouselIndices(prev => {
                const newIndices = { ...prev };
                carouselBlocks.forEach(({ block, index }) => {
                    const maxIndex = block.carouselImages.length - 1;
                    newIndices[index] = prev[index] >= maxIndex ? 0 : prev[index] + 1;
                });
                return newIndices;
            });
        }, 3000); // Change slide every 3 seconds

        return () => clearInterval(interval);
    }, [showDetailModal, selectedTier]);

    // Tier feature data for modal - POSITIVE SHOWCASE (only unlocked features)
    const tierData = {
        standard: {
            title: 'STANDARD',
            subtitle: 'Operasional Lengkap',
            color: 'indigo',
            accentColor: 'indigo-400',
            videoDemo: {
                title: 'Video Demo Kasir POS',
                description: 'Lihat kecepatan transaksi dan fitur cetak struk dalam aksi.',
                videoSrc: '/features/Demo-Akun-STD.webm'
            },
            blocks: [
                {
                    title: 'Informasi Fitur yang Terkunci',
                    description: 'Paket Standard sangat mumpuni untuk operasional. Namun, beberapa fitur canggih dikunci, meliputi: AI Automation, IGRIS AI Assistant, Analitik Detail & Sales, QR Code Self-Service, dan Gratis Template Database CRM. (Upgrade ke PRO untuk membuka akses).',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/Fitur Locked STD.png', label: 'Fitur Terkunci' },
                        { src: '/features/Detail Analitics STD.png', label: 'Analitik Terkunci' },
                        { src: '/features/IGRIS AI ASSISTANT Locked.png', label: 'IGRIS Terkunci' },
                        { src: '/features/Side Bar STD.png', label: 'Sidebar Terkunci' }
                    ],
                    imageLabel: 'Informasi Fitur yang Terkunci'
                },
                {
                    title: 'Customer Management & Pipeline',
                    description: 'Kelola data pelanggan secara terpusat. Pantau progres penjualan dan status prospek pelanggan dari awal hingga akhir dengan fitur Kanban Board Pipeline dan manajemen My Tasks harian.',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/Customer Database.png', label: 'Customer Database' },
                        { src: '/features/Pipline Deals.png', label: 'Pipeline Deals' },
                        { src: '/features/My Task.png', label: 'My Tasks' }
                    ],
                    imageLabel: 'Customer Management & Pipeline'
                },
                {
                    title: 'Smart POS & Operasional',
                    description: 'Sistem operasional lengkap untuk bisnis Anda. Mencakup aplikasi POS Kasir yang cepat, manajemen Database Produk, rekap Riwayat Transaksi (Penjualan), serta pencatatan Pengeluaran (Expenses).',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/Pos Kasir.png', label: 'POS Kasir' },
                        { src: '/features/Products.png', label: 'Database Produk' },
                        { src: '/features/Transactions.png', label: 'Riwayat Transaksi' },
                        { src: '/features/Expenses.png', label: 'Pengeluaran' }
                    ],
                    imageLabel: 'Smart POS & Operasional'
                },
                {
                    title: 'Manajemen Staf & Pengaturan',
                    description: 'Atur shift dan batasi hak akses tim Anda secara presisi (Pisahkan akses Owner, Kasir, dan Sales). Kelola profil toko dan pengaturan dasar sistem dengan mudah.',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/Staff Management.png', label: 'Staff Management' },
                        { src: '/features/Settings.png', label: 'Pengaturan' }
                    ],
                    imageLabel: 'Manajemen Staf & Pengaturan'
                },
                {
                    title: 'Navigasi Sistem (Standard)',
                    description: 'Tampilan sidebar menu yang rapi, memberikan akses cepat ke semua modul operasional yang tidak terkunci pada paket Standard.',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/Side Bar STD.png', label: 'Sidebar Menu' }
                    ],
                    imageLabel: 'Navigasi Sistem'
                }
            ]
        },
        pro: {
            title: 'PRO',
            subtitle: 'Business Owner',
            color: 'purple',
            accentColor: 'purple-400',
            videoDemo: {
                title: 'Video Demo AI & CRM',
                description: 'Lihat kehebatan AI Dashboard, Churn Alert, dan CRM Loyalty dalam aksi.',
                videoSrc: '/features/Demo-Akun-PRO.webm'
            },
            blocks: [
                {
                    title: 'Advanced Detailed Analytics',
                    description: 'Akses analitik mendalam yang tidak ada di paket Standard. Pantau performa bisnis dari berbagai sudut pandang, mulai dari metrik Retail operasional hingga performa tim Sales Executive Anda secara real-time dan terperinci.',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/Dashboard Retail Analitics.png', label: 'Retail Analytics' },
                        { src: '/features/Dashboard Retail Executive.png', label: 'Retail Executive' },
                        { src: '/features/Dashboard Sales Analitics.png', label: 'Sales Analytics' },
                        { src: '/features/Dashboard Sales Executive.png', label: 'Sales Executive' }
                    ],
                    imageLabel: 'Advanced Detailed Analytics'
                },
                {
                    title: 'WhatsApp AI Automation',
                    description: 'Otomatisasi marketing Anda! Fitur ini mencakup AI Intelligence (Flow Builder), Broadcast kampanye massal, Chatbot pintar yang siap membalas 24/7, serta Device Connected untuk stabilitas koneksi WhatsApp bisnis Anda.',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/AI Automations.png', label: 'WhatsApp AI Automation' }
                    ],
                    imageLabel: 'WhatsApp AI Automation'
                },
                {
                    title: 'IGRIS AI Assistant',
                    description: 'Asisten virtual cerdas yang siap memberikan insight bisnis instan. Tanyakan siapa pelanggan VIP Anda (Top Spenders) atau ringkasan performa toko, dan dapatkan jawaban akurat dalam hitungan detik.',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/IGRIS AI ASSISTANT.png', label: 'IGRIS AI Assistant' }
                    ],
                    imageLabel: 'IGRIS AI Assistant'
                },
                {
                    title: 'QR Code Self-Service',
                    description: 'Kumpulkan data pelanggan (leads) secara mudah dan otomatis melalui scan QR Code. Cetak dan letakkan di meja kasir Anda untuk integrasi database pelanggan yang mulus.',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/QR Code.png', label: 'QR Code' }
                    ],
                    imageLabel: 'QR Code Self-Service'
                },
                {
                    title: 'Gratis Template Database CRM',
                    description: 'Bonus eksklusif Tier Pro! Dapatkan akses seumur hidup ke Template Spreadsheet CRM siap pakai. Sangat cocok untuk mencatat, melacak data pelanggan, dan manajemen follow-up harian Anda.',
                    isCarousel: true,
                    carouselImages: [
                        { src: '/features/Database CRM 1.png', label: 'Database CRM 1' },
                        { src: '/features/Database CRM 2.png', label: 'Database CRM 2' }
                    ],
                    imageLabel: 'Gratis Template Database CRM'
                }
            ]
        }
    };

    // FAQ data with tier-relevant questions
    const faqData = [
        {
            question: "Bagaimana cara menginstal aplikasi Gyonara.com di perangkat saya?",
            answer: "Untuk menginstal Gyonara.com menjadi aplikasi di HP atau tablet Anda, ikuti langkah-langkah mudah berikut: 1. Buka browser Chrome di perangkat Anda. 2. Kunjungi situs gyonara.com. 3. Klik ikon tiga titik di sudut kanan atas layar Chrome. 4. Pilih opsi \"Add to Home Screen\" (Tambahkan ke Layar Utama). Dengan mengikuti langkah-langkah tersebut, Gyonara.com akan terpasang sebagai aplikasi di perangkat Anda dan siap diakses kapan saja dengan cepat."
        },
        {
            question: "Bagaimana cara server WhatsApp dan Bot AI Gyonara berjalan otomatis 24/7?",
            answer: "Agar fitur AI Automation dan pengiriman struk WA tidak terputus dan bisa berjalan 24 jam nonstop, Anda harus menghubungkan perangkat Anda terlebih dahulu: 1. Masuk ke menu AI Automation. 2. Buka tab Device Connection. 3. Lakukan scan QR Code yang muncul menggunakan WhatsApp toko Anda. Syarat utamanya: Selama HP yang berisi nomor WhatsApp toko Anda memiliki koneksi internet, sistem bot dan pengiriman struk kami akan terus bekerja 24/7 secara otomatis, meskipun aplikasi Gyonara, web browser, atau laptop kasir Anda sedang ditutup!"
        },
        {
            question: "Bagaimana cara membeli akses atau berlangganan aplikasi Gyonara?",
            answer: "Untuk bergabung dan mendapatkan akses penuh ke sistem Gyonara, Anda bisa mengikuti alur pembelian berikut: 1. Pilih paket berlangganan yang Anda inginkan di halaman kami. 2. Isi formulir checkout dengan data yang diperlukan. 3. Selesaikan pembayaran melalui Payment Link yang disediakan. 4. Setelah pembayaran berhasil diverifikasi, Anda akan langsung mendapatkan Lisensi dan Link Aktivasi yang dikirimkan ke email Anda. 5. Klik link aktivasi tersebut, lakukan login, dan aplikasi Gyonara siap untuk langsung digunakan di bisnis Anda!"
        },
        {
            question: "Bagaimana cara kerja AI Assistant-nya?",
            answer: "AI Gyonara menganalisa data penjualan Anda secara otomatis. Dia akan memprediksi stok yang perlu dibeli, mengenali jam sibuk, dan menyarankan promo untuk pelanggan spesifik."
        },
        {
            question: "Apakah data saya aman?",
            answer: "Sangat aman. Data Anda dienkripsi dengan standar keamanan cloud tingkat tinggi. Kami juga melakukan backup berkala untuk memastikan data transaksi Anda tidak hilang."
        },
        {
            question: "Bisakah saya upgrade dari Standard ke Pro?",
            answer: "Tentu saja bisa kapanpun. Anda hanya perlu membayar selisih harganya saja. Data Anda tidak akan hilang saat upgrade."
        }
    ];


    // Testimonial data
    const testimonials = [
        {
            name: "Ahmad Nur Faiza",
            business: "Owner Samoodku - Yogyakarta",
            avatar: "AF",
            image: "/features/testimoni-2.jpeg",
            quote: "Semenjak pakai Smart POS dari Gyonara, operasional F&B saya jadi super lancar! Yang paling bikin takjub itu laporan keuangannya jadi jauh lebih tertata berkat fitur dashboard analitik yang sangat lengkap. Sekarang pantau omzet dan performa bisnis harian jadi gampang banget!",
            highlight: "Smart POS & Laporan Keuangan"
        },
        {
            name: "Gulam Hazmin",
            business: "Owner Minimalistic - Yogyakarta",
            avatar: "GH",
            image: "/features/testimoni-1.jpeg",
            quote: "Sangat recommended! Udah coba pakai untuk operasional bisnis dan hasilnya bagus banget. Yang paling bikin takjub itu fitur IGRIS AI Assistant-nya, bener-bener ngebantu nganalisa performa penjualan secara instan. Ditambah lagi AI Automation-nya bikin follow-up customer jadi serba otomatis. Gyonara bener-bener solusi cerdas buat ningkatin skala bisnis!",
            highlight: "AI & Otomatisasi"
        }
    ];

    // Open detail modal
    const openDetailModal = (tier) => {
        setSelectedTier(tier);
        setShowDetailModal(true);
        document.body.style.overflow = 'hidden';
    };

    // Close detail modal
    const closeDetailModal = () => {
        setShowDetailModal(false);
        setSelectedTier(null);
        document.body.style.overflow = 'auto';
    };

    // Toggle FAQ
    const toggleFaq = (index) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

    // Fade-in animation on scroll
    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in-up');
                        entry.target.classList.remove('opacity-0', 'translate-y-8');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        document.querySelectorAll('.fade-section').forEach((el) => {
            observerRef.current?.observe(el);
        });

        return () => observerRef.current?.disconnect();
    }, []);

    const scrollToFeatures = () => {
        document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToPricing = () => {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToFaq = () => {
        document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-white font-sans">
            {/* Custom CSS */}
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(-1deg); }
                    50% { transform: translateY(-15px) rotate(1deg); }
                }
                @keyframes glow-pulse {
                    0%, 100% { box-shadow: 0 0 30px rgba(99, 102, 241, 0.3); }
                    50% { box-shadow: 0 0 60px rgba(99, 102, 241, 0.5); }
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes wa-pulse {
                    0%, 100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
                    50% { box-shadow: 0 0 0 15px rgba(37, 211, 102, 0); }
                }
                @keyframes modal-fade-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-float { animation: float 6s ease-in-out infinite; }
                .animate-glow { animation: glow-pulse 3s ease-in-out infinite; }
                .animate-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; }
                .animate-wa-pulse { animation: wa-pulse 2s ease-in-out infinite; }
                .animate-modal { animation: modal-fade-in 0.3s ease-out forwards; }
                
                .card-hover { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
                .card-hover:hover { 
                    transform: translateY(-8px); 
                    border-color: rgba(99, 102, 241, 0.5);
                    box-shadow: 0 25px 50px -12px rgba(99, 102, 241, 0.25);
                }
                .glass-card {
                    background: rgba(30, 41, 59, 0.6);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(148, 163, 184, 0.1);
                }
                .glass-card:hover {
                    background: rgba(30, 41, 59, 0.8);
                    border-color: rgba(99, 102, 241, 0.4);
                }
                .btn-glow:hover {
                    box-shadow: 0 0 40px rgba(99, 102, 241, 0.6);
                }
                .text-gradient {
                    background: linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #f472b6 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .accordion-content {
                    max-height: 0;
                    overflow: hidden;
                    transition: max-height 0.3s ease-out, padding 0.3s ease-out;
                }
                .accordion-content.open {
                    max-height: 500px;
                }
            `}</style>

            {/* ============ FIXED NAVBAR ============ */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a]/80 backdrop-blur-xl border-b border-slate-800">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <img src="/gyonaralogo.png" alt="Gyonara SDK Logo" className="h-10 w-auto object-contain" />
                            <span className="text-xl font-bold"><span className="text-blue-500">Gyonara</span> <span className="text-white">CRM</span></span>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => navigate('/role-selection')}
                                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all btn-glow"
                            >
                                Masuk
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* ============ HERO SECTION ============ */}
            <section className="relative pt-32 pb-24 overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/50 via-transparent to-transparent"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]"></div>

                <div className="relative max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Text */}
                        <div className="space-y-8 fade-section opacity-0 translate-y-8">

                            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight">
                                Pelanggan Datang Sekali, <br />
                                <span className="text-gradient">Lalu Hilang?</span>
                                <br />
                                <span className="text-slate-400 text-3xl lg:text-4xl">Itu Masalah Anda.</span>
                            </h1>

                            <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
                                Gyonara CRM adalah <strong className="text-white">Aplikasi CRM</strong> yang mengubah
                                Transaksi Kasir menjadi Database Pelanggan Setia.
                                <span className="text-indigo-400"> Jangan biarkan pembeli pergi tanpa jejak.</span>
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <button
                                    onClick={scrollToPricing}
                                    className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-500/30 btn-glow flex items-center gap-2"
                                >
                                    Lihat Harga
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={scrollToFeatures}
                                    className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-2xl transition-all border border-slate-700 hover:border-slate-500"
                                >
                                    Lihat Fitur CRM
                                </button>
                            </div>
                        </div>

                        {/* Right: Floating Video Demo with Glow */}
                        <div className="relative fade-section opacity-0 translate-y-8 w-full">
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-3xl blur-3xl animate-glow"></div>
                            <div className="relative animate-float w-full shadow-2xl rounded-2xl">
                                <video
                                    src="/features/Video-Launching-Gyonara-5mb.webm"
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    controls
                                    className="w-full h-full object-cover rounded-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ PAIN POINTS SECTION ============ */}
            <section className="py-24 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent"></div>

                <div className="relative max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16 fade-section opacity-0 translate-y-8">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Masalah yang <span className="text-red-400">Membunuh</span> Bisnis Anda
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            Anda tidak butuh lebih banyak pembeli baru. Anda butuh pembeli lama yang kembali.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 fade-section opacity-0 translate-y-8">
                        {/* Pain 1: Database Buta */}
                        <div className="card-hover glass-card rounded-2xl p-8 text-center flex flex-col items-center">
                            <div className="w-14 h-14 bg-red-500/20 rounded-2xl flex items-center justify-center mb-6">
                                <Database className="w-7 h-7 text-red-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">Database Buta</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Anda punya ribuan pembeli, tapi tidak tahu siapa yang paling royal
                                <span className="text-amber-400"> (Top Spender)</span> dan siapa yang sudah lama tidak kembali
                                <span className="text-red-400"> (Churn)</span>.
                            </p>
                        </div>

                        {/* Pain 2: Promosi Spam */}
                        <div className="card-hover glass-card rounded-2xl p-8 text-center flex flex-col items-center">
                            <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center mb-6">
                                <MessageCircle className="w-7 h-7 text-orange-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">Promosi Spam</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Broadcast WA ke sembarang orang? Itu buang uang. Gyonara CRM memberitahu
                                <span className="text-indigo-400"> siapa yang harus dihubungi</span> dan
                                <span className="text-green-400"> apa tawarannya</span>.
                            </p>
                        </div>

                        {/* Pain 3: Kasir Polos */}
                        <div className="card-hover glass-card rounded-2xl p-8 text-center flex flex-col items-center">
                            <div className="w-14 h-14 bg-slate-500/20 rounded-2xl flex items-center justify-center mb-6">
                                <BarChart3 className="w-7 h-7 text-slate-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">Kasir Cuma Pencatat Duit</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Kasir biasa hanya mencatat angka. Gyonara CRM mencatat
                                <span className="text-purple-400"> Perilaku Pembeli</span> — apa yang dibeli,
                                kapan, dan berapa sering.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ KILLER FEATURE / USP SECTION ============ */}
            <section id="features" className="py-24 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/30 via-purple-950/20 to-indigo-950/30"></div>

                <div className="relative max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16 fade-section opacity-0 translate-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium mb-6">
                            <Zap className="w-4 h-4" />
                            The Killer Feature
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Kenapa Gyonara CRM <span className="text-gradient">Berbeda?</span>
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            Satu-satunya sistem dimana <strong className="text-white">POS bekerja untuk CRM</strong>.
                            Data pelanggan terupdate otomatis setiap kali struk dicetak.
                        </p>
                    </div>

                    {/* Flow Diagram */}
                    <div className="grid md:grid-cols-3 gap-6 fade-section opacity-0 translate-y-8">
                        {/* Step 1: Input Kasir */}
                        <div className="glass-card rounded-2xl p-8 text-center relative">
                            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Target className="w-8 h-8 text-blue-400" />
                            </div>
                            <div className="absolute -top-3 -left-3 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
                            <h3 className="text-xl font-bold mb-3">Input di Kasir</h3>
                            <p className="text-slate-400 text-sm">Transaksi terjadi. Customer checkout seperti biasa.</p>

                            {/* Arrow */}
                            <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 text-indigo-500">
                                <ArrowRightCircle className="w-8 h-8" />
                            </div>
                        </div>

                        {/* Step 2: Data Terolah */}
                        <div className="glass-card rounded-2xl p-8 text-center relative border-indigo-500/30">
                            <div className="w-16 h-16 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Brain className="w-8 h-8 text-indigo-400" />
                            </div>
                            <div className="absolute -top-3 -left-3 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
                            <h3 className="text-xl font-bold mb-3">Data Terolah</h3>
                            <p className="text-slate-400 text-sm">Sistem otomatis menghitung Tiering, Poin, dan Riwayat Pembelian.</p>

                            {/* Arrow */}
                            <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 text-purple-500">
                                <ArrowRightCircle className="w-8 h-8" />
                            </div>
                        </div>

                        {/* Step 3: Action Plan */}
                        <div className="glass-card rounded-2xl p-8 text-center relative">
                            <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <UserCheck className="w-8 h-8 text-purple-400" />
                            </div>
                            <div className="absolute -top-3 -left-3 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">3</div>
                            <h3 className="text-xl font-bold mb-3">Action Plan</h3>
                            <p className="text-slate-400 text-sm">AI memberi saran Follow-up: kapan harus hubungi, apa penawaran yang tepat.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ THE BIG SIX: ULTIMATE FEATURES ============ */}
            <section className="py-24 relative overflow-hidden">
                {/* Background Glow Effects */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[150px]"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]"></div>
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[100px]"></div>

                <div className="relative max-w-7xl mx-auto px-6">
                    {/* Section Header */}
                    <div className="text-center mb-16 fade-section opacity-0 translate-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full text-amber-300 text-sm font-medium mb-6">
                            <Sparkles className="w-4 h-4" />
                            THE BIG SIX
                        </div>
                        <h2 className="text-3xl lg:text-5xl font-extrabold mb-4">
                            Bukan Sekedar Kasir. <br />
                            <span className="text-gradient">Ini Mesin Pertumbuhan Bisnis.</span>
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            6 Fitur Canggih yang <strong className="text-white">tidak akan Anda temukan</strong> di aplikasi kasir biasa.
                        </p>
                    </div>

                    {/* 6 Feature Cards Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 fade-section opacity-0 translate-y-8">

                        {/* Card 1: AI Sales Prediction */}
                        <div className="group relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 transition-all duration-300 hover:scale-105 hover:border-indigo-500/50 hover:shadow-[0_0_40px_rgba(99,102,241,0.3)] text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform">
                                <LineChart className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">AI Sales Prediction</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Jangan menebak masa depan. AI kami memprediksi omset Anda <span className="text-indigo-400">7 hari ke depan</span> dengan akurasi tinggi. Stok barang lebih cerdas, <span className="text-green-400">anti boncos</span>.
                            </p>
                        </div>

                        {/* Card 2: Anti-Churn Detector */}
                        <div className="group relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 transition-all duration-300 hover:scale-105 hover:border-red-500/50 hover:shadow-[0_0_40px_rgba(239,68,68,0.3)] text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-red-500/30 group-hover:scale-110 transition-transform">
                                <AlertTriangle className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Anti-Churn Detector</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Alarm otomatis menyala saat pelanggan setia <span className="text-red-400">mulai jarang datang</span>. Selamatkan mereka dengan promo personal sebelum pindah ke kompetitor.
                            </p>
                        </div>

                        {/* Card 3: Smart Fraud Protection */}
                        <div className="group relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 transition-all duration-300 hover:scale-105 hover:border-emerald-500/50 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)] text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Smart Fraud Protection</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Tidur nyenyak tanpa takut dicurangi. Sistem mencatat setiap <span className="text-emerald-400">penghapusan pesanan mencurigakan</span> dan membatasi akses sensitif karyawan.
                            </p>
                        </div>

                        {/* Card 4: 1-Click WA Broadcast */}
                        <div className="group relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 transition-all duration-300 hover:scale-105 hover:border-green-500/50 hover:shadow-[0_0_40px_rgba(34,197,94,0.3)] text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform">
                                <Send className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">1-Click WA Broadcast</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Ubah data menjadi uang. Kirim promo massal ke <span className="text-green-400">ribuan database pelanggan</span> Anda langsung dari aplikasi. Tanpa simpan nomor manual.
                            </p>
                        </div>

                        {/* Card 5: Smart Product Bundling */}
                        <div className="group relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 transition-all duration-300 hover:scale-105 hover:border-amber-500/50 hover:shadow-[0_0_40px_rgba(245,158,11,0.3)] text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
                                <ShoppingBasket className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Smart Product Bundling</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Bingung bikin paket hemat? AI menganalisa <span className="text-amber-400">"Siapa beli Kopi, pasti beli Roti"</span>. Temukan kombinasi produk paling cuan untuk paket bundling.
                            </p>
                        </div>

                        {/* Card 6: Gamified Loyalty Level */}
                        <div className="group relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 transition-all duration-300 hover:scale-105 hover:border-purple-500/50 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform">
                                <Trophy className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Gamified Loyalty Level</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Bikin pelanggan kecanduan belanja. Status member <span className="text-purple-400">(Bronze/Silver/Gold)</span> naik otomatis sesuai total transaksi mereka. Tanpa hitung manual.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ MULTI-DEVICE SUPPORT SECTION ============ */}
            <section className="py-24 relative bg-slate-900/80">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent"></div>
                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[100px]"></div>
                <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px]"></div>

                <div className="relative max-w-6xl mx-auto px-6">
                    {/* Header */}
                    <div className="text-center mb-16 fade-section opacity-0 translate-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300 text-sm font-medium mb-6">
                            📱💻 Multi-Platform
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Satu Akun. <span className="text-gradient">Akses dari Perangkat Apa Saja.</span>
                        </h2>
                        <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
                            Berbasis Web & PWA. Tidak perlu instalasi berat. Kelola bisnis dari <span className="text-blue-400">HP saat di jalan</span>, atau dari <span className="text-purple-400">Laptop saat di kantor</span>. Data tersinkronisasi real-time.
                            <br /><br />
                            <span className="font-bold text-white">Tampilan dan pengalaman penggunaan lebih sempurna dan maksimal di perangkat Tablet & Desktop.</span>
                        </p>
                    </div>

                    {/* Device Icons with Connecting Lines */}
                    <div className="flex items-center justify-center gap-4 md:gap-8 lg:gap-16 fade-section opacity-0 translate-y-8">
                        {/* Smartphone */}
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 md:w-28 md:h-28 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-2xl flex items-center justify-center backdrop-blur-xl hover:scale-110 transition-transform hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                                <Smartphone className="w-10 h-10 md:w-14 md:h-14 text-blue-400" />
                            </div>
                            <span className="text-slate-400 text-sm mt-3 font-medium">Smartphone</span>
                        </div>

                        {/* Arrow 1 */}
                        <div className="flex-shrink-0 text-slate-600">
                            <ArrowRightLeft className="w-6 h-6 md:w-8 md:h-8 text-indigo-500/50" />
                        </div>

                        {/* Tablet */}
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 md:w-28 md:h-28 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-2xl flex items-center justify-center backdrop-blur-xl hover:scale-110 transition-transform hover:border-indigo-400/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                                <Tablet className="w-10 h-10 md:w-14 md:h-14 text-indigo-400" />
                            </div>
                            <span className="text-slate-400 text-sm mt-3 font-medium">Tablet</span>
                        </div>

                        {/* Arrow 2 */}
                        <div className="flex-shrink-0 text-slate-600">
                            <ArrowRightLeft className="w-6 h-6 md:w-8 md:h-8 text-purple-500/50" />
                        </div>

                        {/* Desktop/Laptop */}
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 md:w-28 md:h-28 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl flex items-center justify-center backdrop-blur-xl hover:scale-110 transition-transform hover:border-purple-400/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                                <Monitor className="w-10 h-10 md:w-14 md:h-14 text-purple-400" />
                            </div>
                            <span className="text-slate-400 text-sm mt-3 font-medium">Laptop/Desktop</span>
                        </div>
                    </div>

                    {/* Feature Badges */}
                    <div className="flex flex-wrap justify-center gap-4 mt-12 fade-section opacity-0 translate-y-8">
                        <div className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-slate-300 text-sm flex items-center gap-2">
                            <Check className="w-4 h-4 text-green-400" />
                            PWA Ready
                        </div>
                        <div className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-slate-300 text-sm flex items-center gap-2">
                            <Check className="w-4 h-4 text-green-400" />
                            Real-time Sync
                        </div>
                        <div className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-slate-300 text-sm flex items-center gap-2">
                            <Check className="w-4 h-4 text-green-400" />
                            Zero Installation
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ TARGET BUSINESS USE CASES SECTION ============ */}
            <section className="py-24 relative overflow-hidden">
                {/* Background Glow Effects */}
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px]"></div>

                <div className="relative max-w-7xl mx-auto px-6">
                    {/* Header */}
                    <div className="text-center mb-16 fade-section opacity-0 translate-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-indigo-500/20 border border-amber-500/30 rounded-full text-amber-300 text-sm font-medium mb-6">
                            🎯 Siapa Yang Cocok?
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Didesain untuk Berbagai <span className="text-gradient">Model Bisnis UMKM.</span>
                        </h2>
                    </div>

                    {/* 2-Column Split View */}
                    <div className="grid md:grid-cols-2 gap-6 lg:gap-8 fade-section opacity-0 translate-y-8">

                        {/* LEFT COLUMN: Retail/Cafe (POS Heavy) */}
                        <div className="group relative bg-slate-800/40 backdrop-blur-xl rounded-3xl p-8 border border-amber-500/20 hover:border-amber-500/40 transition-all hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]">
                            {/* Glow overlay */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <div className="relative z-10">
                                {/* Icon & Title */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                                        <Coffee className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">Untuk Cafe, Resto, & Toko Retail</h3>
                                        <p className="text-amber-400/80 text-sm mt-1">POS Heavy</p>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-slate-400 leading-relaxed mb-6">
                                    Fokus pada <span className="text-amber-400">kecepatan transaksi</span> dan <span className="text-orange-400">manajemen stok harian</span>. Cocok untuk bisnis dengan volume transaksi tinggi.
                                </p>

                                {/* Feature List */}
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-4 h-4 text-green-400" />
                                        </div>
                                        <span className="text-slate-300">Kasir Cepat + Cetak Struk Bluetooth</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-4 h-4 text-green-400" />
                                        </div>
                                        <span className="text-slate-300">Manajemen Meja/Antrian (Basic)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-4 h-4 text-green-400" />
                                        </div>
                                        <span className="text-slate-300">Laporan Tutup Kasir Harian</span>
                                    </li>
                                </ul>

                                {/* Visual Indicator */}
                                <div className="mt-8 pt-6 border-t border-slate-700/50">
                                    <div className="flex items-center gap-3">
                                        <Store className="w-5 h-5 text-amber-400" />
                                        <span className="text-sm text-slate-500">Ideal: Warkop, Cafe, Toko Kelontong, Restoran</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: Jasa/Sales (CRM Heavy) */}
                        <div className="group relative bg-slate-800/40 backdrop-blur-xl rounded-3xl p-8 border border-indigo-500/20 hover:border-indigo-500/40 transition-all hover:shadow-[0_0_40px_rgba(99,102,241,0.15)]">
                            {/* Glow overlay */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <div className="relative z-10">
                                {/* Icon & Title */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                                        <Briefcase className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">Untuk Jasa Professional, Sales, & Agen</h3>
                                        <p className="text-indigo-400/80 text-sm mt-1">CRM Heavy</p>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-slate-400 leading-relaxed mb-6">
                                    Fokus pada <span className="text-indigo-400">manajemen database klien</span> dan <span className="text-purple-400">pipeline penjualan</span>. Perfect untuk bisnis berbasis relasi.
                                </p>

                                {/* Feature List */}
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-4 h-4 text-green-400" />
                                        </div>
                                        <span className="text-slate-300">Database Pelanggan Lengkap (CRM)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-4 h-4 text-green-400" />
                                        </div>
                                        <span className="text-slate-300">Kanban Pipeline (Prospek → Deal)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-4 h-4 text-green-400" />
                                        </div>
                                        <span className="text-slate-300">Follow-up Reminder & Broadcast</span>
                                    </li>
                                </ul>

                                {/* Visual Indicator */}
                                <div className="mt-8 pt-6 border-t border-slate-700/50">
                                    <div className="flex items-center gap-3">
                                        <Briefcase className="w-5 h-5 text-indigo-400" />
                                        <span className="text-sm text-slate-500">Ideal: Agen Properti, Jasa Konsultan, Sales Freelance</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ PRICING SECTION ============ */}
            <section id="pricing" className="py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16 fade-section opacity-0 translate-y-8">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Investasi untuk <span className="text-gradient">Pelanggan Setia</span>
                        </h2>
                        <p className="text-slate-400 text-lg">Sekali bayar. Akses selamanya. Tanpa biaya bulanan.</p>
                    </div>

                    {/* --- FOMO PROGRESS BAR START --- */}
                    <div className="max-w-md mx-auto mb-12 fade-section opacity-0 translate-y-8">
                        <div className="animate-pulse">
                            <div className="text-center mb-2">
                                <span className="font-bold text-red-400 text-sm">🔥 Sisa Kuota Early Bird: {soldCount}/100 Orang Pertama</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-3">
                                <div
                                    className="bg-gradient-to-r from-red-500 to-orange-500 h-3 rounded-full transition-all duration-1000"
                                    style={{ width: `${soldCount}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                    {/* --- FOMO PROGRESS BAR END --- */}

                    <div className="grid lg:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto fade-section opacity-0 translate-y-8">

                        {/* STANDARD TIER - BEST SELLER */}
                        <div className="card-hover glass-card rounded-3xl relative flex flex-col border-2 border-indigo-500/50 shadow-xl shadow-indigo-500/10">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                                <span className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold rounded-full flex items-center gap-1 shadow-lg">
                                    <Star className="w-4 h-4" />
                                    PALING LARIS
                                </span>
                            </div>

                            <div className="p-8 flex-1 flex flex-col pt-10">
                                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-sm font-medium rounded-full w-fit mb-4">
                                    Operasional Lengkap
                                </span>
                                <h3 className="text-2xl font-bold mb-2">STANDARD</h3>
                                <p className="text-slate-400 mb-6 flex-grow-0">
                                    Siap jualan! Solusi lengkap untuk operasional harian.
                                </p>

                                <ul className="space-y-3 mb-8 flex-1">
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">✅ Semua Fitur Basic</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="font-semibold text-green-400">POS Kasir + Cetak Struk</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">Laporan Laba Rugi & Expense</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">Manajemen Staff/Karyawan</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">CRM Kanban Pipeline</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-500">
                                        <X className="w-5 h-5 text-red-500/50 flex-shrink-0 mt-0.5" />
                                        <span className="line-through">AI Automation</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-500">
                                        <X className="w-5 h-5 text-red-500/50 flex-shrink-0 mt-0.5" />
                                        <span className="line-through">IGRIS AI Assistant</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-500">
                                        <X className="w-5 h-5 text-red-500/50 flex-shrink-0 mt-0.5" />
                                        <span className="line-through">Analitik Detail dan Analitik Sales</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-500">
                                        <X className="w-5 h-5 text-red-500/50 flex-shrink-0 mt-0.5" />
                                        <span className="line-through">QR Code Self-Service</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-500">
                                        <X className="w-5 h-5 text-red-500/50 flex-shrink-0 mt-0.5" />
                                        <span className="line-through">Gratis Template Database CRM</span>
                                    </li>
                                </ul>

                                <div className="mt-auto pt-6 border-t border-indigo-500/30">
                                    <div className="mb-4">
                                        <div className="inline-block animate-pulse bg-red-500 text-white font-bold px-3 py-1 rounded-full text-xs mb-2">🔥 EARLY BIRD</div>
                                        <span className="text-lg text-slate-500 line-through block">Rp 4.499.000</span>
                                        <span className="text-4xl font-extrabold text-indigo-400">Rp 1.999.000</span>
                                        <span className="text-slate-500 ml-2">sekali bayar</span>
                                    </div>
                                    <button
                                        onClick={() => navigate('/checkout?tier=Standard')}
                                        className="block w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-center font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/30 btn-glow"
                                    >
                                        Beli Standard
                                    </button>
                                    <button
                                        onClick={() => openDetailModal('standard')}
                                        className="w-full mt-3 py-3 bg-indigo-900/30 hover:bg-indigo-800/50 border border-indigo-500/40 hover:border-indigo-400 text-indigo-300 hover:text-white text-sm font-medium rounded-xl transition-all flex items-center justify-center gap-2"
                                    >
                                        <Image className="w-4 h-4" />
                                        Lihat Detail Visual & Fitur
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* PRO TIER */}
                        <div className="card-hover glass-card rounded-3xl flex flex-col border border-purple-500/30 relative">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                                <span className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold rounded-full flex items-center gap-1 shadow-lg">
                                    <Crown className="w-4 h-4" />
                                    BEST VALUE
                                </span>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-sm font-medium rounded-full w-fit mb-4 flex items-center gap-1">
                                    <Crown className="w-4 h-4" />
                                    Business Owner
                                </span>
                                <h3 className="text-2xl font-bold mb-2">PRO</h3>
                                <p className="text-slate-400 mb-6 flex-grow-0">
                                    Kendali penuh dengan Analisa AI canggih.
                                </p>

                                <ul className="space-y-3 mb-8 flex-1">
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="font-bold text-purple-400">🔓 AKSES TOTAL (ALL UNLOCKED)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">AI Sales Forecast (Ramalan Omset)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">Churn Alert & Top Spender</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">Staff Leaderboard & Fraud Detection</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">CRM Loyalty & Campaign</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">Gratis Template Database CRM</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">AI Automation</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">IGRIS AI Assistant</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">QR Code Self-Service</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Award className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-amber-400 font-medium">Priority Support</span>
                                    </li>
                                </ul>

                                <div className="mt-auto pt-6 border-t border-purple-500/30">
                                    <div className="mb-4">
                                        <div className="inline-block animate-pulse bg-red-500 text-white font-bold px-3 py-1 rounded-full text-xs mb-2">🔥 EARLY BIRD</div>
                                        <span className="text-lg text-slate-500 line-through block">Rp 5.000.000</span>
                                        <span className="text-4xl font-extrabold text-purple-400">Rp 2.499.000</span>
                                        <span className="text-slate-500 ml-2">sekali bayar</span>
                                    </div>
                                    <button
                                        onClick={() => navigate('/checkout?tier=Pro')}
                                        className="block w-full py-4 bg-purple-600 hover:bg-purple-500 text-white text-center font-bold rounded-xl transition-all shadow-lg shadow-purple-500/30"
                                    >
                                        Beli Pro
                                    </button>
                                    <button
                                        onClick={() => openDetailModal('pro')}
                                        className="w-full mt-3 py-3 bg-purple-900/30 hover:bg-purple-800/50 border border-purple-500/40 hover:border-purple-400 text-purple-300 hover:text-white text-sm font-medium rounded-xl transition-all flex items-center justify-center gap-2"
                                    >
                                        <Image className="w-4 h-4" />
                                        Lihat Detail Visual & Fitur
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ REAL TESTIMONIALS SECTION (PLACEHOLDER - HIDDEN FOR LAUNCH) ============ */}
            {/* 
            ==================================================================================
            DEVELOPER NOTE: 
            - Untuk meng-UNHIDE section ini, hapus komentar {/* dan * /} di atas dan bawah
            - Ganti placeholder dengan screenshot WA asli
            - File gambar bisa diletakkan di folder /public/testimonials/
            ==================================================================================
            
            <section className="py-24 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/30 to-transparent"></div>

                <div className="relative max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16 fade-section opacity-0 translate-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-300 text-sm font-medium mb-6">
                            💬📸 Bukti Nyata
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Apa Kata <span className="text-gradient">Mereka?</span>
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            Screenshot asli dari pelanggan kami yang puas.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 fade-section opacity-0 translate-y-8">
                        <div className="aspect-[9/16] bg-slate-800/40 backdrop-blur-xl rounded-2xl border border-slate-600/50 flex flex-col items-center justify-center p-6 hover:border-green-500/30 transition-all group">
                            <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                                <MessageSquare className="w-8 h-8 text-slate-500 group-hover:text-green-400 transition-colors" />
                            </div>
                            <span className="text-slate-500 text-center text-sm">Tempat Screenshot Testimoni WA Asli #1</span>
                            <span className="text-slate-600 text-xs mt-2">9:16 Portrait Ratio</span>
                        </div>

                        <div className="aspect-[9/16] bg-slate-800/40 backdrop-blur-xl rounded-2xl border border-slate-600/50 flex flex-col items-center justify-center p-6 hover:border-green-500/30 transition-all group">
                            <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                                <MessageSquare className="w-8 h-8 text-slate-500 group-hover:text-green-400 transition-colors" />
                            </div>
                            <span className="text-slate-500 text-center text-sm">Tempat Screenshot Testimoni WA Asli #2</span>
                            <span className="text-slate-600 text-xs mt-2">9:16 Portrait Ratio</span>
                        </div>

                        <div className="aspect-[9/16] bg-slate-800/40 backdrop-blur-xl rounded-2xl border border-slate-600/50 flex flex-col items-center justify-center p-6 hover:border-green-500/30 transition-all group">
                            <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                                <MessageSquare className="w-8 h-8 text-slate-500 group-hover:text-green-400 transition-colors" />
                            </div>
                            <span className="text-slate-500 text-center text-sm">Tempat Screenshot Testimoni WA Asli #3</span>
                            <span className="text-slate-600 text-xs mt-2">9:16 Portrait Ratio</span>
                        </div>
                    </div>

                    <p className="text-center text-slate-600 text-xs mt-8 italic">
                        💡 Developer Note: Ganti placeholder di atas dengan &lt;img src="/testimonials/testi-1.png" /&gt; dst.
                    </p>
                </div>
            </section>
            */}

            {/* ============ TESTIMONIALS SECTION ============ */}
            <section id="testimonials" className="py-24 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent"></div>

                <div className="relative max-w-4xl mx-auto px-6">
                    <div className="text-center mb-16 fade-section opacity-0 translate-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-300 text-sm font-medium mb-6">
                            <Quote className="w-4 h-4" />
                            Testimoni Pengguna
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Apa Kata <span className="text-gradient">Pemilik Usaha?</span>
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            Mereka sudah merasakan manfaat Gyonara CRM untuk bisnis mereka.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 fade-section opacity-0 translate-y-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="card-hover glass-card rounded-2xl p-8 relative h-fit">
                                {/* Quote Icon */}
                                <div className="absolute -top-4 -left-2 text-indigo-500/30">
                                    <Quote className="w-12 h-12" />
                                </div>

                                {/* Image (If Any) */}
                                {testimonial.image && (
                                    <div className="mb-6 relative z-10 w-full overflow-hidden rounded-xl border border-slate-700/50">
                                        <img
                                            src={testimonial.image}
                                            alt={`Testimoni dari ${testimonial.name}`}
                                            className="w-full h-auto object-cover"
                                        />
                                    </div>
                                )}

                                {/* Content */}
                                <p className="text-slate-300 leading-relaxed mb-6 relative z-10">
                                    "{testimonial.quote}"
                                </p>

                                {/* Highlight Badge */}
                                <div className="mb-4">
                                    <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-medium rounded-full">
                                        ⭐ {testimonial.highlight}
                                    </span>
                                </div>

                                {/* Author */}
                                <div className="flex items-center gap-3 border-t border-slate-700/50 pt-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                        {testimonial.avatar}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-white">{testimonial.name}</p>
                                        <p className="text-slate-400 text-sm">{testimonial.business}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ FAQ SECTION ============ */}
            <section id="faq" className="py-24 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/20 via-purple-950/10 to-indigo-950/20"></div>

                <div className="relative max-w-4xl mx-auto px-6">
                    <div className="text-center mb-16 fade-section opacity-0 translate-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-300 text-sm font-medium mb-6">
                            ❓ FAQ
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Pertanyaan <span className="text-gradient">Yang Sering Ditanyakan</span>
                        </h2>
                        <p className="text-slate-400 text-lg">
                            Jawaban untuk pertanyaan umum seputar Gyonara CRM.
                        </p>
                    </div>

                    <div className="space-y-4 fade-section opacity-0 translate-y-8">
                        {faqData.map((faq, index) => (
                            <div
                                key={index}
                                className="glass-card rounded-2xl overflow-hidden transition-all"
                            >
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-800/30 transition-colors"
                                >
                                    <span className="font-semibold text-white pr-4">{faq.question}</span>
                                    {openFaqIndex === index ? (
                                        <ChevronUp className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                    )}
                                </button>
                                <div className={`accordion-content ${openFaqIndex === index ? 'open' : ''}`}>
                                    <div className="px-6 pb-6 pt-0">
                                        <p className="text-slate-400 leading-relaxed">{faq.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ UPGRADE BANNER ============ */}
            <section className="py-16 bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 fade-section opacity-0 translate-y-8">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm font-medium mb-6">
                        <TrendingUp className="w-4 h-4" />
                        Upgrade Kapan Saja
                    </div>

                    <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                        Sudah beli Basic dan ingin Upgrade?
                    </h2>
                    <p className="text-indigo-200 text-lg mb-8 max-w-2xl mx-auto">
                        Tenang, Anda tidak perlu bayar harga penuh. Cukup bayar selisihnya.
                    </p>

                    <a
                        href="https://wa.me/628980506982?text=Halo%20Admin,%20saya%20sudah%20beli%20paket%20dan%20ingin%20upgrade."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-bold rounded-2xl transition-all shadow-xl shadow-green-500/25"
                    >
                        <MessageCircle className="w-5 h-5" />
                        Hubungi Admin via WhatsApp
                    </a>
                </div>
            </section>

            {/* ============ FOOTER (3-COLUMN) ============ */}
            <footer className="py-16 border-t border-slate-800 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Quote */}
                    <div className="text-center mb-12">
                        <p className="text-2xl font-medium text-slate-400 italic">
                            "Berhenti mengejar pembeli baru. <span className="text-white">Mulai rawat pembeli lama.</span>"
                        </p>
                    </div>

                    {/* 3 Column Grid */}
                    <div className="grid md:grid-cols-3 gap-12 mb-12">
                        {/* Column 1: Brand */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <img src="/gyonaralogo.png" alt="Gyonara SDK Logo" className="h-10 w-auto object-contain" />
                                <div>
                                    <p className="font-bold"><span className="text-blue-500">Gyonara</span> <span className="text-white">CRM</span></p>
                                    <p className="text-slate-500 text-sm">Customer Relationship Management</p>
                                </div>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Aplikasi CRM & POS all-in-one untuk UMKM Indonesia. Ubah transaksi kasir menjadi database pelanggan setia.
                            </p>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div>
                            <h4 className="font-bold text-white mb-4">Quick Links</h4>
                            <ul className="space-y-3">
                                <li>
                                    <button onClick={scrollToFeatures} className="text-slate-400 hover:text-indigo-400 transition-colors text-sm flex items-center gap-2">
                                        <ExternalLink className="w-4 h-4" />
                                        Fitur CRM
                                    </button>
                                </li>
                                <li>
                                    <button onClick={scrollToPricing} className="text-slate-400 hover:text-indigo-400 transition-colors text-sm flex items-center gap-2">
                                        <ExternalLink className="w-4 h-4" />
                                        Harga & Paket
                                    </button>
                                </li>
                                <li>
                                    <button onClick={scrollToFaq} className="text-slate-400 hover:text-indigo-400 transition-colors text-sm flex items-center gap-2">
                                        <ExternalLink className="w-4 h-4" />
                                        FAQ
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => navigate('/license-login')} className="text-slate-400 hover:text-indigo-400 transition-colors text-sm flex items-center gap-2">
                                        <Users className="w-4 h-4" />
                                        Login / Aktivasi
                                    </button>
                                </li>
                            </ul>
                        </div>

                        {/* Column 3: Kontak */}
                        <div>
                            <h4 className="font-bold text-white mb-4">Kontak & Sosmed</h4>
                            <ul className="space-y-3">
                                <li>
                                    <a
                                        href="https://wa.me/628980506982"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-slate-400 hover:text-green-400 transition-colors text-sm flex items-center gap-2"
                                    >
                                        <Phone className="w-4 h-4" />
                                        +62 898-0506-982 (WhatsApp)
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="mailto:support@gyonara.id"
                                        className="text-slate-400 hover:text-indigo-400 transition-colors text-sm flex items-center gap-2"
                                    >
                                        <Mail className="w-4 h-4" />
                                        support@gyonara.id
                                    </a>
                                </li>
                                <li className="pt-4 flex items-center gap-4">
                                    <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-pink-600 hover:text-white transition-all">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-red-600 hover:text-white transition-all">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="border-t border-slate-800 pt-8 text-center">
                        <p className="text-slate-600 text-sm">
                            © 2026 Gyonara CRM & POS. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>

            {/* ============ FLOATING WA BUTTON ============ */}
            <a
                href="https://wa.me/628980506982?text=Halo%20Admin,%20saya%20tertarik%20dengan%20Digital%20Corner%20CRM"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 transition-all hover:scale-110 animate-wa-pulse"
                title="Chat via WhatsApp"
            >
                <MessageCircle className="w-7 h-7 text-white" />
            </a>

            {/* ============ DETAIL MODAL ============ */}
            {showDetailModal && selectedTier && tierData[selectedTier] && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                    onClick={closeDetailModal}
                >
                    <div
                        className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto animate-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="sticky top-0 bg-slate-900/95 backdrop-blur-xl border-b border-slate-700 p-6 flex items-center justify-between z-10">
                            <div>
                                <span className={`px-3 py-1 bg-${tierData[selectedTier].color}-500/20 text-${tierData[selectedTier].color}-300 text-sm font-medium rounded-full`}>
                                    {tierData[selectedTier].subtitle}
                                </span>
                                <h3 className="text-2xl font-bold mt-2">Detail Paket {tierData[selectedTier].title}</h3>
                            </div>
                            <button
                                onClick={closeDetailModal}
                                className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center transition-colors"
                            >
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        {/* Modal Body - Zig-Zag Layout */}
                        <div className="p-6 space-y-8">
                            {/* VIDEO DEMO SECTION */}
                            <div className="space-y-4">
                                {/* Video Title */}
                                <div className="text-center">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-full text-indigo-300 text-sm font-medium mb-3">
                                        <Video className="w-4 h-4" />
                                        🎬 Demo Singkat
                                    </div>
                                    <h4 className={`text-lg font-bold ${selectedTier === 'basic' ? 'text-slate-300' : selectedTier === 'standard' ? 'text-indigo-400' : 'text-purple-400'}`}>
                                        {tierData[selectedTier].videoDemo.title}
                                    </h4>
                                    <p className="text-slate-500 text-sm mt-1">
                                        {tierData[selectedTier].videoDemo.description}
                                    </p>
                                </div>

                                {/* Video Container - 16:9 Ratio */}
                                <div className="relative aspect-video bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-xl shadow-black/20 group">
                                    {/* ACTUAL VIDEO - Now enabled */}
                                    <video
                                        src={tierData[selectedTier].videoDemo.videoSrc}
                                        autoPlay
                                        muted
                                        loop
                                        controls
                                        preload="metadata"
                                        playsInline
                                        className="w-full h-full object-cover rounded-lg shadow-lg"
                                    >
                                        Browser Anda tidak mendukung tag video.
                                    </video>
                                </div>
                            </div>

                            {/* Intro Text */}
                            <div className="text-center pb-4 border-b border-slate-700/50">
                                <p className="text-slate-400">
                                    Berikut adalah fitur unggulan yang Anda dapatkan di paket <span className={`font-bold ${selectedTier === 'basic' ? 'text-slate-300' : selectedTier === 'standard' ? 'text-indigo-400' : 'text-purple-400'}`}>{tierData[selectedTier].title}</span>
                                </p>
                            </div>

                            {/* Zig-Zag Feature Blocks */}
                            {tierData[selectedTier].blocks.map((block, index) => (
                                <div
                                    key={index}
                                    className={`flex flex-col md:flex-row gap-6 md:gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                                >
                                    {/* Image Area */}
                                    <div className="w-full md:w-1/2 flex-shrink-0">
                                        {block.isCarousel ? (
                                            /* Carousel for multiple images */
                                            <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-700 bg-slate-800">
                                                {block.carouselImages.map((img, imgIndex) => (
                                                    <div
                                                        key={imgIndex}
                                                        className={`absolute inset-0 transition-opacity duration-500 ${carouselIndices[index] === imgIndex ? 'opacity-100' : 'opacity-0'}`}
                                                    >
                                                        <img
                                                            src={img.src}
                                                            alt={img.label}
                                                            className="w-full h-full object-contain bg-slate-950"
                                                        />
                                                    </div>
                                                ))}
                                                {/* Carousel Indicators */}
                                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                                                    {block.carouselImages.map((_, dotIndex) => (
                                                        <div
                                                            key={dotIndex}
                                                            className={`w-2 h-2 rounded-full transition-all ${carouselIndices[index] === dotIndex ? 'bg-white w-6' : 'bg-white/50'}`}
                                                        />
                                                    ))}
                                                </div>
                                                {/* Label */}
                                                <div className="absolute top-3 left-3 px-2 py-1 bg-black/50 rounded text-xs text-white">
                                                    {block.carouselImages[carouselIndices[index] || 0]?.label}
                                                </div>
                                            </div>
                                        ) : block.image ? (
                                            /* Single Real Image */
                                            <div className="aspect-video rounded-2xl overflow-hidden border border-slate-700 bg-slate-800 hover:border-indigo-500/50 transition-all">
                                                <img
                                                    src={block.image}
                                                    alt={block.title}
                                                    className="w-full h-full object-contain bg-slate-950"
                                                />
                                            </div>
                                        ) : (
                                            /* Placeholder for missing images */
                                            <div className="aspect-video bg-slate-800 border border-slate-700 rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-indigo-500/50 transition-all group">
                                                <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                                                    <Image className="w-8 h-8 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                                                </div>
                                                <span className="text-slate-500 text-sm">{block.imageLabel}</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Text Content */}
                                    <div className="w-full md:w-1/2 space-y-3">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm ${selectedTier === 'basic' ? 'bg-slate-600' : selectedTier === 'standard' ? 'bg-indigo-600' : 'bg-purple-600'}`}>
                                                {index + 1}
                                            </div>
                                            <h4 className="text-xl font-bold text-white">{block.title}</h4>
                                        </div>
                                        <p className="text-slate-400 leading-relaxed">
                                            {block.description}
                                        </p>
                                    </div>
                                </div>
                            ))}


                        </div>

                        {/* Modal Footer */}
                        <div className="sticky bottom-0 bg-slate-900/95 backdrop-blur-xl border-t border-slate-700 p-6">
                            <a
                                href={
                                    selectedTier === 'basic' ? 'http://lynk.id/digitalcorner23/kdmg3p49ykzy' :
                                        selectedTier === 'standard' ? 'http://lynk.id/digitalcorner23/78v2g5320070' :
                                            'http://lynk.id/digitalcorner23/44p9jr84jedr'
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`block w-full py-4 text-center font-bold rounded-xl transition-all ${selectedTier === 'basic' ? 'bg-slate-700 hover:bg-slate-600' :
                                    selectedTier === 'standard' ? 'bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/30' :
                                        'bg-purple-600 hover:bg-purple-500 shadow-lg shadow-purple-500/30'
                                    } text-white`}
                            >
                                Beli {tierData[selectedTier].title} Sekarang
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LandingPage;
