import { ThumbsUp, ThumbsDown, Minus } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { cn } from "@/lib/utils"
import type { Post } from "@/types"

/**
 * 值/不值投票组件（什么值得买式值率）
 * 硬核用户的消费决策表态
 */
export default function ValueVote({ post }: { post: Post }) {
  const vote = useAppStore((s) => s.getPostVote(post.id))
  const votePost = useAppStore((s) => s.votePost)
  const toast = useToast((s) => s.show)

  // 基础票数 + 用户票
  const baseUp = post.upvotes ?? 156
  const baseDown = post.downvotes ?? 12
  const upvotes = baseUp + (vote === "up" ? 1 : 0)
  const downvotes = baseDown + (vote === "down" ? 1 : 0)
  const total = upvotes + downvotes
  const rate = total > 0 ? Math.round((upvotes / total) * 100) : 50

  const handleVote = (v: "up" | "down") => {
    const prev = vote
    votePost(post.id, v)
    if (prev !== v) {
      toast(v === "up" ? "已投「值」" : "已投「不值」", v === "up" ? "success" : "info")
    }
  }

  return (
    <div className="mx-3 my-3 surface rounded-xl overflow-hidden">
      {/* 值率条 */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono font-bold text-ash-400 tracking-widest uppercase">
              VALUE RATE · 值率
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className={cn(
              "font-display font-bold text-lg",
              rate >= 70 ? "text-volt-400" : rate >= 50 ? "text-ember-400" : "text-ash-300",
            )}>
              {rate}%
            </span>
            <span className="text-[10px] font-mono text-ash-500">值</span>
          </div>
        </div>

        {/* 双向进度条 */}
        <div className="flex h-2 rounded-full overflow-hidden bg-carbon-800">
          <div
            className="bg-gradient-to-r from-volt-500 to-volt-400 transition-all duration-500"
            style={{ width: `${rate}%` }}
          />
          <div
            className="bg-gradient-to-r from-ash-600 to-ash-700 transition-all duration-500"
            style={{ width: `${100 - rate}%` }}
          />
        </div>

        <div className="mt-1.5 flex justify-between text-[10px] font-mono">
          <span className="text-volt-400">{upvotes} 人觉得值</span>
          <span className="text-ash-500">{downvotes} 人觉得不值</span>
        </div>
      </div>

      {/* 投票按钮 */}
      <div className="grid grid-cols-3 gap-px bg-ash-800">
        <button
          onClick={() => handleVote("up")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 py-2.5 transition-all active:scale-95",
            vote === "up"
              ? "bg-volt-500/20 text-volt-400"
              : "bg-carbon-900 text-ash-300 hover:bg-carbon-800",
          )}
        >
          <ThumbsUp
            size={16}
            fill={vote === "up" ? "currentColor" : "none"}
            strokeWidth={2.2}
            className={cn(vote === "up" && "animate-pop")}
          />
          <span className="text-[11px] font-bold">值</span>
        </button>

        <button
          onClick={() => {
            if (vote) votePost(post.id, vote) // 撤销
            toast("已撤销投票", "info")
          }}
          disabled={!vote}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 py-2.5 transition-all",
            vote ? "bg-carbon-900 text-ash-300 hover:bg-carbon-800 active:scale-95" : "bg-carbon-900 text-ash-600 cursor-not-allowed",
          )}
        >
          <Minus size={16} strokeWidth={2.2} />
          <span className="text-[11px] font-bold">撤销</span>
        </button>

        <button
          onClick={() => handleVote("down")}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 py-2.5 transition-all active:scale-95",
            vote === "down"
              ? "bg-ash-700/40 text-ash-100"
              : "bg-carbon-900 text-ash-500 hover:bg-carbon-800",
          )}
        >
          <ThumbsDown
            size={16}
            fill={vote === "down" ? "currentColor" : "none"}
            strokeWidth={2.2}
            className={cn(vote === "down" && "animate-pop")}
          />
          <span className="text-[11px] font-bold">不值</span>
        </button>
      </div>
    </div>
  )
}
