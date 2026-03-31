import { MessageCircle, Bookmark, Store, Users, Sparkles } from "lucide-react"

const reasons = [
  {
    icon: MessageCircle,
    title: "Asesoramiento experto",
    description: "Te ayudamos a encontrar el juego perfecto para ti o para regalar. Conocemos cada producto.",
  },
  {
    icon: Bookmark,
    title: "Reservas sin complicaciones",
    description: "Reserva novedades fácilmente y te avisamos cuando lleguen. Sin compromisos.",
  },
  {
    icon: Store,
    title: "Recogida en tienda",
    description: "Compra online y recoge en nuestra tienda de Sitges. Rápido y cómodo.",
  },
  {
    icon: Users,
    title: "Comunidad activa",
    description: "Eventos semanales, torneos y un espacio para jugar. Más que una tienda.",
  },
  {
    icon: Sparkles,
    title: "Catálogo curado",
    description: "Seleccionamos los mejores productos. Calidad sobre cantidad.",
  },
]

export function WhySection() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            ¿Por qué Dr. Game?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tu tienda de confianza en Sitges desde hace años
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex flex-col items-center text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
                <reason.icon className="size-7 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{reason.title}</h3>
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
