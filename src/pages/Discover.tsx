import { useState, useMemo } from "react"
import { Link } from "react-router-dom"
import { Trophy, Users, Flame, Crown, Medal, Award, Cpu, Car, Dumbbell, Mountain, Gamepad2, Footprints, Watch, Shirt, Calendar, TrendingUp, TrendingDown, Minus, Bike, Fish, Crosshair, Wine, Clapperboard, Target } from "lucide-react"
import TopBar from "@/components/TopBar"
import TabBar from "@/components/TabBar"
import UserAvatar from "@/components/UserAvatar"
import SmartImage from "@/components/SmartImage"
import { TOPICS } from "@/data/topics"
import { USERS } from "@/data/users"
import { POSTS } from "@/data/posts"
import { CATEGORIES } from "@/data/categories"
import { ACTIVITIES, LEADERBOARD_TRACKS } from "@/data/activities"
import type { Activity } from "@/data/activities"
import { fmt, cn, img } from "@/lib/utils"
import { useAppStore } from "@/store/useAppStore"

type Tab = "topics" | "activities" | "ranking" | "creators"
type Range = "day" | "week" | "month"

const rangeMultiplier: Record<Range, number> = {
  day: 1,
  week: 7,
  month: 30,
}

// 分类图标映射
const catIconMap: Record<string, typeof Cpu> = {
  数码: Cpu,
  汽车: Car,
  运动: Dumbbell,
  户外: Mountain,
  游戏: Gamepad2,
  球鞋: Footprints,
  手表: Watch,
  穿搭: Shirt,
  电竞: Trophy,
  摩托: Bike,
  钓鱼: Fish,
  军事: Crosshair,
  酒水: Wine,
  影视: Clapperboard,
}

// 活动状态样式
function activityStatus(s: Activity["status"]) {
  if (s === "hot") return { label: "HOT", cls: "bg-ember-500 text-white" }
  if (s === "new") return { label: "NEW", cls: "bg-volt-400 text-carbon-950" }
  return { label: "即将截止", cls: "bg-ash-100 text-carbon-950" }
}

