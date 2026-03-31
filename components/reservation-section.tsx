"use client"

import type { FormEvent } from "react"
import { MessageCircle, Package, Store } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { storeData } from "@/lib/store-data"

const requestSteps = [
  {
    icon: MessageCircle,
    title: "Solicitud sencilla",
    description: "Deja nombre, contacto y producto. La idea es preparar una vía simple de consulta.",
  },
  {
    icon: Package,
    title: "Reserva o encargo",
    description: "Sirve tanto para asegurar una novedad como para pedir material que no ves en la home.",
  },
  {
    icon: Store,
    title: "Recogida en tienda",
    description: "La experiencia está pensada para confirmar disponibilidad y resolver la entrega en tienda física.",
  },
]

export function ReservationSection() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    toast({
      title: "Solicitud preparada",
      description: "Solicitud preparada para conectar con email / WhatsApp en la siguiente iteración.",
    })
    event.currentTarget.reset()
  }

  return (
    <section id="reservas" className="scroll-mt-24 bg-primary/5 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                Reservas y encargos
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Un formulario de intención listo para la siguiente iteración
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {storeData.reservationMessage}
              </p>
            </div>

            <div className="grid gap-4">
              {requestSteps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-border/70 bg-card/80 p-5 shadow-sm"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
                    <step.icon className="size-5 text-primary" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Card className="border-border/70 shadow-lg">
            <CardHeader>
              <CardTitle>Reservar o encargar producto</CardTitle>
              <CardDescription>
                Recogemos la intención de compra y dejamos la pieza lista para conectar
                con contacto real más adelante.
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

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Esta versión no envía pedidos reales ni confirma disponibilidad automática.
                  Solo prepara la interacción para conectarla con email o WhatsApp en el
                  siguiente paso.
                </p>

                <Button type="submit" className="mt-2 w-full">
                  Preparar solicitud
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
