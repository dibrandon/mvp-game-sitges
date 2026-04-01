import Link from "next/link"
import { Clock, Facebook, Instagram, MapPin, Phone, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getStoreMapsUrl, storeData } from "@/lib/store-data"
import { cn } from "@/lib/utils"

const socialLinks = [
  {
    name: "Instagram",
    href: storeData.instagramUrl,
    icon: Instagram,
  },
  {
    name: "Facebook",
    href: storeData.facebookUrl,
    icon: Facebook,
  },
].filter((link): link is { name: string; href: string; icon: typeof Instagram } => Boolean(link.href))

export function StoreInfoSection() {
  const mapsUrl = getStoreMapsUrl()
  const infoCards = [
    {
      icon: MapPin,
      title: "Dirección",
      description: storeData.address ?? storeData.city,
      emphasized: true,
      href: mapsUrl,
    },
    {
      icon: Phone,
      title: "Teléfono",
      description: storeData.phone ?? "Consulta disponibilidad en tienda.",
      emphasized: true,
      href: storeData.phone ? `tel:${storeData.phone.replace(/\s+/g, "")}` : undefined,
    },
    {
      icon: Clock,
      title: "Horario",
      description: storeData.openingHours,
      emphasized: false,
    },
    {
      icon: Store,
      title: "Recogida en tienda",
      description: storeData.pickupMessage,
      emphasized: false,
    },
  ]

  return (
    <section id="contacto" className="scroll-mt-24 bg-foreground py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div className="flex flex-col gap-5">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-background/65">
                Tienda y recogida en {storeData.city}
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-background sm:text-4xl">
                Dónde estamos y cómo pasar a recoger
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-background/70 sm:text-lg sm:leading-7">
                Dirección, teléfono y una forma sencilla de reservar o encargar antes de venir
                a tienda.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {infoCards.map((item) => {
                const content = (
                  <>
                    <div
                      className={cn(
                        "flex size-10 items-center justify-center rounded-xl",
                        item.emphasized ? "bg-background/14" : "bg-background/9",
                      )}
                    >
                      <item.icon className="size-5 text-background" />
                    </div>
                    <h3 className="mt-3.5 text-base font-semibold text-background">
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-1.5 leading-relaxed",
                        item.emphasized
                          ? "text-[15px] font-medium text-background/92"
                          : "text-sm text-background/70",
                      )}
                    >
                      {item.description}
                    </p>
                  </>
                )

                return (
                  <Card
                    key={item.title}
                    className={cn(
                      "py-0 text-background shadow-none",
                      item.emphasized
                        ? "border-background/18 bg-background/9"
                        : "border-background/10 bg-background/5",
                    )}
                  >
                    <CardContent className="p-4 sm:p-5">
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                          className="block rounded-lg transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/60 focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            <Card className="border-background/15 bg-background py-0 shadow-lg">
              <CardContent className="p-5 sm:p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
                  Antes de venir
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Revisa el horario actualizado antes de salir.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Reserva si vas a por una novedad o algo concreto.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>Recógelo en tienda cuando lo tengas confirmado.</span>
                  </li>
                </ul>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Button asChild>
                    <a href={mapsUrl} target="_blank" rel="noreferrer">
                      Cómo llegar
                    </a>
                  </Button>
                  <Button variant="outline" className="border-border/70" asChild>
                    <Link href="#reservas">Consultar disponibilidad</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {socialLinks.length > 0 ? (
              <div className="flex flex-wrap items-center gap-3 border-t border-background/10 pt-1 text-sm">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-background/45">
                  Redes
                </span>
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-background/72 transition-colors hover:text-background"
                  >
                    <link.icon className="size-4" />
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
