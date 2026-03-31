"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Calendar, Package, Bell } from "lucide-react"

export function ReservationSection() {
  return (
    <section id="reservas" className="bg-primary/5 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Info */}
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Reserva novedades y encarga productos
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              No te quedes sin lo que buscas. Reserva los próximos lanzamientos o 
              encarga productos que no tenemos en stock y te avisamos cuando lleguen.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Calendar className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Reserva novedades</h3>
                  <p className="text-sm text-muted-foreground">
                    Asegúrate los nuevos lanzamientos antes de que lleguen a tienda
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Package className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Encargos especiales</h3>
                  <p className="text-sm text-muted-foreground">
                    Pedimos cualquier producto que no tengamos en catálogo
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Bell className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Te avisamos</h3>
                  <p className="text-sm text-muted-foreground">
                    Recibe una notificación cuando tu producto esté listo para recoger
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Solicitar reserva o encargo</CardTitle>
              <CardDescription>
                Rellena el formulario y nos pondremos en contacto contigo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    Nombre
                  </label>
                  <Input id="name" placeholder="Tu nombre" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact" className="text-sm font-medium text-foreground">
                    Email o WhatsApp
                  </label>
                  <Input id="contact" placeholder="tu@email.com o +34 600 000 000" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="product" className="text-sm font-medium text-foreground">
                    Producto que te interesa
                  </label>
                  <Input id="product" placeholder="Nombre del producto o descripción" />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">
                    Tipo de solicitud
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="type"
                        value="reserva"
                        className="size-4 accent-primary"
                        defaultChecked
                      />
                      <span className="text-sm text-foreground">Reserva</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="type"
                        value="encargo"
                        className="size-4 accent-primary"
                      />
                      <span className="text-sm text-foreground">Encargo</span>
                    </label>
                  </div>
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
