import { Link } from "react-router-dom"
import { Calendar, Swords, Heart, UserPlus, Check } from "lucide-react"
import type { Battle, ArenaZone } from "@/types"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { cn, fmt } from "@/lib/utils"
import SmartImage from "./SmartImage"

interface BattleCardProps {
  battle: Battle
  zone: ArenaZone
  index: number
}

export default function BattleCard({ battle, zone, index }: BattleCardProps) {
  const isPost = zone.battleType === "post"
  const accentColor = zone.accent === "ember" ? "ember" : "volt"

  // 投票状态:帖子用 likedPosts,博主用 followedUsers
  const likedA = useAppStore((s) => (isPost ? s.likedPosts.includes(battle.sideA.refId) : s.followedUsers.includes(battle.sideA.refId)))
  const likedB = useAppStore((s) => (isPost ? s.likedPosts.includes(battle.sideB.refId) : s.followedUsers.includes(battle.sideB.refId)))
  const toggleLike = useAppStore((s) => s.toggleLike)
  const toggleFollow = useAppStore((s) => s.toggleFollow)
  const toast = useToast((s) => s.show)

  // 实时票数:基础票 + 本地点赞
  const votesA = battle.sideA.baseVotes + (likedA ? 1 : 0)
  const votesB = battle.sideB.baseVotes + (likedB ? 1 : 0)
  const total = votesA + votesB
  const pctA = total > 0 ? (votesA / total) * 100 : 50
  const leader = votesA > votesB ? "A" : votesB > votesA ? "B" : "tie"

  const handleVote = (side: "A" | "B") => {
    if (isPost) {
      const refId = side === "A" ? battle.sideA.refId : battle.sideB.refId
      toggleLike(refId)
      const liked = side === "A" ? likedA : likedB
      toast(liked ? "已撤销投票" : `投票成功!给 ${side === "A" ? battle.sideA.name : battle.sideB.name} 加一票`, liked ? "info" : "success")
    } else {
      const refId = side === "A" ? battle.sideA.refId : battle.sideB.refId
      toggleFollow(refId)
      const followed = side === "A" ? likedA : likedB
      toast(followed ? "已取消支持" : `已支持 ${side === "A" ? battle.sideA.name : battle.sideB.name}!`, followed ? "info" : "success")
    }
  }

  return (
    <div
      className="relative overflow-hidden surface rounded-xl animate-stagger-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* 分区色条 */}
      <div className={cn("h-0.5 w-full", accentColor === "ember" ? "bg-ember-500" : "bg-volt-400")} />

      <div className="p-2.5">
        {/* 头部:战斗标题 + 倒计时 */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1 mb-0.5">
              <Swords size={11} className={accentColor === "ember" ? "text-ember-400" : "text-volt-400"} />
              <span className="text-[9px] font-mono font-bold text-ash-500 tracking-widest uppercase">BATTLE #{index + 1}</span>
            </div>
            <h3 className="text-[12px] font-bold text-ash-100 leading-snug line-clamp-2">{battle.title}</h3>
          </div>
          <div className={cn(
            "shrink-0 flex flex-col items-center px-1.5 py-1 rounded-lg border",
            battle.daysLeft <= 3
              ? "bg-ember-500/15 border-ember-500/40"
              : "bg-carbon-800 border-ash-700",
          )}>
            <Calendar size={10} className={battle.daysLeft <= 3 ? "text-ember-400" : "text-ash-400"} />
            <span className={cn("text-[10px] font-mono font-bold mt-0.5", battle.daysLeft <= 3 ? "text-ember-400" : "text-ash-300")}>
              {battle.daysLeft}d
            </span>
          </div>
        </div>

        {/* A vs B 双方 */}
        <div className="flex items-center gap-1.5">
          {/* A 方 */}
          <SidePanel
            side="A"
            battle={battle}
            isLeader={leader === "A"}
            liked={likedA}
            isPost={isPost}
            accentColor={accentColor}
            onVote={() => handleVote("A")}
          />

          {/* VS */}
          <div className="shrink-0 flex flex-col items-center">
            <div className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center font-display font-black text-[10px] border-2",
              accentColor === "ember"
                ? "bg-ember-500/15 border-ember-500 text-ember-400"
                : "bg-volt-500/15 border-volt-400 text-volt-400",
            )}>
              VS
            </div>
          </div>

          {/* B 方 */}
          <SidePanel
            side="B"
            battle={battle}
            isLeader={leader === "B"}
            liked={likedB}
            isPost={isPost}
            accentColor={accentColor}
            onVote={() => handleVote("B")}
          />
        </div>

        {/* 票数进度条(整体) */}
        <div className="mt-2.5">
          <div className="flex items-center justify-between text-[9px] font-mono mb-1">
            <span className={cn("font-bold", likedA ? (accentColor === "ember" ? "text-ember-400" : "text-volt-400") : "text-ash-400")}>
              {fmt(votesA)} 票 · {pctA.toFixed(0)}%
            </span>
            <span className="text-ash-500">总票数 {fmt(total)}</span>
            <span className={cn("font-bold", likedB ? (accentColor === "ember" ? "text-ember-400" : "text-volt-400") : "text-ash-400")}>
              {(100 - pctA).toFixed(0)}% · {fmt(votesB)} 票
            </span>
          </div>
          <div className="relative h-2.5 rounded-full overflow-hidden bg-carbon-800 flex">
            <div
              className={cn("h-full transition-all duration-500", accentColor === "ember" ? "bg-gradient-to-r from-ember-500 to-ember-400" : "bg-gradient-to-r from-volt-500 to-volt-400")}
              style={{ width: `${pctA}%` }}
            />
            <div
              className={cn("h-full transition-all duration-500", accentColor === "ember" ? "bg-gradient-to-l from-ember-700 to-ember-800" : "bg-gradient-to-l from-volt-700 to-volt-800")}
              style={{ width: `${100 - pctA}%` }}
            />
          </div>
        </div>

        {/* 投票提示 */}
        <div className="mt-2 text-center">
          <p className="text-[9px] font-mono text-ash-500 tracking-wider">
            {isPost ? "💡 进入帖子点赞 = 给该方投票" : "💡 关注博主 = 给该方投票"}
          </p>
        </div>
      </div>
    </div>
  )
}

