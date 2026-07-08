import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const sizeMap: Record<string, [number, number]> = {
  square_hd: [800, 800],
  square: [600, 600],
  portrait_4_3: [600, 800],
  portrait_16_9: [720, 1280],
  landscape_4_3: [800, 600],
  landscape_16_9: [1280, 720],
}

/**
 * 生成深色主题风格的 SVG 占位图
 * ember/volt 配色，霓虹质感
 */
function generateSvgDataUri(seed: number, w: number, h: number): string {
  const useVolt = seed % 3 === 0
  const primary = useVolt ? "#84CC16" : "#F97316"
  const accent = useVolt ? "#A3E635" : "#FB923C"
  const bg = "#1A1B1E"
  const bg2 = "#25282E"
  const patternType = seed % 6

  let patterns = ""

  // Pattern 0: 斜线条纹
  if (patternType === 0) {
    patterns = `
      <rect x="${w * 0.05}" y="${h * 0.1}" width="${w * 0.4}" height="${h * 0.3}" fill="${primary}" opacity="0.15"/>
      <g opacity="0.6">
        ${Array.from({ length: Math.ceil((w + h) / 50) }, (_, i) =>
          i % 2 === 0 ? `<line x1="${i * 50 - h}" y1="0" x2="${i * 50}" y2="${h}" stroke="${accent}" stroke-width="3" opacity="0.3"/>` : ""
        ).join("")}
      </g>
      <rect x="${w * 0.5}" y="${h * 0.55}" width="${w * 0.35}" height="${h * 0.25}" fill="${primary}" opacity="0.12"/>
    `
  }
  // Pattern 1: 同心圆
  else if (patternType === 1) {
    const cx = w * 0.4
    const cy = h * 0.4
    patterns = `
      <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.3}" fill="${primary}" opacity="0.12"/>
      <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.2}" fill="${primary}" opacity="0.08"/>
      <circle cx="${w * 0.75}" cy="${h * 0.7}" r="${Math.min(w, h) * 0.15}" fill="${accent}" opacity="0.1"/>
    `
  }
  // Pattern 2: 网格
  else if (patternType === 2) {
    patterns = `
      <rect x="${w * 0.55}" y="${h * 0.5}" width="${w * 0.35}" height="${h * 0.35}" fill="${primary}" opacity="0.1"/>
      <rect x="${w * 0.1}" y="${h * 0.1}" width="${w * 0.25}" height="${h * 0.2}" fill="${accent}" opacity="0.08"/>
      <g stroke="${primary}" stroke-width="1.5" opacity="0.15">
        ${Array.from({ length: Math.ceil(w / 45) }, (_, i) =>
          `<line x1="${i * 45}" y1="0" x2="${i * 45}" y2="${h}"/>`
        ).join("")}
        ${Array.from({ length: Math.ceil(h / 45) }, (_, i) =>
          `<line x1="0" y1="${i * 45}" x2="${w}" y2="${i * 45}"/>`
        ).join("")}
      </g>
    `
  }
  // Pattern 3: 三角形
  else if (patternType === 3) {
    const cx = w / 2
    const cy = h / 2
    const s = Math.min(w, h) * 0.5
    patterns = `
      <polygon points="${cx},${cy - s / 2} ${cx - s / 2},${cy + s / 2} ${cx + s / 2},${cy + s / 2}" fill="${primary}" opacity="0.1"/>
      <polygon points="${cx},${cy - s / 4} ${cx - s / 4},${cy + s / 4} ${cx + s / 4},${cy + s / 4}" fill="${accent}" opacity="0.08"/>
    `
  }
  // Pattern 4: 四分块
  else if (patternType === 4) {
    patterns = `
      <rect x="0" y="0" width="${w * 0.5}" height="${h * 0.5}" fill="${primary}" opacity="0.08"/>
      <rect x="${w * 0.5}" y="0" width="${w * 0.5}" height="${h * 0.5}" fill="${bg2}"/>
      <rect x="0" y="${h * 0.5}" width="${w * 0.5}" height="${h * 0.5}" fill="${bg2}"/>
      <rect x="${w * 0.5}" y="${h * 0.5}" width="${w * 0.5}" height="${h * 0.5}" fill="${accent}" opacity="0.08"/>
    `
  }
  // Pattern 5: 圆点矩阵
  else {
    const dots = Array.from({ length: 15 }, (_, i) => {
      const x = ((seed * (i + 1) * 37) % (w - 40)) + 20
      const y = ((seed * (i + 1) * 53) % (h - 40)) + 20
      return { x, y }
    })
    patterns = `
      <rect x="${w * 0.1}" y="${h * 0.6}" width="${w * 0.8}" height="${h * 0.2}" fill="${primary}" opacity="0.08"/>
      <g opacity="0.5">
        ${dots.map((d, i) =>
          `<circle cx="${d.x}" cy="${d.y}" r="${4 + (i % 3) * 2}" fill="${i % 2 === 0 ? primary : accent}"/>`
        ).join("")}
      </g>
    `
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="bg${seed}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bg${seed})"/>
    ${patterns}
    <text x="${w - 16}" y="${h - 12}" font-family="monospace" font-size="12" fill="${primary}" text-anchor="end" font-weight="bold" opacity="0.3">YH-${String(seed).padStart(5, "0")}</text>
  </svg>`

  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export function img(
  prompt: string,
  size:
    | "square_hd"
    | "square"
    | "portrait_4_3"
    | "portrait_16_9"
    | "landscape_4_3"
    | "landscape_16_9" = "portrait_4_3",
) {
  let hash = 0
  for (let i = 0; i < prompt.length; i++) {
    hash = ((hash << 5) - hash + prompt.charCodeAt(i)) | 0
  }
  const seed = Math.abs(hash) % 100000
  const [w, h] = sizeMap[size] ?? [600, 800]
  return generateSvgDataUri(seed, w, h)
}

export function fmt(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}w`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return `${n}`
}

export function ago(iso: string): string {
  const t = new Date(iso).getTime()
  const diff = Date.now() - t
  const m = Math.floor(diff / 60000)
  if (m < 1) return "刚刚"
  if (m < 60) return `${m}分钟前`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}小时前`
  const d = Math.floor(h / 24)
  if (d < 30) return `${d}天前`
  return new Date(iso).toLocaleDateString("zh-CN")
}
