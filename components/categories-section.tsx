import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { catalogCategories } from "@/lib/catalog-data"

export function CategoriesSection() {
  return (
    <section id="categorias" className="scroll-mt-24 bg-secondary/30 py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Categorías
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Qué puedes encontrar en Dr. Game
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Juegos de mesa, Magic, Warhammer y accesorios para jugar, regalar o seguir tu
            afición con una tienda especializada cerca.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {catalogCategories.map((category) => (
            <Card
              key={category.id}
              className="overflow-hidden rounded-2xl border-border/70 bg-card/80 py-0 shadow-sm"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-muted">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="text-base font-semibold text-foreground">{category.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <Link
                  href="#novedades"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-foreground"
                >
                  Ver selección
                  <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
