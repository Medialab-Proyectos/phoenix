/**
 * Configuración editable del sitio.
 * Los campos vacíos ocultan el elemento correspondiente (botón de video,
 * enlace de calendario, etc.), así el sitio nunca muestra enlaces rotos.
 */
export const siteConfig = {
  name: "MegaLogic Phoenix",
  legalName: "MegaLogic-Phoenix, LLC",
  url: "https://landing.phoenix.megalogic-phoenix.com",
  /** Enlace de Calendly o Google Calendar para agendar la demo. */
  calendarUrl: "",
  /** Video de 30 s del producto (YouTube embed o .mp4). Ej: https://www.youtube.com/embed/XXXX */
  videoUrl: "",
  linkedinUrl: "https://www.linkedin.com/",
  /** Datos de contacto públicos (presentación comercial Phoenix). */
  contactEmail: "contacto@megalogic-phoenix.com",
  phone: "+1 407 550 7329",
  address: {
    street: "7345 W Sand Lake Rd, Ste 210, Office 747",
    city: "Orlando",
    region: "FL",
    postalCode: "32819",
    country: "US",
  },
  yearsInMarket: 15,
  privacyUrl: "/politica-de-datos",
  responseTime: "menos de 24 horas hábiles",
  demoLength: "20 minutos",
}

export const demoCta = "Agenda una demo"
