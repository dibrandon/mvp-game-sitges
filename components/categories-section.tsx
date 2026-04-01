import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { catalogCategories } from "@/lib/catalog-data"

export function CategoriesSection() {
  return (
    <section id="categorias" className="scroll-mt-24 bg-secondary/30 py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 max-w-lg">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            Categorías
          </p>
          <h2 className="mt-2 font-serif text-[1.75rem] font-semibold tracking-tight text-foreground sm:text-3xl">
            Qué puedes encontrar en Dr. Game
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
            Juegos de mesa, Magic, Warhammer y accesorios para orientarte rápido y preguntar
            por lo que te interesa.
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 xl:grid-cols-4">
          {catalogCategories.map((category) => (
            <Card
              key={category.id}
              className="overflow-hidden rounded-[1.35rem] border-border/60 bg-card/80 py-0 shadow-sm"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardContent className="p-3 sm:p-3.5">
                <h3 className="text-[15px] font-semibold text-foreground sm:text-base">
                  {category.name}
                </h3>
                <p className="mt-1 text-[13px] leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                  {category.description}
                </p>
                <Link
                  href="#novedades"
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Ver selección
                  <ArrowRight className="size-3.5" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
