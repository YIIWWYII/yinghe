import { useParams, useNavigate, Link } from "react-router-dom"
import { ChevronLeft, Users, Flame, FileText, ChevronRight } from "lucide-react"
import TopBar from "@/components/TopBar"
import TabBar from "@/components/TabBar"
import SmartImage from "@/components/SmartImage"
import PostCard from "@/components/PostCard"
import Empty from "@/components/Empty"
import { TOPICS } from "@/data/topics"
import { POSTS } from "@/data/posts"
import { fmt, cn } from "@/lib/utils"

export default function TopicDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const topic = TOPICS.find((t) => t.id === id)

  if (!topic) {
    return (
      <div className="flex flex-col h-full bg-carbon-950">
        <TopBar title="话题" showLogo={false} />
        <Empty title="话题不存在" />
        <TabBar />
      </div>
    )
  }

  // 话题相关帖子:用话题名做关键词匹配,或取前 N 篇
  const related = POSTS.slice(0, 8)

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
          <span className="text-[14px] font-bold text-ash-100">话题</span>
        </div>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
        {/* 话题头图 */}
        <div className="relative">
          <SmartImage
            src={topic.cover}
            alt={topic.name}
            className="w-full aspect-[16/9]"
            imgClassName="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/40 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-3">
            <div className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-ember-500/90 text-white rounded text-[9px] font-mono font-bold tracking-widest uppercase mb-1.5">
              <Flame size={9} /> TOPIC
            </div>
            <h1 className="text-[18px] font-display font-bold text-ash-100 leading-tight">{topic.name}</h1>
            <p className="text-[11px] text-ash-300 mt-0.5">{topic.desc}</p>
          </div>
        </div>

        {/* 数据条 */}
        <div className="grid grid-cols-3 gap-px bg-ash-800 border-y border-ash-800">
          <div className="bg-carbon-950 py-2.5 text-center">
            <div className="text-[14px] font-display font-bold text-ember-400">{fmt(topic.participants)}</div>
            <div className="text-[9px] font-mono text-ash-500 uppercase">参与</div>
          </div>
          <div className="bg-carbon-950 py-2.5 text-center">
            <div className="text-[14px] font-display font-bold text-volt-400">{fmt(topic.posts)}</div>
            <div className="text-[9px] font-mono text-ash-500 uppercase">内容</div>
          </div>
          <div className="bg-carbon-950 py-2.5 text-center">
            <div className="text-[14px] font-display font-bold text-ash-100">{topic.hot}</div>
            <div className="text-[9px] font-mono text-ash-500 uppercase">热度</div>
          </div>
        </div>

        {/* 参与入口 */}
        <div className="px-3 py-2">
          <Link
            to="/publish"
            className="flex items-center gap-2.5 p-2.5 surface rounded-xl hover:border-ember-500/50 transition-all active:scale-[0.99]"
          >
            <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-ember-500/15 border border-ember-500/30">
              <FileText size={16} className="text-ember-400" />
            </div>
            <div className="flex-1">
              <div className="text-[12px] font-bold text-ash-100">参与话题</div>
              <div className="text-[10px] text-ash-500">发布内容带上「{topic.name}」即可参与</div>
            </div>
            <ChevronRight size={16} className="text-ash-500" />
          </Link>
        </div>

        {/* 话题内容 */}
        <div className="px-3 pb-4">
          <div className="flex items-center gap-1.5 mb-2 mt-1">
            <Users size={12} className="text-ember-400" />
            <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">
              RELATED · 相关内容 {related.length}
            </span>
            <div className="flex-1 h-px bg-ash-800" />
          </div>
          <div className="space-y-2">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      </div>
      <TabBar />
    </div>
  )
}
