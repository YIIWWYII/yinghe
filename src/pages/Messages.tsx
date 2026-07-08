import { useState, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { Heart, MessageCircle, UserPlus, Bell, CheckCheck } from "lucide-react"
import BackHeader from "@/components/BackHeader"
import TabBar from "@/components/TabBar"
import Empty from "@/components/Empty"
import UserAvatar from "@/components/UserAvatar"
import { MESSAGES } from "@/data/messages"
import type { AppMessage, MessageType } from "@/data/messages"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { ago, cn } from "@/lib/utils"

type Tab = MessageType | "all"

const tabs: { key: Tab; label: string; en: string; icon: typeof Heart }[] = [
  { key: "all", label: "全部", en: "ALL", icon: Bell },
  { key: "like", label: "点赞", en: "LIKES", icon: Heart },
  { key: "comment", label: "评论", en: "COMMENTS", icon: MessageCircle },
  { key: "follow", label: "关注", en: "FOLLOWS", icon: UserPlus },
  { key: "system", label: "系统", en: "SYSTEM", icon: Bell },
]

// 消息图标 + 颜色
function msgStyle(type: MessageType) {
  switch (type) {
    case "like":
      return { icon: Heart, color: "text-ember-400", bg: "bg-ember-500/10 border-ember-500/30" }
    case "comment":
      return { icon: MessageCircle, color: "text-volt-400", bg: "bg-volt-500/10 border-volt-500/30" }
    case "follow":
      return { icon: UserPlus, color: "text-ember-300", bg: "bg-ember-500/10 border-ember-500/30" }
    case "system":
      return { icon: Bell, color: "text-ash-100", bg: "bg-carbon-800 border-ash-700" }
  }
}

export default function Messages() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>("all")
  const [readIds, setReadIds] = useState<Set<string>>(new Set())

  const toast = useToast((s) => s.show)
  const followedUsers = useAppStore((s) => s.followedUsers)
  const toggleFollow = useAppStore((s) => s.toggleFollow)

  // 当前 tab 下的消息（本地标记已读）
  const list = useMemo(() => {
    const filtered = tab === "all" ? MESSAGES : MESSAGES.filter((m) => m.type === tab)
    return filtered.map((m) => ({ ...m, read: m.read || readIds.has(m.id) }))
  }, [tab, readIds])

  // 未读数
  const unreadMap = useMemo(() => {
    const map: Record<string, number> = { all: 0, like: 0, comment: 0, follow: 0, system: 0 }
    for (const m of MESSAGES) {
      if (!m.read && !readIds.has(m.id)) {
        map.all++
        map[m.type]++
      }
    }
    return map
  }, [readIds])

  // 标记单条已读
  const markRead = (id: string) => {
    setReadIds((prev) => new Set(prev).add(id))
  }

  // 全部已读
  const markAllRead = () => {
    setReadIds(new Set(MESSAGES.map((m) => m.id)))
    toast("已全部标记为已读", "success")
  }

  const handleClick = (m: AppMessage) => {
    markRead(m.id)
    if ((m.type === "like" || m.type === "comment") && m.postId) {
      navigate(`/detail/${m.postId}`)
    } else if (m.type === "follow" && m.user) {
      navigate(`/profile/${m.user.id}`)
    }
  }

  return (
    <div className="flex flex-col h-full bg-carbon-950">
      <BackHeader
        title="消息"
        rightSlot={
          <button
            onClick={markAllRead}
            className="flex items-center gap-1 text-[11px] font-mono text-ash-300 hover:text-ember-400 transition-colors px-2 py-1 rounded-lg border border-ash-700"
          >
            <CheckCheck size={13} /> 全部已读
          </button>
        }
      />

      {/* 子 Tab - sticky */}
      <div className="sticky top-0 z-20 bg-carbon-950/95 border-b border-ash-800 backdrop-blur-sm">
        <div className="flex overflow-x-auto no-scrollbar">
          {tabs.map((t) => {
            const active = tab === t.key
            const unread = unreadMap[t.key] ?? 0
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  "shrink-0 flex items-center justify-center gap-1.5 px-4 py-3 transition-colors relative",
                  active ? "text-ember-400" : "text-ash-400 hover:text-ash-100",
                )}
              >
                <t.icon size={14} strokeWidth={active ? 2.4 : 1.8} />
                <span className={cn("font-display tracking-wide text-[13px]", active && "font-bold")}>
                  {t.label}
                </span>
                {unread > 0 && (
                  <span className="min-w-[16px] h-[16px] px-1 bg-ember-500 text-white text-[9px] font-mono font-bold flex items-center justify-center rounded-full">
                    {unread}
                  </span>
                )}
                {active && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-ember-500 rounded-full" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
        {list.length === 0 ? (
          <Empty title="暂无消息" desc="新的互动会出现在这里" />
        ) : (
          <div className="divide-y divide-ash-800/60">
            {list.map((m, i) => {
              const style = msgStyle(m.type)
              const isFollowed = m.user ? followedUsers.includes(m.user.id) : false
              return (
                <div
                  key={m.id}
                  onClick={() => handleClick(m)}
                  className={cn(
                    "flex gap-3 p-3 hover:bg-carbon-900/60 transition-colors cursor-pointer animate-stagger-in",
                    !m.read && "bg-ember-950/10",
                  )}
                  style={{ animationDelay: `${Math.min(i, 8) * 30}ms` }}
                >
                  {/* 左侧：头像 or 图标 */}
                  <div className="relative shrink-0">
                    {m.user ? (
                      <UserAvatar user={m.user} size="md" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-carbon-800 border border-ash-700 flex items-center justify-center">
                        <Bell size={16} className="text-ember-400" />
                      </div>
                    )}
                    {/* 类型角标 */}
                    <div className={cn("absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-carbon-950 flex items-center justify-center", style.bg)}>
                      <style.icon size={10} className={style.color} strokeWidth={2.5} />
                    </div>
                    {/* 未读红点 */}
                    {!m.read && (
                      <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-ember-500 rounded-full border-2 border-carbon-950 animate-pulse" />
                    )}
                  </div>

                  {/* 中间：内容 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      {m.user && (
                        <span className="text-[13px] font-bold text-ash-100 truncate">
                          {m.user.nickname}
                        </span>
                      )}
                      <span className="text-[11px] text-ash-400">
                        {m.type === "like" && "赞了你的内容"}
                        {m.type === "comment" && "评论了你的内容"}
                        {m.type === "follow" && "关注了你"}
                        {m.type === "system" && "系统通知"}
                      </span>
                    </div>

                    {/* 评论内容 */}
                    {m.type === "comment" && m.content && (
                      <p className="mt-1 text-[13px] text-ash-200 leading-relaxed line-clamp-2 border-l-2 border-ash-700 pl-2">
                        {m.content}
                      </p>
                    )}

                    {/* 系统消息正文 */}
                    {m.type === "system" && (
                      <p className="mt-1 text-[12px] text-ash-300 leading-relaxed line-clamp-2">
                        {m.content}
                      </p>
                    )}

                    {/* 关联帖子 */}
                    {(m.type === "like" || m.type === "comment") && m.postTitle && (
                      <div className="mt-1.5 flex items-center gap-1.5 px-2 py-1 bg-carbon-900 border border-ash-800 rounded-md">
                        <span className="w-1 h-1 rounded-full bg-ember-400 shrink-0" />
                        <span className="text-[11px] text-ash-400 truncate">{m.postTitle}</span>
                      </div>
                    )}

                    <div className="mt-1 text-[10px] font-mono text-ash-500 tracking-wider">
                      {ago(m.createdAt)}
                    </div>
                  </div>

                  {/* 右侧：关注消息显示关注按钮 */}
                  {m.type === "follow" && m.user && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFollow(m.user!.id)
                        toast(isFollowed ? "已取消关注" : `已回关 ${m.user!.nickname}`, isFollowed ? "info" : "success")
                      }}
                      className={cn(
                        "shrink-0 self-center px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-all",
                        isFollowed
                          ? "border border-ash-700 bg-carbon-800 text-ash-300"
                          : "bg-ember-500 text-white shadow-glow active:scale-95",
                      )}
                    >
                      {isFollowed ? "已回关" : "回关"}
                    </button>
                  )}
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
