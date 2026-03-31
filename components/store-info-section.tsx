import { MapPin, Clock, Phone, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export function StoreInfoSection() {
  return (
    <section id="contacto" className="bg-foreground py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Info */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-background sm:text-4xl">
                Visítanos en Sitges
              </h2>
              <p className="mt-4 text-lg text-background/70">
                Estamos en el centro de Sitges. Pasa a vernos y descubre 
                nuestro espacio de juego y toda nuestra selección de productos.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background/10">
                  <MapPin className="size-5 text-background" />
                </div>
                <div>
                  <h3 className="font-semibold text-background">Dirección</h3>
                  <p className="text-sm text-background/70">
                    Carrer Major 42, 08870 Sitges, Barcelona
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background/10">
                  <Clock className="size-5 text-background" />
                </div>
                <div>
                  <h3 className="font-semibold text-background">Horario</h3>
                  <div className="text-sm text-background/70">
                    <p>Lunes - Viernes: 10:00 - 14:00, 17:00 - 20:00</p>
                    <p>Sábado: 10:00 - 20:00</p>
                    <p>Domingo: 11:00 - 14:00</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background/10">
                  <Phone className="size-5 text-background" />
                </div>
                <div>
                  <h3 className="font-semibold text-background">Contacto</h3>
                  <p className="text-sm text-background/70">
                    WhatsApp: +34 600 123 456
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background/10">
                  <Instagram className="size-5 text-background" />
                </div>
                <div>
                  <h3 className="font-semibold text-background">Síguenos</h3>
                  <p className="text-sm text-background/70">
                    @drgamesitges
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary" className="gap-2">
                <Phone className="size-4" />
                Contactar por WhatsApp
              </Button>
              <Button variant="outline" className="gap-2 border-background/20 text-background hover:bg-background/10 hover:text-background">
                <MapPin className="size-4" />
                Cómo llegar
              </Button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-background/10 lg:aspect-auto">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="mx-auto size-12 text-background/30" />
                <p className="mt-4 text-sm text-background/50">
                  Mapa interactivo
                </p>
                <p className="text-xs text-background/30">
                  Carrer Major 42, Sitges
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
