import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MapPin, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Content */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              <span>Sitges, Barcelona</span>
            </div>
            
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Tu tienda de juegos y hobbies en Sitges
            </h1>
            
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              Juegos de mesa, Magic: The Gathering, Warhammer y todo lo que necesitas para tu hobby. 
              Reserva novedades, encarga productos exclusivos y únete a nuestra comunidad de jugadores.
            </p>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="size-4" />
              <span>Abierto hoy: 10:00 - 20:00</span>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button size="lg" className="text-base">
                Ver novedades
              </Button>
              <Button variant="outline" size="lg" className="text-base">
                Reservar / Encargar
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-square">
            <Image
              src="/images/hero-tabletop.jpg"
              alt="Mesa de juegos con cartas, dados y miniaturas"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
