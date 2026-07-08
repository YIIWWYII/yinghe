import { img } from "@/lib/utils"

/**
 * ============ 斗技场商业街 · 数据层 ============
 * 本文件为「有依据的数据」:真实品牌商品 + 行为经验配置。
 * 生产环境应由后端商品 API / 配置中心提供,当前为演示数据。
 * 程序逻辑(calcStatsFrom* 等)见 @/data/arenaShop,与本数据分离。
 */

// ============ 类型 ============

export type StatType = "atk" | "def" | "spd" | "crit" | "hp"

export interface ShopProduct {
  id: string
  /** 商品名 */
  name: string
  /** 品牌 */
  brand: string
  /** 品类 */
  category: string
  /** 真实价格(元) */
  price: number
  /** 商品图 */
  cover: string
  /** 买的理由/卖点 */
  desc: string
  /** 购买外链(带货导流) */
  link: string
  /** 提供的经验值(买过=获得) */
  exp: number
  /** 转化的属性类型 */
  stat: StatType
  /** 该属性加成数值 */
  statBonus: number
}

export interface ActivityDef {
  key: string
  label: string
  desc: string
  stat: StatType
  /** 每次行为给的经验值 */
  expPer: number
  /** 每次行为给的属性加成 */
  bonusPer: number
  icon: string
}

// 行为次数统计(从 store 派生)
export type ActivityCounts = Record<string, number>

// ============ 写死的静态配置(UI 展示用,非业务数据) ============

// 属性中文名 — 主题文案,写死
export const STAT_LABEL: Record<StatType, string> = {
  atk: "攻击",
  def: "防御",
  spd: "速度",
  crit: "暴击",
  hp: "血量",
}

// 属性颜色 — 主题配色,写死
export const STAT_COLOR: Record<StatType, string> = {
  atk: "text-ember-400",
  def: "text-volt-400",
  spd: "text-blue-400",
  crit: "text-yellow-400",
  hp: "text-red-400",
}

/**
 * 生成真实电商搜索链接(京东)
 * 生产环境应由后端返真实商品详情页 URL,当前用品牌+商品名做搜索
 */
function buyLink(brand: string, name: string): string {
  const q = encodeURIComponent(`${brand} ${name}`)
  return `https://search.jd.com/Search?keyword=${q}&enc=utf-8`
}

// ============ 商品数据(真实品牌,有据可查) ============
// 装备铺 ARMS:数码外设 → ATK
export const SHOP_WEAPON: ShopProduct[] = [
  { id: "w1", name: "Keychron Q1 Pro", brand: "Keychron", category: "客制化键盘", price: 1599, cover: img("客制化机械键盘 暗调 橙色光 特写", "square"), desc: "CNC 铝合金外壳,Gasket 结构,代码党首选", link: buyLink("Keychron", "Q1 Pro"), exp: 80, stat: "atk", statBonus: 15 },
  { id: "w2", name: "Razer DeathAdder V3", brand: "雷蛇", category: "游戏鼠标", price: 699, cover: img("游戏鼠标 暗调 黑色 特写", "square"), desc: "63g 轻量化,光学微动,FPS 神器", link: buyLink("雷蛇", "DeathAdder V3"), exp: 50, stat: "atk", statBonus: 10 },
  { id: "w3", name: "Sony WH-1000XM5", brand: "索尼", category: "降噪耳机", price: 2399, cover: img("降噪耳机 黑色 暗调 特写", "square"), desc: "行业标杆降噪,通勤生产力双修", link: buyLink("索尼", "WH-1000XM5"), exp: 70, stat: "atk", statBonus: 12 },
  { id: "w4", name: "LG 27GP850", brand: "LG", category: "4K显示器", price: 3299, cover: img("4K显示器 桌面 暗调 工业风", "square"), desc: "Nano IPS 165Hz,色准色域双高", link: buyLink("LG", "27GP850"), exp: 90, stat: "atk", statBonus: 16 },
  { id: "w5", name: "iPad Pro M2", brand: "Apple", category: "平板", price: 6799, cover: img("iPad Pro 暗调 桌面 科技", "square"), desc: "M2 芯片,Procreate 创作利器", link: buyLink("Apple", "iPad Pro M2"), exp: 100, stat: "atk", statBonus: 18 },
]

