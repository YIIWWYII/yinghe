import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { PixelAvatar } from "@/types"
import { DEFAULT_AVATAR } from "@/data/pixelAvatar"

type Theme = "dark" | "light"
type Vote = "up" | "down" | null

interface AppState {
  // 主题
  theme: Theme
  toggleTheme: () => void
  // 用户交互状态
  likedPosts: string[]
  likedComments: string[]
  // 点亮（亮评）的评论 ID
  litComments: string[]
  // 点灭（踩）的评论 ID
  buriedComments: string[]
  collectedPosts: string[]
  followedUsers: string[]
  // 我自己发布的帖子 ID
  myPosts: string[]
  // 浏览历史
  history: string[]
  // 搜索历史
  searchHistory: string[]
  // 签到：连续天数 / 上次签到日期 / 积分
  checkInDays: number
  lastCheckIn: string | null
  points: number
  // 帖子值/不值投票记录：postId -> "up" | "down"
  postVotes: Record<string, Vote>
  // 众测申请记录：trialId -> true
  appliedTrials: string[]
  // 积分商城兑换记录：itemId -> 兑换次数
  redeemedItems: Record<string, number>
  // 我的像素小人配置（斗技场化身）
  myAvatar: PixelAvatar
  // 斗技场商业街:已入坑(已拥有)的商品 ID 列表,买过=有经验转属性
  ownedShopItems: string[]
  // actions
  toggleLike: (postId: string) => void
  toggleCommentLike: (commentId: string) => void
  /** 点亮评论（亮评），再次点击取消 */
  toggleLit: (commentId: string) => void
  /** 点灭评论（踩），再次点击取消 */
  toggleBury: (commentId: string) => void
  toggleCollect: (postId: string) => void
  toggleFollow: (userId: string) => void
  addMyPost: (postId: string) => void
  addHistory: (postId: string) => void
  addSearch: (keyword: string) => void
  clearSearch: () => void
  removeSearch: (keyword: string) => void
  /** 帖子值/不值投票，切换投票会撤销旧票 */
  votePost: (postId: string, vote: "up" | "down") => void
  /** 申请众测，消耗积分，返回是否成功 */
  applyTrial: (trialId: string, cost: number) => boolean
  /** 积分商城兑换，消耗积分，返回是否成功 */
  redeemItem: (itemId: string, cost: number) => boolean
  /** 消耗积分（通用） */
  spendPoints: (cost: number) => boolean
  /** 签到，返回 { days, reward }；今日已签到则返回 null */
  checkIn: () => { days: number; reward: number } | null
  canCheckIn: () => boolean
  /** 保存像素小人配置（编辑器调用） */
  saveAvatar: (avatar: PixelAvatar) => void
  /** 标记商品为已入坑(已拥有),再次点击取消,用于斗技场经验转属性 */
  toggleOwnedShopItem: (productId: string) => void
  isLiked: (postId: string) => boolean
  isCommentLiked: (commentId: string) => boolean
  isLit: (commentId: string) => boolean
  isBuried: (commentId: string) => boolean
  isCollected: (postId: string) => boolean
  isFollowed: (userId: string) => boolean
  getPostVote: (postId: string) => Vote
  hasAppliedTrial: (trialId: string) => boolean
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),

      likedPosts: [],
      likedComments: [],
      litComments: [],
      buriedComments: [],
      collectedPosts: [],
      followedUsers: [],
      myPosts: [],
      history: [],
      searchHistory: [],
      checkInDays: 0,
      lastCheckIn: null,
      points: 0,
      postVotes: {},
      appliedTrials: [],
      redeemedItems: {},
      myAvatar: DEFAULT_AVATAR,
      ownedShopItems: [],

      toggleLike: (postId) =>
        set((s) => ({
          likedPosts: s.likedPosts.includes(postId)
            ? s.likedPosts.filter((id) => id !== postId)
            : [...s.likedPosts, postId],
        })),
      toggleCommentLike: (commentId) =>
        set((s) => ({
          likedComments: s.likedComments.includes(commentId)
            ? s.likedComments.filter((id) => id !== commentId)
            : [...s.likedComments, commentId],
        })),
      toggleLit: (commentId) =>
        set((s) => ({
          litComments: s.litComments.includes(commentId)
            ? s.litComments.filter((id) => id !== commentId)
            : [...s.litComments, commentId],
        })),
      toggleBury: (commentId) =>
        set((s) => ({
          buriedComments: s.buriedComments.includes(commentId)
            ? s.buriedComments.filter((id) => id !== commentId)
            : [...s.buriedComments, commentId],
        })),
      toggleCollect: (postId) =>
        set((s) => ({
          collectedPosts: s.collectedPosts.includes(postId)
            ? s.collectedPosts.filter((id) => id !== postId)
            : [...s.collectedPosts, postId],
        })),
      toggleFollow: (userId) =>
        set((s) => ({
          followedUsers: s.followedUsers.includes(userId)
            ? s.followedUsers.filter((id) => id !== userId)
            : [...s.followedUsers, userId],
        })),
      addMyPost: (postId) =>
        set((s) => ({ myPosts: [postId, ...s.myPosts] })),
      addHistory: (postId) =>
        set((s) => ({
          history: [
            postId,
            ...s.history.filter((id) => id !== postId),
          ].slice(0, 50),
        })),
      addSearch: (keyword) =>
        set((s) => ({
          searchHistory: [
            keyword,
            ...s.searchHistory.filter((k) => k !== keyword),
          ].slice(0, 12),
        })),
      clearSearch: () => set({ searchHistory: [] }),
      removeSearch: (keyword) =>
        set((s) => ({ searchHistory: s.searchHistory.filter((k) => k !== keyword) })),

      votePost: (postId, vote) =>
        set((s) => {
          const current = s.postVotes[postId]
          // 同票再点 = 撤销
          if (current === vote) {
            const { [postId]: _removed, ...rest } = s.postVotes
            return { postVotes: rest }
          }
          return { postVotes: { ...s.postVotes, [postId]: vote } }
        }),

      applyTrial: (trialId, cost) => {
        const s = get()
        if (s.appliedTrials.includes(trialId)) return false
        if (s.points < cost) return false
        set({
          appliedTrials: [...s.appliedTrials, trialId],
          points: s.points - cost,
        })
        return true
      },

      redeemItem: (itemId, cost) => {
        const s = get()
        if (s.points < cost) return false
        set({
          points: s.points - cost,
          redeemedItems: {
            ...s.redeemedItems,
            [itemId]: (s.redeemedItems[itemId] ?? 0) + 1,
          },
        })
        return true
      },

      spendPoints: (cost) => {
        const s = get()
        if (s.points < cost) return false
        set({ points: s.points - cost })
        return true
      },

      canCheckIn: () => {
        const last = get().lastCheckIn
        if (!last) return true
        const lastDate = new Date(last)
        const today = new Date()
        return (
          lastDate.getFullYear() !== today.getFullYear() ||
          lastDate.getMonth() !== today.getMonth() ||
          lastDate.getDate() !== today.getDate()
        )
      },
      checkIn: () => {
        const { lastCheckIn, checkInDays } = get()
        const today = new Date()
        if (lastCheckIn) {
          const last = new Date(lastCheckIn)
          const sameDay =
            last.getFullYear() === today.getFullYear() &&
            last.getMonth() === today.getMonth() &&
            last.getDate() === today.getDate()
          if (sameDay) return null
        }
        const yesterday = new Date(today)
        yesterday.setDate(today.getDate() - 1)
        const continuous = lastCheckIn
          ? (() => {
              const last = new Date(lastCheckIn)
              return (
                last.getFullYear() === yesterday.getFullYear() &&
                last.getMonth() === yesterday.getMonth() &&
                last.getDate() === yesterday.getDate()
              )
            })()
          : false
        const newDays = continuous ? checkInDays + 1 : 1
        const reward = Math.min(30, 5 + (newDays - 1) * 2)
        set({
          checkInDays: newDays,
          lastCheckIn: today.toISOString(),
          points: get().points + reward,
        })
        return { days: newDays, reward }
      },

      isLiked: (postId) => get().likedPosts.includes(postId),
      isCommentLiked: (commentId) => get().likedComments.includes(commentId),
      isLit: (commentId) => get().litComments.includes(commentId),
      isBuried: (commentId) => get().buriedComments.includes(commentId),
      isCollected: (postId) => get().collectedPosts.includes(postId),
      isFollowed: (userId) => get().followedUsers.includes(userId),
      getPostVote: (postId) => get().postVotes[postId] ?? null,
      hasAppliedTrial: (trialId) => get().appliedTrials.includes(trialId),

      saveAvatar: (avatar) => set({ myAvatar: avatar }),

      toggleOwnedShopItem: (productId) =>
        set((s) => ({
          ownedShopItems: s.ownedShopItems.includes(productId)
            ? s.ownedShopItems.filter((id) => id !== productId)
            : [...s.ownedShopItems, productId],
        })),
    }),
    {
      name: "yinghe-app-store",
    },
  ),
)
