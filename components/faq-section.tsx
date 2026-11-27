import { Plus } from "lucide-react"
import { DemoCta } from "@/components/demo-cta"
import { Reveal } from "@/components/reveal"

const faqs = [
  {
    q: "¿Qué incluye Phoenix?",
    a: "Una app móvil para tus técnicos (Android e iOS) y una aplicación de escritorio para tu oficina. Incluye órdenes de trabajo, mapa de cuadrillas en tiempo real, evidencia con fotos y GPS, firma del cliente, lectura de QR y series, inventarios, informes automáticos, encuestas de satisfacción y KPIs. Los módulos disponibles dependen de la edición que contrates.",
  },
  {
    q: "¿Funciona donde no hay señal?",
    a: "Sí. La app guarda todo en el celular aunque no haya conexión y lo sincroniza sola en cuanto vuelve la señal. El técnico no pierde fotos, firmas ni datos.",
  },
  {
    q: "¿Cuánto tarda la implementación?",
    a: "Depende del tamaño de tu operación y de las integraciones que necesites. En la demo revisamos tu caso y te damos un plan con fechas concretas.",
  },
  {
    q: "¿Se conecta con los sistemas que ya uso?",
    a: "Sí. Phoenix tiene servicios web (API) con autenticación por token para conectarse con tu CRM, ERP u otros sistemas de la operación.",
  },
  {
    q: "¿Cómo se cobra?",
    a: "El precio depende de la cantidad de técnicos y de los módulos que uses. Después de la demo te enviamos una propuesta a la medida de tu operación.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Las comunicaciones van cifradas con SSL/TLS, el acceso es por roles y perfiles, las contraseñas se guardan encriptadas y el sistema registra un rastro de auditoría de las operaciones críticas.",
  },
]

export function FaqSection() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="bg-white py-20 md:py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 id="preguntas-titulo" className="mt-3 text-balance text-3xl font-extrabold md:text-5xl">
            Resolvemos tus dudas
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">¿Otra duda? Te la resolvemos en la demo.</p>
          <DemoCta className="mt-8" />
        </Reveal>

        <div className="grid gap-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 50}>
              <details className="group rounded-2xl border border-border bg-paper transition-colors open:border-fire/30 open:bg-white open:shadow-[0_20px_50px_-36px_rgba(255,111,1,0.7)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-fire shadow-sm transition-transform duration-300 group-open:rotate-45 group-open:bg-fire group-open:text-white">
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="px-5 pb-5 leading-7 text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
