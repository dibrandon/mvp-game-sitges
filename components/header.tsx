"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { storeData } from "@/lib/store-data"

const navigation = [
  { name: "Inicio", href: "#inicio" },
  { name: "Novedades", href: "#novedades" },
  { name: "Reservas", href: "#reservas" },
  { name: "Comunidad", href: "#comunidad" },
  { name: "Tienda", href: "#contacto" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-baseline gap-2">
          <span className="font-serif text-2xl font-bold tracking-tight text-foreground">
            {storeData.storeName}
          </span>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-muted-foreground sm:inline-block">
            {storeData.city}
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Button variant="outline" size="sm" asChild>
            <Link href="#novedades">Ver novedades</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="#reservas">Reservar o encargar</Link>
          </Button>
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" aria-label="Abrir menú principal">
              <Menu className="size-5" />
              <span className="sr-only">Abrir menú</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm">
            <SheetTitle className="sr-only">Navegación principal</SheetTitle>
            <SheetDescription className="sr-only">
              Enlaces principales a inicio, novedades, reservas, comunidad y datos de la
              tienda.
            </SheetDescription>

            <div className="flex flex-col gap-6 pt-6">
              <div>
                <p className="font-serif text-2xl font-semibold text-foreground">
                  {storeData.storeName}
                </p>
                <p className="text-sm text-muted-foreground">{storeData.city}</p>
              </div>

              <nav className="flex flex-col gap-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-3 border-t pt-4">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="#novedades" onClick={() => setIsOpen(false)}>
                    Ver novedades
                  </Link>
                </Button>
                <Button className="w-full" asChild>
                  <Link href="#reservas" onClick={() => setIsOpen(false)}>
                    Reservar o encargar
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
