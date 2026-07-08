import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import PhoneFrame from "@/components/PhoneFrame"
import Toast from "@/components/Toast"
import { useTheme } from "@/hooks/useTheme"
import Home from "@/pages/Home"
import Detail from "@/pages/Detail"
import Publish from "@/pages/Publish"
import Arena from "@/pages/Arena"
import BattleScene from "@/pages/BattleScene"
import ArenaShop from "@/pages/ArenaShop"
import Discover from "@/pages/Discover"
import Profile from "@/pages/Profile"
import Search from "@/pages/Search"
import Messages from "@/pages/Messages"
import Settings from "@/pages/Settings"
import Trials from "@/pages/Trials"
import Shop from "@/pages/Shop"
import TopicDetail from "@/pages/TopicDetail"
import ActivityDetail from "@/pages/ActivityDetail"

export default function App() {
  // 初始化主题同步
  useTheme()

  return (
    <Router>
      <PhoneFrame>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/publish" element={<Publish />} />
          <Route path="/arena" element={<Arena />} />
          <Route path="/arena/:battleId" element={<BattleScene />} />
          <Route path="/arena/shop/:shopId" element={<ArenaShop />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/search" element={<Search />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/trials" element={<Trials />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/topic/:id" element={<TopicDetail />} />
          <Route path="/activity/:id" element={<ActivityDetail />} />
        </Routes>
        <Toast />
      </PhoneFrame>
    </Router>
  )
}
