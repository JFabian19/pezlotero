import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Plus, Minus, Trash2, Send } from "lucide-react";
import { type MenuItem } from "../data/menu";

export interface CartItem {
  product: MenuItem & { items?: string[] };
  quantity: number;
}

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, amount: number) => void;
  onRemoveItem: (id: string) => void;
  birthdayCodeUsed: boolean;
  onClearCart: () => void;
  onClose?: () => void;
}

export const Cart: React.FC<CartProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  birthdayCodeUsed,
  onClearCart,
  onClose
}) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const total = subtotal;

  const handleCheckout = () => {
    // 1. Simple WhatsApp Message Formatting
    let message = `⚽ *PEDIDO OFICIAL: EL PEZ LOTERO* 🐟\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `🛒 *CONVOCADOS (PLATOS):*\n`;

    cartItems.forEach((item) => {
      const isCustomCombo = 'items' in item.product;
      message += `• *${item.quantity}x* _${item.product.name}_ (S/ ${(item.product.price * item.quantity).toFixed(2)})\n`;
      if (isCustomCombo && item.product.items) {
        message += `  └ _Composición: ${item.product.items.join(" + ")}_\n`;
      }
    });

    if (birthdayCodeUsed) {
      message += `🎁 *CORTESÍA DE CUMPLEAÑOS:* Leche de tigre clásica (S/ 0.00)\n`;
    }

    message += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `🏆 *TOTAL A PAGAR:* *S/ ${total.toFixed(2)}*\n\n`;
    message += `⚽ _¡Envíame la confirmación del pedido!_`;

    // 2. Encode URL and Send to WhatsApp Number (+51902028978)
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/51902028978?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    onClearCart();
    if (onClose) onClose();
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-xl border border-primary/10 flex flex-col justify-between h-full max-h-[85vh]">
      <div>
        {/* Title */}
        <div className="mb-6 flex items-center justify-between border-b border-primary/10 pb-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-6 w-6 text-primary" />
            <h3 className="font-lilita text-2xl text-primary tracking-normal uppercase">
              La Convocatoria
            </h3>
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 font-lilita text-sm text-white">
            {cartItems.length} FICHADOS
          </span>
        </div>

        {/* CART LIST */}
        <div className="space-y-4 overflow-y-auto pr-1 max-h-[40vh] scrollbar-thin scrollbar-thumb-primary/20">
          <AnimatePresence mode="popLayout">
            {cartItems.map((item) => {
              const isCustom = 'items' in item.product;
              return (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center justify-between gap-2 p-3 bg-sky-50/50 rounded-xl border border-primary/5 hover:border-primary/10 transition-all duration-200"
                >
                  <div className="flex-1">
                    <h4 className="font-fredoka text-sm font-semibold text-dark">
                      {item.product.name}
                    </h4>
                    {isCustom && item.product.items && (
                      <p className="font-inter text-[10px] text-dark/60 mt-0.5 italic">
                        {item.product.items.join(" + ")}
                      </p>
                    )}
                    <span className="font-poppins text-xs font-bold text-secondary mt-1 block">
                      S/ {item.product.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-full bg-white border border-primary/15 p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="rounded-full p-1 text-primary hover:bg-sky-50 transition-colors duration-200"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center font-poppins text-xs font-bold text-dark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="rounded-full p-1 text-primary hover:bg-sky-50 transition-colors duration-200"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="rounded-full p-2 text-red-500 hover:bg-red-50 transition-colors duration-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Birthday Complementary Item */}
          {birthdayCodeUsed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-secondary/15"
            >
              <div>
                <span className="inline-block bg-secondary text-white text-[9px] font-lilita px-2 py-0.5 rounded uppercase tracking-wider mb-1">
                  CUMPLEAÑOS 🎁
                </span>
                <h4 className="font-fredoka text-sm font-semibold text-dark">
                  Leche de tigre Pezlotero
                </h4>
                <p className="font-inter text-[10px] text-dark/65">
                  Cortesía especial por tu cumpleaños
                </p>
              </div>
              <span className="font-poppins text-sm font-extrabold text-emerald-600">
                S/ 0.00 (GRATIS)
              </span>
            </motion.div>
          )}

          {cartItems.length === 0 && !birthdayCodeUsed && (
            <div className="py-8 text-center text-dark/40 font-fredoka text-sm">
              🏟️ La cancha está vacía. ¡Agrega convocados para iniciar tu juego!
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-4 border-t border-primary/10 pt-4">
        
        {/* PRICE SUMMARY */}
        <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-2">
          <div className="flex justify-between font-inter text-xs text-dark/75">
            <span>Subtotal del menú</span>
            <span>S/ {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-poppins text-base font-extrabold text-dark border-t border-slate-200 pt-2">
            <span>TOTAL DE LA FECHA</span>
            <span className="text-secondary">S/ {total.toFixed(2)}</span>
          </div>
        </div>

        {/* SEND WHATSAPP ACTION BUTTON */}
        <button
          onClick={handleCheckout}
          disabled={cartItems.length === 0 && !birthdayCodeUsed}
          className={`w-full rounded-lg py-3.5 text-white font-lilita text-base tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all duration-300 ${
            cartItems.length > 0 || birthdayCodeUsed
              ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20 active:scale-98 cursor-pointer"
              : "bg-slate-300 shadow-none cursor-not-allowed"
          }`}
        >
          <Send className="h-4.5 w-4.5 fill-white" />
          ENVIAR PEDIDO POR WHATSAPP 📲
        </button>

        {onClose && (
          <button
            onClick={onClose}
            className="w-full text-center font-fredoka text-xs text-primary hover:text-secondary py-1 transition-colors duration-200"
          >
            Volver a la carta 🍽️
          </button>
        )}

      </div>
    </div>
  );
};
