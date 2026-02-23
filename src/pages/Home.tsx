import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, Zap } from 'lucide-react';
import { useProducts } from '../ProductContext';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export const Home = () => {
  const { products } = useProducts();
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-zinc-900 py-20 md:py-0">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1920"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-500/20">
              Dukung Produk Lokal Indonesia
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              Bawa Produk <span className="text-emerald-500">UMKM</span> ke Level Berikutnya.
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 mb-10 leading-relaxed max-w-lg">
              Temukan ribuan produk berkualitas dari pengrajin dan produsen lokal terbaik. Transaksi mudah, aman, dan langsung via WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-500 transition-all flex items-center justify-center gap-2 group"
              >
                Mulai Belanja
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 bg-white/10 text-white backdrop-blur-md rounded-2xl font-bold hover:bg-white/20 transition-all border border-white/10 text-center"
              >
                Pelajari Lebih Lanjut
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-600 rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Promo Spesial Ramadhan!</h2>
              <p className="text-emerald-100 text-lg">Dapatkan diskon hingga 50% untuk produk makanan pilihan.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-md border border-white/30 px-6 py-3 rounded-2xl text-white font-mono text-2xl font-bold">
                UMKMGO50
              </div>
              <button className="bg-white text-emerald-600 px-6 py-3 rounded-2xl font-bold hover:bg-emerald-50 transition-colors">
                Salin Kode
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: ShieldCheck, title: 'Terpercaya', desc: 'Produk terkurasi dengan kualitas terbaik.' },
            { icon: Truck, title: 'Pengiriman Cepat', desc: 'Bekerjasama dengan ekspedisi handal.' },
            { icon: Zap, title: 'Respon Kilat', desc: 'Chat langsung dengan penjual via WA.' },
            { icon: Star, title: 'Kualitas Premium', desc: 'Produk asli buatan tangan Indonesia.' },
          ].map((feature, i) => (
            <div key={i} className="p-6 rounded-3xl bg-zinc-50 border border-zinc-100 hover:border-emerald-200 transition-colors">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Pilihan Terbaik</span>
            <h2 className="text-4xl font-bold text-zinc-900 mt-2">Produk Unggulan</h2>
          </div>
          <Link to="/products" className="text-emerald-600 font-bold flex items-center gap-2 hover:underline">
            Lihat Semua <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
