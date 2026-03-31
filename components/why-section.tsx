import { Bookmark, MessageCircle, Sparkles, Store, Users } from "lucide-react"

const reasons = [
  {
    icon: MessageCircle,
    title: "Asesoramiento cercano",
    description: "Te ayudamos a encontrar juego, producto de Magic o material de hobby según lo que buscas.",
  },
  {
    icon: Bookmark,
    title: "Reservas sencillas",
    description: "Reserva una novedad o deja encargado un producto concreto de forma rápida y clara.",
  },
  {
    icon: Store,
    title: "Recogida en tienda",
    description: "Compra, reserva o encarga con la comodidad de recogerlo en la tienda de Sitges.",
  },
  {
    icon: Sparkles,
    title: "Selección curada",
    description: "Una selección de juegos, TCG y hobby pensada para recomendar bien y acertar más.",
  },
  {
    icon: Users,
    title: "Afición y comunidad",
    description: "Una tienda para descubrir novedades, jugar, comentar partidas y seguir la afición más de cerca.",
  },
]

export function WhySection() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Por qué elegir Dr. Game
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Atención cercana y tienda especializada
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Juegos de mesa, Magic, Warhammer y accesorios con una forma sencilla de consultar,
            reservar y recoger en tienda.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-border/70 bg-card/80 p-5 text-center shadow-sm"
            >
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10">
                <reason.icon className="size-6 text-primary" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
