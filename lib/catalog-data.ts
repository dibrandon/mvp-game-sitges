export type ProductCategory = "juegos de mesa" | "magic" | "warhammer" | "accesorios"
export type AvailabilityStatus = "disponible" | "reservable" | "bajo_pedido"

export interface CatalogCategory {
  id: ProductCategory
  name: string
  description: string
  image: string
}

export interface CatalogProduct {
  id: string
  name: string
  category: ProductCategory
  shortDescription: string
  priceLabel: string
  availabilityStatus: AvailabilityStatus
  image: string
  featured: boolean
}

export const catalogCategories: CatalogCategory[] = [
  {
    id: "juegos de mesa",
    name: "Juegos de mesa",
    description: "Familiares, cooperativos y estrategia para jugar en casa o descubrir en tienda.",
    image: "/images/category-boardgames.jpg",
  },
  {
    id: "magic",
    name: "Magic",
    description: "Sobres, mazos listos para jugar y producto pensado para reserva o reposición.",
    image: "/images/category-tcg.jpg",
  },
  {
    id: "warhammer",
    name: "Warhammer",
    description: "Cajas de inicio, miniaturas y material para arrancar o ampliar tu proyecto.",
    image: "/images/category-miniatures.jpg",
  },
  {
    id: "accesorios",
    name: "Accesorios",
    description: "Fundas, deck boxes, dados, pinturas y pequeño material para el hobby diario.",
    image: "/images/category-accessories.jpg",
  },
]

