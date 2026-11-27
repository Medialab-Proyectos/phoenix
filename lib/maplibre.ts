"use client"

/**
 * Carga perezosa de MapLibre (solo cuando un mapa entra en pantalla).
 * El worker se sirve desde /public/vendor; al actualizar maplibre-gl,
 * copia de nuevo node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs.
 */
export const MAPLIBRE_WORKER_URL = "/vendor/maplibre-gl-worker-6.17.0.mjs"

/** Mapas de OpenFreeMap: gratuitos y con uso comercial permitido (requiere atribución). */
export const MAP_STYLES = {
  dark: "https://tiles.openfreemap.org/styles/dark",
  light: "https://tiles.openfreemap.org/styles/positron",
}

/** Quito norte (sector La Carolina), la misma zona de las capturas de la app. */
export const QUITO_CENTER: [number, number] = [-78.4835, -0.1795]

type MapLibre = typeof import("maplibre-gl")

let loader: Promise<MapLibre> | null = null

export function loadMaplibre(): Promise<MapLibre> {
  if (!loader) {
    loader = import("maplibre-gl").then((mod) => {
      const lib = ((mod as unknown as { default?: MapLibre }).default ?? mod) as MapLibre
      lib.setWorkerUrl(new URL(MAPLIBRE_WORKER_URL, window.location.origin).href)
      return lib
    })
  }
  return loader
}

export type LngLat = [number, number]

/** Líneas de calles reales (avenidas y calles principales) visibles en el mapa. */
export function getStreetLines(map: import("maplibre-gl").Map, classes = ["primary", "secondary", "tertiary"]): LngLat[][] {
  const feats = map.querySourceFeatures("openmaptiles", {
    sourceLayer: "transportation",
    filter: ["in", ["get", "class"], ["literal", classes]],
  })
  const lines: LngLat[][] = []
  for (const f of feats) {
    const g = f.geometry
    if (g.type === "LineString") lines.push(g.coordinates as LngLat[])
    else if (g.type === "MultiLineString") for (const part of g.coordinates) lines.push(part as LngLat[])
  }
  return lines
}

/** Longitud aproximada de una línea en metros. */
export function lineLength(line: LngLat[]): number {
  let d = 0
  for (let i = 1; i < line.length; i++) d += distance(line[i - 1], line[i])
  return d
}

function distance(a: LngLat, b: LngLat) {
  const k = 111_320
  const dx = (b[0] - a[0]) * k * Math.cos(((a[1] + b[1]) / 2) * (Math.PI / 180))
  const dy = (b[1] - a[1]) * k
  return Math.hypot(dx, dy)
}

/** Punto a una fracción t (0–1) del recorrido de la línea. */
export function pointAt(line: LngLat[], t: number): LngLat {
  const total = lineLength(line)
  let target = total * Math.min(Math.max(t, 0), 1)
  for (let i = 1; i < line.length; i++) {
    const seg = distance(line[i - 1], line[i])
    if (target <= seg && seg > 0) {
      const r = target / seg
      return [line[i - 1][0] + (line[i][0] - line[i - 1][0]) * r, line[i - 1][1] + (line[i][1] - line[i - 1][1]) * r]
    }
    target -= seg
  }
  return line[line.length - 1]
}

/** Une segmentos de calle que comparten extremo para formar recorridos más largos. */
export function joinLines(lines: LngLat[][]): LngLat[][] {
  const key = (p: LngLat) => `${p[0].toFixed(5)},${p[1].toFixed(5)}`
  const pool = lines.filter((l) => l.length > 1).map((l) => [...l])
  const out: LngLat[][] = []
  while (pool.length) {
    let cur = pool.shift()!
    let grew = true
    while (grew) {
      grew = false
      for (let i = 0; i < pool.length; i++) {
        const l = pool[i]
        const end = key(cur[cur.length - 1])
        const start = key(cur[0])
        if (key(l[0]) === end) cur = [...cur, ...l.slice(1)]
        else if (key(l[l.length - 1]) === end) cur = [...cur, ...[...l].reverse().slice(1)]
        else if (key(l[l.length - 1]) === start) cur = [...l, ...cur.slice(1)]
        else if (key(l[0]) === start) cur = [...[...l].reverse(), ...cur.slice(1)]
        else continue
        pool.splice(i, 1)
        grew = true
        break
      }
    }
    out.push(cur)
  }
  return out
}
