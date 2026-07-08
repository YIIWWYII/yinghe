import { useNavigate } from "react-router-dom"
import { ChevronLeft } from "lucide-react"
import type { ReactNode } from "react"

interface BackHeaderProps {
  title?: string
  rightSlot?: ReactNode
  transparent?: boolean
}

export default function BackHeader({ title, rightSlot, transparent = false }: BackHeaderProps) {
  const navigate = useNavigate()
  return (
    <header
      className={
        "shrink-0 sticky top-0 z-30 flex items-center h-14 px-2 " +
        (transparent
          ? "bg-transparent"
          : "bg-carbon-950/95 backdrop-blur border-b border-ash-800")
      }
    >
      <button
        onClick={() => navigate(-1)}
        className="w-10 h-10 flex items-center justify-center text-ash-200 hover:text-ember-400 transition-colors"
        aria-label="返回"
      >
        <ChevronLeft size={24} strokeWidth={2.5} />
      </button>
      {title && (
        <h1 className="flex-1 font-display font-bold text-base text-ash-100 uppercase truncate px-1">
          {title}
        </h1>
      )}
      {!title && <div className="flex-1" />}
      <div className="flex items-center gap-1 pr-1">{rightSlot}</div>
    </header>
  )
}
