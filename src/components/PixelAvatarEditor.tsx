import { useState } from "react"
import { X, Check, Shuffle, RotateCcw } from "lucide-react"
import type { PixelAvatar as PixelAvatarConfig } from "@/types"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { cn } from "@/lib/utils"
import PixelAvatar from "./PixelAvatar"
import {
  AVATAR_TEMPLATES,
  SKIN_COLORS,
  HAIR_COLORS,
  CLOTH_COLORS,
  HAT_COLORS,
  EYE_COLORS,
  HAIR_STYLES,
  TOP_STYLES,
  HAT_STYLES,
  ACCESSORIES,
} from "@/data/pixelAvatar"

interface PixelAvatarEditorProps {
  open: boolean
  onClose: () => void
}

const HAIR_STYLE_NAMES = ["短发", "寸头", "长发", "莫西干", "光头"]
const TOP_STYLE_NAMES = ["T恤", "连帽", "工装", "赛车服"]
const HAT_STYLE_NAMES = ["无帽", "棒球帽", "毛线帽", "头盔"]
const ACCESSORY_NAMES = ["无", "耳机", "眼镜", "口罩"]

export default function PixelAvatarEditor({ open, onClose }: PixelAvatarEditorProps) {
  const myAvatar = useAppStore((s) => s.myAvatar)
  const saveAvatar = useAppStore((s) => s.saveAvatar)
  const toast = useToast((s) => s.show)

  const [draft, setDraft] = useState<PixelAvatarConfig>(myAvatar)
  const [section, setSection] = useState<"template" | "skin" | "hair" | "top" | "bottom" | "hat" | "accessory">("template")

  if (!open) return null

  const update = (patch: Partial<PixelAvatarConfig>) => setDraft((d) => ({ ...d, ...patch, templateId: undefined }))

  const applyTemplate = (id: string) => {
    const t = AVATAR_TEMPLATES.find((x) => x.id === id)
    if (t) setDraft({ ...t.avatar })
  }

  const randomize = () => {
    setDraft({
      skin: SKIN_COLORS[Math.floor(Math.random() * SKIN_COLORS.length)],
      hair: HAIR_COLORS[Math.floor(Math.random() * HAIR_COLORS.length)],
      hairStyle: Math.floor(Math.random() * HAIR_STYLES),
      top: CLOTH_COLORS[Math.floor(Math.random() * CLOTH_COLORS.length)],
      topStyle: Math.floor(Math.random() * TOP_STYLES),
      bottom: CLOTH_COLORS[Math.floor(Math.random() * CLOTH_COLORS.length)],
      hat: Math.random() > 0.4 ? HAT_COLORS[Math.floor(Math.random() * HAT_COLORS.length)] : null,
      hatStyle: Math.floor(Math.random() * HAT_STYLES),
      eye: EYE_COLORS[Math.floor(Math.random() * EYE_COLORS.length)],
      accessory: Math.floor(Math.random() * ACCESSORIES),
    })
  }

  const handleSave = () => {
    saveAvatar(draft)
    toast("小人已保存,已投放斗技场", "success")
    onClose()
  }

  const sections: { key: typeof section; label: string }[] = [
    { key: "template", label: "模板" },
    { key: "skin", label: "肤色" },
    { key: "hair", label: "发型" },
    { key: "top", label: "上衣" },
    { key: "bottom", label: "裤子" },
    { key: "hat", label: "帽子" },
    { key: "accessory", label: "配饰" },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div
        className="relative w-full max-w-sm bg-carbon-900 border border-ash-700 rounded-t-2xl sm:rounded-2xl shadow-glow animate-slide-up overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部光带 */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ember-500/20 to-transparent pointer-events-none" />

        <button onClick={onClose} className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-ash-400 hover:text-ash-100 transition-colors z-10">
          <X size={18} />
        </button>

        <div className="relative p-4 overflow-y-auto no-scrollbar thin-scrollbar">
          {/* 标题 */}
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-ember-500/15 border border-ember-500/30 rounded-full">
              <span className="text-[10px] font-mono font-bold text-ember-400 tracking-widest uppercase">PIXEL AVATAR</span>
            </div>
            <h2 className="mt-2 font-display font-bold text-lg text-ash-100">捏个硬核小人</h2>
            <p className="mt-0.5 text-[11px] text-ash-400">设计完直接投放斗技场场景</p>
          </div>

          {/* 实时预览 */}
          <div className="mt-3 flex items-center justify-center gap-4">
            <div className="relative">
              <div className="w-28 h-28 bg-carbon-950 border-2 border-ember-500/40 rounded-2xl flex items-center justify-center shadow-glow" style={{ imageRendering: "pixelated" }}>
                <PixelAvatar avatar={draft} size={96} floating />
              </div>
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-volt-400 text-carbon-950 rounded text-[8px] font-mono font-bold tracking-wider">
                ME
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <button onClick={randomize} className="px-3 py-1.5 bg-carbon-800 border border-ash-700 rounded-lg text-[11px] font-bold text-ash-100 hover:border-ember-500/50 transition-colors flex items-center gap-1">
                <Shuffle size={11} /> 随机
              </button>
              <button onClick={() => setDraft(myAvatar)} className="px-3 py-1.5 bg-carbon-800 border border-ash-700 rounded-lg text-[11px] font-bold text-ash-100 hover:border-ember-500/50 transition-colors flex items-center gap-1">
                <RotateCcw size={11} /> 重置
              </button>
            </div>
          </div>

          {/* 分区切换 */}
          <div className="mt-4 flex flex-wrap gap-1">
            {sections.map((s) => (
              <button
                key={s.key}
                onClick={() => setSection(s.key)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors",
                  section === s.key
                    ? "bg-ember-500 text-white"
                    : "bg-carbon-800 text-ash-400 hover:text-ash-100 border border-ash-700",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* 编辑面板 */}
          <div className="mt-3 min-h-[120px]">
            {section === "template" && (
              <div className="grid grid-cols-3 gap-2 animate-fade-in">
                {AVATAR_TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => applyTemplate(t.id)}
                    className={cn(
                      "flex flex-col items-center gap-1 p-2 rounded-xl border transition-all active:scale-95",
                      draft.templateId === t.id || JSON.stringify(draft) === JSON.stringify(t.avatar)
                        ? "bg-ember-500/15 border-ember-500/50"
                        : "bg-carbon-800 border-ash-700 hover:border-ember-500/30",
                    )}
                  >
                    <div style={{ imageRendering: "pixelated" }}>
                      <PixelAvatar avatar={t.avatar} size={48} />
                    </div>
                    <span className="text-[10px] font-bold text-ash-100">{t.emoji} {t.name}</span>
                  </button>
                ))}
              </div>
            )}

            {section === "skin" && (
              <div className="animate-fade-in">
                <ColorSwatches colors={SKIN_COLORS} value={draft.skin} onChange={(c) => update({ skin: c })} label="肤色" />
              </div>
            )}

            {section === "hair" && (
              <div className="animate-fade-in space-y-3">
                <ColorSwatches colors={HAIR_COLORS} value={draft.hair} onChange={(c) => update({ hair: c })} label="发色" />
                <StyleOptions options={HAIR_STYLE_NAMES} value={draft.hairStyle} onChange={(i) => update({ hairStyle: i })} label="发型" />
              </div>
            )}

            {section === "top" && (
              <div className="animate-fade-in space-y-3">
                <ColorSwatches colors={CLOTH_COLORS} value={draft.top} onChange={(c) => update({ top: c })} label="上衣色" />
                <StyleOptions options={TOP_STYLE_NAMES} value={draft.topStyle} onChange={(i) => update({ topStyle: i })} label="上衣款" />
              </div>
            )}

            {section === "bottom" && (
              <div className="animate-fade-in">
                <ColorSwatches colors={CLOTH_COLORS} value={draft.bottom} onChange={(c) => update({ bottom: c })} label="裤子色" />
              </div>
            )}

            {section === "hat" && (
              <div className="animate-fade-in space-y-3">
                <StyleOptions
                  options={HAT_STYLE_NAMES}
                  value={draft.hatStyle}
                  onChange={(i) => update({ hatStyle: i, hat: i === 0 ? null : draft.hat ?? HAT_COLORS[0] })}
                  label="帽子款"
                />
                {draft.hatStyle !== 0 && (
                  <ColorSwatches colors={HAT_COLORS} value={draft.hat ?? HAT_COLORS[0]} onChange={(c) => update({ hat: c })} label="帽子色" />
                )}
              </div>
            )}

            {section === "accessory" && (
              <div className="animate-fade-in">
                <StyleOptions
                  options={ACCESSORY_NAMES}
                  value={draft.accessory}
                  onChange={(i) => update({ accessory: i })}
                  label="配饰"
                />
              </div>
            )}
          </div>

          {/* 眼睛色(常驻) */}
          {section !== "template" && (
            <div className="mt-3 pt-3 border-t border-ash-800">
              <ColorSwatches colors={EYE_COLORS} value={draft.eye} onChange={(c) => update({ eye: c })} label="眼睛色" compact />
            </div>
          )}

          {/* 保存按钮 */}
          <button
            onClick={handleSave}
            className="mt-4 w-full py-3 rounded-xl font-bold uppercase tracking-wider text-[13px] bg-gradient-to-r from-ember-400 to-ember-600 text-white shadow-glow active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Check size={15} /> 保存并投放场景
          </button>
        </div>
      </div>
    </div>
  )
}

