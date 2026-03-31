import Image from "next/image"
import { Dices, MessageCircle, Paintbrush, Users } from "lucide-react"

const features = [
  {
    icon: Dices,
    title: "Juego en tienda",
    description: "Mesas para partidas, demostraciones y encuentros entre aficionados de distintos niveles.",
  },
  {
    icon: MessageCircle,
    title: "Ludoteca y descubrimiento",
    description: "Un buen punto de partida para conocer juegos, pedir consejo y encontrar tu próxima mesa.",
  },
  {
    icon: Users,
    title: "Torneos y encuentros",
    description: "Actividad alrededor de Magic, juegos de mesa y otros formatos según la temporada y la comunidad.",
  },
  {
    icon: Paintbrush,
    title: "Hobby y pintura",
    description: "Miniaturas, pinturas y conversación especializada para seguir proyectos y afición.",
  },
]

export function CommunitySection() {
  return (
    <section id="comunidad" className="scroll-mt-24 bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/70 lg:order-2">
            <Image
              src="/images/community-play.jpg"
              alt="Comunidad de jugadores y aficionados al hobby"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-8 lg:order-1">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                Comunidad
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                La tienda también es un lugar para jugar y descubrir
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                En Dr. Game puedes acercarte a ver novedades, descubrir juegos, preguntar por
                formatos de Magic o seguir tu proyecto de miniaturas con gente de la afición.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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
          </div>
        </div>
      </div>
    </section>
  )
}
