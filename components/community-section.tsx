import Image from "next/image"
import { Users, Dices, Paintbrush, CalendarDays } from "lucide-react"

const features = [
  {
    icon: Dices,
    title: "Juega en tienda",
    description: "Mesas disponibles para partidas y torneos. Ven a jugar con amigos o conoce nuevos jugadores.",
  },
  {
    icon: Users,
    title: "Ludoteca",
    description: "Prueba juegos de nuestra biblioteca antes de comprar. Más de 100 títulos disponibles.",
  },
  {
    icon: Paintbrush,
    title: "Mesa de pintura",
    description: "Espacio dedicado para pintar tus miniaturas con buena luz y herramientas disponibles.",
  },
  {
    icon: CalendarDays,
    title: "Eventos regulares",
    description: "Torneos, ligas, tardes de juegos y sesiones de pintura. Algo para todos.",
  },
]

export function CommunitySection() {
  return (
    <section id="comunidad" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:order-2">
            <Image
              src="/images/community-play.jpg"
              alt="Comunidad de jugadores en Dr. Game"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-8 lg:order-1">
            <div>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Más que una tienda, una comunidad
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Dr. Game es un punto de encuentro para jugadores de todas las edades. 
                Ven a jugar, aprender y compartir tu pasión por los juegos.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex flex-col gap-3">
                  <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="size-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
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
