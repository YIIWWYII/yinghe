import { useState, useRef, useCallback } from "react"
import { ChevronLeft, ChevronRight, Expand, ZoomIn, X } from "lucide-react"
import { cn } from "@/lib/utils"
import SmartImage from "./SmartImage"

interface ImageGalleryProps {
  images: string[]
  alt: string
}

export default function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [idx, setIdx] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const startX = useRef<number | null>(null)
  const startY = useRef<number | null>(null)
  const lastTap = useRef<number>(0)
  const total = images.length

  const go = useCallback((n: number) => {
    setIdx((i) => Math.max(0, Math.min(total - 1, n)))
    setZoomed(false)
    setPan({ x: 0, y: 0 })
  }, [total])

  const handleDoubleTap = useCallback(() => {
    if (zoomed) {
      setZoomed(false)
      setPan({ x: 0, y: 0 })
    } else {
      setZoomed(true)
    }
  }, [zoomed])

  const onTouchStart = (e: React.TouchEvent) => {
    if (zoomed && e.touches.length === 1) {
      startX.current = e.touches[0].clientX - pan.x
      startY.current = e.touches[0].clientY - pan.y
      return
    }
    startX.current = e.touches[0].clientX
    const now = Date.now()
    if (now - lastTap.current < 300) {
      handleDoubleTap()
    }
    lastTap.current = now
  }

  const onTouchMove = (e: React.TouchEvent) => {
    if (zoomed && startX.current !== null && startY.current !== null && e.touches.length === 1) {
      setPan({
        x: e.touches[0].clientX - startX.current,
        y: e.touches[0].clientY - startY.current,
      })
    }
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    if (zoomed) {
      startX.current = null
      startY.current = null
      return
    }
    if (startX.current === null) return
    const dx = e.changedTouches[0].clientX - startX.current
    if (Math.abs(dx) > 40) {
      go(idx + (dx < 0 ? 1 : -1))
    }
    startX.current = null
  }

  const onDoubleClick = () => handleDoubleTap()

  if (total === 0) return null

  return (
    <div className="relative bg-carbon-950 border-b border-ash-800 select-none">
      <div
        className={cn(
          "aspect-[4/3] overflow-hidden transition-all",
          zoomed ? "cursor-move" : "",
        )}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onDoubleClick={onDoubleClick}
      >
        <div
          className="w-full h-full transition-transform duration-200"
          style={{
            transform: zoomed
              ? `scale(2) translate(${pan.x / 2}px, ${pan.y / 2}px)`
              : "scale(1)",
          }}
        >
          <SmartImage
            src={images[idx]}
            alt={alt}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </div>

      {/* 双击缩放提示：ember 底白字 */}
      {!zoomed && (
        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 bg-ember-500/90 backdrop-blur text-white border border-ember-400 rounded-md text-[10px] font-mono font-bold pointer-events-none">
          <ZoomIn size={10} strokeWidth={2.5} /> 双击放大
        </div>
      )}

      {/* 退出缩放按钮：深色底 ash 边框 */}
      {zoomed && (
        <button
          onClick={() => {
            setZoomed(false)
            setPan({ x: 0, y: 0 })
          }}
          className="absolute top-2 right-2 w-7 h-7 bg-carbon-950/70 backdrop-blur border border-ash-700 text-ash-100 flex items-center justify-center hover:bg-ember-500 hover:border-ember-500 hover:text-white transition-colors rounded-full"
        >
          <X size={14} strokeWidth={2.5} />
        </button>
      )}

      {/* 左右箭头（桌面端，非缩放时）：深色底 ash 边框 */}
      {total > 1 && !zoomed && (
        <>
          {idx > 0 && (
            <button
              onClick={() => go(idx - 1)}
              className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-carbon-950/70 backdrop-blur border border-ash-700 text-ash-100 hover:bg-ember-500 hover:border-ember-500 hover:text-white items-center justify-center transition-colors rounded-full"
              aria-label="上一张"
            >
              <ChevronLeft size={18} strokeWidth={2.5} />
            </button>
          )}
          {idx < total - 1 && (
            <button
              onClick={() => go(idx + 1)}
              className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-carbon-950/70 backdrop-blur border border-ash-700 text-ash-100 hover:bg-ember-500 hover:border-ember-500 hover:text-white items-center justify-center transition-colors rounded-full"
              aria-label="下一张"
            >
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>
          )}
        </>
      )}

      {/* 计数 + 圆点指示器 */}
      {total > 1 && !zoomed && (
        <>
          {/* 计数器：深色底 ash 边框 */}
          <div className="absolute top-2 right-2 px-2 py-0.5 bg-carbon-950/70 backdrop-blur border border-ash-700 text-[11px] font-mono font-bold text-ash-100 rounded-md">
            {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </div>
          {/* 圆点：ember 激活 / ash 未激活 */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === idx ? "w-5 bg-ember-500" : "w-2 bg-ash-600 hover:bg-ash-500",
                )}
                aria-label={`第 ${i + 1} 张`}
              />
            ))}
          </div>
          <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[10px] font-mono font-bold text-ash-300">
            <Expand size={10} strokeWidth={2.5} /> {total}P
          </div>
        </>
      )}
    </div>
  )
}
