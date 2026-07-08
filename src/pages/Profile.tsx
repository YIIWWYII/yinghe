import { useMemo, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { Settings, Plus, Check, Pencil, Grid3x3, Bookmark, Clock, BadgeCheck, Award, TrendingUp, Heart, FileText, Flame, ChevronRight, Package, Gift, Coins } from "lucide-react"
import { USERS, ME } from "@/data/users"
import { POSTS, getPostsByAuthor } from "@/data/posts"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { fmt, cn } from "@/lib/utils"
import BackHeader from "@/components/BackHeader"
import TopBar from "@/components/TopBar"
import TabBar from "@/components/TabBar"
import Empty from "@/components/Empty"
import SmartImage from "@/components/SmartImage"
import CheckInModal from "@/components/CheckInModal"
import CreatorLevelCard from "@/components/CreatorLevelCard"
import PixelAvatar from "@/components/PixelAvatar"
import PixelAvatarEditor from "@/components/PixelAvatarEditor"
import type { User } from "@/types"

type SubTab = "posts" | "collected" | "history"

// 根据获赞数计算等级
function calcLevel(likes: number) {
  const level = Math.floor(likes / 2000) + 1
  const currentBase = (level - 1) * 2000
  const nextBase = level * 2000
  const progress = ((likes - currentBase) / (nextBase - currentBase)) * 100
  const remaining = nextBase - likes
  const levelTitles = ["新兵", "硬核玩家", "装备达人", "资深硬核", "传奇创作者"]
  const title = levelTitles[Math.min(level - 1, levelTitles.length - 1)]
  return { level, progress, remaining, title }
}

// 7天数据趋势（mock）
const weekTrend = [12, 8, 15, 22, 18, 28, 35]
const weekLabels = ["一", "二", "三", "四", "五", "六", "日"]

export default function Profile() {
  const { id } = useParams<{ id: string }>()
  const isMe = !id || id === "me"
  const user: User = isMe ? ME : USERS.find((u) => u.id === id) ?? USERS[0]

  const followed = useAppStore((s) => s.followedUsers.includes(user.id))
  const toggleFollow = useAppStore((s) => s.toggleFollow)
  const collectedIds = useAppStore((s) => s.collectedPosts)
  const historyIds = useAppStore((s) => s.history)
  const myPostIds = useAppStore((s) => s.myPosts)
  const checkInDays = useAppStore((s) => s.checkInDays)
  const points = useAppStore((s) => s.points)
  const canCheckIn = useAppStore((s) => s.canCheckIn)
  const myAvatar = useAppStore((s) => s.myAvatar)
  const toast = useToast((s) => s.show)

  const [tab, setTab] = useState<SubTab>("posts")
  const [checkInOpen, setCheckInOpen] = useState(false)
  const [avatarEditorOpen, setAvatarEditorOpen] = useState(false)

  const myPosts = useMemo(() => {
    if (isMe) {
      const mine = POSTS.filter((p) => ["p1", "p9", "p24"].includes(p.id))
      return mine
    }
    return getPostsByAuthor(user.id)
  }, [isMe, user.id])

  const collectedPosts = useMemo(
    () => POSTS.filter((p) => collectedIds.includes(p.id)),
    [collectedIds],
  )
  const historyPosts = useMemo(
    () => historyIds.map((pid) => POSTS.find((p) => p.id === pid)).filter(Boolean) as typeof POSTS,
    [historyIds],
  )

  const tabs: { key: SubTab; label: string; icon: typeof Grid3x3; count: number }[] = [
    { key: "posts", label: "发布", icon: Grid3x3, count: isMe ? myPosts.length + myPostIds.length : myPosts.length },
    { key: "collected", label: "收藏", icon: Bookmark, count: collectedPosts.length },
    { key: "history", label: "历史", icon: Clock, count: historyPosts.length },
  ]

  const list = tab === "posts" ? myPosts : tab === "collected" ? collectedPosts : historyPosts

  const levelInfo = calcLevel(user.likes)

  // 数据统计卡片
  const stats = [
    { label: "关注", value: user.following, icon: Heart },
    { label: "粉丝", value: user.followers + (followed && !isMe ? 1 : 0), icon: TrendingUp },
    { label: "获赞", value: user.likes, icon: Award },
    { label: "内容", value: myPosts.length, icon: FileText },
  ]

  const maxTrend = Math.max(...weekTrend)

  const handleFollow = () => {
    toggleFollow(user.id)
    toast(followed ? "已取消关注" : `已关注 ${user.nickname}`, followed ? "info" : "success")
  }

  return (
    <>
      {isMe ? <TopBar title="我的" showLogo={false} /> : <BackHeader title="主页" />}

      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
        {/* 封面 */}
        <div className="relative h-36 overflow-hidden bg-carbon-800 border-b border-ash-800">
          <SmartImage
            src={user.cover ?? ""}
            alt=""
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
            loading="lazy"
          />
          {/* 底部渐变遮罩，让封面和内容区过渡更自然 */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-carbon-950 pointer-events-none" />
          {isMe && (
            <Link
              to="/settings"
              className="absolute top-3 right-3 w-9 h-9 bg-carbon-900 border border-ash-700 text-ash-100 flex items-center justify-center rounded-lg hover:border-ember-500 hover:text-ember-400 transition-colors shadow-card"
            >
              <Settings size={18} />
            </Link>
          )}
          {/* 在线状态徽章 */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-0.5 bg-volt-400 text-carbon-950 rounded-full">
            <span className="w-1.5 h-1.5 bg-carbon-950 rounded-full animate-pulse" />
            <span className="text-[10px] font-mono font-bold text-carbon-950 tracking-wider uppercase">ONLINE</span>
          </div>
        </div>

        {/* 头像与基本信息 */}
        <div className="px-4 -mt-10 relative">
          <div className="flex items-end gap-3">
            <div className="relative shrink-0">
              <SmartImage
                src={user.avatar}
                alt={user.nickname}
                className="w-20 h-20 rounded-full border-4 border-carbon-950 overflow-hidden bg-carbon-800"
                imgClassName="w-full h-full object-cover"
                loading="lazy"
              />
              {user.isCreator && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-volt-400 text-carbon-950 rounded text-[8px] font-bold font-mono tracking-wider whitespace-nowrap">
                  CREATOR
                </span>
              )}
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-1.5">
                <h1 className="font-display font-bold text-xl text-ash-100">{user.nickname}</h1>
                {user.isCreator && <BadgeCheck size={16} className="text-ember-400" />}
              </div>
              <div className="text-[11px] font-mono text-ash-400 tracking-wider">
                ID: {user.id.toUpperCase()}
              </div>
            </div>
          </div>

          {/* 等级进度条 */}
          <div className="mt-3 surface p-2.5 rounded-xl">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-ember-500 text-white flex items-center justify-center rounded-lg">
                  <span className="text-[12px] font-display font-bold">L{levelInfo.level}</span>
                </div>
                <div>
                  <div className="text-[12px] font-bold text-ash-100">{levelInfo.title}</div>
                  <div className="text-[10px] font-mono text-ash-400">LEVEL · {fmt(user.likes)} EXP</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-mono text-ash-400">下一级</div>
                <div className="text-[11px] font-mono text-ember-400">还需 {fmt(levelInfo.remaining)}</div>
              </div>
            </div>
            {/* 进度条 */}
            <div className="relative h-2.5 bg-carbon-800 rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-ember-500 to-volt-400 transition-all duration-500 overflow-hidden"
                style={{ width: `${levelInfo.progress}%` }}
              >
                {/* 流光动画 */}
                <div className="absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              </div>
              {/* 刻度标记 */}
              {[25, 50, 75].map((p) => (
                <div
                  key={p}
                  className="absolute top-0 h-full w-px bg-ash-900/60"
                  style={{ left: `${p}%` }}
                />
              ))}
            </div>
          </div>

          {/* 简介 */}
          {user.bio && (
            <p className="mt-3 text-[13px] text-ash-300 leading-relaxed">{user.bio}</p>
          )}

          {/* 每日签到入口（仅自己） */}
          {isMe && (
            <button
              onClick={() => setCheckInOpen(true)}
              className="mt-3 w-full flex items-center gap-3 p-3 surface rounded-xl hover:border-ember-500/50 hover:-translate-y-0.5 transition-all active:scale-[0.99] text-left"
            >
              <div className={cn(
                "shrink-0 w-10 h-10 flex items-center justify-center rounded-lg border",
                canCheckIn()
                  ? "bg-ember-500/15 border-ember-500/40 shadow-glow"
                  : "bg-carbon-800 border-ash-700",
              )}>
                <Flame size={18} className={canCheckIn() ? "text-ember-400 animate-pulse" : "text-ash-400"} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-bold text-ash-100">
                    {canCheckIn() ? "今日未签到" : "今日已签到"}
                  </span>
                  {canCheckIn() && (
                    <span className="px-1 py-px bg-ember-500 text-white text-[8px] font-mono font-bold rounded uppercase">+5</span>
                  )}
                </div>
                <div className="text-[10px] font-mono text-ash-500 tracking-wider mt-0.5">
                  已连签 {checkInDays} 天 · 累计 {points} 积分
                </div>
              </div>
              <ChevronRight size={16} className="text-ash-500 shrink-0" />
            </button>
          )}

          {/* 我的像素小人入口（仅自己） */}
          {isMe && (
            <button
              onClick={() => setAvatarEditorOpen(true)}
              className="mt-2 w-full flex items-center gap-3 p-3 rounded-xl border border-ember-500/30 bg-gradient-to-r from-ember-950/40 via-carbon-900 to-carbon-950 hover:border-ember-500/50 hover:-translate-y-0.5 transition-all active:scale-[0.99] text-left"
            >
              <div className="shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-carbon-950/60 border border-ember-500/30" style={{ imageRendering: "pixelated" }}>
                <PixelAvatar avatar={myAvatar} size={40} floating />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-bold text-ash-100">我的硬核小人</span>
                  <span className="px-1 py-px bg-volt-400 text-carbon-950 text-[8px] font-mono font-bold rounded uppercase">斗技场化身</span>
                </div>
                <div className="text-[10px] font-mono text-ash-500 tracking-wider mt-0.5">
                  捏脸/换装 · 设计完投放场景
                </div>
              </div>
              <span className="px-2 py-1 bg-ember-500/15 border border-ember-500/40 text-ember-400 rounded text-[9px] font-mono font-bold uppercase">
                编辑
              </span>
            </button>
          )}

          {/* 众测 + 商城 双入口（仅自己） */}
          {isMe && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link
                to="/trials"
                className="flex items-center gap-2 p-2.5 surface rounded-xl hover:border-ember-500/50 hover:-translate-y-0.5 transition-all active:scale-[0.99]"
              >
                <div className="shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-volt-500/15 border border-volt-500/30">
                  <Package size={16} className="text-volt-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12px] font-bold text-ash-100">众测中心</div>
                  <div className="text-[9px] font-mono text-ash-500">免费试用</div>
                </div>
              </Link>
              <Link
                to="/shop"
                className="flex items-center gap-2 p-2.5 surface rounded-xl hover:border-ember-500/50 hover:-translate-y-0.5 transition-all active:scale-[0.99]"
              >
                <div className="shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-ember-500/15 border border-ember-500/30">
                  <Gift size={16} className="text-ember-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12px] font-bold text-ash-100">积分商城</div>
                  <div className="text-[9px] font-mono text-ash-500">{points} 积分可用</div>
                </div>
              </Link>
            </div>
          )}

          {/* 创作者等级体系（仅自己） */}
          {isMe && (
            <div className="mt-2">
              <CreatorLevelCard user={user} postsCount={myPosts.length} />
            </div>
          )}

          {/* 徽章 / 成就墙 */}
          {user.badges.length > 0 && (
            <div className="mt-3">
              <div className="text-[10px] font-mono text-ash-500 tracking-widest uppercase mb-1.5">ACHIEVEMENTS</div>
              <div className="flex flex-wrap gap-1.5">
                {user.badges.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider border border-ember-500/30 bg-ember-500/10 text-ember-300 rounded"
                  >
                    <Award size={10} /> {b}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 数据卡片 - 视觉化 */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            {stats.map((s) => (
              <div
                key={s.label}
                className="surface p-2.5 text-center rounded-lg"
              >
                <s.icon size={12} className="mx-auto mb-0.5 text-ember-400" strokeWidth={2.4} />
                <div className="font-display font-bold text-[15px] text-ash-100 leading-none">
                  {fmt(s.value)}
                </div>
                <div className="text-[9px] font-mono text-ash-500 tracking-wider uppercase mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* 7天数据趋势 */}
          <div className="mt-3 surface p-2.5 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono text-ash-400 tracking-widest uppercase">7-DAY TREND · 互动趋势</span>
              <span className="flex items-center gap-0.5 text-[10px] font-mono text-ember-400 font-bold">
                <TrendingUp size={10} /> +18.5%
              </span>
            </div>
            <div className="flex items-end justify-between gap-1 h-16">
              {weekTrend.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                  <div
                    className={cn(
                      "w-full transition-all duration-500 rounded-sm",
                      i === weekTrend.length - 1
                        ? "bg-gradient-to-t from-ember-500 to-volt-400 animate-pop"
                        : "bg-ash-700",
                    )}
                    style={{ height: `${(v / maxTrend) * 100}%` }}
                  />
                  <span className="text-[8px] font-mono text-ash-500">{weekLabels[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="mt-4 flex items-center gap-2">
            {isMe ? (
              <>
                <Link
                  to="/settings"
                  className="flex-1 btn-outline py-2.5 text-[12px] rounded-lg flex items-center justify-center gap-1"
                >
                  <Pencil size={13} /> 编辑资料
                </Link>
                <Link to="/publish" className="flex-1 btn-ember py-2.5 text-[12px] rounded-lg">
                  <Plus size={13} /> 发布内容
                </Link>
              </>
            ) : (
              <>
                <button
                  onClick={handleFollow}
                  className={cn(
                    "flex-1 py-2.5 text-[12px] font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1",
                    followed
                      ? "border border-ash-700 bg-carbon-800 text-ash-100 active:scale-95"
                      : "bg-ember-500 text-white shadow-glow hover:bg-ember-600 active:scale-95",
                  )}
                >
                  {followed ? <Check size={13} /> : <Plus size={13} />}
                  {followed ? "已关注" : "关注"}
                </button>
                <Link
                  to="/messages"
                  className="px-4 btn-outline py-2.5 text-[12px] rounded-lg flex items-center justify-center"
                >
                  私信
                </Link>
              </>
            )}
          </div>
        </div>

        {/* 子 Tab */}
        <div className="mt-5 sticky top-0 z-10 bg-carbon-950/95 border-y border-ash-800 backdrop-blur-sm">
          <div className="flex">
            {tabs.map((t) => {
              const active = tab === t.key
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-1.5 py-3 transition-colors relative",
                    active ? "text-ember-400 font-bold" : "text-ash-400 hover:text-ash-100",
                  )}
                >
                  <t.icon size={15} strokeWidth={active ? 2.4 : 1.8} />
                  <span className="font-display text-[13px]">{t.label}</span>
                  <span className="text-[10px] font-mono text-ash-500">{t.count}</span>
                  {active && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-ember-500" />}
                </button>
              )
            })}
          </div>
        </div>

        {/* 内容网格 */}
        <div className="px-2 py-3">
          {list.length === 0 ? (
            <Empty
              title={tab === "posts" ? "还没有发布内容" : tab === "collected" ? "还没有收藏" : "还没有浏览历史"}
              desc={tab === "posts" ? "去发布第一条硬核内容" : "去首页发现硬核好物"}
            />
          ) : (
            <div className="grid grid-cols-3 gap-1.5">
              {list.map((p, i) => (
                <Link
                  key={p.id}
                  to={`/detail/${p.id}`}
                  className="group relative bg-carbon-900 border border-ash-800 rounded-xl shadow-card overflow-hidden hover:border-ember-500/50 hover:-translate-y-0.5 transition-all animate-stagger-in"
                  style={{ animationDelay: `${Math.min(i, 9) * 40}ms` }}
                >
                  <div className="relative aspect-square overflow-hidden bg-carbon-800">
                    <SmartImage
                      src={p.cover}
                      alt={p.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute top-1 left-1 px-1 py-0.5 bg-ember-500/90 text-white text-[8px] font-mono font-bold uppercase tracking-wider rounded">
                      {p.category}
                    </div>
                  </div>
                  <div className="p-1.5">
                    <p className="text-[9px] text-ash-100 line-clamp-2 leading-tight group-hover:text-ember-400 transition-colors min-h-[24px]">
                      {p.title}
                    </p>
                    <div className="mt-1 flex items-center gap-0.5 text-[8px] font-mono font-bold text-ember-400">
                      <svg viewBox="0 0 24 24" className="w-2 h-2" fill="currentColor">
                        <path d="M12 21s-7-4.5-9.5-9C0 8 2 4 6 4c2 0 3.5 1 6 3.5C14.5 5 16 4 18 4c4 0 6 4 3.5 8C19 16.5 12 21 12 21z" />
                      </svg>
                      {fmt(p.likes)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {isMe && <TabBar />}
      {isMe && <CheckInModal open={checkInOpen} onClose={() => setCheckInOpen(false)} />}
      {isMe && <PixelAvatarEditor open={avatarEditorOpen} onClose={() => setAvatarEditorOpen(false)} />}
    </>
  )
}
