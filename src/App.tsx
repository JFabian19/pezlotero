import React, { useState } from "react";
import { Hero } from "./components/Hero";
import { MenuGrid } from "./components/MenuGrid";
import { Cart, type CartItem } from "./components/Cart";
import { BirthdayModal } from "./components/BirthdayModal";
import { type MenuItem } from "./data/menu";
import { Gift, ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [birthdayCodeUsed, setBirthdayCodeUsed] = useState<boolean>(false);
  const [isBirthdayModalOpen, setIsBirthdayModalOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // 1. Add regular menu items to cart
  const handleAddProduct = (item: MenuItem) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((ci) => ci.product.id === item.id);
      if (existing) {
        return prevItems.map((ci) =>
          ci.product.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prevItems, { product: { ...item, items: undefined }, quantity: 1 }];
    });
  };

  // 2. Modifiers for quantities in cart
  const handleUpdateQuantity = (id: string, amount: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((ci) => {
          if (ci.product.id === id) {
            const nextQty = ci.quantity + amount;
            return { ...ci, quantity: Math.max(0, nextQty) };
          }
          return ci;
        })
        .filter((ci) => ci.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((ci) => ci.product.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setBirthdayCodeUsed(false);
  };

  // 3. Promotions callbacks
  const handleApplyBirthdayGift = () => {
    setBirthdayCodeUsed(true);
  };

  const totalItemsCount = cartItems.reduce((acc, ci) => acc + ci.quantity, 0) + (birthdayCodeUsed ? 1 : 0);
  const totalSum = cartItems.reduce((acc, ci) => acc + ci.product.price * ci.quantity, 0);

  return (
    <div className="min-h-screen bg-sky-50/30 flex flex-col justify-between selection:bg-primary selection:text-white pb-24 md:pb-6">
      
      {/* CORE WRAPPER */}
      <main className="space-y-10">
        
        {/* HERO BANNER SECTION */}
        <Hero />

        {/* PRODUCT CATALOGUE FULL WIDTH LAYOUT */}
        <section className="mx-auto max-w-4xl px-4 pb-16 md:px-8">
          <MenuGrid onAddProduct={handleAddProduct} />
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t-4 border-primary">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Logo & Concept */}
          <div className="space-y-3">
            <h4 className="font-lilita text-2xl text-white tracking-wide">
              ⚽ EL PEZ LOTERO
            </h4>
            <p className="font-fredoka text-xs text-primary font-bold">
              Restaurant - Cevichería
            </p>
            <p className="font-inter text-xs leading-relaxed text-slate-400">
              Cevichería marina de estilo popular y lúdico con fuerte temática futbolera. Combina el amor por los pescados y mariscos con la pasión por el fútbol peruano.
            </p>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h5 className="font-fredoka text-sm font-bold text-white uppercase tracking-wider">
              🏟️ Zona de Canchas
            </h5>
            <ul className="space-y-2 text-xs font-inter">
              <li className="flex items-center gap-2">
                <span className="text-base">🟢</span>
                <a href="https://wa.me/51902028978" className="hover:text-primary transition-colors">
                  WhatsApp: +51 902 028 978
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-base">🔵</span>
                <span>Facebook: El Pez Lotero Oficial</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-base">🔴</span>
                <span>Dirección: Av. Principal S/N, Perú</span>
              </li>
            </ul>
          </div>

          {/* Slogan Ticker representation */}
          <div className="space-y-3 flex flex-col justify-between">
            <div>
              <h5 className="font-fredoka text-sm font-bold text-white uppercase tracking-wider">
                🏆 El Jugador de la Fecha
              </h5>
              <p className="font-inter text-xs mt-2 italic text-slate-400">
                "¡Golea el hambre con el Hat-Trick Marino más contundente de la liga!"
              </p>
            </div>
            <div className="text-[10px] font-mono text-slate-500 pt-4 border-t border-slate-800">
              © {new Date().getFullYear()} El Pez Lotero. Todos los derechos de hinchas reservados.
            </div>
          </div>

        </div>
      </footer>

      {/* FLOATING ACTION WIDGETS */}
      
      {/* 1. STICKY BIRTHDAY TRIGGER */}
      <button
        onClick={() => setIsBirthdayModalOpen(true)}
        className="fixed bottom-20 right-4 z-40 rounded-full bg-secondary hover:bg-red-700 text-white p-4 shadow-xl shadow-secondary/35 flex items-center justify-center border-2 border-white group animate-bounce"
        title="Regalo de Cumpleaños"
      >
        <Gift className="h-6 w-6 group-hover:rotate-12 transition-transform duration-200" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-lilita text-xs tracking-wider uppercase group-hover:max-w-xs group-hover:ml-2 transition-all duration-300">
          Cumpleaños 🎁
        </span>
      </button>

      {/* 2. FLOATING STICKY "VER PEDIDO" BOTTOM TICKER */}
      <AnimatePresence>
        {totalItemsCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-4 left-0 right-0 z-40 mx-auto max-w-sm px-4"
          >
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-lilita text-base tracking-wider flex items-center justify-between py-4 px-6 shadow-2xl border-2 border-white transform hover:scale-103 active:scale-98 transition-all duration-300"
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 animate-pulse" />
                <span className="uppercase">Ver Pedido</span>
                <span className="rounded-full bg-white text-emerald-700 text-xs px-2 py-0.5 font-bold">
                  {totalItemsCount}
                </span>
              </div>
              <span className="font-poppins font-extrabold text-sm text-yellow-300">
                S/ {totalSum.toFixed(2)}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL POPUPS */}
      
      {/* A. CART CONVOCATORIA OVERLAY MODAL */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md"
            >
              <button
                onClick={() => setIsCartOpen(false)}
                className="absolute right-4 top-4 z-10 rounded-full bg-sky-50 p-1.5 text-primary hover:bg-red-50 hover:text-secondary transition-colors duration-200"
              >
                <X className="h-4 w-4" />
              </button>
              <Cart
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                birthdayCodeUsed={birthdayCodeUsed}
                onClearCart={handleClearCart}
                onClose={() => setIsCartOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* B. BIRTHDAY PROMOTION MODAL */}
      <BirthdayModal
        isOpen={isBirthdayModalOpen}
        onClose={() => setIsBirthdayModalOpen(false)}
        onApplyBirthdayGift={handleApplyBirthdayGift}
      />

    </div>
  );
};
export default App;
