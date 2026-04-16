import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
    ShoppingCart,
    User,
    Mail,
    Phone,
    Loader2,
    CheckCircle,
    AlertCircle,
    ArrowLeft,
    CreditCard,
    Crown,
    Star
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

// ============================================
// PAYMENT LINK CONFIGURATION
// Ganti URL di bawah dengan link pembayaran Anda
// ============================================
const PAYMENT_LINKS = {
    Standard: "http://lynk.id/digitalcorner23/78v2g5320070", // Ganti dengan link payment Standard
    Pro: "http://lynk.id/digitalcorner23/44p9jr84jedr"            // Ganti dengan link payment Pro
};

// Tier pricing & names
const TIER_CONFIG = {
    Standard: {
        name: 'Operasional Lengkap',
        price: 'Rp 999.000',
        color: 'indigo'
    },
    Pro: {
        name: 'Business Owner',
        price: 'Rp 1.499.000',
        color: 'purple'
    }
};

const CheckoutPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    // Read tier from URL, capitalize first letter
    const rawTier = searchParams.get('tier') || 'Standard';
    const tier = rawTier.charAt(0).toUpperCase() + rawTier.slice(1).toLowerCase();

    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        hp: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    // Validate tier - only Standard and Pro allowed
    const validTiers = ['Standard', 'Pro'];
    const isValidTier = validTiers.includes(tier);

    useEffect(() => {
        if (!isValidTier) {
            navigate('/', { replace: true });
        }
    }, [isValidTier, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError(null);
    };

    // --- FUNGSI HANDLE SUBMIT (SEBELUMNYA HANDLE PAYMENT) ---
    const handleSubmit = async (e) => {
        // 1. INI PENTING: Tahan biar gak reload/pindah sendiri
        e.preventDefault();
        setIsLoading(true);
        setError(null);


        // Cek apakah data form lengkap (Validasi sederhana)
        if (!formData.nama || !formData.email || !formData.hp) {
            alert("Mohon lengkapi semua data dulu!");
            setIsLoading(false);
            return;
        }

        try {
            // 2. INSERT KE SUPABASE (Kita suruh NUNGGU/AWAIT sampai selesai)

            const { data, error: insertError } = await supabase
                .from('checkout_sessions')
                .insert([
                    {
                        nama: formData.nama,
                        email: formData.email,
                        whatsapp: formData.hp, // Pakai 'hp' dari state formData
                        tier: tier,            // Pakai 'tier' dari URL params
                        status: 'PENDING',
                        payment_link: PAYMENT_LINKS[tier]
                    }
                ])
                .select();

            // 3. CEK ERROR
            if (insertError) {
                console.error("🔥 GAGAL SIMPAN:", insertError);
                throw insertError; // Lempar ke catch block
            }


            // 4. BARU PINDAH HALAMAN (Hanya kalau insert sukses)
            setSuccess(true);

            // Redirect logic
            window.location.href = PAYMENT_LINKS[tier];

        } catch (err) {
            console.error("🚨 CRITICAL ERROR:", err);
            setError("Gagal menyimpan data database: " + (err.message || "Unknown error"));
            setIsLoading(false);
            // alert("Terjadi kesalahan sistem frontend."); // Optional: alert user also
        }
    };

    // Get tier icon
    const getTierIcon = () => {
        switch (tier) {
            case 'Pro':
                return <Crown className="w-6 h-6 text-purple-400" />;
            case 'Standard':
            default:
                return <Star className="w-6 h-6 text-indigo-400" />;
        }
    };

    // Get tier config
    const tierConfig = TIER_CONFIG[tier] || TIER_CONFIG.Standard;

    if (!isValidTier) {
        return null;
    }

    return (
        <div className="min-h-screen bg-[#0f172a] text-white font-sans">
            {/* Custom Styles */}
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
                .glass-card {
                    background: rgba(30, 41, 59, 0.6);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(148, 163, 184, 0.1);
                }
            `}</style>

            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]"></div>
            </div>

            {/* Header */}
            <header className="relative z-10 border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl">
                <div className="max-w-4xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <Link
                            to="/"
                            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span>Kembali</span>
                        </Link>
                        <div className="flex items-center gap-2">
                            <ShoppingCart className="w-5 h-5 text-indigo-400" />
                            <span className="font-semibold">Checkout</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 max-w-4xl mx-auto px-6 py-12">
                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Order Summary */}
                    <div className="animate-fade-in-up">
                        <div className="glass-card rounded-2xl p-6 border border-slate-700/50">
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-indigo-400" />
                                Ringkasan Pesanan
                            </h2>

                            <div className="p-4 rounded-xl mb-4"
                                style={{
                                    background: tier === 'Pro' ? 'rgba(168, 85, 247, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                                    borderWidth: '1px',
                                    borderStyle: 'solid',
                                    borderColor: tier === 'Pro' ? 'rgba(168, 85, 247, 0.3)' : 'rgba(99, 102, 241, 0.3)'
                                }}>
                                <div className="flex items-center gap-3 mb-3">
                                    {getTierIcon()}
                                    <div>
                                        <h3 className="font-bold text-lg">{tier}</h3>
                                        <p className="text-sm text-slate-400">{tierConfig.name}</p>
                                    </div>
                                </div>
                                <div className="border-t border-slate-700/50 pt-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Harga</span>
                                        <span className="text-xl font-bold"
                                            style={{
                                                color: tier === 'Pro' ? '#c084fc' : '#818cf8'
                                            }}>
                                            {tierConfig.price}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 text-right">Sekali bayar, akses selamanya</p>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-slate-400">
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-400" />
                                    Aktivasi langsung via email
                                </p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-400" />
                                    Tanpa biaya bulanan
                                </p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-400" />
                                    Support via WhatsApp
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Checkout Form */}
                    <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <div className="glass-card rounded-2xl p-6 border border-slate-700/50">
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <User className="w-5 h-5 text-indigo-400" />
                                Data Pembeli
                            </h2>

                            {success ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-8 h-8 text-green-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-green-400 mb-2">Berhasil!</h3>
                                    <p className="text-slate-400 mb-4">Mengarahkan ke halaman pembayaran...</p>
                                    <div className="animate-spin w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto"></div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {/* Error Message */}
                                    {error && (
                                        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3">
                                            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                                            <p className="text-red-300 text-sm">{error}</p>
                                        </div>
                                    )}

                                    {/* Nama Lengkap */}
                                    <div className="space-y-2">
                                        <label className="text-sm text-slate-300 font-medium">
                                            Nama Lengkap <span className="text-red-400">*</span>
                                        </label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                            <input
                                                type="text"
                                                name="nama"
                                                value={formData.nama}
                                                onChange={handleChange}
                                                placeholder="Masukkan nama lengkap"
                                                required
                                                className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="space-y-2">
                                        <label className="text-sm text-slate-300 font-medium">
                                            Email <span className="text-red-400">*</span>
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="contoh@email.com"
                                                required
                                                className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                            />
                                        </div>
                                        <p className="text-xs text-slate-500">License key akan dikirim ke email ini</p>
                                    </div>

                                    {/* No HP */}
                                    <div className="space-y-2">
                                        <label className="text-sm text-slate-300 font-medium">
                                            No. WhatsApp <span className="text-red-400">*</span>
                                        </label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                            <input
                                                type="tel"
                                                name="hp"
                                                value={formData.hp}
                                                onChange={handleChange}
                                                placeholder="08123456789"
                                                required
                                                className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                <span>Memproses...</span>
                                            </>
                                        ) : (
                                            <>
                                                <CreditCard className="w-5 h-5" />
                                                <span>Lanjut ke Pembayaran</span>
                                            </>
                                        )}
                                    </button>

                                    <p className="text-xs text-slate-500 text-center mt-4">
                                        Dengan melanjutkan, Anda menyetujui syarat dan ketentuan yang berlaku.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CheckoutPage;
