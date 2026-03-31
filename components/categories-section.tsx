import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    name: "Juegos de mesa",
    description: "Estrategia, cooperativos, familiares y más",
    image: "/images/category-boardgames.jpg",
    href: "#",
  },
  {
    name: "Magic: The Gathering",
    description: "Sobres, mazos, cartas sueltas y reservas",
    image: "/images/category-tcg.jpg",
    href: "#",
  },
  {
    name: "Warhammer",
    description: "Miniaturas, pinturas y accesorios de hobby",
    image: "/images/category-miniatures.jpg",
    href: "#",
  },
  {
    name: "Accesorios y hobby",
    description: "Dados, fundas, pinturas y herramientas",
    image: "/images/category-accessories.jpg",
    href: "#",
  },
]

export function CategoriesSection() {
  return (
    <section id="categorias" className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Explora nuestras categorías
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Todo lo que necesitas para tu hobby, en un solo lugar
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {category.description}
                </p>
                <div className="mt-3 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  <span>Ver productos</span>
                  <ArrowRight className="size-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
