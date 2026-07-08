import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"
import type { User } from "@/types"
import SmartImage from "./SmartImage"

interface UserAvatarProps {
  user: User
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  to?: string
  ring?: boolean
}

const sizeMap = {
  xs: "w-5 h-5",
  sm: "w-6 h-6",
  md: "w-9 h-9",
  lg: "w-12 h-12",
  xl: "w-[72px] h-[72px]",
}

export default function UserAvatar({ user, size = "md", to, ring = false }: UserAvatarProps) {
  const inner = (
    <div className="relative shrink-0">
      <SmartImage
        src={user.avatar}
        alt={user.nickname}
        className={cn(
          "border border-ash-700 overflow-hidden rounded-full",
          sizeMap[size],
          ring && "ring-2 ring-ember-500 ring-offset-2 ring-offset-carbon-950",
        )}
        imgClassName="w-full h-full object-cover"
        loading="lazy"
      />
      {/* 创作者徽章：volt 星标 */}
      {user.isCreator && (
        <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-volt-400 flex items-center justify-center border border-carbon-950 rounded-full">
          <svg viewBox="0 0 24 24" className="w-2 h-2 text-carbon-950" fill="currentColor">
            <path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6L5.7 21l2.3-7.2-6-4.4h7.6z" />
          </svg>
        </span>
      )}
    </div>
  )

  if (to) {
    return (
      <Link to={to} className="inline-block">
        {inner}
      </Link>
    )
  }
  return inner
}