export const catalogProducts: CatalogProduct[] = [
  {
    id: "bg-catan",
    name: "CATAN",
    category: "juegos de mesa",
    shortDescription: "Un clásico fácil de recomendar para empezar o regalar con acierto.",
    priceLabel: "44,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-boardgames.jpg",
    featured: true,
  },
  {
    id: "bg-carcassonne",
    name: "Carcassonne",
    category: "juegos de mesa",
    shortDescription: "Colocación de losetas accesible, ágil y fácil de sacar a mesa.",
    priceLabel: "32,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-boardgames.jpg",
    featured: false,
  },
  {
    id: "bg-azul",
    name: "Azul",
    category: "juegos de mesa",
    shortDescription: "Abstracto elegante con producción cuidada y partidas rápidas.",
    priceLabel: "39,95 €",
    availabilityStatus: "reservable",
    image: "/images/category-boardgames.jpg",
    featured: true,
  },
  {
    id: "bg-atr-europa",
    name: "Aventureros al Tren: Europa",
    category: "juegos de mesa",
    shortDescription: "Muy fácil de sacar a mesa para grupos que quieren aprender rápido y repetir.",
    priceLabel: "47,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-boardgames.jpg",
    featured: true,
  },
  {
    id: "bg-ark-nova",
    name: "Ark Nova",
    category: "juegos de mesa",
    shortDescription: "Euro exigente para quien busca profundidad y mucha mesa.",
    priceLabel: "74,95 €",
    availabilityStatus: "reservable",
    image: "/images/category-boardgames.jpg",
    featured: false,
  },
  {
    id: "bg-dixit",
    name: "Dixit",
    category: "juegos de mesa",
    shortDescription: "Ilustración, intuición y partidas familiares con perfil muy amplio.",
    priceLabel: "34,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-boardgames.jpg",
    featured: false,
  },
  {
    id: "mtg-starter-kit",
    name: "Starter Kit Magic: The Gathering",
    category: "magic",
    shortDescription: "Dos mazos y material de inicio para empezar a jugar sin complicaciones.",
    priceLabel: "19,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-tcg.jpg",
    featured: false,
  },
  {
    id: "mtg-commander-deck",
    name: "Commander Deck listo para jugar",
    category: "magic",
    shortDescription: "Entrada directa a Commander con mazo listo para jugar desde la primera partida.",
    priceLabel: "54,95 €",
    availabilityStatus: "reservable",
    image: "/images/category-tcg.jpg",
    featured: true,
  },
  {
    id: "mtg-play-booster",
    name: "Play Booster individual",
    category: "magic",
    shortDescription: "Sobre suelto para abrir, draftear o completar compra de mostrador.",
    priceLabel: "5,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-tcg.jpg",
    featured: false,
  },
  {
    id: "mtg-bundle",
    name: "Bundle de colección actual",
    category: "magic",
    shortDescription: "Formato cómodo para regalo, colección o ampliar stock personal.",
    priceLabel: "49,95 €",
    availabilityStatus: "reservable",
    image: "/images/category-tcg.jpg",
    featured: false,
  },
  {
    id: "mtg-box",
    name: "Caja de sobres Play Booster",
    category: "magic",
    shortDescription: "Buena opción para reservar producto, abrir colección o montar draft con tiempo.",
    priceLabel: "164,95 €",
    availabilityStatus: "bajo_pedido",
    image: "/images/category-tcg.jpg",
    featured: true,
  },
  {
    id: "mtg-jumpstart",
    name: "Jumpstart Booster",
    category: "magic",
    shortDescription: "Entrada rápida a partidas casuales y compra impulsiva bien resuelta.",
    priceLabel: "6,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-tcg.jpg",
    featured: false,
  },
  {
    id: "wh-40k-intro",
    name: "Warhammer 40,000 Introductory Set",
    category: "warhammer",
    shortDescription: "Caja pensada para empezar con miniaturas, reglas y primeras sesiones de hobby.",
    priceLabel: "65,00 €",
    availabilityStatus: "disponible",
    image: "/images/category-miniatures.jpg",
    featured: true,
  },
  {
    id: "wh-combat-patrol",
    name: "Combat Patrol: Space Marines",
    category: "warhammer",
    shortDescription: "Formato muy buscado para construir una fuerza jugable desde cero.",
    priceLabel: "130,00 €",
    availabilityStatus: "reservable",
    image: "/images/category-miniatures.jpg",
    featured: true,
  },
  {
    id: "wh-kill-team",
    name: "Kill Team: Starter Set",
    category: "warhammer",
    shortDescription: "Escaramuzas ágiles para quien quiere entrar en mesa sin irse a gran formato.",
    priceLabel: "92,50 €",
    availabilityStatus: "reservable",
    image: "/images/category-miniatures.jpg",
    featured: false,
  },
  {
    id: "wh-aos-intro",
    name: "Age of Sigmar Introductory Set",
    category: "warhammer",
    shortDescription: "Punto de partida para fantasía con reglas accesibles y material básico.",
    priceLabel: "55,00 €",
    availabilityStatus: "bajo_pedido",
    image: "/images/category-miniatures.jpg",
    featured: false,
  },
  {
    id: "wh-codex-space-marines",
    name: "Codex: Space Marines",
    category: "warhammer",
    shortDescription: "Libro clave para jugadores que quieren actualizar lista y referencias.",
    priceLabel: "47,50 €",
    availabilityStatus: "bajo_pedido",
    image: "/images/category-miniatures.jpg",
    featured: false,
  },
  {
    id: "wh-paints-tools",
    name: "Citadel Paints + Tools Set",
    category: "warhammer",
    shortDescription: "Kit útil para empezar a pintar con material básico bien resuelto.",
    priceLabel: "33,50 €",
    availabilityStatus: "disponible",
    image: "/images/category-miniatures.jpg",
    featured: false,
  },
  {
    id: "ac-sleeves",
    name: "Fundas Standard 100 unidades",
    category: "accesorios",
    shortDescription: "Protección de batalla para TCG y juegos de cartas de uso frecuente.",
    priceLabel: "6,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-accessories.jpg",
    featured: false,
  },
  {
    id: "ac-deck-box",
    name: "Deck Box premium para Commander",
    category: "accesorios",
    shortDescription: "Accesorio cómodo para llevar mazo y tokens bien protegidos a tienda o evento.",
    priceLabel: "14,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-accessories.jpg",
    featured: true,
  },
  {
    id: "ac-playmat",
    name: "Playmat para TCG",
    category: "accesorios",
    shortDescription: "Superficie cómoda para mesa casual, torneo o cuidado de cartas.",
    priceLabel: "19,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-accessories.jpg",
    featured: false,
  },
  {
    id: "ac-dice-set",
    name: "Set de dados para rol",
    category: "accesorios",
    shortDescription: "Set completo para campañas, one-shots y regalo rápido de mostrador.",
    priceLabel: "12,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-accessories.jpg",
    featured: false,
  },
  {
    id: "ac-brushes",
    name: "Pinceles sintéticos para hobby",
    category: "accesorios",
    shortDescription: "Pack funcional para iniciarse en pintura de miniaturas sin complicarse.",
    priceLabel: "9,95 €",
    availabilityStatus: "disponible",
    image: "/images/category-accessories.jpg",
    featured: false,
  },
  {
    id: "ac-plastic-glue",
    name: "Cola plástica para miniaturas",
    category: "accesorios",
    shortDescription: "Consumible habitual para montaje, reposición o compra junto a caja.",
    priceLabel: "7,50 €",
    availabilityStatus: "bajo_pedido",
    image: "/images/category-accessories.jpg",
    featured: false,
  },
]

export const featuredCatalogProducts = catalogProducts.filter((product) => product.featured)

const homeFeaturedProductIds = [
  "bg-catan",
  "bg-atr-europa",
  "mtg-commander-deck",
  "mtg-box",
  "wh-40k-intro",
  "ac-deck-box",
]

export const homeFeaturedCatalogProducts = homeFeaturedProductIds
  .map((id) => catalogProducts.find((product) => product.id === id))
  .filter((product): product is CatalogProduct => Boolean(product))
