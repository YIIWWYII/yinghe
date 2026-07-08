/**
 * ============ 斗技场对战 · 逻辑层 ============
 * 纯计算/查询函数,不含业务数据。
 * 数据(分区/战斗/岛屿)见 @/data/arenaBattles,与本逻辑分离。
 * 本文件 re-export 数据层,保持 `from "@/data/arena"` 向后兼容。
 */
import { BATTLES, ARENA_ZONES, ARENA_ISLANDS, NPC_TEMPLATES } from "./arenaBattles"
import type { ArenaIsland } from "./arenaBattles"
import type { Battle } from "@/types"

// re-export 数据层(向后兼容)
export { BATTLES, ARENA_ZONES, ARENA_ISLANDS, NPC_TEMPLATES }
export type { ArenaIsland }

/**
 * 计算血量(0-100):票数多的一方满血,少的一方按比例
 * @returns { a: HP, b: HP }
 */
export function calcHP(votesA: number, votesB: number): { a: number; b: number } {
  const a = Math.max(1, votesA)
  const b = Math.max(1, votesB)
  if (a >= b) {
    return { a: 100, b: Math.round((b / a) * 100) }
  }
  return { a: Math.round((a / b) * 100), b: 100 }
}

/** 属性对比判断:返回哪方该属性占优 */
export function statWinner(a: number, b: number): "A" | "B" | "tie" {
  if (a > b * 1.05) return "A"
  if (b > a * 1.05) return "B"
  return "tie"
}

// 按分区取战斗
export function getBattlesByZone(zoneId: string): Battle[] {
  return BATTLES.filter((b) => b.zoneId === zoneId)
}

// 按 ID 取战斗
export function getBattleById(id: string): Battle | undefined {
  return BATTLES.find((b) => b.id === id)
}

// 取同分区的战斗列表(用于战斗场景页左右滑切换)
export function getBattlesInSameZone(battleId: string): Battle[] {
  const battle = getBattleById(battleId)
  if (!battle) return []
  return getBattlesByZone(battle.zoneId)
}

// 取同分区上一场/下一场(循环)
export function getAdjacentBattles(battleId: string): { prev: Battle; next: Battle } | null {
  const list = getBattlesInSameZone(battleId)
  if (list.length < 2) return null
  const idx = list.findIndex((b) => b.id === battleId)
  if (idx === -1) return null
  const prev = list[(idx - 1 + list.length) % list.length]
  const next = list[(idx + 1) % list.length]
  return { prev, next }
}

// 取今日焦点战(全场票数最高)
export function getFocusBattle(): Battle {
  return [...BATTLES].sort(
    (a, b) => b.sideA.baseVotes + b.sideB.baseVotes - a.sideA.baseVotes - a.sideB.baseVotes,
  )[0]
}
