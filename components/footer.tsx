import Link from "next/link"
import { Instagram, Facebook } from "lucide-react"

const footerLinks = {
  productos: [
    { name: "Juegos de mesa", href: "#" },
    { name: "Magic: The Gathering", href: "#" },
    { name: "Warhammer", href: "#" },
    { name: "Accesorios", href: "#" },
    { name: "Novedades", href: "#" },
  ],
  servicios: [
    { name: "Reservas", href: "#" },
    { name: "Encargos", href: "#" },
    { name: "Ludoteca", href: "#" },
    { name: "Eventos", href: "#" },
    { name: "Mesa de pintura", href: "#" },
  ],
  tienda: [
    { name: "Sobre nosotros", href: "#" },
    { name: "Contacto", href: "#" },
    { name: "Horario", href: "#" },
    { name: "Cómo llegar", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold text-foreground">
                Dr. Game
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Tu tienda de juegos de mesa, cartas coleccionables y hobbies en Sitges. 
              Más que una tienda, una comunidad.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Instagram"
              >
                <Instagram className="size-5" />
              </a>
              <a
                href="#"
                className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Facebook"
              >
                <Facebook className="size-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Productos</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.productos.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Servicios</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.servicios.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Tienda</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.tienda.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Dr. Game. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-xs text-muted-foreground hover:text-foreground">
                Política de privacidad
              </Link>
              <Link href="#" className="text-xs text-muted-foreground hover:text-foreground">
                Términos y condiciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
