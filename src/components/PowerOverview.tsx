import { Link } from "react-router-dom"
import { Zap, Shield, Wind, Crown, Heart, ChevronRight } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { calcTotalStats, STAT_LABEL } from "@/data/arenaShop"
import type { ActivityCounts, StatType } from "@/data/arenaShop"
import { cn } from "@/lib/utils"

// 段位定义:根据综合战力划分
const RANKS = [
  { min: 0, name: "青铜", en: "BRONZE", color: "text-ash-300", bar: "from-ash-500 to-ash-400", glow: "shadow-[0_0_20px_rgba(168,168,168,0.3)]", border: "border-ash-600" },
  { min: 100, name: "白银", en: "SILVER", color: "text-ash-100", bar: "from-ash-300 to-white", glow: "shadow-[0_0_20px_rgba(229,229,229,0.4)]", border: "border-ash-300" },
  { min: 250, name: "黄金", en: "GOLD", color: "text-yellow-300", bar: "from-yellow-600 to-yellow-300", glow: "shadow-[0_0_24px_rgba(250,204,21,0.45)]", border: "border-yellow-500" },
  { min: 500, name: "铂金", en: "PLATINUM", color: "text-volt-300", bar: "from-volt-600 to-volt-300", glow: "shadow-[0_0_24px_rgba(132,204,22,0.45)]", border: "border-volt-500" },
  { min: 800, name: "钻石", en: "DIAMOND", color: "text-cyan-300", bar: "from-cyan-600 to-cyan-300", glow: "shadow-[0_0_28px_rgba(34,211,238,0.5)]", border: "border-cyan-500" },
  { min: 1200, name: "王者", en: "KING", color: "text-ember-300", bar: "from-ember-600 to-ember-300", glow: "shadow-[0_0_32px_rgba(245,158,11,0.55)]", border: "border-ember-500" },
]

function getRank(power: number) {
  let r = RANKS[0]
  for (const rank of RANKS) {
    if (power >= rank.min) r = rank
  }
  return r
}

// 属性配置:图标/颜色/最大值
const STAT_CONFIG: Record<StatType, { icon: typeof Zap; color: string; bg: string; max: number }> = {
  atk: { icon: Zap, color: "text-ember-400", bg: "bg-ember-500", max: 100 },
  def: { icon: Shield, color: "text-volt-400", bg: "bg-volt-400", max: 100 },
  spd: { icon: Wind, color: "text-blue-400", bg: "bg-blue-500", max: 100 },
  crit: { icon: Crown, color: "text-yellow-400", bg: "bg-yellow-400", max: 100 },
  hp: { icon: Heart, color: "text-red-400", bg: "bg-red-500", max: 200 },
}

const STAT_ORDER: StatType[] = ["atk", "def", "spd", "crit", "hp"]

