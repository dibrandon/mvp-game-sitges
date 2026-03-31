import Link from "next/link"
import { Facebook, Instagram } from "lucide-react"
import { storeData } from "@/lib/store-data"

const footerGroups = [
  {
    title: "Explorar",
    links: [
      { name: "Novedades", href: "#novedades" },
      { name: "Reservas", href: "#reservas" },
      { name: "Comunidad", href: "#comunidad" },
    ],
  },
  {
    title: "Tienda",
    links: [
      { name: "Contacto", href: "#contacto" },
      { name: "Cómo llegar", href: "#contacto" },
      { name: "Recogida en tienda", href: "#contacto" },
    ],
  },
]

const socialLinks = [
  {
    name: "Instagram",
    href: storeData.instagramUrl,
    icon: Instagram,
  },
  {
    name: "Facebook",
    href: storeData.facebookUrl,
    icon: Facebook,
  },
].filter((link): link is { name: string; href: string; icon: typeof Instagram } => Boolean(link.href))

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link href="#inicio" className="inline-block font-serif text-2xl font-bold text-foreground">
              {storeData.storeName}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Juegos de mesa, Magic, Warhammer y accesorios en {storeData.city}, con una
              selección cuidada, reservas sencillas y recogida en tienda.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">{storeData.pickupMessage}</p>

            {socialLinks.length > 0 ? (
              <div className="mt-6 flex gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    aria-label={link.name}
                  >
                    <link.icon className="size-5" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {group.links.map((link) => (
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
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {storeData.storeName}</p>
          <p>Reserva, encargo y recogida en tienda.</p>
        </div>
      </div>
    </footer>
  )
}
