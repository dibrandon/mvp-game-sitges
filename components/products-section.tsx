import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Calendar, Package } from "lucide-react"

type ProductStatus = "disponible" | "reservable" | "bajo_pedido"

interface Product {
  id: string
  name: string
  category: string
  price: number
  status: ProductStatus
  image: string
}

const products: Product[] = [
  {
    id: "1",
    name: "Aventureros al Tren: Europa",
    category: "Juegos de mesa",
    price: 44.95,
    status: "disponible",
    image: "/images/category-boardgames.jpg",
  },
  {
    id: "2",
    name: "Booster Display - Colección Élite",
    category: "Magic: The Gathering",
    price: 289.95,
    status: "reservable",
    image: "/images/category-tcg.jpg",
  },
  {
    id: "3",
    name: "Caja de Inicio Warhammer 40K",
    category: "Warhammer",
    price: 165.00,
    status: "disponible",
    image: "/images/category-miniatures.jpg",
  },
  {
    id: "4",
    name: "Set de Dados Metálicos Premium",
    category: "Accesorios",
    price: 34.95,
    status: "disponible",
    image: "/images/category-accessories.jpg",
  },
  {
    id: "5",
    name: "Wingspan: Expansión Oceanía",
    category: "Juegos de mesa",
    price: 32.95,
    status: "bajo_pedido",
    image: "/images/category-boardgames.jpg",
  },
  {
    id: "6",
    name: "Commander Deck - Edición Limitada",
    category: "Magic: The Gathering",
    price: 54.95,
    status: "reservable",
    image: "/images/category-tcg.jpg",
  },
]

const statusConfig = {
  disponible: {
    label: "Disponible",
    variant: "default" as const,
    icon: ShoppingCart,
    cta: "Comprar",
    className: "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600",
  },
  reservable: {
    label: "Reservable",
    variant: "secondary" as const,
    icon: Calendar,
    cta: "Reservar",
    className: "bg-amber-500 hover:bg-amber-600 text-white border-amber-500",
  },
  bajo_pedido: {
    label: "Bajo pedido",
    variant: "outline" as const,
    icon: Package,
    cta: "Encargar",
    className: "bg-sky-600 hover:bg-sky-700 text-white border-sky-600",
  },
}

export function ProductsSection() {
  return (
    <section id="novedades" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Novedades destacadas
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Los últimos lanzamientos y productos más buscados
            </p>
          </div>
          <Button variant="outline">
            Ver todo el catálogo
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const config = statusConfig[product.status]
            const Icon = config.icon

            return (
              <Card key={product.id} className="group overflow-hidden py-0 gap-0">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />
                  <Badge className={`absolute top-3 left-3 ${config.className}`}>
                    {config.label}
                  </Badge>
                </div>
                <CardContent className="p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {product.category}
                  </p>
                  <h3 className="mt-2 font-semibold text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-foreground">
                      {product.price.toFixed(2)} €
                    </span>
                    <Button size="sm" className="gap-2">
                      <Icon className="size-4" />
                      {config.cta}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
