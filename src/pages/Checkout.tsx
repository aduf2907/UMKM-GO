import React, { useState } from 'react';
import { useCart } from '../CartContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, MessageCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    note: '',
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const itemsList = cart.map(item => `- ${item.name} (${item.quantity}x)`).join('\n');
    const message = `Halo UMKMGo, saya ingin memesan:\n\n${itemsList}\n\nTotal: ${formatPrice(totalPrice)}\n\nData Pemesan:\nNama: ${formData.name}\nNo. HP: ${formData.phone}\nAlamat: ${formData.address}\nCatatan: ${formData.note || '-'}`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6281234567890?text=${encodedMessage}`, '_blank');
    
    setIsSubmitted(true);
    clearCart();
  };

  if (isSubmitted) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-emerald-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 className="w-12 h-12 text-emerald-600" />
        </motion.div>
        <h2 className="text-3xl font-bold text-zinc-900 mb-4">Pesanan Terkirim!</h2>
        <p className="text-zinc-500 mb-10 max-w-md mx-auto">
          Terima kasih telah berbelanja di UMKMGo. Pesanan Anda telah kami teruskan ke WhatsApp. Silakan lanjutkan komunikasi dengan penjual di sana.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-8 py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-zinc-800 transition-all"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate('/cart')}
        className="flex items-center gap-2 text-zinc-500 hover:text-emerald-600 font-medium mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Kembali ke Keranjang
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 mb-8">Data Pengiriman</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2">Nama Lengkap</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                placeholder="Masukkan nama lengkap Anda"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2">Nomor WhatsApp</label>
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                placeholder="Contoh: 081234567890"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2">Alamat Lengkap</label>
              <textarea
                required
                rows={4}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                placeholder="Masukkan alamat pengiriman lengkap"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2">Catatan (Opsional)</label>
              <input
                type="text"
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                placeholder="Tambahkan catatan untuk penjual"
              />
            </div>
            <button
              type="submit"
              className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-6 h-6" />
              Konfirmasi & Pesan via WhatsApp
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-zinc-50 rounded-[2rem] p-8 border border-zinc-100">
            <h3 className="text-xl font-bold text-zinc-900 mb-6">Pesanan Anda</h3>
            <div className="space-y-4 mb-8">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-zinc-400">{item.quantity}x</span>
                    <span className="text-zinc-700">{item.name}</span>
                  </div>
                  <span className="font-medium text-zinc-900">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="pt-4 border-t border-zinc-200 flex justify-between items-end">
                <span className="text-zinc-900 font-bold">Total Pembayaran</span>
                <span className="text-2xl font-bold text-emerald-600">{formatPrice(totalPrice)}</span>
              </div>
            </div>
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex gap-3">
              <MessageCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <p className="text-xs text-emerald-800 leading-relaxed">
                Setelah klik tombol konfirmasi, Anda akan diarahkan ke WhatsApp untuk menyelesaikan pembayaran dan pengiriman langsung dengan penjual.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
