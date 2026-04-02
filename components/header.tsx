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
          <SheetContent side="right" className="gap-0 p-0">
            <SheetTitle className="sr-only">Navegación principal</SheetTitle>
            <SheetDescription className="sr-only">
              Enlaces principales a inicio, novedades, reservas, comunidad y datos de la
              tienda.
            </SheetDescription>

            <div className="flex h-full flex-col px-5 pb-5 pt-6 sm:px-6 sm:pb-6">
              <div className="rounded-[1.4rem] border border-border/70 bg-secondary/40 px-4 py-4 pr-12 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                  {storeData.storeName}
                </p>
                <p className="mt-1.5 font-serif text-[2rem] font-semibold leading-none text-foreground">
                  {storeData.city}
                </p>
                <p className="mt-2.5 max-w-[16rem] text-sm leading-6 text-muted-foreground">
                  Novedades, reservas y datos de tienda en un acceso rápido y claro.
                </p>
              </div>

              <div className="mt-7 flex flex-1 flex-col justify-center">
                <nav className="flex flex-col gap-1.5">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="rounded-2xl px-3.5 py-3 text-base font-medium text-foreground/90 transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="mt-auto flex flex-col gap-3 border-t border-border/70 pt-4">
                <Button
                  variant="outline"
                  className="h-11 w-full border-border/70 bg-background"
                  asChild
                >
                  <Link href="#novedades" onClick={() => setIsOpen(false)}>
                    Ver novedades
                  </Link>
                </Button>
                <Button className="h-11 w-full" asChild>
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