// 色板
function ColorSwatches({
  colors,
  value,
  onChange,
  label,
  compact = false,
}: {
  colors: string[]
  value: string
  onChange: (c: string) => void
  label: string
  compact?: boolean
}) {
  return (
    <div>
      <div className="text-[10px] font-mono text-ash-400 tracking-widest uppercase mb-1.5">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={cn(
              "rounded-lg border-2 transition-all active:scale-90",
              compact ? "w-6 h-6" : "w-8 h-8",
              value.toLowerCase() === c.toLowerCase() ? "border-ember-400 scale-110 shadow-glow" : "border-ash-700 hover:border-ash-500",
            )}
            style={{ backgroundColor: c }}
            aria-label={c}
          />
        ))}
      </div>
    </div>
  )
}

// 款式选项
function StyleOptions({
  options,
  value,
  onChange,
  label,
}: {
  options: string[]
  value: number
  onChange: (i: number) => void
  label: string
}) {
  return (
    <div>
      <div className="text-[10px] font-mono text-ash-400 tracking-widest uppercase mb-1.5">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o, i) => (
          <button
            key={o}
            onClick={() => onChange(i)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all active:scale-95",
              value === i
                ? "bg-ember-500/15 border-ember-500/50 text-ember-300"
                : "bg-carbon-800 border-ash-700 text-ash-400 hover:text-ash-100",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}
