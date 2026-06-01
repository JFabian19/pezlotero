import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, X, Check, Calendar, Star, Image as ImageIcon } from "lucide-react";

interface BirthdayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyBirthdayGift: () => void;
}

export const BirthdayModal: React.FC<BirthdayModalProps> = ({
  isOpen,
  onClose,
  onApplyBirthdayGift
}) => {
  const [step, setStep] = useState<number>(1); // 1 = Form, 2 = Ticket Gift
  const [name, setName] = useState<string>("");
  const [birthDate, setBirthDate] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !birthDate) {
      alert("¡DT! Por favor ingresa tu nombre y fecha de cumpleaños para convocar tu regalo.");
      return;
    }
    setStep(2);
  };

  const handleClaim = () => {
    onApplyBirthdayGift();
    onClose();
    // Reset modal state
    setStep(1);
    setName("");
    setBirthDate("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          
          {/* Modal Card wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-primary/10"
          >
            {/* Red header highlight bar */}
            <div className="h-2 bg-secondary" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full bg-sky-50 p-1.5 text-primary hover:bg-red-50 hover:text-secondary transition-colors duration-200"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Step 1: Form Registration */}
            {step === 1 ? (
              <div className="p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="rounded-full bg-secondary/15 p-4 text-secondary mb-3 animate-bounce">
                    <Gift className="h-10 w-10" />
                  </div>
                  <h3 className="font-lilita text-2xl text-primary tracking-normal uppercase">
                    🏆 GOLEADOR DE CUMPLEAÑOS
                  </h3>
                  <p className="font-fredoka text-xs text-dark/75 mt-1 max-w-[280px]">
                    ¡Celebra tu cumpleaños goleando el hambre! ⚽ Regístrate aquí y llévate una leche de tigre de cortesía. 🐟🎁
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="font-fredoka text-xs font-semibold text-dark/75 block mb-1.5">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Teófilo Cubillas"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-primary/20 bg-sky-50/50 px-3.5 py-2.5 font-inter text-sm text-dark placeholder-dark/35 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/25"
                    />
                  </div>

                  <div>
                    <label className="font-fredoka text-xs font-semibold text-dark/75 block mb-1.5">
                      Fecha de tu Cumpleaños
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                      <input
                        type="date"
                        required
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full rounded-lg border border-primary/20 bg-sky-50/50 py-2.5 pl-10 pr-3.5 font-inter text-sm text-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/25"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-secondary hover:bg-red-700 text-white font-lilita text-sm tracking-wider py-3 shadow-lg shadow-secondary/15 transition-all duration-300 uppercase"
                  >
                    ⚽ GENERAR REGALO ⚽
                  </button>
                </form>
              </div>
            ) : (
              /* Step 2: Custom Entry Ticket Voucher */
              <div className="p-6 bg-soccer-field">
                <div className="text-center mb-4">
                  <div className="inline-flex rounded-full bg-emerald-100 p-2 text-emerald-600 mb-1">
                    <Check className="h-5 w-5" />
                  </div>
                  <h4 className="font-lilita text-xl text-primary tracking-wide">
                    ¡CONVOCATORIA CONFIRMADA!
                  </h4>
                  <p className="font-fredoka text-xs text-dark/65">
                    Tu pase de cortesía está listo, {name.split(" ")[0]}
                  </p>
                </div>

                {/* Stadium ticket coupon layout */}
                <div className="relative rounded-xl bg-gradient-to-br from-secondary to-red-700 p-4 text-white shadow-lg overflow-hidden border-2 border-white">
                  
                  {/* Dotted border line splits */}
                  <div className="absolute top-0 bottom-0 left-4 w-0.5 border-l-2 border-dashed border-white/30" />
                  <div className="absolute top-0 bottom-0 right-4 w-0.5 border-r-2 border-dashed border-white/30" />
                  
                  {/* Decorative Ticket Corners */}
                  <div className="absolute top-1/2 -left-3 h-6 w-6 -translate-y-1/2 rounded-full bg-white border border-secondary" />
                  <div className="absolute top-1/2 -right-3 h-6 w-6 -translate-y-1/2 rounded-full bg-white border border-secondary" />

                  <div className="px-6 text-center">
                    <div className="flex items-center justify-center gap-1.5 mb-1">
                      <Star className="h-3 w-3 fill-yellow-300 text-yellow-300 animate-spin" />
                      <span className="font-lilita text-[10px] tracking-widest uppercase text-yellow-300">
                        * PASE VIP DE CATERING *
                      </span>
                      <Star className="h-3 w-3 fill-yellow-300 text-yellow-300 animate-spin" />
                    </div>

                    <h5 className="font-lilita text-2xl tracking-normal text-jersey-stroke">
                      LECHE DE TIGRE
                    </h5>
                    
                    <p className="font-fredoka text-[10px] text-white/95 mt-1 font-semibold">
                      ¡100% DE CORTESÍA / S/ 0.00!
                    </p>

                    <p className="font-inter text-[9px] text-white/80 leading-relaxed mt-2.5 max-w-[200px] mx-auto italic">
                      "¡Celebra tu cumpleaños goleando el hambre! Regístrate aquí y llévate una leche de tigre de cortesía. 🐟🎁"
                    </p>

                    {/* Placeholder Area inside Ticket for barcode/image */}
                    <div className="mt-4 rounded bg-white/10 border border-dashed border-white/40 p-2 flex flex-col items-center justify-center min-h-[50px]">
                      <ImageIcon className="h-4 w-4 opacity-75 mb-0.5" />
                      <span className="font-lilita text-[9px] tracking-wider">
                        ACA VA IMAGEN (CÓDIGO DE BARRA)
                      </span>
                    </div>

                    <div className="mt-3 flex justify-between items-center text-[8px] font-mono text-white/60">
                      <span>CUPÓN: CUMPLE-TIGRE</span>
                      <span>TITULAR: {name.toUpperCase()}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <button
                    onClick={handleClaim}
                    className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-lilita text-sm tracking-wider py-3 shadow transition-all duration-300"
                  >
                    ACTIVAR REGALO EN MI PEDIDO 🎁
                  </button>
                  <button
                    onClick={onClose}
                    className="font-fredoka text-xs text-primary/70 font-semibold hover:text-primary transition-colors duration-200 py-1"
                  >
                    Ahora no, gracias
                  </button>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
