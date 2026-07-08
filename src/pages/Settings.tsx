import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import {
  Moon, Sun, Bell, Shield, FileText, HelpCircle, ChevronRight,
  Trash2, LogOut, Info, Languages, Download, Vibrate, X, Check,
} from "lucide-react"
import BackHeader from "@/components/BackHeader"
import { useAppStore } from "@/store/useAppStore"
import { useToast } from "@/store/useToast"
import { cn } from "@/lib/utils"

// 文档弹窗:协议/隐私/关于/反馈/语言选择
function DocModal({
  title, onClose, children,
}: {
  title: string
  onClose: () => void
  children: React.ReactNode
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-full sm:max-w-md max-h-[80vh] bg-carbon-900 border border-ash-700 rounded-t-2xl sm:rounded-2xl flex flex-col animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-ash-800">
          <span className="text-[14px] font-display font-bold text-ash-100">{title}</span>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center text-ash-400 hover:text-ember-400">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar px-4 py-3 text-[12px] text-ash-300 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  )
}

// 设置项开关
function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative w-10 h-6 rounded-full transition-colors shrink-0",
        on ? "bg-ember-500" : "bg-carbon-700",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform shadow",
          on ? "translate-x-[18px]" : "translate-x-0.5",
        )}
      />
    </button>
  )
}

// 设置行
function Row({
  icon: Icon, label, desc, right, onClick, danger,
}: {
  icon: typeof Moon
  label: string
  desc?: string
  right?: React.ReactNode
  onClick?: () => void
  danger?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={!onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-3 transition-colors",
        onClick ? "hover:bg-carbon-800/60 active:scale-[0.99]" : "cursor-default",
        danger && "hover:bg-ember-950/30",
      )}
    >
      <div className={cn(
        "shrink-0 w-8 h-8 flex items-center justify-center rounded-lg border",
        danger ? "bg-ember-950/40 border-ember-500/30 text-ember-400" : "bg-carbon-800 border-ash-700 text-ash-300",
      )}>
        <Icon size={15} />
      </div>
      <div className="flex-1 text-left min-w-0">
        <div className={cn("text-[13px] font-bold", danger ? "text-ember-400" : "text-ash-100")}>{label}</div>
        {desc && <div className="text-[10px] font-mono text-ash-500 mt-0.5">{desc}</div>}
      </div>
      {right}
    </button>
  )
}

// 分组容器
function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <div className="px-4 mb-1.5 text-[10px] font-mono text-ash-500 tracking-widest uppercase font-bold">
        {title}
      </div>
      <div className="mx-3 surface rounded-xl overflow-hidden divide-y divide-ash-800/60">{children}</div>
    </div>
  )
}

