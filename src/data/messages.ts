import type { User } from "@/types"
import { USERS } from "./users"
import { POSTS } from "./posts"

// 消息类型
export type MessageType = "like" | "comment" | "follow" | "system"

export interface AppMessage {
  id: string
  type: MessageType
  user?: User // 点赞/评论/关注消息的发起人
  postId?: string // 关联的帖子（点赞/评论）
  postTitle?: string
  content?: string // 评论内容 / 系统消息正文
  title?: string // 系统消息标题
  createdAt: string
  read: boolean
}

const now = Date.now()
const minsAgo = (m: number) => new Date(now - m * 60000).toISOString()
const hoursAgo = (h: number) => new Date(now - h * 3600000).toISOString()
const daysAgo = (d: number) => new Date(now - d * 86400000).toISOString()

const p1 = POSTS[0]
const p2 = POSTS[1]
const p3 = POSTS[2]

export const MESSAGES: AppMessage[] = [
  // ===== 点赞 =====
  {
    id: "m1",
    type: "like",
    user: USERS[1],
    postId: p1.id,
    postTitle: p1.title,
    createdAt: minsAgo(8),
    read: false,
  },
  {
    id: "m2",
    type: "like",
    user: USERS[3],
    postId: p2.id,
    postTitle: p2.title,
    createdAt: minsAgo(42),
    read: false,
  },
  {
    id: "m3",
    type: "like",
    user: USERS[5],
    postId: p1.id,
    postTitle: p1.title,
    createdAt: hoursAgo(3),
    read: false,
  },
  {
    id: "m4",
    type: "like",
    user: USERS[7],
    postId: p3.id,
    postTitle: p3.title,
    createdAt: hoursAgo(9),
    read: true,
  },
  {
    id: "m5",
    type: "like",
    user: USERS[2],
    postId: p2.id,
    postTitle: p2.title,
    createdAt: daysAgo(1),
    read: true,
  },

  // ===== 评论 =====
  {
    id: "m6",
    type: "comment",
    user: USERS[4],
    postId: p1.id,
    postTitle: p1.title,
    content: "这把QK65我也入了，gasket结构确实顶，比mode80软弹不少",
    createdAt: minsAgo(15),
    read: false,
  },
  {
    id: "m7",
    type: "comment",
    user: USERS[6],
    postId: p2.id,
    postTitle: p2.title,
    content: "AMG GT的声浪真的没法比，建议试试运动+模式",
    createdAt: hoursAgo(2),
    read: false,
  },
  {
    id: "m8",
    type: "comment",
    user: USERS[8],
    postId: p1.id,
    postTitle: p1.title,
    content: "求问GMK Striker现在还值得入吗？价格涨太多了",
    createdAt: hoursAgo(6),
    read: true,
  },
  {
    id: "m9",
    type: "comment",
    user: USERS[1],
    postId: p3.id,
    postTitle: p3.title,
    content: "硬拉300kg太猛了，请问训练计划能出一期吗",
    createdAt: daysAgo(1),
    read: true,
  },

  // ===== 关注 =====
  {
    id: "m10",
    type: "follow",
    user: USERS[3],
    createdAt: minsAgo(30),
    read: false,
  },
  {
    id: "m11",
    type: "follow",
    user: USERS[5],
    createdAt: hoursAgo(5),
    read: false,
  },
  {
    id: "m12",
    type: "follow",
    user: USERS[9],
    createdAt: hoursAgo(20),
    read: true,
  },
  {
    id: "m13",
    type: "follow",
    user: USERS[7],
    createdAt: daysAgo(2),
    read: true,
  },

  // ===== 系统 =====
  {
    id: "m14",
    type: "system",
    title: "恭喜升级为「硬核玩家」",
    content: "你的获赞数突破 2000，已晋升 Lv.2 硬核玩家，解锁专属徽章",
    createdAt: hoursAgo(1),
    read: false,
  },
  {
    id: "m15",
    type: "system",
    title: "你的内容被选入「今日精选」",
    content: "《客制化键盘入坑一年，烧了2万的真实复盘》已被推荐到首页精选流",
    createdAt: hoursAgo(12),
    read: true,
  },
  {
    id: "m16",
    type: "system",
    title: "硬核装备季活动开启",
    content: "分享你的装备清单，赢取定制周边，奖品池超 ¥10w，剩 12 天",
    createdAt: daysAgo(1),
    read: true,
  },
]

export function getMessagesByType(type: MessageType | "all"): AppMessage[] {
  if (type === "all") return MESSAGES
  return MESSAGES.filter((m) => m.type === type)
}

export function unreadCount(type: MessageType | "all" = "all"): number {
  const list = getMessagesByType(type)
  return list.filter((m) => !m.read).length
}
