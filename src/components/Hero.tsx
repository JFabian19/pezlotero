import React from "react";
import { motion } from "framer-motion";
import { Award, Anchor, Target } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-soccer-field pb-12 pt-6">
      {/* ANTECEDENTES Y MARQUESINA SUPERIOR */}
      <div className="absolute top-0 left-0 right-0 z-30 h-10 overflow-hidden bg-secondary shadow-md">
        <div className="flex h-full items-center whitespace-nowrap">
          <div className="animate-marquee inline-block font-lilita text-sm tracking-wider text-white uppercase md:text-base">
            <span className="mx-4">⚽ PASIÓN POR EL FÚTBOL Y EL MAR • ¡PIDE TU DÚO O TRÍO GANADOR! 🐟 • ¡LA MEJOR JUGADA ES UN CEVICHE! 🌊</span>
            <span className="mx-4">⚽ PASIÓN POR EL FÚTBOL Y EL MAR • ¡PIDE TU DÚO O TRÍO GANADOR! 🐟 • ¡LA MEJOR JUGADA ES UN CEVICHE! 🌊</span>
            <span className="mx-4">⚽ PASIÓN POR EL FÚTBOL Y EL MAR • ¡PIDE TU DÚO O TRÍO GANADOR! 🐟 • ¡LA MEJOR JUGADA ES UN CEVICHE! 🌊</span>
            <span className="mx-4">⚽ PASIÓN POR EL FÚTBOL Y EL MAR • ¡PIDE TU DÚO O TRÍO GANADOR! 🐟 • ¡LA MEJOR JUGADA ES UN CEVICHE! 🌊</span>
          </div>
        </div>
      </div>

      {/* Decorative Wave Background Overlay at the bottom */}
      <div className="bg-wave-pattern absolute bottom-0 left-0 right-0 h-8 z-10" />

      {/* Main Hero Content Container */}
      <div className="mx-auto max-w-6xl px-4 pt-12 md:px-8">
        <div className="flex flex-col items-center justify-between gap-8 py-8 md:flex-row md:py-12">
          
          {/* Text and branding info */}
          <div className="flex-1 text-center md:text-left z-20">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary"
            >
              <Anchor className="h-3.5 w-3.5" />
              <span>Cevichería Temática Popular</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-lilita text-5xl tracking-normal text-primary text-jersey-stroke md:text-7xl"
            >
              EL PEZ LOTERO
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-1 font-fredoka text-2xl font-semibold text-secondary md:text-3xl"
            >
              Restaurant - Cevichería
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-4 max-w-xl font-inter text-base leading-relaxed text-dark/90"
            >
              Cevichería marina de estilo popular y lúdico con fuerte temática futbolera. Combina el amor por los pescados y mariscos con la pasión por el fútbol peruano, ofreciendo abundantes dúos, tríos y fuentes familiares.
            </motion.p>

            {/* Soccer Lineup Tactic Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start"
            >
              <div className="flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 shadow-sm border border-primary/15 text-xs font-medium text-dark">
                <Target className="h-4 w-4 text-secondary" />
                <span>Alineaciones Contundentes</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 shadow-sm border border-primary/15 text-xs font-medium text-dark">
                <Award className="h-4 w-4 text-primary" />
                <span>Dúos & Tríos Campeones</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 shadow-sm border border-primary/15 text-xs font-medium text-dark">
                <span className="text-base">🇵🇪</span>
                <span>Sabor 100% Nacional</span>
              </div>
            </motion.div>
          </div>

          {/* Placeholder block matching the exact request */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="relative flex flex-1 justify-center z-20"
          >
            {/* Pulsing ring overlay */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary to-secondary opacity-25 blur-lg animate-pulse-slow" />
            
            {/* Mascot logo image from public */}
            <div className="relative overflow-hidden rounded-full border-4 border-white bg-white p-3 shadow-2xl">
              <img
                src="/logo_pez_lotero.png"
                alt="Logo El Pez Lotero Mascot"
                className="h-64 w-64 object-contain md:h-80 md:w-80 transition-transform duration-500 hover:rotate-6 hover:scale-105"
              />
            </div>

            {/* Floating Soccer Ball Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 top-10 flex h-14 w-14 items-center justify-center rounded-full bg-secondary border-2 border-white font-lilita text-lg text-white shadow-lg shadow-secondary/30"
            >
              ⚽ GOAL!
            </motion.div>
            
            {/* Floating Lemon Badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -left-2 bottom-10 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 border-2 border-white font-lilita text-lg text-white shadow-lg shadow-emerald-500/30"
            >
              🍋 100%
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
