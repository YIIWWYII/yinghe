import { Flame, Heart, ThumbsDown, Zap } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"
import type { Comment } from "@/types"
import { fmt, ago, cn } from "@/lib/utils"
import SmartImage from "./SmartImage"
import { useAppStore } from "@/store/useAppStore"

interface Props {
  comment: Comment
  /** 是否为神评论高亮模式（来自亮评专区） */
  highlight?: boolean
  /** 点击回复按钮回调 */
  onReply?: (comment: Comment) => void
}

export default function CommentItem({ comment, highlight, onReply }: Props) {
  const liked = useAppStore((s) => s.likedComments.includes(comment.id))
  const toggleCommentLike = useAppStore((s) => s.toggleCommentLike)
  const isLit = useAppStore((s) => s.litComments.includes(comment.id))
  const toggleLit = useAppStore((s) => s.toggleLit)
  const isBuried = useAppStore((s) => s.buriedComments.includes(comment.id))
  const toggleBury = useAppStore((s) => s.toggleBury)
  const [showReplies, setShowReplies] = useState(true)

  const likes = comment.likes + (liked ? 1 : 0)
  // 点亮数：mock 基础值 + 用户点亮
  const litCount = (comment.lit ? 38 : 0) + (isLit ? 1 : 0)
  // 点灭数
  const buryCount = (comment.dislikes ?? 0) + (isBuried ? 1 : 0)

  return (
    <div
      className={cn(
        "flex gap-2.5 bg-carbon-950 border-b border-ash-800 p-3 animate-fade-in transition-colors",
        highlight && "bg-ember-950/20 border-l-2 border-l-ember-500",
        isLit && !highlight && "bg-ember-950/10",
      )}
    >
      <Link to={`/profile/${comment.user.id}`}>
        <SmartImage
          src={comment.user.avatar}
          alt={comment.user.nickname}
          className="w-8 h-8 border border-ash-700 shrink-0 rounded-full"
          imgClassName="w-full h-full object-cover"
          loading="lazy"
        />
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 flex-wrap">
          <Link
            to={`/profile/${comment.user.id}`}
            className="text-[13px] font-bold text-ash-100 hover:text-ember-400 transition-colors"
          >
            {comment.user.nickname}
          </Link>
          {comment.user.isCreator && (
            <span className="text-[9px] font-mono font-bold px-1 py-px bg-volt-400/15 text-volt-300 uppercase tracking-wider border border-volt-500/30 rounded">
              creator
            </span>
          )}
          {/* 亮评标识：被点亮达到阈值显示火焰徽章 */}
          {litCount >= 10 && (
            <span className="inline-flex items-center gap-0.5 text-[9px] font-mono font-bold px-1 py-px bg-ember-500/15 text-ember-300 uppercase tracking-wider border border-ember-500/40 rounded animate-pop">
              <Flame size={9} strokeWidth={2.5} /> 神评
            </span>
          )}
        </div>
        <p className="mt-0.5 text-[14px] text-ash-200 leading-relaxed whitespace-pre-wrap break-words">
          {comment.content}
        </p>
        <div className="mt-1.5 flex items-center gap-3 text-[11px] text-ash-400">
          <span className="font-mono">{ago(comment.createdAt)}</span>
          <button
            onClick={() => onReply?.(comment)}
            className="font-bold text-ember-400 hover:underline"
          >
            回复
          </button>

          {/* 点亮（亮评）- 虎扑精髓 */}
          <button
            onClick={() => toggleLit(comment.id)}
            className={cn(
              "flex items-center gap-0.5 font-mono font-bold transition-all active:scale-110",
              isLit ? "text-ember-400" : "hover:text-ember-400",
            )}
            title="点亮这条评论"
          >
            <Zap
              size={12}
              fill={isLit ? "currentColor" : "none"}
              strokeWidth={2.4}
              className={cn(isLit && "animate-pop")}
            />
            {litCount > 0 ? fmt(litCount) : "亮"}
          </button>

          {/* 点赞 */}
          <button
            onClick={() => toggleCommentLike(comment.id)}
            className={cn(
              "flex items-center gap-0.5 font-mono font-bold transition-colors",
              liked ? "text-ember-400" : "hover:text-ember-400",
            )}
          >
            <Heart
              size={12}
              fill={liked ? "currentColor" : "none"}
              strokeWidth={2.4}
            />
            {fmt(likes)}
          </button>

          {/* 点灭（踩）- 硬核社区允许负向互动，虎扑声望800解锁概念 */}
          <button
            onClick={() => toggleBury(comment.id)}
            className={cn(
              "ml-auto flex items-center gap-0.5 font-mono font-bold transition-colors",
              isBuried ? "text-ash-100" : "text-ash-500 hover:text-ash-200",
            )}
            title="点灭（不认同）"
          >
            <ThumbsDown
              size={12}
              fill={isBuried ? "currentColor" : "none"}
              strokeWidth={2.2}
            />
            {buryCount > 0 ? fmt(buryCount) : "踩"}
          </button>
        </div>

        {/* 回复 */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-2.5 pl-3 border-l-2 border-ember-500/40 space-y-2.5">
            <button
              onClick={() => setShowReplies((v) => !v)}
              className="text-[11px] font-mono font-bold text-ember-400 hover:underline"
            >
              {showReplies ? "收起回复" : `展开 ${comment.replies.length} 条回复`}
            </button>
            {showReplies &&
              comment.replies.map((r) => <CommentItem key={r.id} comment={r} />)}
          </div>
        )}
      </div>
    </div>
  )
}
