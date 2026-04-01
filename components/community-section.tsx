import Image from "next/image"
import { Dices, MessageCircle, Paintbrush } from "lucide-react"
import { Button } from "@/components/ui/button"
import { storeData } from "@/lib/store-data"

const features = [
  {
    icon: Dices,
    title: "Mesa y movimiento",
    description:
      "Partidas, demostraciones y tardes en las que siempre hay algo que mirar, probar o comentar.",
  },
  {
    icon: MessageCircle,
    title: "Recomendación de mostrador",
    description:
      "Juegos que salen bien, formatos que encajan y esa orientación rápida que hace volver.",
  },
  {
    icon: Paintbrush,
    title: "Hobby que continúa",
    description:
      "Miniaturas, pintura y conversaciones que se retoman visita a visita con gente de la casa.",
  },
]

export function CommunitySection() {
  const activityHref = storeData.instagramUrl ?? "#contacto"

  return (
    <section id="comunidad" className="scroll-mt-24 bg-secondary/30 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8">
          <div className="flex flex-col gap-5">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                Comunidad en tienda
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
                Una tienda para jugar, descubrir y seguir la afición
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-muted-foreground sm:text-lg sm:leading-7">
                Aquí también se viene a echar una partida, pedir una recomendación de
                mostrador, comentar formatos de Magic o seguir un proyecto de miniaturas con
                gente que vuelve.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border/60 bg-card/85 p-4 shadow-sm sm:p-5"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="size-5 text-primary" />
                  </div>
                  <h3 className="mt-3.5 text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Pregunta en tienda o en redes por partidas, producto recién llegado y lo que
                se está moviendo estos días.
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
