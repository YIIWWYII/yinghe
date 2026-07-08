import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface SmartImageProps {
  src: string
  alt?: string
  className?: string
  imgClassName?: string
  skeletonClassName?: string
  fallback?: string
  loading?: "lazy" | "eager"
  glow?: boolean
  onClick?: () => void
}

/**
 * 智能图片组件：
 * - 加载中显示深色骨架屏（shimmer 流光）
 * - 加载完成淡入
 * - 本地 SVG data URI 即时加载，无需外部网络
 */
export default function SmartImage({
  src,
  alt = "",
  className,
  imgClassName,
  skeletonClassName,
  fallback,
  loading = "lazy",
  glow = false,
  onClick,
}: SmartImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading")
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    setStatus("loading")
    // data URI 图片可能即时加载完成，onLoad 不会触发
    // 需要在下一帧检查是否已加载
    const raf = requestAnimationFrame(() => {
      const img = imgRef.current
      if (img && img.complete && img.naturalWidth > 0) {
        setStatus("loaded")
      }
    })
    return () => cancelAnimationFrame(raf)
  }, [src])

  const onLoad = () => {
    if (imgRef.current && imgRef.current.naturalWidth > 0) {
      setStatus("loaded")
    } else {
      setStatus("error")
    }
  }

  const onError = () => {
    setStatus("error")
  }

  return (
    <div className={cn("relative overflow-hidden bg-carbon-800", className)} onClick={onClick}>
      {/* 骨架屏：carbon-800 底 + shimmer 流光 */}
      {status === "loading" && (
        <div className={cn("absolute inset-0 bg-carbon-800 animate-pulse", skeletonClassName)}>
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-ash-700/40 to-transparent animate-shimmer" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display font-bold text-ember-500/40 text-2xl tracking-wider">Y</span>
          </div>
        </div>
      )}

      {/* 加载失败：深色底 + ash 破图图标 */}
      {status === "error" && (
        <div className="absolute inset-0 bg-carbon-900 flex flex-col items-center justify-center gap-1 text-ash-500 border border-ash-800">
          {fallback ? (
            <span className="text-2xl">{fallback}</span>
          ) : (
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" />
              <path d="M3 16l5-5 4 4 3-3 6 6" />
              <circle cx="9" cy="9" r="1.5" fill="currentColor" />
            </svg>
          )}
          <span className="text-[9px] font-mono tracking-wider">LOAD FAIL</span>
        </div>
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        onLoad={onLoad}
        onError={onError}
        className={cn(
          "transition-opacity duration-300",
          status === "loaded" ? "opacity-100" : "opacity-0",
          glow && status === "loaded" && "drop-shadow-[0_0_12px_rgba(249,115,22,0.25)]",
          imgClassName,
        )}
      />
    </div>
  )
}
