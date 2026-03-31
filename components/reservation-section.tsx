"use client"

import type { FormEvent } from "react"
import { MessageCircle, Package, Store } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const requestSteps = [
  {
    icon: MessageCircle,
    title: "Cuéntanos qué buscas",
    description: "Indícanos producto, formato o referencia.",
  },
  {
    icon: Package,
    title: "Reserva o encarga",
    description: "Te ayudamos a conseguirlo de la forma más cómoda.",
  },
  {
    icon: Store,
    title: "Recogida en tienda",
    description: "Pasa a recogerlo cuando esté listo.",
  },
]

export function ReservationSection() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    toast({
      title: "Solicitud enviada",
      description: "Te contactaremos para confirmar disponibilidad o la mejor forma de reservarlo.",
    })
    event.currentTarget.reset()
  }

  return (
    <section id="reservas" className="scroll-mt-24 bg-primary/5 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                Reservas y encargos
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Reserva una novedad o consulta una referencia
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Si buscas un lanzamiento, un mazo, una caja o material de hobby, déjanos tu
                consulta y te ayudamos a encontrar la mejor forma de reservarlo o encargarlo.
              </p>
            </div>

            <div className="grid gap-3">
              {requestSteps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-border/70 bg-card/80 p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <step.icon className="size-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Card className="border-border/70 shadow-lg">
            <CardHeader>
              <CardTitle>Solicitar reserva o encargo</CardTitle>
              <CardDescription>
                Déjanos tus datos y el producto que te interesa para ayudarte a reservarlo,
                encargarlo o dejarlo listo para recoger.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Nombre
                    </label>
                    <Input id="name" name="name" placeholder="Tu nombre" required />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact" className="text-sm font-medium text-foreground">
                      Email o teléfono
                    </label>
                    <Input
                      id="contact"
                      name="contact"
                      placeholder="tu@email.com o +34..."
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="product" className="text-sm font-medium text-foreground">
                    Producto o referencia
                  </label>
                  <Input
                    id="product"
                    name="product"
                    placeholder="Nombre del producto, edición o formato"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-foreground">Tipo de solicitud</span>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
                      <input
                        type="radio"
                        name="type"
                        value="reserva"
                        className="size-4 accent-primary"
                        defaultChecked
                      />
                      <span>Reserva</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
                      <input
                        type="radio"
                        name="type"
                        value="encargo"
                        className="size-4 accent-primary"
                      />
                      <span>Encargo</span>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="notes" className="text-sm font-medium text-foreground">
                    Detalles adicionales
                  </label>
                  <Textarea
                    id="notes"
                    name="notes"
                    placeholder="Cantidad, facción, edición, idioma o cualquier detalle útil"
                    rows={4}
                  />
                </div>

                <Button type="submit" className="mt-2 w-full">
                  Enviar solicitud
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
