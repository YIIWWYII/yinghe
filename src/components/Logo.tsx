import { Link } from "react-router-dom"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  withText?: boolean
}

export default function Logo({ size = "md", withText = true }: LogoProps) {
  const sizes = {
    sm: { mark: "w-6 h-6 text-base", text: "text-base", sub: "text-[8px]" },
    md: { mark: "w-9 h-9 text-xl", text: "text-xl", sub: "text-[9px]" },
    lg: { mark: "w-16 h-16 text-4xl", text: "text-3xl", sub: "text-xs" },
  }
  const s = sizes[size]

  return (
    <Link to="/" className="flex items-center gap-2 group select-none">
      {/* 标记：ember 渐变方块 + 白色 Y + 辉光 */}
      <div className="relative">
        <div className="relative flex items-center justify-center bg-gradient-to-br from-ember-400 to-ember-600 rounded-lg shadow-glow group-hover:shadow-glow transition-shadow">
          <span className={`font-display font-bold text-white leading-none ${s.mark}`}>
            Y
          </span>
        </div>
      </div>
      {withText && (
        <div className="leading-none">
          <div className={`font-display font-bold tracking-wider text-ash-100 uppercase ${s.text}`}>
            YINGHE
          </div>
          <div className={`font-mono text-ash-400 tracking-[0.3em] ${s.sub} mt-0.5`}>
            硬核 · 不将就
          </div>
        </div>
      )}
    </Link>
  )
}
