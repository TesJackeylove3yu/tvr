// 美东暖冬母女行 · 一站式旅行助手核心数据（2026年12月18日–24日）
// 无 emoji 纯净排版版本；含精确 Amtrak 车次：Northeast Regional 120 / Acela 2156 / Northeast Regional 173

window.TRIP_DATA = {
  meta: {
    title: "美东行程",
    subtitle: "12.18 — 12.24 · DC / 费城 / 波士顿",
    dateRange: "2026.12.18 — 12.24",
    startDate: "2026-12-18",
    endDate: "2026-12-24",
    lastVerified: "2026-11-30"
  },

  hotels: [
    {
      id: "hotel-dc",
      city: "Washington, DC",
      nights: "12/18–12/20（2晚）",
      name: "Tempo by Hilton Washington DC Downtown",
      shortName: "Tempo by Hilton DC",
      address: "1776 K Street NW, Washington, DC 20006",
      metro: "Farragut West（蓝/橙/银线）& Farragut North（红线）步行 2–3 分钟",
      tips: "12/18 约 20:00 抵 IAD 机场后建议直接 Uber/Lyft 门到门，约 21:15 入住；12/20 早 06:45 退房赶火车。"
    },
    {
      id: "hotel-phl",
      city: "Philadelphia, PA",
      nights: "12/20–12/21（1晚）",
      name: "Holiday Inn Express Philadelphia-Midtown",
      shortName: "Holiday Inn Express Midtown",
      address: "1305 Walnut St, Philadelphia, PA 19107",
      metro: "Walnut-Locust 站步行 1 街区；至独立宫步行约 15 分钟",
      tips: "12/20 上午 10:30 抵达先请前台免费寄存行李（15:00 后入住）；含免费热早餐；12/21 早退房后再寄存行李。"
    },
    {
      id: "hotel-bos",
      city: "Boston, MA",
      nights: "12/21–12/24（3晚）",
      name: "Canopy by Hilton Boston Downtown",
      shortName: "Canopy by Hilton Boston",
      address: "99 Blackstone St, Boston, MA 02109",
      metro: "Haymarket（橙/绿线）步行 2 分钟，紧邻 Faneuil Hall 与 North End",
      tips: "12/21 晚下火车带行李建议打车约 8–10 分钟；楼下即 Rose Town 餐厅，步行 2–6 分钟可达老字号生蚝馆与 North End。"
    }
  ],

  trains: [
    {
      id: "train-dc-phl",
      dayId: "day-3",
      dateLabel: "12月20日（周日）",
      routeCn: "华盛顿 DC → 费城",
      trainNumber: "Northeast Regional 120",
      fromName: "Washington Union Station",
      fromCode: "WAS",
      fromAddress: "50 Massachusetts Ave NE, Washington, DC 20002",
      toName: "Philadelphia William H. Gray III 30th Street Station",
      toCode: "PHL",
      toAddress: "2955 Market St, Philadelphia, PA 19104",
      depTime: "08:05",
      arrTime: "10:03",
      duration: "约 1 小时 58 分",
      stopsNote: "沿途主要停靠参考（常规时刻表）：New Carrollton 08:17 / BWI 机场 08:33 / Baltimore Penn 08:49 / Wilmington 09:40 / 费城 30th St 约 10:03–10:08（以电子票票面时间为准）",
      arriveStationTarget: "建议 07:15 抵达 Washington Union Station（预留 50 分钟缓冲）",
      boardingTips: "Amtrak 建议提前至少 30 分钟到站；Track/Gate 通常发车前 15–30 分钟在大屏与 Amtrak App 公布，发车前 3 分钟严格关闭闸口。"
    },
    {
      id: "train-phl-bos",
      dayId: "day-4",
      dateLabel: "12月21日（周一）",
      routeCn: "费城 → 波士顿",
      trainNumber: "Acela 2156",
      fromName: "Philadelphia 30th Street Station",
      fromCode: "PHL",
      fromAddress: "2955 Market St, Philadelphia, PA 19104",
      toName: "Boston South Station",
      toCode: "BOS",
      toAddress: "700 Atlantic Ave, Boston, MA 02110",
      depTime: "12:33",
      arrTime: "18:03",
      duration: "5 小时 30 分",
      stopsNote: "Acela 高速列车，12:33 PHL 发车，途径纽约/新英格兰走廊，17:54 停靠 Boston Back Bay，18:03 终点站 Boston South Station。",
      arriveStationTarget: "建议 11:10–11:20 抵达 30th Street Station（预留 70+ 分钟缓冲）",
      boardingTips: "30th Street Station 公布站台后乘客排队较早；此段跨越午餐时间，建议提前在车站大厅买好热三明治、零食与饮水带上车。发车前 3 分钟关闭闸口。"
    },
    {
      id: "train-bos-nyc",
      dayId: "day-7",
      dateLabel: "12月24日（周四 · 平安夜）",
      routeCn: "波士顿 → 纽约",
      trainNumber: "Northeast Regional 173",
      fromName: "Boston South Station",
      fromCode: "BOS",
      fromAddress: "700 Atlantic Ave, Boston, MA 02110",
      toName: "New York Penn Station / Moynihan Train Hall",
      toCode: "NYP",
      toAddress: "351 W 31st St, New York, NY 10001",
      depTime: "11:40",
      arrTime: "16:05",
      duration: "4 小时 25 分",
      stopsNote: "波士顿南站始发（11:40）→ Back Bay 11:46 → Route 128 11:57 → Providence 12:21 → New London 13:20 → New Haven 14:07 → Stamford 15:01 → 纽约 Moynihan/Penn 站 16:05。",
      arriveStationTarget: "建议 10:10 抵达 Boston South Station（预留 90 分钟平安夜缓冲）",
      boardingTips: "平安夜客流较大，09:40 从酒店打车出发，10:10 进站；站台公布后尽早排队上车，发车前 3 分钟关闭闸口。车程跨午饭，建议先带好点心与热饮。"
    }
  ],

  days: [
    {
      id: "day-1",
      dayNum: 1,
      date: "2026-12-18",
      dateShort: "12.18",
      weekdayShort: "周五",
      weekday: "周五 Fri",
      city: "华盛顿 DC",
      cityEn: "Washington, DC",
      overviewTitle: "今日行程：华盛顿 DC",
      hotelId: "hotel-dc",
      weather: "夜间 0–3°C · 偏冷有风",
      sunset: "16:48",
      planB: {
        title: "大雪 / 航班晚点 Plan B",
        summary: "若航班晚点至 21:30 后或遇雨雪，下机直接回房不外出觅食。",
        steps: [
          "在 IAD 航站楼取行李后直接乘坐 Uber/Lyft 或机场出租车直奔 1776 K St NW 酒店大堂。",
          "乘车途中用 Uber Eats / DoorDash 下单热汤面或粥品送至酒店大堂，办理入住后回房休息。"
        ],
        spots: []
      },
      events: [
        {
          id: "d1-e1",
          time: "20:00 – 20:25",
          type: "transport",
          title: "抵达华盛顿杜勒斯国际机场",
          titleEn: "Washington Dulles International Airport (IAD)",
          address: "1 Saarinen Cir, Dulles, VA 20166",
          prevAddress: "",
          transitFromPrev: "航班降落 · 提取行李并穿戴防风外套",
          travelMode: "driving",
          durationNote: "取行李与穿衣缓冲约 25 分钟",
          details: "IAD 距市区酒店约 26 英里。夜间母女同行带行李，优先前往 Rideshare（Uber/Lyft）或官方 Taxi 上客区。",
          ticketInfo: "按照航站楼 Rideshare / Taxi 指示牌出门乘车"
        },
        {
          id: "d1-e2",
          time: "20:25 – 21:15",
          type: "hotel",
          title: "乘车前往酒店并办理入住",
          titleEn: "Tempo by Hilton Washington DC Downtown",
          address: "1776 K Street NW, Washington, DC 20006",
          prevAddress: "Washington Dulles International Airport (IAD)",
          transitFromPrev: "建议 Uber/Lyft（约 $52–68）或出租车（约 $60–80），车程 35–55 分钟；省钱备选为地铁银线直达 Farragut West 约 50 分钟（$2.25–6.75）",
          travelMode: "driving",
          durationNote: "车程 40–50 分钟 + 入住 15 分钟",
          details: "入住时可向 Hilton 前台确认房间烧水壶/饮用水，以及周日清晨 06:45 退房乘车动线。",
          ticketInfo: "连住 2 晚（12/18–12/20）"
        },
        {
          id: "d1-e3",
          time: "21:30 – 22:15",
          type: "dining",
          mealSlotId: "d1-dinner",
          mealLabel: "晚间简餐",
          title: "酒店周边晚间热食",
          titleEn: "Late-Evening Bite near 1776 K St NW",
          address: "1850 K St NW, Washington, DC 20006",
          prevAddress: "1776 K Street NW, Washington, DC 20006",
          transitFromPrev: "步行 2–5 分钟（或直接酒店点外卖）",
          travelMode: "walking",
          durationNote: "22:30 前休息恢复体力",
          details: "K 街商务区周五晚 21:00 后部分商户较早打烊，以下为邻近酒店备选；航班若延误建议直接外卖送达酒店。",
          recommendations: [
            {
              name: "The Square Food Hall",
              nameEn: "1850 K St NW",
              note: "紧邻酒店步行 2 分钟，平日约营业至 22:00，部分档口较早收摊",
              address: "1850 K St NW, Washington, DC 20006"
            },
            {
              name: "Toryumon Japanese House",
              nameEn: "1901 Pennsylvania Ave NW",
              note: "步行约 5 分钟，提供热拉面与味噌汤（临行前核实周五晚打烊时间）",
              address: "1901 Pennsylvania Ave NW, Washington, DC 20006"
            },
            {
              name: "Old Ebbitt Grill",
              nameEn: "675 15th St NW",
              note: "打车 4 分钟 / 步行 12 分钟，周五深夜厨房照常营业",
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
      dateShort: "12.19",
      weekdayShort: "周六",
      weekday: "周六 Sat",
      city: "华盛顿 DC",
      cityEn: "Washington, DC",
      overviewTitle: "今日行程：华盛顿 DC",
      hotelId: "hotel-dc",
      weather: "晴冷 · 7–9°C / -1–1°C",
      sunset: "16:48",
      planB: {
        title: "雨雪 / 严寒室内 Plan B",
        summary: "取消下午国家广场露天步行，全程改走室内博物馆与连廊：",
        steps: [
          "上午保持 国会大厦 (09:00) → 地下通道直达 国会图书馆 (11:00)。",
          "12:30 在国家美术馆 Cascade Café 吃热汤午餐，随后慢逛国家美术馆东西两馆（室内暖气足）。",
          "15:00 可步行 4 分钟进对面的 Smithsonian 美国历史或自然历史博物馆（均免费免票），17:00 门口打车回酒店吃晚餐。"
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
          time: "08:15 – 08:50",
          type: "transport",
          title: "酒店出发前往国会山",
          titleEn: "Farragut West → Capitol South / U.S. Capitol",
          address: "First St NE & East Capitol St NE, Washington, DC 20004",
          prevAddress: "1776 K Street NW, Washington, DC 20006",
          transitFromPrev: "Farragut West 乘地铁蓝/橙/银线直达 Capitol South（约 18 分钟，Apple Wallet SmarTrip 刷卡）；或 Uber 约 14 分钟直达东侧入口",
          travelMode: "transit",
          durationNote: "预留 20 分钟安检排队（禁止液体、大包）",
          details: "过安检前请倒空保温杯，馆内有直饮水可接水。"
        },
        {
          id: "d2-e2",
          time: "09:00 – 10:30",
          type: "attraction",
          title: "美国国会大厦导览",
          titleEn: "U.S. Capitol Visitor Center",
          address: "First St NE, Washington, DC 20004",
          prevAddress: "1776 K Street NW, Washington, DC 20006",
          transitFromPrev: "地铁 Capitol South 站步行约 6 分钟至东侧地下游客入口",
          travelMode: "walking",
          durationNote: "导览约 60 分钟 + 展厅约 30 分钟",
          details: "周六开放 08:30–16:30（导览 08:50–15:20）。参观完可询问工作人员走内部地下通道前往国会图书馆，避开寒风。",
          ticketInfo: "急需提前预约 · 免费导览（建议抢 09:00–09:20 时段；当日仅有极少量现场票）",
          bookingUrl: "https://www.visitthecapitol.gov",
          bookingLabel: "预约 Capitol 导览"
        },
        {
          id: "d2-e3",
          time: "11:00 – 12:00",
          type: "attraction",
          title: "美国国会图书馆（杰斐逊大楼）",
          titleEn: "Library of Congress · Thomas Jefferson Building",
          address: "10 First St SE, Washington, DC 20540",
          prevAddress: "U.S. Capitol Visitor Center, Washington, DC 20004",
          transitFromPrev: "内部地下通道或地面步行约 5 分钟",
          travelMode: "walking",
          durationNote: "10:45 到达 First St SE 入口安检",
          details: "周六开放 10:00–17:00（16:30 停止入场；周日周一闭馆）。二楼观景廊必看主阅览室。",
          ticketInfo: "急需立即抢票 · 免费 Timed-Entry Pass（提前 30 天开放窗口已开启；当日 09:00 ET 另有少量当日票）",
          bookingUrl: "https://www.loc.gov/visit",
          bookingLabel: "预约 LOC 入场票"
        },
        {
          id: "d2-e4",
          time: "12:20 – 13:15",
          type: "dining",
          mealSlotId: "d2-lunch",
          mealLabel: "午餐",
          title: "国家美术馆室内午餐",
          titleEn: "Cascade Café / Pavilion Café (NGA)",
          address: "6th St & Constitution Ave NW, Washington, DC 20565",
          prevAddress: "Library of Congress Thomas Jefferson Building, Washington, DC",
          transitFromPrev: "建议打车 Uber（约 5 分钟，$8–11）直达美术馆西馆门口（步行约 18 分钟）",
          travelMode: "driving",
          durationNote: "Cascade Café 午餐时段 11:00–15:00",
          details: "国家广场附近餐厅较少，美术馆地下连廊或雕塑园餐厅暖和且不绕路。",
          recommendations: [
            {
              name: "Cascade Café（国家美术馆地下连廊）",
              nameEn: "6th St & Constitution Ave NW",
              note: "每日 11:00–15:00，供应热汤、意面、烤热菜与咖啡",
              address: "National Gallery of Art, 6th St & Constitution Ave NW, Washington, DC"
            },
            {
              name: "Pavilion Café（雕塑园玻璃屋）",
              nameEn: "7th St NW & Constitution Ave NW",
              note: "每日 10:00–16:00，汤品与热帕尼尼，窗外可看溜冰场",
              address: "7th St NW & Constitution Ave NW, Washington, DC 20565"
            }
          ]
        },
        {
          id: "d2-e5",
          time: "13:15 – 14:45",
          type: "attraction",
          title: "美国国家美术馆（西馆）",
          titleEn: "National Gallery of Art (West Building)",
          address: "Constitution Ave NW & 6th St NW, Washington, DC 20565",
          prevAddress: "Cascade Café, National Gallery of Art",
          transitFromPrev: "馆内电梯直上二楼展厅",
          travelMode: "walking",
          durationNote: "约 90 分钟逛西馆欧洲名画（含达芬奇真迹）",
          details: "每日 10:00–17:00（12/25 及 1/1 闭馆）。",
          ticketInfo: "免费且无需预约，直接过安检进入",
          bookingUrl: "https://www.nga.gov",
          bookingLabel: "NGA 官网"
        },
        {
          id: "d2-e6",
          time: "14:55 – 15:50",
          type: "attraction",
          isOptional: true,
          title: "国家航空航天博物馆（可选）",
          titleEn: "Smithsonian National Air and Space Museum",
          address: "600 Independence Ave SW, Washington, DC 20560",
          prevAddress: "National Gallery of Art, Washington, DC",
          transitFromPrev: "穿过草坪步行约 7 分钟（或跳过直接去纪念碑）",
          travelMode: "walking",
          durationNote: "机动约 50 分钟",
          details: "每日 10:00–17:30。若没抢到票或想省体力，直接在国家美术馆喝热饮休息后打车去林肯纪念堂。",
          ticketInfo: "免费但必须提前网上预约 Timed-Entry Pass（建议抢 15:00 时段）",
          bookingUrl: "https://airandspace.si.edu",
          bookingLabel: "预约航空航天博物馆"
        },
        {
          id: "d2-e7",
          time: "16:00 – 16:55",
          type: "attraction",
          title: "华盛顿纪念碑外观 → 倒影池 → 林肯纪念堂",
          titleEn: "Washington Monument · Reflecting Pool · Lincoln Memorial",
          address: "2 Lincoln Memorial Cir NW, Washington, DC 20002",
          prevAddress: "Smithsonian National Air and Space Museum, Washington, DC",
          transitFromPrev: "建议打车 Uber（约 8 分钟，$10–13）直接送到林肯纪念堂侧，避免在空旷广场吹风步行 35 分钟",
          travelMode: "driving",
          durationNote: "赶在 16:48 日落前后看亮灯与倒影池",
          details: "站在林肯纪念堂台阶向东望，可一次同框倒影池、华盛顿纪念碑与国会大厦亮灯。",
          ticketInfo: "24 小时免费开放，免门票（华盛顿纪念碑仅看外观）"
        },
        {
          id: "d2-e8",
          time: "17:15 – 18:35",
          type: "dining",
          mealSlotId: "d2-dinner",
          mealLabel: "晚餐",
          title: "酒店附近晚餐（19:00 前回房）",
          titleEn: "Dinner near Tempo by Hilton",
          address: "1901 Pennsylvania Ave NW, Washington, DC 20006",
          prevAddress: "Lincoln Memorial, Washington, DC",
          transitFromPrev: "从林肯纪念堂打车 Uber 约 7 分钟直达餐厅（吃完步行 4 分钟回酒店）",
          travelMode: "driving",
          durationNote: "18:45 回酒店收拾箱子，次日 06:45 出发",
          details: "选酒店步行 5 分钟内热食，吃完散步回房最轻松。",
          recommendations: [
            {
              name: "Toryumon Japanese House",
              nameEn: "1901 Pennsylvania Ave NW",
              note: "距酒店步行 4 分钟，猪骨/味噌热拉面",
              address: "1901 Pennsylvania Ave NW, Washington, DC 20006"
            },
            {
              name: "Nooshi",
              nameEn: "1120 19th St NW",
              note: "距酒店步行 5 分钟，亚洲热汤面与炒菜",
              address: "1120 19th St NW, Washington, DC 20036"
            },
            {
              name: "Old Ebbitt Grill",
              nameEn: "675 15th St NW",
              note: "经典美式老馆，近白宫，打车回酒店 4 分钟",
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
      dateShort: "12.20",
      weekdayShort: "周日",
      weekday: "周日 Sun",
      city: "费城",
      cityEn: "Philadelphia, PA",
      overviewTitle: "今日行程：费城",
      hotelId: "hotel-phl",
      weather: "晴冷 · 7–8°C / -1°C",
      sunset: "16:44",
      planB: {
        title: "雨雪室内 Plan B",
        summary: "本日核心为两座室内美术馆与室内大市场，微调接驳即可：",
        steps: [
          "Barnes Foundation 至 费城艺术博物馆 改为直接打车 3 分钟。",
          "跳过 LOVE Park 露天圣诞集市，15:45 直接打车入驻室内恒温的 Reading Terminal Market 吃晚餐，饭后打车 4 分钟回酒店。"
        ],
        spots: []
      },
      events: [
        {
          id: "d3-e1",
          time: "06:45 – 07:15",
          type: "transport",
          title: "退房打车前往 Washington Union Station",
          titleEn: "Tempo by Hilton → Washington Union Station",
          address: "50 Massachusetts Ave NE, Washington, DC 20002",
          prevAddress: "1776 K Street NW, Washington, DC 20006",
          transitFromPrev: "周日早打车 Uber/Lyft 约 15–20 分钟直达 Union Station 正门",
          travelMode: "driving",
          durationNote: "07:15 到站，留足 50 分钟找闸口与买热早餐",
          details: "进主大厅盯大屏或看手机 Amtrak App 的 Track/Gate 通知。"
        },
        {
          id: "d3-e2",
          time: "08:05 – 10:03",
          type: "train",
          trainId: "train-dc-phl",
          title: "Amtrak Northeast Regional 120：华盛顿 → 费城",
          titleEn: "WAS 08:05 → PHL 10:03",
          address: "2955 Market St, Philadelphia, PA 19104",
          prevAddress: "Washington Union Station, Washington, DC",
          transitFromPrev: "Amtrak Northeast Regional 120 直达费城 30th Street Station",
          travelMode: "transit",
          durationNote: "约 1 小时 58 分 · 发车前 3 分钟准时关闸",
          details: "参考停靠：New Carrollton 08:17 / BWI 08:33 / Baltimore 08:49 / Wilmington 09:40。建议提前 30 分钟以上到站。"
        },
        {
          id: "d3-e3",
          time: "10:15 – 10:45",
          type: "hotel",
          title: "打车前往费城酒店寄存行李",
          titleEn: "Holiday Inn Express Philadelphia-Midtown",
          address: "1305 Walnut St, Philadelphia, PA 19107",
          prevAddress: "30th Street Station, Philadelphia, PA 19104",
          transitFromPrev: "30th St 车站打车约 10–12 分钟（$10–14）",
          travelMode: "driving",
          durationNote: "10:30 抵达询问寄存行李（常规 15:00 后拿房）",
          details: "放下箱子轻装打车去艺术大道（由远及近往回走）。"
        },
        {
          id: "d3-e4",
          time: "11:10 – 12:50",
          type: "attraction",
          title: "巴恩斯基金会美术馆",
          titleEn: "Barnes Foundation",
          address: "2025 Benjamin Franklin Pkwy, Philadelphia, PA 19130",
          prevAddress: "1305 Walnut St, Philadelphia, PA 19107",
          transitFromPrev: "酒店打车约 8 分钟直达（步行需 26 分钟，直接打车）",
          travelMode: "driving",
          durationNote: "周日 11:00–17:00，逛约 100 分钟",
          details: "印象派与现代艺术精品密集，体量紧凑舒适。",
          ticketInfo: "成人 $30 / 大学生凭有效学生证仅 $5（官网预订或致电 +1 215-278-7000 核实）",
          bookingUrl: "https://www.barnesfoundation.org/plan-your-visit",
          bookingLabel: "Barnes 官网购票"
        },
        {
          id: "d3-e5",
          time: "13:05 – 15:30",
          type: "attraction",
          title: "费城艺术博物馆",
          titleEn: "Philadelphia Museum of Art",
          address: "2600 Benjamin Franklin Pkwy, Philadelphia, PA 19130",
          prevAddress: "Barnes Foundation, Philadelphia, PA",
          transitFromPrev: "沿富兰克林大道步行约 10 分钟（风大可打车 3 分钟）",
          travelMode: "walking",
          durationNote: "周日 10:00–17:00 · 可在馆内 Café 简餐歇脚",
          details: "外拍洛奇台阶，馆内重点看亚洲馆、中世纪展厅与印象派名作。",
          ticketInfo: "成人 $30 / 大学生凭证 $14（入场查验学生证）",
          bookingUrl: "https://philamuseum.org",
          bookingLabel: "费城艺术馆官网"
        },
        {
          id: "d3-e6",
          time: "15:45 – 16:30",
          type: "attraction",
          title: "LOVE Park & 费城圣诞集市",
          titleEn: "LOVE Park & Christmas Village in Philadelphia",
          address: "1500 Arch St, Philadelphia, PA 19102",
          prevAddress: "Philadelphia Museum of Art, Philadelphia, PA",
          transitFromPrev: "打车 Uber 约 8 分钟回市中心（步行需 28 分钟）",
          travelMode: "driving",
          durationNote: "临近 16:44 日落亮灯时段，短停打卡",
          details: "Christmas Village 2026 运行至 12/27，周日 12:00–20:00 开放。",
          ticketInfo: "广场及集市免费进入",
          bookingUrl: "https://www.philachristmas.com",
          bookingLabel: "圣诞集市官网"
        },
        {
          id: "d3-e7",
          time: "16:40 – 17:45",
          type: "dining",
          mealSlotId: "d3-dinner",
          mealLabel: "早晚餐",
          title: "瑞丁车站市场早晚餐",
          titleEn: "Reading Terminal Market",
          address: "1136 Arch St, Philadelphia, PA 19107",
          prevAddress: "LOVE Park, 1500 Arch St, Philadelphia, PA",
          transitFromPrev: "沿 Arch St 步行约 7–8 分钟即达",
          travelMode: "walking",
          durationNote: "周日 18:00 关门，建议 17:30 前点餐落座",
          details: "全室内美食大厅。提示：宾州阿米什（PA Dutch）摊位周日休息，其余海鲜汤、热三明治与亚洲热食摊位大多营业。",
          recommendations: [
            {
              name: "Molly Malloy's（市场坐席餐吧）",
              nameEn: "51 N 12th St (Inside Market)",
              note: "有独立暖和餐桌，适合母女坐下来吃浓汤热菜",
              address: "Reading Terminal Market, 51 N 12th St, Philadelphia, PA"
            },
            {
              name: "Sang Kee Peking Duck（生记烧腊汤面）",
              nameEn: "Reading Terminal Market",
              note: "现做烧鸭饭、云吞汤面（留意周日收摊时间）",
              address: "Reading Terminal Market, 1136 Arch St, Philadelphia, PA"
            },
            {
              name: "Carmen's Cheesesteaks",
              nameEn: "Reading Terminal Market",
              note: "热费城芝士牛肉三明治，分食正好",
              address: "Reading Terminal Market, 1136 Arch St, Philadelphia, PA"
            }
          ]
        },
        {
          id: "d3-e8",
          time: "17:55 – 18:20",
          type: "hotel",
          title: "返回酒店取行李办理入住",
          titleEn: "Holiday Inn Express Philadelphia-Midtown",
          address: "1305 Walnut St, Philadelphia, PA 19107",
          prevAddress: "Reading Terminal Market, 1136 Arch St, Philadelphia, PA",
          transitFromPrev: "平路步行约 10 分钟（拎重物可打车 4 分钟）",
          travelMode: "walking",
          durationNote: "18:30 前回房休息",
          details: "取回早上寄存的行李正式入住。"
        }
      ]
    },

    {
      id: "day-4",
      dayNum: 4,
      date: "2026-12-21",
      dateShort: "12.21",
      weekdayShort: "周一",
      weekday: "周一 Mon",
      city: "费城 → 波士顿",
      cityEn: "Philadelphia → Boston",
      overviewTitle: "今日行程：费城 → 波士顿",
      hotelId: "hotel-bos",
      weather: "波士顿晚间 -2–1°C",
      sunset: "16:15（抵达波士顿）",
      planB: {
        title: "下雨 / 寒风 Plan B",
        summary: "省去往返步行，预留更多车站室内候车时间：",
        steps: [
          "寄存行李后直接打车 5 分钟往返 5th & Chestnut St，不顶风步行 15 分钟。",
          "如独立宫早间排队过长，先逛自由钟中心或直接提前赴 30th Street Station 候车大厅休息喝热饮。"
        ],
        spots: []
      },
      events: [
        {
          id: "d4-e1",
          time: "07:30 – 08:20",
          type: "hotel",
          title: "酒店热早餐、退房并寄存行李",
          titleEn: "Holiday Inn Express Philadelphia-Midtown",
          address: "1305 Walnut St, Philadelphia, PA 19107",
          prevAddress: "",
          transitFromPrev: "酒店含免费热早餐，吃饱后退房寄存箱子",
          travelMode: "walking",
          durationNote: "08:25 轻装出门",
          details: "护照、学生证和电子票设备随身携带。"
        },
        {
          id: "d4-e2",
          time: "08:45 – 09:45",
          type: "attraction",
          title: "独立宫（早间 Open House 时段）",
          titleEn: "Independence Hall",
          address: "520 Chestnut St, Philadelphia, PA 19106",
          prevAddress: "1305 Walnut St, Philadelphia, PA 19107",
          transitFromPrev: "沿 Walnut/Chestnut St 步行约 15 分钟（天冷可 Uber 5 分钟）",
          travelMode: "walking",
          durationNote: "08:45 至 5th St 南侧安检口排队，09:00 开放",
          details: "按 NPS 冬季常规规则，09:00–10:30 为免票先到先入 Open House 时段（10:40 后需 Recreation.gov $1 导览票）。出发前请点官网确认 12/21 当日政策。",
          ticketInfo: "核实 09:00–10:30 免票 Open House（若改预约制，前一日 17:00 在 Recreation.gov $1 放票）",
          bookingUrl: "https://www.nps.gov/inde",
          bookingLabel: "核实 NPS 官网公告"
        },
        {
          id: "d4-e3",
          time: "09:45 – 10:25",
          type: "attraction",
          title: "自由钟中心",
          titleEn: "Liberty Bell Center",
          address: "526 Market St, Philadelphia, PA 19106",
          prevAddress: "Independence Hall, 520 Chestnut St, Philadelphia, PA",
          transitFromPrev: "穿过广场步行 2 分钟",
          travelMode: "walking",
          durationNote: "约 30–40 分钟，10:25 准时撤离",
          details: "每日 09:00–17:00 开放。",
          ticketInfo: "免费免票，现场过安检进入"
        },
        {
          id: "d4-e4",
          time: "10:30 – 11:15",
          type: "transport",
          title: "回酒店取行李 → 打车前往 30th Street Station",
          titleEn: "Hotel Pickup → Philadelphia 30th Street Station",
          address: "2955 Market St, Philadelphia, PA 19104",
          prevAddress: "1305 Walnut St, Philadelphia, PA 19107",
          transitFromPrev: "回酒店取箱后立即打车 Uber/Taxi 10–15 分钟至车站",
          travelMode: "driving",
          durationNote: "目标 11:10–11:20 进站，候车并打包火车午餐",
          details: "车站内买好三明治、水果与热饮，列车 12:33 发车刚好跨过午餐。"
        },
        {
          id: "d4-e5",
          time: "12:33 – 18:03",
          type: "train",
          trainId: "train-phl-bos",
          title: "Amtrak Acela 2156：费城 → 波士顿南站",
          titleEn: "PHL 12:33 → BOS 18:03",
          address: "700 Atlantic Ave, Boston, MA 02110",
          prevAddress: "30th Street Station, Philadelphia, PA 19104",
          transitFromPrev: "Amtrak Acela 2156 高速列车直达 Boston South Station",
          travelMode: "transit",
          durationNote: "5 小时 30 分（17:54 停 Back Bay，18:03 抵南站）",
          details: "提前 30 分钟到站候车，站台公布后尽早排队，发车前 3 分钟关闭闸口。"
        },
        {
          id: "d4-e6",
          time: "18:10 – 18:35",
          type: "hotel",
          title: "南站打车入住波士顿酒店",
          titleEn: "Canopy by Hilton Boston Downtown",
          address: "99 Blackstone St, Boston, MA 02109",
          prevAddress: "Boston South Station, 700 Atlantic Ave, Boston, MA",
          transitFromPrev: "带行李直接出站打车约 8–10 分钟直达酒店门口（约 1 英里，$10–15）",
          travelMode: "driving",
          durationNote: "18:35 前办好入住，连住 3 晚至 12/24",
          details: "紧邻 Faneuil Hall 与 North End，下楼即可吃热晚饭。"
        },
        {
          id: "d4-e7",
          time: "18:45 – 19:45",
          type: "dining",
          mealSlotId: "d4-dinner",
          mealLabel: "晚餐",
          title: "酒店周边热晚餐",
          titleEn: "Dinner Steps from 99 Blackstone St",
          address: "41 Union St, Boston, MA 02108",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "出酒店步行 1–6 分钟",
          travelMode: "walking",
          durationNote: "吃完早点回房休息",
          details: "刚坐完长途火车，选步行 3 分钟内暖胃热食最轻松。",
          recommendations: [
            {
              name: "Union Oyster House（蛤蜊浓汤与海鲜）",
              nameEn: "41 Union St",
              note: "距酒店步行 2 分钟，美国历史最悠久餐厅，热浓汤暖身",
              address: "41 Union St, Boston, MA 02108"
            },
            {
              name: "Rose Town Kitchen & Bar（酒店一楼）",
              nameEn: "99 Blackstone St",
              note: "就在酒店内部一楼，不用出门吹风",
              address: "99 Blackstone St, Boston, MA 02109"
            },
            {
              name: "Carmelina's（North End 意餐）",
              nameEn: "289 Hanover St",
              note: "步行 6 分钟，手工意面与海鲜炖菜（建议提前订座）",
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
      dateShort: "12.22",
      weekdayShort: "周二",
      weekday: "周二 Tue",
      city: "剑桥",
      cityEn: "Cambridge (Harvard + MIT)",
      overviewTitle: "今日行程：剑桥（Harvard + MIT）",
      hotelId: "hotel-bos",
      weather: "寒冷有风 · 4–6°C / -3°C",
      sunset: "16:15",
      planB: {
        title: "雨雪 / 强风 Plan B",
        summary: "使用地铁红线 + MIT 室内走廊最大化减少吹风：",
        steps: [
          "早间酒店打 Uber 直达 Harvard Art Museums 门口（约 16–20 分钟），只在避风屋檐外短拍庭院。",
          "哈佛广场吃热食后进 Harvard 红线地铁直坐 2 站到 Kendall/MIT，出站 2 分钟即进 MIT 博物馆。",
          "逛完博物馆走 MIT Infinite Corridor（无限走廊）室内穿行校园。"
        ],
        spots: []
      },
      events: [
        {
          id: "d5-e1",
          time: "08:45 – 09:20",
          type: "transport",
          title: "酒店出发前往哈佛庭院",
          titleEn: "99 Blackstone St → Harvard Yard",
          address: "Harvard Yard, Cambridge, MA 02138",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "推荐酒店打 Uber/Lyft 过河直达（约 16–20 分钟）；地铁备选：步行去 Park St 换红线至 Harvard",
          travelMode: "driving",
          durationNote: "避开早晨多次换乘，省力准时",
          details: "直达哈佛广场边缘即可进庭院。"
        },
        {
          id: "d5-e2",
          time: "09:20 – 10:00",
          type: "attraction",
          title: "哈佛庭院漫步",
          titleEn: "Harvard Yard · John Harvard Statue · Widener Library",
          address: "Massachusetts Ave, Cambridge, MA 02138",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "庭院内平地步行",
          travelMode: "walking",
          durationNote: "40 分钟打卡雕像与图书馆外观",
          details: "10:00 博物馆开门后立即进入室内。",
          ticketInfo: "户外区域免费参观"
        },
        {
          id: "d5-e3",
          time: "10:00 – 12:00",
          type: "attraction",
          title: "哈佛艺术博物馆",
          titleEn: "Harvard Art Museums",
          address: "32 Quincy St, Cambridge, MA 02138",
          prevAddress: "Harvard Yard, Cambridge, MA 02138",
          transitFromPrev: "从 Widener 图书馆旁出校园步行约 3 分钟",
          travelMode: "walking",
          durationNote: "周二至周日 10:00–17:00，玻璃中庭暖和明亮",
          details: "涵盖欧洲名画、中国古代玉器青铜器与敦煌壁画。",
          ticketInfo: "面向所有公众 100% 免费，无需购票（临行确认无节日临时调整）",
          bookingUrl: "https://harvardartmuseums.org",
          bookingLabel: "Harvard Art Museums 官网"
        },
        {
          id: "d5-e4",
          time: "12:05 – 13:15",
          type: "dining",
          mealSlotId: "d5-lunch",
          mealLabel: "午餐",
          title: "哈佛广场热汤面 / 中餐午餐",
          titleEn: "Harvard Square Lunch",
          address: "1105 Massachusetts Ave, Cambridge, MA 02138",
          prevAddress: "Harvard Art Museums, 32 Quincy St, Cambridge, MA",
          transitFromPrev: "出馆步行 4–6 分钟至 Mass Ave 餐饮街",
          travelMode: "walking",
          durationNote: "吃饱暖身再去 MIT",
          details: "附近热汤面、中餐馆集中，也可自行修改为想吃的餐厅。",
          recommendations: [
            {
              name: "Chef Zhang Cuisine & Bar（老张湘菜/牛肉面）",
              nameEn: "1105 Massachusetts Ave",
              note: "步行 5 分钟，炖牛肉汤面与家常菜（可做不辣）",
              address: "1105 Massachusetts Ave, Cambridge, MA 02138"
            },
            {
              name: "Hong Kong Restaurant（老牌馄饨面）",
              nameEn: "1238 Massachusetts Ave",
              note: "步行 4 分钟，老店热馄饨汤面、酸辣汤",
              address: "1238 Massachusetts Ave, Cambridge, MA 02138"
            },
            {
              name: "Too Hot / Dumpling House",
              nameEn: "18 Eliot St / 950 Mass Ave",
              note: "川滇米线热菜或北方水饺小笼包",
              address: "18 Eliot St, Cambridge, MA 02138"
            }
          ]
        },
        {
          id: "d5-e5",
          time: "13:15 – 13:30",
          type: "transport",
          title: "地铁红线：Harvard → Kendall/MIT",
          titleEn: "MBTA Red Line (2 stops)",
          address: "314 Main St, Cambridge, MA 02142",
          prevAddress: "Harvard Square, Cambridge, MA 02138",
          transitFromPrev: "乘红线仅坐 2 站（约 7 分钟），直接闸机刷非接触信用卡或 Apple Pay",
          travelMode: "transit",
          durationNote: "出站步行 2 分钟即达 MIT 博物馆",
          details: "免买实体交通卡，可直接刷卡或 Apple Pay 进出。"
        },
        {
          id: "d5-e6",
          time: "13:30 – 15:15",
          type: "attraction",
          title: "麻省理工博物馆",
          titleEn: "MIT Museum",
          address: "314 Main St, Cambridge, MA 02142",
          prevAddress: "Kendall/MIT Station, Cambridge, MA",
          transitFromPrev: "出地铁站步行 2 分钟",
          travelMode: "walking",
          durationNote: "每日 10:00–17:00（16:30 最后入场）",
          details: "机器人、AI、海洋工程与全息展互动性极强。",
          ticketInfo: "成人 $20 / 65+长者 $15 / 大学生凭证 $10（建议提前官网购票并带学生证）",
          bookingUrl: "https://mitmuseum.mit.edu",
          bookingLabel: "MIT Museum 购票"
        },
        {
          id: "d5-e7",
          time: "15:15 – 16:15",
          type: "attraction",
          title: "MIT 大穹顶 · Killian Court · Stata Center",
          titleEn: "MIT Great Dome · Killian Court · Stata Center",
          address: "32 Vassar St, Cambridge, MA 02139",
          prevAddress: "MIT Museum, 314 Main St, Cambridge, MA",
          transitFromPrev: "校园内步行约 8–10 分钟（赶在 16:15 日落前拍完外观）",
          travelMode: "walking",
          durationNote: "怕冷可由 Bldg 10 Infinite Corridor 室内穿行",
          details: "拍完大穹顶草坪与奇幻倾斜建筑 Stata Center 后即收工。",
          ticketInfo: "校园外观与公共走廊免费开放"
        },
        {
          id: "d5-e8",
          time: "16:15 – 17:00",
          type: "attraction",
          isOptional: true,
          title: "MIT List 视觉艺术中心（可选）",
          titleEn: "MIT List Visual Arts Center (Bldg E15)",
          address: "20 Ames St, Cambridge, MA 02139",
          prevAddress: "Stata Center, 32 Vassar St, Cambridge, MA",
          transitFromPrev: "步行约 6 分钟（若天黑疲惫可略过）",
          travelMode: "walking",
          durationNote: "周二常规 12:00–18:00 开放",
          details: "官网公布圣诞闭馆为 12/24–25 及 12/31–1/1，12/22 常规开放（行前复核官网最新展期）。",
          ticketInfo: "免费入场，小巧当代展馆",
          bookingUrl: "https://listart.mit.edu",
          bookingLabel: "MIT List 官网"
        },
        {
          id: "d5-e9",
          time: "17:15 – 18:45",
          type: "dining",
          mealSlotId: "d5-dinner",
          mealLabel: "晚餐",
          title: "剑桥 / 波士顿中国城或酒店旁热晚餐",
          titleEn: "Dinner (Kendall Sq / Chinatown / North End)",
          address: "99 Blackstone St, Boston, MA 02109",
          prevAddress: "MIT Campus, Cambridge, MA 02139",
          transitFromPrev: "打车回波士顿中国城或酒店旁约 12–15 分钟（或地铁红线 3 站到 Park St / Downtown Crossing）",
          travelMode: "driving",
          durationNote: "19:00 前后回 Canopy 酒店休息",
          details: "逛完天已黑，尽早吃口热面或意面回房。",
          recommendations: [
            {
              name: "波士顿唐人街热汤面 / 粤菜",
              nameEn: "Boston Chinatown (Beach St)",
              note: "红线 3 站或打车 12 分钟即达，中餐选择极多",
              address: "Beach St & Harrison Ave, Boston, MA 02111"
            },
            {
              name: "The Daily Catch（North End 海鲜意面）",
              nameEn: "323 Hanover St",
              note: "酒店旁步行 5 分钟，墨鱼面与蛤蜊意面（注意是否仅收现金）",
              address: "323 Hanover St, Boston, MA 02113"
            },
            {
              name: "Tatte Bakery（Kendall Sq 热汤简餐）",
              nameEn: "318 Third St, Cambridge",
              note: "MIT 旁步行 3 分钟，想就近喝热汤吃简餐极方便",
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
      dateShort: "12.23",
      weekdayShort: "周三",
      weekday: "周三 Wed",
      city: "波士顿市区",
      cityEn: "Boston Back Bay · Beacon Hill · Freedom Trail",
      overviewTitle: "今日行程：波士顿市区",
      hotelId: "hotel-bos",
      weather: "晴冷 · 4–6°C / -3°C",
      sunset: "16:15",
      planB: {
        title: "雨雪 / 路面湿滑 Plan B",
        summary: "Beacon Hill 鹅卵石雨雪天易滑，优先保住宏伟室内建筑：",
        steps: [
          "多留时间给波士顿公共图书馆（暖和且可休息），省略 Newbury 街露天购物。",
          "打车直达麻省议会大厦室内参观 → 打车进 Old State House 室内展馆 → 钻进全室内的 Quincy Market 逛集市并喝热汤。"
        ],
        spots: []
      },
      events: [
        {
          id: "d6-e1",
          time: "08:35 – 09:00",
          type: "transport",
          title: "酒店乘绿线或打车至 Copley Square",
          titleEn: "Haymarket → Copley Square",
          address: "700 Boylston St, Boston, MA 02116",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "酒店旁 Haymarket 站乘绿线直达 Copley（约 15 分钟，Apple Pay 刷卡）；或打车 12–15 分钟",
          travelMode: "transit",
          durationNote: "09:00 图书馆开门到达，之后一路往酒店方向走",
          details: "由远及近安排，下午越逛离酒店越近。"
        },
        {
          id: "d6-e2",
          time: "09:00 – 10:00",
          type: "attraction",
          title: "波士顿公共图书馆",
          titleEn: "Boston Public Library (Central Library)",
          address: "700 Boylston St, Boston, MA 02116",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "Copley 站出口正对面",
          travelMode: "walking",
          durationNote: "周三常规 09:00–20:00",
          details: "重点参观 McKim 古典大楼庭院与二楼 Bates Hall 拱顶阅览室。",
          ticketInfo: "免费对外开放（临行确认 12 月节日无微调）",
          bookingUrl: "https://www.bpl.org",
          bookingLabel: "BPL 官网"
        },
        {
          id: "d6-e3",
          time: "10:00 – 11:15",
          type: "attraction",
          title: "三一教堂外观 & Newbury Street",
          titleEn: "Trinity Church · Copley Square · Newbury Street",
          address: "206 Clarendon St, Boston, MA 02116",
          prevAddress: "Boston Public Library, 700 Boylston St, Boston, MA",
          transitFromPrev: "过街即到三一教堂，拐弯即进入 Newbury St（总步距约 10 分钟平路）",
          travelMode: "walking",
          durationNote: "红砖街区圣诞橱窗多，累了可进咖啡店暖手",
          details: "教堂外观与玻璃大厦同框打卡后逛红砖街区。",
          ticketInfo: "街区外观免费漫步"
        },
        {
          id: "d6-e4",
          time: "11:30 – 12:15",
          type: "attraction",
          title: "公共花园 → Beacon Hill → Acorn Street",
          titleEn: "Public Garden · Beacon Hill · Acorn Street",
          address: "Acorn St, Boston, MA 02108",
          prevAddress: "Newbury St & Arlington St, Boston, MA",
          transitFromPrev: "穿过公共花园步行约 15 分钟（若冷直接 Uber 5 分钟送到 Charles St）",
          travelMode: "walking",
          durationNote: "鹅卵石路面易滑，穿防滑靴慢走留影",
          details: "打卡红砖街区与经典小巷 Acorn St 后下山吃饭。",
          ticketInfo: "公共街区免费"
        },
        {
          id: "d6-e5",
          time: "12:15 – 13:15",
          type: "dining",
          mealSlotId: "d6-lunch",
          mealLabel: "午餐",
          title: "Beacon Hill / Back Bay 午餐",
          titleEn: "Charles St / Back Bay Lunch",
          address: "70 Charles St, Boston, MA 02114",
          prevAddress: "Acorn St, Boston, MA 02108",
          transitFromPrev: "下坡步行 2 分钟即到 Charles St",
          travelMode: "walking",
          durationNote: "室内吃暖热午餐休息 1 小时",
          details: "可按喜好自选或自定义编辑餐厅。",
          recommendations: [
            {
              name: "Tatte Bakery & Café（Beacon Hill）",
              nameEn: "70 Charles St",
              note: "人气玻璃窗咖啡馆，供应热番茄汤、北非蛋与热咖啡",
              address: "70 Charles St, Boston, MA 02114"
            },
            {
              name: "The Paramount",
              nameEn: "44 Charles St",
              note: "老牌社区餐馆，热汤、暖意三明治份量足",
              address: "44 Charles St, Boston, MA 02114"
            },
            {
              name: "Luke's Lobster Back Bay（若上午先在 Back Bay 吃）",
              nameEn: "75 Exeter St",
              note: "热蛤蜊浓汤与龙虾卷，离图书馆与 Newbury 更近",
              address: "75 Exeter St, Boston, MA 02116"
            }
          ]
        },
        {
          id: "d6-e6",
          time: "13:15 – 14:00",
          type: "attraction",
          title: "麻省议会大厦 & 波士顿公园",
          titleEn: "Massachusetts State House · Boston Common",
          address: "24 Beacon St, Boston, MA 02133",
          prevAddress: "70 Charles St, Boston, MA 02114",
          transitFromPrev: "上坡缓行约 8 分钟（或打车 3 分钟）",
          travelMode: "walking",
          durationNote: "周三工作日 09:00–17:00 开放（10:00–15:30 可自助入内）",
          details: "看金顶外观后穿过 Boston Common 接上自由之路。",
          ticketInfo: "1–10 人散客免费自助入内（General Hooker 门安检，带护照/ID）",
          bookingUrl: "https://www.sec.state.ma.us",
          bookingLabel: "州议会官网"
        },
        {
          id: "d6-e7",
          time: "14:00 – 16:30",
          type: "attraction",
          title: "自由之路核心中段（至法尼尔厅）",
          titleEn: "Freedom Trail · Old South · Old State House · Faneuil Hall",
          address: "206 Washington St, Boston, MA 02108",
          prevAddress: "Massachusetts State House, 24 Beacon St, Boston, MA",
          transitFromPrev: "各历史点之间步行仅 2–5 分钟，越走离酒店越近",
          travelMode: "walking",
          durationNote: "注意 16:15 日落及 17:00 闭馆；不去河北岸 Bunker Hill",
          details: "路线：Park Street Church → Granary Burying Ground → King's Chapel → Old South Meeting House → Old State House（周三 10:00–17:00 开放，12/24 起闭馆）→ Faneuil Hall / Quincy Market（食品大厅至 21:00）。体力充沛可顺走 North End：Paul Revere House（冬季 16:15 最早关门）与 Old North Church（17:00 关门）。",
          ticketInfo: "街景墓园免费；Old State House + Old South 室内展馆需购门票或联票",
          bookingUrl: "https://www.revolutionaryspaces.org",
          bookingLabel: "Old State House 官网"
        },
        {
          id: "d6-e8",
          time: "17:00 – 18:35",
          type: "dining",
          mealSlotId: "d6-dinner",
          mealLabel: "晚餐",
          title: "昆西市场 / 酒店旁热晚餐",
          titleEn: "Quincy Market / North End Dinner",
          address: "4 South Market St, Boston, MA 02109",
          prevAddress: "Faneuil Hall Marketplace, Boston, MA 02109",
          transitFromPrev: "距 99 Blackstone St 酒店仅 2–5 分钟步距",
          travelMode: "walking",
          durationNote: "19:00 前回房整理回纽约行李",
          details: "吃完散步 3 分钟回酒店。",
          recommendations: [
            {
              name: "Boston Chowda Co.（昆西市场室内）",
              nameEn: "Quincy Market, 4 S Market St",
              note: "热蛤蜊浓汤配龙虾卷，周三开至晚间且全室内暖和",
              address: "Quincy Market, 4 S Market St, Boston, MA 02109"
            },
            {
              name: "Trattoria Il Panino（North End）",
              nameEn: "283 Parmenter St",
              note: "步行 6 分钟，热手工意面与经典意菜",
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
      dateShort: "12.24",
      weekdayShort: "周四",
      weekday: "周四 Thu",
      city: "波士顿 → 纽约",
      cityEn: "Boston → NYC",
      overviewTitle: "今日行程：波士顿 → 纽约",
      hotelId: "hotel-bos",
      weather: "晴冷 · 3–5°C（平安夜）",
      sunset: "16:16",
      planB: {
        title: "下雪 / 早店未开 Plan B",
        summary: "不冒雪外出觅食，确保万无一失搭上 11:40 列车：",
        steps: [
          "直接在酒店一楼 Rose Town Kitchen & Bar（06:30 起营业）吃热早餐。",
          "09:15 退房后大堂叫 Uber/Taxi 提前去 South Station 候车厅休息。"
        ],
        spots: []
      },
      events: [
        {
          id: "d7-e1",
          time: "08:00 – 09:15",
          type: "dining",
          mealSlotId: "d7-breakfast",
          mealLabel: "早餐",
          title: "North End 早咖啡甜点 / 酒店早餐（避开 Public Market）",
          titleEn: "North End Morning Walk & Breakfast",
          address: "236 Hanover St, Boston, MA 02113",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "出酒店步行 3–6 分钟即入 Hanover St",
          travelMode: "walking",
          durationNote: "重要避坑：Boston Public Market 12/24 推迟至 11:00 开门，早上不要去",
          details: "官网显示 Boston Public Market 平安夜营业时间为 11:00–15:00。上午改逛酒店旁早开的 North End 意式咖啡/甜点店，顺便买盒 Cannoli 带上火车吃（酒店一楼餐厅 06:30 起稳开）。",
          recommendations: [
            {
              name: "Rose Town Kitchen & Bar（酒店一楼）",
              nameEn: "99 Blackstone St",
              note: "06:30 起营业，热早餐最稳妥，无需找店",
              address: "99 Blackstone St, Boston, MA 02109"
            },
            {
              name: "Thinking Cup / Caffè Vittoria",
              nameEn: "236 Hanover St",
              note: "步行 4 分钟，早间热意式咖啡与可颂（临行核实平安夜开店时间）",
              address: "236 Hanover St, Boston, MA 02113"
            },
            {
              name: "Mike's Pastry / Modern Pastry",
              nameEn: "300 Hanover St",
              note: "步行 5 分钟，通常 08:00–08:30 开门，可顺手买 Cannoli 火车上吃",
              address: "300 Hanover St, Boston, MA 02113"
            }
          ]
        },
        {
          id: "d7-e2",
          time: "09:15 – 09:40",
          type: "hotel",
          title: "回酒店取行李、核对证件退房",
          titleEn: "Canopy by Hilton Checkout",
          address: "99 Blackstone St, Boston, MA 02109",
          prevAddress: "236 Hanover St, Boston, MA 02113",
          transitFromPrev: "步行约 4 分钟回酒店",
          travelMode: "walking",
          durationNote: "25 分钟从容退房，检查护照与电子票",
          details: "确认不遗落充电线、证件与随身包。"
        },
        {
          id: "d7-e3",
          time: "09:40 – 10:10",
          type: "transport",
          title: "打车前往 Boston South Station",
          titleEn: "Canopy Hotel → Boston South Station",
          address: "700 Atlantic Ave, Boston, MA 02110",
          prevAddress: "99 Blackstone St, Boston, MA 02109",
          transitFromPrev: "Uber/Lyft 或出租车约 8–12 分钟（留足 30 分钟路况缓冲）",
          travelMode: "driving",
          durationNote: "约 10:10 进站（留足 90 分钟平安夜登车缓冲）",
          details: "进站后买好热茶与午餐点心准备带上火车。"
        },
        {
          id: "d7-e4",
          time: "11:40 – 16:05",
          type: "train",
          trainId: "train-bos-nyc",
          title: "Amtrak Northeast Regional 173：波士顿 → 纽约",
          titleEn: "BOS 11:40 → NYP 16:05",
          address: "351 W 31st St, New York, NY 10001",
          prevAddress: "Boston South Station, 700 Atlantic Ave, Boston, MA",
          transitFromPrev: "Amtrak Northeast Regional 173 直达纽约 Moynihan Train Hall / Penn Station",
          travelMode: "transit",
          durationNote: "4 小时 25 分 · 发车前 3 分钟关闭闸口",
          details: "经停 Back Bay 11:46 / Route 128 11:57 / Providence 12:21 / New Haven 14:07 / Stamford 15:01，16:05 抵纽约。"
        }
      ]
    }
  ],

  transitGuides: [
    {
      city: "Washington, DC · WMATA 地铁与打车",
      badge: "SmarTrip + 闪付",
      points: [
        "iPhone 可直接在 Apple Wallet 添加虚拟 SmarTrip 交通卡并开启 Express Transit（快捷交通模式），不解锁直接碰闸机进出。",
        "DC 地铁与公交也支持直接刷非接触式 Visa/Mastercard 实体卡或手机 Apple Pay 进站（母女两人须各自刷不同的卡或手机）。",
        "12/18 晚 20:00 抵 IAD 机场建议直接 Uber/Lyft（$52–68）或出租车到酒店；市区去国会山可坐蓝/橙/银线从 Farragut West 直达 Capitol South。"
      ]
    },
    {
      city: "Philadelphia 费城 · SEPTA 与打车",
      badge: "支持信用卡/Apple Pay",
      points: [
        "SEPTA 地铁与公交支持直接刷非接触式信用卡、Apple Pay 或 Google Pay（含 Apple Pay Express Mode），不用再买实体 SEPTA Key 卡。",
        "同样需一人一卡/一手机过闸。",
        "12/20 酒店至 Barnes Foundation、艺术博物馆至 LOVE Park 距离较长且冬季风冷，建议直接打车（单程约 8 分钟 / $9–14）。"
      ]
    },
    {
      city: "Boston 波士顿 · MBTA 与打车",
      badge: "直接刷卡 Tap-to-Pay",
      points: [
        "波士顿地铁（T）已全面支持直接用带芯片信用卡或手机 Apple Pay 拍闸机进出（无需购买 CharlieCard）。",
        "12/22 剑桥核心串联红线 Red Line（Harvard ↔ Kendall/MIT 仅 2 站约 7 分钟）；12/23 市中心可从酒店旁 Haymarket 坐绿线直达 Copley。",
        "往返 Boston South Station 仅约 1 英里，带行李直接出租车或 Uber/Lyft 8–10 分钟直达。"
      ]
    }
  ],

  weatherAndPacking: {
    climateSummary: [
      {
        city: "华盛顿 DC（12/18–20）",
        temp: "7–9°C / -1–1°C",
        sunset: "16:48",
        tip: "国家广场极其空旷风大，戴毛线帽与手套。"
      },
      {
        city: "费城（12/20–21）",
        temp: "7–8°C / -1°C",
        sunset: "16:44",
        tip: "室内暖气足、室外冷，推荐易脱穿毛衣/抓绒内搭。"
      },
      {
        city: "波士顿（12/21–24）",
        temp: "4–6°C / -3– -2°C",
        sunset: "16:15",
        tip: "海风偏刺骨且天黑极早，防风长款羽绒服 + 防滑防水靴。"
      }
    ],
    urgentBookings: [
      {
        id: "chk-u1",
        title: "预约 DC 国会大厦导览 (12/19 周六 09:00–09:30)",
        detail: "免费但周六极紧俏，立即前往 visitthecapitol.gov 预约。",
        url: "https://www.visitthecapitol.gov"
      },
      {
        id: "chk-u2",
        title: "预约 DC 国会图书馆免费入场票 (12/19 周六 11:00)",
        detail: "周日周一闭馆必须周六去；30 天窗口已开，前往 loc.gov/visit。",
        url: "https://www.loc.gov/visit"
      },
      {
        id: "chk-u3",
        title: "[可选] 预约航空航天博物馆免费门票 (12/19 约 15:00)",
        detail: "免费但必须提前预约 Timed-Entry Pass，前往 airandspace.si.edu。",
        url: "https://airandspace.si.edu"
      },
      {
        id: "chk-u4",
        title: "核实 Barnes ($5学生/$30成人) & 费城艺术馆 ($14学生/$30成人)",
        detail: "Barnes 学生票如官网无直接选项可致电 +1 215-278-7000；务必携带大学学生证。",
        url: "https://www.barnesfoundation.org/plan-your-visit"
      },
      {
        id: "chk-u5",
        title: "临行前核实 12/21 独立宫 09:00–10:30 Open House 规则",
        detail: "如当日改全天预约制，提前一天 17:00 在 Recreation.gov 花 $1 抢定时票。",
        url: "https://www.nps.gov/inde"
      },
      {
        id: "chk-u6",
        title: "预订 12/22 MIT 博物馆门票（成人 $20 / 学生 $10）",
        detail: "前往 mitmuseum.mit.edu；顺手核查哈佛艺术馆、波士顿图书馆节日无临时闭馆。",
        url: "https://mitmuseum.mit.edu"
      }
    ],
    preTripPrep: [
      { id: "chk-p1", title: "手机安装 Amtrak 官方 App 并登录，开启列车站台通知" },
      { id: "chk-p2", title: "在「工具箱 -> Amtrak 车票」中绑定本地电子票 PDF/截图与预订号" },
      { id: "chk-p3", title: "在 Apple 钱包添加 DC SmarTrip 卡，确保母女各自有闪付卡或 Apple Pay" },
      { id: "chk-p4", title: "装好 Uber、Lyft 与 Google Maps 并在当地保持定位权限开启" },
      { id: "chk-p5", title: "12/17 查看准确天气预报，若遇雨雪在对应日程开启 Plan B" }
    ],
    packingList: [
      { id: "chk-k1", title: "护照原件 + 有效大学学生证（现场购买优惠票必验）" },
      { id: "chk-k2", title: "酒店确认号 + 多张非接触芯片 Visa/Mastercard 银行卡" },
      { id: "chk-k3", title: "防风防水羽绒服 + 易脱穿抓绒/羊绒内搭" },
      { id: "chk-k4", title: "毛线帽、触屏手套、围巾、厚羊毛袜、防滑鞋靴" },
      { id: "chk-k5", title: "轻便保温杯（过博物馆和车站安检前倒空，进馆再接温水）" },
      { id: "chk-k6", title: "充电宝、数据线、美标插头、暖宝宝、个人常备药与保湿霜" }
    ]
  },

  helpCards: [
    {
      id: "hc-luggage-before",
      tag: "酒店 · 提前寄存",
      cn: "提前到店寄存行李",
      en: "Hello! We have a reservation checking in later today. Could we store our luggage here until check-in? Thank you!",
      phoneticNote: "适用：12/20 上午抵达费城酒店时向前台出示"
    },
    {
      id: "hc-luggage-after",
      tag: "酒店 · 退房存包",
      cn: "退房后寄存行李",
      en: "Hello! We just checked out today. May we leave our suitcases here until around 10:45 AM before catching our train?",
      phoneticNote: "适用：12/21 上午费城退房时向前台出示"
    },
    {
      id: "hc-amtrak-gate",
      tag: "Amtrak 车站",
      cn: "询问登车口 / 站台",
      en: "Excuse me, could you tell me which track or gate our Amtrak train is departing from, and where the line starts?",
      phoneticNote: "适用：Union Station / 30th St / South Station 询问车站工作人员"
    },
    {
      id: "hc-student-ticket",
      tag: "博物馆购票",
      cn: "买 1 张成人票 + 1 张大学生票",
      en: "Hi! We would like two tickets please: one regular adult ticket, and one college student ticket (here is the student ID).",
      phoneticNote: "适用：Barnes / 费城艺术馆 / MIT 博物馆窗口购票"
    },
    {
      id: "hc-hot-water",
      tag: "餐厅暖水",
      cn: "请给温水/热水，不要冰块",
      en: "Excuse me, could we please have two cups of hot water (or warm water with NO ice)? Thank you so much!",
      phoneticNote: "美国餐厅默认给冰水，点单时直接展示此卡"
    },
    {
      id: "hc-restroom-lift",
      tag: "找路",
      cn: "请问洗手间 / 电梯在哪里",
      en: "Excuse me, where is the nearest restroom and elevator? Thank you!",
      phoneticNote: "适用：博物馆、车站与商场"
    }
  ]
};
