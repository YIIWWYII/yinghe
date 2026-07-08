import { useMemo, useState, useCallback, useEffect } from "react"
import { Link } from "react-router-dom"
import TopBar from "@/components/TopBar"
import CategoryTabs from "@/components/CategoryTabs"
import HomeBanner from "@/components/HomeBanner"
import PostCard from "@/components/PostCard"
import TabBar from "@/components/TabBar"
import Empty from "@/components/Empty"
import ScrollContainer from "@/components/ScrollContainer"
import SmartImage from "@/components/SmartImage"
import { getPostsByCategory, POSTS } from "@/data/posts"
import { CATEGORY_MAP } from "@/data/categories"
import { fmt, cn } from "@/lib/utils"
import { Flame, Sparkles, RefreshCw, ChevronRight, TrendingUp } from "lucide-react"

export default function Home() {
  const [active, setActive] = useState("推荐")
  const [refreshKey, setRefreshKey] = useState(0)
  const [displayCount, setDisplayCount] = useState(6)
  const posts = useMemo(() => getPostsByCategory(active), [active])

  // 推荐流：按点赞数排序，混合各分类
  const sortedPosts = useMemo(() => {
    if (active === "推荐") {
      return [...posts].sort((a, b) => b.likes - a.likes)
    }
    return posts
  }, [posts, active])

  // 今日精选：跨分类取高热度内容（仅推荐页展示）
  const todaysPicks = useMemo(() => {
    return [...POSTS]
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 6)
  }, [])

  const handleRefresh = useCallback(async () => {
    setRefreshKey((k) => k + 1)
  }, [])

  // 切换分类或刷新时重置已展示数量
  useEffect(() => {
    setDisplayCount(6)
  }, [active, refreshKey])

  const handleLoadMore = useCallback(() => {
    setDisplayCount((c) => c + 4)
  }, [])

  const visiblePosts = useMemo(
    () => sortedPosts.slice(0, displayCount),
    [sortedPosts, displayCount],
  )
  const hasMore = displayCount < sortedPosts.length

  return (
    <div className="flex flex-col h-full bg-carbon-950">
      <TopBar />
      <CategoryTabs active={active} onChange={setActive} />

      <ScrollContainer
        className="flex-1"
        key={active + refreshKey}
        onRefresh={handleRefresh}
        onLoadMore={sortedPosts.length > 0 ? handleLoadMore : undefined}
        hasMore={hasMore}
      >
        {active === "推荐" && (
          <>
            <HomeBanner />

            {/* 今日精选 - 横向滚动 */}
            <section className="pt-3 pb-1">
              <div className="px-3 flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <Sparkles size={14} className="text-ember-400" strokeWidth={2.5} />
                  <span className="font-display font-bold text-[14px] text-ash-100 uppercase">今日精选</span>
                  <span className="text-[10px] font-mono text-ember-400 tracking-widest uppercase font-bold">PICKS</span>
                </div>
                <Link
                  to="/discover"
                  className="flex items-center gap-0.5 text-[11px] font-mono font-bold text-ash-100 border border-ash-700 bg-carbon-900 px-2 py-0.5 rounded-full hover:border-ember-500 hover:text-ember-400 active:scale-95 transition-all"
                >
                  更多 <ChevronRight size={12} strokeWidth={2.5} />
                </Link>
              </div>
              <div className="flex gap-2 overflow-x-auto no-scrollbar px-3 pb-1">
                {todaysPicks.map((p, i) => {
                  const cat = CATEGORY_MAP[p.category]
                  return (
                    <Link
                      key={p.id}
                      to={`/detail/${p.id}`}
                      className="shrink-0 w-[140px] group animate-stagger-in"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <div className="relative bg-carbon-900 border border-ash-800 rounded-xl shadow-card overflow-hidden group-hover:shadow-glow group-hover:-translate-y-0.5 transition-all">
                        <div className="relative aspect-[4/5] overflow-hidden bg-carbon-800">
                          <SmartImage
                            src={p.cover}
                            alt={p.title}
                            className="w-full h-full"
                            imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {/* 排名角标 */}
                          <div
                            className={cn(
                              "absolute top-1.5 left-1.5 w-5 h-5 flex items-center justify-center text-[10px] font-mono font-bold rounded-full",
                              i === 0
                                ? "bg-ember-500 text-white animate-pop"
                                : i <= 2
                                  ? "bg-volt-400 text-carbon-950"
                                  : "bg-ember-500 text-white",
                            )}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </div>
                          {/* 分类标签 */}
                          <span
                            className={cn(
                              "absolute top-1.5 right-1.5 px-1 py-0.5 text-[9px] font-mono font-bold tracking-wider uppercase bg-volt-400 text-carbon-950 rounded",
                            )}
                          >
                            {p.category}
                          </span>
                        </div>
                        {/* 底部信息 */}
                        <div className="p-1.5">
                          <p className="text-[11px] leading-tight text-ash-100 font-bold line-clamp-2 group-hover:text-ember-400 transition-colors">
                            {p.title}
                          </p>
                          <div className="mt-1 flex items-center gap-2 text-[9px] font-mono text-ash-400">
                            <span className="flex items-center gap-0.5">
                              <Flame size={8} className="text-ember-400" />
                              <span className="text-ember-400">{fmt(p.likes)}</span>
                            </span>
                            <span className="truncate">{p.author.nickname}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>

            {/* 分隔线 */}
            <div className="px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="h-0 flex-1 border-t border-ash-800" />
                <TrendingUp size={14} className="text-ember-400" strokeWidth={2.5} />
                <span className="h-0 flex-1 border-t border-ash-800" />
              </div>
            </div>
          </>
        )}

        {/* 趋势标签条 */}
        <div className="relative">
          <div className="px-3 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="shrink-0 flex items-center gap-1 text-[10px] font-mono text-ember-400 tracking-widest uppercase font-bold">
              <Flame size={11} strokeWidth={2.5} /> TRENDING
            </span>
            {["客制化键盘", "AMG改装", "原色丹宁", "硬拉300kg", "AJ实战", "雪山攀登", "独游推荐"].map(
              (t) => (
                <Link
                  key={t}
                  to={`/search?q=${encodeURIComponent(t)}`}
                  className="shrink-0 text-[11px] text-ash-200 border border-ash-700 bg-carbon-800 px-2 py-0.5 hover:border-ember-500 hover:text-ember-400 cursor-pointer transition-colors font-mono rounded-full"
                >
                  #{t}
                </Link>
              ),
            )}
          </div>
          {/* 左渐隐遮罩 */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-carbon-950 to-transparent" />
          {/* 右渐隐遮罩 */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-carbon-950 to-transparent" />
        </div>

        {/* 猜你喜欢 - 分区标题 */}
        <div className="px-3 pt-2 pb-1 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-bold text-[15px] text-ash-100 uppercase">
              {active === "推荐" ? "猜你喜欢" : active}
            </span>
            <span className="text-[10px] font-mono text-ember-400 tracking-widest uppercase font-bold">
              {active === "推荐" ? "FOR YOU" : "FEED"}
            </span>
          </div>
          <button
            onClick={() => setRefreshKey((k) => k + 1)}
            className="flex items-center gap-1 text-[11px] font-mono font-bold text-ash-100 border border-ash-700 bg-carbon-900 px-2 py-0.5 rounded-full hover:border-ember-500 hover:text-ember-400 active:scale-95 transition-all"
          >
            <RefreshCw size={11} className="hover:rotate-180 transition-transform duration-500" />
            换一批
          </button>
        </div>

        {/* 瀑布流 */}
        {sortedPosts.length === 0 ? (
          <Empty title="该分类暂无内容" desc="切换其他分类看看" />
        ) : (
          <div className="px-2 pb-4 columns-2 gap-2 [column-fill:_balance]">
            {visiblePosts.map((p, i) => (
              <div key={p.id} className="break-inside-avoid mb-2">
                <PostCard post={p} index={i} />
              </div>
            ))}
          </div>
        )}
      </ScrollContainer>

      <TabBar />
    </div>
  )
}
