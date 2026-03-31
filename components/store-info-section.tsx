import Link from "next/link"
import { Clock, Facebook, Instagram, MapPin, Phone, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getStoreMapsUrl, storeData } from "@/lib/store-data"

const infoCards = [
  {
    icon: MapPin,
    title: "Dirección",
    description: storeData.address ?? storeData.city,
  },
  {
    icon: Phone,
    title: "Contacto",
    description: storeData.phone ?? "Consulta disponibilidad en tienda.",
  },
  {
    icon: Clock,
    title: "Horario",
    description: storeData.openingHours,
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
    <section id="contacto" className="scroll-mt-24 bg-foreground py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-background/70">
                Tienda y recogida en {storeData.city}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-background sm:text-4xl">
                Ven a tienda, consulta disponibilidad y recoge tu reserva
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-background/70 sm:text-lg">
                Encuentra Dr. Game en el centro de Sitges, consulta por teléfono o en redes
                y pasa a recoger tus novedades, reservas o encargos cuando mejor te vaya.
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
                  Información útil antes de venir
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <p>Consulta el horario actualizado antes de desplazarte.</p>
                  <p>Si buscas una novedad concreta, reserva o encarga con antelación.</p>
                  <p>Recoge tu pedido en tienda con la comodidad de tenerlo preparado.</p>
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
              </CardContent>
            </Card>

            {(storeData.instagramUrl || storeData.facebookUrl) && (
              <div className="flex flex-wrap gap-3">
                {storeData.instagramUrl ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-background/20 text-background hover:bg-background/10 hover:text-background"
                    asChild
                  >
                    <a href={storeData.instagramUrl} target="_blank" rel="noreferrer">
                      <Instagram className="size-4" />
                      Instagram
                    </a>
                  </Button>
                ) : null}
                {storeData.facebookUrl ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-background/20 text-background hover:bg-background/10 hover:text-background"
                    asChild
                  >
                    <a href={storeData.facebookUrl} target="_blank" rel="noreferrer">
                      <Facebook className="size-4" />
                      Facebook
                    </a>
                  </Button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
