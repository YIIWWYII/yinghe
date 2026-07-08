import type { Post, Comment } from "@/types"
import { img } from "@/lib/utils"
import { USERS } from "./users"

const now = Date.now()
const hoursAgo = (h: number) => new Date(now - h * 3600000).toISOString()
const daysAgo = (d: number) => new Date(now - d * 86400000).toISOString()

function c(
  id: string,
  userIdx: number,
  content: string,
  likes: number,
  created: string,
  replies?: Comment[],
): Comment {
  return {
    id,
    user: USERS[userIdx],
    content,
    likes,
    createdAt: created,
    replies,
  }
}

export const POSTS: Post[] = [
  // ============ 数码 ============
  {
    id: "p1",
    author: USERS[0],
    category: "数码",
    tags: ["机械键盘", "客制化", "桌面"],
    topic: "我的桌面改造",
    title: "客制化键盘入坑一年，烧了2万的真实复盘",
    content:
      "一年前以为一把Keychron就够了，现在桌上摆着6把客制化。\n\n【入坑动机】\n写代码久了，薄膜键真的不行。手感、声音、回弹，每个都是学问。\n\n【烧钱节点】\n1. 第一把：套件+轴+键帽，1200打水漂\n2. 试轴器：买了三套，300\n3. 润轴工具：200\n4. 第二把Gasket结构：2800\n5. 升级GMK键帽：1500/套\n\n【真实建议】\n别信什么\"一步到位\"。键盘这东西，买了第一把就会想第二把。\n建议新手预算控制在800以内，先体验手感再决定要不要深入。\n\n【本期装备清单】\n- 套件：Mode80 / QK65 / Owl60\n- 轴体：TTC金粉 / 极地狐 / 静音茶\n- 键帽：GMK Striker / ePBT BoW\n\n不接软广，纯自费。评论区可以问我具体搭配。",
    images: [
      img("客制化机械键盘 桌面 特写 暗调 橙色光 工业风", "portrait_4_3"),
      img("键盘轴体特写 拆解 暗调 金属 工业风", "landscape_4_3"),
      img("桌面整体 键盘鼠标显示器 暗调 工业风", "landscape_4_3"),
    ],
    cover: img("客制化机械键盘 桌面 特写 暗调 橙色光 工业风", "portrait_4_3"),
    likes: 12400,
    collects: 5600,
    shares: 890,
    ratio: "tall",
    createdAt: hoursAgo(3),
    comments: [
      c("c1", 1, "楼主这键帽配色绝了，求链接", 234, hoursAgo(2)),
      c("c2", 8, "同样烧了2万的路过，握手", 156, hoursAgo(2)),
      c("c3", 4, "TTC金粉真的香，写代码一天8小时不累", 89, hoursAgo(1), [
        c("c3-1", 0, "是的，回弹比红轴跟手", 23, hoursAgo(1)),
      ]),
    ],
  },
  {
    id: "p2",
    author: USERS[8],
    category: "数码",
    tags: ["充电", "拆机", "充电宝"],
    topic: "千元机也有春天",
    title: "拆了5款热门20000mAh充电宝，只有2款值得买",
    content:
      "本期自费购入5款20000mAh充电宝，全部拆机看电芯。\n\n【测试项目】\n- 实际容量（标称vs实测）\n- 输出功率稳定性\n- 电芯品牌与品质\n- 温控表现\n\n【结果】\n有两款标称20000，实测只有13000，差得离谱。\n值得买的只有两款：A款用三星21700，B款用LG21700。\n\n【避坑提醒】\n1. 看重量：真20000mAh至少350g\n2. 看协议：PD3.1才是未来\n3. 别买带屏幕的低价款，屏幕成本挤占电芯\n\n详细数据图在评论区，问就是自费不带货。",
    images: [
      img("充电宝拆解 电芯 特写 暗调 工业风 橙色光", "portrait_4_3"),
      img("充电宝对比 5款 暗调 俯拍", "landscape_4_3"),
    ],
    cover: img("充电宝拆解 电芯 特写 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 8900,
    collects: 4200,
    shares: 1200,
    ratio: "mid",
    createdAt: hoursAgo(8),
    comments: [
      c("c4", 6, "求A款B款型号，急", 412, hoursAgo(7)),
      c("c5", 0, "重量那点太对了，我那款轻得离谱", 78, hoursAgo(6)),
    ],
  },
  {
    id: "p3",
    author: USERS[0],
    category: "数码",
    tags: ["显示器", "4K", "桌面"],
    title: "3000价位4K高刷显示器，避雷指南",
    content:
      "帮朋友选显示器，看了15款3000档4K 144Hz，整理出避雷清单。\n\n【必看参数】\n1. 面板类型：IPS > VA > TN（色彩工作选IPS）\n2. 色域：DCI-P3 95%以上才够用\n3. HDR：HDR400是智商税，至少HDR600\n4. 接口：必须有DP1.4或HDMI2.1\n\n【避雷款】\n- 某品牌A：HDR400虚标，实际亮度350nit\n- 某品牌B：色域只有85%，调色偏\n\n【推荐款】\n两款3千档真香机，详见评论区。无广。",
    images: [
      img("4K显示器 桌面 暗调 工业风 高刷", "portrait_4_3"),
      img("显示器参数对比 暗调 屏幕", "landscape_4_3"),
    ],
    cover: img("4K显示器 桌面 暗调 工业风 高刷 橙色光", "portrait_4_3"),
    likes: 6700,
    collects: 3800,
    shares: 560,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [
      c("c6", 8, "求推荐款型号", 234, hoursAgo(20)),
    ],
  },
  {
    id: "p4",
    author: USERS[8],
    category: "数码",
    tags: ["降噪耳机", "通勤", "评测"],
    title: "通勤党的降噪耳机该买谁？3款横评",
    content:
      "每天地铁2小时，降噪耳机就是命。\n\n横评3款主流：索尼XM5、Bose QC Ultra、苹果AirPods Pro2\n\n【降噪】\nBose > 索尼 > 苹果（地铁低频Bose无敌）\n\n【音质】\n索尼 > 苹果 > Bose\n\n【续航】\n索尼30h > Bose24h > 苹果6h\n\n【结论】\n地铁通勤选Bose，飞机出差选索尼，苹果生态用户选Pro2。",
    images: [img("降噪耳机 三款对比 暗调 工业风", "portrait_4_3")],
    cover: img("降噪耳机 特写 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 9200,
    collects: 5100,
    shares: 780,
    ratio: "tall",
    createdAt: daysAgo(2),
    comments: [c("c7", 4, "Bose佩戴是真的舒服", 145, daysAgo(1))],
  },

  // ============ 汽车 ============
  {
    id: "p5",
    author: USERS[1],
    category: "汽车",
    tags: ["性能车", "AMG", "改装"],
    topic: "我的爱车改装日记",
    title: "C63 AMG提车两年，真实油耗与维护成本全公开",
    content:
      "4.0T V8的浪漫，需要用钱包去填。\n\n【油耗】\n市区：22L/100km\n高速：11L/100km\n激烈驾驶：30L+\n\n【保养】\n小保养（机油机滤）：2800\n大保养（含火花塞）：7800\n刹车片更换：12000\n轮胎（4条PS4S）：9600\n\n【改装清单】\n- IPE阀门排气：3.8w\n- Brembo大六卡钳：2.6w\n- KW V3绞牙避震：3.2w\n- ECU一阶程序：1.2w\n\n【后悔吗】\n不后悔。每次踩油门听见V8咆哮，值了。\n但建议年收入低于50w的朋友别碰，养车真的会肉疼。",
    images: [
      img("AMG性能车 侧面 暗调 车库 橙色光", "portrait_4_3"),
      img("AMG引擎舱 V8 特写 暗调", "landscape_4_3"),
      img("AMG排气特写 暗调 工业风", "landscape_4_3"),
    ],
    cover: img("AMG性能车 侧面 暗调 车库 橙色光", "portrait_4_3"),
    likes: 18600,
    collects: 8200,
    shares: 2100,
    ratio: "tall",
    createdAt: hoursAgo(5),
    comments: [
      c("c8", 9, "V8绝唱了，且开且珍惜", 567, hoursAgo(4)),
      c("c9", 2, "年收入50w才敢碰，扎心了", 234, hoursAgo(3)),
      c("c10", 6, "排气声浪求视频", 89, hoursAgo(2)),
    ],
  },
  {
    id: "p6",
    author: USERS[9],
    category: "汽车",
    tags: ["越野", "牧马人", "改装"],
    title: "牧马人卢比肯改装清单，沙漠戈壁通杀",
    content:
      "素车玩了一年，开始动手。\n\n【底盘】\n- 2.5寸长臂升高：Terraflex\n- 37寸百路驰KO2\n- 4.88速比\n\n【防护】\n- 前后竞技杠\n- 岩石护板\n- 侧杠\n\n【动力】\n- 一阶程序\n- 高流量进气\n\n【灯光】\n- 车顶6寸射灯条\n- A柱辅助灯\n\n戈壁、沙漠、岩石路全跑过，没掉过链子。\n唯一缺点：油耗从13涨到18，高速风噪大。\n但这才是越野该有的样子。",
    images: [
      img("牧马人越野车 改装 沙漠 暗调 远景", "portrait_4_3"),
      img("牧马人侧面 越野胎 改装 暗调", "landscape_4_3"),
    ],
    cover: img("牧马人越野车 改装 沙漠 暗调 橙色光", "portrait_4_3"),
    likes: 14200,
    collects: 6700,
    shares: 1500,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [
      c("c11", 9, "37寸胎速比必须改，楼主懂行", 312, hoursAgo(20)),
    ],
  },
  {
    id: "p7",
    author: USERS[1],
    category: "汽车",
    tags: ["机车", "川崎", "Ninja"],
    title: "Ninja 400第一台机车？老骑士的真实建议",
    content:
      "新手问得最多的就是：第一台选Ninja 400行不行？\n\n【优点】\n1. 重量轻，168kg好控\n2. 双缸平顺，新手友好\n3. 保值率高，转手不亏\n4. 45匹马力够用3年\n\n【缺点】\n1. 原厂排气声浪像电瓶车\n2. 高速超车乏力\n3. 仿赛骑姿长途累\n\n【建议】\n身高170以下选Ninja 400，170以上直接Z900或MT09。\n别买新车，2手3w以内能搞定。\n\n护具必买：头盔3000+，手套500+，骑行服1500+，骑行靴800+。\n命比钱重要。",
    images: [img("川崎忍者摩托车 侧面 暗调 车库 橙色光", "portrait_4_3")],
    cover: img("川崎忍者摩托车 侧面 暗调 车库 橙色光", "portrait_4_3"),
    likes: 9800,
    collects: 4900,
    shares: 670,
    ratio: "tall",
    createdAt: daysAgo(2),
    comments: [c("c12", 5, "护具那段太对了，命是自己的", 234, daysAgo(1))],
  },
  {
    id: "p8",
    author: USERS[1],
    category: "汽车",
    tags: ["新能源", "电车", "对比"],
    title: "开了3万公里电车，说几个油车不会有的坑",
    content:
      "电车真香，但坑也不少。\n\n【冬季续航打骨折】\n标称600，冬天实际350。北方用户慎重。\n\n【充电桩焦虑】\n高速节假日，排队2小时充1小时。\n\n【保费上涨】\n首年6k，第三年涨到9k。\n\n【轮胎贵】\n电车扭矩大，轮胎磨损快，专用胎贵30%。\n\n【优点也说一下】\n1. 加速爽，超车一气呵成\n2. 市区通勤成本极低\n3. 智能化甩油车几条街\n\n有家充且市区为主，闭眼买。常跑长途，慎重。",
    images: [img("新能源电车 充电 暗调 夜景 橙色光", "portrait_4_3")],
    cover: img("新能源电车 充电 暗调 夜景 橙色光", "portrait_4_3"),
    likes: 7600,
    collects: 4200,
    shares: 980,
    ratio: "mid",
    createdAt: daysAgo(3),
    comments: [],
  },

  // ============ 运动 ============
  {
    id: "p9",
    author: USERS[2],
    category: "运动",
    tags: ["力量举", "硬拉", "训练"],
    topic: "硬拉300kg之路",
    title: "从180到300kg硬拉，我用了3年，分享训练逻辑",
    content:
      "3年前硬拉180卡死，现在300kg。\n\n【核心思路】\n1. 5/3/1周期化，别盲目冲大重量\n2. 辅项：罗马尼亚硬拉、 deficit deadlift\n3. 核心：每周2次大重量，3次辅项\n4. 休息：每晚7小时，不可妥协\n\n【装备】\n- 举重腰带：必须有\n- 助握带：突破期用\n- 举重鞋：硬拉不穿，深蹲穿\n\n【饮食】\n体重从75涨到88kg，吃不够涨不动。\n日均蛋白：体重×2g\n碳水：体重×5g\n\n【最大误区】\n新手爱冲1RM。其实80%训练应在5-8次区间。\n\n3年没大伤，靠的就是克制。各位共勉。",
    images: [
      img("硬拉 杠铃 健身房 暗调 力量 橙色光", "portrait_4_3"),
      img("健身房铁片堆 暗调 工业风", "landscape_4_3"),
    ],
    cover: img("硬拉 杠铃 健身房 暗调 力量 橙色光", "portrait_4_3"),
    likes: 15600,
    collects: 8900,
    shares: 1300,
    ratio: "tall",
    createdAt: hoursAgo(6),
    comments: [
      c("c13", 9, "5/3/1真的神，用了2年稳定上涨", 423, hoursAgo(5)),
      c("c14", 2, "体重涨13kg纯肌肉？求饮食细节", 156, hoursAgo(4)),
    ],
  },
  {
    id: "p10",
    author: USERS[2],
    category: "运动",
    tags: ["跑步", "减脂", "HIIT"],
    title: "30天HIIT减脂8kg，但我不推荐所有人这么练",
    content:
      "先说结果：30天，体重82→74，体脂22%→15%。\n\n【训练】\n每天40分钟HIIT，分早晚两段。\n动作：波比、登山、深蹲跳、高抬腿\n\n【代价】\n1. 第3周膝盖开始疼，硬扛\n2. 睡眠质量下降\n3. 第4周几乎抑郁，情绪低落\n4. 停训后反弹4kg\n\n【真实建议】\n别学我。更合理的方式：\n- 每周3次力量 + 2次有氧\n- 饮食制造300大卡缺口\n- 3个月减5-8kg才是可持续的\n\n我的方式快但伤身，发出来是劝退不是炫耀。",
    images: [img("HIIT训练 健身房 暗调 汗水 力量", "portrait_4_3")],
    cover: img("HIIT训练 健身房 暗调 汗水 力量 橙色光", "portrait_4_3"),
    likes: 11400,
    collects: 6700,
    shares: 980,
    ratio: "tall",
    createdAt: daysAgo(1),
    comments: [c("c15", 6, "这种诚实的帖子难得", 567, hoursAgo(20))],
  },
  {
    id: "p11",
    author: USERS[2],
    category: "运动",
    tags: ["拳击", "格斗", "体能"],
    title: "30岁开始练拳击，一年后的真实变化",
    content:
      "不是为打架，是为找回血性与攻击性。\n\n【身体变化】\n- 体重稳定，但体脂从24%降到16%\n- 心率从75降到58\n- 肩背明显变宽\n\n【心理变化】\n- 焦虑减轻\n- 睡眠变好\n- 面对冲突更冷静（因为知道自己能打）\n\n【装备】\n- 拳套：Twins 16oz，500\n- 绷带：4m，30\n- 拳鞋：可选\n\n【训练频率】\n每周3次课，每次1.5小时。\n\n30岁不晚。教练说我比20岁学员还有韧性。\n每个人都需要一次彻底的对抗运动。",
    images: [
      img("拳击训练 拳馆 沙袋 暗调 力量 橙色光", "portrait_4_3"),
      img("拳击拳套 特写 暗调 工业风", "landscape_4_3"),
    ],
    cover: img("拳击训练 拳馆 沙袋 暗调 力量 橙色光", "portrait_4_3"),
    likes: 9800,
    collects: 5400,
    shares: 720,
    ratio: "mid",
    createdAt: daysAgo(2),
    comments: [c("c16", 5, "30岁同款想练，求馆推荐", 134, daysAgo(1))],
  },

  // ============ 户外 ============
  {
    id: "p12",
    author: USERS[3],
    category: "户外",
    tags: ["徒步", "雪山", "装备"],
    title: "四姑娘山二峰登顶复盘，装备清单全公开",
    content:
      "海拔5276m，三天两夜，成功登顶。\n\n【关键装备】\n- 睡袋：黑冰G1000，舒适-15℃\n- 帐篷：三峰出飘雪2，抗风8级\n- 冲锋衣：始祖鸟Beta AR\n- 登山鞋：La Sportive G2\n- 冰爪：黑钻接触刺\n\n【高反应对】\n1. 出发前一周吃红景天（心理作用大于实际）\n2. 海拔每升1000m休一天\n3. 头痛吃布洛芬，别硬扛\n4. 多喝水，每天4L\n\n【避雷】\n- 别穿棉质内层，出汗冷死\n- 别单人冲顶，必须有向导\n- 别省睡袋钱，低温夺命\n\n登顶那一刻，所有疲惫都值。但下山才是真正的考验。",
    images: [
      img("雪山攀登 登山者 远景 暗调 户外", "portrait_4_3"),
      img("雪山登顶 旗帜 暗调 远景", "landscape_4_3"),
      img("户外装备 帐篷 雪山 暗调 俯拍", "landscape_4_3"),
    ],
    cover: img("雪山攀登 登山者 远景 暗调 户外 橙色光", "portrait_4_3"),
    likes: 16700,
    collects: 11200,
    shares: 1800,
    ratio: "tall",
    createdAt: hoursAgo(10),
    comments: [
      c("c17", 9, "黑冰G1000同款，零下20度没问题", 345, hoursAgo(9)),
      c("c18", 3, "向导推荐求私信", 89, hoursAgo(8)),
    ],
  },
  {
    id: "p13",
    author: USERS[3],
    category: "户外",
    tags: ["越野跑", "百公里", "训练"],
    topic: "百公里越野复盘",
    title: "完赛首场百公里越野，22小时真实记录",
    content:
      "完赛那一刻跪在地上哭了出来。\n\n【赛事】\nTNF100 北京站\n距离：102km\n爬升：5800m\n关门：24h\n\n【配速】\n前30km：6:30/km 轻松\n30-60km：8:00/km 开始煎熬\n60-90km：12:00/km 几乎走\n90-102km：说不清，靠意志\n\n【补给】\n- 能量胶：每45分钟一支，共22支\n- 盐丸：每小时一粒\n- 固体：CP点吃面条、馒头\n- 水：每CP补满1.5L\n\n【装备】\n- 越野鞋：Hoka Speedgoat 5\n- 越野包：Salomon ADV 12\n- 头灯：黑钻Storm 500\n\n【教训】\n1. 训练量不够，最多才跑过60km\n2. 60km处膝盖疼，应该提前贴肌贴\n3. 夜跑头灯备一个备用电池\n\n痛，但会再战。",
    images: [
      img("越野跑 山地 远景 背包 暗调 户外", "portrait_4_3"),
      img("越野跑补给站 暗调 户外", "landscape_4_3"),
    ],
    cover: img("越野跑 山地 远景 背包 暗调 户外 橙色光", "portrait_4_3"),
    likes: 13400,
    collects: 9200,
    shares: 1400,
    ratio: "mid",
    createdAt: daysAgo(2),
    comments: [c("c19", 4, "Hoka同款，长距离真救命", 234, daysAgo(1))],
  },
  {
    id: "p14",
    author: USERS[9],
    category: "户外",
    tags: ["露营", "荒野", "装备"],
    title: "零下20度雪地露营过夜，没翻车的装备清单",
    content:
      "在坝上雪地露营一晚，没冻死，全靠装备。\n\n【睡眠系统】\n- 帐篷：MSR Access 2，抗雪载\n- 睡袋：黑冰G1300，舒适-25℃\n- 防潮垫：Therm-a-Rest NeoAir XTherm，R值5.7\n- 内胆：抓绒，吸湿\n\n【保暖】\n- 上身：美利奴打底+抓绒+羽绒+硬壳\n- 下身：美利奴+抓绒裤+硬壳裤\n- 脚：美利奴袜+雪地靴\n- 头：balaclava+冷帽\n\n【热源】\n- 炉头：MSR Reactor，雪地煮水神器\n- 暖宝宝：贴脚底+后腰\n\n【教训】\n- 别在帐篷里煮食，会冷凝水到处都是\n- 睡前必上厕所，憋尿失温快\n- 鞋放睡袋脚底，否则第二天硬如石头\n\n户外有风险，量力而行。",
    images: [
      img("雪地露营 帐篷 夜晚 暗调 户外 橙色光", "portrait_4_3"),
      img("雪地装备 暗调 俯拍 工业风", "landscape_4_3"),
    ],
    cover: img("雪地露营 帐篷 夜晚 暗调 户外 橙色光", "portrait_4_3"),
    likes: 10900,
    collects: 7800,
    shares: 1100,
    ratio: "tall",
    createdAt: daysAgo(3),
    comments: [c("c20", 9, "XTherm真的神，R值5.7救命", 178, daysAgo(2))],
  },

  // ============ 游戏 ============
  {
    id: "p15",
    author: USERS[4],
    category: "游戏",
    tags: ["独立游戏", "推荐", "横评"],
    topic: "独游真香推荐",
    title: "2025上半年让我熬夜的7款独立游戏",
    content:
      "不靠3A，独游才是真宝藏。\n\n【1. 动物井】\n类银河城解谜神作，2D画面做到极致氛围。\n\n【2. 小丑牌Balatro】\n扑克+Roguelike，一玩通宵。\n\n【3. 风来之国】\n国产像素RPG，叙事顶级。\n\n【4. Cobalt Core】\n杀戮尖塔+太空船，杀时间利器。\n\n【5. Pizza Tower】\n精神污染但上头，手感炸裂。\n\n【6. Selaco】\nGZDoom做的FPS，画质吊打很多商业作。\n\n【7. 乌鸦之怒】\n解谜RPG，剧情反转再反转。\n\n全部Steam在售，价格都在50-100，性价比吊打3A。\n评论区求补充。",
    images: [
      img("独立游戏 像素风 屏幕截图 暗调 霓虹", "portrait_4_3"),
      img("游戏房间 多显示器 暗调 RGB 工业风", "landscape_4_3"),
    ],
    cover: img("独立游戏 像素风 屏幕截图 暗调 霓虹 橙色光", "portrait_4_3"),
    likes: 19800,
    collects: 12400,
    shares: 2600,
    ratio: "tall",
    createdAt: hoursAgo(4),
    comments: [
      c("c21", 8, "Balatro真的有毒，一玩就通宵", 678, hoursAgo(3)),
      c("c22", 5, "动物井通关了，神作无疑", 345, hoursAgo(3)),
      c("c23", 2, "求风来之国原声带", 89, hoursAgo(2)),
    ],
  },
  {
    id: "p16",
    author: USERS[4],
    category: "游戏",
    tags: ["魂系", "艾尔登法环", "攻略"],
    title: "艾尔登法环DLC全BOSS无伤，分享3个核心思路",
    content:
      "DLC难到劝退？方法对了没那么难。\n\n【思路1：别硬刚】\nDLC数值膨胀严重，主线BOSS建议收集5个以上碎片再战。\n\n【思路2：召唤别省】\n npc召唤不只是帮忙，还能当肉盾拉仇恨。\n\n【思路3：流派选择】\n- 近战：双大剑跳劈流，伤害爆炸\n- 法师：月隐+魔法之剑，安全距离输出\n- 召唤：骨灰+魔法剑，轮椅流派\n\n【避雷】\n- 别用碎星大剑，削了\n- 别忽视韧性条\n- 别穿重甲硬抗，翻滚更安全\n\n全BOSS无伤视频已发，欢迎来杠。",
    images: [img("艾尔登法环 游戏画面 暗调 史诗 橙色光", "portrait_4_3")],
    cover: img("艾尔登法环 游戏画面 暗调 史诗 橙色光", "portrait_4_3"),
    likes: 14200,
    collects: 8900,
    shares: 1700,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [c("c24", 9, "双大剑跳劈流确实强", 423, hoursAgo(20))],
  },
  {
    id: "p17",
    author: USERS[4],
    category: "游戏",
    tags: ["电竞", "外设", "鼠标"],
    title: "FPS职业选手用什么鼠标？盘点10款热门",
    content:
      "看完CS2和瓦罗兰特Major，整理职业选手鼠标使用率。\n\n【Top1 Logitech G Pro X Superlight 2】\n使用率35%，几乎半数职业选择。\n60g超轻，无线稳定。\n\n【Top2 Razer Viper V3 Pro】\n使用率22%，新一代轻量旗舰。\n\n【Top3 Zowie EC2-CW】\n使用率12%，人体工学经典。\n\n【其他热门】\n- Pulsar X2V2\n- Finalmouse Starlight\n- Endgame Gear OP1we\n\n【选购建议】\n1. 重量55-65g最佳\n2. 握姿决定形状：趴握选EC系列，指握选Viper\n3. 别为高DPI买单，职业都用400-800\n4. 无线别省，有线时代过去了\n\n详细参数表见评论区。",
    images: [img("电竞鼠标 多款对比 暗调 工业风 橙色光", "portrait_4_3")],
    cover: img("电竞鼠标 多款对比 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 8900,
    collects: 5600,
    shares: 780,
    ratio: "tall",
    createdAt: daysAgo(2),
    comments: [c("c25", 6, "GPX2真的神，用了回不去", 234, daysAgo(1))],
  },

  // ============ 球鞋 ============
  {
    id: "p18",
    author: USERS[5],
    category: "球鞋",
    tags: ["AJ", "实战", "横评"],
    topic: "实战球鞋横评",
    title: "AJ1到AJ38实战横评，哪双最值得买",
    content:
      "实战党别只看颜值。\n\n【Top3 实战推荐】\n1. AJ36：前掌Zoom Strobel+碳板，反馈炸裂\n2. AJ37：React + Zoom Air，全能\n3. AJ31：全掌Zoom，老牌经典\n\n【避雷】\n- AJ1：复古实战可以，剧烈对抗不行\n- AJ35：抗扭差，崴脚警告\n- AJ32：包裹过紧，磨脚\n\n【选购建议】\n- 体重<70kg：选薄底+前掌气垫\n- 体重>80kg：选全掌气垫+碳板\n- 脚宽选2E版本\n\n【价格区间】\n实战款500-1200，别为炒作款买单。\nAJ1炒到5000+纯属智商税，实战党直接无视。\n\n实战第一，颜值第二。",
    images: [
      img("AJ篮球鞋 多款对比 暗调 工业风 橙色光", "portrait_4_3"),
      img("篮球鞋鞋底特写 暗调 工业风", "landscape_4_3"),
    ],
    cover: img("AJ篮球鞋 多款对比 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 16700,
    collects: 9400,
    shares: 1300,
    ratio: "tall",
    createdAt: hoursAgo(7),
    comments: [
      c("c26", 9, "36实战神鞋，没有之一", 456, hoursAgo(6)),
      c("c27", 5, "AJ1根本不能实战，赞同", 234, hoursAgo(5)),
    ],
  },
  {
    id: "p19",
    author: USERS[5],
    category: "球鞋",
    tags: ["Dunk", "复古", "穿搭"],
    title: "Dunk熊猫还是椰子？3000预算实战党选谁",
    content:
      "3000预算，想买双能穿出门又能轻度运动的鞋。\n\n【选项A：Dunk Low Panda】\n优点：百搭、保值\n缺点：脚感硬如板砖、不耐磨\n适合：纯穿搭\n\n【选项B：Yeezy 350 V2】\n优点：Boost脚感无敌\n缺点：夏天热、走路多会塌底\n适合：通勤\n\n【选项C：Hoka Clifton 9】\n优点：超软、跑步通勤都能用\n缺点：颜值看人\n适合：功能党\n\n【我的选择】\n350 V2。3000能买到9新二手，通勤最爽。\nDunk只适合拍照，椰子能穿一整天。\n\n理性消费，别为情怀买单。",
    images: [img("球鞋对比 三双 暗调 工业风 橙色光", "portrait_4_3")],
    cover: img("球鞋对比 三双 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 11200,
    collects: 6700,
    shares: 890,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [c("c28", 6, "Hoka是真的香，颜值见仁见智", 178, hoursAgo(20))],
  },
  {
    id: "p20",
    author: USERS[5],
    category: "球鞋",
    tags: ["球鞋保养", "收纳", "实战"],
    title: "200双球鞋收藏5年，我的收纳与保养系统",
    content:
      "收藏是门学问，不是堆数量。\n\n【收纳原则】\n1. 透明鞋盒，方便查看\n2. 防潮剂必放，南方必备\n3. 避光存放，阳光会黄化\n4. 立式摆放，避免鞋型塌陷\n\n【保养】\n- 穿过必晾24小时再收\n- 鞋撑永远放，保持鞋型\n- 麂皮别碰水，专用刷打理\n- 大底用鞋盾贴膜，延长寿命\n\n【穿着策略】\n- 收藏款：从不实战\n- 实战款：1周一换，轮换穿\n- 看款不穿款，是一种修行\n\n【预算建议】\n新手别追求稀有款，买经典配色更保值。\n我5年增值30%，比理财强。",
    images: [
      img("球鞋墙 收藏 透明鞋盒 暗调 工业风 橙色光", "portrait_4_3"),
      img("球鞋收纳 透明盒 暗调 俯拍", "landscape_4_3"),
    ],
    cover: img("球鞋墙 收藏 透明鞋盒 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 13400,
    collects: 9800,
    shares: 1200,
    ratio: "tall",
    createdAt: daysAgo(3),
    comments: [c("c29", 9, "透明盒+防潮剂是真理", 312, daysAgo(2))],
  },

  // ============ 手表 ============
  {
    id: "p21",
    author: USERS[6],
    category: "手表",
    tags: ["机械表", "拆解", "ETA"],
    topic: "万元机械表拆解",
    title: "拆解浪琴名匠L888机芯，与原版ETA2892差在哪",
    content:
      "拆给各位看，万元机械表的钱花在哪。\n\n【机芯基础】\nL888基于ETA A31.L01，是2892的改良版。\n直径25.6mm，厚度3.6mm，72小时动储。\n\n【拆解对比】\n1. 摆轮：换装硅游丝，抗磁提升\n2. 调速：Nivachoc避震，等效因加百禄\n3. 上弦：球形陀螺陀，比传统更高效\n4. 装饰：日内瓦波纹+蓝钢螺丝\n\n【与原版2892差异】\n- 动储从42h提到72h\n- 取消快停秒针\n- 摆频从28800降到25200（精度换稳定）\n\n【结论】\n万元档，浪琴名匠工艺扎实，硅游丝是诚意。\n但别迷信瑞士制造，国产海鸥ST18同样素质，价格1/3。\n\n机械表的乐趣在工艺，不在品牌。",
    images: [
      img("机械手表机芯 拆解 特写 暗调 齿轮 橙色光", "portrait_4_3"),
      img("手表机芯 镊子 操作 暗调 工业风", "landscape_4_3"),
    ],
    cover: img("机械手表机芯 拆解 特写 暗调 齿轮 橙色光", "portrait_4_3"),
    likes: 9800,
    collects: 7400,
    shares: 980,
    ratio: "tall",
    createdAt: hoursAgo(9),
    comments: [
      c("c30", 8, "硅游丝是真的香，抗磁无敌", 234, hoursAgo(8)),
      c("c31", 2, "海鸥ST18性价比神机", 156, hoursAgo(7)),
    ],
  },
  {
    id: "p22",
    author: USERS[6],
    category: "手表",
    tags: ["潜水表", "购表", "推荐"],
    title: "3万以内潜水表横评，不只是水鬼",
    content:
      "3万预算，潜水表选谁？\n\n【Top3 推荐】\n1. 帝舵碧湾58：蓝/黑/红圈都香，原厂机芯\n2. 精工Prospex SPB155：62MAS复刻，复古神物\n3. 雪铁纳海龟：Powermatic 80机芯，性价比之王\n\n【横向对比】\n- 帝舵：品牌最硬，二手保值好\n- 精工：复古感最强，工艺细腻\n- 雪铁纳：价格最低，配置最全\n\n【避雷】\n- 别买精工5号系列潜水表，工艺粗糙\n- 别为水鬼加价，3万根本拿不下\n- 别信代购，假货泛滥\n\n【购表建议】\n- 试戴必做，表径别超42mm\n- 走时误差-5/+15可接受\n- 售后选国内专柜，水货无保修\n\n3万买帝舵58，闭眼选。",
    images: [img("潜水表 三款对比 暗调 工业风 橙色光", "portrait_4_3")],
    cover: img("潜水表 三款对比 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 7600,
    collects: 5800,
    shares: 670,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [c("c32", 9, "碧湾58yyds，绝绝子", 178, hoursAgo(20))],
  },
  {
    id: "p23",
    author: USERS[6],
    category: "手表",
    tags: ["智能表", "Garmin", "运动"],
    title: "Garmin Fenix 8深度使用3个月，值不值4000块",
    content:
      "运动党值得，普通人不值。\n\n【优点】\n1. GPS精度吊打Apple Watch\n2. 续航14天，出差无忧\n3. 训练数据专业，恢复建议实用\n4. 太阳能版户外超长续航\n5. 五星一频双分定位\n\n【缺点】\n1. 系统丑，UI像2010年\n2. 智能功能弱，回微信别想\n3. 表带质感一般\n4. 心率不如胸带准确\n\n【适合谁】\n- 越野跑、铁三、登山爱好者\n- 不依赖手机通知的人\n- 长期户外工作者\n\n【不适合谁】\n- 城市通勤白领\n- 健身房党\n- 重视外观颜值的人\n\n我买它是因为越野跑需求。城市党，Apple Watch更香。",
    images: [
      img("Garmin运动手表 户外 暗调 工业风 橙色光", "portrait_4_3"),
      img("运动手表 心率数据 暗调 屏幕", "landscape_4_3"),
    ],
    cover: img("Garmin运动手表 户外 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 6500,
    collects: 4200,
    shares: 540,
    ratio: "tall",
    createdAt: daysAgo(2),
    comments: [c("c33", 4, "续航真的强，出差不带充电器", 134, daysAgo(1))],
  },

  // ============ 穿搭 ============
  {
    id: "p24",
    author: USERS[7],
    category: "穿搭",
    tags: ["工装", "复古", "日常"],
    topic: "原色丹宁养牛一年",
    title: "原色牛仔裤养牛一年，褪色对比图",
    content:
      "一年没洗，褪色变化真的大。\n\n【牛仔裤】\nIron Heart 666-OD，21oz重磅原色。\n\n【穿着频率】\n每天穿，除周末在家。\n一年大约300天。\n\n【褪色部位】\n1. 大腿正面：明显泛白\n2. 膝盖后方：蜂窝纹清晰\n3. 口袋：钱包印、手机印\n4. 下摆：轻微须糯\n\n【保养】\n- 不洗，让褪色自然形成\n- 内外反穿晾晒\n- 汗多时冷冻杀菌（玄学但有仪式感）\n- 一年后首次清洗：冷水手洗，不加洗剂\n\n【重磅的代价】\n夏天热到怀疑人生，但版型硬挺，越穿越有型。\n\n养牛是耐心活，但成果让人上瘾。下一件目标是25oz。",
    images: [
      img("原色牛仔裤 褪色对比 暗调 工业风 橙色光", "portrait_4_3"),
      img("牛仔裤 蜂窝纹 特写 暗调 复古", "landscape_4_3"),
    ],
    cover: img("原色牛仔裤 褪色对比 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 8900,
    collects: 5600,
    shares: 780,
    ratio: "tall",
    createdAt: hoursAgo(11),
    comments: [
      c("c34", 9, "21oz夏天是真的热，但版型硬挺值了", 234, hoursAgo(10)),
      c("c35", 5, "冷冻杀菌哈哈哈玄学", 156, hoursAgo(9)),
    ],
  },
  {
    id: "p25",
    author: USERS[7],
    category: "穿搭",
    tags: ["工装", "夹克", "复古"],
    title: "Type II牛仔夹克选款指南，别买错版型",
    content:
      "Type II是1940s经典，但版型坑多。\n\n【经典款】\n1. Levi's Vintage Clothing 1953 Type II：原版复刻，5000+\n2. Lee Rider Jacket：同源经典，2000+\n3. Iron Heart 666J：21oz重磅，3000+\n\n【选购要点】\n1. 肩宽：必须贴合，过大显垮\n2. 衣长：到腰带下2cm最佳\n3. 袖长：露1cm衬衫袖口\n4. 纽扣：铸铁扣比合金扣有质感\n\n【避雷】\n- 别买快时尚版型，肩线错位\n- 别买水洗褪色款，养牛乐趣全无\n- 别买过度做旧，假得离谱\n\n【搭配】\n- 内搭白T，下身原色丹宁\n- 卷起袖口露出腕表\n- 配工装靴或匡威\n\n你需要一件能穿20年的牛仔夹克。",
    images: [img("牛仔夹克 Type II 工装穿搭 暗调 工业风 橙色光", "portrait_4_3")],
    cover: img("牛仔夹克 Type II 工装穿搭 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 7200,
    collects: 4800,
    shares: 560,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [c("c36", 9, "LVC复刻确实神，但贵", 134, hoursAgo(20))],
  },
  {
    id: "p26",
    author: USERS[7],
    category: "穿搭",
    tags: ["工装靴", "Red Wing", "日常"],
    title: "Red Wing 8111穿3年，褪色与磨损实录",
    content:
      "3年几乎每天穿，这双鞋教会我什么是 \"越穿越有型\"。\n\n【款式】\nRed Wing Iron Ranger 8111，Amber Harness皮。\n\n【穿着频率】\n3年约800天，春秋冬三季。\n\n【变化】\n1. 皮面：从浅琥珀变深焦糖，油脂丰富\n2. 鞋头：明显折痕，但没裂\n3. 大底：后跟磨损1/3，准备换底\n4. 鞋带：换过2次\n\n【保养】\n- 每月一次马膏保养\n- 雨天不穿，淋湿立刻塞报纸\n- 鞋撑永远放\n- 不用鞋油，只用马膏\n\n【成本摊销】\n购入3000，保养500，换底预计800。\n3年4300，每天5块。比快时尚值多了。\n\n工装靴是入门的第一双严肃鞋。",
    images: [
      img("工装靴 Red Wing 磨损 对比 暗调 工业风 橙色光", "portrait_4_3"),
      img("工装靴 鞋头折痕 特写 暗调 复古", "landscape_4_3"),
    ],
    cover: img("工装靴 Red Wing 磨损 对比 暗调 工业风 橙色光", "portrait_4_3"),
    likes: 9800,
    collects: 7600,
    shares: 980,
    ratio: "tall",
    createdAt: daysAgo(2),
    comments: [c("c37", 9, "8111同款，3年没换底还在战", 312, daysAgo(1))],
  },

  // ============ 电竞 ============
  {
    id: "p27",
    author: USERS[2],
    category: "电竞",
    tags: ["英雄联盟", "S赛", "战术复盘"],
    title: "S15总决赛T1打BLG：下路那波到底谁亏了",
    content:
      "看完S15决赛，复盘第3局下路那波4v4，很多人说BLG亏，但拆解视角我真不这么看。\n\n【时间点】23分钟，BLG下路组+打野+辅助河道遭遇T1四人\n\n【阵容对比】\nBLG：卢锡安+娜美+猪女+芮尔（强开体系）\nT1：卡莉斯塔+烈娜塔+佛耶戈+奥恩（反打体系）\n\n【关键操作】\n1. ON的芮尔闪现W开团，命中两人\n2. Faker佛耶戈侧翼绕后，但被Bin猪女R打断\n3. Gumayusi卡莉斯塔R拉开，反打\n4. 最终2换2，但T1拿龙\n\n【我的判断】\n表面2换2，但BLG交了双召+芮尔大，T1只交了佛耶戈大。\n后续T1拿小龙+推中一塔，资源差实际是+800金币。\n所以BLG这波是「战术亏损」，不是亏。\n\n但问题在于：BLG这套阵容如果不开团就是慢性死亡，开团是唯一解。这是BP问题不是选手问题。",
    images: [img("英雄联盟电竞比赛 暗调 霓虹蓝 舞台 特写", "landscape_4_3")],
    cover: img("英雄联盟电竞比赛 暗调 霓虹蓝 舞台 特写", "landscape_4_3"),
    likes: 18600,
    collects: 8400,
    shares: 2100,
    upvotes: 1240,
    downvotes: 89,
    ratio: "mid",
    createdAt: hoursAgo(6),
    topic: "S15总决赛复盘",
    comments: [
      c("c38", 3, "Faker那个绕后是真的离谱，33岁还能这么操作", 892, hoursAgo(3)),
      c("c39", 5, "BLG这BP就是往死里打前期，后期没办法", 445, hoursAgo(2)),
    ],
  },
  {
    id: "p28",
    author: USERS[5],
    category: "电竞",
    tags: ["CS2", "Major", "战术"],
    title: "CS2新Major：为什么这届是AWP的版本",
    content:
      "Major看完，聊聊这届为什么AWP是绝对核心。\n\n【版本背景】CS2经济系统改版后，AWP经济压力下降\n\n【数据对比】\n- 上届Major AWP场均击杀：14.2\n- 本届Major AWP场均击杀：19.8\n- AWP选手TOP1：s1mple 1.42 K/D\n\n【战术变化】\n1. 中路控制权重新被AWP夺回\n2. 双AWP阵容从12%涨到38%\n3. 经济局买AWP的频率+45%\n\n【选手观察】\ns1mple这届状态真的回来了，中门对枪反应0.18s。\n但ZywOo更恐怖，是这届赛事MVP，1.51 K/D。\n\n新人方面，donk虽然被淘汰但天赋肉眼可见，未来5年是他和m0NESY的天下。",
    images: [img("CS2电竞Major AWP狙击 暗调 霓虹", "landscape_4_3")],
    cover: img("CS2电竞Major AWP狙击 暗调 霓虹", "landscape_4_3"),
    likes: 11200,
    collects: 5200,
    shares: 890,
    upvotes: 780,
    downvotes: 34,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [c("c40", 1, "ZywOo就是版本答案，没毛病", 567, hoursAgo(20))],
  },
  {
    id: "p29",
    author: USERS[8],
    category: "电竞",
    tags: ["DOTA2", "TI", "中国战队"],
    title: "TI14中国队能不能进决赛日，理性分析",
    content:
      "TI14开赛在即，理性分析中国队机会。\n\n【参赛队伍】\nXG、AR、iG三支中国队伍参赛\n\n【优势】\n1. XG最近赛事状态不错，小组赛阶段胜率68%\n2. AR的Maybe状态回勇，中单2.1KDA\n3. 版本偏向打架核心，中国队伍擅长\n\n【劣势】\n1. 国际大赛经验不如欧洲队\n2. 后期运营被Tundra/Spirit压制\n3. BP灵活性不足\n\n【我的预测】\nXG：8强（65%概率）/ 4强（30%）\nAR：8强（40%）/ 小组出线（70%）\niG：小组出线（45%）\n\n中国队能不能进决赛日，关键看XG能否突破Tundra这关。Tundra的7.37版本理解领先其他队半个版本。",
    images: [img("DOTA2电竞 TI 国际邀请赛 暗调 霓虹红", "landscape_4_3")],
    cover: img("DOTA2电竞 TI 国际邀请赛 暗调 霓虹红", "landscape_4_3"),
    likes: 8400,
    collects: 3200,
    shares: 670,
    ratio: "short",
    createdAt: daysAgo(2),
    comments: [c("c41", 4, "XG这次真的有戏，Maybe回勇是关键", 234, daysAgo(1))],
  },

  // ============ 摩托 ============
  {
    id: "p30",
    author: USERS[4],
    category: "摩托",
    tags: ["街车", "KTM", "新手"],
    title: "新手第一辆摩托，KTM 390 Duke骑行3000km真实感受",
    content:
      "3000km了，给想入坑的新手一份参考。\n\n【车型】KTM 390 Duke 2024款\n【购入价】4.8w落地（含交强险）\n\n【优点】\n1. 44马力对新手够用又不会太猛，可控\n2. 重量149kg，倒车一个人扶得动\n3. 油耗3.8L/100km，省\n4. WP Apex悬挂，弯道支撑够\n5. TFT仪表+弯道ABS，配置厚道\n\n【缺点】\n1. 单缸震动，长时间骑行手麻\n2. 座高830mm，我178刚好全脚掌\n3. 风阻保护几乎没有，高速累\n4. 油箱14L，续航350km左右\n\n【适合谁】\n- 完全新手，第一辆练手\n- 城市通勤+周末山道\n- 身高175+，能全脚掌\n\n【不适合】\n- 想跑长途的\n- 身高170以下（座高劝退）\n- 追求平顺的（单缸太躁）\n\n下一辆准备上MT-07或者Z650，多缸平顺太多。",
    images: [
      img("KTM 390 Duke 橙色街车 暗调 工业风 侧视", "landscape_4_3"),
      img("摩托车仪表盘 TFT 骑行视角 暗调", "landscape_4_3"),
    ],
    cover: img("KTM 390 Duke 橙色街车 暗调 工业风 侧视", "landscape_4_3"),
    likes: 13400,
    collects: 6200,
    shares: 1200,
    upvotes: 980,
    downvotes: 45,
    ratio: "mid",
    createdAt: hoursAgo(10),
    topic: "新手入坑指南",
    comments: [
      c("c42", 6, "390是真的好入门，我第一辆也是它", 423, hoursAgo(8)),
      c("c43", 2, "建议新手直接MT03，双缸平顺多了", 189, hoursAgo(5)),
    ],
  },
  {
    id: "p31",
    author: USERS[7],
    category: "摩托",
    tags: ["仿赛", "川崎", "Ninja650"],
    title: "Ninja 650 vs CBR650R，中量级仿赛怎么选",
    content:
      "帮朋友选车，深度对比这两台中量级仿赛。\n\n【价格】\nNinja 650：8.2w\nCBR650R：10.8w\n\n【动力】\nNinja 650：并列双缸，68马力\nCBR650R：直列四缸，95马力\n\n【震动与平顺】\n双缸低扭强但震动大，四缸平顺声浪好。\n长途骑行CBR完胜，城市代步Ninja更灵活。\n\n【保养成本】\nNinja：小保600，大保1500\nCBR：小保900，大保2200\n四缸保养贵35%左右。\n\n【我的建议】\n预算10w内：Ninja 650\n预算12w+：CBR650R\n追求声浪和质感：CBR\n追求灵活和性价比：Ninja\n\n两台都不是真仿赛，是「仿赛壳的街车」，但日常骑很舒服。真要性能选RS660。",
    images: [img("川崎Ninja650 绿色仿赛 暗调 工业风", "landscape_4_3")],
    cover: img("川崎Ninja650 绿色仿赛 暗调 工业风", "landscape_4_3"),
    likes: 9600,
    collects: 4500,
    shares: 780,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [c("c44", 8, "RS660才是真香，但贵", 312, hoursAgo(20))],
  },

  // ============ 钓鱼 ============
  {
    id: "p32",
    author: USERS[3],
    category: "钓鱼",
    tags: ["路亚", "鲈鱼", "装备"],
    title: "路亚鲈鱼一年，从空军到爆护的装备进化",
    content:
      "路亚一年，装备从入门到进阶的真实升级路。\n\n【第一阶段：入门（0-3月）】\n装备：迪佳猎人2.1m + 达瓦20型纺车轮 + 4编PE线\n花费：800元\n战绩：空军8次，上鱼3条小鲈鱼\n痛点：抛投不准，中鱼跑鱼率高\n\n【第二阶段：进阶（4-6月）】\n升级：禧玛诺Soare ML调 + 16型轮 + 8编PE\n花费：2200元\n战绩：空军率降到30%，单次上鱼5-10条\n变化：感度提升，能感觉到鱼就饵的轻口\n\n【第三阶段：稳定（7-12月）】\n终极：阿布加西亚Vmax + 3号PE + 碳前导\n花费：3500元\n战绩：基本不空军，单次10-20条\n\n【关键认知】\n1. 装备不是决定性因素，技术占70%\n2. 但感度装备能让你的学习曲线陡升\n3. 假饵选择比竿子更重要\n4. 多看水情，多换标点\n\n预算有限建议：竿子别省，轮子可以省，线别省。",
    images: [
      img("路亚鲈鱼 钓竿 鱼线 暗调 户外 黄昏", "landscape_4_3"),
      img("鲈鱼特写 钓获 暗调 水滴", "landscape_4_3"),
    ],
    cover: img("路亚鲈鱼 钓竿 鱼线 暗调 户外 黄昏", "landscape_4_3"),
    likes: 7800,
    collects: 4200,
    shares: 560,
    upvotes: 670,
    downvotes: 12,
    ratio: "mid",
    createdAt: hoursAgo(14),
    topic: "路亚一年复盘",
    comments: [
      c("c45", 7, "竿子别省这句话太对了，我吃过亏", 234, hoursAgo(10)),
      c("c46", 1, "求推荐入门竿预算1000", 156, hoursAgo(8)),
    ],
  },
  {
    id: "p33",
    author: USERS[9],
    category: "钓鱼",
    tags: ["台钓", "鲫鱼", "野钓"],
    title: "野钓鲫鱼打窝秘籍，三年总结的窝料配方",
    content:
      "野钓鲫鱼，窝料是灵魂。三年试错总结的配方分享。\n\n【基础窝料配方】\n- 酒米：500g小米+100ml曲酒+10片维生素B2+蜂蜜\n- 玉米面：蒸熟+炒香\n- 红虫粉：少量增腥\n比例：酒米6：玉米面3：红虫粉1\n\n【季节调整】\n春季：偏腥，红虫粉+1\n夏季：偏素，玉米面+1，加草莓香精\n秋季：均衡，原配方\n冬季：重腥，加虾粉\n\n【打窝技巧】\n1. 选位比窝料重要：找水草边、回水湾\n2. 打窝量：拳头大2-3团，宁少勿多\n3. 补窝：上鱼后补一小团\n4. 雾化：窝料要慢雾化，留鱼不留窝\n\n【避坑】\n- 不要打重窝（除非钓大鱼）\n- 不要频繁换窝，给窝料发窝时间（30分钟）\n- 风天不打窝，窝料会跑\n\n这套配方3年野钓，鲫鱼爆护率60%以上。",
    images: [img("野钓鲫鱼 窝料 打窝 暗调 户外 清晨", "landscape_4_3")],
    cover: img("野钓鲫鱼 窝料 打窝 暗调 户外 清晨", "landscape_4_3"),
    likes: 5600,
    collects: 3800,
    shares: 420,
    ratio: "short",
    createdAt: daysAgo(1),
    comments: [c("c47", 6, "酒米配方试了，确实有用", 178, hoursAgo(20))],
  },

  // ============ 军事 ============
  {
    id: "p34",
    author: USERS[1],
    category: "军事",
    tags: ["枪械", "AR15", "结构"],
    title: "AR15拆解详解：从工作原理到日常维护",
    content:
      "AR15作为民用步枪经典，结构精妙值得深聊。\n\n【工作原理】\nAR15采用直接吹动式（Direct Impingement）自动方式。\n1. 击发后火药气体从导气孔进入导气管\n2. 气体直接吹击枪机框，推动枪机后退\n3. 枪机旋转开锁，抽壳、抛壳\n4. 复进簧推枪机复进，推下一发弹入膛\n\n【优缺点】\n优点：零件少、重量轻、精度高\n缺点：碳粉直接进机匣，需要勤清理\n\n【拆解步骤】\n1. 取下弹匣，拉枪机确认无弹\n2. 推后止销，分离上下机匣\n3. 取出复进簧+枪机框+枪机\n4. 取下护木，取出导气管\n\n【日常维护】\n- 每射击200发清理导气管\n- 每500发清理枪机\n- 每1000发全枪拆解深度清理\n- 润滑：枪机框+导轨薄薄一层CLP\n\n【常见误区】\n1. 过度润滑：油多吸灰反而更脏\n2. 用错清洁剂：腐蚀涂层\n3. 不清理导气管：积碳导致卡弹\n\nAR15的美在于「简单可靠」，但简单不等于不用维护。",
    images: [img("AR15步枪拆解 枪机 机匣 暗调 工业风 俯拍", "landscape_4_3")],
    cover: img("AR15步枪拆解 枪机 机匣 暗调 工业风 俯拍", "landscape_4_3"),
    likes: 14200,
    collects: 7800,
    shares: 1400,
    upvotes: 1100,
    downvotes: 67,
    ratio: "tall",
    createdAt: hoursAgo(8),
    topic: "枪械结构详解",
    comments: [
      c("c48", 4, "DI系统的碳粉问题用活塞套件能解决", 567, hoursAgo(5)),
      c("c49", 8, "维护频率写得专业，老玩家没跑了", 345, hoursAgo(3)),
    ],
  },
  {
    id: "p35",
    author: USERS[6],
    category: "军事",
    tags: ["战术装备", "防弹衣", "选购"],
    title: "民用防弹衣选购指南：NIJ标准怎么看",
    content:
      "民用市场防弹衣水很深，聊聊怎么选。\n\n【NIJ标准】\nNIJ 0101.06是美国司法研究所标准，民用市场通用。\n\n- Level II：防9mm、.357 Magnum，软甲\n- Level IIIA：防.44 Magnum、.357 SIG，软甲\n- Level III：防7.62 NATO，硬插板\n- Level IV：防.30-06穿甲弹，硬插板\n\n【软甲 vs 硬插板】\n软甲：芳纶纤维（Kevlar）或UHMWPE，灵活舒适，防手枪\n硬插板：陶瓷或钢板，重，防步枪\n\n【选购建议】\n用途：城市防身选IIIA软甲\n     户外/防步枪选III插板\n预算：IIIA软甲 1500-3000\n     III插板 800-2000/块\n\n【避坑】\n1. 警惕国产「III级软甲」，物理上不可能\n2. 看认证：必须有NIJ或同等认证\n3. 保质期：软甲5年，插板10年\n4. 不要买二手，纤维老化不可见\n\n【品牌参考】\n软甲：Safariland、Point Blank\n插板：Highcom、RMA\n\n防弹衣是保命装备，别图便宜。",
    images: [img("防弹衣战术装备 软甲插板 暗调 工业风", "landscape_4_3")],
    cover: img("防弹衣战术装备 软甲插板 暗调 工业风", "landscape_4_3"),
    likes: 9800,
    collects: 5400,
    shares: 890,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [c("c50", 2, "Highcom的4S9R真香，性价比之王", 289, hoursAgo(20))],
  },

  // ============ 酒水 ============
  {
    id: "p36",
    author: USERS[2],
    category: "酒水",
    tags: ["威士忌", "单一麦芽", "品鉴"],
    title: "单一麦芽威士忌入门：从麦卡伦到阿贝的味觉地图",
    content:
      "威士忌入坑2年，给新手一份味觉地图。\n\n【风味地图】\n苏格兰威士忌大致分6大产区，风味天差地别：\n\n1. 斯佩塞：花果香、轻盈\n   代表：麦卡伦12年、格兰菲迪\n   口感：蜂蜜、香草、苹果\n\n2. 高地：均衡、复杂\n   代表：达尔维尼、克莱拉奇\n   口感：石楠花、轻微泥煤\n\n3. 艾雷岛：重泥煤、烟熏、消毒水\n   代表：阿贝10年、乐加维林16\n   口感：海盐、烟熏、碘酒\n   （爱的人爱死，恨的人想吐）\n\n4. 坎贝尔镇：轻微咸香、油脂感\n   代表：云顶10年\n\n5. 低地：最轻柔、草本\n   代表：欧肯特轩\n\n6. 岛屿区：海风、烟熏\n   代表：泰斯卡10年、高原骑士\n\n【入门路径】\n第1瓶：麦卡伦12蓝钻（雪莉桶，甜，易入口）\n第2瓶：泰斯卡10（海盐烟熏，过渡）\n第3瓶：阿贝10（重泥煤，终极考验）\n\n【品饮方式】\n- 纯饮：室温，闻香→小口→回味\n- 加几滴水：释放香气\n- 加冰：会锁住香气，新手不推荐\n\n预算200-400能喝到非常好的入门款。别急着买贵的，把6大产区喝一遍，找到自己的口味。",
    images: [
      img("威士忌单一麦芽 酒杯 琥珀色 暗调 复古", "portrait_4_3"),
      img("威士忌酒瓶 麦卡伦 阿贝 暗调 排列", "landscape_4_3"),
    ],
    cover: img("威士忌单一麦芽 酒杯 琥珀色 暗调 复古", "portrait_4_3"),
    likes: 16800,
    collects: 9200,
    shares: 1800,
    upvotes: 1340,
    downvotes: 78,
    ratio: "tall",
    createdAt: hoursAgo(12),
    topic: "威士忌入坑指南",
    comments: [
      c("c51", 5, "阿贝10是我入坑神酒，喝完回不去", 678, hoursAgo(8)),
      c("c52", 9, "泰斯卡10的海盐太上头了", 423, hoursAgo(6)),
      c("c53", 3, "新手建议从波本开始，更甜更易入口", 234, hoursAgo(4)),
    ],
  },
  {
    id: "p37",
    author: USERS[8],
    category: "酒水",
    tags: ["精酿", "IPA", "入门"],
    title: "精酿啤酒入门：从水啤到IPA的进化路",
    content:
      "喝腻了工业水啤，精酿怎么入门？\n\n【精酿分类】\n1. 拉格：清爽、易饮（接近水啤但风味更足）\n2. 小麦：果香、香蕉味（新手友好）\n3. 淡色艾尔PA：平衡、花果香\n4. IPA：苦、热带水果香（精酿灵魂）\n5. 世涛：黑啤、咖啡巧克力味\n6. 酸啤：酸、果味（小众）\n\n【入门推荐路径】\n第1瓶：芙力草莓小麦（甜、果香，过渡）\n第2瓶：酿酒狗朋克IPA（微苦，IPA入门）\n第3瓶：鹅岛IPA（标准美式IPA）\n第4瓶：角鲨头90分钟（重苦，进阶）\n第5瓶：创始者早餐世涛（咖啡世涛，黑暗料理）\n\n【IPA细分】\n- English IPA：温和、麦香\n- American IPA：苦、松针柑橘\n- Double IPA：超苦、高酒精\n- Hazy IPA：浑浊、果汁感（最火）\n- Sour IPA：酸+果味\n\n【国产精酿推荐】\n- 熊猫精酿：性价比\n- 京A：北京老牌\n- 拳击猫：上海标杆\n- 高大师：南京元老\n\n【避坑】\n1. 别一上来就重世涛，劝退\n2. IBU（苦度）看包装，新手<40\n3. 罐装比瓶装好（避光+轻便）\n4. 注意保质期，精酿不像水啤能放\n\n精酿的乐趣在「风味多样性」，别怕踩雷，多试。",
    images: [img("精酿啤酒IPA 酒杯 金黄色 暗调 复古", "landscape_4_3")],
    cover: img("精酿啤酒IPA 酒杯 金黄色 暗调 复古", "landscape_4_3"),
    likes: 9200,
    collects: 5100,
    shares: 760,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [c("c54", 7, "Hazy IPA真香，果汁感绝了", 345, hoursAgo(20))],
  },

  // ============ 影视 ============
  {
    id: "p38",
    author: USERS[5],
    category: "影视",
    tags: ["硬核", "电影", "推荐"],
    title: "10部硬核男人必看电影，每部都值得二刷",
    content:
      "硬核片单，按风格分类。\n\n【战争/军事】\n1. 《黑鹰坠落》- 现代战争片天花板，战术细节教科书\n2. 《狂怒》- 二战坦克战，泥泞中的硬汉\n3. 《孤独的幸存者》- 海豹突击队真实事件，窒息感\n\n【犯罪/黑帮】\n4. 《教父》三部曲 - 男人成长的圣经\n5. 《无间道》- 港片巅峰，卧片的哲学\n6. 《边境杀手》- 缓慢压抑的暴力美学\n\n【动作】\n7. 《疯狂的麦克斯4》- 废土美学，全程高能\n8. 《谍影重重》三部曲 - 实战格斗，特工片标杆\n9. 《疾速追杀》系列 - 纯粹的枪斗术\n\n【西部/史诗】\n10. 《不可饶恕》- 反西部片，老牛仔的黄昏\n\n【补遗】\n- 《老无所依》- 科恩兄弟，命运感\n- 《七武士》- 黑泽明，武士道入门\n- 《大地惊雷》- Coen翻拍，硬派西部\n\n【为什么这些是「硬核男人片」】\n不是血腥暴力，而是讲「男人在面对极端处境时的选择」。\n- 黑鹰坠落：战友之情\n- 教父：责任与代价\n- 谍影重重：身份与自我\n- 不可饶恕：暴力的虚无\n\n好电影不是爽，是让你看完沉默。",
    images: [img("硬核电影 胶片 暗调 复古 老式放映机", "landscape_4_3")],
    cover: img("硬核电影 胶片 暗调 复古 老式放映机", "landscape_4_3"),
    likes: 12400,
    collects: 8800,
    shares: 1600,
    upvotes: 980,
    downvotes: 23,
    ratio: "tall",
    createdAt: hoursAgo(16),
    topic: "硬核片单",
    comments: [
      c("c55", 1, "黑鹰坠落看了5遍，战术细节真的顶", 567, hoursAgo(10)),
      c("c56", 4, "教父3部曲我看了10遍，每次都有新发现", 423, hoursAgo(8)),
    ],
  },
  {
    id: "p39",
    author: USERS[0],
    category: "影视",
    tags: ["动漫", "硬核", "推荐"],
    title: "不是少年漫，5部硬核成人向动漫推荐",
    content:
      "厌倦了热血少年漫？这5部成人向动漫值得看。\n\n1. 《星际牛仔》- 太空爵士，男人的浪漫\n   剧情：赏金猎人+爵士乐+存在主义\n   推荐理由：每集独立，配乐封神，看完怅然若失\n\n2. 《攻壳机动队：Stand Alone Complex》- 赛博哲学\n   剧情：公安九课，探讨灵魂与肉体\n   推荐理由：押井守精神续作，哲学深度堪比论文\n\n3. 《剑风传奇》- 黑暗史诗\n   剧情：佣兵格斯复仇之路\n   推荐理由：黑暗奇幻巅峰，画工震撼，但太黑暗\n\n4. 《怪物》- 心理悬疑\n   剧情：天才外科医生追杀自己救下的怪物\n   推荐理由：浦泽直树封神作，比美剧还美剧\n\n5. 《无限之住人》- 武士血祭\n   剧情：不死武士的赎罪\n   推荐理由：暴力美学，沙村广明画工暴力级别\n\n【补遗】\n- 《混沌武士》- 渡边信一郎，嘻哈武士\n- 《阿瓦隆》- 押井守真人电影，烧脑\n- 《老人Z》- 老龄化讽刺\n\n【共同特征】\n- 不是热血，是冷峻\n- 不是友情，是孤独\n- 不是胜利，是代价\n- 不是答案，是提问\n\n成人向动漫的魅力在于「不留童话」，敢直面人性的复杂。",
    images: [img("硬核动漫 胶片 暗调 复古 赛博朋克", "landscape_4_3")],
    cover: img("硬核动漫 胶片 暗调 复古 赛博朋克", "landscape_4_3"),
    likes: 8600,
    collects: 6200,
    shares: 980,
    ratio: "mid",
    createdAt: daysAgo(1),
    comments: [c("c57", 6, "星际牛仔永远的神，See you space cowboy", 445, hoursAgo(20))],
  },
]

export const POST_MAP: Record<string, Post> = POSTS.reduce(
  (acc, p) => ({ ...acc, [p.id]: p }),
  {} as Record<string, Post>,
)

export function getPost(id: string): Post | undefined {
  return POST_MAP[id]
}

export function getPostsByCategory(category: string): Post[] {
  if (category === "推荐") return POSTS
  return POSTS.filter((p) => p.category === category)
}

export function getPostsByAuthor(userId: string): Post[] {
  return POSTS.filter((p) => p.author.id === userId)
}

export function getPostsByTopic(topicName: string): Post[] {
  return POSTS.filter((p) => p.topic === topicName)
}

export function searchPosts(keyword: string): Post[] {
  const k = keyword.toLowerCase().trim()
  if (!k) return []
  return POSTS.filter(
    (p) =>
      p.title.toLowerCase().includes(k) ||
      p.content.toLowerCase().includes(k) ||
      p.tags.some((t) => t.toLowerCase().includes(k)) ||
      p.author.nickname.toLowerCase().includes(k),
  )
}
