import { useState } from "react"
import { Link } from "react-router-dom"
import { Heart, Layers } from "lucide-react"
import type { Post } from "@/types"
import { CATEGORY_MAP } from "@/data/categories"
import { fmt, cn } from "@/lib/utils"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import SmartImage from "./SmartImage"

const ratioClass: Record<string, string> = {
  tall: "aspect-[3/4]",
  mid: "aspect-[4/5]",
  short: "aspect-[1/1]",
}

export default function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  const cat = CATEGORY_MAP[post.category]
  const liked = useAppStore((s) => s.likedPosts.includes(post.id))
  const toggleLike = useAppStore((s) => s.toggleLike)
  const toast = useToast((s) => s.show)
  const likes = post.likes + (liked ? 1 : 0)
  const [popKey, setPopKey] = useState(0)

  return (
    <Link
      to={`/detail/${post.id}`}
      className="group block bg-carbon-900 border border-ash-800 rounded-xl shadow-card overflow-hidden hover:border-ember-500/50 hover:-translate-y-1 hover:shadow-glow transition-all duration-200 animate-stagger-in active:translate-y-0"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      {/* 封面 */}
      <div className={cn("relative overflow-hidden bg-gradient-to-br from-carbon-800 to-carbon-900", ratioClass[post.ratio ?? "mid"])}>
        <SmartImage
          src={post.cover}
          alt={post.title}
          className="w-full h-full"
          imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* 顶部分类标签：chip 风格 */}
        <div className="absolute top-2 left-2 flex items-center gap-1">
          <span
            className={cn(
              "px-1.5 py-0.5 text-[10px] font-mono font-bold tracking-wider uppercase bg-carbon-950/80 backdrop-blur text-ash-200 border border-ash-700 rounded-md",
              cat?.accent,
            )}
          >
            {post.category}
          </span>
        </div>
        {/* 图片数量角标：Layers 图标用 ember */}
        {post.images.length > 1 && (
          <div className="absolute top-2 right-2 flex items-center gap-0.5 px-1.5 py-0.5 bg-carbon-950/80 backdrop-blur border border-ash-700 rounded-md text-[10px] font-mono font-bold text-ember-400">
            <Layers size={10} />
            {post.images.length}
          </div>
        )}
        {/* hover 时显示作者头像浮层：深色半透明 + ash 边框 */}
        <div className="absolute inset-x-0 bottom-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="inline-flex items-center gap-1.5 bg-carbon-950/85 backdrop-blur border border-ash-700 px-1.5 py-1 rounded-md">
            <SmartImage
              src={post.author.avatar}
              alt={post.author.nickname}
              className="w-5 h-5 border border-ash-700 overflow-hidden rounded-full"
              imgClassName="w-full h-full object-cover"
            />
            <span className="text-[10px] text-ash-100 font-bold truncate">{post.author.nickname}</span>
          </div>
        </div>
      </div>

      {/* 内容 */}
      <div className="p-2.5">
        <h3 className="text-[13px] leading-snug font-bold text-ash-100 line-clamp-2 min-h-[36px] group-hover:text-ember-400 transition-colors">
          {post.title}
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5 min-w-0">
            <SmartImage
              src={post.author.avatar}
              alt={post.author.nickname}
              className="w-5 h-5 border border-ash-700 overflow-hidden rounded-full"
              imgClassName="w-full h-full object-cover"
              loading="lazy"
            />
            <span className="text-[11px] text-ash-400 truncate group-hover:text-ash-100 transition-colors">
              {post.author.nickname}
            </span>
          </div>
          <button
            onClick={(e) => {
              e.preventDefault()
              toggleLike(post.id)
              toast(liked ? "已取消点赞" : "点赞成功", liked ? "info" : "like")
              if (!liked) setPopKey((k) => k + 1)
            }}
            className={cn(
              "flex items-center gap-1 text-[11px] font-mono font-bold transition-all active:scale-95",
              liked ? "text-ember-400" : "text-ash-400 hover:text-ember-400",
            )}
            aria-label="点赞"
          >
            <Heart
              key={`heart-${popKey}`}
              size={13}
              strokeWidth={2.4}
              fill={liked ? "currentColor" : "none"}
              className={liked ? "animate-pop" : ""}
            />
            <span key={`count-${popKey}`} className={liked ? "animate-pop" : ""}>
              {fmt(likes)}
            </span>
          </button>
        </div>
      </div>

      {/* 分类色条 */}
      <div className="h-0.5 w-full bg-gradient-to-r from-ember-500 to-volt-400" />
    </Link>
  )
}
