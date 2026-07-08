import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import {
  ImagePlus,
  X,
  Hash,
  Eye,
  Globe,
  Lock,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { CATEGORIES } from "@/data/categories"
import { TOPICS } from "@/data/topics"
import { img, cn } from "@/lib/utils"
import { useAppStore } from "@/store/useAppStore"
import BackHeader from "@/components/BackHeader"
import SmartImage from "@/components/SmartImage"
import type { Category } from "@/types"

// 备选素材图池（发布页 mock 上传用）
const SAMPLE_PROMPTS = [
  "硬核工业风 暗调 橙色光 兴趣装备",
  "机械键盘 特写 暗调 工业风",
  "皮革制品 复古 暗调 工业风",
  "手表机芯 特写 暗调 齿轮",
  "汽车引擎 蓝色 暗调 性能",
  "健身器材 铁片 暗调 工业风",
  "户外装备 收纳 暗调 工业风",
  "球鞋 特写 暗调 工业风",
  "游戏外设 RGB 暗调 工业风",
]

const MAX_TITLE = 40

export default function Publish() {
  const navigate = useNavigate()
  const addMyPost = useAppStore((s) => s.addMyPost)
  const [images, setImages] = useState<string[]>([])
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState<Category | null>(null)
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState("")
  const [topic, setTopic] = useState<string | null>(null)
  const [visible, setVisible] = useState<"public" | "private">("public")
  const [published, setPublished] = useState(false)

  // 图片拖拽排序状态
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  // 草稿自动保存提示
  const [draftSaved, setDraftSaved] = useState(false)

  // 监听 title / content 变化，模拟 debounce 草稿保存
  useEffect(() => {
    if (!title && !content) {
      setDraftSaved(false)
      return
    }
    const t = setTimeout(() => setDraftSaved(true), 800)
    return () => clearTimeout(t)
  }, [title, content])

  const addImage = () => {
    const prompt = SAMPLE_PROMPTS[(images.length + Math.floor(Math.random() * 5)) % SAMPLE_PROMPTS.length]
    // 每次生成时加入随机后缀，确保不同图片
    setImages((arr) => [...arr, img(prompt + Date.now(), "square")])
  }
  const removeImage = (i: number) => setImages((arr) => arr.filter((_, idx) => idx !== i))

  // 点击箭头移动图片顺序
  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return
    setImages((arr) => {
      const next = [...arr]
      const [moved] = next.splice(from, 1)
      next.splice(to, 0, moved)
      return next
    })
  }

  const handleDragEnd = () => {
    setDragIndex(null)
    setDragOverIndex(null)
  }

  const addTag = () => {
    const t = tagInput.trim()
    if (t && !tags.includes(t) && tags.length < 5) setTags((arr) => [...arr, t])
    setTagInput("")
  }

  const canPublish = title.trim() && content.trim() && category && images.length > 0

  // 发布前预检：缺失的必填项
  const missing: string[] = []
  if (images.length === 0) missing.push("图片")
  if (!title.trim()) missing.push("标题")
  if (!content.trim()) missing.push("正文")
  if (!category) missing.push("分类")

  const handlePublish = () => {
    if (!canPublish) return
    const pid = `mypost-${Date.now()}`
    addMyPost(pid)
    setPublished(true)
    setTimeout(() => navigate(`/profile`), 1100)
  }

  if (published) {
    return (
      <>
        <BackHeader title="发布" />
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          {/* 打勾 + ember 辉光脉冲 */}
          <div className="relative flex items-center justify-center">
            {/* 外层柔和辉光脉冲 */}
            <div className="absolute w-32 h-32 rounded-full bg-ember-500/30 blur-2xl animate-pulse" />
            {/* 扩散光环 */}
            <div className="absolute w-20 h-20 rounded-full border-2 border-ember-400/60 animate-ping" />
            {/* 主圆 */}
            <div className="relative w-20 h-20 bg-ember-500 rounded-full shadow-glow flex items-center justify-center text-white animate-scale-in">
              <Check size={40} strokeWidth={3} />
            </div>
          </div>
          <div className="text-center animate-fade-in">
            <div className="font-display font-bold text-xl text-ash-100">已发布</div>
            <div className="mt-1 text-[12px] font-mono text-ash-400 tracking-wider">
              POSTED · 跳转个人主页
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <BackHeader
        title="发布内容"
        rightSlot={
          <button
            onClick={handlePublish}
            disabled={!canPublish}
            className={cn(
              "px-3 py-1.5 text-[12px] font-bold uppercase tracking-wider rounded-lg border transition-all",
              canPublish
                ? "bg-ember-500 text-white border-ember-500 shadow-glow active:scale-95"
                : "bg-carbon-800 text-ash-500 border-ash-800 cursor-not-allowed",
            )}
          >
            发布
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar pb-6">
        {/* 草稿自动保存提示 */}
        {draftSaved && (
          <div className="px-4 pt-2 flex items-center gap-1.5 animate-fade-in">
            <Check size={11} className="text-volt-400" strokeWidth={3} />
            <span className="text-[10px] font-mono text-ash-500">草稿已自动保存</span>
          </div>
        )}

        {/* 图片上传九宫格 */}
        <section className="px-4 pt-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold">01 / IMAGES</span>
            <span className="text-[11px] text-ash-400">首图为封面，最多9张，可拖拽排序</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {images.map((src, i) => (
              <div
                key={src}
                draggable
                onDragStart={() => setDragIndex(i)}
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragOverIndex(i)
                }}
                onDrop={() => {
                  if (dragIndex !== null && dragIndex !== i) {
                    setImages((arr) => {
                      const next = [...arr]
                      const [moved] = next.splice(dragIndex, 1)
                      next.splice(i, 0, moved)
                      return next
                    })
                  }
                  handleDragEnd()
                }}
                onDragEnd={handleDragEnd}
                className={cn(
                  "relative aspect-square border bg-carbon-900 rounded-lg overflow-hidden group animate-scale-in cursor-grab active:cursor-grabbing transition-all",
                  dragIndex === i
                    ? "opacity-40 border-ember-500"
                    : "border-ash-800",
                  dragOverIndex === i && dragIndex !== i && "border-ember-500 ring-2 ring-ember-500/40",
                )}
              >
                <SmartImage
                  src={src}
                  alt=""
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover"
                  loading="lazy"
                />
                {i === 0 && (
                  <span className="absolute top-1 left-1 px-1 py-0.5 bg-volt-400 text-carbon-950 text-[9px] font-bold font-mono tracking-wider rounded">
                    COVER
                  </span>
                )}
                {/* 左移 */}
                {i > 0 && (
                  <button
                    onClick={() => moveImage(i, i - 1)}
                    className="absolute left-1 top-1/2 -translate-y-1/2 w-5 h-5 bg-carbon-950/80 text-white border border-ash-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded"
                    aria-label="左移"
                  >
                    <ChevronLeft size={12} />
                  </button>
                )}
                {/* 右移 */}
                {i < images.length - 1 && (
                  <button
                    onClick={() => moveImage(i, i + 1)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 w-5 h-5 bg-carbon-950/80 text-white border border-ash-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded"
                    aria-label="右移"
                  >
                    <ChevronRight size={12} />
                  </button>
                )}
                <button
                  onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 w-5 h-5 bg-carbon-950 text-white border border-ash-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded"
                  aria-label="删除"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {images.length < 9 && (
              <button
                onClick={addImage}
                className="aspect-square border border-dashed border-ash-700 bg-carbon-900 text-ash-400 hover:border-ember-500 hover:text-ember-400 flex flex-col items-center justify-center gap-1 transition-colors rounded-lg"
              >
                <ImagePlus size={22} strokeWidth={1.5} />
                <span className="text-[10px] font-mono">添加</span>
              </button>
            )}
          </div>
        </section>

        <div className="my-4 border-t border-ash-800" />

        {/* 标题 */}
        <section className="px-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold">02 / TITLE</div>
            <span className="text-[10px] font-mono text-ash-500">{title.length}/{MAX_TITLE}</span>
          </div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="一句话抓眼球..."
            maxLength={MAX_TITLE}
            className="w-full bg-transparent border-b border-ash-700 focus:border-ember-500 outline-none py-2 font-display font-bold text-[18px] text-ash-100 placeholder:text-ash-500 transition-colors"
          />
        </section>

        {/* 正文 */}
        <section className="px-4 pt-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="把硬核的内容说清楚&#10;用空行分段，越硬越好..."
            rows={6}
            className="w-full bg-carbon-900 border border-ash-800 rounded-lg focus:border-ember-500 outline-none p-3 text-[14px] text-ash-100 placeholder:text-ash-500 resize-none transition-colors"
          />
          <div className="mt-1 flex justify-end">
            <span className="text-[10px] font-mono text-ash-500">{content.length} 字</span>
          </div>
        </section>

        <div className="my-4 border-t border-ash-800" />

        {/* 分类选择 */}
        <section className="px-4">
          <div className="text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold mb-2">03 / CATEGORY</div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => c.key !== "推荐").map((c) => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key as Category)}
                className={cn(
                  "px-3 py-1.5 text-[13px] font-medium rounded-full border transition-all",
                  category === c.key
                    ? "bg-ember-500 text-white border-ember-500 shadow-glow"
                    : "border-ash-700 bg-carbon-900 text-ash-200 hover:border-ember-500 hover:text-ember-400",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </section>

        {/* 话题 */}
        <section className="px-4 pt-4">
          <div className="text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold mb-2">04 / TOPIC</div>
          <div className="flex flex-wrap gap-2">
            {TOPICS.slice(0, 6).map((t) => (
              <button
                key={t.id}
                onClick={() => setTopic(topic === t.name ? null : t.name)}
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-1 text-[12px] rounded-full border transition-all",
                  topic === t.name
                    ? "bg-volt-400 text-carbon-950 border-volt-400"
                    : "border-ash-700 bg-carbon-900 text-ash-200 hover:border-ember-500 hover:text-ember-400",
                )}
              >
                <Hash size={11} /> {t.name}
              </button>
            ))}
          </div>
        </section>

        {/* 标签 */}
        <section className="px-4 pt-4">
          <div className="text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold mb-2">05 / TAGS</div>
          <div className="flex items-center gap-2 surface rounded-lg p-1.5">
            <Hash size={14} className="text-ember-400 ml-1" />
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
              placeholder="输入标签后回车，最多5个"
              className="flex-1 bg-transparent px-1 py-1 text-[13px] text-ash-100 placeholder:text-ash-500 outline-none"
            />
            <button onClick={addTag} className="px-2 py-1 text-[11px] font-mono font-bold text-ember-400 hover:underline">
              ADD
            </button>
          </div>
          {tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-[12px] bg-ember-500/10 text-ember-400 border border-ember-500/30 rounded-lg"
                >
                  #{t}
                  <button onClick={() => setTags((arr) => arr.filter((x) => x !== t))}>
                    <X size={11} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </section>

        {/* 可见性 */}
        <section className="px-4 pt-4 pb-2">
          <div className="text-[11px] font-mono text-ember-400 tracking-widest uppercase font-bold mb-2">06 / VISIBILITY</div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setVisible("public")}
              className={cn(
                "flex items-center justify-center gap-2 py-2.5 text-[13px] rounded-lg border transition-all",
                visible === "public"
                  ? "bg-ember-500/10 text-ember-400 border-ember-500/30"
                  : "border-ash-700 bg-carbon-900 text-ash-200 hover:border-ember-500 hover:text-ember-400",
              )}
            >
              <Globe size={14} /> 公开
            </button>
            <button
              onClick={() => setVisible("private")}
              className={cn(
                "flex items-center justify-center gap-2 py-2.5 text-[13px] rounded-lg border transition-all",
                visible === "private"
                  ? "bg-ember-500/10 text-ember-400 border-ember-500/30"
                  : "border-ash-700 bg-carbon-900 text-ash-200 hover:border-ember-500 hover:text-ember-400",
              )}
            >
              <Lock size={14} /> 仅自己
            </button>
          </div>
        </section>

        {/* 预览提示 */}
        <div className="px-4 py-6 flex items-center justify-center gap-2 text-[11px] font-mono text-ash-500 tracking-widest uppercase">
          <Eye size={12} />
          预览模式 · 内容将保存到本地
        </div>
      </div>

      {/* 底部预检提示条 */}
      {!canPublish && missing.length > 0 && (
        <div className="shrink-0 px-4 py-2.5 bg-carbon-900/95 backdrop-blur border-t border-ash-800 flex items-center gap-2 animate-fade-in">
          <span className="text-[11px] font-mono text-ember-400 tracking-wider uppercase font-bold shrink-0">
            还差
          </span>
          <span className="text-[12px] text-ash-200 truncate">{missing.join("、")}</span>
        </div>
      )}
    </>
  )
}
