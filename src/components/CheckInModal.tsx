import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { X, Flame, Check, Gift, Sparkles, Droplet, Trophy, Target, ChevronRight } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { cn } from "@/lib/utils"

interface CheckInModalProps {
  open: boolean
  onClose: () => void
}

// 7 天签到格子的奖励配置
const dayRewards = [5, 7, 9, 11, 13, 15, 30]
const weekDays = ["一", "二", "三", "四", "五", "六", "日"]

// 养成目标（星愿森林式）
const GOALS = [
  { id: "keyboard", name: "客制化键盘", icon: "⌨️", totalLevel: 15, reward: "Keychron Q1 Pro" },
  { id: "sneaker", name: "限量球鞋", icon: "👟", totalLevel: 15, reward: "AJ1 Lost & Found" },
  { id: "watch", name: "机械腕表", icon: "⌚", totalLevel: 15, reward: "精工 Prospex" },
  { id: "whisky", name: "单一麦芽", icon: "🥃", totalLevel: 15, reward: "阿贝 10 年" },
]

// 养成等级对应的视觉（树苗→小树→大树→果实）
function growthStage(level: number) {
  if (level === 0) return { emoji: "🌱", name: "种子", desc: "刚埋下的硬核种子" }
  if (level < 5) return { emoji: "🌿", name: "幼苗", desc: "冒出新芽" }
  if (level < 10) return { emoji: "🌳", name: "成长", desc: "茁壮成长中" }
  if (level < 15) return { emoji: "🎄", name: "茂盛", desc: "即将结果" }
  return { emoji: "🏆", name: "成熟", desc: "可兑换奖品！" }
}

