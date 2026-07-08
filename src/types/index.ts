export type Category =
  | "数码"
  | "汽车"
  | "运动"
  | "户外"
  | "游戏"
  | "球鞋"
  | "手表"
  | "穿搭"
  | "电竞"
  | "摩托"
  | "钓鱼"
  | "军事"
  | "酒水"
  | "影视"

export interface User {
  id: string
  nickname: string
  avatar: string
  bio: string
  badges: string[]
  following: number
  followers: number
  likes: number
  isCreator?: boolean
  cover?: string
}

export interface Comment {
  id: string
  user: User
  content: string
  likes: number
  /** 点灭（踩）数，硬核社区允许负向互动 */
  dislikes?: number
  /** 亮评标记：被点亮的"神评论" */
  lit?: boolean
  replies?: Comment[]
  createdAt: string
}

export interface Post {
  id: string
  author: User
  category: Category
  tags: string[]
  topic?: string
  title: string
  content: string
  images: string[]
  cover: string
  likes: number
  collects: number
  shares: number
  comments: Comment[]
  /** 值/不值投票数（什么值得买式值率） */
  upvotes?: number
  downvotes?: number
  createdAt: string
  /** 用于瀑布流不等高的封面比例提示 */
  ratio?: "tall" | "mid" | "short"
}

export interface Topic {
  id: string
  name: string
  desc: string
  cover: string
  participants: number
  posts: number
  hot: number
}

export interface CategoryMeta {
  key: Category | "推荐"
  label: string
  en: string
  icon: string // lucide icon name
  accent: string // tailwind color class
}

// ============ 斗技场游戏化玩法 ============

/** 斗技场分区 */
export interface ArenaZone {
  id: string
  /** 分区名 */
  name: string
  /** 英文标识 */
  en: string
  /** 对战类型:帖子对决 / 博主对决 */
  battleType: "post" | "user"
  /** 绑定的活动 ID(用于倒计时) */
  activityId: string
  /** 分区主题色 */
  accent: "ember" | "volt"
  /** 圆环上的扇形角度起始(0-360) */
  angleStart: number
  angleEnd: number
}

/** 斗技场一场战斗 */
export interface Battle {
  id: string
  /** 所属分区 */
  zoneId: string
  /** 战斗标题 */
  title: string
  /** A 方数据 */
  sideA: BattleSide
  /** B 方数据 */
  sideB: BattleSide
  /** 该分区剩余天数(活动日期) */
  daysLeft: number
}

/** 战斗一方 */
export interface BattleSide {
  /** 关联帖子或用户的 ID */
  refId: string
  /** 展示名 */
  name: string
  /** 展示副标题 */
  subtitle: string
  /** 封面图 */
  cover: string
  /** 基础票数(mock) */
  baseVotes: number
  /** 跳转目标:帖子详情或用户主页 */
  link: string
  /** 四维属性(从数据派生) */
  stats: BattleStats
}

/** 战斗四维属性 */
export interface BattleStats {
  /** 攻击力:24h 点赞增量(火力) */
  atk: number
  /** 防御力:评论+收藏(硬核度) */
  def: number
  /** 速度:分享数(传播力) */
  spd: number
  /** 暴击:亮评率(神评爆发) */
  crit: number
}

// ============ 像素小人 ============

/** 像素小人配置(16x16) */
export interface PixelAvatar {
  /** 模板 ID(留空表示自定义) */
  templateId?: string
  skin: string // 肤色 hex
  hair: string // 头发色 hex
  hairStyle: number // 发型序号
  top: string // 上衣色 hex
  topStyle: number // 上衣款序号
  bottom: string // 裤子色 hex
  hat: string | null // 帽子色,空表示不戴帽
  hatStyle: number // 帽子款序号
  eye: string // 眼睛色
  accessory: number // 配饰序号(0=无,1=耳机,2=眼镜,3=口罩)
}
