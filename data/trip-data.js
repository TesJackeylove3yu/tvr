// 美东暖冬母女行 · 一站式旅行助手核心数据（2026年12月18日–24日）
// 所有营业时间、票价、日落与交通卡规则均已基于2026年冬季官方公开资料核查；节假日微调仍建议临行前点击官方链接复核。

window.TRIP_DATA = {
  meta: {
    title: "美东暖冬母女行 · 一站式旅行助手",
    subtitle: "Washington DC → Philadelphia → Boston → NYC",
    dateRange: "2026年12月18日（周五）– 12月24日（周四）",
    startDate: "2026-12-18",
    endDate: "2026-12-24",
    travelers: "女儿（持有效大学学生证） + 妈妈",
    paceNote: "舒适稳妥模式 · 单段步行 >15–20 分钟或寒风时段优先地铁/打车 · 每日争取 19:00 前吃饭回酒店",
    lastVerified: "2026-11-29"
  },

  hotels: [
    {
      id: "hotel-dc",
      city: "Washington, DC",
      nights: "12/18（周五）– 12/20（周日）· 2 晚",
      name: "Tempo by Hilton Washington DC Downtown",
      shortName: "Tempo by Hilton DC",
      address: "1776 K Street NW, Washington, DC 20006",
      metro: "Farragut West（蓝/橙/银线）& Farragut North（红线）步行约 2–3 分钟",
      tips: "12/18 约 20:00 抵达 IAD 机场后建议直接 Uber/Lyft 门到门，约 21:15 入住；12/20 早上 06:45 退房赶火车。"
    },
    {
      id: "hotel-phl",
      city: "Philadelphia, PA",
      nights: "12/20（周日）– 12/21（周一）· 1 晚",
      name: "Holiday Inn Express Philadelphia-Midtown",
      shortName: "Holiday Inn Express Midtown",
      address: "1305 Walnut St, Philadelphia, PA 19107",
      metro: "Walnut-Locust 站步行约 1 个街区；至老城区独立宫步行约 15 分钟",
      tips: "12/20 上午 10:30 抵达后先请前台免费寄存行李（不要默认能提前入住）；含免费热早餐自助；12/21 早退房再寄存行李。"
    },
    {
      id: "hotel-bos",
      city: "Boston, MA",
      nights: "12/21（周一）– 12/24（周四）· 3 晚",
      name: "Canopy by Hilton Boston Downtown",
      shortName: "Canopy by Hilton Boston",
      address: "99 Blackstone St, Boston, MA 02109",
      metro: "Haymarket（橙/绿线）步行 2 分钟，近 Faneuil Hall 与 North End",
      tips: "位置极佳，12/21 晚下火车带行李建议直接打车约 8–10 分钟；楼下即 Rose Town 餐厅，步行 2–6 分钟可达老字号生蚝馆与意大利区。"
    }
  ],

  trains: [
    {
      id: "train-dc-phl",
      dayId: "day-3",
      dateLabel: "12月20日（周日）",
      routeCn: "华盛顿特区 → 费城",
      fromName: "Washington Union Station",
      fromCode: "WAS",
      fromAddress: "50 Massachusetts Ave NE, Washington, DC 20002",
      toName: "Philadelphia William H. Gray III 30th Street Station",
      toCode: "PHL",
      toAddress: "2955 Market St, Philadelphia, PA 19104",
      depTime: "08:05",
      arrTime: "10:03",
      duration: "约 1 小时 58 分",
      matchedTrain: "Northeast Regional #120（参考匹配，以电子票为准）",
      arriveStationTarget: "建议 07:15 抵达 Union Station（留足 50 分钟缓冲）",
      boardingTips: "Union Station 建议至少提前 30 分钟到站；Track/Gate 通常发车前 15–30 分钟在电子大屏与 Amtrak App 公布，发车前 3 分钟严格关闭闸口。站内有星巴克与早餐铺可带咖啡上车。"
    },
    {
      id: "train-phl-bos",
      dayId: "day-4",
      dateLabel: "12月21日（周一）",
      routeCn: "费城 → 波士顿",
      fromName: "Philadelphia 30th Street Station",
      fromCode: "PHL",
      fromAddress: "2955 Market St, Philadelphia, PA 19104",
      toName: "Boston South Station",
      toCode: "BOS",
      toAddress: "700 Atlantic Ave, Boston, MA 02110",
      depTime: "12:33",
      arrTime: "18:03",
      duration: "约 5 小时 30 分",
      matchedTrain: "Acela #2256（参考匹配，以电子票实际车次及抵达时间为准）",
      arriveStationTarget: "建议 11:10–11:20 抵达 30th Street Station（留足 70 分钟缓冲）",
      boardingTips: "30th Street Station 候车大厅候车时，站台公布后乘客会较早排队；发车跨越午餐时段，务必在站内买好热三明治/零食和水带上车。抵达 Boston South Station 后带行李直接乘出租车或 Uber/Lyft 回 99 Blackstone St。"
    },
    {
      id: "train-bos-nyc",
      dayId: "day-7",
      dateLabel: "12月24日（周四 · 平安夜）",
      routeCn: "波士顿 → 纽约",
      fromName: "Boston South Station",
      fromCode: "BOS",
      fromAddress: "700 Atlantic Ave, Boston, MA 02110",
      toName: "New York Penn Station / Moynihan Train Hall",
      toCode: "NYP",
      toAddress: "351 W 31st St, New York, NY 10001",
      depTime: "11:40",
      arrTime: "约 16:05",
      duration: "约 4 小时 25 分",
      matchedTrain: "Northeast Regional #173（参考匹配，以电子票为准）",
      arriveStationTarget: "建议 10:10 抵达 South Station（预留 90 分钟平安夜客流缓冲）",
      boardingTips: "平安夜出行旅客较多，建议 09:40 从酒店打车出发，10:10 进站；发车前提前 3 分钟关闸。此段无需在南站纠结餐饮，可将北端买好的暖心糕点和热饮带上车。"
    }
  ],

  days: [
    {
      id: "day-1",
      dayNum: 1,
      date: "2026-12-18",
      dateShort: "12/18",
      weekday: "周五 Fri",
      city: "华盛顿 DC",
      cityEn: "Washington, DC",
      title: "夜抵杜勒斯机场 · 稳妥入住歇脚",
      hotelId: "hotel-dc",
      weather: "夜间约 0–3°C · 风寒偏冷",
      sunset: "16:48（你们晚上抵达）",
      dayHighlight: "不安排任何景点，机场直接打车回酒店，吃口热食早点休息倒精力。",
      planB: {
        title: "☔ 大雪 / 航班晚点 Plan B",
        summary: "若飞机晚点至 21:30 后或遇雨雪，不要再出门找餐馆。",
        steps: [
          "下机提取行李后直接机场 Uber/Lyft 或排队官方机场出租车直奔酒店大堂。",
          "在车上用手机 Uber Eats / DoorDash 提前下单热汤面/粥品/热饮送至酒店前台大堂，入住后直接回房热吃休息。"
        ],
        spots: []
      },
      events: [
        {
          id: "d1-e1",
          time: "20:00",
          endTime: "20:25",
          type: "transport",
          title: "抵达华盛顿杜勒斯国际机场",
          titleEn: "Washington Dulles International Airport (IAD)",
          address: "1 Saarinen Cir, Dulles, VA 20166",
          prevAddress: "",
          transitFromPrev: "航班降落 · 在航站楼提取行李并穿好防风羽绒服",
          travelMode: "driving",
          durationNote: "取行李与穿衣缓冲约 25 分钟",
          details: "IAD 距市区酒店约 26 英里。夜间带母女行李，不建议折腾地铁长途换乘，直接去网约车或出租车乘车区最舒服。",
          ticketBadge: "抵达枢纽",
          ticketUrgency: "neutral",
          ticketInfo: "按照航站楼 Rideshare（Uber/Lyft）或 Taxi 指示牌出大厅"
        },
        {
          id: "d1-e2",
          time: "20:25",
          endTime: "21:15",
          type: "hotel",
          title: "打车直达 DC 酒店办理入住",
          titleEn: "Tempo by Hilton Washington DC Downtown",
          address: "1776 K Street NW, Washington, DC 20006",
          prevAddress: "Washington Dulles International Airport (IAD)",
          transitFromPrev: "🚕 强烈建议 Uber/Lyft（约 $52–68）或出租车（约 $60–80）· 约 35–55 分钟 · 省钱备选为地铁银线直达 Farragut West 约 50 分钟（$2.25–6.75）",
          travelMode: "driving",
          durationNote: "车程约 40–50 分钟 + 入住 15 分钟",
          details: "酒店位于黄金三角 K 街核心，紧邻 Farragut West / North 地铁站。办理入住时可顺便向 Hilton 前台确认房间烧水壶/免费饮用水位置，以及周日早晨 06:45 叫车出门动线。",
          ticketBadge: "连住 2 晚",
          ticketUrgency: "hotel",
          ticketInfo: "常规 Check-in 15:00 后；21:15 抵达直接领房卡上楼"
        },
        {
          id: "d1-e3",
          time: "21:30",
          endTime: "22:15",
          type: "dining",
          mealSlotId: "d1-dinner",
          mealLabel: "12/18 晚间垫饥简餐",
          title: "酒店周边热食简餐 / 外卖送达",
          titleEn: "Late-Evening Warm Bite near 1776 K St NW",
          address: "1850 K St NW, Washington, DC 20006",
          prevAddress: "1776 K Street NW, Washington, DC 20006",
          transitFromPrev: "🚶 步行 2–5 分钟（或累了直接在酒店点外卖）",
          travelMode: "walking",
          durationNote: "吃完约 22:15 回房洗漱，22:30 前休息",
          details: "K 街商务区周五晚 21:00 后很多铺子会收摊。以下备选贴近酒店且适合垫饥；如果飞机略晚可直接点外卖回房吃。",
          recommendations: [
            {
              name: "The Square Food Hall（国际广场美食厅）",
              nameEn: "The Square · 1850 K St NW",
              note: "紧邻酒店步行 2 分钟，常规营业至 22:00，部分摊位会提前收，适合快速买点热食",
              address: "1850 K St NW, Washington, DC 20006"
            },
            {
              name: "Toryumon Japanese House（日本拉面）",
              nameEn: "Toryumon Japanese House · 1901 Pennsylvania Ave NW",
              note: "步行约 5 分钟，有热猪骨拉面与味噌汤，周日晚亦可吃（出发前核实当晚打烊时间）",
              address: "1901 Pennsylvania Ave NW, Washington, DC 20006"
            },
            {
              name: "Old Ebbitt Grill（百年老牌餐厅深夜档）",
              nameEn: "Old Ebbitt Grill · 675 15th St NW",
              note: "打车 4 分钟 / 步行 12 分钟，周五深夜厨房照常营业，吃顿稳妥热美式餐",
              address: "675 15th St NW, Washington, DC 20005"
            }
          ]
        }
      ]
    },

    {
      id: "day-2",
      dayNum: 2,
      date: "2026-12-19",
      dateShort: "12/19",
      weekday: "周六 Sat",
      city: "华盛顿 DC",
      cityEn: "Washington, DC",
      title: "国会山双馆 + 国家美术馆 + 纪念碑日落",
      hotelId: "hotel-dc",
      weather: "晴冷 · 最高约 7–9°C / 最低 -1–1°C",
      sunset: "16:48（林肯纪念堂风大，帽子手套必戴）",
      dayHighlight: "上午抓紧参观须预约的国会大厦与国会图书馆（周六开放），下午进暖和的国家美术馆，日落前打车去林肯纪念堂免去开阔地长距离暴走。",
      planB: {
        title: "☔ 雨雪 / 严寒室内 Plan B",
        summary: "取消下午国家广场的露天长步行，全程以室内博物馆与地下连廊为主：",
        steps: [
          "上午保持 国会大厦 (09:00) → 地下连廊直通 国会图书馆 (11:00)，完全不淋雨吹风。",
          "12:30 在国家美术馆 Cascade Café 吃热汤午餐，随后慢逛国家美术馆东西两馆（暖气足、全程室内）。",
          "15:00 若还想逛，步行 4 分钟进对面的 Smithsonian 美国历史博物馆或自然历史博物馆（均免费免票），17:00 直接门口打车吃拉面回酒店。"
        ],
        spots: [
          {
            name: "美国国家自然历史博物馆",
            nameEn: "Smithsonian National Museum of Natural History",
            address: "10th St. & Constitution Ave. NW, Washington, DC 20560"
          }
        ]
      },
      events: [
        {
          id: "d2-e1",
          time: "08:15",
          endTime: "08:50",
          type: "transport",
          title: "酒店出发前往国会山游客中心",
          titleEn: "Metro to Capitol South / Uber to U.S. Capitol",
          address: "First St NE & East Capitol St NE, Washington, DC 20004",
          prevAddress: "1776 K Street NW, Washington, DC 20006",
          transitFromPrev: "🚇 步行 3 分钟至 Farragut West 乘地铁蓝/橙/银线直达 Capitol South（约 18 分钟，Apple Wallet SmarTrip 刷卡）；或 🚕 Uber 约 14 分钟直达东侧入口",
          travelMode: "transit",
          durationNote: "预留 20 分钟安检排队（禁止带液体、大包与锋利物）",
          details: "请提前在酒店或路口买好小面包/热饮；过安检前需将水杯倒空，馆内有饮水机可接水。"
        },
        {
          id: "d2-e2",
          time: "09:00",
          endTime: "10:30",
          type: "attraction",
          title: "美国国会大厦导览",
          titleEn: "U.S. Capitol Visitor Center",
          address: "First St NE, Washington, DC 20004",
          prevAddress: "1776 K Street NW, Washington, DC 20006",
          transitFromPrev: "🚇 地铁 Capitol South 站出口步行约 6 分钟至东侧游客入口",
          travelMode: "walking",
          durationNote: "历史导览约 60 分钟 + 展厅参观约 30 分钟",
          details: "周六开放 08:30–16:30（导览 08:50–15:20）。需在东侧地下广场下楼梯进安检大厅。极力建议先看宏伟穹顶与雕像厅，随后可询问工作人员经内部地下通道直接走向国会图书馆。",
          ticketBadge: "🔥 急需提前预约 · 免费",
          ticketUrgency: "urgent",
          ticketInfo: "免费导览 · 强烈建议尽早抢 09:00 或 09:20 时段；当日信息台仅有极少量现场票",
          bookingUrl: "https://www.visitthecapitol.gov",
          bookingLabel: "预约 Capitol 免费导览"
        },
        {
          id: "d2-e3",
          time: "11:00",
          endTime: "12:00",
          type: "attraction",
          title: "美国国会图书馆（托马斯·杰斐逊大楼）",
          titleEn: "Library of Congress · Thomas Jefferson Building",
          address: "10 First St SE, Washington, DC 20540",
          prevAddress: "U.S. Capitol Visitor Center, Washington, DC 20004",
          transitFromPrev: "🚶 步行 5 分钟（若地下通道开放可直接室内走过去，暖和省步）",
          travelMode: "walking",
          durationNote: "建议 10:45 到达 First St SE 入口排队安检",
          details: "周六开放 10:00–17:00（16:30 最后入场；周日周一闭馆，今天必须看！）。二楼观景廊俯瞰主阅览室非常震撼。",
          ticketBadge: "🔥 急需立即抢票 · 免费",
          ticketUrgency: "urgent",
          ticketInfo: "免费 Timed-Entry Pass 必约！提前 30 天滚动放票（现已开放 12/19 抢票）；若没抢到，当天 09:00 ET 网上会放少量当日票",
          bookingUrl: "https://www.loc.gov/visit",
          bookingLabel: "抢预约 LOC 免费入场票"
        },
        {
          id: "d2-e4",
          time: "12:20",
          endTime: "13:15",
          type: "dining",
          mealSlotId: "d2-lunch",
          mealLabel: "12/19 国家广场午餐",
          title: "国家美术馆室内暖气午餐",
          titleEn: "Cascade Café / Pavilion Café (National Gallery of Art)",
          address: "6th St & Constitution Ave NW, Washington, DC 20565",
          prevAddress: "Library of Congress Thomas Jefferson Building, Washington, DC",
          transitFromPrev: "🚕 建议打车 Uber（约 5 分钟，$8–11）直达美术馆西馆门口（步行约 18 分钟且正午露天偏长）",
          travelMode: "driving",
          durationNote: "Cascade Café 午餐供应 11:00–15:00",
          details: "国家广场周边常规餐馆很少，就在美术馆内部吃热汤、披萨或热三明治最暖和省腿力，不用多走冤枉路。",
          recommendations: [
            {
              name: "Cascade Café（国家美术馆地下连廊）",
              nameEn: "Cascade Café · NGA Concourse",
              note: "推荐！每日 11:00–15:00 营业，有热汤、意面、烤热菜和咖啡吧，紧邻瀑布墙",
              address: "National Gallery of Art, 6th St & Constitution Ave NW, Washington, DC"
            },
            {
              name: "Pavilion Café（雕塑园玻璃屋餐厅）",
              nameEn: "Pavilion Café · NGA Sculpture Garden",
              note: "每日 10:00–16:00，视野极佳，可边喝热汤边看雕塑园户外溜冰场",
              address: "7th St NW & Constitution Ave NW, Washington, DC 20565"
            }
          ]
        },
        {
          id: "d2-e5",
          time: "13:15",
          endTime: "14:45",
          type: "attraction",
          title: "美国国家美术馆（西馆精华）",
          titleEn: "National Gallery of Art (West Building)",
          address: "Constitution Ave NW & 6th St NW, Washington, DC 20565",
          prevAddress: "Cascade Café, National Gallery of Art",
          transitFromPrev: "🚶 馆内电梯直接上楼，零步行负担",
          travelMode: "walking",
          durationNote: "90 分钟重点逛西馆二楼欧洲名画（达芬奇、莫奈、梵高）",
          details: "每日 10:00–17:00 开放（仅 12/25 与 1/1 闭馆）。全馆免费且**不需要预约门票**，可直接进门安检参观。全美唯一的达芬奇真迹《吉内夫拉·德·本奇》就在西馆。",
          ticketBadge: "🆓 免费免预约",
          ticketUrgency: "free",
          ticketInfo: "所有常设展与常规特展均免费直接入场",
          bookingUrl: "https://www.nga.gov",
          bookingLabel: "查看 NGA 官网展讯"
        },
        {
          id: "d2-e6",
          time: "14:55",
          endTime: "15:50",
          type: "attraction",
          isOptional: true,
          title: "【机动可选】国家航空航天博物馆",
          titleEn: "Smithsonian National Air and Space Museum",
          address: "600 Independence Ave SW, Washington, DC 20560",
          prevAddress: "National Gallery of Art, Washington, DC",
          transitFromPrev: "🚶 穿过国家广场草坪步行约 7 分钟（如风大可跳过此馆，保留体力去纪念碑）",
          travelMode: "walking",
          durationNote: "约 50–60 分钟，须提前抢免费 15:00 入场券",
          details: "每日 10:00–17:30 开放。若没抢到免费门票或妈妈想坐着喝杯咖啡歇脚，可直接在国家美术馆喝完热茶后直接打车前往林肯纪念堂！",
          ticketBadge: "🔥 可选但必须抢票 · 免费",
          ticketUrgency: "urgent",
          ticketInfo: "免费但严格实行分时段预约（最后入场时段约 16:00），请提前在 Smithsonian 官网抢 15:00 票",
          bookingUrl: "https://airandspace.si.edu",
          bookingLabel: "预约航空航天博物馆免费票"
        },
        {
          id: "d2-e7",
          time: "16:00",
          endTime: "16:55",
          type: "attraction",
          title: "华盛顿纪念碑外观 → 倒影池 → 林肯纪念堂日落",
          titleEn: "Washington Monument → Reflecting Pool → Lincoln Memorial",
          address: "2 Lincoln Memorial Cir NW, Washington, DC 20002",
          prevAddress: "Smithsonian National Air and Space Museum, Washington, DC",
          transitFromPrev: "🚕 强烈建议打车 Uber（约 8 分钟，$10–13）先在华盛顿纪念碑旁短拍或直接送到林肯纪念堂西/南侧（若纯步行需 35 分钟寒风，太累妈妈）",
          travelMode: "driving",
          durationNote: "赶在 16:48 日落前后看亮灯与倒影池黄金时刻",
          details: "户外 24 小时开放无需门票。站在林肯纪念堂台阶上向东望去，刚好把倒影池和亮灯的华盛顿纪念碑、国会大厦收进同一张合照！日落后温度骤降，拍完即打车吃饭。",
          ticketBadge: "🆓 24小时免费开放",
          ticketUrgency: "free",
          ticketInfo: "户外地标免票（华盛顿纪念碑只看宏伟外观即可，不必登顶）"
        },
        {
          id: "d2-e8",
          time: "17:15",
          endTime: "18:35",
          type: "dining",
          mealSlotId: "d2-dinner",
          mealLabel: "12/19 暖心热晚餐（近酒店）",
          title: "酒店附近暖汤拉面 / 亚洲热食晚餐",
          titleEn: "Dinner near Tempo by Hilton (Foggy Bottom / Farragut)",
          address: "1901 Pennsylvania Ave NW, Washington, DC 20006",
          prevAddress: "Lincoln Memorial, Washington, DC",
          transitFromPrev: "🚕 从林肯纪念堂打车 Uber 约 7 分钟直达餐厅（步行约 22 分钟且晚间风大，建议直接打车）",
          travelMode: "driving",
          durationNote: "吃完步行 4–5 分钟回酒店，19:00 前安稳休息并打包明早行李",
          details: "优先选择离 1776 K St NW 步行 5 分钟以内的热食，吃完散步回房最轻松。记得今晚把箱子收好，明早 06:45 就要出发去火车站！",
          recommendations: [
            {
              name: "Toryumon Japanese House（猪骨拉面/味噌拉面）",
              nameEn: "Toryumon Japanese House · 1901 Pennsylvania Ave NW",
              note: "距酒店仅 4 分钟步距，热汤面配煎饺非常暖胃，环境舒适适合母女坐下慢吃",
              address: "1901 Pennsylvania Ave NW, Washington, DC 20006"
            },
            {
              name: "Nooshi（亚洲面食/热炒/寿司）",
              nameEn: "Nooshi · 1120 19th St NW",
              note: "距酒店步行 5 分钟，有泰国红咖喱汤面、乌冬面及炒菜，选择丰富",
              address: "1120 19th St NW, Washington, DC 20036"
            },
            {
              name: "Old Ebbitt Grill（百年经典美式）",
              nameEn: "Old Ebbitt Grill · 675 15th St NW",
              note: "想吃波士顿前先试经典蟹饼或牛排浓汤可选这里，近白宫，打车回酒店 4 分钟",
              address: "675 15th St NW, Washington, DC 20005"
            }
          ]
        }
      ]
    },

    {
      id: "day-3",
      dayNum: 3,
      date: "2026-12-20",
      dateShort: "12/20",
      weekday: "周日 Sun",
      city: "费城",
      cityEn: "Philadelphia, PA",
      title: "早班火车赴费城 · 艺术双馆与圣诞集市",
      hotelId: "hotel-phl",
      weather: "晴冷 · 最高约 7–8°C / 最低 -1°C",
      sunset: "16:44（圣诞集市亮灯正好看）",
      dayHighlight: "按「从远往酒店走」原则：下火车先酒店寄存行李，打车直奔最远的 Barnes → 艺术博物馆 → LOVE Park 圣诞集市 → Reading Terminal Market 室内吃晚餐走回酒店。",
      planB: {
        title: "☔ 雨雪天室内 Plan B",
        summary: "本天核心全是室内博物馆与室内大市场，几乎不受雨雪影响：",
        steps: [
          "Barnes Foundation → 费城艺术博物馆 之间由原先步行 10 分钟改为直接打车 3 分钟。",
          "跳过 LOVE Park 露天圣诞集市，15:45 直接打车进全室内恒温的 Reading Terminal Market 边逛边吃热食，吃完打车 4 分钟回酒店。"
        ],
        spots: []
      },
      events: [
        {
          id: "d3-e1",
          time: "06:45",
          endTime: "07:15",
          type: "transport",
          title: "退房打车前往华盛顿联合车站",
          titleEn: "Tempo by Hilton → Washington Union Station",
          address: "50 Massachusetts Ave NE, Washington, DC 20002",
          prevAddress: "1776 K Street NW, Washington, DC 20006",
          transitFromPrev: "🚕 周日早打车 Uber/Lyft 约 15–20 分钟直达 Union Station 正门（建议不拖大箱子挤地铁）",
          travelMode: "driving",
          durationNote: "07:15 到站，预留 50 分钟找站台与买热早餐缓冲",
          details: "初次前往 Union Station 请直接走主大厅找大屏幕。建议提前在手机打开 Amtrak App 并准备好本网页票夹里的二维码。"
        },
        {
          id: "d3-e2",
          time: "08:05",
          endTime: "10:03",
          type: "train",
          trainId: "train-dc-phl",
          title: "Amtrak 火车：华盛顿 → 费城",
          titleEn: "Amtrak WAS 08:05 → PHL 10:03",
          address: "2955 Market St, Philadelphia, PA 19104",
          prevAddress: "Washington Union Station, Washington, DC",
          transitFromPrev: "🚆 Amtrak 列车直达费城 30th Street Station（约 1 小时 58 分）",
          travelMode: "transit",
          durationNote: "发车前 3 分钟严格停止检票",
          details: "点击下方可直接查看你的本地车票或跳转 Amtrak 官网查订单与正晚点。"
        },
        {
          id: "d3-e3",
          time: "10:15",
          endTime: "10:45",
          type: "hotel",
          title: "打车去费城酒店免费寄存行李",
          titleEn: "Holiday Inn Express Philadelphia-Midtown",
          address: "1305 Walnut St, Philadelphia, PA 19107",
          prevAddress: "30th Street Station, Philadelphia, PA 19104",
          transitFromPrev: "🚕 出 30th St 车站直接打车约 10–12 分钟到酒店（$10–14）",
          travelMode: "driving",
          durationNote: "询问能否提前入住；通常 15:00 后拿房，先寄存行李轻装出门",
          details: "不要默认 10:30 能提前入住！把大箱子寄存在前台拿好行李牌即可轻装去艺术馆。"
        },
        {
          id: "d3-e4",
          time: "11:10",
          endTime: "12:50",
          type: "attraction",
          title: "巴恩斯基金会美术馆",
          titleEn: "Barnes Foundation",
          address: "2025 Benjamin Franklin Pkwy, Philadelphia, PA 19130",
          prevAddress: "1305 Walnut St, Philadelphia, PA 19107",
          transitFromPrev: "🚕 从酒店打车约 8 分钟直达（步行需 26 分钟太远太冷，直接打车）",
          travelMode: "driving",
          durationNote: "周日 11:00 开门即入场，逛约 100 分钟精品收藏",
          details: "周日开放 11:00–17:00。塞尚、雷诺阿、马蒂斯、毕加索真迹极其密集，展厅紧凑温馨，妈妈逛起来不累！",
          ticketBadge: "🎟️ 大学生凭证仅 $5 · 建议预购",
          ticketUrgency: "recommended",
          ticketInfo: "成人 $30 / 持有效大学学生证仅 $5！学生票若官网无选项可致电 +1 (215) 278-7000 预订或询问现场政策（务必随身带学生证）",
          bookingUrl: "https://www.barnesfoundation.org/plan-your-visit",
          bookingLabel: "查看 Barnes 购票与预约"
        },
        {
          id: "d3-e5",
          time: "13:05",
          endTime: "15:30",
          type: "attraction",
          title: "费城艺术博物馆（洛奇台阶）",
          titleEn: "Philadelphia Museum of Art",
          address: "2600 Benjamin Franklin Pkwy, Philadelphia, PA 19130",
          prevAddress: "Barnes Foundation, Philadelphia, PA",
          transitFromPrev: "🚶 沿本杰明·富兰克林大道平路步行约 10 分钟（风大可直接打车 3 分钟）",
          travelMode: "walking",
          durationNote: "可在馆内 Stir / Café 先用简餐甜点休息后再看重点展厅",
          details: "周日开放 10:00–17:00。先在东门外洛奇台阶拍照，再从无障碍或西门入内看中世纪教堂大厅、梵高《向日葵》与亚洲馆。",
          ticketBadge: "🎟️ 学生票 $14 · 推荐官网买",
          ticketUrgency: "recommended",
          ticketInfo: "成人 $30 / 持有效学生证 $14（入场需出示学生证）",
          bookingUrl: "https://philamuseum.org",
          bookingLabel: "预订费城艺术博物馆门票"
        },
        {
          id: "d3-e6",
          time: "15:45",
          endTime: "16:30",
          type: "attraction",
          title: "LOVE Park 雕塑 & 费城圣诞集市",
          titleEn: "LOVE Park & Christmas Village in Philadelphia",
          address: "1500 Arch St, Philadelphia, PA 19102",
          prevAddress: "Philadelphia Museum of Art, Philadelphia, PA",
          transitFromPrev: "🚕 打车 Uber 约 8 分钟返回市中心（步行需 28 分钟太长，不走）",
          travelMode: "driving",
          durationNote: "刚好赶上 16:44 日落前后亮灯，圣诞木屋摊位极具氛围",
          details: "大好消息：LOVE Park 与对面的 City Hall 广场在 2026 年至 12/27 期间正举办德国风情「Christmas Village 费城圣诞集市」，周日营业 12:00–20:00！喝杯热苹果酒或热可可打个卡，非常梦幻。",
          ticketBadge: "🎄 圣诞限定 · 免费逛",
          ticketUrgency: "free",
          ticketInfo: "集市与 LOVE 雕塑广场免费进入，小吃按摊位现买",
          bookingUrl: "https://www.philachristmas.com",
          bookingLabel: "查看 2026 圣诞集市详情"
        },
        {
          id: "d3-e7",
          time: "16:40",
          endTime: "17:45",
          type: "dining",
          mealSlotId: "d3-dinner",
          mealLabel: "12/20 瑞丁市场早晚餐",
          title: "瑞丁车站市场 Reading Terminal Market",
          titleEn: "Reading Terminal Market",
          address: "1136 Arch St, Philadelphia, PA 19107",
          prevAddress: "LOVE Park, 1500 Arch St, Philadelphia, PA",
          transitFromPrev: "🚶 沿着 Arch St 步行约 7–8 分钟即达室内大市场",
          travelMode: "walking",
          durationNote: "周日 18:00 关门！建议 17:30 前点完餐落座",
          details: "全美最著名室内美食市场，暖气足、选择极其丰富！重要核实提示：宾州阿米什（PA Dutch）传统摊位周日全天休息，但芝士牛肉三明治、海鲜蛤蜊浓汤、中餐热炒、亚洲面点与甜品大多周日营业至 17:30–18:00。",
          recommendations: [
            {
              name: "Molly Malloy's（市场内坐席餐吧 · 海鲜汤/汉堡）",
              nameEn: "Molly Malloy's · Inside Reading Terminal",
              note: "市场中心少有的独立暖和餐桌区，适合母女坐下安稳吃顿热餐",
              address: "Reading Terminal Market, 51 N 12th St, Philadelphia, PA"
            },
            {
              name: "Sang Kee Peking Duck（生记北京烤鸭/热汤面）",
              nameEn: "Sang Kee Peking Duck · Reading Terminal",
              note: "市场内人气极高的中式烧腊摊位，有叉烧饭、馄饨汤面暖胃（留意周日收摊时间）",
              address: "Reading Terminal Market, 1136 Arch St, Philadelphia, PA"
            },
            {
              name: "Carmen's / DiNic's（费城招牌热三明治）",
              nameEn: "Carmen's Famous Italian Hoagies & Cheesesteaks",
              note: "想尝一口地道热腾腾的 Philly Cheesesteak 可以顺手买一份分着吃",
              address: "Reading Terminal Market, 1136 Arch St, Philadelphia, PA"
            }
          ]
        },
        {
          id: "d3-e8",
          time: "17:55",
          endTime: "18:20",
          type: "hotel",
          title: "散步回酒店取行李办理正式入住",
          titleEn: "Holiday Inn Express Philadelphia-Midtown",
          address: "1305 Walnut St, Philadelphia, PA 19107",
          prevAddress: "Reading Terminal Market, 1136 Arch St, Philadelphia, PA",
          transitFromPrev: "🚶 步行约 10 分钟平路回酒店（若拿重物可打车 4 分钟）",
          travelMode: "walking",
          durationNote: "18:30 前安稳回房间休息",
          details: "领取早上寄存的行李上楼休息。周日早起赶火车辛苦了，今晚泡个热水澡早点睡。"
        }
      ]
    },

    {
      id: "day-4",
      dayNum: 4,
      date: "2026-12-21",
      dateShort: "12/21",
      weekday: "周一 Mon",
      city: "费城 → 波士顿",
      cityEn: "Philadelphia → Boston",
      title: "独立宫 + 自由钟 → 乘火车前往波士顿",
      hotelId: "hotel-bos",
      weather: "波士顿晚间偏冷 · 约 -2–1°C",
      sunset: "波士顿日落约 16:15（到达时天已黑）",
      dayHighlight: "早上酒店吃完免费热早餐退房存包，打卡独立宫与自由钟后回酒店拿行李，预留充裕时间去 30th St 车站乘火车去波士顿！",
      planB: {
        title: "☔ 下雨 / 寒风 Plan B",
        summary: "缩短户外排队时间：",
        steps: [
          "取消往返步行：酒店寄存行李后直接 Uber 5 分钟到 5th & Chestnut St，看完独立宫和自由钟直接打车回酒店拿箱子。",
          "如遇大雨导致独立宫 Open House 排队过长，可先入自由钟中心（全室内排安检较快）或在独立游客中心参观展馆，随后提前前往 30th Street Station 宏伟候车厅喝热咖啡休息。"
        ],
        spots: []
      },
      events: [
        {
          id: "d4-e1",
          time: "07:30",
          endTime: "08:20",
          type: "hotel",
          title: "酒店热早餐、退房并寄存行李",
          titleEn: "Holiday Inn Express Philadelphia-Midtown",
          address: "1305 Walnut St, Philadelphia, PA 19107",
          prevAddress: "",
          transitFromPrev: "🏨 Holiday Inn Express 通常含免费热早餐自助，吃饱暖和再出门",
          travelMode: "walking",
          durationNote: "08:25 轻装出发",
          details: "切记带好随身证件（尤其护照与学生证放在随身包里），大箱子暂存前台。"
        },
        {
          id: "d4-e2",
          time: "08:45",
          endTime: "09:45",
          type: "attraction",
          title: "独立宫（上午 Open House 免票时段）",
          titleEn: "Independence Hall",
          address: "520 Chestnut St, Philadelphia, PA 19106",
          prevAddress: "1305 Walnut St, Philadelphia, PA 19107",
          transitFromPrev: "🚶 沿 Walnut / Chestnut St 步行约 15 分钟（天冷可直接 Uber 5 分钟省腿力）",
          travelMode: "walking",
          durationNote: "08:45 抵达 5th St 南侧安检口排队，09:00 开门入场",
          details: "根据 NPS 官方冬季常规规则，每日 09:00–10:30 为自助免票 Open House 时段，一楼签署《独立宣言》会议室免费参观；10:40 后才需 Recreation.gov $1 导览票。**出发前两天请点下方 NPS 官网再核实 12/21 当天是否仍为 09:00 Open House。**",
          ticketBadge: "⚠️ 核实 9:00–10:30 免票时段",
          ticketUrgency: "recommended",
          ticketInfo: "09:00–10:30 免票先到先入；若当日改为全天预约制，需在 Recreation.gov 花 $1 手续费抢上午票（前一天 17:00 会放次日票）",
          bookingUrl: "https://www.nps.gov/inde",
          bookingLabel: "核实 NPS 独立宫开放规则"
        },
        {
          id: "d4-e3",
          time: "09:45",
          endTime: "10:25",
          type: "attraction",
          title: "自由钟中心",
          titleEn: "Liberty Bell Center",
          address: "526 Market St, Philadelphia, PA 19106",
          prevAddress: "Independence Hall, 520 Chestnut St, Philadelphia, PA",
          transitFromPrev: "🚶 穿过广场步行仅 2 分钟",
          travelMode: "walking",
          durationNote: "约 30–40 分钟（含安检）",
          details: "每日 09:00–17:00 开放，完全免费免预约。可透过玻璃窗与后面百年独立宫背景同框合拍自由钟。",
          ticketBadge: "🆓 免费免票",
          ticketUrgency: "free",
          ticketInfo: "免票排队过安检入内（10:25 务必准时撤离！）"
        },
        {
          id: "d4-e4",
          time: "10:30",
          endTime: "11:15",
          type: "transport",
          title: "回酒店取行李 → 打车前往 30th St 火车站",
          titleEn: "Hotel Luggage Pickup → Philadelphia 30th Street Station",
          address: "2955 Market St, Philadelphia, PA 19104",
          prevAddress: "1305 Walnut St, Philadelphia, PA 19107",
          transitFromPrev: "🚶 步行回酒店（或打车 6 分钟），取箱后立即 🚕 Uber/Taxi 10–15 分钟去车站",
          travelMode: "driving",
          durationNote: "目标 11:10–11:20 抵达车站（留足 70+ 分钟缓冲）",
          details: "进站后利用充裕时间去 30th Street Station 美食区提前打包好热三明治、沙拉、水果与热水，准备在 5.5 小时的列车上慢慢享用。"
        },
        {
          id: "d4-e5",
          time: "12:33",
          endTime: "18:03",
          type: "train",
          trainId: "train-phl-bos",
          title: "Amtrak 火车：费城 → 波士顿南站",
          titleEn: "Amtrak PHL 12:33 → BOS 18:03",
          address: "700 Atlantic Ave, Boston, MA 02110",
          prevAddress: "30th Street Station, Philadelphia, PA 19104",
          transitFromPrev: "🚆 Amtrak 长途东北走廊直达波士顿南站（约 5 小时 30 分）",
          travelMode: "transit",
          durationNote: "沿途横跨新泽西、纽约州、康涅狄格州沿海风景，可小睡休息",
          details: "点击查看本地电子车票、复制预订号跳转 Amtrak 查票或查实时晚点状态。"
        },
        {
          id: "d4-e6",
          time: "18:10",
          endTime: "18:35",
          type: "hotel",
          title: "出站直接打车回波士顿酒店入住",
          titleEn: "Canopy by Hilton Boston Downtown",
          address: "99 Blackstone St, Boston, MA 02109",
          prevAddress: "Boston South Station, 700 Atlantic Ave, Boston, MA",
          transitFromPrev: "🚕 携带行李强烈建议直接出站打车/Uber（约 1 英里，8–10 分钟直达酒店门口，$10–15）",
          travelMode: "driving",
          durationNote: "18:35 前放好行李，接下来连续 3 晚都住这里不用换酒店！",
          details: "酒店地理位置极其方便，正对罗斯肯尼迪绿道，紧邻法尼尔厅市场和意大利区（North End）。"
        },
        {
          id: "d4-e7",
          time: "18:45",
          endTime: "19:45",
          type: "dining",
          mealSlotId: "d4-dinner",
          mealLabel: "12/21 抵达波士顿首顿热晚餐",
          title: "酒店楼下/步行 2 分钟暖胃海鲜或热意面",
          titleEn: "Cozy Dinner Steps from 99 Blackstone St",
          address: "41 Union St, Boston, MA 02108",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "🚶 出酒店大门步行 1–5 分钟即达，不吹大风不走远",
          travelMode: "walking",
          durationNote: "坐下吃一顿热气腾腾的晚餐，吃完早点回房休息",
          details: "刚坐完 5 个半小时火车，优先选择步行 3 分钟以内的热食，避免再折腾坐车。",
          recommendations: [
            {
              name: "Union Oyster House（美国最古老酒馆 · 蛤蜊浓汤）",
              nameEn: "Union Oyster House · 41 Union St",
              note: "距酒店步行仅 2 分钟！必点一碗滚烫浓郁的 New England Clam Chowder 暖身",
              address: "41 Union St, Boston, MA 02108"
            },
            {
              name: "Rose Town Kitchen & Bar（酒店一楼餐厅）",
              nameEn: "Rose Town Kitchen & Bar · 99 Blackstone St",
              note: "就在酒店内部一楼，完全不用出大门吹风，适合特别累时就近吃饭",
              address: "99 Blackstone St, Boston, MA 02109"
            },
            {
              name: "Carmelina's（North End 人气意大利餐）",
              nameEn: "Carmelina's · 289 Hanover St",
              note: "步行约 6 分钟，热腾腾的手工意面与海鲜炖菜，若要吃建议提前网上订座",
              address: "289 Hanover St, Boston, MA 02113"
            }
          ]
        }
      ]
    },

    {
      id: "day-5",
      dayNum: 5,
      date: "2026-12-22",
      dateShort: "12/22",
      weekday: "周二 Tue",
      city: "剑桥 Cambridge",
      cityEn: "Cambridge (Harvard + MIT)",
      title: "哈佛百年学府 + 哈佛艺术博物馆 + MIT 校园与博物馆",
      hotelId: "hotel-bos",
      weather: "寒冷有风 · 最高约 4–6°C / 最低 -3°C",
      sunset: "16:15（太阳落山很早，MIT 校园建筑照尽量 16:00 前拍好）",
      dayHighlight: "上午哈佛庭院与全免哈佛艺术博物馆，中午在哈佛广场吃碗热汤面，下午乘地铁红线 2 站直达 MIT 博物馆与建筑群。",
      planB: {
        title: "☔ 雨雪 / 强风室内 Plan B",
        summary: "靠红线地铁 + MIT 室内“无限走廊”无缝保暖：",
        steps: [
          "早上去哈佛直接酒店打 Uber 到 Harvard Art Museums 门口避风（15 分钟车程），只在庭院屋檐下快速留影。",
          "在哈佛广场热食馆吃完午餐，直接进 Harvard 地铁红线地下站坐 2 站到 Kendall/MIT 出站 2 分钟进 MIT Museum 室内。",
          "逛完 MIT Museum 可走 MIT 著名室内连廊「Infinite Corridor（无限走廊）」体验学府穿行，省去吹风。"
        ],
        spots: []
      },
      events: [
        {
          id: "d5-e1",
          time: "08:45",
          endTime: "09:20",
          type: "transport",
          title: "酒店出发前往哈佛庭院",
          titleEn: "99 Blackstone St → Harvard Yard",
          address: "Harvard Yard, Cambridge, MA 02138",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "🚕 推荐直接酒店打 Uber/Lyft 过河（约 16–20 分钟直达 Harvard Sq，免去换乘地铁折腾）；地铁备选：步行去 Park St 换红线至 Harvard",
          travelMode: "driving",
          durationNote: "周二早高峰略留几分钟交通缓冲",
          details: "早上刚出发精力最好，直接打车送到哈佛庭院入口既暖和又省力。"
        },
        {
          id: "d5-e2",
          time: "09:20",
          endTime: "10:00",
          type: "attraction",
          title: "哈佛庭院漫步打卡",
          titleEn: "Harvard Yard (John Harvard Statue & Widener Library)",
          address: "Massachusetts Ave, Cambridge, MA 02138",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "🚶 庭院内部平地漫步 40 分钟",
          travelMode: "walking",
          durationNote: "趁 10:00 博物馆开门前在红砖校园拍照",
          details: "依次打卡约翰·哈佛雕像、怀德纳图书馆宏伟台阶（Widener Library）和纪念教堂，注意别走偏太远，10:00 准时进暖和的博物馆。",
          ticketBadge: "🆓 户外免费参观",
          ticketUrgency: "free",
          ticketInfo: "校园公共户外区域免费进入，室内教学楼与图书馆通常需学生卡刷卡"
        },
        {
          id: "d5-e3",
          time: "10:00",
          endTime: "12:00",
          type: "attraction",
          title: "哈佛艺术博物馆",
          titleEn: "Harvard Art Museums",
          address: "32 Quincy St, Cambridge, MA 02138",
          prevAddress: "Harvard Yard, Cambridge, MA 02138",
          transitFromPrev: "🚶 从 Widener 图书馆东侧门走出即到，步行约 3 分钟",
          travelMode: "walking",
          durationNote: "玻璃挑空中庭非常温暖明亮，馆藏极丰",
          details: "周二至周日 10:00–17:00 开放（周一闭馆，今天正好开放！）。**目前面向所有公众 100% 免费**，不用提前买票，进门前台登记即可，涵盖莫奈、梵高、中国古玉铜器及敦煌壁画珍品。",
          ticketBadge: "🆓 全民免费 · 无需购票",
          ticketUrgency: "free",
          ticketInfo: "100% 免费入场；临行前点击官网确认 12 月节日无临时闭馆即可",
          bookingUrl: "https://harvardartmuseums.org",
          bookingLabel: "查看 Harvard Art Museums 官网"
        },
        {
          id: "d5-e4",
          time: "12:05",
          endTime: "13:15",
          type: "dining",
          mealSlotId: "d5-lunch",
          mealLabel: "12/22 哈佛广场暖胃午餐",
          title: "哈佛广场热食中餐 / 汤面午餐",
          titleEn: "Harvard Square Lunch",
          address: "1105 Massachusetts Ave, Cambridge, MA 02138",
          prevAddress: "Harvard Art Museums, 32 Quincy St, Cambridge, MA",
          transitFromPrev: "🚶 出博物馆步行 4–6 分钟直达麻省大道餐饮区",
          travelMode: "walking",
          durationNote: "哈佛附近中国留学生多，热汤面与中餐水准极高，吃饱驱寒",
          details: "可以在下方推荐中选择，或昨晚在手机/电脑上自己再调研并修改成想去的餐厅。",
          recommendations: [
            {
              name: "Chef Zhang Cuisine & Bar（老张湘菜/红烧牛肉面）",
              nameEn: "Chef Zhang · 1105 Massachusetts Ave",
              note: "步行 5 分钟，现炖牛肉汤面与家常热菜很适合妈妈口味（可点不辣汤面）",
              address: "1105 Massachusetts Ave, Cambridge, MA 02138"
            },
            {
              name: "Hong Kong Restaurant（老牌香港餐厅 · 馄饨面）",
              nameEn: "Hong Kong Restaurant · 1238 Massachusetts Ave",
              note: "1954 年起在哈佛广场的老店，步行 4 分钟，热馄饨汤面、酸辣汤都很家常",
              address: "1238 Massachusetts Ave, Cambridge, MA 02138"
            },
            {
              name: "Too Hot / Dumpling House（川滇热食或小笼包）",
              nameEn: "Too Hot (18 Eliot St) / Dumpling House (950 Mass Ave)",
              note: "喜欢麻辣米线或北方热饺子汤包的绝佳选择",
              address: "18 Eliot St, Cambridge, MA 02138"
            }
          ]
        },
        {
          id: "d5-e5",
          time: "13:15",
          endTime: "13:30",
          type: "transport",
          title: "地铁红线：哈佛 → 麻省理工（Kendall/MIT）",
          titleEn: "MBTA Red Line: Harvard → Kendall/MIT",
          address: "314 Main St, Cambridge, MA 02142",
          prevAddress: "Harvard Square, Cambridge, MA 02138",
          transitFromPrev: "🚇 从 Harvard 站乘红线往 Ashmont/Braintree 方向仅坐 2 站到 Kendall/MIT（约 7 分钟，直接闸机刷 Apple Pay/信用卡）",
          travelMode: "transit",
          durationNote: "出站步行仅 2 分钟即到新址 MIT 博物馆，效率极高",
          details: "MBTA 已支持直接用带芯片非接触信用卡或 Apple Pay 拍闸机进站！"
        },
        {
          id: "d5-e6",
          time: "13:30",
          endTime: "15:15",
          type: "attraction",
          title: "麻省理工博物馆",
          titleEn: "MIT Museum",
          address: "314 Main St, Cambridge, MA 02142",
          prevAddress: "Kendall/MIT Station, Cambridge, MA",
          transitFromPrev: "🚶 出地铁站步行 2 分钟即达",
          travelMode: "walking",
          durationNote: "每日 10:00–17:00（16:30 最后入场），互动科技展极具趣味",
          details: "搬到 Kendall 广场新馆后空间非常现代好逛！AI、机器人、海洋工程与全息摄影展连妈妈都会觉得有趣。",
          ticketBadge: "🎟️ 学生票 $10 · 建议官网购票",
          ticketUrgency: "recommended",
          ticketInfo: "成人 $20 / 65+长者 $15 / 持有效大学学生证仅 $10（务必带上学生证）",
          bookingUrl: "https://mitmuseum.mit.edu",
          bookingLabel: "前往 MIT Museum 官网购票"
        },
        {
          id: "d5-e7",
          time: "15:15",
          endTime: "16:15",
          type: "attraction",
          title: "MIT 大穹顶 → Killian Court → Stata Center",
          titleEn: "MIT Great Dome · Killian Court · Stata Center",
          address: "32 Vassar St, Cambridge, MA 02139",
          prevAddress: "MIT Museum, 314 Main St, Cambridge, MA",
          transitFromPrev: "🚶 校园内步行串联约 8–10 分钟，赶在 16:15 日落前拍完",
          travelMode: "walking",
          durationNote: "先看经典绿草坪大穹顶，再看盖里设计的奇幻倾斜楼 Stata Center",
          details: "沿途如果觉得冷，可从 Bldg 10 / Infinite Corridor 室内穿行一下感受 MIT 校园氛围。",
          ticketBadge: "🆓 户外打卡免费",
          ticketUrgency: "free",
          ticketInfo: "校园建筑外观与公共中庭免费开放"
        },
        {
          id: "d5-e8",
          time: "16:15",
          endTime: "17:00",
          type: "attraction",
          isOptional: true,
          title: "【机动可选】MIT List 视觉艺术中心",
          titleEn: "MIT List Visual Arts Center (Bldg E15)",
          address: "20 Ames St, Cambridge, MA 02139",
          prevAddress: "Stata Center, 32 Vassar St, Cambridge, MA",
          transitFromPrev: "🚶 步行回 Ames St 约 6 分钟（若天黑疲惫可略过，直接找馆子吃晚饭）",
          travelMode: "walking",
          durationNote: "周二常规开放 12:00–18:00 免费",
          details: "官网显示 2026 圣诞闭馆日为 12/24–25 及 12/31–1/1，12/22 周二常规开放但仍建议临行看一眼官网最新布展通知。",
          ticketBadge: "🆓 免费可选",
          ticketUrgency: "free",
          ticketInfo: "免费入场，小巧当代艺术展廊（约 30 分钟即可逛完）",
          bookingUrl: "https://listart.mit.edu",
          bookingLabel: "核实 MIT List 展览状态"
        },
        {
          id: "d5-e9",
          time: "17:15",
          endTime: "18:45",
          type: "dining",
          mealSlotId: "d5-dinner",
          mealLabel: "12/22 波士顿/剑桥热晚餐",
          title: "剑桥热食或回波士顿酒店旁/中国城吃热餐",
          titleEn: "Warm Dinner (Kendall Sq / Chinatown / North End)",
          address: "99 Blackstone St, Boston, MA 02109",
          prevAddress: "MIT Campus, Cambridge, MA 02139",
          transitFromPrev: "🚕 打车跨河回波士顿中国城或酒店附近仅约 12–15 分钟（或地铁红线 3 站到 Park St / Downtown Crossing）",
          travelMode: "driving",
          durationNote: "19:00 前后安稳回到 Canopy 酒店休息",
          details: "逛完一天的学术博物馆后天已黑，早点吃口热面/热菜回酒店最舒服。",
          recommendations: [
            {
              name: "波士顿唐人街热汤面/火锅（如红线至 Downtown Crossing 旁）",
              nameEn: "Boston Chinatown (Beach St / Tyler St)",
              note: "从 Kendall 坐红线 3 站或打车 12 分钟即达中国城，满街中餐热汤面、粤菜点心、砂锅任选",
              address: "Beach St & Harrison Ave, Boston, MA 02111"
            },
            {
              name: "Daily Catch（North End 小店热意面海鲜）",
              nameEn: "The Daily Catch · 323 Hanover St, Boston",
              note: "回酒店旁步行 5 分钟，经典墨鱼面与蒜香蛤蜊意面热腾腾很香（现金为主或现场确认）",
              address: "323 Hanover St, Boston, MA 02113"
            },
            {
              name: "Tatte Bakery & Café（Kendall Sq 分店热餐）",
              nameEn: "Tatte Bakery · 318 Third St, Cambridge",
              note: "就在 MIT 旁步行 3 分钟，想就近喝碗番茄烤芝士热汤或热早餐盘非常温馨",
              address: "318 Third St, Cambridge, MA 02142"
            }
          ]
        }
      ]
    },

    {
      id: "day-6",
      dayNum: 6,
      date: "2026-12-23",
      dateShort: "12/23",
      weekday: "周三 Wed",
      city: "波士顿市区",
      cityEn: "Boston Back Bay · Beacon Hill · Freedom Trail",
      title: "最美图书馆 + 红砖街区 + 自由之路经典中段",
      hotelId: "hotel-bos",
      weather: "晴冷微风 · 最高约 4–6°C / 最低 -3°C",
      sunset: "16:15（上午先户外、14:00 后走紧凑历史建筑群，不强行去河北岸 Bunker Hill）",
      dayHighlight: "上午从最远端 Copley 图书馆一路向酒店方向顺游 Back Bay、Beacon Hill；下午集中在 16:15 日落及 17:00 闭馆前完成自由之路核心室内点，最后顺路回到酒店旁的 Quincy Market！",
      planB: {
        title: "☔ 雨雪 / 冻滑路面 Plan B",
        summary: "Beacon Hill 鹅卵石下雪易滑，遇恶劣天气优先保住宏伟室内地标：",
        steps: [
          "多留时间给超暖和的 波士顿公共图书馆（可在庭院旁 Map Room 喝早茶）。",
          "打车略过 Newbury St 和滑石小巷，直接去 麻省议会大厦（周三室内开放参观）→ 打车到 Old State House 室内展馆 → 钻进全室内的 Quincy Market / Faneuil Hall 逛圣诞集市并吃蛤蜊浓汤。"
        ],
        spots: []
      },
      events: [
        {
          id: "d6-e1",
          time: "08:35",
          endTime: "09:00",
          type: "transport",
          title: "酒店乘绿线地铁或打车至 Copley Square",
          titleEn: "Canopy Hotel → Copley Square",
          address: "700 Boylston St, Boston, MA 02116",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "🚇 酒店旁 Haymarket 站乘绿线直达 Copley 站（约 15 分钟，刷 Apple Pay）；或 🚕 打车约 12–15 分钟",
          travelMode: "transit",
          durationNote: "09:00 图书馆开门即到",
          details: "今天依然严格按照「从最远端逐步往酒店方向走」设计，越走离酒店越近，体力消耗递减。"
        },
        {
          id: "d6-e2",
          time: "09:00",
          endTime: "10:00",
          type: "attraction",
          title: "波士顿公共图书馆（Bates Hall & 中庭）",
          titleEn: "Boston Public Library (Central Library at Copley)",
          address: "700 Boylston St, Boston, MA 02116",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "🚶 出 Copley 地铁站正对面即达",
          travelMode: "walking",
          durationNote: "周三常规开放 09:00–20:00，建议临行核实节日微调",
          details: "必看古典老馆 McKim Building！二楼绿台灯拱顶的 Bates Hall 阅览室与中庭回廊美如欧洲宫殿，免费进入参观。",
          ticketBadge: "🆓 免费参观",
          ticketUrgency: "free",
          ticketInfo: "免费对外开放（12 月下旬节日调整请行前看一眼官网）",
          bookingUrl: "https://www.bpl.org",
          bookingLabel: "核实 BPL 节假日开放时间"
        },
        {
          id: "d6-e3",
          time: "10:00",
          endTime: "11:15",
          type: "attraction",
          title: "三一教堂外观 → Newbury Street 漫步",
          titleEn: "Trinity Church · Copley Square · Newbury Street",
          address: "206 Clarendon St, Boston, MA 02116",
          prevAddress: "Boston Public Library, 700 Boylston St, Boston, MA",
          transitFromPrev: "🚶 过马路即到三一教堂，拐个弯即进入 Newbury St 精品街（总步距约 10 分钟平路）",
          travelMode: "walking",
          durationNote: "Newbury St 有圣诞橱窗和热咖啡馆，走累了可随时进店暖手",
          details: "先拍三一教堂与约翰·汉考克玻璃大厦同框的经典角度，再到红砖维多利亚老房林立的 Newbury St 逛半小时。",
          ticketBadge: "🆓 街区漫步",
          ticketUrgency: "free",
          ticketInfo: "街景与教堂外观免费拍照"
        },
        {
          id: "d6-e4",
          time: "11:30",
          endTime: "12:15",
          type: "attraction",
          title: "公共花园 → Beacon Hill → Acorn Street",
          titleEn: "Public Garden → Beacon Hill & Acorn Street",
          address: "Acorn St, Boston, MA 02108",
          prevAddress: "Newbury St & Arlington St, Boston, MA",
          transitFromPrev: "🚶 穿过 Public Garden 步行约 15 分钟到达（若冷可直接 Uber 5 分钟送到 Charles St）",
          travelMode: "walking",
          durationNote: "12 月树上会有圣诞灯串；鹅卵石路略滑请慢走",
          details: "全美最上镜的维多利亚红砖老街区与网红窄巷 Acorn Street。拍照留影约 20 分钟后即下山找热饭。",
          ticketBadge: "🆓 经典街区",
          ticketUrgency: "free",
          ticketInfo: "注意穿防滑鞋底，尊重居民私宅台阶"
        },
        {
          id: "d6-e5",
          time: "12:15",
          endTime: "13:15",
          type: "dining",
          mealSlotId: "d6-lunch",
          mealLabel: "12/23 Beacon Hill / Back Bay 午餐",
          title: "Beacon Hill 暖汤午餐",
          titleEn: "Charles St / Back Bay Cozy Lunch",
          address: "70 Charles St, Boston, MA 02114",
          prevAddress: "Acorn St, Boston, MA 02108",
          transitFromPrev: "🚶 下坡步行 2 分钟即达 Charles St 餐饮街",
          travelMode: "walking",
          durationNote: "趁中午在室内暖和吃饭休息 1 小时，补充下午走自由之路的体力",
          details: "Charles St 上咖啡馆和热食小店特别集中，方便快捷。",
          recommendations: [
            {
              name: "Tatte Bakery & Café（Beacon Hill 分店）",
              nameEn: "Tatte Bakery · 70 Charles St",
              note: "超人气阳光玻璃窗咖啡馆，推荐热番茄汤、北非蛋 Shakshuka 与热拿铁",
              address: "70 Charles St, Boston, MA 02114"
            },
            {
              name: "The Paramount（Charles St 经典老店）",
              nameEn: "The Paramount · 44 Charles St",
              note: "当地社区热食老馆，热汤、暖意三明治与早午餐份量足",
              address: "44 Charles St, Boston, MA 02114"
            },
            {
              name: "Legal Sea Foods / Luke's Lobster（若上午在 Back Bay 先吃）",
              nameEn: "Luke's Lobster Back Bay · 75 Exeter St",
              note: "如果想上午逛完 Newbury 就在 Back Bay 吃热蛤蜊浓汤与龙虾卷也可灵活调整顺序",
              address: "75 Exeter St, Boston, MA 02116"
            }
          ]
        },
        {
          id: "d6-e6",
          time: "13:15",
          endTime: "14:00",
          type: "attraction",
          title: "麻省议会大厦 & 波士顿公园",
          titleEn: "Massachusetts State House & Boston Common",
          address: "24 Beacon St, Boston, MA 02133",
          prevAddress: "70 Charles St, Boston, MA 02114",
          transitFromPrev: "🚶 穿过街区上坡缓行约 8 分钟（或打车 3 分钟到 Beacon St）",
          travelMode: "walking",
          durationNote: "周三工作日 09:00–17:00 开放（10:00–15:30 可从 General Hooker 门安检自助免费进内参观）",
          details: "先看闪亮的金色圆顶外观，顺道穿过 Boston Common 踏上红砖「自由之路 Freedom Trail」。",
          ticketBadge: "🆓 免费 · 工作日可入内",
          ticketUrgency: "free",
          ticketInfo: "1–10 人散客自助参观免预约（周三工作日开放），带护照/ID 备安检",
          bookingUrl: "https://www.sec.state.ma.us",
          bookingLabel: "查看州议会大厦参观指引"
        },
        {
          id: "d6-e7",
          time: "14:00",
          endTime: "16:30",
          type: "attraction",
          title: "自由之路经典中段：公园街教堂 → 老南聚会所 → 老州议会大厦 → 法尼尔厅",
          titleEn: "Freedom Trail Highlights (Granary · Old South · Old State House · Faneuil Hall)",
          address: "206 Washington St, Boston, MA 02108",
          prevAddress: "Massachusetts State House, 24 Beacon St, Boston, MA",
          transitFromPrev: "🚶 各站点间隔仅 2–5 分钟平路/微下坡，一路向酒店方向收拢",
          travelMode: "walking",
          durationNote: "注意 Old State House & Old South 17:00 闭馆；16:15 日落前结束户外墓园与街景",
          details: "精选动线（不再过河去 Charlestown）：Park Street Church → Granary Burying Ground（谷仓墓地）→ King's Chapel → Old South Meeting House → Old State House（周三 10:00–17:00 开放，刚好次日 12/24 起闭馆，今天赶上了！）→ Faneuil Hall / Quincy Market（食品大厅至 21:00）。【机动彩蛋】若 15:40 前体力充沛，可顺步进 North End 看 Paul Revere House（注意冬令时 16:15 关门最早！）与 Old North Church（17:00 关门）。",
          ticketBadge: "🎟️ 部分室内收费 · 联票可选",
          ticketUrgency: "recommended",
          ticketInfo: "教堂与墓地外观免费；Old State House + Old South Meeting House 联票可现场或官网购买（周三 10:00–17:00 正常开，12/24 闭馆）",
          bookingUrl: "https://www.revolutionaryspaces.org",
          bookingLabel: "查看 Old State House 开放与门票"
        },
        {
          id: "d6-e8",
          time: "17:00",
          endTime: "18:35",
          type: "dining",
          mealSlotId: "d6-dinner",
          mealLabel: "12/23 酒店旁晚餐（Quincy / North End）",
          title: "昆西市场热汤龙虾 / 意大利区晚餐 → 回酒店",
          titleEn: "Quincy Market / North End Dinner near 99 Blackstone St",
          address: "4 South Market St, Boston, MA 02109",
          prevAddress: "Faneuil Hall Marketplace, Boston, MA 02109",
          transitFromPrev: "🚶 就在酒店出门 2–5 分钟步距圈内，吃完轻松走回房间收拾行李",
          travelMode: "walking",
          durationNote: "19:00 前回到 Canopy 酒店整理明早退房去纽约的行李",
          details: "Quincy Market 室内圣诞灯饰与二楼假日集市热热闹闹，买一碗热海鲜浓汤或去邻街吃意大利大餐都很惬意。",
          recommendations: [
            {
              name: "Boston Chowda Co.（昆西市场室内热浓汤/龙虾卷）",
              nameEn: "Boston Chowda Co. · Quincy Market",
              note: "现盛面碗蛤蜊浓汤配热龙虾卷，周三营业至晚间，室内暖和",
              address: "Quincy Market, 4 S Market St, Boston, MA 02109"
            },
            {
              name: "Trattoria Il Panino（North End 意餐）",
              nameEn: "Trattoria Il Panino · 283 Parmenter St",
              note: "距酒店步行约 6 分钟，热腾腾的宽面、番茄海鲜烩和提拉米苏",
              address: "283 Parmenter St, Boston, MA 02113"
            }
          ]
        }
      ]
    },

    {
      id: "day-7",
      dayNum: 7,
      date: "2026-12-24",
      dateShort: "12/24",
      weekday: "周四 Thu · 平安夜",
      city: "波士顿 → 纽约",
      cityEn: "Boston → NYC",
      title: "平安夜早街区咖啡甜点 → 南站乘 Amtrak 回纽约",
      hotelId: "hotel-bos",
      weather: "晴冷 · 约 3–5°C（平安夜早出门穿暖）",
      sunset: "16:16（下午列车途经康州看冬日海景）",
      dayHighlight: "⚠️ 重大核查避坑：Boston Public Market 官网公布平安夜（12/24）推迟至 11:00 才开门！上午 08:00–09:15 改逛就在旁边的 North End 晨间咖啡甜点店或酒店热早餐，09:40 准时打车去 South Station！",
      planB: {
        title: "☔ 下雪 / 平安夜早店未开 Plan B",
        summary: "不冒雪出门，最稳妥轻松的返程节奏：",
        steps: [
          "直接在 Canopy 酒店 1 楼 Rose Town Kitchen & Bar（06:30 起营业）慢悠悠享用热早餐与热茶。",
          "09:15 退房，09:35 提前在大堂叫好 Uber/Taxi 去 South Station，进站后在暖和候车厅喝咖啡候车，确保万无一失搭上 11:40 回纽约列车。"
        ],
        spots: []
      },
      events: [
        {
          id: "d7-e1",
          time: "08:00",
          endTime: "09:15",
          type: "dining",
          mealSlotId: "d7-breakfast",
          mealLabel: "12/24 平安夜早咖啡与早餐",
          title: "North End 平安夜早散步 & 热咖啡意式甜点（避坑 Public Market）",
          titleEn: "North End Morning Stroll & Breakfast (Avoid 11am-only Public Market)",
          address: "236 Hanover St, Boston, MA 02113",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "🚶 出酒店步行 3–6 分钟即入 Hanover St 历史意大利街区",
          travelMode: "walking",
          durationNote: "⚠️ 注意：Boston Public Market 12/24 11:00 才开门！不要去白跑一趟",
          details: "我们已帮你核查官网：Boston Public Market 在平安夜（12/24）营业时间为 11:00–15:00，早上 8 点去会锁门。改为在酒店旁 Hanover St 喝杯热意式浓缩、买盒著名的 Cannoli 带上火车再好不过！（部分烘焙店平安夜会提前下午关门，早上 8–9 点去请临行再看一眼营业标示，酒店 1 楼餐厅 06:30 起绝对稳开。）",
          recommendations: [
            {
              name: "Rose Town Kitchen & Bar（酒店一楼 · 最稳妥热早餐）",
              nameEn: "Rose Town Kitchen & Bar · 99 Blackstone St",
              note: "06:30 起供应热煎蛋、燕麦粥与咖啡，下雪或不想早起找店的首选",
              address: "99 Blackstone St, Boston, MA 02109"
            },
            {
              name: "Thinking Cup / Caffè Vittoria（Hanover St 早咖啡）",
              nameEn: "Thinking Cup · 236 Hanover St",
              note: "步行 4 分钟，暖烘烘的意式早餐咖啡与热可颂（临行核实 12/24 早晨开店时间）",
              address: "236 Hanover St, Boston, MA 02113"
            },
            {
              name: "Mike's Pastry / Modern Pastry（带盒 Cannoli 上火车）",
              nameEn: "Mike's Pastry · 300 Hanover St",
              note: "步行 5 分钟，通常 08:00–08:30 开门且早间无需大排长队，买点心火车吃极赞",
              address: "300 Hanover St, Boston, MA 02113"
            }
          ]
        },
        {
          id: "d7-e2",
          time: "09:15",
          endTime: "09:40",
          type: "hotel",
          title: "回酒店取行李、检查证件并退房",
          titleEn: "Canopy by Hilton Boston Downtown Checkout",
          address: "99 Blackstone St, Boston, MA 02109",
          prevAddress: "236 Hanover St, Boston, MA 02113",
          transitFromPrev: "🚶 步行约 4 分钟回酒店",
          travelMode: "walking",
          durationNote: "仔细检查护照、学生证、充电线、围巾手套与火车票二维码",
          details: "留 25 分钟从容退房，避免临行手忙脚乱。"
        },
        {
          id: "d7-e3",
          time: "09:40",
          endTime: "10:10",
          type: "transport",
          title: "打车前往波士顿南站（90 分钟平安夜大缓冲）",
          titleEn: "Canopy Hotel → Boston South Station",
          address: "700 Atlantic Ave, Boston, MA 02110",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "🚕 直接叫 Uber/Lyft 或出租车前往 South Station（平顺时约 8–12 分钟，留足 30 分钟交通缓冲）",
          travelMode: "driving",
          durationNote: "目标约 10:10 进站，在暖和的站内从容等车并买好火车午餐",
          details: "平安夜去南站的乘客较多，建议提前在站内买好热汤、三明治或热茶带上火车（发车时间 11:40 刚好跨过中午）。"
        },
        {
          id: "d7-e4",
          time: "11:40",
          endTime: "16:05",
          type: "train",
          trainId: "train-bos-nyc",
          title: "Amtrak 火车：波士顿南站 → 纽约",
          titleEn: "Amtrak BOS 11:40 → NYP ~16:05",
          address: "351 W 31st St, New York, NY 10001",
          prevAddress: "Boston South Station, 700 Atlantic Ave, Boston, MA",
          transitFromPrev: "🚆 Amtrak 东北走廊返程纽约（约 4 小时 25 分，发车前 3 分钟关闭闸口）",
          travelMode: "transit",
          durationNote: "抵达纽约 Moynihan Train Hall / Penn Station，美东三城母女暖冬之旅圆满收官！",
          details: "点击查看本地电子车票二维码、或一键跳转 Amtrak 查票与实时列车状态。"
        }
      ]
    }
  ],

  transitGuides: [
    {
      city: "Washington, DC（WMATA 地铁 + 打车）",
      badge: "SmarTrip + 手机闪付",
      color: "dc",
      points: [
        "【最强推荐】iPhone 用户直接在「Apple 钱包 (Apple Wallet)」添加一张虚拟 SmarTrip 交通卡并开启「快捷交通模式 (Express Transit)」，进出站无需解锁手机直接一碰过闸！",
        "【零卡备选】DC 地铁与公交现已全面支持直接用非接触式 Visa/Mastercard 实体卡或手机 Apple Pay 刷闸机按次扣费（每人须使用各自独立的卡或手机设备）。",
        "【IAD 机场进城】夜间 20:00 抵达杜勒斯机场，强烈建议 Uber/Lyft（$52–68）或出租车直接到 1776 K St NW 酒店门口；地铁银线需 50 分钟到 Farragut West。",
        "【市区叫车原则】从酒店去国会山可坐地铁（Farragut West 蓝/橙/银线直达 Capitol South），下午国家广场风大或步行超过 15 分钟时果断 Uber/Lyft（市区短途通常 $8–14）。"
      ]
    },
    {
      city: "Philadelphia 费城（SEPTA + 打车）",
      badge: "直接刷信用卡/Apple Pay",
      color: "phl",
      points: [
        "【免买实体卡】SEPTA 公交、地铁（MFL/BSL）及城市轨道现已全面支持直接在闸机刷非接触式信用卡、Apple Pay 或 Google Pay（支持 Apple Pay Express Mode），无需另买实体 SEPTA Key！",
        "【注意一人一机一卡】如果女儿和妈妈同时过闸，两人必须分别刷不同的实体卡或各自的手机 Apple Pay，不能同一部手机连刷两次。",
        "【12/20 跑馆策略】从酒店去 Barnes Foundation（距酒店较远）和从艺术博物馆去 LOVE Park（步行近 30 分钟），直接打 Uber/Lyft 最暖和省时（单程约 8 分钟 / $9–14）。"
      ]
    },
    {
      city: "Boston 波士顿（MBTA 地铁 + 打车）",
      badge: "支持直接刷卡 Tap-to-Pay",
      color: "bos",
      points: [
        "【免买 CharlieCard】波士顿地铁（T）闸机及绿线/巴士已上线全新「Charlie」非接触刷卡系统，直接用带芯片信用卡或手机 Apple Pay 拍闸机即可进站（与普通单程票同价且支持 2 小时内规定换乘）。",
        "【12/22 剑桥必乘线路】红线（Red Line）串联市区 Park St ↔ Harvard ↔ Kendall/MIT（仅 2 站约 7 分钟），比地面打车穿过桥更快更准。",
        "【12/23 市中心线】酒店旁 Haymarket 站可坐绿线（Green Line）直达 Copley 图书馆，或早高峰直接打车过去约 12–15 分钟。",
        "【行李与寒夜打车】来回 Boston South Station（700 Atlantic Ave）距酒店仅约 1 英里，带行李直接出租车或 Uber/Lyft 8–10 分钟直达。"
      ]
    }
  ],

  weatherAndPacking: {
    climateSummary: [
      {
        city: "华盛顿 DC（12/18–20）",
        temp: "白天 7–9°C · 夜间 -1–1°C",
        sunset: "16:48",
        tip: "国家广场极其空旷风大，一定要戴毛线帽和手套。"
      },
      {
        city: "费城（12/20–21）",
        temp: "白天 7–8°C · 夜间 -1°C",
        sunset: "16:44",
        tip: "两河交汇冬风偏凉，博物馆内暖气很足，里面穿方便脱穿的毛衣/抓绒。"
      },
      {
        city: "波士顿（12/21–24）",
        temp: "白天 4–6°C · 夜间 -3– -2°C",
        sunset: "16:15",
        tip: "三城中最冷且海风刺骨，16:15 就天黑，防风长款羽绒服 + 保暖防滑靴必备。"
      }
    ],
    urgentBookings: [
      {
        id: "chk-u1",
        title: "抢订 DC 国会大厦导览 (12/19 周六 09:00–09:30)",
        detail: "免费但周六紧俏！今天（11/29）距出发已不足 3 周，请立刻前往 visitthecapitol.gov 预约。",
        url: "https://www.visitthecapitol.gov"
      },
      {
        id: "chk-u2",
        title: "抢订 DC 国会图书馆免费入场票 (12/19 周六 11:00)",
        detail: "周日周一闭馆必须周六去！提前 30 天开放窗口现已开启，立即到 loc.gov/visit 预约。",
        url: "https://www.loc.gov/visit"
      },
      {
        id: "chk-u3",
        title: "【若想参观】抢订航空航天博物馆免费门票 (12/19 约 15:00)",
        detail: "免费但无定时票绝对进不去，前往 airandspace.si.edu 预约（或确定略过此馆留给歇脚）。",
        url: "https://airandspace.si.edu"
      },
      {
        id: "chk-u4",
        title: "核实与购买费城 Barnes ($5学生/$30成人) & PMA ($14学生/$30成人) 门票",
        detail: "Barnes 学生票如官网无法直接下单，可致电 215-278-7000 询问购票；记得带上大学学生证。",
        url: "https://www.barnesfoundation.org/plan-your-visit"
      },
      {
        id: "chk-u5",
        title: "出发前两天核实 12/21 独立宫 09:00–10:30 Open House 规则",
        detail: "若当日因节日调整取消早间免票 Open House，提前一天 17:00 在 Recreation.gov 花 $1 抢定时票。",
        url: "https://www.nps.gov/inde"
      },
      {
        id: "chk-u6",
        title: "提前购买 12/22 MIT 博物馆门票（成人 $20 / 学生 $10）",
        detail: "在 mitmuseum.mit.edu 选 13:30 或 14:00 时段；并顺手复核 12/22 哈佛/MIT、12/23 波士顿图书馆与自由之路无临时闭馆。",
        url: "https://mitmuseum.mit.edu"
      }
    ],
    preTripPrep: [
      { id: "chk-p1", title: "手机安装 Amtrak 官方 App 并登录账号，开启车次与站台推送通知" },
      { id: "chk-p2", title: "把三段 Amtrak PDF 电子票或截图上传到本网页「Amtrak 票夹」，离线也能亮二维码" },
      { id: "chk-p3", title: "在 Apple 钱包添加 DC SmarTrip 卡，并确保自己和妈妈各自有支持闪付的 Visa/Mastercard 或 Apple Pay" },
      { id: "chk-p4", title: "手机装好 Uber 与 Lyft（绑定好美东可用信用卡）以及 Google Maps 离线/登录" },
      { id: "chk-p5", title: "查看 12/17 临行准确天气预报，若有雨雪在网页开启对应日期的「Plan B 室内模式」" }
    ],
    packingList: [
      { id: "chk-k1", title: "护照原件 + 有效大学学生证（Barnes $5、PMA $14、MIT $10 现场必查！）" },
      { id: "chk-k2", title: "三晚酒店确认单备份 & 常用信用卡（多张带芯片 Visa/MC 分别给母女过地铁闸机）" },
      { id: "chk-k3", title: "防风防泼水长款羽绒服（配帽子）、易脱穿抓绒/羊绒内搭（室内暖气超足）" },
      { id: "chk-k4", title: "保暖毛线帽 + 触屏手套 + 围巾 + 厚羊毛袜 + 防滑防水徒步靴（Beacon Hill 石头路必备）" },
      { id: "chk-k5", title: "轻量保温杯（过博物馆与车站安检前记得倒空，进去后接温水喝）" },
      { id: "chk-k6", title: "大容量充电宝 + 数据线 + 美标两孔/三孔插头 + 暖宝宝（贴妈妈腰背或放口袋）" },
      { id: "chk-k7", title: "日常个人药品、感冒退烧药、润唇膏与护手霜（美东冬日暖气房很干燥）" }
    ]
  },

  helpCards: [
    {
      id: "hc-luggage-before",
      tag: "酒店常用 · 提前到店",
      cn: "提前到店寄存行李",
      en: "Hello! We have a reservation checking in later today. Could we store our luggage here until check-in? Thank you!",
      phoneticNote: "适用：12/20 上午抵达费城 Holiday Inn Express 时向礼宾/前台出示"
    },
    {
      id: "hc-luggage-after",
      tag: "酒店常用 · 退房存包",
      cn: "退房后寄存行李去逛景点",
      en: "Hello! We just checked out today. May we leave our suitcases here until around 10:45 AM before catching our train?",
      phoneticNote: "适用：12/21 上午费城退房时向酒店前台出示"
    },
    {
      id: "hc-amtrak-gate",
      tag: "火车站求助",
      cn: "询问 Amtrak 列车登车口 / 站台",
      en: "Excuse me, could you tell me which track or gate our Amtrak train is departing from, and where the line starts?",
      phoneticNote: "适用：Washington Union Station / Philly 30th St / Boston South Station 问红帽工作人员"
    },
    {
      id: "hc-student-ticket",
      tag: "博物馆购票",
      cn: "购买 1 张成人票 + 1 张大学生优惠票",
      en: "Hi! We would like two tickets please: one regular adult ticket, and one college student ticket (here is the student ID).",
      phoneticNote: "适用：Barnes Foundation / Philadelphia Museum of Art / MIT Museum 售票台"
    },
    {
      id: "hc-hot-water",
      tag: "餐厅暖胃",
      cn: "请给我们温水/热水，不要加冰块",
      en: "Excuse me, could we please have two cups of hot water (or warm water with NO ice)? Thank you so much!",
      phoneticNote: "美国餐厅默认送冰水，冬天给妈妈点餐时亮出这张卡超实用"
    },
    {
      id: "hc-restroom-lift",
      tag: "找路与无障碍",
      cn: "请问最近的洗手间 / 电梯在哪里？",
      en: "Excuse me, where is the nearest restroom and elevator? Thank you!",
      phoneticNote: "适用：各大博物馆、火车站与商场内少爬楼梯直达电梯"
    }
  ]
};
