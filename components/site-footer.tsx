import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const groups = [
  {
    title: "Plataforma",
    links: [
      { href: "#plataforma", label: "Módulos" },
      { href: "#app", label: "App móvil" },
      { href: "#resultados", label: "Resultados" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { href: "#problema", label: "El reto" },
      { href: "#registro", label: "Registro" },
      { href: "#inicio", label: "Inicio" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-[#08080c] text-white">
      <div className="section-shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image
              src="/phoenix-logo.png"
              alt="MegaLogic Phoenix"
              width={396}
              height={96}
              className="h-9 w-auto"
            />
            <p className="mt-5 max-w-sm leading-7 text-white/55">
              Gestión inteligente de cuadrillas e infraestructura. Haz renacer tu operación de campo con datos en
              tiempo real, online y offline.
            </p>
            <a
              href="#registro"
              className="btn-fire mt-6 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white"
            >
              Registrarme
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#ffb15c]">{g.title}</p>
              <ul className="mt-4 grid gap-3 text-sm text-white/60">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} MegaLogic Phoenix. Todos los derechos reservados.</p>
          <p>Propuesta para América Móvil</p>
        </div>
      </div>
    </footer>
  )
}
