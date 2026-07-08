import { useMemo, useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { Search as SearchIcon, TrendingUp, X, Clock, Flame, ArrowDownWideNarrow } from "lucide-react"
import { searchPosts } from "@/data/posts"
import { CATEGORIES } from "@/data/categories"
import { useAppStore } from "@/store/useAppStore"
import PostCard from "@/components/PostCard"
import BackHeader from "@/components/BackHeader"
import Empty from "@/components/Empty"

const HOT_SEARCHES = [
  "客制化键盘",
  "AMG改装",
  "硬拉300kg",
  "原色丹宁",
  "AJ实战",
  "雪山攀登",
  "独游推荐",
  "万元机械表",
  "球鞋收纳",
  "桌面改造",
]

// 热搜排名配色：1=橙 / 2=黄绿 / 3=灰 / 4+=灰
const RANK_COLORS = [
  "text-ember-400",
  "text-volt-400",
  "text-ash-300",
  "text-ash-400",
]

// 热搜前3名趋势标签
const TREND_TAGS = [
  { label: "HOT", className: "bg-ember-500 text-white" },
  { label: "NEW", className: "bg-volt-400 text-carbon-950" },
  { label: "🔥", className: "bg-ember-500/15" },
]

// 分类筛选 tabs：全部 + 除"推荐"外的所有分类
const FILTER_TABS: { key: string; label: string }[] = [
  { key: "全部", label: "全部" },
  ...CATEGORIES.filter((c) => c.key !== "推荐").map((c) => ({ key: c.key, label: c.label })),
]

type SortBy = "hot" | "new"

export default function Search() {
  const [searchParams] = useSearchParams()
  const [kw, setKw] = useState("")
  const [searched, setSearched] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string>("全部")
  const [sortBy, setSortBy] = useState<SortBy>("hot")
  const searchHistory = useAppStore((s) => s.searchHistory)
  const addSearch = useAppStore((s) => s.addSearch)
  const clearSearch = useAppStore((s) => s.clearSearch)
  const removeSearch = useAppStore((s) => s.removeSearch)

  // 支持 ?q= 自动搜索(从 TRENDING 标签等入口跳来)
  useEffect(() => {
    const q = searchParams.get("q")
    if (q) {
      setKw(q)
      setSearched(true)
      setActiveCategory("全部")
      addSearch(q)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const allResults = useMemo(() => (searched ? searchPosts(kw) : []), [searched, kw])

  const results = useMemo(() => {
    let r = allResults
    if (activeCategory !== "全部") {
      r = r.filter((p) => p.category === activeCategory)
    }
    return [...r].sort((a, b) => {
      if (sortBy === "hot") return b.likes - a.likes
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  }, [allResults, activeCategory, sortBy])

  const doSearch = (keyword: string) => {
    const k = keyword.trim()
    if (!k) return
    setKw(k)
    setSearched(true)
    setActiveCategory("全部")
    addSearch(k)
  }

  return (
    <>
      <BackHeader
        title=""
        rightSlot={
          <button
            onClick={() => doSearch(kw)}
            className="px-3 py-1.5 text-[12px] font-bold uppercase tracking-wider bg-ember-500 text-white rounded-lg shadow-glow active:scale-95 transition-all"
          >
            搜索
          </button>
        }
      />

      {/* 搜索框 */}
      <div className="px-4 py-3 border-b border-ash-800">
        <div className="flex items-center gap-2 border border-ash-800 bg-carbon-900 rounded-xl px-3 py-2.5 focus-within:border-ember-500 transition-colors">
          <SearchIcon size={16} className="text-ember-400" />
          <input
            value={kw}
            onChange={(e) => {
              setKw(e.target.value)
              setSearched(false)
            }}
            onKeyDown={(e) => e.key === "Enter" && doSearch(kw)}
            autoFocus
            placeholder="搜索内容 / 用户 / 标签"
            className="flex-1 bg-transparent text-[14px] text-ash-100 placeholder:text-ash-500 outline-none"
          />
          {kw && (
            <button onClick={() => { setKw(""); setSearched(false) }}>
              <X size={14} className="text-ash-400 hover:text-ash-100" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
        {!searched ? (
          <div className="px-4 py-4 space-y-6">
            {/* 搜索历史 */}
            {searchHistory.length > 0 && (
              <section className="animate-fade-in">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="flex items-center gap-1.5 text-[11px] font-mono text-ash-400 tracking-widest uppercase font-bold">
                    <Clock size={12} /> 搜索历史
                  </h3>
                  <button onClick={clearSearch} className="text-[11px] text-ash-400 hover:text-ember-500 font-mono font-bold">
                    清空
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {searchHistory.map((h) => (
                    <div
                      key={h}
                      className="group flex items-center gap-0.5 pl-2.5 pr-1 py-1 text-[12px] text-ash-200 border border-ash-700 bg-carbon-900 rounded-full hover:border-ember-500 hover:text-ember-400 transition-all"
                    >
                      <button onClick={() => doSearch(h)} className="active:scale-95 transition-all">
                        {h}
                      </button>
                      <button
                        onClick={() => removeSearch(h)}
                        aria-label={`删除 ${h}`}
                        className="p-0.5 rounded-full hover:bg-ash-800 transition-colors"
                      >
                        <X size={12} className="text-ash-500 group-hover:text-ember-400" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 热门搜索 */}
            <section className="animate-fade-in">
              <h3 className="flex items-center gap-1.5 text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold mb-3">
                <Flame size={12} /> 热门搜索
              </h3>
              <div className="grid grid-cols-2 gap-1.5">
                {HOT_SEARCHES.map((h, i) => (
                  <button
                    key={h}
                    onClick={() => doSearch(h)}
                    className="flex items-center gap-3 py-2 px-2 border border-ash-800 bg-carbon-900 rounded-lg shadow-card hover:border-ember-500/50 hover:-translate-y-0.5 transition-all group"
                  >
                    <span
                      className={
                        "font-display font-bold text-[15px] w-6 text-center " +
                        (RANK_COLORS[i] ?? "text-ash-400")
                      }
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-left text-[13px] text-ash-100 group-hover:text-ember-400 transition-colors">
                      {h}
                    </span>
                    {i < 3 ? (
                      <span
                        className={
                          "px-1 py-0.5 text-[9px] font-mono font-bold rounded leading-none " +
                          TREND_TAGS[i].className
                        }
                      >
                        {TREND_TAGS[i].label}
                      </span>
                    ) : (
                      <TrendingUp size={11} className="text-ash-500 group-hover:text-ember-400" />
                    )}
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : allResults.length === 0 ? (
          <Empty
            title={`没有找到 "${kw}" 相关内容`}
            desc="换个关键词试试"
            action={
              <button
                onClick={() => { setKw(""); setSearched(false) }}
                className="btn-outline px-4 py-1.5 text-[11px] rounded-lg"
              >
                重新搜索
              </button>
            }
          />
        ) : (
          <div className="px-3 py-3">
            {/* 结果统计 + 排序切换 */}
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[11px] font-mono text-ash-400 tracking-wider">
                找到 <span className="text-ember-400 font-bold">{results.length}</span> 条结果 · "{kw}"
              </div>
              <div className="flex items-center gap-0.5 text-[11px] font-mono">
                <ArrowDownWideNarrow size={12} className="text-ash-500" />
                <button
                  onClick={() => setSortBy("hot")}
                  className={
                    "px-1.5 py-0.5 rounded transition-colors " +
                    (sortBy === "hot"
                      ? "text-ember-400 font-bold"
                      : "text-ash-400 hover:text-ash-100")
                  }
                >
                  最热
                </button>
                <span className="text-ash-600">/</span>
                <button
                  onClick={() => setSortBy("new")}
                  className={
                    "px-1.5 py-0.5 rounded transition-colors " +
                    (sortBy === "new"
                      ? "text-ember-400 font-bold"
                      : "text-ash-400 hover:text-ash-100")
                  }
                >
                  最新
                </button>
              </div>
            </div>

            {/* 分类筛选 tabs */}
            <div className="mb-3 -mx-3 px-3 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5 w-max">
                {FILTER_TABS.map((tab) => {
                  const active = activeCategory === tab.key
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveCategory(tab.key)}
                      className={
                        "px-3 py-1 text-[12px] font-bold rounded-full whitespace-nowrap transition-all " +
                        (active
                          ? "bg-ember-500 text-white shadow-glow"
                          : "border border-ash-700 bg-carbon-900 text-ash-200 hover:border-ember-500 hover:text-ember-400")
                      }
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {results.length === 0 ? (
              <Empty
                title={`"${activeCategory}" 分类下没有结果`}
                desc="试试其他分类或查看全部"
                action={
                  <button
                    onClick={() => setActiveCategory("全部")}
                    className="btn-outline px-4 py-1.5 text-[11px] rounded-lg"
                  >
                    查看全部
                  </button>
                }
              />
            ) : (
              <div className="columns-2 gap-2 [column-fill:_balance]">
                {results.map((p, i) => (
                  <div key={p.id} className="break-inside-avoid mb-2">
                    <PostCard post={p} index={i} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}
