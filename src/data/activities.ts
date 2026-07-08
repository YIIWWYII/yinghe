// 活动专题 + 多赛道积分榜数据

export interface Activity {
  id: string
  title: string
  subtitle: string
  desc: string
  cover: string
  /** 奖金池 */
  prizePool: string
  /** 剩余天数 */
  daysLeft: number
  /** 参与人数 */
  participants: number
  /** 状态 */
  status: "hot" | "new" | "ending"
  /** 配色 */
  accent: "ember" | "volt"
}

export const ACTIVITIES: Activity[] = [
  {
    id: "a1",
    title: "硬核装备季",
    subtitle: "分享你的装备清单",
    desc: "晒出你的硬核装备清单，从键盘到摩托，从球鞋到酒柜。优质内容赢定制周边+现金奖励。",
    cover: "硬核装备 清单 集合 暗调 工业风 橙色",
    prizePool: "¥10w",
    daysLeft: 12,
    participants: 8420,
    status: "hot",
    accent: "ember",
  },
  {
    id: "a2",
    title: "S赛战术大师",
    subtitle: "S15总决赛预测+复盘",
    desc: "预测总决赛MVP、复盘关键对局、分析BP思路。最准预测+最深复盘瓜分奖金。",
    cover: "英雄联盟电竞 暗调 霓虹蓝 舞台",
    prizePool: "¥3w",
    daysLeft: 5,
    participants: 3210,
    status: "hot",
    accent: "volt",
  },
  {
    id: "a3",
    title: "威士忌味觉地图",
    subtitle: "6大产区品鉴挑战",
    desc: "盲品6大产区威士忌，写出你的品鉴笔记。最专业笔记赢单一麦芽礼盒。",
    cover: "威士忌品鉴 酒杯 琥珀色 暗调 复古",
    prizePool: "¥2w",
    daysLeft: 18,
    participants: 1560,
    status: "new",
    accent: "ember",
  },
  {
    id: "a4",
    title: "路亚爆护挑战",
    subtitle: "晒你的渔获记录",
    desc: "分享你的路亚爆护经历，从装备到技巧。单次最大鱼获+年度总成绩双赛道。",
    cover: "路亚钓鱼 渔获 暗调 户外 黄昏",
    prizePool: "¥1.5w",
    daysLeft: 3,
    participants: 980,
    status: "ending",
    accent: "ember",
  },
]

// 多赛道积分榜（识货式）
export interface LeaderEntry {
  rank: number
  userId: string
  nickname: string
  avatar: string
  /** 积分 */
  score: number
  /** 该赛道发布数 */
  posts: number
  /** 本周变化 */
  trend: "up" | "down" | "same"
  trendValue?: number
}

export interface LeaderboardTrack {
  id: string
  name: string
  desc: string
  icon: string
  entries: LeaderEntry[]
}

export const LEADERBOARD_TRACKS: LeaderboardTrack[] = [
  {
    id: "track-all",
    name: "总榜",
    desc: "全平台积分榜",
    icon: "🏆",
    entries: [
      { rank: 1, userId: "u2", nickname: "钛合金老猫", avatar: "硬核用户头像 橙色 暗调", score: 2840, posts: 47, trend: "same" },
      { rank: 2, userId: "u5", nickname: "赛道孤狼", avatar: "硬核用户头像 绿色 暗调", score: 2410, posts: 38, trend: "up", trendValue: 2 },
      { rank: 3, userId: "u1", nickname: "硬核老张", avatar: "硬核用户头像 橙色 暗调", score: 2180, posts: 41, trend: "down", trendValue: 1 },
      { rank: 4, userId: "u8", nickname: "机械师阿K", avatar: "硬核用户头像 绿色 暗调", score: 1920, posts: 33, trend: "up", trendValue: 1 },
      { rank: 5, userId: "u3", nickname: "山系玩家", avatar: "硬核用户头像 橙色 暗调", score: 1740, posts: 29, trend: "same" },
      { rank: 6, userId: "u7", nickname: "竞速之王", avatar: "硬核用户头像 绿色 暗调", score: 1560, posts: 25, trend: "up", trendValue: 3 },
      { rank: 7, userId: "u9", nickname: "复古玩家", avatar: "硬核用户头像 橙色 暗调", score: 1380, posts: 22, trend: "down", trendValue: 2 },
      { rank: 8, userId: "u4", nickname: "皮革匠人", avatar: "硬核用户头像 绿色 暗调", score: 1240, posts: 19, trend: "same" },
    ],
  },
  {
    id: "track-tech",
    name: "数码赛道",
    desc: "键盘/数码/科技",
    icon: "💻",
    entries: [
      { rank: 1, userId: "u1", nickname: "硬核老张", avatar: "硬核用户头像 橙色 暗调", score: 1820, posts: 18, trend: "same" },
      { rank: 2, userId: "u8", nickname: "机械师阿K", avatar: "硬核用户头像 绿色 暗调", score: 1540, posts: 15, trend: "up", trendValue: 1 },
      { rank: 3, userId: "u2", nickname: "钛合金老猫", avatar: "硬核用户头像 橙色 暗调", score: 1380, posts: 14, trend: "down", trendValue: 1 },
      { rank: 4, userId: "u5", nickname: "赛道孤狼", avatar: "硬核用户头像 绿色 暗调", score: 920, posts: 9, trend: "up", trendValue: 2 },
      { rank: 5, userId: "u9", nickname: "复古玩家", avatar: "硬核用户头像 橙色 暗调", score: 780, posts: 8, trend: "same" },
    ],
  },
  {
    id: "track-gear",
    name: "装备赛道",
    desc: "球鞋/手表/穿搭",
    icon: "👟",
    entries: [
      { rank: 1, userId: "u2", nickname: "钛合金老猫", avatar: "硬核用户头像 橙色 暗调", score: 1460, posts: 16, trend: "same" },
      { rank: 2, userId: "u7", nickname: "竞速之王", avatar: "硬核用户头像 绿色 暗调", score: 1180, posts: 12, trend: "up", trendValue: 2 },
      { rank: 3, userId: "u4", nickname: "皮革匠人", avatar: "硬核用户头像 绿色 暗调", score: 940, posts: 10, trend: "down", trendValue: 1 },
      { rank: 4, userId: "u3", nickname: "山系玩家", avatar: "硬核用户头像 橙色 暗调", score: 820, posts: 8, trend: "up", trendValue: 1 },
      { rank: 5, userId: "u1", nickname: "硬核老张", avatar: "硬核用户头像 橙色 暗调", score: 680, posts: 7, trend: "same" },
    ],
  },
  {
    id: "track-life",
    name: "生活赛道",
    desc: "酒水/影视/钓鱼",
    icon: "🥃",
    entries: [
      { rank: 1, userId: "u5", nickname: "赛道孤狼", avatar: "硬核用户头像 绿色 暗调", score: 1290, posts: 14, trend: "up", trendValue: 3 },
      { rank: 2, userId: "u8", nickname: "机械师阿K", avatar: "硬核用户头像 绿色 暗调", score: 980, posts: 11, trend: "same" },
      { rank: 3, userId: "u9", nickname: "复古玩家", avatar: "硬核用户头像 橙色 暗调", score: 820, posts: 9, trend: "down", trendValue: 1 },
      { rank: 4, userId: "u2", nickname: "钛合金老猫", avatar: "硬核用户头像 橙色 暗调", score: 700, posts: 8, trend: "up", trendValue: 1 },
      { rank: 5, userId: "u6", nickname: "潮玩达人", avatar: "硬核用户头像 绿色 暗调", score: 580, posts: 6, trend: "same" },
    ],
  },
]
