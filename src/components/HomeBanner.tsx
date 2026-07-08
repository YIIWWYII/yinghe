import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { TrendingUp, ChevronRight, Flame } from "lucide-react"
import { TOPICS } from "@/data/topics"
import { fmt } from "@/lib/utils"
import SmartImage from "./SmartImage"

export default function HomeBanner() {
  const [idx, setIdx] = useState(0)
  const slides = TOPICS.slice(0, 5)

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 4500)
    return () => clearInterval(t)
  }, [slides.length])

  const current = slides[idx]

  return (
    <div className="px-3 pt-3 pb-1">
      <Link
        to={`/topic/${current.id}`}
        className="relative block aspect-[16/10] overflow-hidden bg-carbon-900 border border-ash-800 rounded-2xl shadow-card group hover:-translate-y-0.5 hover:shadow-glow transition-all"
      >
        {/* 背景图 */}
        <SmartImage
          key={current.id}
          src={current.cover}
          alt={current.name}
          className="absolute inset-0 w-full h-full"
          imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="eager"
        />
        {/* 深色渐变叠加层：保证文字可读 */}
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/55 to-carbon-950/10 pointer-events-none" />

        {/* 左右导航箭头：深色底 ash 边框 */}
        <button
          onClick={(e) => { e.preventDefault(); setIdx((i) => (i - 1 + slides.length) % slides.length) }}
          className="absolute left-1 top-1/2 -translate-y-1/2 w-7 h-7 bg-carbon-950/70 backdrop-blur border border-ash-700 text-ash-100 hover:bg-ember-500 hover:border-ember-500 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 rounded-full"
          aria-label="上一个"
        >
          <ChevronRight size={14} className="rotate-180" strokeWidth={2.5} />
        </button>
        <button
          onClick={(e) => { e.preventDefault(); setIdx((i) => (i + 1) % slides.length) }}
          className="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 bg-carbon-950/70 backdrop-blur border border-ash-700 text-ash-100 hover:bg-ember-500 hover:border-ember-500 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 rounded-full"
          aria-label="下一个"
        >
          <ChevronRight size={14} strokeWidth={2.5} />
        </button>

        {/* 内容布局：顶部标签 + 底部主信息 */}
        <div className="relative h-full flex flex-col justify-between p-3.5">
          {/* 顶部：标签 + 编号 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-volt-300 tracking-widest uppercase">
              <TrendingUp size={12} strokeWidth={2.5} />
              <span>HOT TOPIC</span>
            </div>
            <div className="px-1.5 py-0.5 bg-carbon-950/70 backdrop-blur border border-ash-700 text-[10px] font-mono font-bold text-ash-100 rounded-md">
              {String(idx + 1).padStart(2, "0")}<span className="text-ash-400">/{String(slides.length).padStart(2, "0")}</span>
            </div>
          </div>

          {/* 底部：标题区 + 数据行动组 */}
          <div>
            <h2 className="font-display font-bold text-[19px] text-white leading-tight line-clamp-1 uppercase">
              {current.name}
            </h2>
            <p className="mt-0.5 text-[11px] text-ash-200 line-clamp-1">{current.desc}</p>

            {/* 数据 + 行动 横向分组 */}
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-3 text-[11px] font-mono font-bold text-ash-100">
                <span>
                  <span className="text-volt-300">{fmt(current.participants)}</span> 参与
                </span>
                <span className="h-2.5 w-px bg-ash-700" />
                <span>
                  <span className="text-volt-300">{fmt(current.posts)}</span> 内容
                </span>
                <span className="h-2.5 w-px bg-ash-700" />
                <span className="flex items-center gap-0.5 text-ember-400">
                  <Flame size={10} /> {current.hot}
                </span>
              </div>
              <span className="flex items-center gap-0.5 text-[11px] font-mono font-bold text-ember-400 group-hover:translate-x-0.5 transition-transform">
                查看 <ChevronRight size={12} />
              </span>
            </div>
          </div>
        </div>

        {/* 底部圆点指示器：ash/ember */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex gap-1">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.preventDefault()
                setIdx(i)
              }}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-4 bg-ember-500" : "w-1.5 bg-ash-600"}`}
              aria-label={`slide ${i + 1}`}
            />
          ))}
        </div>
      </Link>
    </div>
  )
}