// 防护铺 GUARD:户外健身 → DEF
export const SHOP_GUARD: ShopProduct[] = [
  { id: "g1", name: "始祖鸟 Beta AR", brand: "Arc'teryx", category: "冲锋衣", price: 5800, cover: img("冲锋衣 户外 暗调 硬核", "square"), desc: "Gore-Tex Pro,极端天气最后防线", link: buyLink("始祖鸟", "Beta AR"), exp: 120, stat: "def", statBonus: 20 },
  { id: "g2", name: "黑冰 G1000 睡袋", brand: "黑冰", category: "睡袋", price: 1299, cover: img("睡袋 户外 露营 暗调", "square"), desc: "-15℃ 舒适温标,雪山过夜必备", link: buyLink("黑冰", "G1000 睡袋"), exp: 60, stat: "def", statBonus: 12 },
  { id: "g3", name: "SBD 护膝", brand: "SBD", category: "力量护具", price: 880, cover: img("护膝 健身 力量 暗调", "square"), desc: "7mm 氯丁橡胶,大重量深蹲护航", link: buyLink("SBD", "护膝"), exp: 50, stat: "def", statBonus: 10 },
  { id: "g4", name: "Rogue 杠铃", brand: "Rogue", category: "杠铃", price: 4200, cover: img("杠铃 健身房 力量 暗调", "square"), desc: "俄亥奥力棒,200kg 级训练用", link: buyLink("Rogue", "杠铃"), exp: 110, stat: "def", statBonus: 18 },
  { id: "g5", name: "La Sportiva TX4", brand: "La Sportiva", category: "攀岩鞋", price: 1280, cover: img("攀岩鞋 户外 暗调", "square"), desc: "接近鞋天花板,碎石路通杀", link: buyLink("La Sportiva", "TX4"), exp: 55, stat: "def", statBonus: 11 },
]

// 机车铺 MOTOR:汽车摩托 → SPD
export const SHOP_MOTOR: ShopProduct[] = [
  { id: "m1", name: "Michelin PS4S", brand: "米其林", category: "性能胎", price: 9600, cover: img("性能轮胎 汽车改装 暗调", "square"), desc: "街道胎王,干湿地都稳", link: buyLink("米其林", "PS4S"), exp: 100, stat: "spd", statBonus: 18 },
  { id: "m2", name: "IPE 阀门排气", brand: "IPE", category: "排气系统", price: 38000, cover: img("汽车排气 改装 暗调", "square"), desc: "F1 级声浪,V8 浪漫的具象化", link: buyLink("IPE", "阀门排气"), exp: 150, stat: "spd", statBonus: 25 },
  { id: "m3", name: "KW V3 绞牙避震", brand: "KW", category: "避震", price: 32000, cover: img("汽车避震 改装 暗调", "square"), desc: "16 段阻尼可调,赛道街道通吃", link: buyLink("KW", "V3 绞牙避震"), exp: 130, stat: "spd", statBonus: 22 },
  { id: "m4", name: "Kawasaki Ninja 400", brand: "川崎", category: "机车", price: 49800, cover: img("川崎忍者摩托车 暗调 车库", "square"), desc: "新手第一台仿赛,保值率高", link: buyLink("川崎", "Ninja 400"), exp: 200, stat: "spd", statBonus: 30 },
  { id: "m5", name: "Shoei Z8 头盔", brand: "Shoei", category: "机车头盔", price: 3200, cover: img("机车头盔 暗调 安全", "square"), desc: "日本造,轻量化 + 降噪天花板", link: buyLink("Shoei", "Z8 头盔"), exp: 70, stat: "spd", statBonus: 12 },
]

// 品味铺 TASTE:球鞋手表酒水 → CRIT
export const SHOP_TASTE: ShopProduct[] = [
  { id: "t1", name: "AJ1 Lost & Found", brand: "Jordan", category: "球鞋", price: 8999, cover: img("AJ1 球鞋 复古 暗调", "square"), desc: "芝加哥复刻,鞋圈硬通货", link: buyLink("Jordan", "AJ1 Lost and Found"), exp: 130, stat: "crit", statBonus: 20 },
  { id: "t2", name: "Seiko Prospex", brand: "精工", category: "机械表", price: 5800, cover: img("精工机械表 暗调 特写", "square"), desc: "Sumo 系列,200m 潜水,性价比王", link: buyLink("精工", "Prospex"), exp: 90, stat: "crit", statBonus: 15 },
  { id: "t3", name: "阿贝 10 年", brand: "Ardbeg", category: "单一麦芽", price: 780, cover: img("威士忌 酒杯 琥珀色 暗调 复古", "square"), desc: "泥煤味天花板,艾雷岛代表", link: buyLink("Ardbeg", "阿贝10年"), exp: 60, stat: "crit", statBonus: 10 },
  { id: "t4", name: "Rolex Submariner", brand: "劳力士", category: "机械表", price: 98000, cover: img("劳力士手表 暗调 奢华", "square"), desc: "水鬼,硬核身份认证", link: buyLink("劳力士", "Submariner 水鬼"), exp: 250, stat: "crit", statBonus: 35 },
  { id: "t5", name: "Yeezy 350", brand: "adidas", category: "球鞋", price: 1599, cover: img("Yeezy 球鞋 暗调 街头", "square"), desc: "Primeknit 编织,舒适度天花板", link: buyLink("adidas", "Yeezy 350"), exp: 70, stat: "crit", statBonus: 12 },
]

