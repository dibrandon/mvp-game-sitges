import Image from "next/image"
import Link from "next/link"
import { Clock, MapPin, PackageCheck, Sparkles, Store } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { storeData } from "@/lib/store-data"

const highlights = [
  {
    icon: Sparkles,
    title: "Novedades visibles",
    description: "Selección clara de juegos, TCG, Warhammer y hobby para enseñar lo que más interesa.",
  },
  {
    icon: PackageCheck,
    title: "Reservas y encargos",
    description: storeData.reservationMessage,
  },
  {
    icon: Store,
    title: "Recogida en tienda",
    description: storeData.pickupMessage,
  },
]

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="scroll-mt-24 overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="flex flex-col gap-6">
            <Badge
              variant="secondary"
              className="w-fit rounded-full px-3 py-1 text-xs uppercase tracking-[0.22em]"
            >
              Tienda local en {storeData.city}
            </Badge>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              <span>{storeData.city}, Barcelona</span>
            </div>

            <div className="space-y-4">
              <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
                Juegos de mesa, Magic, Warhammer y hobby con recogida en tienda
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                Dr. Game plantea una home clara para enseñar qué vende la tienda, destacar
                novedades y facilitar reservas o encargos sin prometer más de la cuenta.
              </p>
            </div>

            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <Clock className="mt-0.5 size-4 shrink-0" />
              <span>{storeData.openingHours}</span>
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Button size="lg" className="text-base" asChild>
                <Link href="#novedades">Ver novedades</Link>
              </Button>
              <Button variant="outline" size="lg" className="text-base" asChild>
                <Link href="#reservas">Reservar o encargar</Link>
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/60 bg-muted sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/hero-tabletop.jpg"
              alt="Mesa con juegos, cartas y miniaturas"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/10 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-background/20 bg-background/92 p-4 shadow-lg backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Recogida en tienda
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {storeData.pickupMessage}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border/70 bg-card/80 p-5 shadow-sm backdrop-blur"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
                <item.icon className="size-5 text-primary" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-foreground">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
