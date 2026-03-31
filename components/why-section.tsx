import { Bookmark, MessageCircle, Sparkles, Store, Users } from "lucide-react"

const reasons = [
  {
    icon: MessageCircle,
    title: "Asesoramiento útil",
    description: "Recomendación directa para elegir juego, producto de TCG o material de hobby sin dar rodeos.",
  },
  {
    icon: Bookmark,
    title: "Reservas simples",
    description: "Un proceso claro para dejar intención de compra sin depender todavía de stock en tiempo real.",
  },
  {
    icon: Store,
    title: "Recogida en tienda",
    description: "La propuesta comercial se apoya en la tienda física como punto natural para cerrar la operación.",
  },
  {
    icon: Sparkles,
    title: "Selección curada",
    description: "Catálogo de muestra pensado para parecer creíble, editable y fácil de presentar a cliente real.",
  },
  {
    icon: Users,
    title: "Comunidad local",
    description: "La tienda gana valor cuando producto y experiencia física conectan con la escena de Sitges.",
  },
]

export function WhySection() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Por qué esta propuesta funciona
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Menos humo, más utilidad comercial
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            La home se apoya en argumentos realistas para una tienda especializada: producto,
            consejo, reservas, recogida y comunidad local.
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
