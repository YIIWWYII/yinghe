import { useParams, useNavigate } from "react-router-dom"
import { ChevronLeft, Calendar, Users, Trophy, Target, Check } from "lucide-react"
import TabBar from "@/components/TabBar"
import SmartImage from "@/components/SmartImage"
import Empty from "@/components/Empty"
import { ACTIVITIES } from "@/data/activities"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { fmt, cn } from "@/lib/utils"

export default function ActivityDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const activity = ACTIVITIES.find((a) => a.id === id)
  const appliedTrials = useAppStore((s) => s.appliedTrials)
  const applyTrial = useAppStore((s) => s.applyTrial)
  const points = useAppStore((s) => s.points)
  const toast = useToast((s) => s.show)

  if (!activity) {
    return (
      <div className="flex flex-col h-full bg-carbon-950">
        <header className="shrink-0 sticky top-0 z-30 flex items-center h-12 px-2 bg-carbon-950/95 backdrop-blur border-b border-ash-800">
          <button onClick={() => navigate(-1)} className="w-9 h-9 flex items-center justify-center text-ash-200">
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>
        </header>
        <Empty title="活动不存在" />
        <TabBar />
      </div>
    )
  }

  const joined = appliedTrials.includes(activity.id)
  const statusLabel = activity.status === "hot" ? "HOT" : activity.status === "new" ? "NEW" : "即将截止"
  const statusCls =
    activity.status === "hot"
      ? "bg-ember-500 text-white"
      : activity.status === "new"
        ? "bg-volt-400 text-carbon-950"
        : "bg-ash-100 text-carbon-950"

  const handleJoin = () => {
    if (joined) {
      toast("已参与该活动", "info")
      return
    }
    // 活动参与消耗 50 积分(众测申请)
    const ok = applyTrial(activity.id, 50)
    if (ok) {
      toast("参与成功!消耗 50 积分", "success")
    } else {
      toast("积分不足,需 50 积分", "error")
    }
  }

  return (
    <div className="flex flex-col h-full bg-carbon-950">
      {/* 顶部 */}
      <header className="shrink-0 sticky top-0 z-30 flex items-center h-12 px-2 bg-carbon-950/95 backdrop-blur border-b border-ash-800">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center text-ash-200 hover:text-ember-400"
          aria-label="返回"
        >
          <ChevronLeft size={22} strokeWidth={2.5} />
        </button>
        <div className="flex-1 text-center">
          <span className="text-[14px] font-bold text-ash-100">活动</span>
        </div>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
        {/* 头图 */}
        <div className="relative">
          <SmartImage
            src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(activity.cover)}&image_size=landscape_16_9`}
            alt={activity.title}
            className="w-full aspect-[16/9]"
            imgClassName="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/40 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className={cn("text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-widest", statusCls)}>
                {statusLabel}
              </span>
              <span className={cn("text-[9px] font-mono font-bold", activity.accent === "ember" ? "text-ember-400" : "text-volt-400")}>
                奖金池 {activity.prizePool}
              </span>
            </div>
            <h1 className="text-[18px] font-display font-bold text-ash-100 leading-tight">{activity.title}</h1>
            <p className="text-[11px] text-ash-300 mt-0.5">{activity.subtitle}</p>
          </div>
        </div>

        {/* 关键信息 */}
        <div className="grid grid-cols-3 gap-px bg-ash-800 border-y border-ash-800">
          <div className="bg-carbon-950 py-2.5 text-center">
            <Calendar size={13} className="mx-auto text-ember-400 mb-0.5" />
            <div className="text-[13px] font-display font-bold text-ash-100">{activity.daysLeft}</div>
            <div className="text-[9px] font-mono text-ash-500 uppercase">剩余天数</div>
          </div>
          <div className="bg-carbon-950 py-2.5 text-center">
            <Users size={13} className="mx-auto text-volt-400 mb-0.5" />
            <div className="text-[13px] font-display font-bold text-ash-100">{fmt(activity.participants)}</div>
            <div className="text-[9px] font-mono text-ash-500 uppercase">已参与</div>
          </div>
          <div className="bg-carbon-950 py-2.5 text-center">
            <Trophy size={13} className="mx-auto text-yellow-400 mb-0.5" />
            <div className="text-[13px] font-display font-bold text-ash-100">{activity.prizePool}</div>
            <div className="text-[9px] font-mono text-ash-500 uppercase">奖金池</div>
          </div>
        </div>

        {/* 活动介绍 */}
        <div className="px-3 py-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Target size={12} className="text-ember-400" />
            <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">活动详情</span>
            <div className="flex-1 h-px bg-ash-800" />
          </div>
          <div className="surface rounded-xl p-3">
            <p className="text-[12px] text-ash-300 leading-relaxed">{activity.desc}</p>
          </div>
        </div>

        {/* 参与规则 */}
        <div className="px-3 pb-3">
          <div className="surface rounded-xl p-3">
            <div className="text-[11px] font-bold text-ash-200 mb-2">参与方式</div>
            <ul className="text-[11px] text-ash-400 leading-relaxed space-y-1">
              <li>· 点击下方「立即参与」消耗 50 积分报名</li>
              <li>· 在活动期内发布相关内容即可计入成绩</li>
              <li>· 按内容热度(点赞+评论)排名瓜分奖金</li>
              <li>· 优质内容有机会获得额外周边奖励</li>
            </ul>
          </div>
        </div>

        {/* 底部参与按钮 */}
        <div className="sticky bottom-0 px-3 py-2.5 bg-carbon-950/95 backdrop-blur border-t border-ash-800">
          <div className="flex items-center gap-2">
            <div className="flex-1 text-[10px] font-mono text-ash-500">
              我的积分 <span className="text-ember-400 font-bold">{fmt(points)}</span>
            </div>
            <button
              onClick={handleJoin}
              className={cn(
                "px-6 py-2.5 rounded-xl text-[13px] font-bold transition-all active:scale-95 flex items-center gap-1.5",
                joined
                  ? "bg-carbon-800 text-volt-400 border border-volt-500/40"
                  : activity.accent === "ember"
                    ? "bg-ember-500 text-white shadow-glow"
                    : "bg-volt-400 text-carbon-950 shadow-glow",
              )}
            >
              {joined ? (
                <>
                  <Check size={14} strokeWidth={3} /> 已参与
                </>
              ) : (
                "立即参与 · 50 积分"
              )}
            </button>
          </div>
        </div>
      </div>
      <TabBar />
    </div>
  )
}
