import type { Category } from "@/types"

// 众测商品
export interface Trial {
  id: string
  title: string
  brand: string
  category: Category
  cover: string
  /** 价值（元），用于展示 */
  value: number
  /** 申请消耗积分 */
  cost: number
  /** 名额 */
  spots: number
  /** 已申请人数 */
  applied: number
  /** 申请截止日期 */
  deadline: string
  /** 报告提交截止 */
  reportDeadline: string
  desc: string
  /** 申请门槛等级 */
  reqLevel: number
  status: "open" | "closing" | "ended"
}

export const TRIALS: Trial[] = [
  {
    id: "t1",
    title: "Keychron Q1 Pro 客制化机械键盘",
    brand: "Keychron",
    category: "数码",
    cover: "机械键盘客制化铝坨坨",
    value: 1299,
    cost: 50,
    spots: 5,
    applied: 247,
    deadline: "2026-07-15",
    reportDeadline: "2026-08-15",
    desc: "CNC铝合金外壳，QMK/VIA开源固件，支持三模无线。需提交不少于800字评测+5张实拍图，重点测评手感、续航、连接稳定性。",
    reqLevel: 2,
    status: "open",
  },
  {
    id: "t2",
    title: "Hoka Speedgoat 5 越野跑鞋",
    brand: "Hoka",
    category: "户外",
    cover: "越野跑鞋抓地缓震",
    value: 1390,
    cost: 50,
    spots: 8,
    applied: 182,
    deadline: "2026-07-12",
    reportDeadline: "2026-08-20",
    desc: "Vibram Megagrip大底，5mm凸齿，适合技术性越野路线。需完成至少30km越野实测，提交赛道数据+磨损记录。",
    reqLevel: 2,
    status: "open",
  },
  {
    id: "t3",
    title: "Garmin Fenix 8 户外运动手表",
    brand: "Garmin",
    category: "手表",
    cover: "户外运动手表多星定位",
    value: 5980,
    cost: 100,
    spots: 3,
    applied: 412,
    deadline: "2026-07-18",
    reportDeadline: "2026-08-30",
    desc: "多频多星定位，太阳能充电，100米防水。需覆盖跑步/骑行/游泳三场景，提交GPS轨迹精度对比+续航实测。",
    reqLevel: 3,
    status: "open",
  },
  {
    id: "t4",
    title: "Nike ZoomX Streakfly 竞速跑鞋",
    brand: "Nike",
    category: "球鞋",
    cover: "竞速跑鞋马拉松PB",
    value: 1099,
    cost: 50,
    spots: 6,
    applied: 156,
    deadline: "2026-07-10",
    reportDeadline: "2026-08-10",
    desc: "ZoomX泡棉，碳板未采用但重量仅170g。需完成至少1次5km竞速测试，提交配速数据+脚感对比。",
    reqLevel: 2,
    status: "closing",
  },
  {
    id: "t5",
    title: "大疆 Osmo Action 5 Pro 运动相机",
    brand: "DJI",
    category: "数码",
    cover: "运动相机防抖防水",
    value: 2499,
    cost: 80,
    spots: 4,
    applied: 298,
    deadline: "2026-07-20",
    reportDeadline: "2026-09-01",
    desc: "1/1.3英寸传感器，弱光表现提升，裸机防水20米。需提交运动场景(骑行/滑雪/潜水任选)实拍样片+防抖对比。",
    reqLevel: 3,
    status: "open",
  },
  {
    id: "t6",
    title: "Osprey Atmos 65 重装徒步背包",
    brand: "Osprey",
    category: "户外",
    cover: "重装徒步背包背负系统",
    value: 1899,
    cost: 50,
    spots: 5,
    applied: 134,
    deadline: "2026-07-14",
    reportDeadline: "2026-08-25",
    desc: "Anti-Gravity背负系统，65L容量。需完成至少2天1夜重装徒步，提交负重实测+背负系统长时间体验报告。",
    reqLevel: 2,
    status: "open",
  },
]

export function getTrialById(id: string): Trial | undefined {
  return TRIALS.find((t) => t.id === id)
}

// ===== 积分商城商品 =====
export interface ShopItem {
  id: string
  title: string
  brand: string
  category: Category | "虚拟"
  cover: string
  /** 兑换所需积分 */
  cost: number
  /** 库存 */
  stock: number
  /** 已兑出 */
  redeemed: number
  value: number
  type: "physical" | "coupon" | "virtual" | "lottery"
  desc: string
  hot?: boolean
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "s1",
    title: "硬核定制鼠标垫 XL",
    brand: "YINGHE",
    category: "虚拟",
    cover: "定制鼠标垫超大桌垫",
    cost: 200,
    stock: 50,
    redeemed: 12,
    value: 89,
    type: "physical",
    desc: "900x400mm超大尺寸，天然橡胶底，硬核logo暗纹，限量发售。",
    hot: true,
  },
  {
    id: "s2",
    title: "得物 50 元无门槛优惠券",
    brand: "得物",
    category: "虚拟",
    cover: "优惠券满减券",
    cost: 500,
    stock: 100,
    redeemed: 38,
    value: 50,
    type: "coupon",
    desc: "得物App全品类可用，无门槛，有效期30天。",
    hot: true,
  },
  {
    id: "s3",
    title: "京东 PLUS 会员月卡",
    brand: "京东",
    category: "虚拟",
    cover: "PLUS会员月卡",
    cost: 800,
    stock: 30,
    redeemed: 5,
    value: 30,
    type: "virtual",
    desc: "京东PLUS会员1个月，专享价+免邮券+影音会员。",
  },
  {
    id: "s4",
    title: "硬核限量金属徽章套装",
    brand: "YINGHE",
    category: "虚拟",
    cover: "金属徽章套装收藏",
    cost: 350,
    stock: 20,
    redeemed: 8,
    value: 128,
    type: "physical",
    desc: "8大分类专属徽章，锌合金材质，珐琅工艺，编号限量。",
    hot: true,
  },
  {
    id: "s5",
    title: "Steam 100 元充值卡",
    brand: "Steam",
    category: "游戏",
    cover: "Steam充值卡游戏",
    cost: 1000,
    stock: 15,
    redeemed: 3,
    value: 100,
    type: "virtual",
    desc: "Steam钱包充值100元，硬核玩家的弹药库。",
  },
  {
    id: "s6",
    title: "硬核周边抽奖券",
    brand: "YINGHE",
    category: "虚拟",
    cover: "抽奖券大转盘",
    cost: 50,
    stock: 9999,
    redeemed: 421,
    value: 0,
    type: "lottery",
    desc: "消耗50积分抽奖一次，奖品含键盘/跑鞋/手表/优惠券，中奖率35%。",
    hot: true,
  },
  {
    id: "s7",
    title: "Nike 200 元运动装备券",
    brand: "Nike",
    category: "球鞋",
    cover: "Nike优惠券球鞋",
    cost: 600,
    stock: 40,
    redeemed: 11,
    value: 200,
    type: "coupon",
    desc: "Nike官方旗舰店满399减200，球鞋/服装可用。",
  },
  {
    id: "s8",
    title: "硬核创作者流量包",
    brand: "YINGHE",
    category: "虚拟",
    cover: "流量包内容曝光",
    cost: 300,
    stock: 999,
    redeemed: 67,
    value: 0,
    type: "virtual",
    desc: "1篇内容额外曝光5000次，算法加权7天，助力优质内容出圈。",
  },
]

export function getShopItemById(id: string): ShopItem | undefined {
  return SHOP_ITEMS.find((s) => s.id === id)
}