// 补给铺 SUPPLY:训练消耗品 → HP
export const SHOP_SUPPLY: ShopProduct[] = [
  { id: "s1", name: "Myprotein 乳清蛋白", brand: "Myprotein", category: "蛋白粉", price: 399, cover: img("蛋白粉 健身 补给 暗调", "square"), desc: "分离乳清,每份 24g 蛋白", link: buyLink("Myprotein", "乳清蛋白"), exp: 40, stat: "hp", statBonus: 8 },
  { id: "s2", name: "GU 能量胶", brand: "GU", category: "能量胶", price: 18, cover: img("能量胶 跑步 补给 暗调", "square"), desc: "长距离耐力赛续命包", link: buyLink("GU", "能量胶"), exp: 15, stat: "hp", statBonus: 3 },
  { id: "s3", name: "C4 氮泵", brand: "Cellucor", category: "氮泵", price: 268, cover: img("氮泵 健身 补给 暗调", "square"), desc: "训练前爆发,β-丙氨酸配方", link: buyLink("Cellucor", "C4 氮泵"), exp: 45, stat: "hp", statBonus: 9 },
  { id: "s4", name: "Optimum BCAA", brand: "ON", category: "BCAA", price: 329, cover: img("BCAA 健身 补给 暗调", "square"), desc: "支链氨基酸,抗分解促恢复", link: buyLink("Optimum Nutrition", "BCAA"), exp: 38, stat: "hp", statBonus: 7 },
  { id: "s5", name: "Electrolit 电解质", brand: "Electrolit", category: "电解质水", price: 12, cover: img("电解质水 运动 补给 暗调", "square"), desc: "墨西哥国民电解质,防抽筋", link: buyLink("Electrolit", "电解质水"), exp: 12, stat: "hp", statBonus: 2 },
]

// 店铺商品映射
export const SHOP_PRODUCTS: Record<string, ShopProduct[]> = {
  weapon: SHOP_WEAPON,
  guard: SHOP_GUARD,
  motor: SHOP_MOTOR,
  taste: SHOP_TASTE,
  supply: SHOP_SUPPLY,
}

// 全部商品(用于经验值统计)
export const ALL_PRODUCTS: ShopProduct[] = [
  ...SHOP_WEAPON,
  ...SHOP_GUARD,
  ...SHOP_MOTOR,
  ...SHOP_TASTE,
  ...SHOP_SUPPLY,
]

// ============ 行为经验配置(产品配置,可后台调整) ============
// 9 种活跃行为 → 四维 + 血量,expPer/bonusPer 为运营可调系数
export const ACTIVITY_DEFS: ActivityDef[] = [
  { key: "posts", label: "发帖", desc: "主动创作内容", stat: "atk", expPer: 20, bonusPer: 5, icon: "📝" },
  { key: "trials", label: "挑战众测", desc: "申请众测挑战", stat: "atk", expPer: 15, bonusPer: 3, icon: "⚔️" },
  { key: "collects", label: "收藏", desc: "积累好内容", stat: "def", expPer: 5, bonusPer: 2, icon: "🔖" },
  { key: "follows", label: "关注", desc: "关注硬核达人", stat: "def", expPer: 3, bonusPer: 1, icon: "👥" },
  { key: "likes", label: "点赞", desc: "快速互动反应", stat: "spd", expPer: 3, bonusPer: 1, icon: "❤️" },
  { key: "votes", label: "值/不值投票", desc: "斗技场投票参战", stat: "spd", expPer: 2, bonusPer: 1, icon: "🗳️" },
  { key: "litComments", label: "亮评", desc: "点亮神评论", stat: "crit", expPer: 8, bonusPer: 2, icon: "✨" },
  { key: "comments", label: "评论留言", desc: "参与内容讨论", stat: "crit", expPer: 5, bonusPer: 1, icon: "💬" },
  { key: "checkInDays", label: "签到打卡", desc: "每日坚持训练", stat: "hp", expPer: 10, bonusPer: 2, icon: "📅" },
]