// 单方面板
function SidePanel({
  side,
  battle,
  isLeader,
  liked,
  isPost,
  accentColor,
  onVote,
}: {
  side: "A" | "B"
  battle: Battle
  isLeader: boolean
  liked: boolean
  isPost: boolean
  accentColor: string
  onVote: () => void
}) {
  const data = side === "A" ? battle.sideA : battle.sideB
  return (
    <div className={cn(
      "flex-1 min-w-0 rounded-lg border p-1.5 transition-all",
      isLeader
        ? accentColor === "ember" ? "bg-ember-500/10 border-ember-500/40" : "bg-volt-500/10 border-volt-400/40"
        : "bg-carbon-800/60 border-ash-700",
    )}>
      <Link to={data.link} className="block">
        <div className="relative aspect-square rounded-md overflow-hidden bg-carbon-800 mb-1">
          <SmartImage
            src={data.cover}
            alt={data.name}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
          />
          {isLeader && (
            <div className={cn(
              "absolute top-0.5 left-0.5 px-1 py-px rounded text-[7px] font-mono font-bold",
              accentColor === "ember" ? "bg-ember-500 text-white" : "bg-volt-400 text-carbon-950",
            )}>
              LEAD
            </div>
          )}
          <div className={cn(
            "absolute bottom-0.5 right-0.5 px-1 py-px rounded text-[7px] font-mono font-bold",
            side === "A" ? "bg-carbon-950/80 text-ember-400" : "bg-carbon-950/80 text-volt-400",
          )}>
            {side}
          </div>
        </div>
      </Link>
      <Link to={data.link} className="block">
        <div className="text-[10px] font-bold text-ash-100 truncate leading-tight">{data.name}</div>
        <div className="text-[8px] font-mono text-ash-500 truncate leading-tight">{data.subtitle}</div>
      </Link>
      {/* 投票按钮 */}
      <button
        onClick={onVote}
        className={cn(
          "mt-1 w-full py-1 rounded text-[9px] font-bold uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-0.5",
          liked
            ? accentColor === "ember"
              ? "bg-ember-500 text-white shadow-glow"
              : "bg-volt-400 text-carbon-950 shadow-glow"
            : "bg-carbon-900 text-ash-300 border border-ash-700 hover:border-ember-500/50",
        )}
      >
        {liked ? (
          <><Check size={9} strokeWidth={3} /> 已投</>
        ) : isPost ? (
          <><Heart size={9} /> 投{side}</>
        ) : (
          <><UserPlus size={9} /> 支持</>
        )}
      </button>
    </div>
  )
}
