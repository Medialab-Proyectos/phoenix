"use client"

import "maplibre-gl/dist/maplibre-gl.css"
import { useEffect, useRef, useState } from "react"
import type { Map as MlMap, Marker } from "maplibre-gl"
import {
  getStreetLines,
  joinLines,
  lineLength,
  loadMaplibre,
  MAP_STYLES,
  pointAt,
  QUITO_CENTER,
  type LngLat,
} from "@/lib/maplibre"

export type OrderStatus = "pendiente" | "curso" | "cerrada" | "vencida"
export type MonitorOrder = { id: number; status: OrderStatus }

// Mismos colores que los contadores del monitor real de Phoenix
export const statusColor: Record<OrderStatus, string> = {
  pendiente: "#2f80ed",
  curso: "#0ea5c6",
  cerrada: "#7c4ddb",
  vencida: "#ff5a00",
}

const CREW_COLORS = ["#ff6f01", "#ff8a00", "#ffb800", "#ff2b01"]

type Props = {
  orders: MonitorOrder[]
  flash: number | null
  animate: boolean
}

/**
 * Mapa real (OpenStreetMap vía OpenFreeMap) del monitor de cuadrillas.
 * Las cuadrillas recorren avenidas reales y las órdenes se ubican sobre calles reales.
 */
export function MonitorMap({ orders, flash, animate }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MlMap | null>(null)
  const orderMarkers = useRef<Marker[]>([])
  const [ready, setReady] = useState(false)

  // Crear el mapa solo cuando entra en pantalla
  useEffect(() => {
    const el = box.current
    if (!el) return
    let cancelled = false
    let raf = 0
    const crewMarkers: Marker[] = []

    const start = async () => {
      const ml = await loadMaplibre()
      if (cancelled || !box.current) return
      const map = new ml.Map({
        container: box.current,
        style: MAP_STYLES.light,
        center: QUITO_CENTER,
        zoom: 14.2,
        interactive: false,
        attributionControl: false,
        fadeDuration: 0,
      })
      mapRef.current = map

      map.once("idle", () => {
        if (cancelled) return
        const bounds = map.getBounds()
        const inView = (p: LngLat) => bounds.contains(p)

        const streets = joinLines(getStreetLines(map))
          .map((l) => l.filter(inView))
          .filter((l) => l.length > 1)
          .sort((a, b) => lineLength(b) - lineLength(a))

        // Recorridos de cuadrillas: las 4 avenidas más largas a la vista
        const routes = streets.slice(0, 4)
        map.addSource("routes", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: routes.map((coords, i) => ({
              type: "Feature",
              properties: { color: CREW_COLORS[i % CREW_COLORS.length] },
              geometry: { type: "LineString", coordinates: coords },
            })),
          },
        })
        map.addLayer({
          id: "routes",
          type: "line",
          source: "routes",
          paint: { "line-color": ["get", "color"], "line-width": 3, "line-opacity": 0.55, "line-dasharray": [1.5, 1.5] },
        })

        // Órdenes sobre calles reales (repartidas entre las siguientes calles)
        const candidates = streets.length > 4 ? streets.slice(4) : streets
        const spots: LngLat[] = []
        for (let i = 0; spots.length < orders.length && i < candidates.length * 3; i++) {
          const line = candidates[i % candidates.length]
          const p = pointAt(line, 0.25 + ((i * 0.37) % 0.5))
          if (spots.every((s) => Math.hypot(s[0] - p[0], s[1] - p[1]) > 0.0025)) spots.push(p)
        }
        orderMarkers.current = spots.map((p) => {
          const node = document.createElement("div")
          node.className = "monitor-order"
          return new ml.Marker({ element: node }).setLngLat(p).addTo(map)
        })

        // Cuadrillas en movimiento
        routes.forEach((_, i) => {
          const node = document.createElement("div")
          node.className = "monitor-crew"
          node.style.setProperty("--crew", CREW_COLORS[i % CREW_COLORS.length])
          crewMarkers.push(new ml.Marker({ element: node }).setLngLat(pointAt(routes[i], 0.1 + i * 0.2)).addTo(map))
        })

        if (animate) {
          const t0 = performance.now()
          const durations = [26000, 32000, 29000, 23000]
          const tick = (now: number) => {
            routes.forEach((r, i) => {
              const p = ((now - t0) / durations[i % durations.length] + i * 0.23) % 1
              const t = p < 0.5 ? p * 2 : 2 - p * 2 // ida y vuelta
              crewMarkers[i].setLngLat(pointAt(r, t))
            })
            raf = requestAnimationFrame(tick)
          }
          raf = requestAnimationFrame(tick)
        }
        setReady(true)
      })
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect()
          void start()
        }
      },
      { rootMargin: "200px" },
    )
    io.observe(el)

    return () => {
      cancelled = true
      io.disconnect()
      cancelAnimationFrame(raf)
      mapRef.current?.remove()
      mapRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate])

  // Reflejar estados de las órdenes en los marcadores
  useEffect(() => {
    orderMarkers.current.forEach((m, i) => {
      const o = orders[i]
      if (!o) return
      const el = m.getElement()
      el.style.setProperty("--status", statusColor[o.status])
      el.dataset.status = o.status
      el.dataset.flash = String(flash === o.id)
    })
  }, [orders, flash, ready])

  return (
    <div className="relative aspect-[420/270] w-full bg-[#eef0f2]">
      <div ref={box} className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />
      {!ready && (
        <div className="absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.04),transparent_70%)]" aria-hidden="true" />
      )}
      <a
        href="https://openfreemap.org"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3.5 right-3.5 z-10 rounded bg-white/75 px-1.5 py-0.5 text-[9px] text-black/50 hover:text-black/80"
      >
        © OpenFreeMap · © OpenStreetMap
      </a>
    </div>
  )
}
