import { useState } from "react"
import { Link } from "react-router-dom"
import { Swords, Flame, Calendar, ChevronLeft, Users, Store } from "lucide-react"
import TabBar from "@/components/TabBar"
import ArenaStage from "@/components/ArenaStage"
import BattleCard from "@/components/BattleCard"
import PixelAvatarEditor from "@/components/PixelAvatarEditor"
import PowerOverview from "@/components/PowerOverview"
import { ARENA_ZONES, ARENA_ISLANDS, getBattlesByZone } from "@/data/arena"
import { cn } from "@/lib/utils"

export default function Arena() {
  const [activeZone, setActiveZone] = useState(ARENA_ZONES[0].id)
  const [avatarEditorOpen, setAvatarEditorOpen] = useState(false)

  const currentZone = ARENA_ZONES.find((z) => z.id === activeZone) ?? ARENA_ZONES[0]
  const zoneBattles = getBattlesByZone(activeZone)
  const onlineCount = 2341

  return (
    <div className="flex flex-col h-full bg-carbon-950">
      {/* 顶部返回栏 */}
      <header className="shrink-0 sticky top-0 z-30 flex items-center h-12 px-2 bg-carbon-950/95 backdrop-blur border-b border-ash-800">
        <button
          onClick={() => window.history.back()}
          className="w-9 h-9 flex items-center justify-center text-ash-200 hover:text-ember-400 transition-colors"
          aria-label="返回"
        >
          <ChevronLeft size={22} strokeWidth={2.5} />
        </button>
        <div className="flex-1 flex items-center justify-center gap-1.5">
          <Swords size={15} className="text-ember-400" />
          <span className="font-display font-bold text-[15px] text-ash-100 uppercase">硬核斗技场</span>
          <span className="text-[9px] font-mono font-bold text-ember-400 tracking-widest uppercase bg-ember-500/15 border border-ember-500/30 px-1 py-px rounded">ARENA</span>
        </div>
        <div className="w-9" />
      </header>

      {/* 主体:左主内容 + 右店铺侧边栏 */}
      <div className="flex-1 flex min-h-0">
        {/* ===== 左:主内容区(场景+战斗+捏脸) ===== */}
        <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
          {/* 沉浸式场景区 */}
          <div className="relative px-3 pt-3 pb-2">
            <div className="relative overflow-hidden rounded-2xl border border-ember-500/30 bg-gradient-to-b from-ember-950/40 via-carbon-900 to-carbon-950 p-2">
              <div className="flex items-center justify-between mb-1 px-1">
                <div className="flex items-center gap-1 px-1.5 py-0.5 bg-carbon-950/80 border border-ember-500/30 rounded-full">
                  <span className="w-1.5 h-1.5 bg-volt-400 rounded-full animate-pulse" />
                  <Users size={9} className="text-volt-400" />
                  <span className="text-[9px] font-mono font-bold text-ash-100">2,341 在线观战</span>
                </div>
                <span className="text-[9px] font-mono text-ash-500 tracking-widest uppercase">SCENE · 沉浸场景</span>
              </div>

              <ArenaStage
                activeZone={activeZone}
                onSelectZone={setActiveZone}
                onlineCount={onlineCount}
                mode="scene"
                onEditAvatar={() => setAvatarEditorOpen(true)}
              />

              <p className="mt-1 text-center text-[10px] text-ash-500">
                小人正在场景中活动 · 点分区查看战斗 · 点你的小人捏脸
              </p>
            </div>
          </div>

          {/* 战斗力总览 */}
          <PowerOverview />

          {/* 当前分区信息条 */}
          <div className="px-3 mt-1">
            <div className="flex items-center justify-between px-3 py-2 surface rounded-xl">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-9 h-9 flex items-center justify-center rounded-lg border",
                  currentZone.accent === "ember"
                    ? "bg-ember-500/15 border-ember-500/40"
                    : "bg-volt-500/15 border-volt-400/40",
                )}>
                  <Swords size={16} className={currentZone.accent === "ember" ? "text-ember-400" : "text-volt-400"} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[14px] font-bold text-ash-100">{currentZone.name}</span>
                    <span className="text-[9px] font-mono text-ash-500 tracking-wider">{currentZone.en}</span>
                  </div>
                  <div className="text-[9px] font-mono text-ash-500">
                    {currentZone.battleType === "post" ? "帖子对决 · 点赞=投票" : "博主对决 · 关注=投票"}
                  </div>
                </div>
              </div>
              <div className={cn(
                "flex items-center gap-1 px-2 py-1 rounded-lg border",
                zoneBattles[0]?.daysLeft <= 3
                  ? "bg-ember-500/15 border-ember-500/40"
                  : "bg-carbon-800 border-ash-700",
              )}>
                <Calendar size={11} className={zoneBattles[0]?.daysLeft <= 3 ? "text-ember-400" : "text-ash-400"} />
                <span className={cn(
                  "text-[11px] font-mono font-bold",
                  zoneBattles[0]?.daysLeft <= 3 ? "text-ember-400" : "text-ash-300",
                )}>
                  剩 {zoneBattles[0]?.daysLeft ?? 0} 天
                </span>
              </div>
            </div>
          </div>

          {/* 当前分区战斗列表 */}
          <div className="px-3 mt-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Flame size={12} className={currentZone.accent === "ember" ? "text-ember-400" : "text-volt-400"} />
              <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">
                ONGOING BATTLES · {zoneBattles.length} 场战斗
              </span>
              <div className="flex-1 h-px bg-ash-800" />
            </div>
            <div className="space-y-2">
              {zoneBattles.map((b, i) => (
                <Link key={b.id} to={`/arena/${b.id}`} className="block">
                  <BattleCard battle={b} zone={currentZone} index={i} />
                </Link>
              ))}
            </div>
          </div>

          {/* 捏小人快捷入口 */}
          <div className="px-3 mt-3 pb-4">
            <button
              onClick={() => setAvatarEditorOpen(true)}
              className="w-full flex items-center gap-3 p-3 rounded-xl border border-ember-500/30 bg-gradient-to-r from-ember-950/40 to-carbon-900 hover:border-ember-500/50 transition-all active:scale-[0.99]"
            >
              <div className="text-2xl">🧍</div>
              <div className="flex-1 text-left">
                <div className="text-[13px] font-bold text-ash-100">捏个硬核小人</div>
                <div className="text-[10px] font-mono text-ash-500">设计完直接投放斗技场场景</div>
              </div>
              <span className="px-2 py-0.5 bg-ember-500 text-white rounded text-[10px] font-mono font-bold uppercase">GO</span>
            </button>
          </div>
        </div>

        {/* ===== 右:店铺侧边栏(常驻,店铺再多也不用下拉) ===== */}
        <aside className="shrink-0 w-[56px] border-l border-ash-800 bg-carbon-900/70 backdrop-blur flex flex-col">
          {/* 街标识 */}
          <div className="shrink-0 py-1.5 text-center border-b border-ash-800 flex flex-col items-center gap-0.5">
            <Store size={11} className="text-volt-400" />
            <span className="text-[8px] font-mono font-bold text-ash-500 tracking-widest uppercase">街</span>
          </div>

          {/* 店铺列表(竖向滚动,店铺多时不撑开页面) */}
          <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar px-1 py-2">
            <div className="flex flex-col gap-1.5">
              {ARENA_ISLANDS.map((shop, i) => (
                <Link
                  key={shop.id}
                  to={shop.link}
                  className={cn(
                    "group relative flex flex-col items-center gap-0.5 py-2 rounded-lg border transition-all active:scale-95 animate-stagger-in",
                    shop.accent === "ember"
                      ? "border-ember-500/30 hover:border-ember-500/80 hover:bg-ember-500/10 hover:shadow-glow"
                      : "border-volt-500/30 hover:border-volt-500/80 hover:bg-volt-500/10 hover:shadow-glow",
                  )}
                  style={{ animationDelay: `${i * 40}ms` }}
                  title={`${shop.name} · ${shop.desc}`}
                >
                  <span className="text-xl leading-none group-hover:scale-110 transition-transform">
                    {shop.emoji}
                  </span>
                  <span className={cn(
                    "text-[8px] font-mono font-bold tracking-wider",
                    shop.accent === "ember" ? "text-ember-400" : "text-volt-400",
                  )}>
                    {shop.en}
                  </span>
                  <span className="text-[7px] text-ash-500 leading-none">{shop.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* 底部提示 */}
          <div className="shrink-0 py-1.5 text-center border-t border-ash-800">
            <span className="text-[7px] font-mono text-ash-600 tracking-wider">→ 逛店</span>
          </div>
        </aside>
      </div>

      <TabBar />
      <PixelAvatarEditor open={avatarEditorOpen} onClose={() => setAvatarEditorOpen(false)} />
    </div>
  )
}