export default function CheckInModal({ open, onClose }: CheckInModalProps) {
  const navigate = useNavigate()
  const checkInDays = useAppStore((s) => s.checkInDays)
  const points = useAppStore((s) => s.points)
  const canCheckIn = useAppStore((s) => s.canCheckIn)
  const checkIn = useAppStore((s) => s.checkIn)
  const toast = useToast((s) => s.show)

  const [reward, setReward] = useState<number | null>(null)
  const [selectedGoal, setSelectedGoal] = useState(GOALS[0])
  const [showGoals, setShowGoals] = useState(false)

  if (!open) return null

  const signedCount = checkInDays
  const todaySigned = !canCheckIn()
  // 养成等级 = 累计签到天数映射（每签一天+1级，满15级可兑奖）
  const growthLevel = Math.min(15, signedCount % 15)
  const stage = growthStage(growthLevel)
  const growthProgress = (growthLevel / 15) * 100

  const handleCheckIn = () => {
    const result = checkIn()
    if (result) {
      setReward(result.reward)
      toast(`签到成功！+${result.reward} 积分，养成+1级`, "success")
    } else {
      toast("今日已签到", "info")
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm bg-carbon-900 border border-ash-700 rounded-t-2xl sm:rounded-2xl shadow-glow animate-slide-up overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部装饰光带 */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ember-500/20 to-transparent pointer-events-none" />

        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-ash-400 hover:text-ash-100 transition-colors z-10"
        >
          <X size={18} />
        </button>

        <div className="relative p-5 overflow-y-auto no-scrollbar thin-scrollbar">
          {/* 标题 */}
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-ember-500/15 border border-ember-500/30 rounded-full">
              <Flame size={12} className="text-ember-400" />
              <span className="text-[10px] font-mono font-bold text-ember-400 tracking-widest uppercase">DAILY CHECK-IN</span>
            </div>
            <h2 className="mt-2 font-display font-bold text-xl text-ash-100">每日签到 · 硬核养成</h2>
            <p className="mt-0.5 text-[11px] text-ash-400">连续签到，养成升级，兑换硬核装备</p>
          </div>

          {/* 养成卡片 - 星愿森林式 */}
          <div className="mt-3 relative overflow-hidden rounded-xl border border-ember-500/30 bg-gradient-to-br from-ember-950/40 via-carbon-900 to-carbon-950 p-3">
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-ember-500/10 rounded-full blur-2xl" />
            <div className="relative flex items-center gap-3">
              {/* 养成图标 */}
              <div className="shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-carbon-950/60 border border-ember-500/30 text-3xl">
                {stage.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-bold text-ash-100">{selectedGoal.name}</span>
                  <button
                    onClick={() => setShowGoals((v) => !v)}
                    className="text-[10px] font-mono text-ember-400 hover:underline"
                  >
                    切换
                  </button>
                </div>
                <div className="text-[10px] font-mono text-ash-400 tracking-wider">
                  Lv.{growthLevel}/15 · {stage.name} · {stage.desc}
                </div>
                {/* 养成进度条 */}
                <div className="mt-1.5 h-1.5 bg-carbon-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-ember-500 to-volt-400 transition-all duration-500"
                    style={{ width: `${growthProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 目标切换面板 */}
            {showGoals && (
              <div className="mt-2.5 pt-2.5 border-t border-ember-500/20 grid grid-cols-2 gap-1.5 animate-fade-in">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => { setSelectedGoal(g); setShowGoals(false) }}
                    className={cn(
                      "flex items-center gap-1.5 px-2 py-1.5 rounded-lg border text-left transition-all",
                      selectedGoal.id === g.id
                        ? "bg-ember-500/15 border-ember-500/50"
                        : "bg-carbon-800/60 border-ash-700 hover:border-ember-500/30",
                    )}
                  >
                    <span className="text-base">{g.icon}</span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-ash-100 truncate">{g.name}</div>
                      <div className="text-[8px] font-mono text-ash-500">→ {g.reward}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* 满15级兑换提示 */}
            {growthLevel >= 15 && (
              <button
                onClick={() => {
                  onClose()
                  navigate("/shop")
                }}
                className="mt-2 w-full flex items-center gap-1.5 px-2 py-1.5 bg-volt-500/15 border border-volt-400/40 rounded-lg animate-pop hover:bg-volt-500/25 transition-colors"
              >
                <Trophy size={13} className="text-volt-400" />
                <span className="text-[11px] font-bold text-volt-400 flex-1 text-left">养成完成！可兑换 {selectedGoal.reward}</span>
                <ChevronRight size={13} className="text-volt-400" />
              </button>
            )}
          </div>

          {/* 积分 + 连签 */}
          <div className="mt-3 flex items-center justify-center gap-4">
            <div className="text-center">
              <div className="font-display font-bold text-lg text-ember-400">{points}</div>
              <div className="text-[9px] font-mono text-ash-500 tracking-wider uppercase">积分</div>
            </div>
            <div className="w-px h-8 bg-ash-700" />
            <div className="text-center">
              <div className="font-display font-bold text-lg text-volt-400">{signedCount}</div>
              <div className="text-[9px] font-mono text-ash-500 tracking-wider uppercase">连签</div>
            </div>
            <div className="w-px h-8 bg-ash-700" />
            <div className="text-center">
              <div className="font-display font-bold text-lg text-ember-300">Lv.{growthLevel}</div>
              <div className="text-[9px] font-mono text-ash-500 tracking-wider uppercase">养成</div>
            </div>
          </div>

          {/* 7 天格子 */}
          <div className="mt-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Target size={11} className="text-ember-400" />
              <span className="text-[10px] font-mono font-bold text-ash-400 tracking-widest uppercase">7 Day Cycle</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {dayRewards.map((r, i) => {
                const dayIndex = i
                const signed = dayIndex < signedCount
                const isToday = dayIndex === signedCount
                const todayDone = isToday && todaySigned
                return (
                  <div
                    key={i}
                    className={cn(
                      "relative flex flex-col items-center justify-center aspect-square rounded-lg border transition-all",
                      signed || todayDone
                        ? "bg-ember-500/15 border-ember-500/50"
                        : isToday
                          ? "bg-volt-500/10 border-volt-400/60 animate-pulse"
                          : "bg-carbon-800 border-ash-700",
                    )}
                  >
                    <span className={cn(
                      "text-[10px] font-mono",
                      signed || todayDone ? "text-ember-300" : isToday ? "text-volt-400" : "text-ash-500",
                    )}>
                      {weekDays[i]}
                    </span>
                    {signed || todayDone ? (
                      <Check size={12} className="text-ember-400 mt-0.5" strokeWidth={3} />
                    ) : (
                      <span className={cn(
                        "text-[9px] font-mono font-bold mt-0.5",
                        isToday ? "text-volt-400" : "text-ash-500",
                      )}>
                        +{r}
                      </span>
                    )}
                    {isToday && !todayDone && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-volt-400 rounded-full animate-pulse" />
                    )}
                    {i === 6 && !signed && !todayDone && (
                      <Gift size={9} className="absolute -top-1 -left-1 text-ember-400" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* 签到按钮 */}
          <button
            onClick={handleCheckIn}
            disabled={todaySigned}
            className={cn(
              "mt-4 w-full py-3 rounded-xl font-bold uppercase tracking-wider text-[13px] transition-all flex items-center justify-center gap-2",
              todaySigned
                ? "bg-carbon-800 text-ash-500 cursor-not-allowed"
                : "bg-gradient-to-r from-ember-400 to-ember-600 text-white shadow-glow active:scale-95 hover:shadow-glow",
            )}
          >
            {todaySigned ? (
              <><Check size={15} /> 今日已签到</>
            ) : (
              <><Droplet size={15} /> 浇水签到 +{dayRewards[signedCount % 7] ?? 5} 积分</>
            )}
          </button>

          {/* 签到成功奖励动画 */}
          {reward !== null && (
            <div className="mt-3 text-center animate-pop">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-volt-500/15 border border-volt-400/40 rounded-full">
                <Sparkles size={13} className="text-volt-400" />
                <span className="text-[12px] font-bold text-volt-400">+{reward} 积分 · 养成+1级</span>
              </div>
            </div>
          )}

          {/* 规则提示 */}
          <div className="mt-3 text-center">
            <p className="text-[10px] font-mono text-ash-600 tracking-wider">
              连签7天得30积分 · 累计15级兑换装备 · 断签重计
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
