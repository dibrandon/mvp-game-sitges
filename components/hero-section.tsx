import Image from "next/image"
import Link from "next/link"
import { Clock, MapPin, PackageCheck, Sparkles, Store } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { storeData } from "@/lib/store-data"

const trustStrip = [
  {
    icon: Sparkles,
    label: "Selección cuidada",
  },
  {
    icon: PackageCheck,
    label: "Reservas y encargos",
  },
  {
    icon: Store,
    label: "Recogida en tienda",
  },
]

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="scroll-mt-24 overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="flex flex-col gap-3.5">
            <Badge
              variant="secondary"
              className="w-fit rounded-full px-2.5 py-0.5 text-[11px] uppercase tracking-[0.2em]"
            >
              Tienda local en {storeData.city}
            </Badge>

            <div className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
              <MapPin className="size-4" />
              <span>{storeData.city}, Barcelona</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="max-w-3xl font-serif text-[2.35rem] font-bold leading-tight tracking-tight text-balance text-foreground sm:text-5xl lg:max-w-2xl lg:text-6xl">
                Tu tienda de juegos de mesa, Magic y hobby en Sitges
              </h1>
              <p className="max-w-xl text-[15px] leading-6 text-muted-foreground sm:text-lg sm:leading-7">
                Selección cuidada, recomendación cercana y reserva o encargo con recogida en
                tienda para venir sobre seguro.
              </p>
            </div>

            <div className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm">
              <Clock className="mt-0.5 size-4 shrink-0" />
              <span>{storeData.openingHours}</span>
            </div>

            <div className="flex flex-col gap-2.5 pt-0.5 sm:flex-row sm:items-center">
              <Button size="lg" className="text-sm sm:text-base" asChild>
                <Link href="#novedades">Ver novedades</Link>
              </Button>
              <Button variant="outline" size="lg" className="text-sm sm:text-base" asChild>
                <Link href="#reservas">Reservar o encargar</Link>
              </Button>
            </div>
          </div>

          <div className="relative aspect-[5/6] overflow-hidden rounded-[1.75rem] border border-border/60 bg-muted sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/hero-tabletop.jpg"
              alt="Mesa con juegos, cartas y miniaturas"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/12 to-transparent" />
            <div className="absolute bottom-3 left-3 max-w-[15.5rem] rounded-2xl border border-background/15 bg-background/88 p-3 shadow-xl shadow-black/10 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:max-w-[18rem] sm:p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                Reserva, encarga y recoge
              </p>
              <p className="mt-1.5 text-sm leading-5 text-foreground sm:leading-6">
                Consulta disponibilidad y deja preparada tu próxima visita a tienda.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-border/70 pt-3 sm:mt-6 sm:pt-4">
          <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
            {trustStrip.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5 text-[13px] font-medium text-foreground sm:text-sm"
              >
                <item.icon className="size-4 shrink-0 text-primary" />
                <span className="leading-snug">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
