import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../ProductContext';
import { useCart } from '../CartContext';
import { ShoppingCart, MessageCircle, ArrowLeft, ShieldCheck, Truck, RotateCcw, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === id);

  const [quantity, setQuantity] = React.useState(1);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Produk tidak ditemukan</h2>
        <button onClick={() => navigate('/products')} className="mt-4 text-emerald-600 font-bold">
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleWhatsAppBuy = () => {
    const message = `Halo UMKMGo, saya tertarik untuk membeli produk: ${product.name} sebanyak ${quantity} pcs (${formatPrice(product.price * quantity)}). Mohon info selanjutnya.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6281234567890?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-zinc-500 hover:text-emerald-600 font-medium mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Kembali
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className="aspect-square rounded-3xl overflow-hidden border border-zinc-100 bg-zinc-50">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-zinc-100 bg-zinc-50 cursor-pointer hover:border-emerald-500 transition-all">
                <img
                  src={`${product.image}?sig=${i}`}
                  alt={`${product.name} view ${i}`}
                  className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4">
              {product.category}
            </span>
            <h1 className="text-4xl font-bold text-zinc-900 mb-2">{product.name}</h1>
            <p className="text-3xl font-bold text-emerald-600">{formatPrice(product.price)}</p>
          </div>

          <div className="prose prose-zinc max-w-none mb-10">
            <h3 className="text-lg font-bold text-zinc-900 mb-2">Deskripsi Produk</h3>
            <p className="text-zinc-600 leading-relaxed">
              {product.description}
              <br /><br />
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="mb-8 p-6 bg-zinc-50 rounded-2xl border border-zinc-100 flex items-center justify-between">
            <span className="font-bold text-zinc-900">Jumlah Pesanan</span>
            <div className="flex items-center border border-zinc-200 bg-white rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-zinc-50 text-zinc-600 transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="w-12 text-center font-bold text-zinc-900 text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-zinc-50 text-zinc-600 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <button
              onClick={() => addToCart(product, quantity)}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-zinc-800 transition-all"
            >
              <ShoppingCart className="w-5 h-5" />
              Tambah ke Keranjang
            </button>
            <button
              onClick={handleWhatsAppBuy}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20"
            >
              <MessageCircle className="w-5 h-5" />
              Beli via WhatsApp
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-10 border-t border-zinc-100">
            <div className="text-center">
              <div className="w-10 h-10 bg-zinc-50 text-zinc-400 rounded-full flex items-center justify-center mx-auto mb-2">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Garansi Kualitas</span>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-zinc-50 text-zinc-400 rounded-full flex items-center justify-center mx-auto mb-2">
                <Truck className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Pengiriman Aman</span>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-zinc-50 text-zinc-400 rounded-full flex items-center justify-center mx-auto mb-2">
                <RotateCcw className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Retur Mudah</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
