import { useEffect, useState, useRef, type ReactNode } from "react"
import { ArrowUp, RefreshCw, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface ScrollContainerProps {
  children: ReactNode
  className?: string
  /** 触发返回顶部的滚动阈值 px */
  topThreshold?: number
  /** 顶部下拉刷新 */
  onRefresh?: () => Promise<void> | void
  /** 底部上拉加载更多 */
  onLoadMore?: () => Promise<void> | void
  /** 是否还有更多数据 */
  hasMore?: boolean
}

/**
 * 统一的滚动容器：
 * - 滚动超过阈值显示返回顶部按钮
 * - 顶部下拉刷新
 * - 底部上拉加载更多
 */
export default function ScrollContainer({
  children,
  className,
  topThreshold = 400,
  onRefresh,
  onLoadMore,
  hasMore = false,
}: ScrollContainerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [showTop, setShowTop] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [pullDistance, setPullDistance] = useState(0)
  const [loadingMore, setLoadingMore] = useState(false)
  const startY = useRef<number | null>(null)
  const loadMoreLock = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      setShowTop(el.scrollTop > topThreshold)

      // 上拉加载更多
      if (onLoadMore && hasMore && !loadMoreLock.current) {
        const max = el.scrollHeight - el.clientHeight
        if (max > 0 && el.scrollTop >= max - 100) {
          loadMoreLock.current = true
          setLoadingMore(true)
          Promise.resolve(onLoadMore()).finally(() => {
            setTimeout(() => {
              setLoadingMore(false)
              loadMoreLock.current = false
            }, 500)
          })
        }
      }
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [topThreshold, onLoadMore, hasMore])

  // 下拉刷新
  const onTouchStart = (e: React.TouchEvent) => {
    if (ref.current && ref.current.scrollTop === 0 && onRefresh) {
      startY.current = e.touches[0].clientY
    } else {
      startY.current = null
    }
  }
  const onTouchMove = (e: React.TouchEvent) => {
    if (startY.current === null || refreshing) return
    const dy = e.touches[0].clientY - startY.current
    if (dy > 0) setPullDistance(Math.min(dy * 0.5, 80))
  }
  const onTouchEnd = async () => {
    if (pullDistance > 60 && onRefresh && !refreshing) {
      setRefreshing(true)
      try {
        await onRefresh()
      } finally {
        setTimeout(() => {
          setRefreshing(false)
          setPullDistance(0)
        }, 600)
      }
    } else {
      setPullDistance(0)
    }
    startY.current = null
  }

  const backToTop = () => {
    ref.current?.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div
      ref={ref}
      className={cn("relative overflow-y-auto no-scrollbar thin-scrollbar", className)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* 下拉刷新指示器 */}
      {(pullDistance > 0 || refreshing) && (
        <div
          className="absolute top-0 left-0 right-0 flex items-center justify-center text-ember-400 pointer-events-none z-10"
          style={{ height: refreshing ? 40 : pullDistance }}
        >
          <RefreshCw
            size={18}
            className={cn(refreshing && "animate-spin")}
            style={{ transform: `rotate(${pullDistance * 3}deg)` }}
          />
          <span className="ml-1.5 text-[10px] font-mono font-bold tracking-widest uppercase">
            {refreshing ? "loading" : pullDistance > 60 ? "release" : "pull"}
          </span>
        </div>
      )}

      <div style={{ transform: `translateY(${refreshing ? 40 : pullDistance}px)`, transition: pullDistance === 0 ? "transform 0.2s" : "none" }}>
        {children}
      </div>

      {/* 底部加载更多指示器 */}
      {loadingMore && (
        <div className="flex items-center justify-center py-4 text-ember-400">
          <RefreshCw size={16} className="animate-spin mr-2" />
          <span className="text-[11px] font-mono font-bold tracking-widest uppercase">loading more...</span>
        </div>
      )}

      {/* 没有更多数据 */}
      {!hasMore && !loadingMore && onLoadMore && (
        <div className="flex items-center justify-center py-4 text-ash-500">
          <span className="text-[11px] font-mono font-bold tracking-widest uppercase">— no more —</span>
        </div>
      )}

      {/* 返回顶部按钮 */}
      {showTop && (
        <button
          onClick={backToTop}
          className="absolute bottom-4 right-4 z-20 w-10 h-10 bg-gradient-to-br from-ember-400 to-ember-600 text-white shadow-glow flex items-center justify-center hover:bg-ember-600 active:scale-95 transition-all animate-scale-in rounded-full"
          aria-label="返回顶部"
        >
          <ArrowUp size={18} strokeWidth={2.6} />
        </button>
      )}
    </div>
  )
}
