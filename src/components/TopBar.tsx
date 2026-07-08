import { useNavigate } from "react-router-dom"
import { Search, Bell } from "lucide-react"
import Logo from "./Logo"
import ThemeToggle from "./ThemeToggle"

interface TopBarProps {
  showLogo?: boolean
  title?: string
  rightSlot?: React.ReactNode
  onBack?: () => void
}

export default function TopBar({ showLogo = true, title, rightSlot }: TopBarProps) {
  const navigate = useNavigate()
  return (
    <header className="shrink-0 sticky top-0 z-30 bg-carbon-950/95 backdrop-blur border-b border-ash-800">
      <div className="h-14 px-4 flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          {showLogo ? <Logo size="sm" /> : null}
          {title && (
            <h1 className="font-display font-bold text-lg tracking-wide text-ash-100 uppercase truncate">
              {title}
            </h1>
          )}
        </div>
        <div className="flex items-center gap-2">
          {rightSlot}
          <ThemeToggle />
          <button
            onClick={() => navigate("/search")}
            className="w-9 h-9 flex items-center justify-center text-ash-300 hover:text-ember-400 transition-colors"
            aria-label="搜索"
          >
            <Search size={20} strokeWidth={2} />
          </button>
          <button
            onClick={() => navigate("/messages")}
            className="relative w-9 h-9 flex items-center justify-center text-ash-300 hover:text-ember-400 transition-colors active:scale-95"
            aria-label="消息"
          >
            <Bell size={20} strokeWidth={2} />
            {/* 通知角标：ember 底白字 */}
            <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-1 bg-ember-500 text-white text-[9px] font-mono font-bold flex items-center justify-center rounded-full animate-pulse">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
