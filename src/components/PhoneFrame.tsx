import type { ReactNode } from "react"

/**
 * 桌面端以手机框居中展示，移动端全屏。
 * 内部页面以 375px 基准设计，max 480px。
 * 深色主题：carbon 深色背景 + ash 细边框 + 柔和阴影。
 */
export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full flex items-stretch md:items-center justify-center md:py-8 bg-carbon-950">
      {/* 桌面装饰背景：ember/volt 辉光 */}
      <div className="hidden md:block fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-carbon-950">
        <div
          className="absolute inset-0 opacity-[0.6]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 15%, rgba(249, 115, 22, 0.12) 0%, transparent 45%), radial-gradient(circle at 85% 85%, rgba(132, 204, 22, 0.10) 0%, transparent 45%)",
          }}
        />
        {/* 角落辉光色块装饰 */}
        <div className="absolute top-8 left-8 w-24 h-24 bg-ember-500/20 border border-ash-800 rounded-2xl shadow-glow" />
        <div className="absolute bottom-8 right-8 w-24 h-24 bg-volt-400/20 border border-ash-800 rounded-2xl shadow-glow-volt" />
      </div>

      {/* 手机框：深色底 + ash 细边框 + 柔和阴影 */}
      <div className="relative w-full md:w-[400px] md:h-[860px] md:max-h-[92vh] h-screen bg-carbon-950 md:border md:border-ash-800 md:shadow-card md:rounded-[2.5rem] overflow-hidden flex flex-col">
        {/* 桌面端顶部 ember 色条装饰 */}
        <div className="hidden md:block absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-ember-500 to-volt-400 z-50" />
        {/* 移动端状态栏占位 */}
        <div className="h-[env(safe-area-inset-top)] md:hidden" />
        {children}
      </div>
    </div>
  )
}
