import { useEffect } from "react"
import { useAppStore } from "@/store/useAppStore"

/**
 * 主题管理 hook
 * 同步 store 中的 theme 到 body class
 */
export function useTheme() {
  const theme = useAppStore((s) => s.theme)
  const toggleTheme = useAppStore((s) => s.toggleTheme)

  useEffect(() => {
    if (theme === "light") {
      document.body.classList.add("light")
    } else {
      document.body.classList.remove("light")
    }
  }, [theme])

  return { theme, toggleTheme, isLight: theme === "light" }
}
