import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, Package, ShoppingCart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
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
    badgeClassName: "border-emerald-200/60 bg-background/90 text-emerald-700",
    buttonClassName: "bg-foreground text-background hover:bg-foreground/90",
    icon: ShoppingCart,
  },
  reservable: {
    label: "Reservable",
    cta: "Reservar",
    badgeClassName: "border-amber-200/60 bg-background/90 text-amber-700",
    buttonClassName: "bg-primary/90 text-primary-foreground hover:bg-primary",
    icon: Calendar,
  },
  bajo_pedido: {
    label: "Bajo pedido",
    cta: "Encargar",
    badgeClassName: "border-slate-200/60 bg-background/90 text-slate-700",
    buttonClassName: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    icon: Package,
  },
}

export function ProductsSection() {
  return (
    <section id="novedades" className="scroll-mt-24 bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Novedades destacadas
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Una selección para acertar, regalar o reservar a tiempo
            </h2>
            <p className="mt-2.5 text-[15px] leading-6 text-muted-foreground sm:max-w-2xl sm:text-lg sm:leading-7">
              Seis referencias fáciles de recomendar para empezar, hacer un regalo o dejar
              resueltas antes de pasar por tienda.
            </p>
          </div>

          <Link
            href="#reservas"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary/90 transition-colors hover:text-foreground"
          >
            Consultar disponibilidad
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {homeFeaturedCatalogProducts.map((product) => {
            const config = statusConfig[product.availabilityStatus]
            const Icon = config.icon

            return (
              <Card
                key={product.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border-border/60 bg-card/90 py-0 shadow-sm"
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
                    className={`absolute left-2.5 top-2.5 rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] shadow-none ${config.badgeClassName}`}
                  >
                    {config.label}
                  </Badge>
                </div>

                <CardContent className="flex flex-1 flex-col p-3.5 sm:p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/80">
                    {categoryLabels[product.category]}
                  </p>
                  <h3 className="mt-1 min-h-[2.75rem] line-clamp-2 text-[1.05rem] font-semibold leading-6 text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 min-h-[2.75rem] line-clamp-2 text-sm leading-5 text-muted-foreground">
                    {product.shortDescription}
                  </p>

                  <div className="mt-auto flex flex-col gap-3 pt-3">
                    <div>
                      <p className="text-[1.6rem] font-semibold leading-none tracking-tight text-foreground">
                        {product.priceLabel}
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        Recogida en tienda
                      </p>
                    </div>

                    <Link
                      href="#reservas"
                      className={cn(
                        "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors",
                        config.buttonClassName,
                      )}
                    >
                      <Icon className="size-4" />
                      {config.cta}
                    </Link>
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
