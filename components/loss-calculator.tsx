"use client"

import { useId, useState } from "react"
import { Calculator } from "lucide-react"

/**
 * Calculadora de pérdidas en campo (regalo que se desbloquea al enviar el formulario).
 * Costo mensual de visitas repetidas = técnicos × órdenes/día × % repetidas × costo × 22 días.
 */

const WORK_DAYS = 22

const fmtMoney = (n: number) =>
  `$ ${Math.round(n).toLocaleString("es-CO", { maximumFractionDigits: 0 })}`

export function LossCalculator({ initialTechs = 25 }: { initialTechs?: number }) {
  const [techs, setTechs] = useState(initialTechs)
  const [orders, setOrders] = useState(4)
  const [repeat, setRepeat] = useState(10)
  const [cost, setCost] = useState(25)

  const repeated = techs * orders * (repeat / 100) * WORK_DAYS
  const monthly = repeated * cost

  return (
    <div className="rounded-[28px] border border-border bg-white p-6 shadow-[0_40px_100px_-40px_rgba(255,111,1,0.5)] sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-fire-yellow to-fire text-white">
          <Calculator className="size-5" />
        </span>
        <div>
          <p className="text-xs font-bold tracking-wider text-fire uppercase">Tu regalo</p>
          <h2 className="text-lg font-extrabold">Calculadora de pérdidas en campo</h2>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">¿Cuánto te cuestan al mes las visitas que se repiten?</p>

      <div className="mt-6 grid gap-5">
        <Slider label="Técnicos en campo" value={techs} min={1} max={500} onChange={setTechs} />
        <Slider label="Órdenes por técnico al día" value={orders} min={1} max={15} onChange={setOrders} />
        <Slider label="Visitas que se repiten" value={repeat} min={1} max={40} suffix=" %" onChange={setRepeat} />
        <Slider label="Costo promedio de una visita" value={cost} min={5} max={200} prefix="$ " onChange={setCost} />
      </div>

      <div className="relative mt-7 overflow-hidden rounded-2xl bg-ink p-6 text-white" aria-live="polite">
        <div className="ember-glow absolute -top-16 -right-16 size-48 opacity-70" />
        <p className="relative text-sm text-white/65">Estás perdiendo cerca de</p>
        <p className="relative mt-1 text-4xl font-extrabold tabular-nums sm:text-5xl">
          <span className="text-gradient-fire">{fmtMoney(monthly)}</span> <span className="text-xl text-white/70">al mes</span>
        </p>
        <p className="relative mt-2 text-sm text-white/55">
          {Math.round(repeated).toLocaleString("es-CO")} visitas repetidas al mes (con {WORK_DAYS} días hábiles) ·{" "}
          {fmtMoney(monthly * 12)} al año
        </p>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Estimación con los datos que ingresas. En la demo te mostramos cómo bajar esa cifra con Phoenix.
      </p>
    </div>
  )
}

function Slider({
  label,
  value,
  min,
  max,
  prefix = "",
  suffix = "",
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  prefix?: string
  suffix?: string
  onChange: (v: number) => void
}) {
  const id = useId()
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        <span className="rounded-lg bg-fire-soft px-2.5 py-1 text-sm font-extrabold text-fire tabular-nums">
          {prefix}
          {value}
          {suffix}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full accent-fire [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-fire [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-fire [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(255,111,1,0.6)]"
        style={{ background: `linear-gradient(90deg, #ff6f01 ${pct}%, #eceef0 ${pct}%)` }}
      />
    </div>
  )
}
