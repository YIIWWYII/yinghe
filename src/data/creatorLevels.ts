// 创作者等级体系（得物引力平台式）

export interface CreatorLevel {
  level: number
  name: string
  en: string
  /** 升级所需粉丝数 */
  reqFollowers: number
  /** 升级所需累计发布数 */
  reqPosts: number
  /** 升级所需累计获赞数 */
  reqLikes: number
  /** 等级权益 */
  perks: string[]
  /** 配色 */
  accent: "ember" | "volt" | "ash"
  /** 图标 emoji */
  icon: string
}

export const CREATOR_LEVELS: CreatorLevel[] = [
  {
    level: 1,
    name: "硬核新兵",
    en: "ROOKIE",
    reqFollowers: 0,
    reqPosts: 0,
    reqLikes: 0,
    perks: ["发布内容权限", "基础互动", "签到积分"],
    accent: "ash",
    icon: "🌱",
  },
  {
    level: 2,
    name: "硬核玩家",
    en: "PLAYER",
    reqFollowers: 100,
    reqPosts: 10,
    reqLikes: 500,
    perks: ["众测申请权", "积分商城解锁", "评论置顶"],
    accent: "ember",
    icon: "⚡",
  },
  {
    level: 3,
    name: "硬核达人",
    en: "EXPERT",
    reqFollowers: 1000,
    reqPosts: 50,
    reqLikes: 5000,
    perks: ["专属徽章", "内容加权曝光", "广告分成资格"],
    accent: "ember",
    icon: "🔥",
  },
  {
    level: 4,
    name: "硬核创作者",
    en: "CREATOR",
    reqFollowers: 10000,
    reqPosts: 200,
    reqLikes: 50000,
    perks: ["商单接单权", "品牌合作", "流量保底", "专属客服"],
    accent: "volt",
    icon: "👑",
  },
  {
    level: 5,
    name: "传奇创作者",
    en: "LEGEND",
    reqFollowers: 100000,
    reqPosts: 500,
    reqLikes: 200000,
    perks: ["官方认证V", "全站流量倾斜", "年度颁奖", "分成上限解锁"],
    accent: "volt",
    icon: "🏆",
  },
]

// 根据粉丝/发布/获赞计算当前等级
export function calcCreatorLevel(followers: number, posts: number, likes: number): CreatorLevel {
  let current = CREATOR_LEVELS[0]
  for (const lv of CREATOR_LEVELS) {
    if (followers >= lv.reqFollowers && posts >= lv.reqPosts && likes >= lv.reqLikes) {
      current = lv
    }
  }
  return current
}

// 下一等级
export function nextCreatorLevel(level: number): CreatorLevel | null {
  return CREATOR_LEVELS.find((lv) => lv.level === level + 1) ?? null
}

// 计算升级进度（0-100）
export function levelProgress(
  current: CreatorLevel,
  next: CreatorLevel | null,
  followers: number,
  posts: number,
  likes: number,
): number {
  if (!next) return 100
  const fProgress = Math.min(100, (followers / next.reqFollowers) * 100)
  const pProgress = Math.min(100, (posts / next.reqPosts) * 100)
  const lProgress = Math.min(100, (likes / next.reqLikes) * 100)
  return Math.round((fProgress + pProgress + lProgress) / 3)
}
