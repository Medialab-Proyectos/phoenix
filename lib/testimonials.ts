/**
 * Reseñas reales de clientes (Figma: "Testimonios · Plan A").
 * Mientras la lista esté vacía, el sitio muestra el Plan B (beneficios clave).
 * Agrega solo reseñas reales, con permiso del cliente.
 */
export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
}

export const testimonials: Testimonial[] = []
