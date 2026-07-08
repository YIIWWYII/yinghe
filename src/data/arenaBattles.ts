import type { ArenaZone, Battle, BattleStats, BattleSide } from "@/types"
import { ACTIVITIES } from "./activities"
import { img } from "@/lib/utils"

/**
 * ============ 斗技场对战 · 数据层 ============
 * 本文件为「有依据的数据」:分区配置 + 从现有 POSTS/USERS 派生的战斗配置。
 * 生产环境应由后端对战服务提供,当前为演示数据。
 * 程序逻辑(calcHP/getBattle* 等)见 @/data/arena,与本数据分离。
 */

// ============ 类型 ============

// 周边场景岛屿入口
export interface ArenaIsland {
  id: string
  name: string
  en: string
  emoji: string
  link: string
  accent: "ember" | "volt"
  desc: string
}

// ============ 数据生成辅助(仅用于构造演示数据) ============

/**
 * 从基础票数派生四维属性
 * ATK = 票数的 8%(24h 增量近似)
 * DEF = 票数的 3% + 100(评论+收藏近似)
 * SPD = 票数的 5%(分享近似)
 * CRIT = 15-45% 区间(亮评率,用票数模运算制造差异)
 */
function deriveStats(baseVotes: number): BattleStats {
  const v = Math.max(1, baseVotes)
  return {
    atk: Math.round(v * 0.08) + 50,
    def: Math.round(v * 0.03) + 100,
    spd: Math.round(v * 0.05) + 20,
    crit: 15 + (v % 31), // 15-45%
  }
}

/** 构造战斗一方,自动派生属性 */
function side(
  refId: string,
  name: string,
  subtitle: string,
  cover: string,
  baseVotes: number,
  link: string,
): BattleSide {
  return { refId, name, subtitle, cover, baseVotes, link, stats: deriveStats(baseVotes) }
}

// 根据活动 ID 查剩余天数
function daysOf(activityId: string): number {
  return ACTIVITIES.find((a) => a.id === activityId)?.daysLeft ?? 7
}

// ============ 分区配置数据 ============

// 斗技场 4 个分区:混合对战类型
export const ARENA_ZONES: ArenaZone[] = [
  {
    id: "zone-topic",
    name: "话题擂台",
    en: "TOPIC",
    battleType: "post",
    activityId: "a1",
    accent: "ember",
    angleStart: -45,
    angleEnd: 45,
  },
  {
    id: "zone-creator",
    name: "博主争霸",
    en: "CREATOR",
    battleType: "user",
    activityId: "a2",
    accent: "volt",
    angleStart: 45,
    angleEnd: 135,
  },
  {
    id: "zone-activity",
    name: "活动征召",
    en: "EVENT",
    battleType: "post",
    activityId: "a3",
    accent: "ember",
    angleStart: 135,
    angleEnd: 225,
  },
  {
    id: "zone-master",
    name: "达人切磋",
    en: "MASTER",
    battleType: "user",
    activityId: "a4",
    accent: "volt",
    angleStart: 225,
    angleEnd: 315,
  },
]

// ============ 战斗列表数据(从 POSTS/USERS 派生) ============

