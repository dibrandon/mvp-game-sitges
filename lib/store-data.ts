// Pendiente de validación con propietario. Datos cargados desde fuentes públicas consistentes.
export interface StoreData {
  storeName: string
  city: string
  address: string | null
  phone: string | null
  whatsappUrl: string | null
  instagramUrl: string | null
  facebookUrl: string | null
  openingHours: string
  pickupMessage: string
  reservationMessage: string
}

export const storeData: StoreData = {
  storeName: "Dr. Game",
  city: "Sitges",
  address: "Carrer Àngel Vidal 17, 08870 Sitges",
  phone: "931 28 92 20",
  whatsappUrl: null,
  instagramUrl: "https://www.instagram.com/dr.gamesitges/",
  facebookUrl: "https://www.facebook.com/DoctorGameSitges",
  openingHours: "Consulta el horario actualizado en tienda o redes antes de venir.",
  pickupMessage:
    "Reserva tus novedades, encarga lo que buscas y recógelo en tienda cuando te vaya bien.",
  reservationMessage:
    "Si buscas una novedad, una caja concreta o material de hobby, déjanos tu consulta y te ayudamos a reservarlo o encargarlo para recoger en tienda.",
}

export function getStoreMapsUrl(store: StoreData = storeData) {
  const query = [store.storeName, store.address ?? store.city].filter(Boolean).join(", ")
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
