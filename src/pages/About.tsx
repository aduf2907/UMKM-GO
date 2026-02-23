import React from 'react';
import { Users, Heart, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="bg-zinc-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-5xl font-bold text-zinc-900 mb-6">Membangun Jembatan untuk UMKM Indonesia</h1>
            <p className="text-xl text-zinc-500 leading-relaxed">
              UMKMGo hadir sebagai platform digital yang didedikasikan untuk memberdayakan pelaku usaha mikro, kecil, dan menengah di seluruh pelosok negeri.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Misi Kami</span>
            <h2 className="text-4xl font-bold text-zinc-900 mt-4 mb-6">Mendigitalisasi UMKM dengan Cara yang Sederhana</h2>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Kami percaya bahwa setiap produk lokal memiliki cerita dan kualitas yang layak mendapatkan panggung yang lebih luas. UMKMGo menyederhanakan proses digitalisasi sehingga penjual dapat fokus pada kualitas produk mereka.
            </p>
            <div className="space-y-4">
              {[
                'Memperluas jangkauan pasar produk lokal.',
                'Menyediakan platform transaksi yang mudah dipahami.',
                'Membangun ekosistem ekonomi digital yang inklusif.',
                'Mendukung pertumbuhan ekonomi kreatif Indonesia.'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                  </div>
                  <span className="text-zinc-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000"
                alt="About Us"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl border border-zinc-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-emerald-600">10k+</div>
                <div className="text-sm text-zinc-500 font-medium leading-tight">UMKM Telah<br />Bergabung</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900">Nilai-Nilai Kami</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Heart, title: 'Ketulusan', desc: 'Kami bekerja dengan hati untuk mendukung kemajuan setiap mitra UMKM kami.' },
            { icon: Users, title: 'Kolaborasi', desc: 'Membangun sinergi antara penjual, pembeli, dan platform untuk tumbuh bersama.' },
            { icon: Globe, title: 'Inovasi', desc: 'Terus mengembangkan teknologi yang relevan dan mudah digunakan bagi semua kalangan.' },
          ].map((value, i) => (
            <div key={i} className="p-10 rounded-[2.5rem] bg-zinc-900 text-white text-center">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
