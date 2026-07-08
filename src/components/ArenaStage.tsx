import { useMemo } from "react"
import { ARENA_ZONES, getFocusBattle } from "@/data/arena"
import { AVATAR_TEMPLATES } from "@/data/pixelAvatar"
import { useAppStore } from "@/store/useAppStore"
import { fmt } from "@/lib/utils"
import PixelAvatar from "./PixelAvatar"
import { Users, Flame, Crown } from "lucide-react"

interface ArenaStageProps {
  activeZone: string
  onSelectZone: (zoneId: string) => void
  onlineCount: number
  /** 场景尺寸模式:scene=大场景页,mini=发现页小图 */
  mode?: "scene" | "mini"
  /** 点击我的小人(捏脸)回调,仅 scene 模式生效 */
  onEditAvatar?: () => void
}

// 把角度(0=正上,顺时针)转成坐标
function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

// 画扇形 path(圆环)
function arcPath(cx: number, cy: number, rOuter: number, rInner: number, startAngle: number, endAngle: number) {
  const startOuter = polar(cx, cy, rOuter, endAngle)
  const endOuter = polar(cx, cy, rOuter, startAngle)
  const startInner = polar(cx, cy, rInner, startAngle)
  const endInner = polar(cx, cy, rInner, endAngle)
  const largeArc = endAngle - startAngle > 180 ? 1 : 0
  return [
    `M ${startOuter.x} ${startOuter.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 0 ${endOuter.x} ${endOuter.y}`,
    `L ${startInner.x} ${startInner.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 1 ${endInner.x} ${endInner.y}`,
    "Z",
  ].join(" ")
}

// NPC 小人配置:位置、尺寸、移动方向、速度、状态气泡
interface NpcConfig {
  x: number // 起始 x%
  y: number // 起始 y%
  size: number
  moveX: number // 水平移动幅度 %
  moveY: number // 垂直漂浮幅度 px
  duration: number // 移动周期 s
  delay: number
  bubble?: string // 状态气泡 emoji
  tmplIdx: number
}

const NPC_CONFIGS: NpcConfig[] = [
  { x: 10, y: 16, size: 48, moveX: 8, moveY: 4, duration: 7, delay: 0, bubble: "⚔️", tmplIdx: 0 },
  { x: 80, y: 12, size: 44, moveX: -6, moveY: 5, duration: 8, delay: 0.8, bubble: "💬", tmplIdx: 1 },
  { x: 6, y: 58, size: 52, moveX: 5, moveY: 4, duration: 6.5, delay: 1.5, bubble: "🏆", tmplIdx: 2 },
  { x: 86, y: 62, size: 46, moveX: -7, moveY: 5, duration: 7.5, delay: 0.3, bubble: "🔥", tmplIdx: 3 },
  { x: 20, y: 82, size: 50, moveX: 6, moveY: 4, duration: 9, delay: 1.2, bubble: "👀", tmplIdx: 4 },
  { x: 72, y: 86, size: 48, moveX: -5, moveY: 5, duration: 8.5, delay: 0.6, bubble: "💪", tmplIdx: 5 },
  { x: 45, y: 8, size: 42, moveX: 4, moveY: 3, duration: 10, delay: 2, tmplIdx: 0 },
  { x: 38, y: 90, size: 44, moveX: -4, moveY: 4, duration: 9.5, delay: 1.8, bubble: "🎯", tmplIdx: 2 },
]

