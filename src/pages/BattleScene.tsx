import { useState, useMemo, useRef, useEffect, useCallback } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { ChevronLeft, ChevronRight, Heart, Check, Swords, Zap, Shield, Wind, Sparkles, Flame, Users, Crown } from "lucide-react"
import { getBattleById, getBattlesInSameZone, getAdjacentBattles, calcHP, statWinner, ARENA_ZONES } from "@/data/arena"
import { AVATAR_TEMPLATES } from "@/data/pixelAvatar"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { cn, fmt } from "@/lib/utils"
import SmartImage from "@/components/SmartImage"
import PixelAvatar from "@/components/PixelAvatar"
import type { Battle } from "@/types"

// 飘字类型
interface DamageText {
  id: number
  side: "A" | "B" // 谁挨打
  text: string
  color: string
  x: number
  y: number
}

// 自动交火战报
interface AutoReport {
  id: number
  text: string
  side: "A" | "B"
}

// ============ 写死的 UI 战斗文案(演示效果用,非业务数据) ============
const ATTACK_PHRASES = [
  "猛攻!", "连击!", "暴击!", "重击!", "突进!", "上勾拳!", "扫堂腿!", "头槌!", "肘击!",
]
const CRIT_PHRASES = ["神评暴击!", "致命一击!", "硬核爆发!", "极限反杀!"]

