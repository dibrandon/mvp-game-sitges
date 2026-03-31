import Image from "next/image"
import { Dices, MessageCircle, Paintbrush } from "lucide-react"
import { Button } from "@/components/ui/button"
import { storeData } from "@/lib/store-data"

const features = [
  {
    icon: Dices,
    title: "Juego en tienda",
    description: "Mesas para partidas, demostraciones y encuentros con otros aficionados.",
  },
  {
    icon: MessageCircle,
    title: "Ludoteca y descubrimiento",
    description: "Un buen lugar para pedir consejo, descubrir juegos y encontrar tu próxima mesa.",
  },
  {
    icon: Paintbrush,
    title: "Hobby y comunidad",
    description: "Miniaturas, pintura y vida de tienda para seguir la afición más de cerca.",
  },
]

export function CommunitySection() {
  const activityHref = storeData.instagramUrl ?? "#contacto"

  return (
    <section id="comunidad" className="scroll-mt-24 bg-secondary/30 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="flex flex-col gap-7">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                Comunidad en tienda
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Jugar, descubrir y seguir la afición en tienda
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Dr. Game también es un lugar para conocer juegos, comentar formatos de Magic,
                seguir proyectos de miniaturas y estar al día de lo que se mueve en tienda.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border/70 bg-card/80 p-5 shadow-sm"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="size-5 text-primary" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Consulta la actividad de tienda y las próximas novedades en tienda o redes.
              </p>
              <Button variant="outline" className="w-full sm:w-auto" asChild>
                <a
                  href={activityHref}
                  target={storeData.instagramUrl ? "_blank" : undefined}
                  rel={storeData.instagramUrl ? "noreferrer" : undefined}
                >
                  Consultar actividad
                </a>
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/70">
            <Image
              src="/images/community-play.jpg"
              alt="Comunidad de jugadores y aficionados al hobby"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
