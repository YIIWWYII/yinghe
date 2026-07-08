import { useEffect, useState, useMemo, useRef, useCallback } from "react"
import { useParams, Link } from "react-router-dom"
import { Heart, Bookmark, Share2, MessageCircle, MapPin, Hash, Plus, Check, Flame, Clock, Zap, ChevronRight } from "lucide-react"
import { getPost, getPostsByCategory } from "@/data/posts"
import { CATEGORY_MAP } from "@/data/categories"
import { fmt, ago, cn, img } from "@/lib/utils"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import BackHeader from "@/components/BackHeader"
import UserAvatar from "@/components/UserAvatar"
import CommentItem from "@/components/CommentItem"
import ImageGallery from "@/components/ImageGallery"
import SmartImage from "@/components/SmartImage"
import Empty from "@/components/Empty"
import ValueVote from "@/components/ValueVote"
import type { Comment } from "@/types"

type SortBy = "hot" | "new"

export default function Detail() {
  const { id } = useParams<{ id: string }>()
  const post = id ? getPost(id) : undefined

  const liked = useAppStore((s) => (id ? s.likedPosts.includes(id) : false))
  const collected = useAppStore((s) => (id ? s.collectedPosts.includes(id) : false))
  const followed = useAppStore((s) => (post ? s.followedUsers.includes(post.author.id) : false))
  const toggleLike = useAppStore((s) => s.toggleLike)
  const toggleCollect = useAppStore((s) => s.toggleCollect)
  const toggleFollow = useAppStore((s) => s.toggleFollow)
  const addHistory = useAppStore((s) => s.addHistory)
  const toast = useToast((s) => s.show)

  const [commentText, setCommentText] = useState("")
  const [localComments, setLocalComments] = useState<Comment[]>(post?.comments ?? [])
  const [sortBy, setSortBy] = useState<SortBy>("hot")
  const [progress, setProgress] = useState(0)
  const [popKey, setPopKey] = useState(0)
  const [collectKey, setCollectKey] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const commentInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (id) addHistory(id)
    setLocalComments(post?.comments ?? [])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  // 阅读进度
  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    if (max > 0) {
      setProgress(Math.min(100, (el.scrollTop / max) * 100))
    }
  }, [])

  const sortedComments = useMemo(() => {
    const arr = [...localComments]
    if (sortBy === "hot") return arr.sort((a, b) => b.likes - a.likes)
    return arr.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [localComments, sortBy])

  if (!post) {
    return (
      <>
        <BackHeader title="内容不存在" />
        <Empty title="帖子已删除" desc="返回看看其他内容" />
      </>
    )
  }

  const cat = CATEGORY_MAP[post.category]
  const related = getPostsByCategory(post.category)
    .filter((p) => p.id !== post.id)
    .slice(0, 6)
  const paragraphs = post.content.split("\n\n")
  const likes = post.likes + (liked ? 1 : 0)
  const collects = post.collects + (collected ? 1 : 0)

  const handleLike = () => {
    toggleLike(post.id)
    setPopKey((k) => k + 1)
    toast(liked ? "已取消点赞" : "点赞成功", liked ? "info" : "like")
  }

  const handleCollect = () => {
    toggleCollect(post.id)
    setCollectKey((k) => k + 1)
    toast(collected ? "已取消收藏" : "已加入收藏", collected ? "info" : "collect")
  }

  const handleFollow = () => {
    toggleFollow(post.author.id)
    toast(followed ? "已取消关注" : `已关注 ${post.author.nickname}`, followed ? "info" : "success")
  }

  const handleShare = () => {
    const url = window.location.href
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(
        () => toast("链接已复制到剪贴板", "success"),
        () => toast("复制失败,请手动复制", "error"),
      )
    } else {
      // 兜底:execCommand
      try {
        const ta = document.createElement("textarea")
        ta.value = url
        document.body.appendChild(ta)
        ta.select()
        document.execCommand("copy")
        document.body.removeChild(ta)
        toast("链接已复制到剪贴板", "success")
      } catch {
        toast("复制失败,请手动复制", "error")
      }
    }
  }

  const handleReply = (c: Comment) => {
    setCommentText(`@${c.user.nickname} `)
    commentInputRef.current?.focus()
    // 滚动到输入框
    commentInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
  }

  const submitComment = () => {
    const text = commentText.trim()
    if (!text) return
    setLocalComments((cs) => [
      {
        id: `local-${Date.now()}`,
        user: {
          id: "me",
          nickname: "硬核新兵",
          avatar: img("简约用户头像 暗调 硬朗", "square"),
          bio: "",
          badges: ["新兵"],
          following: 0,
          followers: 0,
          likes: 0,
        },
        content: text,
        likes: 0,
        createdAt: new Date().toISOString(),
      },
      ...cs,
    ])
    setCommentText("")
    toast("评论已发送", "success")
  }

  return (
    <>
      <BackHeader
        title="详情"
        rightSlot={
          <Link
            to={`/profile/${post.author.id}`}
            className="px-2 py-1 text-[11px] font-mono text-ash-400 hover:text-ember-400"
          >
            主页
          </Link>
        }
      />

      {/* 阅读进度条 */}
      <div className="shrink-0 h-1 bg-carbon-800 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-ember-500 to-volt-400 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar pb-20"
      >
        {/* 图集 */}
        <ImageGallery images={post.images} alt={post.title} />

        {/* 分类色条 */}
        <div className="h-1 w-full bg-gradient-to-r from-ember-500 to-volt-400" />

        {/* 作者卡 */}
        <div className="px-4 py-3 flex items-center gap-3 bg-carbon-900 border-b border-ash-800">
          <UserAvatar user={post.author} size="md" to={`/profile/${post.author.id}`} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-ash-100 text-[14px] truncate">
                {post.author.nickname}
              </span>
              {post.author.isCreator && (
                <span className="text-[9px] font-mono font-bold px-1 py-px bg-volt-400 text-carbon-950 rounded uppercase tracking-wider">
                  creator
                </span>
              )}
            </div>
            <div className="text-[11px] text-ash-400 font-mono">
              {fmt(post.author.followers)} 粉丝 · {fmt(post.author.likes)} 获赞
            </div>
          </div>
          <button
            onClick={handleFollow}
            className={cn(
              "px-3 py-1.5 text-[12px] font-bold uppercase tracking-wider rounded-lg transition-all active:scale-95",
              followed
                ? "border border-ash-700 bg-carbon-800 text-ash-100"
                : "bg-ember-500 text-white shadow-glow hover:bg-ember-600",
            )}
          >
            <span className="flex items-center gap-1">
              {followed ? <Check size={13} /> : <Plus size={13} />}
              {followed ? "已关注" : "关注"}
            </span>
          </button>
        </div>

        {/* 标题 */}
        <div className="px-4 pt-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold tracking-wider uppercase bg-ember-500 text-white rounded">
              {post.category}
            </span>
            <span className="text-[11px] font-mono text-ash-400">{ago(post.createdAt)}</span>
          </div>
          <h1 className="font-display font-bold text-[20px] leading-tight text-ash-100">
            {post.title}
          </h1>
        </div>

        {/* 正文 */}
        <article className="px-4 py-4 space-y-4 text-[15px] leading-[1.8] text-ash-200">
          {paragraphs.map((p, i) => (
            <p key={i} className="whitespace-pre-wrap">
              {p}
            </p>
          ))}
        </article>

        {/* 标签 */}
        <div className="px-4 pb-3 flex flex-wrap gap-1.5">
          {post.topic && (
            <Link
              to={`/search?q=${encodeURIComponent(post.topic)}`}
              className="inline-flex items-center gap-1 px-2 py-1 text-[12px] bg-ember-500/10 text-ember-400 border border-ember-500/30 rounded-lg hover:bg-ember-500 hover:text-white active:scale-95 transition-all"
            >
              <Hash size={11} /> {post.topic}
            </Link>
          )}
          {post.tags.map((t) => (
            <Link
              key={t}
              to={`/search?q=${encodeURIComponent(t)}`}
              className="inline-flex items-center gap-1 px-2 py-1 text-[12px] bg-ember-500/10 text-ember-400 border border-ember-500/30 rounded-lg hover:bg-ember-500 hover:text-white active:scale-95 transition-all"
            >
              <span>#</span>
              {t}
            </Link>
          ))}
        </div>

        {/* 互动统计条 */}
        <div className="px-4 py-2.5 flex items-center gap-4 text-[11px] font-mono text-ash-400 bg-carbon-900 border-y border-ash-800">
          <span><span className="text-ash-100">{fmt(likes)}</span> 点赞</span>
          <span><span className="text-ash-100">{fmt(collects)}</span> 收藏</span>
          <span><span className="text-ash-100">{localComments.length}</span> 评论</span>
          <span className="ml-auto flex items-center gap-1"><MapPin size={10} /> 来自硬核</span>
        </div>

        {/* 值/不值投票 - 什么值得买式值率 */}
        <ValueVote post={post} />

        {/* 评论区 */}
        <section className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-base text-ash-100">评论</h2>
              <span className="text-[11px] font-mono text-ember-400">COMMENTS · {localComments.length}</span>
            </div>
            {/* 排序切换 */}
            <div className="flex items-center gap-1 text-[11px] font-mono">
              <button
                onClick={() => setSortBy("hot")}
                className={cn(
                  "flex items-center gap-1 px-2 py-1 transition-colors",
                  sortBy === "hot" ? "text-ember-400 font-bold" : "text-ash-400 hover:text-ash-100",
                )}
              >
                <Flame size={11} /> 最热
              </button>
              <span className="text-ash-600">/</span>
              <button
                onClick={() => setSortBy("new")}
                className={cn(
                  "flex items-center gap-1 px-2 py-1 transition-colors",
                  sortBy === "new" ? "text-ember-400 font-bold" : "text-ash-400 hover:text-ash-100",
                )}
              >
                <Clock size={11} /> 最新
              </button>
            </div>
          </div>

          {/* 评论输入 */}
          <div className="flex items-center gap-2 mb-5 bg-carbon-900 border border-ash-800 rounded-xl p-1.5 focus-within:border-ember-500 focus-within:shadow-glow transition-all">
            <input
              ref={commentInputRef}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitComment()}
              placeholder="说点硬核的..."
              className="flex-1 bg-transparent px-2 py-1.5 text-[14px] text-ash-100 placeholder:text-ash-500 outline-none"
            />
            <button
              onClick={submitComment}
              disabled={!commentText.trim()}
              className="px-3 py-1.5 text-[12px] font-bold uppercase tracking-wider bg-ember-500 text-white rounded-lg shadow-glow disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed transition-all active:scale-95"
            >
              发送
            </button>
          </div>

          <div className="space-y-5">
            {sortedComments.length === 0 ? (
              <Empty title="还没有评论" desc="来说点硬核的" />
            ) : (
              <>
                {/* 神评论专区 - 虎扑亮评文化精髓 */}
                {(() => {
                  // 点亮数 >= 阈值 或 标记为 lit 的评论进入神评专区
                  const litComments = sortedComments.filter(
                    (c) => (c.lit) || c.likes >= 50,
                  )
                  if (litComments.length === 0) return null
                  return (
                    <div className="mb-4 rounded-xl overflow-hidden border border-ember-500/30 bg-gradient-to-br from-ember-950/40 to-carbon-950">
                      <div className="px-3 py-2 flex items-center gap-1.5 bg-ember-500/10 border-b border-ember-500/20">
                        <Zap size={13} className="text-ember-400" fill="currentColor" />
                        <span className="text-[12px] font-display font-bold text-ember-300">这些评论亮了</span>
                        <span className="text-[9px] font-mono text-ember-500/70 uppercase tracking-widest">TOP LIT</span>
                        <span className="ml-auto text-[10px] font-mono text-ember-400/70">{litComments.length} 条神评</span>
                      </div>
                      <div className="divide-y divide-ember-500/10">
                        {litComments.slice(0, 3).map((c) => (
                          <CommentItem key={c.id} comment={c} highlight onReply={handleReply} />
                        ))}
                      </div>
                    </div>
                  )
                })()}

                {/* 全部评论 */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[11px] font-mono font-bold text-ash-500 tracking-widest uppercase">ALL COMMENTS</span>
                  <div className="flex-1 h-px bg-ash-800" />
                </div>
                {sortedComments.map((c) => <CommentItem key={c.id} comment={c} onReply={handleReply} />)}
              </>
            )}
          </div>
        </section>

        {/* 相关推荐 */}
        {related.length > 0 && (
          <section className="pt-2 pb-4 border-t border-ash-800">
            <div className="px-4 py-3 flex items-center gap-2">
              <h2 className="font-display font-bold text-base text-ash-100">相关推荐</h2>
              <span className="text-[11px] font-mono text-ember-400">RELATED</span>
            </div>
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-4 pb-2">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/detail/${r.id}`}
                  className="shrink-0 w-32 border border-ash-800 bg-carbon-900 rounded-xl shadow-card overflow-hidden hover:border-ember-500/50 hover:-translate-y-0.5 transition-all group"
                >
                  <div className="aspect-square overflow-hidden bg-carbon-800">
                    <SmartImage
                      src={r.cover}
                      alt={r.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-1.5">
                    <p className="text-[11px] leading-snug text-ash-100 line-clamp-2 min-h-[30px] group-hover:text-ember-400 transition-colors">
                      {r.title}
                    </p>
                    <div className="mt-1 text-[10px] font-mono text-ember-400">
                      {fmt(r.likes)} 赞
                    </div>
                  </div>
                  <div className="h-0.5 w-full bg-gradient-to-r from-ember-500 to-volt-400" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* 底部悬浮互动栏 */}
      <div className="shrink-0 bg-carbon-950 border-t border-ash-800 px-3 py-2.5 pb-[max(env(safe-area-inset-bottom),0.625rem)] flex items-center gap-2">
        <button
          onClick={() => {
            const input = document.querySelector<HTMLInputElement>('input[placeholder="说点硬核的..."]')
            input?.focus()
          }}
          className="flex-1 flex items-center gap-3 px-3 py-1.5 border border-ash-800 bg-carbon-900 rounded-full text-ash-400 text-[12px] hover:border-ember-500/50 transition-colors"
        >
          <MessageCircle size={14} className="text-ash-400" />
          <span>说点硬核的...</span>
          {localComments.length > 0 && (
            <span className="ml-auto text-[10px] font-mono text-ash-500">{localComments.length}</span>
          )}
        </button>
        <button
          onClick={handleLike}
          className={cn(
            "flex flex-col items-center justify-center w-12 h-9 transition-all active:scale-90",
            liked ? "text-ember-500" : "text-ash-100 hover:text-ember-400",
          )}
        >
          <Heart key={popKey} size={20} strokeWidth={2} fill={liked ? "currentColor" : "none"} className="animate-pop" />
        </button>
        <button
          onClick={handleCollect}
          className={cn(
            "flex flex-col items-center justify-center w-12 h-9 transition-all active:scale-90",
            collected ? "text-volt-400" : "text-ash-100 hover:text-volt-400",
          )}
        >
          <Bookmark key={collectKey} size={20} strokeWidth={2} fill={collected ? "currentColor" : "none"} className="animate-pop" />
        </button>
        <button
          onClick={handleShare}
          className="flex flex-col items-center justify-center w-12 h-9 text-ash-100 hover:text-ember-400 transition-colors active:scale-90"
        >
          <Share2 size={20} strokeWidth={2} />
        </button>
      </div>
    </>
  )
}
