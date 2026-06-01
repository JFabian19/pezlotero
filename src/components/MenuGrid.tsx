import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Flame, Plus, ShieldAlert } from "lucide-react";
import { type MenuItem, CATEGORIES, MENU_DATA } from "../data/menu";

interface MenuGridProps {
  onAddProduct: (item: MenuItem) => void;
}

export const MenuGrid: React.FC<MenuGridProps> = ({ onAddProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("todos");
  const [searchQuery, setSearchQuery] = useState<string>(" "); // starts with space or empty

  // Set default empty search properly
  const cleanSearchQuery = useMemo(() => searchQuery.trim().toLowerCase(), [searchQuery]);

  // Group and filter by category and search
  const categoriesWithProducts = useMemo(() => {
    return CATEGORIES.map((cat) => {
      const products = MENU_DATA.filter((product) => {
        const matchesCategory = product.category.toLowerCase() === cat.name.toLowerCase();
        const matchesSearch =
          cleanSearchQuery === "" ||
          product.name.toLowerCase().includes(cleanSearchQuery) ||
          product.description.toLowerCase().includes(cleanSearchQuery);
        return matchesCategory && matchesSearch;
      });
      return {
        ...cat,
        products
      };
    }).filter((catGroup) => catGroup.products.length > 0); // Hide categories with no search matches
  }, [cleanSearchQuery]);

  // Smooth scroll handler
  const handleCategoryClick = (catId: string) => {
    setSelectedCategory(catId);
    if (catId === "todos") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.getElementById(`cat-${catId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  // Spicy rendering helper
  const renderSpicy = (level?: number) => {
    if (!level || level === 0) return null;
    return (
      <div className="flex items-center gap-0.5" title={`Picante nivel ${level}`}>
        {Array.from({ length: level }).map((_, i) => (
          <Flame key={i} className="h-3.5 w-3.5 fill-secondary text-secondary shrink-0" />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      
      {/* Search Bar / Stadium Scoreboard */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h3 className="font-lilita text-3xl text-primary tracking-normal uppercase">
            ⚽ LA CARTELERA DEL DÍA
          </h3>
          <p className="font-fredoka text-sm text-dark/75">
            ¡Todos los fichajes marinos listos para jugar en tu mesa!
          </p>
        </div>

        {/* Search Input Box */}
        <div className="relative max-w-md w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
          <input
            type="text"
            placeholder="Buscar plato o ingrediente..."
            value={searchQuery === " " ? "" : searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-primary/20 bg-white py-2.5 pl-10 pr-4 font-inter text-sm text-dark placeholder-dark/40 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all duration-300"
          />
        </div>
      </div>

      {/* HORIZONTAL CATEGORY SLIDER (ANCHORS) */}
      <div className="sticky top-0 z-30 flex overflow-x-auto pb-3 pt-2 gap-2 bg-sky-50/90 backdrop-blur-md border-b border-primary/5 scrollbar-thin scrollbar-thumb-primary/30">
        <button
          onClick={() => handleCategoryClick("todos")}
          className={`flex items-center gap-1.5 rounded-full px-5 py-2 font-fredoka text-xs font-semibold whitespace-nowrap tracking-wide transition-all duration-300 ${
            selectedCategory === "todos"
              ? "bg-primary text-white shadow-md"
              : "bg-white text-primary border border-primary/15 hover:bg-sky-50"
          }`}
        >
          <span>🍽️</span>
          <span>Inicio</span>
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`flex items-center gap-1.5 rounded-full px-5 py-2 font-fredoka text-xs font-semibold whitespace-nowrap tracking-wide transition-all duration-300 ${
              selectedCategory === cat.id
                ? "bg-primary text-white shadow-md"
                : "bg-white text-primary border border-primary/15 hover:bg-sky-50"
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* DYNAMIC DISH LIST SEPARATED BY CATEGORIES */}
      <div className="space-y-12">
        <AnimatePresence mode="popLayout">
          {categoriesWithProducts.map((catGroup) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              key={catGroup.id}
              id={`cat-${catGroup.id}`}
              className="scroll-mt-20 space-y-4"
            >
              
              {/* Category Name Separator Header */}
              <div className="flex items-center gap-2 border-b-2 border-primary/15 pb-2">
                <span className="text-2xl">{catGroup.icon}</span>
                <h3 className="font-lilita text-xl text-primary tracking-wider uppercase">
                  {catGroup.name}
                </h3>
                <span className="rounded-full bg-sky-100 text-primary text-[10px] font-fredoka font-semibold px-2 py-0.5 ml-2">
                  {catGroup.products.length} platos
                </span>
              </div>

              {/* Two-Column Responsive Dish Grid for Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {catGroup.products.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col sm:flex-row justify-between overflow-hidden rounded-2xl bg-white border border-primary/10 hover:border-primary/20 shadow-sm hover:shadow-md transition-all duration-300 group"
                  >
                    
                    {/* Placeholder Area: 'ACA VA IMAGEN' Box */}
                    <div className="relative aspect-[16/10] sm:aspect-square w-full sm:w-28 flex flex-col items-center justify-center bg-slate-50 border-b sm:border-b-0 sm:border-r border-primary/10 overflow-hidden shrink-0 select-none">
                      <div className="flex flex-col items-center justify-center border border-dashed border-primary/25 rounded p-2 bg-sky-50/50 text-center max-w-[85%] transition-transform duration-500 group-hover:scale-105">
                        <span className="font-lilita text-[8px] text-primary/80 tracking-widest block leading-none">
                          ACA VA
                        </span>
                        <span className="font-lilita text-[8px] text-primary/80 tracking-widest block mt-0.5 leading-none">
                          IMAGEN
                        </span>
                      </div>

                      {/* Special Dish Badge */}
                      {product.badge && (
                        <span className="absolute left-1.5 top-1.5 rounded bg-secondary font-lilita text-[7px] tracking-wide text-white uppercase px-1.5 py-0.5 shadow-md">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Card Content details */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-poppins text-sm font-bold text-dark leading-tight group-hover:text-primary transition-colors duration-200">
                            {product.name}
                          </h4>
                          {renderSpicy(product.spicyLevel)}
                        </div>
                        <p className="font-inter text-[11px] text-dark/70 mt-1.5 line-clamp-2">
                          {product.description}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-50 pt-2 shrink-0">
                        <div>
                          <span className="font-poppins text-sm font-bold text-secondary">
                            S/ {product.price.toFixed(2)}
                          </span>
                        </div>

                        <button
                          onClick={() => onAddProduct(product)}
                          className="flex items-center gap-1 rounded-full bg-primary hover:bg-primary/95 text-white font-lilita text-[9px] tracking-wider px-3.5 py-1.5 shadow transition-all duration-300 transform active:scale-95"
                        >
                          <Plus className="h-3 w-3" />
                          CONVOCAR
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </AnimatePresence>

        {/* Empty Search Fallback */}
        {categoriesWithProducts.length === 0 && (
          <div className="py-12 text-center rounded-2xl border-2 border-dashed border-primary/20 bg-sky-50/50">
            <ShieldAlert className="h-10 w-10 text-primary/60 mx-auto mb-2" />
            <h4 className="font-lilita text-xl text-primary tracking-wide">
              ¡SIN CONVOCADOS EN ESTA FECHA!
            </h4>
            <p className="font-fredoka text-sm text-dark/75 mt-1">
              Prueba buscando otro nombre o borra tu búsqueda para ver toda la cartelera.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};
