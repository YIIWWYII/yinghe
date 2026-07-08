import type { ReactNode } from "react"

interface EmptyProps {
  icon?: ReactNode
  title?: string
  desc?: string
  action?: ReactNode
}

export default function Empty({
  icon,
  title = "暂无内容",
  desc = "稍后再来看看",
  action,
}: EmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center animate-fade-in">
      {/* 图标：ember 圆 + 辉光 */}
      <div className="relative mb-4">
        <div className="relative w-20 h-20 bg-gradient-to-br from-ember-400 to-ember-600 shadow-glow flex items-center justify-center text-white rounded-full">
          {icon ?? (
            <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="3" width="18" height="18" />
              <path d="M3 3l18 18M10 6h4M8 10h8M6 14h6" strokeLinecap="square" />
            </svg>
          )}
        </div>
      </div>
      <div className="font-display font-bold text-ash-100 text-base uppercase">{title}</div>
      {desc && <div className="mt-1 text-xs text-ash-400">{desc}</div>}
      {action && <div className="mt-4">{action}</div>}
      <div className="mt-6 text-[10px] font-mono text-ash-500 tracking-[0.3em] uppercase">
        — END —
      </div>
    </div>
  )
}