export default function BattleScene() {
  const { battleId } = useParams<{ battleId: string }>()
  const navigate = useNavigate()
  const battle = useMemo(() => (battleId ? getBattleById(battleId) : undefined), [battleId])

  const zone = ARENA_ZONES.find((z) => z.id === battle?.zoneId)
  const sameZoneBattles = useMemo(() => (battleId ? getBattlesInSameZone(battleId) : []), [battleId])
  const adjacents = useMemo(() => (battleId ? getAdjacentBattles(battleId) : null), [battleId])

  const isPost = zone?.battleType === "post"
  const accentColor = zone?.accent === "ember" ? "ember" : "volt"

  // 投票状态
  const likedA = useAppStore((s) => (isPost ? s.likedPosts.includes(battle?.sideA.refId ?? "") : s.followedUsers.includes(battle?.sideA.refId ?? "")))
  const likedB = useAppStore((s) => (isPost ? s.likedPosts.includes(battle?.sideB.refId ?? "") : s.followedUsers.includes(battle?.sideB.refId ?? "")))
  const toggleLike = useAppStore((s) => s.toggleLike)
  const toggleFollow = useAppStore((s) => s.toggleFollow)
  const toast = useToast((s) => s.show)

  // 自动交火产生的额外票数(模拟其他用户 + 用户投票触发的攻击票)
  const [autoVotesA, setAutoVotesA] = useState(0)
  const [autoVotesB, setAutoVotesB] = useState(0)

  // 用户票数直接从 likedA/likedB 派生,切换战斗时自动同步,无需手动重置
  const votesA = (battle?.sideA.baseVotes ?? 0) + (likedA ? 1 : 0) + autoVotesA
  const votesB = (battle?.sideB.baseVotes ?? 0) + (likedB ? 1 : 0) + autoVotesB
  const hp = calcHP(votesA, votesB)

  // 攻击动画状态:A 攻击 B / B 攻击 A / none
  const [attackAnim, setAttackAnim] = useState<"none" | "A-hit-B" | "B-hit-A">("none")
  // 受击抖动
  const [hitShakeA, setHitShakeA] = useState(false)
  const [hitShakeB, setHitShakeB] = useState(false)
  // 屏幕震动
  const [screenShake, setScreenShake] = useState(false)
  // 飘字
  const [damages, setDamages] = useState<DamageText[]>([])
  // 自动战报
  const [autoReports, setAutoReports] = useState<AutoReport[]>([])
  // KO 状态
  const [ko, setKo] = useState<"A" | "B" | null>(null)

  const dmgIdRef = useRef(0)
  const reportIdRef = useRef(0)

  // 战斗完成时滚动到顶部 + 重置状态
  useEffect(() => {
    const el = document.getElementById("battle-scene-scroll")
    if (el) el.scrollTop = 0
    setAutoVotesA(0)
    setAutoVotesB(0)
    setKo(null)
    setDamages([])
    setAutoReports([])
  }, [battleId])

  // 触发一次攻击动画 + 飘字 + 抖动
  const triggerAttack = useCallback((attacker: "A" | "B", isCrit: boolean, dmg: number) => {
    const defender = attacker === "A" ? "B" : "A"
    // 攻击动画
    setAttackAnim(attacker === "A" ? "A-hit-B" : "B-hit-A")
    setTimeout(() => setAttackAnim("none"), 600)
    // 受击抖动
    if (defender === "A") {
      setHitShakeA(true)
      setTimeout(() => setHitShakeA(false), 500)
    } else {
      setHitShakeB(true)
      setTimeout(() => setHitShakeB(false), 500)
    }
    // 屏幕震动(暴击才震)
    if (isCrit) {
      setScreenShake(true)
      setTimeout(() => setScreenShake(false), 400)
    }
    // 飘字
    const id = ++dmgIdRef.current
    const text = isCrit
      ? `-${dmg}% ${CRIT_PHRASES[Math.floor(Math.random() * CRIT_PHRASES.length)]}`
      : `-${dmg}% ${ATTACK_PHRASES[Math.floor(Math.random() * ATTACK_PHRASES.length)]}`
    const color = isCrit ? "#F1C40F" : "#EF4444"
    setDamages((d) => [...d, { id, side: defender, text, color, x: 50 + (Math.random() * 30 - 15), y: 40 }])
    setTimeout(() => {
      setDamages((d) => d.filter((x) => x.id !== id))
    }, 1200)
  }, [])

  // 自动交火:模拟其他用户投票,每隔 2-4 秒一次
  useEffect(() => {
    if (ko) return
    let timer: ReturnType<typeof setTimeout>
    const scheduleNext = () => {
      const delay = 2000 + Math.random() * 2000
      timer = setTimeout(() => {
        if (ko) return
        // 随机一方攻击(略偏向票数多的)
        const attacker = Math.random() < (votesA / (votesA + votesB)) ? "A" : "B"
        const isCrit = Math.random() < 0.2
        const dmg = isCrit ? 6 + Math.floor(Math.random() * 6) : 3 + Math.floor(Math.random() * 4)
        // 增加票数
        if (attacker === "A") {
          setAutoVotesA((v) => v + 1)
        } else {
          setAutoVotesB((v) => v + 1)
        }
        triggerAttack(attacker, isCrit, dmg)
        // 生成自动战报
        const id = ++reportIdRef.current
        const defenderName = attacker === "A" ? battle?.sideB.name : battle?.sideA.name
        const reportText = isCrit
          ? `${attacker === "A" ? battle?.sideA.name : battle?.sideB.name} 神评暴击!${defenderName} 防线崩溃`
          : `${attacker === "A" ? battle?.sideA.name : battle?.sideB.name} ${ATTACK_PHRASES[Math.floor(Math.random() * ATTACK_PHRASES.length)]} ${defenderName} 受创`
        setAutoReports((r) => [...r.slice(-2), { id, text: reportText, side: attacker }])
        setTimeout(() => {
          setAutoReports((r) => r.filter((x) => x.id !== id))
        }, 2500)
        scheduleNext()
      }, delay)
    }
    scheduleNext()
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battleId, ko, votesA, votesB, triggerAttack])

  // KO 检测
  useEffect(() => {
    if (hp.a <= 0 && !ko) {
      setKo("B")
      toast(`${battle?.sideB.name} K.O. 获胜!`, "success")
    } else if (hp.b <= 0 && !ko) {
      setKo("A")
      toast(`${battle?.sideA.name} K.O. 获胜!`, "success")
    }
  }, [hp, ko, battle, toast])

  // 滑动切换
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [slideAnim, setSlideAnim] = useState<"none" | "left" | "right">("none")
  // 在线观战人数(mount 时随机一次,避免每次 render 乱跳)
  const [viewerCount] = useState(() => 2341 + Math.floor(Math.random() * 200))

  if (!battle || !zone) {
    return (
      <div className="flex flex-col h-full bg-carbon-950 items-center justify-center">
        <p className="text-ash-400 text-sm mb-3">战斗不存在</p>
        <Link to="/arena" className="px-4 py-2 bg-ember-500 text-white rounded-lg text-sm font-bold">返回斗技场</Link>
      </div>
    )
  }

  const handleVote = (side: "A" | "B") => {
    if (ko) {
      toast("战斗已结束", "info")
      return
    }
    const refId = side === "A" ? battle.sideA.refId : battle.sideB.refId
    const wasLiked = side === "A" ? likedA : likedB
    if (isPost) {
      toggleLike(refId)
    } else {
      toggleFollow(refId)
    }

    if (!wasLiked) {
      // 用户投票 = 一次强力攻击
      const isCrit = Math.random() < 0.3
      const dmg = isCrit ? 12 + Math.floor(Math.random() * 8) : 6 + Math.floor(Math.random() * 6)
      if (side === "A") {
        setAutoVotesA((v) => v + 1) // 用户票也算进实时票数
      } else {
        setAutoVotesB((v) => v + 1)
      }
      triggerAttack(side, isCrit, dmg)
      toast(`${side === "A" ? battle.sideA.name : battle.sideB.name} 发起${isCrit ? "暴击" : "攻击"}!`, isCrit ? "success" : "info")
    } else {
      // 撤销投票(攻击已发生,不撤回 autoVotes)
      toast("已撤回支援", "info")
    }
  }

  // 触摸滑动处理
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX)
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null || !adjacents) return
    const delta = e.changedTouches[0].clientX - touchStart
    if (Math.abs(delta) > 60) {
      if (delta > 0) {
        setSlideAnim("right")
        setTimeout(() => navigate(`/arena/${adjacents.prev.id}`), 200)
      } else {
        setSlideAnim("left")
        setTimeout(() => navigate(`/arena/${adjacents.next.id}`), 200)
      }
    }
    setTouchStart(null)
  }

  const currentIdx = sameZoneBattles.findIndex((b) => b.id === battle.id)

  // 双方小人模板(根据战斗方分配不同模板)
  const avatarA = AVATAR_TEMPLATES[0].avatar // 硬核兵
  const avatarB = AVATAR_TEMPLATES[3].avatar // 玩家

  return (
    <div className="flex flex-col h-full bg-carbon-950 overflow-hidden">
      {/* 全局 CSS 动画 */}
      <style>{`
        @keyframes fighter-idle {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-3px) scale(1.01); }
        }
        @keyframes attack-lunge-right {
          0% { transform: translateX(0); }
          40% { transform: translateX(60px) scale(1.05); }
          60% { transform: translateX(60px) scale(1.05); }
          100% { transform: translateX(0); }
        }
        @keyframes attack-lunge-left {
          0% { transform: translateX(0); }
          40% { transform: translateX(-60px) scale(1.05); }
          60% { transform: translateX(-60px) scale(1.05); }
          100% { transform: translateX(0); }
        }
        @keyframes hit-shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
        @keyframes screen-shake {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-3px, 2px); }
          50% { transform: translate(3px, -2px); }
          75% { transform: translate(-2px, -3px); }
        }
        @keyframes damage-float {
          0% { opacity: 0; transform: translateY(0) scale(0.5); }
          20% { opacity: 1; transform: translateY(-20px) scale(1.2); }
          100% { opacity: 0; transform: translateY(-60px) scale(1); }
        }
        @keyframes slash-flash {
          0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.5) rotate(45deg); }
        }
        @keyframes ko-text {
          0% { opacity: 0; transform: scale(0.3) rotate(-15deg); }
          40% { opacity: 1; transform: scale(1.3) rotate(5deg); }
          60% { transform: scale(1) rotate(-2deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes winner-glow {
          0%, 100% { filter: drop-shadow(0 0 10px #F97316); transform: scale(1); }
          50% { filter: drop-shadow(0 0 25px #F97316); transform: scale(1.08); }
        }
        @keyframes loser-fall {
          0% { transform: rotate(0) translateY(0); opacity: 1; }
          100% { transform: rotate(90deg) translateY(20px); opacity: 0.6; }
        }
        @keyframes ground-pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
      `}</style>

      {/* 顶部栏:返回 + 分区 + 倒计时 + 切换指示 */}
      <header className="shrink-0 sticky top-0 z-30 flex items-center h-12 px-2 bg-carbon-950/95 backdrop-blur border-b border-ash-800">
        <button
          onClick={() => navigate("/arena")}
          className="w-9 h-9 flex items-center justify-center text-ash-200 hover:text-ember-400 transition-colors"
          aria-label="返回斗技场"
        >
          <ChevronLeft size={22} strokeWidth={2.5} />
        </button>
        <div className="flex-1 flex items-center justify-center gap-1.5 min-w-0">
          <Swords size={14} className={accentColor === "ember" ? "text-ember-400" : "text-volt-400"} />
          <span className="text-[13px] font-bold text-ash-100 truncate">{zone.name}</span>
          <span className="text-[9px] font-mono text-ash-500">·</span>
          <span className="text-[10px] font-mono text-ash-400">{battle.daysLeft}d</span>
        </div>
        {adjacents && (
          <div className="flex items-center gap-1">
            <button
              onClick={() => { setSlideAnim("right"); setTimeout(() => navigate(`/arena/${adjacents.prev.id}`), 200) }}
              className="w-7 h-7 flex items-center justify-center text-ash-400 hover:text-ember-400 transition-colors"
              aria-label="上一场"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-[9px] font-mono text-ash-500">{currentIdx + 1}/{sameZoneBattles.length}</span>
            <button
              onClick={() => { setSlideAnim("left"); setTimeout(() => navigate(`/arena/${adjacents.next.id}`), 200) }}
              className="w-7 h-7 flex items-center justify-center text-ash-400 hover:text-ember-400 transition-colors"
              aria-label="下一场"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </header>

      <div
        id="battle-scene-scroll"
        className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          transition: "transform 0.2s ease, opacity 0.2s ease",
          transform: slideAnim === "left" ? "translateX(-30px)" : slideAnim === "right" ? "translateX(30px)" : "translateX(0)",
          opacity: slideAnim === "none" ? 1 : 0.5,
          animation: screenShake ? "screen-shake 0.4s ease" : undefined,
        }}
        onTransitionEnd={() => setSlideAnim("none")}
      >
        {/* ===== 像素战斗舞台 ===== */}
        <div className="relative px-3 pt-2">
          <div
            className={cn(
              "relative overflow-hidden rounded-2xl border",
              accentColor === "ember"
                ? "border-ember-500/40"
                : "border-volt-500/40",
            )}
            style={{ background: "linear-gradient(180deg, #1a1625 0%, #1a1a1a 60%, #0a0a0a 100%)" }}
          >
            {/* 远景星点 */}
            <div className="absolute inset-0 pointer-events-none opacity-30">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-px h-px bg-ash-300"
                  style={{
                    left: `${(i * 37) % 100}%`,
                    top: `${(i * 23) % 50}%`,
                    animation: `ground-pulse ${2 + (i % 3)}s ease-in-out infinite`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>

            {/* 战斗标题 */}
            <div className="relative text-center pt-2 pb-1">
              <div className={cn(
                "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[8px] font-mono font-bold tracking-widest uppercase",
                accentColor === "ember" ? "bg-ember-500/15 text-ember-400 border border-ember-500/30" : "bg-volt-500/15 text-volt-400 border border-volt-500/30",
              )}>
                <Flame size={8} /> BATTLE · {zone.en}
              </div>
              <h2 className="mt-0.5 text-[12px] font-bold text-ash-100 leading-tight px-3">{battle.title}</h2>
            </div>

            {/* ===== 战斗区域:双方角色对峙 ===== */}
            <div className="relative h-[220px] flex items-end justify-between px-4 pb-2">
              {/* 地面线 */}
              <div className={cn(
                "absolute bottom-2 left-4 right-4 h-1 rounded-full",
                accentColor === "ember" ? "bg-ember-500/30" : "bg-volt-500/30",
              )} style={{ animation: "ground-pulse 3s ease-in-out infinite" }} />
              {/* 地面阴影渐变 */}
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-carbon-950 to-transparent pointer-events-none" />

              {/* A 方角色 */}
              <div className="relative z-10 flex flex-col items-center">
                {/* 名字 + 血条 */}
                <div className="mb-1 w-24 text-center">
                  <div className="text-[10px] font-bold text-ember-400 truncate">{battle.sideA.name}</div>
                  <HPBar hp={hp.a} side="A" shake={hitShakeA} />
                </div>
                {/* 角色 */}
                <div
                  style={{
                    animation: ko === "A"
                      ? "loser-fall 0.6s ease-out forwards"
                      : ko === "B"
                        ? "winner-glow 1s ease-in-out infinite"
                        : attackAnim === "A-hit-B"
                          ? "attack-lunge-right 0.6s ease-out"
                          : hitShakeA
                            ? "hit-shake 0.5s ease"
                            : "fighter-idle 2.5s ease-in-out infinite",
                    imageRendering: "pixelated",
                  }}
                >
                  <PixelAvatar avatar={avatarA} size={90} />
                </div>
              </div>

              {/* 中央 VS + 刀光特效 */}
              <div className="relative z-20 flex flex-col items-center self-center">
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-[14px] border-2",
                  accentColor === "ember"
                    ? "bg-ember-500/20 border-ember-500 text-ember-400"
                    : "bg-volt-500/20 border-volt-400 text-volt-400",
                  (attackAnim !== "none") && "animate-pulse",
                )}>
                  VS
                </div>
                <Swords size={18} className={cn("mt-1", accentColor === "ember" ? "text-ember-500" : "text-volt-500")} />
                {/* 攻击刀光 */}
                {attackAnim !== "none" && (
                  <div
                    className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-16 pointer-events-none"
                    style={{ animation: "slash-flash 0.4s ease-out" }}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-white via-ember-400 to-transparent rounded-full blur-sm" />
                  </div>
                )}
              </div>

              {/* B 方角色 */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="mb-1 w-24 text-center">
                  <div className="text-[10px] font-bold text-volt-400 truncate">{battle.sideB.name}</div>
                  <HPBar hp={hp.b} side="B" shake={hitShakeB} />
                </div>
                <div
                  style={{
                    animation: ko === "B"
                      ? "loser-fall 0.6s ease-out forwards"
                      : ko === "A"
                        ? "winner-glow 1s ease-in-out infinite"
                        : attackAnim === "B-hit-A"
                          ? "attack-lunge-left 0.6s ease-out"
                          : hitShakeB
                            ? "hit-shake 0.5s ease"
                            : "fighter-idle 2.5s ease-in-out infinite",
                    imageRendering: "pixelated",
                  }}
                >
                  <PixelAvatar avatar={avatarB} size={90} />
                </div>
              </div>

              {/* 伤害飘字层 */}
              {damages.map((d) => (
                <div
                  key={d.id}
                  className="absolute pointer-events-none font-display font-black text-[14px] z-30"
                  style={{
                    left: d.side === "A" ? "25%" : "60%",
                    top: `${d.y}%`,
                    color: d.color,
                    textShadow: "0 0 6px currentColor, 1px 1px 0 #000",
                    animation: "damage-float 1.2s ease-out forwards",
                  }}
                >
                  {d.text}
                </div>
              ))}

              {/* KO 大字 */}
              {ko && (
                <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none">
                  <div
                    className="font-display font-black text-[56px] text-ember-400"
                    style={{
                      textShadow: "0 0 20px #F97316, 3px 3px 0 #000",
                      animation: "ko-text 0.6s ease-out forwards",
                    }}
                  >
                    K.O.
                  </div>
                </div>
              )}
            </div>

            {/* 自动战报滚动条 */}
            <div className="relative h-7 mb-1 overflow-hidden">
              {autoReports.length > 0 ? (
                autoReports.map((r) => (
                  <div
                    key={r.id}
                    className={cn(
                      "absolute inset-x-0 flex items-center justify-center text-[10px] font-bold animate-pop",
                      r.side === "A" ? "text-ember-400" : "text-volt-400",
                    )}
                  >
                    <Zap size={10} className="mr-1" fill="currentColor" />
                    {r.text}
                  </div>
                ))
              ) : (
                <div className="absolute inset-x-0 flex items-center justify-center text-[9px] font-mono text-ash-600">
                  投票发起攻击 · 实时影响血量 · 左右滑切换战斗
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ===== 投票攻击按钮 ===== */}
        <div className="px-3 mt-2 flex gap-2">
          <button
            onClick={() => handleVote("A")}
            disabled={!!ko}
            className={cn(
              "flex-1 py-2.5 rounded-xl text-[12px] font-bold uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-1",
              ko ? "opacity-40 cursor-not-allowed" : "",
              likedA
                ? "bg-ember-500 text-white shadow-glow"
                : "bg-carbon-900 text-ember-400 border border-ember-500/50 hover:bg-ember-500/10",
            )}
          >
            {likedA ? <><Check size={13} strokeWidth={3} /> 已支援</> : <><Heart size={13} /> 攻击 B 方</>}
          </button>
          <button
            onClick={() => handleVote("B")}
            disabled={!!ko}
            className={cn(
              "flex-1 py-2.5 rounded-xl text-[12px] font-bold uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-1",
              ko ? "opacity-40 cursor-not-allowed" : "",
              likedB
                ? "bg-volt-400 text-carbon-950 shadow-glow"
                : "bg-carbon-900 text-volt-400 border border-volt-500/50 hover:bg-volt-500/10",
            )}
          >
            {likedB ? <><Check size={13} strokeWidth={3} /> 已支援</> : <><Heart size={13} /> 攻击 A 方</>}
          </button>
        </div>

        {/* ===== 四维属性对比 ===== */}
        <div className="px-3 mt-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles size={12} className="text-ember-400" />
            <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">STATS · 四维属性</span>
            <div className="flex-1 h-px bg-ash-800" />
          </div>
          <div className="surface rounded-xl p-3 space-y-2.5">
            <StatBar label="攻击 ATK" icon={Zap} a={battle.sideA.stats.atk} b={battle.sideB.stats.atk} accentColor={accentColor} nameA={battle.sideA.name} nameB={battle.sideB.name} />
            <StatBar label="防御 DEF" icon={Shield} a={battle.sideA.stats.def} b={battle.sideB.stats.def} accentColor={accentColor} nameA={battle.sideA.name} nameB={battle.sideB.name} />
            <StatBar label="速度 SPD" icon={Wind} a={battle.sideA.stats.spd} b={battle.sideB.stats.spd} accentColor={accentColor} nameA={battle.sideA.name} nameB={battle.sideB.name} />
            <StatBar label="暴击 CRIT" icon={Crown} a={battle.sideA.stats.crit} b={battle.sideB.stats.crit} accentColor={accentColor} nameA={battle.sideA.name} nameB={battle.sideB.name} suffix="%" />
          </div>
        </div>

        {/* ===== 实时战况 ===== */}
        <div className="px-3 mt-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Users size={12} className="text-volt-400" />
            <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">LIVE · 实时战况</span>
            <div className="flex-1 h-px bg-ash-800" />
          </div>
          <div className="surface rounded-xl p-3">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[18px] font-display font-bold text-ember-400 tabular-nums">{fmt(votesA)}</div>
                <div className="text-[9px] font-mono text-ash-500 tracking-wider uppercase">A方票数</div>
              </div>
              <div className="border-x border-ash-800">
                <div className="text-[18px] font-display font-bold text-ash-100 tabular-nums">{fmt(votesA + votesB)}</div>
                <div className="text-[9px] font-mono text-ash-500 tracking-wider uppercase">总票数</div>
              </div>
              <div>
                <div className="text-[18px] font-display font-bold text-volt-400 tabular-nums">{fmt(votesB)}</div>
                <div className="text-[9px] font-mono text-ash-500 tracking-wider uppercase">B方票数</div>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-center gap-1 text-[9px] font-mono text-ash-500">
              <span className="w-1.5 h-1.5 bg-volt-400 rounded-full animate-pulse" />
              {fmt(viewerCount)} 人在线观战
            </div>
          </div>
        </div>

        {/* ===== 双方信息卡(可点进详情) ===== */}
        <div className="px-3 mt-3 grid grid-cols-2 gap-2">
          {[battle.sideA, battle.sideB].map((s, i) => (
            <Link key={i} to={s.link} className="surface rounded-xl overflow-hidden hover:border-ember-500/50 transition-all active:scale-95">
              <div className="relative aspect-[4/3] bg-carbon-800">
                <SmartImage src={s.cover} alt={s.name} className="w-full h-full" imgClassName="w-full h-full object-cover" />
                <div className={cn(
                  "absolute top-1 left-1 w-5 h-5 flex items-center justify-center rounded text-[9px] font-mono font-bold",
                  i === 0 ? "bg-ember-500 text-white" : "bg-volt-400 text-carbon-950",
                )}>
                  {i === 0 ? "A" : "B"}
                </div>
              </div>
              <div className="p-2">
                <div className="text-[11px] font-bold text-ash-100 truncate">{s.name}</div>
                <div className="text-[8px] font-mono text-ash-500 truncate">{s.subtitle}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* ===== 左右滑提示 ===== */}
        {adjacents && (
          <div className="px-3 mt-3 pb-4">
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={() => { setSlideAnim("right"); setTimeout(() => navigate(`/arena/${adjacents.prev.id}`), 200) }}
                className="flex-1 flex items-center gap-2 p-2.5 surface rounded-xl hover:border-ember-500/50 transition-all active:scale-95"
              >
                <ChevronLeft size={16} className="text-ash-400 shrink-0" />
                <div className="min-w-0 text-left">
                  <div className="text-[8px] font-mono text-ash-500 tracking-wider uppercase">上一场</div>
                  <div className="text-[11px] font-bold text-ash-200 truncate">{adjacents.prev.title}</div>
                </div>
              </button>
              <button
                onClick={() => { setSlideAnim("left"); setTimeout(() => navigate(`/arena/${adjacents.next.id}`), 200) }}
                className="flex-1 flex items-center gap-2 p-2.5 surface rounded-xl hover:border-ember-500/50 transition-all active:scale-95"
              >
                <div className="min-w-0 text-right flex-1">
                  <div className="text-[8px] font-mono text-ash-500 tracking-wider uppercase">下一场</div>
                  <div className="text-[11px] font-bold text-ash-200 truncate">{adjacents.next.title}</div>
                </div>
                <ChevronRight size={16} className="text-ash-400 shrink-0" />
              </button>
            </div>
            <p className="mt-2 text-center text-[9px] font-mono text-ash-600 tracking-wider">
              ← 左右滑动切换同分区战斗 →
            </p>
          </div>
        )}

        <div className="h-4" />
      </div>
    </div>
  )
}

// ============ 血条组件 ============
function HPBar({ hp, side, shake }: { hp: number; side: "A" | "B"; shake: boolean }) {
  return (
    <div className={cn("relative", shake && "animate-pulse")}>
      <div className="flex items-center justify-between text-[7px] font-mono mb-0.5">
        <span className="text-ash-500">HP</span>
        <span className={cn("font-bold tabular-nums", hp > 50 ? "text-volt-400" : hp > 25 ? "text-ember-400" : "text-red-500")}>{hp}</span>
      </div>
      <div className={cn("h-2 rounded-full overflow-hidden border bg-carbon-800", shake ? "border-red-500" : "border-ash-700")}>
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            hp > 50 ? "bg-gradient-to-r from-volt-500 to-volt-400" : hp > 25 ? "bg-gradient-to-r from-ember-500 to-ember-400" : "bg-gradient-to-r from-red-600 to-red-500",
          )}
          style={{ width: `${hp}%` }}
        />
      </div>
    </div>
  )
}

// ============ 属性对比条 ============
function StatBar({
  label,
  icon: Icon,
  a,
  b,
  accentColor,
  nameA,
  nameB,
  suffix = "",
}: {
  label: string
  icon: typeof Zap
  a: number
  b: number
  accentColor: string
  nameA: string
  nameB: string
  suffix?: string
}) {
  const total = a + b
  const pctA = total > 0 ? (a / total) * 100 : 50
  const winner = statWinner(a, b)

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className={cn("text-[11px] font-mono font-bold", winner === "A" ? (accentColor === "ember" ? "text-ember-400" : "text-volt-400") : "text-ash-300")}>
          {fmt(a)}{suffix}
        </span>
        <div className="flex items-center gap-1">
          <Icon size={10} className="text-ash-400" />
          <span className="text-[9px] font-mono text-ash-500 tracking-wider uppercase">{label}</span>
        </div>
        <span className={cn("text-[11px] font-mono font-bold", winner === "B" ? (accentColor === "ember" ? "text-ember-400" : "text-volt-400") : "text-ash-300")}>
          {fmt(b)}{suffix}
        </span>
      </div>
      <div className="flex h-2 rounded-full overflow-hidden bg-carbon-800">
        <div
          className="h-full bg-gradient-to-r from-ember-600 to-ember-400 transition-all duration-500"
          style={{ width: `${pctA}%` }}
        />
        <div
          className="h-full bg-gradient-to-l from-volt-600 to-volt-400 transition-all duration-500"
          style={{ width: `${100 - pctA}%` }}
        />
      </div>
      {winner !== "tie" && (
        <div className="mt-0.5 text-center text-[8px] font-mono text-ash-600">
          {winner === "A" ? `${nameA.slice(0, 4)}` : `${nameB.slice(0, 4)}`} 领先
        </div>
      )}
    </div>
  )
}
