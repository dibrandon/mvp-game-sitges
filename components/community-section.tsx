import Image from "next/image"
import { Dices, MessageCircle, Paintbrush, Users } from "lucide-react"

const features = [
  {
    icon: Dices,
    title: "Espacio para jugar",
    description: "La tienda quiere servir como punto de paso para partidas, demostraciones y descubrimiento de juegos.",
  },
  {
    icon: MessageCircle,
    title: "Recomendación cercana",
    description: "Producto explicado con criterio, tanto para regalos como para seguir una afición concreta.",
  },
  {
    icon: Users,
    title: "Comunidad local",
    description: "Un punto de encuentro para gente de Sitges y alrededores con intereses comunes dentro del hobby.",
  },
  {
    icon: Paintbrush,
    title: "Hobby y pintura",
    description: "Miniaturas, pinturas y conversación especializada para quien disfruta también de la parte creativa.",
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
                Un espacio para jugar, descubrir novedades y compartir hobby
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                La experiencia física no se limita a la compra. La tienda también quiere
                funcionar como lugar donde ver producto, comentar partidas y conectar con la
                comunidad local de juegos y miniaturas.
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
