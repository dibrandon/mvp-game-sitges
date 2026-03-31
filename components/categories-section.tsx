import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { catalogCategories } from "@/lib/catalog-data"

export function CategoriesSection() {
  return (
    <section id="categorias" className="scroll-mt-24 bg-secondary/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Qué vende la tienda
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Cuatro líneas claras para entender la propuesta
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            La home ordena la oferta en familias reconocibles para que un cliente local vea
            rápido qué puede descubrir, reservar o encargar en Dr. Game.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {catalogCategories.map((category) => (
            <Card key={category.id} className="overflow-hidden border-border/70 py-0 shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardContent className="p-5">
                <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <Button variant="link" className="mt-3 h-auto px-0" asChild>
                  <Link href="#novedades">
                    Ver selección
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
