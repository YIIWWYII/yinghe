import { ChevronRight, Crown, Zap, Flame, Sparkles, Trophy } from "lucide-react"
import { useState } from "react"
import { cn, fmt } from "@/lib/utils"
import type { User } from "@/types"
import { calcCreatorLevel, nextCreatorLevel, levelProgress } from "@/data/creatorLevels"

interface Props {
  user: User
  /** 累计发布数 */
  postsCount: number
}

// 等级图标
function levelIcon(accent: string) {
  if (accent === "volt") return Crown
  if (accent === "ember") return Flame
  return Zap
}

export default function CreatorLevelCard({ user, postsCount }: Props) {
  const [expanded, setExpanded] = useState(false)

  // 用 user 数据计算等级（likes字段作为获赞数）
  const current = calcCreatorLevel(user.followers, postsCount, user.likes)
  const next = nextCreatorLevel(current.level)
  const progress = levelProgress(current, next, user.followers, postsCount, user.likes)
  const Icon = levelIcon(current.accent)

  // 升级还需
  const needFollowers = next ? Math.max(0, next.reqFollowers - user.followers) : 0
  const needPosts = next ? Math.max(0, next.reqPosts - postsCount) : 0
  const needLikes = next ? Math.max(0, next.reqLikes - user.likes) : 0

  return (
    <div className={cn(
      "relative overflow-hidden rounded-xl border p-3 transition-all",
      current.accent === "volt"
        ? "border-volt-500/40 bg-gradient-to-br from-volt-950/30 via-carbon-900 to-carbon-950"
        : current.accent === "ember"
          ? "border-ember-500/40 bg-gradient-to-br from-ember-950/30 via-carbon-900 to-carbon-950"
          : "border-ash-700 bg-carbon-900",
    )}>
      <div className={cn(
        "absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl",
        current.accent === "volt" ? "bg-volt-500/10" : current.accent === "ember" ? "bg-ember-500/10" : "bg-ash-700/20",
      )} />

      {/* 头部：等级 + 图标 */}
      <div className="relative flex items-center gap-3">
        <div className={cn(
          "shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border text-2xl",
          current.accent === "volt" ? "bg-volt-500/15 border-volt-500/40" :
          current.accent === "ember" ? "bg-ember-500/15 border-ember-500/40" :
          "bg-carbon-800 border-ash-700",
        )}>
          {current.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <Icon
              size={13}
              className={current.accent === "volt" ? "text-volt-400" : current.accent === "ember" ? "text-ember-400" : "text-ash-400"}
            />
            <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-ash-500">Lv.{current.level} · {current.en}</span>
          </div>
          <div className={cn(
            "font-display font-bold text-[15px] mt-0.5",
            current.accent === "volt" ? "text-volt-300" : current.accent === "ember" ? "text-ember-300" : "text-ash-200",
          )}>
            {current.name}
          </div>
        </div>
        <button
          onClick={() => setExpanded((v) => !v)}
          className={cn(
            "shrink-0 text-[10px] font-mono font-bold px-2 py-1 rounded-lg border transition-all",
            expanded ? "bg-ember-500/15 border-ember-500/40 text-ember-400" : "border-ash-700 text-ash-400",
          )}
        >
          {expanded ? "收起" : "权益"}
        </button>
      </div>

      {/* 升级进度 */}
      {next ? (
        <div className="relative mt-2.5">
          <div className="flex justify-between text-[10px] font-mono mb-1">
            <span className="text-ash-400">距 <span className={cn("font-bold", next.accent === "volt" ? "text-volt-400" : "text-ember-400")}>{next.name}</span></span>
            <span className="text-ash-500">{progress}%</span>
          </div>
          <div className="h-1.5 bg-carbon-800 rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full transition-all duration-500",
                current.accent === "volt" ? "bg-gradient-to-r from-volt-500 to-volt-400" : "bg-gradient-to-r from-ember-500 to-ember-400",
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="relative mt-2.5 flex items-center gap-1.5 px-2 py-1 bg-volt-500/10 border border-volt-400/30 rounded-lg">
          <Trophy size={12} className="text-volt-400" />
          <span className="text-[11px] font-bold text-volt-400">已达最高等级 · 传奇创作者</span>
        </div>
      )}

      {/* 展开内容：升级条件 + 权益 */}
      {expanded && (
        <div className="relative mt-2.5 pt-2.5 border-t border-ash-800 space-y-2 animate-fade-in">
          {/* 升级条件 */}
          {next && (
            <div>
              <div className="text-[9px] font-mono font-bold text-ash-500 tracking-widest uppercase mb-1.5">UPGRADE REQUIREMENTS · 升级条件</div>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className="bg-carbon-800/60 rounded-lg py-1.5">
                  <div className={cn("text-[12px] font-bold font-mono", needFollowers === 0 ? "text-volt-400" : "text-ember-400")}>
                    {needFollowers === 0 ? "✓" : `+${fmt(needFollowers)}`}
                  </div>
                  <div className="text-[8px] font-mono text-ash-500 uppercase tracking-wider mt-0.5">粉丝</div>
                </div>
                <div className="bg-carbon-800/60 rounded-lg py-1.5">
                  <div className={cn("text-[12px] font-bold font-mono", needPosts === 0 ? "text-volt-400" : "text-ember-400")}>
                    {needPosts === 0 ? "✓" : `+${needPosts}`}
                  </div>
                  <div className="text-[8px] font-mono text-ash-500 uppercase tracking-wider mt-0.5">发布</div>
                </div>
                <div className="bg-carbon-800/60 rounded-lg py-1.5">
                  <div className={cn("text-[12px] font-bold font-mono", needLikes === 0 ? "text-volt-400" : "text-ember-400")}>
                    {needLikes === 0 ? "✓" : `+${fmt(needLikes)}`}
                  </div>
                  <div className="text-[8px] font-mono text-ash-500 uppercase tracking-wider mt-0.5">获赞</div>
                </div>
              </div>
            </div>
          )}

          {/* 当前等级权益 */}
          <div>
            <div className="text-[9px] font-mono font-bold text-ash-500 tracking-widest uppercase mb-1.5">CURRENT PERKS · 当前权益</div>
            <div className="flex flex-wrap gap-1">
              {current.perks.map((p) => (
                <span
                  key={p}
                  className={cn(
                    "inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded border",
                    current.accent === "volt" ? "bg-volt-500/10 border-volt-500/30 text-volt-300" :
                    current.accent === "ember" ? "bg-ember-500/10 border-ember-500/30 text-ember-300" :
                    "bg-carbon-800 border-ash-700 text-ash-300",
                  )}
                >
                  <Sparkles size={9} /> {p}
                </span>
              ))}
            </div>
          </div>

          {/* 下一等级权益预览 */}
          {next && (
            <div>
              <div className="text-[9px] font-mono font-bold text-ash-500 tracking-widest uppercase mb-1.5">NEXT PERKS · 下级解锁</div>
              <div className="flex flex-wrap gap-1 opacity-60">
                {next.perks.map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded border border-ash-700 text-ash-400"
                  >
                    <ChevronRight size={9} /> {p}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