export default function PowerOverview() {
  const ownedShopItems = useAppStore((s) => s.ownedShopItems)
  const likedPosts = useAppStore((s) => s.likedPosts)
  const likedComments = useAppStore((s) => s.likedComments)
  const litComments = useAppStore((s) => s.litComments)
  const collectedPosts = useAppStore((s) => s.collectedPosts)
  const followedUsers = useAppStore((s) => s.followedUsers)
  const myPosts = useAppStore((s) => s.myPosts)
  const checkInDays = useAppStore((s) => s.checkInDays)
  const postVotes = useAppStore((s) => s.postVotes)
  const appliedTrials = useAppStore((s) => s.appliedTrials)

  const activityCounts: ActivityCounts = {
    posts: myPosts.length,
    trials: appliedTrials.length,
    collects: collectedPosts.length,
    follows: followedUsers.length,
    likes: likedPosts.length,
    votes: Object.keys(postVotes).length,
    litComments: litComments.length,
    comments: likedComments.length,
    checkInDays: checkInDays,
  }

  const totalStats = calcTotalStats(ownedShopItems, activityCounts)
  // 综合战力 = 四维 + 血量 + 经验/10
  const power =
    totalStats.atk +
    totalStats.def +
    totalStats.spd +
    totalStats.crit +
    totalStats.hp +
    Math.floor(totalStats.totalExp / 10)

  const rank = getRank(power)
  const nextRank = RANKS.find((r) => r.min > power)
  const progress = nextRank
    ? Math.min(100, ((power - rank.min) / (nextRank.min - rank.min)) * 100)
    : 100

  return (
    <div className="px-3 mt-2">
      <Link
        to="/arena/shop/record"
        className="block relative overflow-hidden rounded-2xl bg-carbon-900 p-3.5 active:scale-[0.99] transition-transform"
      >
        {/* 段位发光边框 */}
        <div className={cn("absolute inset-0 rounded-2xl border-2 pointer-events-none", rank.border, rank.glow)} />

        {/* 顶部:战力数值 + 段位徽章 */}
        <div className="relative flex items-start justify-between mb-3">
          <div>
            <div className="text-[10px] font-mono text-ash-400 tracking-widest uppercase mb-0.5">
              COMBAT POWER
            </div>
            <div className={cn("font-display font-black text-[40px] leading-none drop-shadow-lg", rank.color)}>
              {power.toLocaleString()}
            </div>
            <div className="text-[10px] text-ash-300 mt-1">综合战力</div>
          </div>
          {/* 段位徽章 */}
          <div className={cn(
            "px-2.5 py-1.5 rounded-lg border-2 bg-carbon-950/60 text-center",
            rank.border,
          )}>
            <div className={cn("text-[16px] font-display font-black leading-none", rank.color)}>
              {rank.name}
            </div>
            <div className="text-[8px] font-mono text-ash-400 tracking-widest mt-0.5">
              {rank.en}
            </div>
          </div>
        </div>

        {/* 段位进度条 */}
        <div className="relative mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-ash-300">
              {nextRank ? `距 ${nextRank.name} 还差 ${nextRank.min - power}` : "已达最高段位"}
            </span>
            <span className="text-[10px] font-mono text-ash-400">{Math.floor(progress)}%</span>
          </div>
          <div className="h-2 bg-carbon-800 rounded-full overflow-hidden">
            <div
              className={cn("h-full bg-gradient-to-r rounded-full transition-all duration-500", rank.bar)}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 五维属性 - 横向卡片 */}
        <div className="relative grid grid-cols-5 gap-1.5">
          {STAT_ORDER.map((key) => {
            const cfg = STAT_CONFIG[key]
            const val = totalStats[key]
            const pct = Math.min(100, (val / cfg.max) * 100)
            const Icon = cfg.icon
            return (
              <div key={key} className="bg-carbon-950/70 rounded-lg p-1.5 text-center">
                <div className="flex items-center justify-center gap-0.5 mb-1">
                  <Icon size={10} className={cfg.color} />
                  <span className="text-[9px] text-ash-300 font-bold">{STAT_LABEL[key]}</span>
                </div>
                <div className={cn("font-display font-black text-[16px] leading-none", cfg.color)}>
                  {val}
                </div>
                <div className="mt-1 h-1 bg-carbon-800 rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full transition-all duration-500", cfg.bg)}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* 底部:经验来源占比 */}
        <div className="relative mt-3 flex items-center gap-2">
          <span className="text-[9px] font-mono text-ash-400 shrink-0">EXP</span>
          <div className="flex-1 flex h-2 rounded-full overflow-hidden bg-carbon-800">
            <div
              className="bg-ember-500"
              style={{ width: `${totalStats.totalExp ? (totalStats.gearExp / totalStats.totalExp) * 100 : 0}%` }}
            />
            <div
              className="bg-volt-400"
              style={{ width: `${totalStats.totalExp ? (totalStats.activityExp / totalStats.totalExp) * 100 : 0}%` }}
            />
          </div>
          <div className="flex items-center gap-2 text-[9px] font-mono shrink-0">
            <span className="flex items-center gap-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-ember-500" />
              <span className="text-ember-400 font-bold">{totalStats.gearExp}</span>
            </span>
            <span className="flex items-center gap-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-volt-400" />
              <span className="text-volt-400 font-bold">{totalStats.activityExp}</span>
            </span>
          </div>
        </div>

        {/* 右下查看详情提示 */}
        <div className="relative mt-2 flex items-center justify-end gap-0.5 text-[9px] font-mono text-ash-500">
          查看详情 <ChevronRight size={11} />
        </div>
      </Link>
    </div>
  )
}
