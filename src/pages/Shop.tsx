import { useState } from "react"
import { Link } from "react-router-dom"
import { Coins, Flame, Gift, Ticket, Box, Zap, CheckCircle2, TrendingUp, Package2 } from "lucide-react"
import BackHeader from "@/components/BackHeader"
import TabBar from "@/components/TabBar"
import SmartImage from "@/components/SmartImage"
import Empty from "@/components/Empty"
import { SHOP_ITEMS } from "@/data/trials"
import type { ShopItem } from "@/data/trials"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { cn } from "@/lib/utils"

type Tab = "all" | "physical" | "coupon" | "virtual" | "lottery"

const typeIcon: Record<ShopItem["type"], typeof Gift> = {
  physical: Box,
  coupon: Ticket,
  virtual: Zap,
  lottery: Package2,
}
const typeLabel: Record<ShopItem["type"], string> = {
  physical: "实物",
  coupon: "优惠券",
  virtual: "虚拟",
  lottery: "抽奖",
}

export default function Shop() {
  const [tab, setTab] = useState<Tab>("all")
  const points = useAppStore((s) => s.points)
  const redeemItem = useAppStore((s) => s.redeemItem)
  const redeemedItems = useAppStore((s) => s.redeemedItems)
  const toast = useToast((s) => s.show)

  const list = SHOP_ITEMS.filter((s) => tab === "all" || s.type === tab)

  const handleRedeem = (item: ShopItem) => {
    if (points < item.cost) {
      toast(`积分不足，还需 ${item.cost - points} 积分`, "error")
      return
    }
    const ok = redeemItem(item.id, item.cost)
    if (ok) {
      toast(`兑换成功！消耗 ${item.cost} 积分`, "success")
    } else {
      toast("兑换失败", "error")
    }
  }

  return (
    <div className="flex flex-col h-full bg-carbon-950">
      <BackHeader title="积分商城" />

      {/* 积分头部卡片 */}
      <div className="mx-3 mt-2 relative overflow-hidden bg-gradient-to-br from-ember-600 via-ember-700 to-ember-900 rounded-xl p-3 shadow-glow">
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-ember-400/20 rounded-full blur-2xl" />
        <div className="relative flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <Coins size={14} className="text-white" />
              <span className="text-[10px] font-mono text-white/80 tracking-widest uppercase">MY POINTS</span>
            </div>
            <div className="font-display font-bold text-3xl text-white mt-0.5">{points}</div>
            <div className="text-[10px] font-mono text-white/70 mt-0.5">签到/互动/发帖 获取积分</div>
          </div>
          <Link
            to="/trials"
            className="px-3 py-2 bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold rounded-lg backdrop-blur-sm transition-colors flex items-center gap-1"
          >
            <Gift size={13} /> 众测
          </Link>
        </div>
      </div>

      {/* 赚积分引导 */}
      <div className="mx-3 mt-2 p-2.5 surface rounded-xl flex items-center gap-2">
        <TrendingUp size={14} className="text-volt-400 shrink-0" />
        <p className="text-[11px] text-ash-300 flex-1">
          <span className="font-bold text-volt-400">赚积分</span> · 每日签到+5 / 发布内容+10 / 获赞+1 / 优质评测+50
        </p>
      </div>

      {/* Tab */}
      <div className="sticky top-0 z-10 bg-carbon-950/95 border-b border-ash-800 backdrop-blur-sm mt-2">
        <div className="flex overflow-x-auto no-scrollbar">
          {([
            { k: "all" as const, l: "全部" },
            { k: "physical" as const, l: "实物" },
            { k: "coupon" as const, l: "优惠券" },
            { k: "virtual" as const, l: "虚拟" },
            { k: "lottery" as const, l: "抽奖" },
          ]).map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={cn(
                "shrink-0 px-4 py-2.5 transition-colors relative",
                tab === t.k ? "text-ember-400" : "text-ash-400 hover:text-ash-100",
              )}
            >
              <span className={cn("text-[13px] font-display", tab === t.k && "font-bold")}>{t.l}</span>
              {tab === t.k && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-ember-500 rounded-full" />}
            </button>
          ))}
        </div>
      </div>

      {/* 商品网格 */}
      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar">
        {list.length === 0 ? (
          <Empty title="暂无商品" desc="敬请期待" />
        ) : (
          <div className="p-3 grid grid-cols-2 gap-2.5 pb-4">
            {list.map((item, i) => {
              const Icon = typeIcon[item.type]
              const redeemed = redeemedItems[item.id] ?? 0
              const stockLeft = item.stock - item.redeemed - redeemed
              const canAfford = points >= item.cost
              const soldOut = stockLeft <= 0 && item.type !== "lottery"
              return (
                <div
                  key={item.id}
                  className="surface rounded-xl overflow-hidden animate-stagger-in hover:border-ember-500/40 hover:-translate-y-0.5 transition-all flex flex-col"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  {/* 封面 */}
                  <div className="relative aspect-[4/3] bg-carbon-800">
                    <SmartImage
                      src={item.cover}
                      alt={item.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover"
                    />
                    {/* 类型标签 */}
                    <div className="absolute top-1.5 left-1.5 flex gap-1">
                      <span className="inline-flex items-center gap-0.5 text-[8px] font-mono font-bold px-1.5 py-0.5 bg-carbon-950/80 text-ash-200 rounded backdrop-blur-sm uppercase tracking-wider">
                        <Icon size={8} /> {typeLabel[item.type]}
                      </span>
                    </div>
                    {/* 热门标 */}
                    {item.hot && (
                      <div className="absolute top-1.5 right-1.5">
                        <span className="inline-flex items-center gap-0.5 text-[8px] font-mono font-bold px-1.5 py-0.5 bg-ember-500 text-white rounded uppercase tracking-wider">
                          <Flame size={8} /> HOT
                        </span>
                      </div>
                    )}
                    {/* 库存角标 */}
                    {item.type !== "lottery" && (
                      <div className="absolute bottom-1.5 right-1.5">
                        <span className={cn(
                          "text-[8px] font-mono font-bold px-1.5 py-0.5 rounded backdrop-blur-sm",
                          stockLeft <= 5 ? "bg-ember-500/80 text-white" : "bg-carbon-950/80 text-ash-300",
                        )}>
                          剩 {stockLeft}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* 信息 */}
                  <div className="p-2 flex-1 flex flex-col">
                    <h3 className="text-[12px] font-bold text-ash-100 leading-snug line-clamp-2 min-h-[2.4em]">{item.title}</h3>
                    <p className="text-[10px] text-ash-500 mt-0.5 line-clamp-1">{item.brand}</p>

                    {/* 价值/库存 */}
                    {item.value > 0 && (
                      <div className="mt-1 text-[10px] font-mono text-ash-400">
                        价值 <span className="text-ember-400 font-bold">¥{item.value}</span>
                      </div>
                    )}

                    {/* 兑换按钮 */}
                    <div className="mt-auto pt-2">
                      <button
                        onClick={() => handleRedeem(item)}
                        disabled={soldOut || !canAfford}
                        className={cn(
                          "w-full py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-all active:scale-95 flex items-center justify-center gap-1",
                          soldOut
                            ? "bg-carbon-800 text-ash-600 cursor-not-allowed"
                            : canAfford
                              ? "bg-gradient-to-r from-ember-500 to-ember-600 text-white shadow-glow"
                              : "bg-carbon-800 text-ash-500 cursor-not-allowed border border-ash-700",
                        )}
                      >
                        {soldOut ? (
                          "已兑完"
                        ) : canAfford ? (
                          <><Coins size={11} /> {item.cost} 兑换</>
                        ) : (
                          <><Coins size={11} /> {item.cost} (差{item.cost - points})</>
                        )}
                      </button>
                      {redeemed > 0 && (
                        <div className="mt-1 text-center text-[9px] font-mono text-volt-400 flex items-center justify-center gap-0.5">
                          <CheckCircle2 size={9} /> 已兑 {redeemed} 次
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <TabBar />
    </div>
  )
}
