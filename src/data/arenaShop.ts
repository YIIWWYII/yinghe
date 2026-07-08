/**
 * ============ 斗技场商业街 · 逻辑层 ============
 * 纯计算/派生函数,不含业务数据。
 * 数据(商品/行为配置)见 @/data/arenaShopData,与本逻辑分离。
 * 本文件 re-export 数据层,保持 `from "@/data/arenaShop"` 向后兼容。
 */
import {
  ALL_PRODUCTS,
  ACTIVITY_DEFS,
  SHOP_PRODUCTS,
  SHOP_WEAPON,
  SHOP_GUARD,
  SHOP_MOTOR,
  SHOP_TASTE,
  SHOP_SUPPLY,
  STAT_LABEL,
  STAT_COLOR,
  type StatType,
  type ShopProduct,
  type ActivityDef,
  type ActivityCounts,
} from "./arenaShopData"

// re-export 数据层(向后兼容)
export {
  ALL_PRODUCTS,
  ACTIVITY_DEFS,
  SHOP_PRODUCTS,
  SHOP_WEAPON,
  SHOP_GUARD,
  SHOP_MOTOR,
  SHOP_TASTE,
  SHOP_SUPPLY,
  STAT_LABEL,
  STAT_COLOR,
}
export type { StatType, ShopProduct, ActivityDef, ActivityCounts }

/**
 * 根据已拥有的商品 ID 列表,计算四维属性 + 血量加成(装备来源)
 */
export function calcStatsFromOwned(ownedIds: string[]): {
  atk: number
  def: number
  spd: number
  crit: number
  hp: number
  totalExp: number
} {
  const owned = ALL_PRODUCTS.filter((p) => ownedIds.includes(p.id))
  const stats = { atk: 0, def: 0, spd: 0, crit: 0, hp: 0, totalExp: 0 }
  for (const p of owned) {
    stats[p.stat] += p.statBonus
    stats.totalExp += p.exp
  }
  return stats
}

/**
 * 根据行为次数统计,计算四维属性 + 血量加成(活跃来源)
 */
export function calcStatsFromActivity(counts: ActivityCounts): {
  atk: number
  def: number
  spd: number
  crit: number
  hp: number
  totalExp: number
  perItem: { def: ActivityDef; count: number; exp: number; bonus: number }[]
} {
  const stats = { atk: 0, def: 0, spd: 0, crit: 0, hp: 0, totalExp: 0 }
  const perItem = ACTIVITY_DEFS.map((def) => {
    const count = counts[def.key] ?? 0
    const exp = count * def.expPer
    const bonus = count * def.bonusPer
    stats[def.stat] += bonus
    stats.totalExp += exp
    return { def, count, exp, bonus }
  })
  return { ...stats, perItem }
}

/**
 * 合并装备来源 + 活跃来源的总属性
 */
export function calcTotalStats(
  ownedIds: string[],
  counts: ActivityCounts,
): {
  atk: number
  def: number
  spd: number
  crit: number
  hp: number
  totalExp: number
  gearExp: number
  activityExp: number
} {
  const gear = calcStatsFromOwned(ownedIds)
  const act = calcStatsFromActivity(counts)
  return {
    atk: gear.atk + act.atk,
    def: gear.def + act.def,
    spd: gear.spd + act.spd,
    crit: gear.crit + act.crit,
    hp: gear.hp + act.hp,
    totalExp: gear.totalExp + act.totalExp,
    gearExp: gear.totalExp,
    activityExp: act.totalExp,
  }
}
