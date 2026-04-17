import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    Rocket,
    Crown,
    User,
    Mail,
    Phone,
    Loader2,
    Check,
    AlertCircle,
    CheckCircle
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

const EarlyAccessPage = () => {
    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        whatsapp: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        if (!formData.nama || !formData.email || !formData.whatsapp) {
            setError('Mohon lengkapi semua data yang wajib diisi.');
            setIsLoading(false);
            return;
        }

        try {
            const { error: insertError } = await supabase
                .from('early_access')
                .insert([{
                    nama: formData.nama,
                    email: formData.email,
                    whatsapp: formData.whatsapp
                }]);

            if (insertError) throw insertError;

            setSuccess(true);
        } catch (err) {
            console.error('Early Access Error:', err);
            setError('Gagal menyimpan data: ' + (err.message || 'Unknown error'));
        } finally {
            setIsLoading(false);
        }
    };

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
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[100px]"></div>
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
                            <Rocket className="w-5 h-5 text-purple-400" />
                            <span className="font-semibold">Early Access</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 max-w-4xl mx-auto px-6 py-12">
                <div className="grid lg:grid-cols-2 gap-8">

                    {/* LEFT: Ringkasan Pesanan */}
                    <div className="animate-fade-in-up">
                        <div className="glass-card rounded-2xl p-6 border border-slate-700/50">
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Rocket className="w-5 h-5 text-purple-400" />
                                Ringkasan Early Access
                            </h2>

                            <div className="p-4 rounded-xl mb-4"
                                style={{
                                    background: 'rgba(168, 85, 247, 0.1)',
                                    borderWidth: '1px',
                                    borderStyle: 'solid',
                                    borderColor: 'rgba(168, 85, 247, 0.3)'
                                }}>
                                <div className="flex items-center gap-3 mb-3">
                                    <Crown className="w-6 h-6 text-purple-400" />
                                    <div>
                                        <h3 className="font-bold text-lg">Gyonara CRM</h3>
                                        <p className="text-sm text-slate-400">All-in-One CRM & POS</p>
                                    </div>
                                </div>
                                <div className="border-t border-slate-700/50 pt-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Status</span>
                                        <span className="text-sm font-medium px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full">
                                            🚀 Early Access
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2 text-right">Harga spesial akan diinformasikan via WhatsApp</p>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-slate-400">
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-400" />
                                    Akses penuh semua fitur premium
                                </p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-400" />
                                    Harga eksklusif untuk pendaftar pertama
                                </p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-400" />
                                    Priority Support via WhatsApp
                                </p>
                                <p className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-400" />
                                    Tim kami akan menghubungi Anda
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Form Data */}
                    <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <div className="glass-card rounded-2xl p-6 border border-slate-700/50">
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <User className="w-5 h-5 text-purple-400" />
                                Data Pendaftar
                            </h2>

                            {success ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Check className="w-8 h-8 text-green-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-green-400 mb-2">🎉 Berhasil Terdaftar!</h3>
                                    <p className="text-slate-400 mb-2">Terima kasih sudah mendaftar Early Access.</p>
                                    <p className="text-slate-500 text-sm mb-6">Tim Gyonara akan segera menghubungi Anda via WhatsApp.</p>
                                    <Link
                                        to="/"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-xl transition-all"
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        Kembali ke Beranda
                                    </Link>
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
                                                className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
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
                                                className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* No WhatsApp */}
                                    <div className="space-y-2">
                                        <label className="text-sm text-slate-300 font-medium">
                                            No. WhatsApp <span className="text-red-400">*</span>
                                        </label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                            <input
                                                type="tel"
                                                name="whatsapp"
                                                value={formData.whatsapp}
                                                onChange={handleChange}
                                                placeholder="08123456789"
                                                required
                                                className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                <span>Memproses...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Rocket className="w-5 h-5" />
                                                <span>Daftar Early Access</span>
                                            </>
                                        )}
                                    </button>

                                    <p className="text-xs text-slate-500 text-center mt-4">
                                        Dengan mendaftar, Anda menyetujui syarat dan ketentuan yang berlaku.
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

export default EarlyAccessPage;
