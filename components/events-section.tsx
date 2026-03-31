import Link from "next/link"
import { BrushCleaning, CalendarRange, Swords, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const activityCards = [
  {
    icon: Swords,
    title: "Torneos y encuentros",
    description: "Magic y otros formatos competitivos o casuales según el calendario que marque la tienda y la comunidad.",
  },
  {
    icon: Users,
    title: "Tardes de juegos",
    description: "Sesiones para descubrir juegos de mesa, probar novedades y compartir mesa con otros aficionados.",
  },
  {
    icon: BrushCleaning,
    title: "Hobby y pintura",
    description: "Actividad pensada para miniaturas, pintura y proyectos que merece la pena comentar en persona.",
  },
]

export function EventsSection() {
  return (
    <section id="actividad" className="scroll-mt-24 bg-secondary/50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Comunidad y eventos
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Actividad flexible, comunicada con prudencia
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Aquí no se fija una agenda inventada. La propuesta es mostrar el tipo de
              actividad que puede vivir la tienda y dirigir la consulta a tienda o redes
              para confirmar fechas.
            </p>
          </div>

          <Button variant="outline" asChild>
            <Link href="#contacto">Consultar actividad</Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {activityCards.map((card) => (
            <Card key={card.title} className="border-border/70 py-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10">
                  <card.icon className="size-5 text-primary" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-foreground">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
                <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarRange className="size-4" />
                  <span>Consulta próximas fechas en tienda o redes.</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
