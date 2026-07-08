import type { PixelAvatar } from "@/types"

// 色板:皮肤/头发/衣服/裤子/帽子都从这里选
export const SKIN_COLORS = ["#F5C9A6", "#E8B58E", "#C98E5E", "#8B5A3C", "#6B4423"]
export const HAIR_COLORS = ["#1A1A1A", "#3D2817", "#6B4423", "#9B7B47", "#C0392B", "#F1C40F", "#E67E22", "#7F8C8D"]
export const CLOTH_COLORS = ["#F97316", "#EA580C", "#84CC16", "#65A30D", "#1A1A1A", "#3D2817", "#7F8C8D", "#C0392B", "#2C3E50", "#F1C40F"]
export const HAT_COLORS = ["#1A1A1A", "#F97316", "#84CC16", "#3D2817", "#7F8C8D", "#C0392B"]
export const EYE_COLORS = ["#1A1A1A", "#3D2817", "#2C3E50"]

// 发型(0-4)
export const HAIR_STYLES = 5
// 上衣款(0-3):0基础T恤 1连帽 2工装 3赛车服
export const TOP_STYLES = 4
// 帽子款(0-3):0无 1棒球帽 2毛线帽 3头盔
export const HAT_STYLES = 4
// 配饰(0-3):0无 1耳机 2眼镜 3口罩
export const ACCESSORIES = 4

// 6 个硬核预设模板:一键套用
export const AVATAR_TEMPLATES: { id: string; name: string; emoji: string; avatar: PixelAvatar }[] = [
  {
    id: "t-soldier",
    name: "硬核兵",
    emoji: "🪖",
    avatar: {
      templateId: "t-soldier",
      skin: SKIN_COLORS[1],
      hair: HAIR_COLORS[0],
      hairStyle: 1,
      top: CLOTH_COLORS[10], // 深蓝
      topStyle: 2, // 工装
      bottom: CLOTH_COLORS[4], // 黑
      hat: HAT_COLORS[0], // 黑
      hatStyle: 3, // 头盔
      eye: EYE_COLORS[0],
      accessory: 0,
    },
  },
  {
    id: "t-racer",
    name: "赛车手",
    emoji: "🏎️",
    avatar: {
      templateId: "t-racer",
      skin: SKIN_COLORS[1],
      hair: HAIR_COLORS[0],
      hairStyle: 0,
      top: CLOTH_COLORS[0], // 橙
      topStyle: 3, // 赛车服
      bottom: CLOTH_COLORS[4],
      hat: HAT_COLORS[1], // 橙帽
      hatStyle: 1, // 棒球帽
      eye: EYE_COLORS[0],
      accessory: 1, // 耳机
    },
  },
  {
    id: "t-lifter",
    name: "健身客",
    emoji: "🏋️",
    avatar: {
      templateId: "t-lifter",
      skin: SKIN_COLORS[0],
      hair: HAIR_COLORS[0],
      hairStyle: 2,
      top: CLOTH_COLORS[0], // 橙
      topStyle: 0, // T恤
      bottom: CLOTH_COLORS[4],
      hat: null,
      hatStyle: 0,
      eye: EYE_COLORS[0],
      accessory: 2, // 眼镜
    },
  },
  {
    id: "t-gamer",
    name: "玩家",
    emoji: "🎮",
    avatar: {
      templateId: "t-gamer",
      skin: SKIN_COLORS[1],
      hair: HAIR_COLORS[6], // 橙黄
      hairStyle: 3,
      top: CLOTH_COLORS[2], // 绿
      topStyle: 1, // 连帽
      bottom: CLOTH_COLORS[4],
      hat: null,
      hatStyle: 0,
      eye: EYE_COLORS[0],
      accessory: 1, // 耳机
    },
  },
  {
    id: "t-angler",
    name: "渔夫",
    emoji: "🎣",
    avatar: {
      templateId: "t-angler",
      skin: SKIN_COLORS[2],
      hair: HAIR_COLORS[1],
      hairStyle: 1,
      top: CLOTH_COLORS[5], // 棕
      topStyle: 2, // 工装
      bottom: CLOTH_COLORS[5],
      hat: HAT_COLORS[3], // 棕帽
      hatStyle: 2, // 毛线帽
      eye: EYE_COLORS[0],
      accessory: 3, // 口罩
    },
  },
  {
    id: "t-craftsman",
    name: "工匠",
    emoji: "🔧",
    avatar: {
      templateId: "t-craftsman",
      skin: SKIN_COLORS[2],
      hair: HAIR_COLORS[1],
      hairStyle: 4,
      top: CLOTH_COLORS[4], // 黑
      topStyle: 2, // 工装
      bottom: CLOTH_COLORS[6], // 灰
      hat: HAT_COLORS[0],
      hatStyle: 1, // 棒球帽
      eye: EYE_COLORS[1],
      accessory: 2, // 眼镜
    },
  },
]

export const TEMPLATE_MAP: Record<string, PixelAvatar> = AVATAR_TEMPLATES.reduce(
  (acc, t) => ({ ...acc, [t.id]: t.avatar }),
  {} as Record<string, PixelAvatar>,
)

export function getTemplate(id: string): PixelAvatar | undefined {
  return TEMPLATE_MAP[id]
}

// 默认小人(新用户首次进入)
export const DEFAULT_AVATAR: PixelAvatar = AVATAR_TEMPLATES[0].avatar