export default function Discover() {
  const [tab, setTab] = useState<Tab>("topics")
  const [range, setRange] = useState<Range>("week")
  const toggleFollow = useAppStore((s) => s.toggleFollow)
  const isFollowed = useAppStore((s) => s.isFollowed)

  const rankedPosts = useMemo(() => {
    const mult = rangeMultiplier[range]
    return [...POSTS]
      .map((p) => ({ ...p, likes: Math.max(1, Math.floor(p.likes / mult)) }))
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 10)
  }, [range])

  const tabs: { key: Tab; label: string; en: string; icon: typeof Trophy }[] = [
    { key: "topics", label: "话题", en: "TOPICS", icon: Flame },
    { key: "activities", label: "活动", en: "EVENTS", icon: Target },
    { key: "ranking", label: "排行榜", en: "RANKING", icon: Trophy },
    { key: "creators", label: "达人", en: "CREATORS", icon: Users },
  ]

  const ranges: { key: Range; label: string }[] = [
    { key: "day", label: "日榜" },
    { key: "week", label: "周榜" },
    { key: "month", label: "月榜" },
  ]

  // 活动tab:当前选中的赛道
  const [activeTrack, setActiveTrack] = useState(LEADERBOARD_TRACKS[0].id)
  const currentTrack = LEADERBOARD_TRACKS.find((t) => t.id === activeTrack) ?? LEADERBOARD_TRACKS[0]

  return (
    <div className="flex flex-col h-full bg-carbon-950">
      <TopBar title="发现" showLogo={false} />

      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
        {/* ===== 活动 Tab ===== */}
        {tab === "activities" && (
          <div className="px-3 py-3 space-y-2">
            <div className="flex items-center gap-1.5 mb-1">
              <Target size={12} className="text-ember-400" />
              <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">ONGOING EVENTS · 进行中的活动</span>
              <div className="flex-1 h-px bg-ash-800" />
            </div>
            {ACTIVITIES.map((a, i) => {
              const st = activityStatus(a.status)
              return (
                <div
                  key={a.id}
                  className="relative overflow-hidden surface rounded-xl animate-stagger-in hover:border-ember-500/40 transition-colors"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="flex">
                    <div className="relative w-24 shrink-0 bg-carbon-800">
                      <SmartImage
                        src={img(a.cover, "portrait_4_3")}
                        alt={a.title}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover"
                      />
                      <div className={cn("absolute inset-0", a.accent === "ember" ? "bg-ember-600/30" : "bg-volt-500/30")} />
                    </div>
                    <div className="flex-1 p-2.5 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className={cn("text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-widest", st.cls)}>
                          {st.label}
                        </span>
                        <span className={cn("text-[9px] font-mono font-bold", a.accent === "ember" ? "text-ember-400" : "text-volt-400")}>
                          奖金池 {a.prizePool}
                        </span>
                      </div>
                      <h3 className="text-[13px] font-bold text-ash-100 leading-snug">{a.title}</h3>
                      <p className="text-[10px] text-ash-400 mt-0.5">{a.subtitle}</p>
                      <p className="text-[10px] text-ash-500 mt-1 line-clamp-2 leading-relaxed">{a.desc}</p>
                      <div className="mt-1.5 flex items-center gap-3 text-[9px] font-mono text-ash-500">
                        <span className="flex items-center gap-0.5">
                          <Calendar size={9} /> 剩 {a.daysLeft} 天
                        </span>
                        <span className="flex items-center gap-0.5">
                          <Users size={9} /> {fmt(a.participants)} 参与
                        </span>
                      </div>
                    </div>
                  </div>
                  <Link
                    to={`/activity/${a.id}`}
                    className={cn(
                      "block w-full py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors active:scale-[0.99]",
                      a.accent === "ember"
                        ? "bg-ember-500/10 text-ember-400 hover:bg-ember-500/20"
                        : "bg-volt-500/10 text-volt-400 hover:bg-volt-500/20",
                    )}
                  >
                    立即参与 →
                  </Link>
                </div>
              )
            })}
          </div>
        )}

        {/* ===== 话题 Tab ===== */}
        {tab === "topics" && (
          <div className="px-3 py-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold">
                TOPIC SQUARE · {TOPICS.length} 个话题
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {TOPICS.map((t, i) => (
                <Link
                  key={t.id}
                  to={`/topic/${t.id}`}
                  className="group bg-carbon-900 border border-ash-800 rounded-xl shadow-card overflow-hidden hover:border-ember-500/50 hover:-translate-y-0.5 transition-all animate-stagger-in active:scale-95"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-carbon-800">
                    <SmartImage
                      src={t.cover}
                      alt={t.name}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {i < 3 && (
                      <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-volt-400 text-carbon-950 rounded text-[9px] font-bold font-mono tracking-wider">
                        HOT {String(i + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                  <div className="p-2">
                    <h3 className="font-display font-bold text-[13px] text-ash-100 leading-tight line-clamp-2 group-hover:text-ember-400 transition-colors">
                      {t.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-mono text-ash-400">
                      <span><span className="font-bold">{fmt(t.hot)}</span> 热度</span>
                      <span className="text-ash-600">|</span>
                      <span><span className="font-bold">{fmt(t.participants)}</span> 参与</span>
                      <span className="text-ash-600">|</span>
                      <span><span className="font-bold">{fmt(t.posts)}</span> 内容</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ===== 排行榜 Tab ===== */}
        {tab === "ranking" && (
          <div className="px-3 py-3 space-y-3">
            {/* 多赛道积分榜 */}
            <div className="flex items-center gap-1.5 mb-1">
              <Trophy size={12} className="text-volt-400" />
              <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">LEADERBOARD · 多赛道积分榜</span>
              <div className="flex-1 h-px bg-ash-800" />
            </div>
            <p className="text-[10px] text-ash-500 mb-2">发布内容/获赞/评论累积积分，周榜更新</p>

            {/* 赛道切换 */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {LEADERBOARD_TRACKS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTrack(t.id)}
                  className={cn(
                    "shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all border",
                    activeTrack === t.id
                      ? "bg-ember-500/15 border-ember-500/50 text-ember-400"
                      : "bg-carbon-900 border-ash-800 text-ash-400 hover:text-ash-100",
                  )}
                >
                  <span className="text-xs">{t.icon}</span>
                  {t.name}
                </button>
              ))}
            </div>

            {/* 榜单 */}
            <div className="surface rounded-xl overflow-hidden">
              <div className="px-3 py-2 bg-carbon-900/60 border-b border-ash-800 flex items-center justify-between">
                <span className="text-[11px] font-bold text-ash-200">{currentTrack.icon} {currentTrack.name}</span>
                <span className="text-[9px] font-mono text-ash-500 uppercase tracking-wider">{currentTrack.desc}</span>
              </div>
              {currentTrack.entries.slice(0, 3).map((e, i) => (
                <div
                  key={e.userId}
                  className={cn(
                    "flex items-center gap-2.5 p-2.5 border-b border-ash-800/60 animate-stagger-in",
                    i === 0 && "bg-gradient-to-r from-ember-500/10 to-transparent",
                  )}
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <div className={cn(
                    "shrink-0 w-7 h-7 flex items-center justify-center rounded-full font-display font-bold text-[13px]",
                    i === 0 ? "bg-ember-500 text-white" : i === 1 ? "bg-ash-300 text-carbon-950" : "bg-ember-700 text-white",
                  )}>
                    {i + 1}
                  </div>
                  <Link to={`/profile/${e.userId}`}>
                    <UserAvatar user={{ id: e.userId, nickname: e.nickname, avatar: e.avatar, bio: "", badges: [], following: 0, followers: 0, likes: 0 }} size="sm" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/profile/${e.userId}`} className="text-[12px] font-bold text-ash-100 hover:text-ember-400">
                      {e.nickname}
                    </Link>
                    <div className="text-[9px] font-mono text-ash-500">{e.posts} 篇内容</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[14px] font-display font-bold text-ember-400">{fmt(e.score)}</div>
                    <div className="flex items-center justify-end gap-0.5 text-[9px] font-mono">
                      {e.trend === "up" && <TrendingUp size={9} className="text-volt-400" />}
                      {e.trend === "down" && <TrendingDown size={9} className="text-ember-400" />}
                      {e.trend === "same" && <Minus size={9} className="text-ash-500" />}
                      <span className={e.trend === "up" ? "text-volt-400" : e.trend === "down" ? "text-ember-400" : "text-ash-500"}>
                        {e.trendValue ? `${e.trend === "up" ? "↑" : "↓"}${e.trendValue}` : "—"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {currentTrack.entries.slice(3).map((e) => (
                <div
                  key={e.userId}
                  className="flex items-center gap-2.5 px-2.5 py-2 border-b border-ash-800/60 last:border-b-0 hover:bg-carbon-900/40 transition-colors"
                >
                  <span className="w-7 text-center text-[12px] font-mono font-bold text-ash-500">{e.rank}</span>
                  <Link to={`/profile/${e.userId}`}>
                    <UserAvatar user={{ id: e.userId, nickname: e.nickname, avatar: e.avatar, bio: "", badges: [], following: 0, followers: 0, likes: 0 }} size="xs" />
                  </Link>
                  <Link to={`/profile/${e.userId}`} className="flex-1 text-[12px] font-bold text-ash-200 hover:text-ember-400 truncate">
                    {e.nickname}
                  </Link>
                  <span className="text-[11px] font-mono font-bold text-ash-400">{fmt(e.score)}</span>
                  <div className="flex items-center gap-0.5 text-[9px] font-mono w-8 justify-end">
                    {e.trend === "up" && <TrendingUp size={9} className="text-volt-400" />}
                    {e.trend === "down" && <TrendingDown size={9} className="text-ember-400" />}
                    {e.trend === "same" && <Minus size={9} className="text-ash-500" />}
                  </div>
                </div>
              ))}
            </div>

            {/* 积分规则 */}
            <div className="p-2.5 surface rounded-xl">
              <div className="text-[10px] font-mono font-bold text-ash-400 tracking-widest uppercase mb-1.5">SCORING RULES · 积分规则</div>
              <div className="grid grid-cols-2 gap-1.5 text-[10px] text-ash-400">
                <div>发布内容 <span className="text-ember-400 font-bold">+20</span></div>
                <div>获赞 <span className="text-ember-400 font-bold">+1</span></div>
                <div>获藏 <span className="text-ember-400 font-bold">+2</span></div>
                <div>评论 <span className="text-ember-400 font-bold">+5</span></div>
                <div>被点亮 <span className="text-ember-400 font-bold">+3</span></div>
                <div>优质评测 <span className="text-ember-400 font-bold">+50</span></div>
              </div>
            </div>

            {/* 内容榜 */}
            <div className="mt-4">
              <div className="flex items-center gap-1.5 mb-2">
                {ranges.map((r) => {
                  const active = range === r.key
                  return (
                    <button
                      key={r.key}
                      onClick={() => setRange(r.key)}
                      className={cn(
                        "px-3 py-1 text-[11px] font-mono font-bold tracking-wider uppercase rounded-full border transition-all",
                        active
                          ? "bg-ember-500 text-white border-ember-500 shadow-glow"
                          : "bg-carbon-900 text-ash-300 border-ash-700 hover:border-ember-500 hover:text-ember-400",
                      )}
                    >
                      {r.label}
                    </button>
                  )
                })}
              </div>
              <div className="text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold mb-2">
                CONTENT RANKING · 内容榜
              </div>
              <div className="space-y-2">
                {rankedPosts.map((p, i) => {
                  const rank = i + 1
                  const RankIcon = rank === 1 ? Crown : rank === 2 ? Medal : rank === 3 ? Award : null
                  const rankColor = rank === 1 ? "text-ember-400" : rank === 2 ? "text-volt-400" : rank === 3 ? "text-ash-300" : "text-ash-100"
                  return (
                    <Link
                      key={p.id}
                      to={`/detail/${p.id}`}
                      className={cn(
                        "flex items-center gap-3 p-2 bg-carbon-900 border border-ash-800 rounded-xl shadow-card hover:border-ember-500/50 hover:-translate-y-0.5 transition-all group animate-stagger-in active:scale-95",
                        rank <= 3 && (rank === 1 ? "border-l-2 border-ember-500" : rank === 2 ? "border-l-2 border-volt-400" : "border-l-2 border-ash-300"),
                      )}
                      style={{ animationDelay: `${i * 30}ms` }}
                    >
                      <div className={cn("shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-carbon-800 border border-ash-700", rankColor)}>
                        {RankIcon ? <RankIcon size={16} /> : <span className="text-[14px] font-display font-bold">{rank}</span>}
                      </div>
                      <SmartImage
                        src={p.cover}
                        alt={p.title}
                        className="w-12 h-12 shrink-0 rounded-lg overflow-hidden border border-ash-800"
                        imgClassName="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-[10px] font-mono text-ember-400 uppercase tracking-wider font-bold">{p.category}</span>
                          <span className="text-[10px] font-mono text-ash-500">·</span>
                          <span className="text-[10px] text-ash-400 truncate">{p.author.nickname}</span>
                        </div>
                        <p className="text-[12px] text-ash-100 font-bold line-clamp-1 group-hover:text-ember-400 transition-colors">
                          {p.title}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-[13px] font-mono font-bold text-ember-400">{fmt(p.likes)}</div>
                        <div className="text-[8px] font-mono text-ash-500 tracking-wider">LIKES</div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* ===== 达人 Tab ===== */}
        {tab === "creators" && (
          <div className="px-3 py-3">
            <div className="mb-3 text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold">
              FEATURED CREATORS · 推荐达人
            </div>
            <div className="grid grid-cols-2 gap-2">
              {USERS.map((u, i) => {
                const followed = isFollowed(u.id)
                return (
                  <div
                    key={u.id}
                    className="bg-carbon-900 border border-ash-800 rounded-xl shadow-card p-3 hover:border-ember-500/50 hover:-translate-y-0.5 transition-all group text-center animate-stagger-in"
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    <Link to={`/profile/${u.id}`} className="block">
                      <div className="flex justify-center">
                        <UserAvatar user={u} size="xl" />
                      </div>
                      <div className="mt-2 flex items-center justify-center gap-1">
                        <span className="font-bold text-[13px] text-ash-100 group-hover:text-ember-400 transition-colors">
                          {u.nickname}
                        </span>
                        {u.isCreator && (
                          <span className="text-[9px] font-mono px-1 py-px bg-volt-400 text-carbon-950 rounded uppercase font-bold">
                            V
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[11px] text-ash-400 line-clamp-1">{u.bio}</p>
                      <div className="mt-2 flex items-center justify-center gap-3 text-[10px] font-mono text-ash-400">
                        <span><span className="font-bold text-ash-100">{fmt(u.followers)}</span> 粉丝</span>
                        <span><span className="font-bold text-ash-100">{fmt(u.likes)}</span> 获赞</span>
                      </div>
                    </Link>
                    <div className="mt-2">
                      <button
                        onClick={() => toggleFollow(u.id)}
                        className={cn(
                          "inline-block px-3 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider transition-all active:scale-95",
                          followed
                            ? "bg-carbon-800 text-ash-300 border border-ash-700"
                            : "bg-ember-500 text-white shadow-glow hover:scale-105",
                        )}
                      >
                        {followed ? "已关注" : "+ 关注"}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* 子 Tab - sticky */}
      <div className="sticky bottom-0 z-20 bg-carbon-950/95 border-t border-ash-800 backdrop-blur-sm">
        <div className="flex">
          {tabs.map((t) => {
            const active = tab === t.key
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-1.5 py-2.5 transition-colors relative",
                  active ? "text-ember-400" : "text-ash-400 hover:text-ash-100",
                )}
              >
                <t.icon size={15} strokeWidth={active ? 2.4 : 1.8} />
                <span className={cn("font-display tracking-wide text-[13px]", active && "font-bold")}>
                  {t.label}
                </span>
                {active && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-0.5 bg-ember-500 rounded-full" />}
              </button>
            )
          })}
        </div>
      </div>

      <TabBar />
    </div>
  )
}
