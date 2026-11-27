"use client"

import "maplibre-gl/dist/maplibre-gl.css"
import { useEffect, useRef, useState } from "react"
import type { Map as MlMap, Marker } from "maplibre-gl"
import { getStreetLines, joinLines, lineLength, loadMaplibre, MAP_STYLES, pointAt, type LngLat } from "@/lib/maplibre"

/** Punto de la orden 4521 en Quito norte (sector La Carolina). */
const ORDER_CENTER: LngLat = [-78.4842, -0.1812]

/**
 * Mapa real con el pin de una orden. Si `crewMoving`, la cuadrilla avanza
 * por una calle real hacia la orden.
 */
export function PinMap({ color, crewMoving, animate }: { color: string; crewMoving: boolean; animate: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const pin = useRef<Marker | null>(null)
  const crewState = useRef({ moving: crewMoving })
  const [ready, setReady] = useState(false)

  crewState.current.moving = crewMoving

  useEffect(() => {
    const el = box.current
    if (!el) return
    let cancelled = false
    let raf = 0
    let map: MlMap | null = null

    const start = async () => {
      const ml = await loadMaplibre()
      if (cancelled || !box.current) return
      map = new ml.Map({
        container: box.current,
        style: MAP_STYLES.light,
        center: ORDER_CENTER,
        zoom: 15.2,
        interactive: false,
        attributionControl: false,
        fadeDuration: 0,
      })
      map.once("idle", () => {
        if (cancelled || !map) return
        const bounds = map.getBounds()
        const streets = joinLines(getStreetLines(map, ["primary", "secondary", "tertiary", "minor"]))
          .map((l) => l.filter((p) => bounds.contains(p)))
          .filter((l) => l.length > 1)
          .sort((a, b) => lineLength(b) - lineLength(a))
        const route = streets[0]

        const pinEl = document.createElement("div")
        pinEl.className = "monitor-order"
        pinEl.style.setProperty("--status", color)
        pinEl.dataset.flash = "true"
        const orderPoint = route ? pointAt(route, 0.75) : ORDER_CENTER

        // Ruta real de la cuadrilla hasta la orden
        if (route) {
          const steps = 40
          const path = Array.from({ length: steps + 1 }, (_, k) => pointAt(route, 0.1 + (0.65 * k) / steps))
          map.addSource("crew-route", {
            type: "geojson",
            data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: path } },
          })
          map.addLayer({
            id: "crew-route",
            type: "line",
            source: "crew-route",
            layout: { "line-cap": "round" },
            paint: { "line-color": "#ff6f01", "line-width": 3.5, "line-opacity": 0.8, "line-dasharray": [1.2, 1.6] },
          })
        }
        pin.current = new ml.Marker({ element: pinEl }).setLngLat(orderPoint).addTo(map)

        if (route) {
          const crewEl = document.createElement("div")
          crewEl.className = "monitor-crew"
          const crew = new ml.Marker({ element: crewEl }).setLngLat(pointAt(route, 0.1)).addTo(map)
          let t = 0.1
          let last = performance.now()
          const tick = (now: number) => {
            const dt = now - last
            last = now
            if (crewState.current.moving && animate) {
              t += dt / 9000
              if (t > 0.72) t = 0.1
            } else if (!crewState.current.moving) {
              t = Math.max(t, 0.72) // ya llegó
            }
            crew.setLngLat(pointAt(route, t))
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
      map?.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate])

  useEffect(() => {
    pin.current?.getElement().style.setProperty("--status", color)
  }, [color, ready])

  return (
    <div className="relative size-full bg-[#eef0f2]">
      <div ref={box} className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />
      <a
        href="https://openfreemap.org"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-2.5 right-2.5 z-10 rounded bg-white/75 px-1.5 py-0.5 text-[8px] text-black/50"
      >
        © OpenFreeMap · © OpenStreetMap
      </a>
    </div>
  )
}
