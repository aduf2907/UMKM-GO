import React from 'react';
import { Link } from 'react-router-dom';
import { Store, Instagram, Twitter, Facebook, Mail, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Store className="w-8 h-8 text-emerald-500" />
              <span className="text-xl font-bold tracking-tight text-white">UMKM<span className="text-emerald-500">Go</span></span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Platform digital terpercaya untuk mendukung pertumbuhan UMKM lokal Indonesia. Kualitas terbaik dari tangan kreatif bangsa.
            </p>
            <div className="flex gap-4">
              <Instagram className="w-5 h-5 hover:text-emerald-500 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 hover:text-emerald-500 cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 hover:text-emerald-500 cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Tautan Cepat</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-emerald-500 transition-colors">Beranda</Link></li>
              <li><Link to="/products" className="hover:text-emerald-500 transition-colors">Katalog Produk</Link></li>
              <li><Link to="/about" className="hover:text-emerald-500 transition-colors">Tentang Kami</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">Kontak</Link></li>
              <li><Link to="/admin" className="hover:text-emerald-500 transition-colors">Admin Panel</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Kategori</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/products" className="hover:text-emerald-500 transition-colors">Makanan & Minuman</Link></li>
              <li><Link to="/products" className="hover:text-emerald-500 transition-colors">Kerajinan Tangan</Link></li>
              <li><Link to="/products" className="hover:text-emerald-500 transition-colors">Fashion Lokal</Link></li>
              <li><Link to="/products" className="hover:text-emerald-500 transition-colors">Kesehatan & Kecantikan</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-500" />
                halo@umkmgo.id
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-500" />
                +62 812 3456 7890
              </li>
              <li className="text-xs leading-relaxed">
                Jl. Digital Kreatif No. 88, Jakarta Selatan, DKI Jakarta 12345
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 UMKMGo Indonesia. Seluruh hak cipta dilindungi.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Kebijakan Privasi</span>
            <span className="hover:text-white cursor-pointer transition-colors">Syarat & Ketentuan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
