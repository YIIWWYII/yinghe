import type { PixelAvatar } from "@/types"

interface PixelAvatarProps {
  avatar: PixelAvatar
  /** 像素画布尺寸(像素),默认 64 */
  size?: number
  className?: string
  /** 是否浮动动画 */
  floating?: boolean
}

const GRID = 16

// 像素方格定义:基于 16x16 网格,坐标 (col, row),0,0 在左上
type Px = { c: number; r: number }

// 头部范围:col 4-11, row 2-9
// 身体范围:col 4-11, row 10-14
// 腿:col 5-6 + col 9-10, row 14-15
// 手臂:col 3 + col 12, row 10-13

// 生成头部矩形像素
function rect(c0: number, r0: number, c1: number, r1: number): Px[] {
  const out: Px[] = []
  for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) out.push({ c, r })
  return out
}

// 脸部底色(皮肤)
const FACE: Px[] = rect(5, 3, 10, 9)
// 耳朵
const EARS: Px[] = [{ c: 4, r: 5 }, { c: 4, r: 6 }, { c: 11, r: 5 }, { c: 11, r: 6 }]
// 脖子
const NECK: Px[] = rect(7, 9, 8, 9)
// 身体(上衣)
function bodyPixels(style: number): Px[] {
  // 0 T恤 1 连帽 2 工装 3 赛车服
  const base = rect(4, 10, 11, 13)
  if (style === 1) {
    // 连帽:加领口
    return [...base, ...rect(6, 9, 9, 9)]
  }
  if (style === 2) {
    // 工装:加胸口口袋线
    return base
  }
  if (style === 3) {
    // 赛车服:加条纹(用色块表示,这里只返回主体)
    return base
  }
  return base
}
// 手臂
const ARMS: Px[] = [...rect(3, 10, 3, 12), ...rect(12, 10, 12, 12)]
// 腿(裤子)
const LEGS: Px[] = [...rect(5, 14, 6, 15), ...rect(9, 14, 10, 15)]
// 鞋
const SHOES: Px[] = [...rect(5, 15, 6, 15), ...rect(9, 15, 10, 15)]

// 头发(按发型)
function hairPixels(style: number): Px[] {
  // 0 短发 1 寸头 2 长发 3 莫西干 4 光头(空)
  if (style === 0) return rect(4, 2, 11, 3)
  if (style === 1) return [{ c: 4, r: 2 }, { c: 5, r: 2 }, { c: 6, r: 2 }, { c: 7, r: 2 }, { c: 8, r: 2 }, { c: 9, r: 2 }, { c: 10, r: 2 }, { c: 11, r: 2 }]
  if (style === 2) return [...rect(4, 2, 11, 3), { c: 4, r: 4 }, { c: 4, r: 5 }, { c: 11, r: 4 }, { c: 11, r: 5 }]
  if (style === 3) return [{ c: 7, r: 1 }, { c: 8, r: 1 }, { c: 7, r: 2 }, { c: 8, r: 2 }]
  return [] // 光头
}

// 眼睛
const EYES: Px[] = [{ c: 6, r: 6 }, { c: 9, r: 6 }]
// 嘴
const MOUTH: Px[] = [{ c: 7, r: 8 }, { c: 8, r: 8 }]

// 帽子
function hatPixels(style: number): Px[] {
  // 0 无 1 棒球帽 2 毛线帽 3 头盔
  if (style === 1) return [...rect(4, 1, 11, 2), { c: 12, r: 2 }] // 帽檐
  if (style === 2) return [...rect(4, 1, 11, 2), { c: 7, r: 0 }, { c: 8, r: 0 }] // 毛球
  if (style === 3) return rect(3, 1, 12, 3)
  return []
}

export default function PixelAvatar({ avatar, size = 64, className, floating = false }: PixelAvatarProps) {
  const cell = size / GRID
  // 构建像素列表:[color, pixels]
  const layers: { color: string; pxs: Px[]; z: number }[] = []

  // 腿(底)
  layers.push({ color: avatar.bottom, pxs: LEGS, z: 0 })
  layers.push({ color: "#1A1A1A", pxs: SHOES, z: 0 })
  // 身体
  layers.push({ color: avatar.top, pxs: bodyPixels(avatar.topStyle), z: 1 })
  layers.push({ color: avatar.top, pxs: ARMS, z: 1 })
  // 脖子
  layers.push({ color: avatar.skin, pxs: NECK, z: 1 })
  // 脸
  layers.push({ color: avatar.skin, pxs: FACE, z: 2 })
  layers.push({ color: avatar.skin, pxs: EARS, z: 2 })
  // 头发
  const hair = hairPixels(avatar.hairStyle)
  if (hair.length > 0) layers.push({ color: avatar.hair, pxs: hair, z: 3 })
  // 帽子
  if (avatar.hat) {
    const hat = hatPixels(avatar.hatStyle)
    if (hat.length > 0) layers.push({ color: avatar.hat, pxs: hat, z: 4 })
  }
  // 眼睛
  layers.push({ color: avatar.eye, pxs: EYES, z: 5 })
  // 嘴
  layers.push({ color: "#8B3A2A", pxs: MOUTH, z: 5 })
  // 配饰
  if (avatar.accessory === 1) {
    // 耳机:两侧
    layers.push({ color: "#1A1A1A", pxs: [{ c: 3, r: 5 }, { c: 3, r: 6 }, { c: 12, r: 5 }, { c: 12, r: 6 }, { c: 4, r: 2 }, { c: 5, r: 2 }, { c: 10, r: 2 }, { c: 11, r: 2 }], z: 5 })
  } else if (avatar.accessory === 2) {
    // 眼镜
    layers.push({ color: "#1A1A1A", pxs: [{ c: 5, r: 6 }, { c: 7, r: 6 }, { c: 8, r: 6 }, { c: 10, r: 6 }], z: 5 })
  } else if (avatar.accessory === 3) {
    // 口罩
    layers.push({ color: "#E5E7EB", pxs: rect(5, 7, 10, 8), z: 4 })
  }

  return (
    <svg
      viewBox={`0 0 ${GRID} ${GRID}`}
      width={size}
      height={size}
      className={className}
      style={floating ? { animation: "pixel-float 3s ease-in-out infinite" } : undefined}
      shapeRendering="crispEdges"
    >
      <defs>
        <style>{`
          @keyframes pixel-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-2px); }
          }
        `}</style>
      </defs>
      {layers.map((layer, i) =>
        layer.pxs.map((px, j) => (
          <rect
            key={`${i}-${j}`}
            x={px.c * cell}
            y={px.r * cell}
            width={cell}
            height={cell}
            fill={layer.color}
          />
        )),
      )}
    </svg>
  )
}
