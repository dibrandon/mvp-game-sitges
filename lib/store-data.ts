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
  address: null,
  phone: null,
  whatsappUrl: null,
  instagramUrl: null,
  facebookUrl: null,
  openingHours: "Consulta horario actualizado en tienda o redes.",
  pickupMessage:
    "Reserva o encarga el producto que te interesa y recógelo en tienda cuando esté preparado.",
  reservationMessage:
    "Si buscas una novedad, un título concreto o material de hobby, deja tu solicitud y te ayudamos a gestionarlo para recogida en tienda.",
}

export function getStoreMapsUrl(store: StoreData = storeData) {
  const query = [store.storeName, store.address, store.city].filter(Boolean).join(", ")
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
