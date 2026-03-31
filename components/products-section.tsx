import Image from "next/image"
import Link from "next/link"
import { Calendar, Package, ShoppingCart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  featuredCatalogProducts,
  type AvailabilityStatus,
  type ProductCategory,
} from "@/lib/catalog-data"

const categoryLabels: Record<ProductCategory, string> = {
  "juegos de mesa": "Juegos de mesa",
  magic: "Magic",
  warhammer: "Warhammer",
  accesorios: "Accesorios",
}

const statusConfig: Record<
  AvailabilityStatus,
  {
    label: string
    cta: string
    badgeClassName: string
    buttonClassName: string
    icon: typeof ShoppingCart
  }
> = {
  disponible: {
    label: "Disponible",
    cta: "Comprar",
    badgeClassName: "border-emerald-200 bg-emerald-100 text-emerald-800",
    buttonClassName: "bg-foreground text-background hover:bg-foreground/90",
    icon: ShoppingCart,
  },
  reservable: {
    label: "Reservable",
    cta: "Reservar",
    badgeClassName: "border-amber-200 bg-amber-100 text-amber-900",
    buttonClassName: "bg-amber-600 text-white hover:bg-amber-700",
    icon: Calendar,
  },
  bajo_pedido: {
    label: "Bajo pedido",
    cta: "Encargar",
    badgeClassName: "border-slate-200 bg-slate-100 text-slate-800",
    buttonClassName: "bg-slate-800 text-white hover:bg-slate-900",
    icon: Package,
  },
}

export function ProductsSection() {
  return (
    <section id="novedades" className="scroll-mt-24 bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Novedades destacadas
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Una selección para descubrir, reservar o encargar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Encuentra juegos, producto de TCG, Warhammer y accesorios con precio visible,
              disponibilidad clara y recogida en tienda.
            </p>
          </div>

          <Button variant="outline" asChild>
            <Link href="#reservas">Consultar disponibilidad</Link>
          </Button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {Object.values(statusConfig).map((status) => (
            <Badge
              key={status.label}
              variant="outline"
              className={`rounded-full px-3 py-1 text-xs font-medium ${status.badgeClassName}`}
            >
              {status.label}
            </Badge>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {featuredCatalogProducts.map((product, index) => {
            const config = statusConfig[product.availabilityStatus]
            const Icon = config.icon

            return (
              <Card
                key={product.id}
                className={`flex h-full flex-col overflow-hidden border-border/70 py-0 shadow-sm ${
                  index === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <Badge
                    variant="outline"
                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium ${config.badgeClassName}`}
                  >
                    {config.label}
                  </Badge>
                </div>

                <CardContent className="flex flex-1 flex-col p-4">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    {categoryLabels[product.category]}
                  </p>
                  <h3 className="mt-2 line-clamp-2 text-base font-semibold text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {product.shortDescription}
                  </p>

                  <div className="mt-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-2xl font-semibold tracking-tight text-foreground">
                        {product.priceLabel}
                      </p>
                      <p className="text-xs text-muted-foreground">Recogida en tienda</p>
                    </div>

                    <Button size="sm" className={config.buttonClassName} asChild>
                      <Link href="#reservas">
                        <Icon className="size-4" />
                        {config.cta}
                      </Link>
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
