import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';

export const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Contact Info */}
        <div>
          <h1 className="text-5xl font-bold text-zinc-900 mb-6">Hubungi Kami</h1>
          <p className="text-xl text-zinc-500 mb-12 leading-relaxed">
            Punya pertanyaan tentang produk atau ingin mendaftarkan UMKM Anda? Tim kami siap membantu Anda kapan saja.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 mb-1">Email Kami</h3>
                <p className="text-zinc-500">halo@umkmgo.id</p>
                <p className="text-zinc-500">support@umkmgo.id</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 mb-1">Telepon / WA</h3>
                <p className="text-zinc-500">+62 812 3456 7890</p>
                <p className="text-zinc-500">+62 21 555 1234</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 mb-1">Kantor Pusat</h3>
                <p className="text-zinc-500">Jl. Digital Kreatif No. 88, Jakarta Selatan</p>
                <p className="text-zinc-500">DKI Jakarta, 12345</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-12 border-t border-zinc-100">
            <h3 className="text-lg font-bold text-zinc-900 mb-4">Ikuti Kami</h3>
            <div className="flex gap-4">
              {['Instagram', 'Twitter', 'Facebook', 'LinkedIn'].map((social) => (
                <button key={social} className="px-4 py-2 bg-zinc-50 text-zinc-600 rounded-xl text-sm font-bold hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                  {social}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-[2.5rem] p-10 border border-zinc-100 shadow-xl shadow-zinc-900/5"
        >
          <h2 className="text-2xl font-bold text-zinc-900 mb-8">Kirim Pesan</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-2">Nama Depan</label>
                <input
                  required
                  type="text"
                  className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-2">Nama Belakang</label>
                <input
                  required
                  type="text"
                  className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2">Alamat Email</label>
              <input
                required
                type="email"
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2">Subjek</label>
              <select className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all">
                <option>Pertanyaan Umum</option>
                <option>Pendaftaran UMKM</option>
                <option>Masalah Teknis</option>
                <option>Kerjasama</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2">Pesan Anda</label>
              <textarea
                required
                rows={5}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-3"
            >
              <Send className="w-5 h-5" />
              Kirim Pesan Sekarang
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
