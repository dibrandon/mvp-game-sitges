import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"

const events = [
  {
    title: "Friday Night Magic",
    day: "Viernes",
    time: "19:00",
    description: "Torneo semanal de Magic: The Gathering. Formato estándar y draft. Premios para los ganadores.",
    category: "Magic",
    recurring: true,
  },
  {
    title: "Tarde de Juegos de Mesa",
    day: "Sábado",
    time: "17:00",
    description: "Sesión abierta de juegos de mesa. Trae el tuyo o juega con los de la ludoteca. Todos los niveles.",
    category: "Juegos de mesa",
    recurring: true,
  },
  {
    title: "Sesión de Pintura Warhammer",
    day: "Domingo",
    time: "11:00",
    description: "Taller de pintura de miniaturas. Pinturas y herramientas disponibles. Consejos de expertos.",
    category: "Warhammer",
    recurring: true,
  },
]

export function EventsSection() {
  return (
    <section className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Próximos eventos
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Únete a nuestros eventos semanales y conoce a la comunidad
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {event.category}
                  </Badge>
                  {event.recurring && (
                    <span className="text-xs text-muted-foreground">Semanal</span>
                  )}
                </div>
                
                <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                  {event.title}
                </h3>
                
                <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="size-4" />
                    <span>{event.day}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="size-4" />
                    <span>{event.time}</span>
                  </div>
                </div>
                
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
                
                <Button variant="outline" className="mt-6 w-full">
                  Me interesa
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
