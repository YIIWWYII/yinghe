import { Check, X, Info, Heart, Bookmark } from "lucide-react"
import { useToast, type ToastType } from "@/store/useToast"
import { cn } from "@/lib/utils"

const typeConfig: Record<ToastType, { icon: typeof Check; color: string }> = {
  success: { icon: Check, color: "text-ember-400" },
  error: { icon: X, color: "text-ember-500" },
  info: { icon: Info, color: "text-ember-400" },
  like: { icon: Heart, color: "text-ember-400" },
  collect: { icon: Bookmark, color: "text-volt-300" },
}

export default function Toast() {
  const toasts = useToast((s) => s.toasts)
  const remove = useToast((s) => s.remove)

  if (toasts.length === 0) return null
  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 pointer-events-none w-full max-w-[320px] px-4">
      {toasts.map((t) => {
        const config = typeConfig[t.type]
        const Icon = config.icon
        return (
          <div
            key={t.id}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 bg-carbon-900 border border-ash-700 shadow-card pointer-events-auto animate-slide-up rounded-xl"
          >
            <Icon
              size={16}
              strokeWidth={2.6}
              className={cn("shrink-0", config.color)}
              fill={t.type === "like" ? "currentColor" : "none"}
            />
            <span className="text-[13px] font-bold text-ash-100 flex-1">{t.message}</span>
          </div>
        )
      })}
    </div>
  )
}
