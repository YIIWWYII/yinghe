import { Sun, Moon } from "lucide-react"
import { useTheme } from "@/hooks/useTheme"
import { cn } from "@/lib/utils"

interface ThemeToggleProps {
  className?: string
}

/**
 * 主题切换按钮
 * 深色/浅色模式切换，状态持久化到 localStorage
 */
export default function ThemeToggle({ className }: ThemeToggleProps) {
  const { isLight, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "w-9 h-9 flex items-center justify-center text-ash-300 hover:text-ember-400 transition-colors",
        className,
      )}
      aria-label={isLight ? "切换到深色模式" : "切换到浅色模式"}
    >
      {isLight ? (
        <Moon size={18} strokeWidth={2} />
      ) : (
        <Sun size={18} strokeWidth={2} />
      )}
    </button>
  )
}
