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
    description: "Dinos el juego, mazo, caja o referencia que te interesa.",
  },
  {
    icon: Package,
    title: "Te ayudamos a reservarlo o encargarlo",
    description: "Te orientamos según disponibilidad y la mejor forma de conseguirlo.",
  },
  {
    icon: Store,
    title: "Pásate a recogerlo en tienda",
    description: "Déjalo preparado y ven con la tranquilidad de tenerlo confirmado.",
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
    <section id="reservas" className="scroll-mt-24 bg-primary/5 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                Reservas y encargos
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
                Reserva o encarga lo que buscas
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-muted-foreground sm:max-w-2xl sm:text-lg sm:leading-7">
                Déjanos el juego, mazo, caja o referencia que te interesa y te ayudamos a
                dejarlo reservado, encargado o listo para recoger en tienda.
              </p>
            </div>

            <ul className="divide-y divide-border/60">
              {requestSteps.map((step) => (
                <li key={step.title} className="flex gap-3 py-3.5 first:pt-0 last:pb-0">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <step.icon className="size-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <Card className="rounded-2xl border-border/70 bg-card/95 py-0 shadow-lg">
            <CardHeader className="px-5 pb-0 pt-5 sm:px-6 sm:pt-6">
              <CardTitle>Solicita tu reserva o encargo</CardTitle>
              <CardDescription>
                Déjanos tus datos y el producto que te interesa para ayudarte a reservarlo,
                encargarlo o dejarlo listo para recoger.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-5 pt-4 sm:p-6 sm:pt-5">
              <form className="flex flex-col gap-3.5" onSubmit={handleSubmit}>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Nombre
                    </label>
                    <Input id="name" name="name" placeholder="Tu nombre" required />
                  </div>

                  <div className="flex flex-col gap-1.5">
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

                <div className="flex flex-col gap-1.5">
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

                <div className="flex flex-col gap-1.5">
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

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="notes" className="text-sm font-medium text-foreground">
                    Detalles adicionales
                  </label>
                  <Textarea
                    id="notes"
                    name="notes"
                    placeholder="Cantidad, facción, edición, idioma o cualquier detalle útil"
                    rows={3}
                  />
                </div>

                <Button type="submit" className="mt-1 w-full">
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
