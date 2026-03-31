import Image from "next/image"
import Link from "next/link"
import { Calendar, Package, ShoppingCart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  homeFeaturedCatalogProducts,
  type AvailabilityStatus,
  type ProductCategory,
} from "@/lib/catalog-data"
import { cn } from "@/lib/utils"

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
    badgeClassName: "border-emerald-200/80 bg-emerald-50 text-emerald-800",
    buttonClassName: "bg-foreground text-background hover:bg-foreground/90",
    icon: ShoppingCart,
  },
  reservable: {
    label: "Reservable",
    cta: "Reservar",
    badgeClassName: "border-amber-200/80 bg-amber-50 text-amber-900",
    buttonClassName: "bg-primary text-primary-foreground hover:bg-primary/90",
    icon: Calendar,
  },
  bajo_pedido: {
    label: "Bajo pedido",
    cta: "Encargar",
    badgeClassName: "border-slate-200/90 bg-slate-50 text-slate-800",
    buttonClassName: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    icon: Package,
  },
}

export function ProductsSection() {
  return (
    <section id="novedades" className="scroll-mt-24 bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Novedades destacadas
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Una selección para descubrir, reservar o encargar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Seis productos destacados para consultar precio, disponibilidad y recogida en
              tienda de un vistazo.
            </p>
          </div>

          <Button variant="outline" className="w-full sm:w-auto" asChild>
            <Link href="#reservas">Consultar disponibilidad</Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {homeFeaturedCatalogProducts.map((product) => {
            const config = statusConfig[product.availabilityStatus]
            const Icon = config.icon

            return (
              <Card
                key={product.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border-border/70 bg-card/80 py-0 shadow-sm"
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
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-medium ${config.badgeClassName}`}
                  >
                    {config.label}
                  </Badge>
                </div>

                <CardContent className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    {categoryLabels[product.category]}
                  </p>
                  <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {product.shortDescription}
                  </p>

                  <div className="mt-auto pt-5">
                    <div>
                      <p className="text-2xl font-semibold tracking-tight text-foreground">
                        {product.priceLabel}
                      </p>
                      <p className="text-xs text-muted-foreground">Recogida en tienda</p>
                    </div>

                    <Button
                      className={cn("mt-4 h-10 w-full justify-center", config.buttonClassName)}
                      asChild
                    >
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
