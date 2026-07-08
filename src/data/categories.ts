import type { CategoryMeta } from "@/types"

export const CATEGORIES: CategoryMeta[] = [
  { key: "推荐", label: "推荐", en: "FEED", icon: "Flame", accent: "text-ember-400" },
  { key: "数码", label: "数码", en: "TECH", icon: "Cpu", accent: "text-volt-400" },
  { key: "汽车", label: "汽车", en: "AUTO", icon: "Car", accent: "text-ember-400" },
  { key: "摩托", label: "摩托", en: "MOTO", icon: "Bike", accent: "text-ember-400" },
  { key: "运动", label: "运动", en: "SPORT", icon: "Dumbbell", accent: "text-volt-400" },
  { key: "电竞", label: "电竞", en: "ESPORTS", icon: "Trophy", accent: "text-volt-400" },
  { key: "户外", label: "户外", en: "OUTDOOR", icon: "Mountain", accent: "text-ember-400" },
  { key: "钓鱼", label: "钓鱼", en: "FISHING", icon: "Fish", accent: "text-ember-400" },
  { key: "游戏", label: "游戏", en: "GAME", icon: "Gamepad2", accent: "text-volt-400" },
  { key: "球鞋", label: "球鞋", en: "KICKS", icon: "Footprints", accent: "text-ember-400" },
  { key: "手表", label: "手表", en: "WATCH", icon: "Watch", accent: "text-volt-400" },
  { key: "穿搭", label: "穿搭", en: "FIT", icon: "Shirt", accent: "text-ember-400" },
  { key: "军事", label: "军事", en: "MILITARY", icon: "Crosshair", accent: "text-ember-400" },
  { key: "酒水", label: "酒水", en: "DRINKS", icon: "Wine", accent: "text-volt-400" },
  { key: "影视", label: "影视", en: "FILM", icon: "Clapperboard", accent: "text-ember-400" },
]

export const CATEGORY_MAP: Record<string, CategoryMeta> = CATEGORIES.reduce(
  (acc, c) => ({ ...acc, [c.key]: c }),
  {} as Record<string, CategoryMeta>,
)
