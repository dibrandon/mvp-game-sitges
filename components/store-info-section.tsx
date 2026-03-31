import Link from "next/link"
import { Clock, MapPin, Phone, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getStoreMapsUrl, storeData } from "@/lib/store-data"

const infoCards = [
  {
    icon: MapPin,
    title: "Dirección",
    description:
      storeData.address ??
      `Dirección pública pendiente de confirmar. Usa el botón de Cómo llegar para localizar ${storeData.storeName} en ${storeData.city}.`,
  },
  {
    icon: Clock,
    title: "Horario",
    description: storeData.openingHours,
  },
  {
    icon: Phone,
    title: "Contacto",
    description:
      storeData.phone ??
      "Contacto telefónico pendiente de confirmar. Mientras tanto, utiliza el formulario de reserva o consulta en tienda.",
  },
  {
    icon: Store,
    title: "Recogida en tienda",
    description: storeData.pickupMessage,
  },
]

export function StoreInfoSection() {
  const mapsUrl = getStoreMapsUrl()

  return (
    <section id="contacto" className="scroll-mt-24 bg-foreground py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-background/70">
                Tienda y recogida en {storeData.city}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-background sm:text-4xl">
                Información útil para venir, consultar y recoger
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-background/70 sm:text-lg">
                La home mantiene visible lo que sí está claro: tienda local en Sitges,
                recogida en tienda y una vía simple para consultar disponibilidad sin usar
                datos inventados.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {infoCards.map((item) => (
                <Card
                  key={item.title}
                  className="border-background/15 bg-background/5 py-0 text-background shadow-none"
                >
                  <CardContent className="p-5">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-background/10">
                      <item.icon className="size-5 text-background" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-background/70">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Card className="border-background/15 bg-background py-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  Antes de venir
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <p>Consulta el horario actualizado antes de desplazarte.</p>
                  <p>Si buscas una novedad concreta, reserva o encarga para no depender de stock puntual.</p>
                  <p>La recogida se resuelve en tienda y se mantiene como eje principal del MVP.</p>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button asChild>
                    <a href={mapsUrl} target="_blank" rel="noreferrer">
                      Cómo llegar
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="#reservas">Consultar disponibilidad</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-background/15 bg-background/5 py-0 text-background shadow-none">
              <CardContent className="p-6">
                <h3 className="font-semibold text-background">Recogida en tienda</h3>
                <p className="mt-2 text-sm leading-relaxed text-background/70">
                  {storeData.pickupMessage}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-background/70">
                  Si un dato operativo como teléfono, dirección pública o redes cambia, este
                  bloque queda preparado para actualizarlo sin tocar el resto de la home.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