export default function ArenaStage({ activeZone, onSelectZone, onlineCount, mode = "mini", onEditAvatar }: ArenaStageProps) {
  const myAvatar = useAppStore((s) => s.myAvatar)
  const focusBattle = useMemo(() => getFocusBattle(), [])

  const cx = 50
  const cy = 50
  const rOuter = mode === "scene" ? 38 : 46
  const rInner = mode === "scene" ? 24 : 28

  return (
    <div className={`relative w-full ${mode === "scene" ? "max-w-[380px]" : "aspect-square max-w-[340px]"} mx-auto ${mode === "scene" ? "" : ""}`} style={mode === "scene" ? { minHeight: "380px" } : undefined}>
      {/* 背景辉光 */}
      <div className="absolute inset-0 rounded-full bg-gradient-radial from-ember-600/20 via-carbon-900/40 to-transparent blur-2xl pointer-events-none" />

      {/* NPC 漂浮小人层 - 走动 + 状态气泡 */}
      {NPC_CONFIGS.map((npc, i) => {
        const tmpl = AVATAR_TEMPLATES[npc.tmplIdx % AVATAR_TEMPLATES.length].avatar
        const animName = `npc-walk-${i}`
        return (
          <div
            key={`npc-${i}`}
            className="absolute pointer-events-none"
            style={{
              left: `${npc.x}%`,
              top: `${npc.y}%`,
              width: npc.size,
              height: npc.size,
              transform: "translate(-50%, -50%)",
              animation: `${animName} ${npc.duration}s ease-in-out infinite, npc-bob ${2.5 + (i % 3) * 0.4}s ease-in-out infinite`,
              animationDelay: `${npc.delay}s, ${npc.delay + 0.5}s`,
              imageRendering: "pixelated",
              zIndex: 5,
            }}
          >
            {/* 状态气泡 */}
            {npc.bubble && (
              <div
                className="absolute -top-3 -right-2 w-5 h-5 bg-carbon-950 border border-ember-500/40 rounded-full flex items-center justify-center text-[9px] shadow-glow"
                style={{ animation: `bubble-pop ${3 + (i % 2)}s ease-in-out infinite`, animationDelay: `${npc.delay + 1}s` }}
              >
                {npc.bubble}
              </div>
            )}
            {/* 影子 */}
            <div
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-black/40 rounded-full blur-sm"
              style={{ animation: `shadow-bob ${2.5 + (i % 3) * 0.4}s ease-in-out infinite`, animationDelay: `${npc.delay + 0.5}s` }}
            />
            <PixelAvatar avatar={tmpl} size={npc.size} />
            <style>{`
              @keyframes ${animName} {
                0%, 100% { transform: translate(-50%, -50%) translateX(0); }
                50% { transform: translate(-50%, -50%) translateX(${npc.moveX}px); }
              }
              @keyframes npc-bob {
                0%, 100% { margin-top: 0; }
                50% { margin-top: -${npc.moveY}px; }
              }
              @keyframes bubble-pop {
                0%, 70%, 100% { opacity: 0; transform: scale(0.5); }
                20%, 50% { opacity: 1; transform: scale(1); }
              }
              @keyframes shadow-bob {
                0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.4; }
                50% { transform: translateX(-50%) scale(0.8); opacity: 0.25; }
              }
            `}</style>
          </div>
        )
      })}

      {/* 主 SVG 圆环斗技场 */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))" }}>
        <defs>
          <radialGradient id="arena-glow">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ember-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="volt-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#84CC16" />
            <stop offset="100%" stopColor="#65A30D" />
          </linearGradient>
        </defs>

        {/* 中央辉光 */}
        <circle cx={cx} cy={cy} r={rInner + 4} fill="url(#arena-glow)" />

        {/* 4 个扇形分区 */}
        {ARENA_ZONES.map((zone) => {
          const isActive = zone.id === activeZone
          const grad = zone.accent === "ember" ? "url(#ember-grad)" : "url(#volt-grad)"
          const fillColor = isActive ? grad : "rgba(26,27,30,0.85)"
          const strokeColor = zone.accent === "ember" ? "#F97316" : "#84CC16"
          return (
            <g key={zone.id} onClick={() => onSelectZone(zone.id)} className="cursor-pointer">
              <path
                d={arcPath(cx, cy, rOuter, rInner, zone.angleStart, zone.angleEnd)}
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={isActive ? 1.2 : 0.6}
                opacity={isActive ? 1 : 0.75}
                style={{ transition: "all 0.3s" }}
              />
              {/* 分区文字 */}
              {(() => {
                const midAngle = (zone.angleStart + zone.angleEnd) / 2
                const labelPos = polar(cx, cy, (rOuter + rInner) / 2, midAngle)
                return (
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={isActive ? "#FFFFFF" : "#A1A1AA"}
                    fontSize={isActive ? 5.5 : 4.5}
                    fontWeight="bold"
                    style={{ pointerEvents: "none", fontFamily: "monospace", letterSpacing: "0.5px" }}
                  >
                    {zone.name}
                  </text>
                )
              })()}
            </g>
          )
        })}

        {/* 外圈装饰刻度 */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = i * 15
          const p1 = polar(cx, cy, rOuter + 1, angle)
          const p2 = polar(cx, cy, rOuter + (i % 6 === 0 ? 2.5 : 1.5), angle)
          return (
            <line
              key={i}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#F97316"
              strokeWidth={i % 6 === 0 ? 0.6 : 0.3}
              opacity={0.5}
            />
          )
        })}
      </svg>

      {/* 中央焦点战 + 我的小人 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative" style={{ width: "44%", height: "44%" }}>
          {/* 焦点战信息 */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-1 px-1.5 py-0.5 bg-volt-400 text-carbon-950 rounded-full mb-1">
              <Crown size={8} fill="currentColor" />
              <span className="text-[7px] font-mono font-bold tracking-widest">FOCUS</span>
            </div>
            <div className="text-[9px] font-bold text-ash-100 leading-tight px-2 line-clamp-2">
              {focusBattle.title}
            </div>
            <div className="mt-1 flex items-center gap-1 text-[8px] font-mono text-ember-400">
              <Flame size={8} />
              <span>{fmt(focusBattle.sideA.baseVotes + focusBattle.sideB.baseVotes)} 票</span>
            </div>
          </div>

          {/* 我的小人(高亮) 放在焦点战右下 */}
          <button
            onClick={() => mode === "scene" && onEditAvatar?.()}
            className="absolute -bottom-1 -right-1 pointer-events-auto active:scale-95 transition-transform"
            style={{ imageRendering: "pixelated" }}
            aria-label="我的小人"
            title={mode === "scene" ? "点击捏脸" : "我的小人"}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-ember-500/40 rounded-full blur-md animate-pulse" />
              <PixelAvatar avatar={myAvatar} size={mode === "scene" ? 52 : 40} floating />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1 py-px bg-volt-400 text-carbon-950 rounded text-[7px] font-mono font-bold tracking-wider whitespace-nowrap">
                ME
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* 顶部在线人数 */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-0.5 bg-carbon-950/80 border border-ember-500/30 rounded-full backdrop-blur-sm">
        <span className="w-1.5 h-1.5 bg-volt-400 rounded-full animate-pulse" />
        <Users size={9} className="text-volt-400" />
        <span className="text-[9px] font-mono font-bold text-ash-100">{fmt(onlineCount)} 在线观战</span>
      </div>
    </div>
  )
}
