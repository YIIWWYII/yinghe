import { useRef, useEffect, useState } from "react"
import * as Icons from "lucide-react"
import { CATEGORIES } from "@/data/categories"
import type { CategoryMeta } from "@/types"
import { cn } from "@/lib/utils"

interface CategoryTabsProps {
  active: string
  onChange: (key: string) => void
}

export default function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const el = scrollRef.current?.querySelector<HTMLElement>(`[data-cat="${active}"]`)
    if (el && scrollRef.current) {
      const containerRect = scrollRef.current.getBoundingClientRect()
      const elRect = el.getBoundingClientRect()
      const scrollLeft =
        el.offsetLeft - containerRect.width / 2 + elRect.width / 2
      scrollRef.current.scrollTo({ left: scrollLeft, behavior: "smooth" })
      setIndicator({ left: el.offsetLeft, width: elRect.width })
    }
  }, [active])

  return (
    <div className="sticky top-14 z-20 bg-carbon-950/95 backdrop-blur border-b border-ash-800">
      <div
        ref={scrollRef}
        className="flex items-center gap-2 px-4 py-2.5 overflow-x-auto no-scrollbar"
      >
        {CATEGORIES.map((cat: CategoryMeta) => {
          const Icon = (Icons[cat.icon] as React.ComponentType<{ size?: number; strokeWidth?: number }>) ?? Icons.Hash
          const isActive = cat.key === active
          return (
            <button
              key={cat.key}
              data-cat={cat.key}
              onClick={() => onChange(cat.key)}
              className={cn(
                "relative flex items-center gap-1.5 shrink-0 px-3 py-1 rounded-full border transition-all",
                isActive
                  ? "bg-ember-500 text-white border-ember-500 font-bold shadow-glow"
                  : "bg-carbon-900 text-ash-300 border-ash-700 font-medium hover:border-ember-500/50 hover:text-ember-400",
              )}
            >
              <Icon size={13} strokeWidth={isActive ? 2.4 : 1.8} />
              <span
                className={cn(
                  "font-display tracking-wide text-[14px]",
                  isActive ? "font-bold text-white" : "font-medium",
                )}
              >
                {cat.label}
              </span>
            </button>
          )
        })}
      </div>
      {/* 滑动指示器 */}
      <div className="relative h-0.5">
        <div
          className="absolute h-0.5 bg-gradient-to-r from-ember-500 to-volt-400 transition-all duration-300 ease-out"
          style={{ left: indicator.left, width: indicator.width }}
        />
      </div>
    </div>
  )
}