export default function Settings() {
  const navigate = useNavigate()
  const theme = useAppStore((s) => s.theme)
  const toggleTheme = useAppStore((s) => s.toggleTheme)
  const points = useAppStore((s) => s.points)
  const toast = useToast((s) => s.show)

  // 本地开关状态（mock）
  const [notify, setNotify] = useState(true)
  const [vibrate, setVibrate] = useState(true)
  const [autoplay, setAutoplay] = useState(false)
  // 弹窗:协议/隐私/关于/反馈/语言
  const [modal, setModal] = useState<"terms" | "privacy" | "about" | "feedback" | "language" | null>(null)

  const handleClearCache = () => {
    // 真实清理:清除 localStorage 中浏览历史等非关键数据(保留用户状态)
    try {
      const storeRaw = localStorage.getItem("yinghe-app-store")
      if (storeRaw) {
        const parsed = JSON.parse(storeRaw)
        if (parsed?.state) {
          parsed.state.history = []
          localStorage.setItem("yinghe-app-store", JSON.stringify(parsed))
        }
      }
      toast("已清除浏览历史缓存", "success")
    } catch {
      toast("清除失败", "error")
    }
  }

  const handleLogout = () => {
    // 真实登出:清除所有本地状态(重置 store 持久化数据)
    try {
      localStorage.removeItem("yinghe-app-store")
    } catch {
      // 忽略
    }
    toast("已退出登录", "info")
    setTimeout(() => navigate("/"), 600)
  }

  return (
    <div className="flex flex-col h-full bg-carbon-950">
      <BackHeader title="设置" />

      <div className="flex-1 overflow-y-auto no-scrollbar thin-scrollbar pb-6">
        {/* 积分卡片 */}
        <div className="mx-3 mt-3 relative overflow-hidden bg-gradient-to-br from-ember-600/90 to-ember-800/80 rounded-xl p-3 shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono text-white/80 tracking-widest uppercase">MY POINTS · 硬核积分</div>
              <div className="font-display font-bold text-2xl text-white mt-0.5">{points}</div>
            </div>
            <Link
              to="/shop"
              className="text-right px-3 py-1.5 bg-white/15 hover:bg-white/25 rounded-lg backdrop-blur-sm transition-colors"
            >
              <div className="text-[10px] font-mono text-white/80">积分商城</div>
              <div className="text-[11px] font-bold text-white">去兑换 →</div>
            </Link>
          </div>
        </div>

        <Group title="APPEARANCE · 外观">
          <Row
            icon={theme === "dark" ? Moon : Sun}
            label="深色模式"
            desc={theme === "dark" ? "当前：深色" : "当前：浅色"}
            right={<Toggle on={theme === "dark"} onClick={toggleTheme} />}
          />
          <Row
            icon={Languages}
            label="语言"
            desc="简体中文"
            right={<ChevronRight size={16} className="text-ash-500" />}
            onClick={() => setModal("language")}
          />
        </Group>

        <Group title="NOTIFICATION · 通知">
          <Row
            icon={Bell}
            label="推送通知"
            desc="点赞、评论、关注提醒"
            right={<Toggle on={notify} onClick={() => { setNotify(v => !v); toast(notify ? "已关闭推送" : "已开启推送", "info") }} />}
          />
          <Row
            icon={Vibrate}
            label="震动反馈"
            desc="交互时轻微震动"
            right={<Toggle on={vibrate} onClick={() => setVibrate(v => !v)} />}
          />
          <Row
            icon={Download}
            label="自动播放"
            desc="WiFi 下自动加载图片"
            right={<Toggle on={autoplay} onClick={() => setAutoplay(v => !v)} />}
          />
        </Group>

        <Group title="PRIVACY · 隐私与安全">
          <Row
            icon={Shield}
            label="隐私设置"
            desc="谁可以看我的内容"
            right={<ChevronRight size={16} className="text-ash-500" />}
            onClick={() => setModal("privacy")}
          />
          <Row
            icon={Trash2}
            label="清除缓存"
            desc="已占用 23.6MB"
            right={<ChevronRight size={16} className="text-ash-500" />}
            onClick={handleClearCache}
          />
        </Group>

        <Group title="ABOUT · 关于">
          <Row
            icon={Info}
            label="关于硬核"
            desc="v1.0.0 · Build 2026.07"
            right={<ChevronRight size={16} className="text-ash-500" />}
            onClick={() => setModal("about")}
          />
          <Row
            icon={FileText}
            label="用户协议"
            right={<ChevronRight size={16} className="text-ash-500" />}
            onClick={() => setModal("terms")}
          />
          <Row
            icon={Shield}
            label="隐私政策"
            right={<ChevronRight size={16} className="text-ash-500" />}
            onClick={() => setModal("privacy")}
          />
          <Row
            icon={HelpCircle}
            label="帮助与反馈"
            right={<ChevronRight size={16} className="text-ash-500" />}
            onClick={() => setModal("feedback")}
          />
        </Group>

        <Group title="ACCOUNT · 账号">
          <Row
            icon={LogOut}
            label="退出登录"
            danger
            onClick={handleLogout}
          />
        </Group>

        <div className="mt-6 text-center">
          <div className="text-[10px] font-mono text-ash-600 tracking-widest uppercase">
            YINGHE © 2026 · HARD-CORE COMMUNITY
          </div>
          <div className="mt-1 text-[9px] font-mono text-ash-700">Made for players, by players</div>
        </div>
      </div>

      {/* 文档弹窗 */}
      {modal === "terms" && (
        <DocModal title="用户协议" onClose={() => setModal(null)}>
          <p className="mb-2">欢迎使用硬核 YINGHE(以下简称「本平台」)。使用本平台即代表你同意以下条款:</p>
          <p className="mb-2 font-bold text-ash-100">一、账号与内容</p>
          <p className="mb-2">1. 你应保证注册信息真实,并对账号活动负责。</p>
          <p className="mb-2">2. 你发布的内容须合法合规,不侵犯他人权益,不含违规违法信息。</p>
          <p className="mb-2 font-bold text-ash-100">二、社区规范</p>
          <p className="mb-2">1. 禁止发布广告、刷量、恶意攻击等行为。</p>
          <p className="mb-2">2. 斗技场投票、商品入坑等行为应基于真实体验,禁止作弊。</p>
          <p className="mb-2 font-bold text-ash-100">三、商品与外链</p>
          <p className="mb-2">本平台商业街商品链接跳转至第三方电商,交易在第三方完成,本平台不直接销售。</p>
          <p className="mb-2 font-bold text-ash-100">四、免责</p>
          <p>本平台不对用户内容的准确性负责,有权对违规内容进行处理。</p>
        </DocModal>
      )}
      {modal === "privacy" && (
        <DocModal title="隐私政策" onClose={() => setModal(null)}>
          <p className="mb-2">本平台重视你的隐私,以下是信息收集与使用说明:</p>
          <p className="mb-2 font-bold text-ash-100">一、收集的信息</p>
          <p className="mb-2">· 账号信息:昵称、头像</p>
          <p className="mb-2">· 行为数据:点赞、评论、浏览历史、签到记录(存储于本地)</p>
          <p className="mb-2 font-bold text-ash-100">二、信息使用</p>
          <p className="mb-2">用于个性化推荐、社区互动、斗技场属性计算。不会出售给第三方。</p>
          <p className="mb-2 font-bold text-ash-100">三、你的权利</p>
          <p className="mb-2">你可在「清除缓存」中清理浏览历史,或「退出登录」清除所有本地数据。</p>
          <p className="mb-2 font-bold text-ash-100">四、Cookie 与本地存储</p>
          <p>本平台使用 localStorage 保存登录状态与偏好设置,不使用跟踪 Cookie。</p>
        </DocModal>
      )}
      {modal === "about" && (
        <DocModal title="关于硬核" onClose={() => setModal(null)}>
          <div className="text-center mb-3">
            <div className="text-[20px] font-display font-bold text-ember-400">硬核 YINGHE</div>
            <div className="text-[10px] font-mono text-ash-500 mt-1">v1.0.0 · Build 2026.07</div>
          </div>
          <p className="mb-2">硬核玩家的内容社区。覆盖数码、汽车、运动、户外、游戏、球鞋、手表、穿搭、摩托、钓鱼、军事、酒水、影视等 14 个男性兴趣领域。</p>
          <p className="mb-2 font-bold text-ash-100">核心玩法</p>
          <p className="mb-2">· 内容社区:发帖、点赞、评论、亮评、值/不值投票</p>
          <p className="mb-2">· 斗技场:投票即攻击,像素角色对战,四维属性养成</p>
          <p className="mb-2">· 商业街:真实好物带货,买过=有经验=转属性</p>
          <p className="mb-2">· 积分体系:签到、众测、商城兑换</p>
          <p className="mt-3 text-center text-[10px] font-mono text-ash-600">Made for players, by players</p>
        </DocModal>
      )}
      {modal === "feedback" && (
        <DocModal title="帮助与反馈" onClose={() => setModal(null)}>
          <p className="mb-3">遇到问题或想反馈建议?选择反馈类型:</p>
          <div className="space-y-2">
            {[
              { t: "功能建议", d: "想要的新功能" },
              { t: "Bug 反馈", d: "遇到的问题" },
              { t: "内容举报", d: "违规内容举报" },
              { t: "其他", d: "其他问题" },
            ].map((f) => (
              <button
                key={f.t}
                onClick={() => {
                  setModal(null)
                  toast(`已记录反馈:${f.t},感谢!`, "success")
                }}
                className="w-full flex items-center justify-between p-2.5 bg-carbon-800 rounded-lg hover:bg-carbon-700 transition-colors"
              >
                <div className="text-left">
                  <div className="text-[12px] font-bold text-ash-100">{f.t}</div>
                  <div className="text-[10px] text-ash-500">{f.d}</div>
                </div>
                <ChevronRight size={14} className="text-ash-500" />
              </button>
            ))}
          </div>
        </DocModal>
      )}
      {modal === "language" && (
        <DocModal title="语言" onClose={() => setModal(null)}>
          <div className="space-y-1">
            {[
              { code: "zh-CN", label: "简体中文", active: true },
              { code: "zh-TW", label: "繁體中文", active: false },
              { code: "en", label: "English", active: false },
              { code: "ja", label: "日本語", active: false },
            ].map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  if (!l.active) toast("该语言暂未上线", "info")
                  else setModal(null)
                }}
                className={cn(
                  "w-full flex items-center justify-between p-2.5 rounded-lg transition-colors",
                  l.active ? "bg-ember-500/10" : "hover:bg-carbon-800",
                )}
              >
                <span className={cn("text-[12px]", l.active ? "text-ember-400 font-bold" : "text-ash-200")}>{l.label}</span>
                {l.active && <Check size={14} className="text-ember-400" />}
              </button>
            ))}
          </div>
        </DocModal>
      )}
    </div>
  )
}
