export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image?: string;
  spicyLevel?: number; // 0 = No picante, 1 = Poco, 2 = Medio, 3 = Fuerte
  badge?: string; // e.g., "Popular", "DT Recomendado", "Goleador"
  isDuo?: boolean;
  isTrio?: boolean;
  isFamiliar?: boolean;
}

export const CATEGORIES = [
  { id: "leches", name: "Mis Leches", icon: "🥛" },
  { id: "ceviches", name: "Nuestros Ceviches", icon: "🍋" },
  { id: "arroces", name: "Arroces", icon: "🍚" },
  { id: "fritos", name: "Los Fritos", icon: "🍤" },
  { id: "duos", name: "Dúos", icon: "👥" },
  { id: "trios", name: "Tríos", icon: "🏆" },
  { id: "causitas", name: "Causitas", icon: "🟨" },
  { id: "caldos", name: "Los Caldos", icon: "🍲" },
  { id: "criollos", name: "Pastas y Criollos", icon: "🍝" },
  { id: "familiares", name: "Familiares", icon: "👨‍👩‍👧‍👦" },
  { id: "bebidas", name: "Bebidas", icon: "🥤" }
] as const;

export const MENU_DATA: MenuItem[] = [
  // --- MIS LECHES ---
  {
    id: "leche-pezlotero",
    name: "Leche de tigre Pezlotero",
    category: "Mis Leches",
    description: "Clásica leche de tigre de la casa, ultra refrescante y levantamuertos.",
    price: 15.00,
    spicyLevel: 1,
    badge: "El 10 de la Casa ⚽"
  },
  {
    id: "leche-tigrillo",
    name: "Leche de tigre tigrillo",
    category: "Mis Leches",
    description: "Preparada con una cremosa y aromática base de ají amarillo peruano.",
    price: 16.00,
    spicyLevel: 1,
    badge: "Clásico"
  },
  {
    id: "leche-endiablado",
    name: "Leche de tigre endiablado",
    category: "Mis Leches",
    description: "Preparada con crema de rocoto picante, especial para valientes.",
    price: 16.00,
    spicyLevel: 3,
    badge: "¡Pica Duro! 🔥"
  },
  {
    id: "leche-mixtura",
    name: "Leche de tigre de Mixtura",
    category: "Mis Leches",
    description: "Exquisita base de leche de tigre coronada con una selección generosa de mariscos.",
    price: 17.00,
    spicyLevel: 1,
    badge: "Recomendado"
  },
  {
    id: "leche-pantera",
    name: "Leche de Pantera",
    category: "Mis Leches",
    description: "Poderosa y afrodisíaca leche de tigre elaborada con selectas conchas negras de Tumbes.",
    price: 25.00,
    spicyLevel: 2,
    badge: "¡Fuerza Pura! 💪"
  },

  // --- NUESTROS CEVICHES ---
  {
    id: "ceviche-pescado-pota",
    name: "Ceviche de pescado + chicharrón de pota",
    category: "Nuestros Ceviches",
    description: "Ceviche fresco de pescado del día en su punto de limón, acompañado con crocante chicharrón de pota caliente.",
    price: 22.00,
    spicyLevel: 2,
    badge: "El Favorito del DT 🏆"
  },
  {
    id: "ceviche-pota-chicharron",
    name: "Ceviche de pota + chicharrón",
    category: "Nuestros Ceviches",
    description: "Refrescante ceviche de pota tierna con su respectivo chicharrón súper crocante.",
    price: 14.00,
    spicyLevel: 2,
    badge: "Jugada Económica"
  },
  {
    id: "ceviche-conchas-negras",
    name: "Ceviche de conchas negras",
    category: "Nuestros Ceviches",
    description: "Ceviche tradicional elaborado con las más frescas conchas negras de Tumbes.",
    price: 35.00,
    spicyLevel: 2,
    badge: "Premium"
  },
  {
    id: "ceviche-clasico-mixto",
    name: "Clásico",
    category: "Nuestros Ceviches",
    description: "La combinación perfecta de conchas negras y pescado fresco en una misma jugada marina.",
    price: 40.00,
    spicyLevel: 2,
    badge: "Doble Goleador ⚽⚽"
  },
  {
    id: "ceviche-mixto-pota",
    name: "Ceviche mixto + chicharrón de pota",
    category: "Nuestros Ceviches",
    description: "Ceviche variado con pescados y mariscos del día, acompañado de crujiente chicharrón de pota.",
    price: 30.00,
    spicyLevel: 2,
    badge: "Popular"
  },

  // --- ARROCES ---
  {
    id: "arroz-mariscos",
    name: "Arroz con mariscos",
    category: "Arroces",
    description: "Arroz graneado y sazonado con una espectacular selección de mariscos en su punto exacto de cocción.",
    price: 20.00,
    badge: "Tradicional"
  },
  {
    id: "chaufa-mariscos",
    name: "Chaufa de mariscos",
    category: "Arroces",
    description: "Fusión peruano-china: Arroz chaufa saltado a fuego vivo al wok con frescos mariscos.",
    price: 20.00,
    badge: "Fusión Wok"
  },
  {
    id: "chaufa-pescado",
    name: "Chaufa de pescado",
    category: "Arroces",
    description: "Arroz chaufa aromático saltado al wok con sabrosos trozos de pescado frito dorado.",
    price: 25.00,
    badge: "¡Bien Servido!"
  },

  // --- LOS FRITOS ---
  {
    id: "frito-chicharron-pota",
    name: "Chicharrón de pota",
    category: "Los Fritos",
    description: "Trozos crocantes y sazonados de pota frita, acompañados de yucas doradas y salsa criolla.",
    price: 15.00,
    badge: "Crocante"
  },
  {
    id: "frito-chicharron-pescado",
    name: "Chicharrón de pescado",
    category: "Los Fritos",
    description: "Trozos crocantes de pescado frito en tempura de la casa, super crujientes por fuera y jugosos por dentro.",
    price: 25.00,
    badge: "El Más Pedido"
  },
  {
    id: "frito-chicharron-mixto",
    name: "Chicharrón mixto",
    category: "Los Fritos",
    description: "Un mix crocante espectacular de pescado y variedad de mariscos fritos con yucas.",
    price: 30.00,
    badge: "¡Súper Ganador!"
  },
  {
    id: "frito-cabrilla",
    name: "Pescado frito Cabrilla",
    category: "Los Fritos",
    description: "Cabrilla entera frita a la perfección, piel crocante, acompañada de arroz graneado, yuca y ensalada criolla fresca.",
    price: 25.00,
    badge: "Pescado Entero"
  },
  {
    id: "frito-filete",
    name: "Pescado filete",
    category: "Los Fritos",
    description: "Filete de pescado frito dorado, acompañado de arroz, yuca sancochada y abundante ensalada.",
    price: 20.00
  },

  // --- DÚOS ---
  {
    id: "duo-conchas-negras",
    name: "Ceviche de conchas negras + Arroz con mariscos o chaufa",
    category: "Dúos",
    description: "Dúo poderoso a tu elección: Elige entre arroz con mariscos o arroz chaufa como acompañante perfecto.",
    price: 35.00,
    badge: "Dupla Goleadora 👥",
    isDuo: true
  },
  {
    id: "duo-clasico-pescado",
    name: "Ceviche de pescado + Arroz con mariscos o chaufa",
    category: "Dúos",
    description: "El dúo marino más clásico y pedido. Frescura cítrica y sabor de wok en una sola jugada.",
    price: 25.00,
    badge: "El Favorito de la Hinchada",
    isDuo: true
  },
  {
    id: "duo-pota",
    name: "Ceviche de pota + Arroz con mariscos o chaufa",
    category: "Dúos",
    description: "Dúo marino contundente a base de pota, ideal para reponer energías después del partido.",
    price: 25.00,
    isDuo: true
  },
  {
    id: "duo-ceviche-chicharron",
    name: "Ceviche de pescado + Chicharrón de pescado",
    category: "Dúos",
    description: "El combo infaltable que equilibra a la perfección la frescura marina con el crocante caliente.",
    price: 30.00,
    badge: "Poder Celestial ✨",
    isDuo: true
  },

  // --- TRÍOS ---
  {
    id: "trio-conchas-negras",
    name: "Ceviche de conchas negras + Arroz con mariscos/chaufa + Chicharrón de pescado",
    category: "Tríos",
    description: "Trío de campeones: Conchas negras afrodisíacas, arroz marino y pescado crocante.",
    price: 40.00,
    badge: "Trío Campeón 🏆🏆🏆",
    isTrio: true
  },
  {
    id: "trio-popular",
    name: "Ceviche de pescado + Arroz con mariscos/chaufa + Chicharrón de pota",
    category: "Tríos",
    description: "Trío popular y ultra contundente. La combinación favorita para compartir con amigos.",
    price: 30.00,
    badge: "El Jugador del Partido ⭐",
    isTrio: true
  },
  {
    id: "trio-pota-pota",
    name: "Ceviche de pota + Arroz con mariscos/chaufa + Chicharrón de pota",
    category: "Tríos",
    description: "El trío perfecto de la casa donde la pota brilla tanto en ceviche como en chicharrón.",
    price: 30.00,
    badge: "Pura Pota Lotera",
    isTrio: true
  },
  {
    id: "trio-clasico",
    name: "Ceviche de pescado + Arroz con mariscos/chaufa + Chicharrón de pescado",
    category: "Tríos",
    description: "El trío clásico marino por excelencia. Garantía de sabor, contundencia y frescura.",
    price: 35.00,
    badge: "Hat-Trick Marino ⚽⚽⚽",
    isTrio: true
  },
  {
    id: "trio-causa",
    name: "Trío Causa asevichada + Arroz con mariscos/chaufa + Chicharrón de pota",
    category: "Tríos",
    description: "Espectacular variedad que incorpora la suavidad de nuestra causa asevichada estrella.",
    price: 35.00,
    badge: "Táctica de Lujo 💎",
    isTrio: true
  },

  // --- PASTAS Y CRIOLLOS ---
  {
    id: "criollo-lomo-saltado",
    name: "Lomo saltado",
    category: "Pastas y Criollos",
    description: "Clásico lomo saltado peruano al wok con cebolla, tomate, papas fritas crujientes y arroz blanco.",
    price: 25.00,
    badge: "Fuego Criollo 🔥"
  },
  {
    id: "criollo-pollo-saltado",
    name: "Pollo saltado",
    category: "Pastas y Criollos",
    description: "Trozos de pollo jugosos saltados al wok con papas fritas y arroz graneado.",
    price: 22.00
  },
  {
    id: "criollo-pollo-plancha",
    name: "Pollo a la plancha",
    category: "Pastas y Criollos",
    description: "Filete de pollo a la plancha en su punto de cocción, servido con arroz y ensalada.",
    price: 22.00
  },
  {
    id: "criollo-chicharron-pollo",
    name: "Chicharrón de pollo",
    category: "Pastas y Criollos",
    description: "Trozos crujientes y bien dorados de pollo frito, acompañados de papas fritas.",
    price: 22.00
  },
  {
    id: "criollo-tallarin-carne",
    name: "Tallarín saltado de carne",
    category: "Pastas y Criollos",
    description: "Fideos tallarines saltados al wok con jugosos trozos de lomo de carne, verduras y sazón peruana.",
    price: 25.00
  },
  {
    id: "criollo-tallarin-pollo",
    name: "Tallarín saltado de pollo",
    category: "Pastas y Criollos",
    description: "Fideos tallarines saltados al wok con pollo, pimientos, cebolla y tomates jugosos.",
    price: 22.00
  },
  {
    id: "criollo-tallarin-verde",
    name: "Tallarín verde con pollo a la plancha",
    category: "Pastas y Criollos",
    description: "Tallarines bañados en una sabrosa y cremosa salsa verde pesto peruana con filete de pollo.",
    price: 22.00
  },
  {
    id: "criollo-tallarin-huancaina",
    name: "Tallarín a la huancayna con lomo saltado",
    category: "Pastas y Criollos",
    description: "Fideos sumergidos en una cremosa y tradicional salsa a la huancaína, coronados con un jugoso lomo saltado al wok.",
    price: 28.00,
    badge: "Campeón de Peso Pesado 🥇"
  },

  // --- LOS CALDOS ---
  {
    id: "caldo-chilcano",
    name: "Chilcano de pescado",
    category: "Los Caldos",
    description: "Sustancioso y reconfortante caldo concentrado de pescado del día con cebollita china.",
    price: 10.00,
    badge: "Levanta Muertos 🧟"
  },
  {
    id: "caldo-chilcano-especial",
    name: "Chilcano especial",
    category: "Los Caldos",
    description: "Concentrado repotenciado con langostinos, mariscos seleccionados y filete de pescado.",
    price: 12.00,
    badge: "Tiro Libre"
  },
  {
    id: "caldo-parihuela-cabrilla",
    name: "Parihuela o sudado de pescado cabrilla",
    category: "Los Caldos",
    description: "Sopa marina súper concentrada y picante con cabrilla entera, o si prefieres en estilo sudado tradicional.",
    price: 25.00,
    badge: "Concentrado de Poder"
  },
  {
    id: "caldo-parihuela-filete",
    name: "Parihuela o sudado de filete de pescado",
    category: "Los Caldos",
    description: "Parihuela caliente concentrada o preparación de sudado suave de filete de pescado fresco.",
    price: 20.00
  },

  // --- CAUSITAS ---
  {
    id: "causa-asevichada",
    name: "Causa asevichada",
    category: "Causitas",
    description: "Causa de papa amarilla rellena y coronada con un generoso ceviche clásico cítrico y picante.",
    price: 20.00,
    spicyLevel: 1,
    badge: "La Revelación 🌟"
  },
  {
    id: "causa-langostinos",
    name: "Causa langostinos",
    category: "Causitas",
    description: "Causa suave de papa amarilla, palta fresca, rellena y decorada con langostinos y salsa golf.",
    price: 20.00
  },
  {
    id: "causa-salsa-mariscos",
    name: "Causa en salsa de mariscos",
    category: "Causitas",
    description: "Causa tradicional bañada en una suculenta y cremosa salsa caliente de mariscos mixtos.",
    price: 20.00,
    badge: "Estilo Gourmet"
  },
  {
    id: "causa-lomo-saltado",
    name: "Causa de lomo saltado",
    category: "Causitas",
    description: "Sorprendente fusión fría-caliente: Causa de papa amarilla coronada con jugoso lomo saltado recién hecho.",
    price: 22.00,
    badge: "Jugada Maestra 🧠"
  },

  // --- FAMILIARES ---
  {
    id: "familiar-fuente-pescado-pota",
    name: "Fuente de ceviche pescado + Chicharrón de pota",
    category: "Familiares",
    description: "Mega fuente marina para compartir en familia o con la hinchada completa. Ceviche y chicharrón en tamaño familiar.",
    price: 65.00,
    isFamiliar: true,
    badge: "Fuente Familiar 👨‍👩‍👧‍👦"
  },
  {
    id: "familiar-fuente-pescado-pescado",
    name: "Fuente de ceviche pescado + Chicharrón de pescado",
    category: "Familiares",
    description: "La fuente marina premium definitiva. Ceviche fresco y chicharrón de pescado crujiente para toda la mesa.",
    price: 75.00,
    isFamiliar: true,
    badge: "Tribuna Oriente"
  },
  {
    id: "familiar-fuente-mixto-pota",
    name: "Fuente de ceviche Mixto + Chicharrón de pota",
    category: "Familiares",
    description: "Súper fuente con ceviche de mariscos y pescados surtidos junto a crujiente chicharrón de pota.",
    price: 75.00,
    isFamiliar: true,
    badge: "Tribuna Occidente"
  },
  {
    id: "familiar-jalea-pescado",
    name: "Fuente de jalea de pescado",
    category: "Familiares",
    description: "Abundante y majestuosa porción de pescado frito crujiente para compartir con la mesa.",
    price: 65.00,
    isFamiliar: true
  },
  {
    id: "familiar-jalea-mixta",
    name: "Fuente de jalea mixta",
    category: "Familiares",
    description: "Montaña marina crujiente: Abundante porción de pescados y mariscos crocantes para compartir, acompañados de salsa criolla y yucas.",
    price: 75.00,
    isFamiliar: true,
    badge: "¡La Gran Hinchada!"
  },
  {
    id: "familiar-fuente-arroz",
    name: "Fuente de arroz con mariscos o chaufa",
    category: "Familiares",
    description: "Gran fuente de arroz con mariscos o arroz chaufa a elección, súper contundente.",
    price: 60.00,
    isFamiliar: true
  },
  {
    id: "familiar-ronda-marina",
    name: "Ronda marina",
    category: "Familiares",
    description: "La jugada definitiva: Ceviche de pescado, arroz con mariscos, chaufa de mariscos, chicharrón de pota y causita. Todo en una sola ronda gigante.",
    price: 70.00,
    isFamiliar: true,
    badge: "🏆 EL GRAND SLAM MARINO 🏆"
  },

  // --- BEBIDAS ---
  {
    id: "bebida-gaseosa-1l",
    name: "Gaseosa 1L",
    category: "Bebidas",
    description: "Gaseosa helada en botella de 1 Litro (Inca Kola o Coca Cola).",
    price: 8.00
  },
  {
    id: "bebida-gaseosa-1.5l",
    name: "Gaseosa 1 1/2 L",
    category: "Bebidas",
    description: "Gaseosa helada en botella de Litro y Medio.",
    price: 10.00
  },
  {
    id: "bebida-chicha-1l",
    name: "Chicha morada 1L",
    category: "Bebidas",
    description: "Deliciosa y tradicional chicha morada de maíz morado preparada en casa, en jarra de 1 Litro.",
    price: 8.00,
    badge: "Artesanal 🍇"
  },
  {
    id: "bebida-cerveza-pilsen",
    name: "Cerveza Pilsen",
    category: "Bebidas",
    description: "Cerveza Pilsen Callao helada en botella, la compañera ideal de los ceviches.",
    price: 10.00,
    badge: "Bien Helada ❄️"
  },
  {
    id: "bebida-cerveza-cusquena",
    name: "Cerveza negra/Cuzqueña",
    category: "Bebidas",
    description: "Cerveza Cuzqueña helada a elección (Regular, Trigo o Negra).",
    price: 12.00
  },
  {
    id: "bebida-agua",
    name: "Agua mineral",
    category: "Bebidas",
    description: "Botella de agua mineral personal (Con o sin gas).",
    price: 3.00
  }
];