export const BATTLES: Battle[] = [
  // ===== 话题擂台:同 topic 的两篇爆款对决 =====
  {
    id: "b1",
    zoneId: "zone-topic",
    title: "客制化键盘:万元烧钱派 vs 实用主义派",
    sideA: side("p1", "烧了2万的真实复盘", "@钢铁张 · 1.2w 赞", img("客制化机械键盘 暗调 橙色光 特写", "square"), 12400, "/detail/p1"),
    sideB: side("p3", "3000档显示器避雷指南", "@电池君 · 6.7k 赞", img("4K显示器 桌面 暗调 工业风", "square"), 6700, "/detail/p3"),
    daysLeft: daysOf("a1"),
  },
  {
    id: "b2",
    zoneId: "zone-topic",
    title: "硬拉 300kg:训练派 vs 减脂派谁更硬核",
    sideA: side("p9", "硬拉300kg之路", "@铁馆猛兽 · 1.5w 赞", img("硬拉 杠铃 健身房 暗调 力量", "square"), 15600, "/detail/p9"),
    sideB: side("p10", "30天HIIT减脂8kg", "@铁馆猛兽 · 1.1w 赞", img("HIIT训练 健身房 暗调 汗水", "square"), 11400, "/detail/p10"),
    daysLeft: daysOf("a1"),
  },
  // ===== 博主争霸:同赛道两达人 =====
  {
    id: "b3",
    zoneId: "zone-creator",
    title: "数码赛道一哥之争:评测老兵 vs 拆机狂魔",
    sideA: side("u1", "钢铁张", "12.8w 粉 · 数码认证", img("数码博主头像 胡茬 严肃 暗调", "square"), 89200, "/profile/u1"),
    sideB: side("u9", "电池君", "2.8w 粉 · 拆机狂", img("极客博主头像 眼镜 科技感 暗调", "square"), 28700, "/profile/u9"),
    daysLeft: daysOf("a2"),
  },
  {
    id: "b4",
    zoneId: "zone-creator",
    title: "户外赛道:登山派 vs 越野派谁更野",
    sideA: side("u4", "山野行者", "7.3w 粉 · 14座4000+", img("户外探险者头像 胡子 登山帽 暗调", "square"), 47800, "/profile/u4"),
    sideB: side("u10", "越野老炮", "5.1w 粉 · 改装匠人", img("越野老炮头像 户外 胡子 风霜 暗调", "square"), 51200, "/profile/u10"),
    daysLeft: daysOf("a2"),
  },
  // ===== 活动征召:活动相关分类的热门帖对决 =====
  {
    id: "b5",
    zoneId: "zone-activity",
    title: "威士忌味觉地图:品鉴派 vs 收藏派",
    sideA: side("p33", "苏格兰6大产区盲品笔记", "@时间匠人 · 8.2k 赞", img("威士忌品鉴 酒杯 琥珀色 暗调 复古", "square"), 8200, "/detail/p33"),
    sideB: side("p34", "雪莉桶 vs 波本桶终极对比", "@工装客 · 6.4k 赞", img("威士忌酒桶 陈酿 暗调 复古", "square"), 6400, "/detail/p34"),
    daysLeft: daysOf("a3"),
  },
  {
    id: "b6",
    zoneId: "zone-activity",
    title: "路亚爆护挑战:技术流 vs 装备流",
    sideA: side("p31", "路亚进阶:读懂水层结构", "@山野行者 · 5.6k 赞", img("路亚钓鱼 水面 黄昏 暗调", "square"), 5600, "/detail/p31"),
    sideB: side("p32", "我的路亚装备清单", "@越野老炮 · 4.8k 赞", img("路亚渔轮 鱼竿 装备 暗调", "square"), 4800, "/detail/p32"),
    daysLeft: daysOf("a3"),
  },
  // ===== 达人切磋:跨赛道两个达人 =====
  {
    id: "b7",
    zoneId: "zone-master",
    title: "跨界切磋:汽车老炮 vs 摩托骑士",
    sideA: side("u2", "引擎咆哮", "AMG车主 · 赛道日玩家", img("戴头盔男车手 暗调 赛车服 橙色光", "square"), 86700, "/profile/u2"),
    sideB: side("u2", "机车党代表", "Ninja 400 老骑士", img("摩托骑士 头皮衣 暗调 公路", "square"), 64200, "/profile/u2"),
    daysLeft: daysOf("a4"),
  },
  {
    id: "b8",
    zoneId: "zone-master",
    title: "跨界切磋:球鞋猎手 vs 手表匠人",
    sideA: side("u6", "球鞋猎手K", "AJ收藏200双", img("街头潮人头像 棒球帽 暗调 球鞋", "square"), 95600, "/profile/u6"),
    sideB: side("u7", "时间匠人", "独立制表爱好者", img("制表师头像 戴眼镜 暗调 严肃", "square"), 38900, "/profile/u7"),
    daysLeft: daysOf("a4"),
  },
]

// ============ 商业街岛屿入口数据 ============

// 斗技场配套商业街:5 家品类带货店 + 1 家战绩厅,买过=有经验转属性
export const ARENA_ISLANDS: ArenaIsland[] = [
  { id: "shop-weapon", name: "装备铺", en: "ARMS", emoji: "⌨️", link: "/arena/shop/weapon", accent: "ember", desc: "数码外设 · 加攻击" },
  { id: "shop-guard", name: "防护铺", en: "GUARD", emoji: "🧥", link: "/arena/shop/guard", accent: "volt", desc: "户外健身 · 加防御" },
  { id: "shop-motor", name: "机车铺", en: "MOTOR", emoji: "🏍️", link: "/arena/shop/motor", accent: "ember", desc: "汽车摩托 · 加速度" },
  { id: "shop-taste", name: "品味铺", en: "TASTE", emoji: "👟", link: "/arena/shop/taste", accent: "volt", desc: "球鞋表酒 · 加暴击" },
  { id: "shop-supply", name: "补给铺", en: "SUPPLY", emoji: "🥤", link: "/arena/shop/supply", accent: "ember", desc: "训练补给 · 加血量" },
  { id: "shop-record", name: "战绩厅", en: "RECORD", emoji: "📊", link: "/arena/shop/record", accent: "volt", desc: "战斗历史·胜率" },
]

// 场景里漂浮的 NPC 小人预设(用 PixelAvatar 模板)
export const NPC_TEMPLATES = ["t-soldier", "t-racer", "t-lifter", "t-gamer", "t-angler", "t-craftsman"]
