import { useState } from "react"
import { Link } from "react-router-dom"
import { CheckCircle2, Coins, Flame } from "lucide-react"
import BackHeader from "@/components/BackHeader"
import TabBar from "@/components/TabBar"
import SmartImage from "@/components/SmartImage"
import Empty from "@/components/Empty"
import { TRIALS } from "@/data/trials"
import type { Trial } from "@/data/trials"
import { CATEGORY_MAP } from "@/data/categories"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { cn, fmt } from "@/lib/utils"

type FilterTab = "all" | "open" | "closing"

export default function Trials() {
  const [tab, setTab] = useState<FilterTab>("all")
  const points = useAppStore((s) => s.points)
  const hasApplied = useAppStore((s) => s.hasAppliedTrial)
  const applyTrial = useAppStore((s) => s.applyTrial)
  const toast = useToast((s) => s.show)

  const list = TRIALS.filter((t) => {
    if (tab === "all") return true
    return t.status === tab
  })

  const handleApply = (t: Trial) => {
    if (hasApplied(t.id)) {
      toast("已申请过该众测", "info")
      return
    }
    if (points < t.cost) {
      toast(`积分不足，还需 ${t.cost - points} 积分`, "error")
      return
    }
    const ok = applyTrial(t.id, t.cost)
    if (ok) {
      toast(`申请成功！消耗 ${t.cost} 积分`, "success")
    } else {
      toast("申请失败", "error")
    }
  }

  return (
    <div className="flex flex-col h-full bg-carbon-950">
      <BackHeader title="众测中心" />

      {/* 积分余额条 */}
      <div className="mx-3 mt-2 p-3 bg-gradient-to-r from-ember-600/90 to-ember-800/80 rounded-xl flex items-center justify-between shadow-glow">
        <div className="flex items-center gap-2">
          <Coins size={16} className="text-white" />
          <div>
            <div className="text-[9px] font-mono text-white/70 tracking-widest uppercase">MY POINTS</div>
            <div className="font-display font-bold text-xl text-white">{points}</div>
          </div>
        </div>
        <Link
          to="/shop"
          className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold rounded-lg backdrop-blur-sm transition-colors"
        >
          去商城 →
        </Link>
      </div>

      {/* 玩法说明 */}
      <div className="mx-3 mt-2 p-2.5 surface rounded-xl flex items-start gap-2">
        <Flame size={13} className="text-ember-400 mt-0.5 shrink-0" />
        <p className="text-[11px] text-ash-300 leading-relaxed">
          <span className="font-bold text-ash-100">硬核众测</span> · 用积分申请免费试用，提交真实评测报告。优质报告可返积分+流量扶持。
        </p>
      </div>

      {/* Tab */}
      <div className="sticky top-0 z-10 bg-carbon-950/95 border-b border-ash-800 backdrop-blur-sm mt-2">
        <div className="flex">
          {([
            { k: "all" as const, l: "全部", c: TRIALS.length },
            { k: "open" as const, l: "申请中", c: TRIALS.filter((t) => t.status === "open").length },
            { k: "closing" as const, l: "即将截止", c: TRIALS.filter((t) => t.status === "closing").length },
          ]).map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={cn(
                "flex-1 flex items-center justify-center gap-1.5 py-2.5 transition-colors relative",
                tab === t.k ? "text-ember-400" : "text-ash-400 hover:text-ash-100",
              )}
            >
              <span className={cn("text-[13px] font-display", tab === t.k && "font-bold")}>{t.l}</span>
              <span className="text-[10px] font-mono opacity-70">{t.c}</span>
              {tab === t.k && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-ember-500 rounded-full" />}
            </button>
          ))}
        </div>
      </div>

      {/* 众测列表 */}
      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
        {list.length === 0 ? (
          <Empty title="暂无众测" desc="敬请期待" />
        ) : (
          <div className="p-3 space-y-3 pb-4">
            {list.map((t, i) => {
              const meta = CATEGORY_MAP[t.category]
              const applied = hasApplied(t.id)
              const fillRate = Math.round((t.applied / (t.spots * 50)) * 100)
              const daysLeft = Math.max(0, Math.ceil((new Date(t.deadline).getTime() - Date.now()) / 86400000))
              return (
                <div
                  key={t.id}
                  className="surface rounded-xl overflow-hidden animate-stagger-in hover:border-ember-500/40 transition-colors"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  {/* 头部：封面 + 状态 */}
                  <div className="flex gap-3 p-3">
                    <SmartImage
                      src={t.cover}
                      alt={t.title}
                      className="w-20 h-20 shrink-0 rounded-lg border border-ash-700"
                      imgClassName="w-full h-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className={cn("text-[9px] font-mono font-bold px-1.5 py-px rounded uppercase tracking-wider", meta?.accent || "text-ash-300")}>
                          {t.category}
                        </span>
                        {t.status === "closing" ? (
                          <span className="text-[9px] font-mono font-bold px-1.5 py-px bg-ember-500/20 text-ember-300 rounded uppercase animate-pulse">即将截止</span>
                        ) : (
                          <span className="text-[9px] font-mono font-bold px-1.5 py-px bg-volt-500/15 text-volt-300 rounded uppercase">申请中</span>
                        )}
                      </div>
                      <h3 className="text-[13px] font-bold text-ash-100 leading-snug line-clamp-2">{t.title}</h3>
                      <div className="mt-1 flex items-center gap-2 text-[10px] font-mono text-ash-400">
                        <span className="text-ember-400 font-bold">¥{t.value}</span>
                        <span>·</span>
                        <span>{t.brand}</span>
                      </div>
                    </div>
                  </div>

                  {/* 描述 */}
                  <p className="px-3 pb-2 text-[11px] text-ash-400 leading-relaxed line-clamp-2">{t.desc}</p>

                  {/* 数据条 */}
                  <div className="px-3 pb-2 grid grid-cols-3 gap-2 text-center">
                    <div className="surface-2 rounded-lg py-1.5">
                      <div className="text-[13px] font-bold text-ember-400 font-mono">{t.spots}</div>
                      <div className="text-[9px] font-mono text-ash-500 uppercase tracking-wider">名额</div>
                    </div>
                    <div className="surface-2 rounded-lg py-1.5">
                      <div className="text-[13px] font-bold text-ash-100 font-mono">{fmt(t.applied)}</div>
                      <div className="text-[9px] font-mono text-ash-500 uppercase tracking-wider">已申请</div>
                    </div>
                    <div className="surface-2 rounded-lg py-1.5">
                      <div className={cn("text-[13px] font-bold font-mono", daysLeft <= 3 ? "text-ember-400" : "text-ash-100")}>
                        {daysLeft}天
                      </div>
                      <div className="text-[9px] font-mono text-ash-500 uppercase tracking-wider">剩余</div>
                    </div>
                  </div>

                  {/* 申请进度 */}
                  <div className="px-3 pb-2">
                    <div className="flex justify-between text-[9px] font-mono text-ash-500 mb-1">
                      <span>申请热度</span>
                      <span>{fillRate}%</span>
                    </div>
                    <div className="h-1 bg-carbon-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-ember-500 to-ember-400"
                        style={{ width: `${Math.min(100, fillRate)}%` }}
                      />
                    </div>
                  </div>

                  {/* 底部：申请按钮 */}
                  <div className="px-3 py-2.5 border-t border-ash-800 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Coins size={13} className="text-ember-400" />
                      <span className="text-[12px] font-bold text-ember-400 font-mono">{t.cost}</span>
                      <span className="text-[10px] text-ash-500">积分/次</span>
                      <span className="text-[10px] font-mono text-ash-600 ml-1">需Lv.{t.reqLevel}+</span>
                    </div>
                    <button
                      onClick={() => handleApply(t)}
                      disabled={applied}
                      className={cn(
                        "px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider rounded-lg transition-all active:scale-95 flex items-center gap-1",
                        applied
                          ? "bg-carbon-800 text-ash-500 cursor-not-allowed"
                          : "bg-ember-500 text-white shadow-glow hover:bg-ember-600",
                      )}
                    >
                      {applied ? (
                        <><CheckCircle2 size={13} /> 已申请</>
                      ) : (
                        <>立即申请</>
                      )}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <TabBar />
    </div>
  )
}
