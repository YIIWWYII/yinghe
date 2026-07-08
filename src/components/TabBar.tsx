import { NavLink, useNavigate } from "react-router-dom"
import { Home, Compass, Plus, User, Swords } from "lucide-react"
import { cn } from "@/lib/utils"

const tabs = [
  { to: "/", icon: Home, label: "首页", end: true },
  { to: "/discover", icon: Compass, label: "发现", end: false },
  { to: "/publish", icon: Plus, label: "发布", end: false, primary: true },
  { to: "/arena", icon: Swords, label: "斗技场", end: false },
  { to: "/profile", icon: User, label: "我的", end: false },
]

export default function TabBar() {
  const navigate = useNavigate()

  return (
    <nav className="shrink-0 bg-carbon-950/95 backdrop-blur border-t border-ash-800 px-2 pt-1.5 pb-[max(env(safe-area-inset-bottom),0.5rem)]">
      <div className="flex items-center justify-around">
        {tabs.map((t) => {
          if (t.primary) {
            return (
              <button
                key={t.to}
                onClick={() => navigate(t.to)}
                className="relative -mt-5 flex flex-col items-center justify-center"
                aria-label={t.label}
              >
                {/* 发布按钮：ember 底白字 + 辉光 + 按压动画 */}
                <div className="w-12 h-12 bg-gradient-to-br from-ember-400 to-ember-600 text-white shadow-glow flex items-center justify-center rounded-full active:scale-95 transition-all">
                  <t.icon size={26} strokeWidth={2.5} />
                </div>
                <span className="mt-0.5 text-[10px] font-mono text-ash-400 tracking-wider uppercase">
                  {t.label}
                </span>
              </button>
            )
          }
          return (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center gap-0.5 py-1 px-3 min-w-[56px] transition-colors",
                  isActive
                    ? "text-ember-400 font-bold"
                    : "text-ash-400 hover:text-ash-100",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <t.icon
                      size={22}
                      strokeWidth={isActive ? 2.4 : 1.8}
                      className={isActive ? "text-ember-400" : ""}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-mono tracking-wider uppercase",
                      isActive ? "text-ember-400" : "",
                    )}
                  >
                    {t.label}
                  </span>
                </>
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
