import { useParams, useNavigate } from "react-router-dom"
import {
  ChevronLeft,
  ExternalLink,
  Check,
  Zap,
  Shield,
  Wind,
  Crown,
  Heart,
  ShoppingBag,
  TrendingUp,
} from "lucide-react"
import { ARENA_ISLANDS } from "@/data/arena"
import {
  SHOP_PRODUCTS,
  calcStatsFromOwned,
  calcStatsFromActivity,
  calcTotalStats,
  STAT_LABEL,
  STAT_COLOR,
  type StatType,
  type ShopProduct,
  type ActivityCounts,
} from "@/data/arenaShop"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { cn, fmt } from "@/lib/utils"
import SmartImage from "@/components/SmartImage"

// 每家店铺对应的主属性
const SHOP_STAT: Record<string, StatType> = {
  weapon: "atk",
  guard: "def",
  motor: "spd",
  taste: "crit",
  supply: "hp",
}

const STAT_ICON: Record<StatType, typeof Zap> = {
  atk: Zap,
  def: Shield,
  spd: Wind,
  crit: Crown,
  hp: Heart,
}

// 战绩厅用的属性全展示顺序
const ALL_STATS: StatType[] = ["atk", "def", "spd", "crit", "hp"]

export default function ArenaShop() {
  const { shopId } = useParams<{ shopId: string }>()
  const navigate = useNavigate()
  const ownedShopItems = useAppStore((s) => s.ownedShopItems)
  const toggleOwnedShopItem = useAppStore((s) => s.toggleOwnedShopItem)
  const toast = useToast((s) => s.show)

  // 读取用户各类活跃行为数据(用于行为经验计算)
  const likedPosts = useAppStore((s) => s.likedPosts)
  const likedComments = useAppStore((s) => s.likedComments)
  const litComments = useAppStore((s) => s.litComments)
  const collectedPosts = useAppStore((s) => s.collectedPosts)
  const followedUsers = useAppStore((s) => s.followedUsers)
  const myPosts = useAppStore((s) => s.myPosts)
  const checkInDays = useAppStore((s) => s.checkInDays)
  const postVotes = useAppStore((s) => s.postVotes)
  const appliedTrials = useAppStore((s) => s.appliedTrials)

  const shop = ARENA_ISLANDS.find((s) => s.id === `shop-${shopId}`)
  const products = shopId ? SHOP_PRODUCTS[shopId] ?? [] : []

  // 行为次数统计(从 store 派生)
  const activityCounts: ActivityCounts = {
    posts: myPosts.length,
    trials: appliedTrials.length,
    collects: collectedPosts.length,
    follows: followedUsers.length,
    likes: likedPosts.length,
    votes: Object.keys(postVotes).length,
    litComments: litComments.length,
    comments: likedComments.length,
    checkInDays: checkInDays,
  }

  // 全局总属性(装备来源 + 行为来源)
  const totalStats = calcTotalStats(ownedShopItems, activityCounts)
  const activityStats = calcStatsFromActivity(activityCounts)
  // 全局已入坑的属性汇总(装备来源,店铺头部用)
  const ownedStats = calcStatsFromOwned(ownedShopItems)

  // 本店已入坑的商品
  const ownedInShop = products.filter((p) => ownedShopItems.includes(p.id))
  const shopStat = shopId ? SHOP_STAT[shopId] : undefined

  if (!shop) {
    return (
      <div className="flex flex-col h-full bg-carbon-950 items-center justify-center">
        <p className="text-ash-400 text-sm mb-3">店铺不存在</p>
        <button
          onClick={() => navigate("/arena")}
          className="px-4 py-2 bg-ember-500 text-white rounded-lg text-sm font-bold"
        >
          返回斗技场
        </button>
      </div>
    )
  }

  const isRecord = shopId === "record"

  const handleToggleOwned = (p: ShopProduct) => {
    const wasOwned = ownedShopItems.includes(p.id)
    toggleOwnedShopItem(p.id)
    if (!wasOwned) {
      toast(`已入坑「${p.name}」· +${p.exp} EXP · ${STAT_LABEL[p.stat]} +${p.statBonus}`, "success")
    } else {
      toast(`已取消「${p.name}」`, "info")
    }
  }

  return (
    <div className="flex flex-col h-full bg-carbon-950">
      {/* 顶部:返回 + 店铺招牌 */}
      <header className="shrink-0 sticky top-0 z-30 bg-carbon-950/95 backdrop-blur border-b border-ash-800">
        <div className="flex items-center h-12 px-2">
          <button
            onClick={() => navigate("/arena")}
            className="w-9 h-9 flex items-center justify-center text-ash-200 hover:text-ember-400"
            aria-label="返回"
          >
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>
          <div className="flex-1 flex items-center justify-center gap-2">
            <span className="text-2xl">{shop.emoji}</span>
            <div className="text-center">
              <div className="text-[14px] font-display font-bold text-ash-100">{shop.name}</div>
              <div className="text-[8px] font-mono text-ash-500 tracking-widest uppercase">
                {shop.en}
              </div>
            </div>
          </div>
          {/* 已入坑数 */}
          <div className="flex items-center gap-1 px-2 py-1 bg-volt-500/15 border border-volt-500/30 rounded-lg">
            <Check size={11} className="text-volt-400" />
            <span className="text-[11px] font-mono font-bold text-volt-400">
              {isRecord ? ownedShopItems.length : ownedInShop.length}
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
        {/* 店铺头部:当前属性加成面板 */}
        <div
          className={cn(
            "px-3 py-3 border-b",
            shop.accent === "ember"
              ? "bg-gradient-to-b from-ember-950/40 to-transparent border-ember-500/20"
              : "bg-gradient-to-b from-volt-950/40 to-transparent border-volt-500/20",
          )}
        >
          <p className="text-[11px] text-ash-400 text-center mb-2">{shop.desc}</p>

          {/* 属性加成卡 */}
          {isRecord ? (
            <RecordStats totalStats={totalStats} ownedCount={ownedShopItems.length} />
          ) : (
            shopStat && (
              <ShopStatPanel
                stat={shopStat}
                shopName={shop.name}
                bonus={ownedStats[shopStat]}
                exp={ownedInShop.reduce((s, p) => s + p.exp, 0)}
                ownedCount={ownedInShop.length}
                total={products.length}
              />
            )
          )}
        </div>

        {/* 战绩厅:无商品,只展示 */}
        {isRecord ? (
          <RecordDetail
            totalStats={totalStats}
            activityStats={activityStats}
            ownedCount={ownedShopItems.length}
          />
        ) : (
          /* 商品列表 */
          <div className="px-3 py-3 space-y-2.5">
            <div className="flex items-center gap-1.5 mb-1">
              <ShoppingBag size={12} className="text-ember-400" />
              <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">
                GOODS · 真实好物
              </span>
              <div className="flex-1 h-px bg-ash-800" />
              <span className="text-[9px] font-mono text-ash-600">{products.length} 件</span>
            </div>

            {products.map((p, i) => {
              const owned = ownedShopItems.includes(p.id)
              const StatIcon = STAT_ICON[p.stat]
              return (
                <div
                  key={p.id}
                  className={cn(
                    "surface rounded-xl overflow-hidden animate-stagger-in transition-all",
                    owned
                      ? "border-volt-500/50 bg-volt-950/20"
                      : "hover:border-ember-500/40",
                  )}
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="flex gap-2.5 p-2.5">
                    {/* 商品图 */}
                    <div className="relative shrink-0">
                      <SmartImage
                        src={p.cover}
                        alt={p.name}
                        className="w-20 h-20 rounded-lg border border-ash-700"
                        imgClassName="w-full h-full object-cover"
                      />
                      {owned && (
                        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-volt-400 text-carbon-950 flex items-center justify-center shadow-glow">
                          <Check size={11} strokeWidth={3} />
                        </div>
                      )}
                    </div>

                    {/* 商品信息 */}
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-1">
                        <div className="min-w-0">
                          <div className="text-[9px] font-mono text-ash-500 uppercase tracking-wider">
                            {p.brand}
                          </div>
                          <h3 className="text-[12px] font-bold text-ash-100 leading-tight truncate">
                            {p.name}
                          </h3>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="text-[13px] font-display font-bold text-ember-400">
                            ¥{p.price.toLocaleString()}
                          </div>
                        </div>
                      </div>

                      <p className="text-[10px] text-ash-400 mt-0.5 line-clamp-1 leading-relaxed">
                        {p.desc}
                      </p>

                      {/* 经验 + 属性加成 */}
                      <div className="flex items-center gap-1.5 mt-1">
                        <span
                          className={cn(
                            "flex items-center gap-0.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-carbon-800",
                            "text-volt-400",
                          )}
                        >
                          <TrendingUp size={9} />
                          +{p.exp} EXP
                        </span>
                        <span
                          className={cn(
                            "flex items-center gap-0.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-carbon-800",
                            STAT_COLOR[p.stat],
                          )}
                        >
                          <StatIcon size={9} />
                          {STAT_LABEL[p.stat]} +{p.statBonus}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 操作栏:去购买 + 已入坑 */}
                  <div className="flex border-t border-ash-800">
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex-1 flex items-center justify-center gap-1 py-2 text-[11px] font-bold transition-colors",
                        shop.accent === "ember"
                          ? "text-ember-400 hover:bg-ember-500/10"
                          : "text-volt-400 hover:bg-volt-500/10",
                      )}
                    >
                      <ExternalLink size={11} />
                      去购买
                    </a>
                    <button
                      onClick={() => handleToggleOwned(p)}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-1 py-2 text-[11px] font-bold border-l border-ash-800 transition-colors active:scale-[0.98]",
                        owned
                          ? "bg-volt-500/15 text-volt-400"
                          : "text-ash-300 hover:bg-ash-800/40",
                      )}
                    >
                      <Check size={11} strokeWidth={owned ? 3 : 2} />
                      {owned ? "已入坑" : "标记入坑"}
                    </button>
                  </div>
                </div>
              )
            })}

            {/* 店铺说明 */}
            <div className="px-1 pt-2 pb-4">
              <div className="p-3 surface rounded-xl">
                <p className="text-[10px] text-ash-500 leading-relaxed">
                  这里的商品都是真实可购买的硬核好物。
                  <span className="text-volt-400 font-bold">买过 = 有经验</span>
                  ,经验会自动转化为你的斗技场四维属性,让你在对战中更强。
                  「去购买」跳转外部商家,「标记入坑」记录你已拥有的装备。
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ============ 店铺属性加成面板 ============ */
function ShopStatPanel({
  stat,
  shopName,
  bonus,
  exp,
  ownedCount,
  total,
}: {
  stat: StatType
  shopName: string
  bonus: number
  exp: number
  ownedCount: number
  total: number
}) {
  const StatIcon = STAT_ICON[stat]
  const maxBonus = 100
  const pct = Math.min(100, (bonus / maxBonus) * 100)

  return (
    <div className="surface rounded-xl p-2.5">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <span className={cn("flex items-center gap-1", STAT_COLOR[stat])}>
            <StatIcon size={13} strokeWidth={2.5} />
            <span className="text-[12px] font-display font-bold">{STAT_LABEL[stat]}</span>
          </span>
          <span className="text-[9px] font-mono text-ash-500 uppercase">当前加成</span>
        </div>
        <div className="text-right">
          <span className={cn("text-[18px] font-display font-bold", STAT_COLOR[stat])}>
            +{bonus}
          </span>
        </div>
      </div>

      {/* 进度条 */}
      <div className="h-1.5 bg-carbon-800 rounded-full overflow-hidden mb-2">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            stat === "atk" && "bg-ember-500",
            stat === "def" && "bg-volt-400",
            stat === "spd" && "bg-blue-400",
            stat === "crit" && "bg-yellow-400",
            stat === "hp" && "bg-red-400",
          )}
          style={{ width: `${Math.max(2, pct)}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[9px] font-mono text-ash-500">
        <span className="flex items-center gap-0.5">
          <TrendingUp size={9} className="text-volt-400" />
          {shopName}经验 {exp}
        </span>
        <span>
          入坑 {ownedCount}/{total}
        </span>
      </div>
    </div>
  )
}

/* ============ 战绩厅:顶部汇总 ============ */
function RecordStats({
  totalStats,
  ownedCount,
}: {
  totalStats: ReturnType<typeof calcTotalStats>
  ownedCount: number
}) {
  // 经验来源占比
  const gearPct = totalStats.totalExp > 0
    ? Math.round((totalStats.gearExp / totalStats.totalExp) * 100)
    : 0
  const actPct = 100 - gearPct

  return (
    <div className="surface rounded-xl p-2.5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-display font-bold text-ash-200">斗技场战力总览</span>
        <span className="text-[9px] font-mono text-ash-500 uppercase">POWER</span>
      </div>
      <div className="flex items-end gap-1">
        <span className="text-[28px] font-display font-bold text-ember-400 leading-none">
          {fmt(totalStats.totalExp)}
        </span>
        <span className="text-[10px] font-mono text-ash-500 mb-1">总经验值</span>
      </div>

      {/* 经验来源分布条 */}
      <div className="mt-2">
        <div className="flex h-1.5 rounded-full overflow-hidden bg-carbon-800">
          <div className="bg-ember-500" style={{ width: `${gearPct}%` }} />
          <div className="bg-volt-400" style={{ width: `${actPct}%` }} />
        </div>
        <div className="flex items-center justify-between mt-1 text-[9px] font-mono">
          <span className="text-ember-400">装备 {totalStats.gearExp}</span>
          <span className="text-volt-400">活跃 {totalStats.activityExp}</span>
        </div>
      </div>

      <div className="text-[9px] font-mono text-ash-500 mt-1.5">
        已入坑 {ownedCount} 件装备 · 越活跃战力越强
      </div>
    </div>
  )
}

/* ============ 战绩厅:详情展示 ============ */
function RecordDetail({
  totalStats,
  activityStats,
  ownedCount,
}: {
  totalStats: ReturnType<typeof calcTotalStats>
  activityStats: ReturnType<typeof calcStatsFromActivity>
  ownedCount: number
}) {
  // 战力 = 四维总和 + 血量 + 经验/10
  const power =
    totalStats.atk +
    totalStats.def +
    totalStats.spd +
    totalStats.crit +
    totalStats.hp +
    Math.floor(totalStats.totalExp / 10)

  return (
    <div className="px-3 py-3 space-y-3">
      {/* 四维属性全展示 */}
      <div className="flex items-center gap-1.5 mb-1">
        <Crown size={12} className="text-yellow-400" />
        <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">
          STATS · 四维属性
        </span>
        <div className="flex-1 h-px bg-ash-800" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        {ALL_STATS.map((stat) => {
          const StatIcon = STAT_ICON[stat]
          const val = totalStats[stat]
          return (
            <div key={stat} className="surface rounded-xl p-2.5">
              <div className="flex items-center justify-between mb-1">
                <span className={cn("flex items-center gap-1", STAT_COLOR[stat])}>
                  <StatIcon size={12} strokeWidth={2.5} />
                  <span className="text-[11px] font-display font-bold">{STAT_LABEL[stat]}</span>
                </span>
                <span className="text-[9px] font-mono text-ash-600 uppercase">{stat}</span>
              </div>
              <div className={cn("text-[22px] font-display font-bold leading-none", STAT_COLOR[stat])}>
                +{val}
              </div>
              <div className="text-[8px] font-mono text-ash-600 mt-1">
                {val > 0 ? "已激活" : "未激活"}
              </div>
            </div>
          )
        })}
      </div>

      {/* 行为经验来源 */}
      <div className="flex items-center gap-1.5 mb-1">
        <TrendingUp size={12} className="text-volt-400" />
        <span className="text-[11px] font-mono font-bold text-ash-400 tracking-widest uppercase">
          ACTIVITY · 活跃经验
        </span>
        <div className="flex-1 h-px bg-ash-800" />
      </div>
      <p className="text-[10px] text-ash-500 -mt-1">
        不只买装备,发帖/挑战/点赞/评论/签到等活跃行为都算经验
      </p>

      <div className="space-y-1.5">
        {activityStats.perItem.map(({ def, count, exp, bonus }) => {
          const StatIcon = STAT_ICON[def.stat]
          return (
            <div
              key={def.key}
              className={cn(
                "surface rounded-xl p-2.5 flex items-center gap-2.5",
                count > 0 && "border-volt-500/30",
              )}
            >
              <span className="text-xl shrink-0">{def.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[12px] font-bold text-ash-100">{def.label}</span>
                  <span className={cn("flex items-center gap-0.5 text-[9px] font-mono font-bold", STAT_COLOR[def.stat])}>
                    <StatIcon size={9} />
                    {STAT_LABEL[def.stat]}+{def.bonusPer}/次
                  </span>
                </div>
                <p className="text-[9px] text-ash-500 mt-0.5">{def.desc}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[14px] font-display font-bold text-ash-100 leading-none">
                  {count}
                  <span className="text-[9px] font-mono text-ash-500 ml-0.5">次</span>
                </div>
                <div className="text-[9px] font-mono text-volt-400 mt-0.5">
                  +{exp} EXP
                </div>
                {bonus > 0 && (
                  <div className={cn("text-[9px] font-mono font-bold", STAT_COLOR[def.stat])}>
                    +{bonus}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* 战力 */}
      <div className="surface rounded-xl p-3 bg-gradient-to-r from-ember-950/40 to-transparent border-ember-500/30">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-ash-500 uppercase tracking-widest">
              综合战力
            </div>
            <div className="text-[24px] font-display font-bold text-ember-400 leading-none mt-1">
              {fmt(power)}
            </div>
          </div>
          <Zap size={32} className="text-ember-500/40" />
        </div>
        <div className="text-[9px] font-mono text-ash-500 mt-2">
          装备 × 活跃 · 双轨成长 · 斗技场称霸
        </div>
      </div>

      {/* 说明 */}
      <div className="p-3 surface rounded-xl">
        <div className="flex items-center gap-1.5 mb-1.5">
          <TrendingUp size={11} className="text-volt-400" />
          <span className="text-[10px] font-mono font-bold text-ash-400 tracking-widest uppercase">
            如何提升战力 · 双轨成长
          </span>
        </div>
        <div className="space-y-2">
          <div>
            <div className="text-[10px] font-bold text-volt-400 mb-0.5">活跃轨 · 日常行为</div>
            <ul className="text-[10px] text-ash-500 leading-relaxed space-y-0.5">
              <li>· 发帖/挑战众测 → 攻击</li>
              <li>· 收藏/关注 → 防御</li>
              <li>· 点赞/投票 → 速度</li>
              <li>· 亮评/评论留言 → 暴击</li>
              <li>· 签到打卡 → 血量</li>
            </ul>
          </div>
          <div>
            <div className="text-[10px] font-bold text-ember-400 mb-0.5">装备轨 · 真实好物</div>
            <ul className="text-[10px] text-ash-500 leading-relaxed space-y-0.5">
              <li>· 5 家品类店铺标记「已入坑」</li>
              <li>· 买过的真实商品 = 有经验转属性</li>
            </ul>
          </div>
        </div>
      </div>

      {totalStats.totalExp === 0 && (
        <div className="text-center py-4">
          <p className="text-[11px] text-ash-500">
            还没有任何经验,发帖/点赞/签到或去店铺标记装备都能变强 →
          </p>
        </div>
      )}
    </div>
  )
}
