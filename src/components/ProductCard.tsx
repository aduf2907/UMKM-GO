import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, Plus, Minus, Check } from 'lucide-react';
import { Product } from '../data';
import { useCart } from '../CartContext';
import { motion, AnimatePresence } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [showQuantity, setShowQuantity] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!showQuantity) {
      setShowQuantity(true);
    } else {
      addToCart(product, quantity);
      setIsAdded(true);
      setTimeout(() => {
        setIsAdded(false);
        setShowQuantity(false);
        setQuantity(1);
      }, 1500);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl border border-zinc-100 overflow-hidden hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300 relative"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-white p-3 rounded-full text-zinc-900">
            <Eye className="w-5 h-5" />
          </div>
        </div>
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-emerald-700 border border-emerald-100">
            {product.category}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-lg font-semibold text-zinc-900 group-hover:text-emerald-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-sm text-zinc-500 line-clamp-2 min-h-[40px]">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-emerald-600">
            {formatPrice(product.price)}
          </span>
          
          <div className="relative flex items-center gap-2">
            <AnimatePresence>
              {showQuantity && !isAdded && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center bg-zinc-100 rounded-xl overflow-hidden border border-zinc-200"
                >
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setQuantity(Math.max(1, quantity - 1));
                    }}
                    className="p-1.5 hover:bg-zinc-200 text-zinc-600"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-zinc-900">{quantity}</span>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setQuantity(quantity + 1);
                    }}
                    className="p-1.5 hover:bg-zinc-200 text-zinc-600"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={handleAddToCart}
              className={`p-2.5 rounded-xl transition-all flex items-center gap-2 ${
                isAdded 
                  ? 'bg-emerald-600 text-white' 
                  : showQuantity 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-zinc-900 text-white hover:bg-emerald-600'
              }`}
              title="Tambah ke Keranjang"
            >
              {isAdded ? (
                <Check className="w-5 h-5" />
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  {showQuantity && <span className="text-xs font-bold pr-1">Tambah</span>}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
