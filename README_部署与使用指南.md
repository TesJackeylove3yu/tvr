# 美东暖冬母女行 · 一站式旅行助手部署与使用指南

本项目包含完整双端响应式网页工程，同时打包好了一个**零依赖单文件离线版** [travel-assistant-offline.html](file:///d:/gmn/tvr/travel-assistant-offline.html)。

---

## 一、文件结构说明

- [index.html](file:///d:/gmn/tvr/index.html) / [styles.css](file:///d:/gmn/tvr/styles.css) / [app.js](file:///d:/gmn/tvr/app.js)：主网页工程（支持 PWA 安装到手机主屏幕 & 离线缓存）
- [data/trip-data.js](file:///d:/gmn/tvr/data/trip-data.js)：每日行程、酒店、Amtrak、餐饮推荐、天气与交通指南数据
- [vendor/qrcode.js](file:///d:/gmn/tvr/vendor/qrcode.js)：纯本地离线二维码生成器（无需联网即可生成同步二维码）
- [travel-assistant-offline.html](file:///d:/gmn/tvr/travel-assistant-offline.html)：单文件离线版，可单独通过微信 / AirDrop 发送保存
- [build_offline.py](file:///d:/gmn/tvr/build_offline.py)：若后续修改了行程或代码，运行 `python build_offline.py` 即可重新生成单文件离线版

---

## 二、手机与电脑双端访问方式

### 方式 A（最推荐）：部署成免费公网网址 + 加到手机主屏幕（PWA）

零构建工具、零服务器费用，手机浏览器直接打开并可离线缓存：

#### 1. GitHub Pages（免费稳定）
1. 在 GitHub 新建一个仓库（例如 `us-east-trip-2026`，可设 Public）。
2. 上传本文件夹内除 `Travel_Conversation_Handoff_Dec_2026.md`（若不想公开原交接文档）外的网页文件：`index.html`、`styles.css`、`app.js`、`sw.js`、`manifest.webmanifest`、`data/`、`vendor/`、`icons/`。
   > ⚠️ 千万不要把自己真实的 Amtrak PDF 或预订号放进公开仓库里；这些隐私内容请部署好之后只在你自己的手机和电脑浏览器里输入/上传，网页会自动把它们仅存在你的本机浏览器。
3. 进入仓库 **Settings → Pages → Build and deployment**：Source 选择 `Deploy from a branch`，Branch 选 `main` / `/ (root)`，保存。
4. 等待 1–2 分钟即会获得专属网址，如 `https://你的用户名.github.io/us-east-trip-2026/`。

#### 2. Vercel / Cloudflare Pages（拖拽即上线，适合想设私密访问链接）
1. 登录 [Vercel](https://vercel.com/) 或 [Cloudflare Pages](https://pages.cloudflare.com/)。
2. 新建静态站点，直接上传包含 `index.html` 的文件夹即可秒生成 `https://xxx.vercel.app` 或 `https://xxx.pages.dev` 网址。

#### 3. 添加到手机主屏幕（像原生 App 一样离线秒开）
- **iPhone (Safari)**：打开部署好的网址 → 点击底部「分享」图标 ⬆️ → 选择 **「添加到主屏幕 (Add to Home Screen)」**。首次打开后会自动注册离线缓存（Service Worker），之后在地铁无信号时也能查看全部日程和英文求助卡！
- **Android (Chrome)**：打开网址 → 右上角菜单 → 选择 **「安装应用 / 添加到主屏幕」**。

---

### 方式 B：单文件离线版（无需部署）

- 电脑端直接双击 [travel-assistant-offline.html](file:///d:/gmn/tvr/travel-assistant-offline.html) 即可用 Chrome/Edge/Safari 打开。
- 可通过 AirDrop、iCloud Drive 或文件管理发给手机（注：部分微信内置浏览器对本地 HTML 脚本与缓存支持受限，iPhone 建议存到系统「文件」App 或使用方式 A 的网址打开体验最佳）。

---

## 三、核心使用技巧

1. **点击跳转 Google Maps 导航**
   - 任何酒店名称、景点名称或餐厅旁的 `📍 Google Maps 导航` 都会直接拉起手机上的 Google Maps App（或电脑网页版）定位该地点。
   - 旁边的 `🧭 从上一站路线` 会按该段最舒适的出行方式（步行 / 地铁 / 打车）直接算出上一站到这里的导航路线。
2. **Amtrak 车票私密票夹**
   - 打开 `🎫 Amtrak 车票夹` 页签，把已购的 3 张 Amtrak 车票 **PDF 或二维码截图** 上传绑定到对应车次，并填好 6 位预订号与车厢座位。
   - **安全保障**：文件与确认号均存储在你当前浏览器的本地空间（IndexedDB / localStorage），绝不上传到任何服务器。
   - 在车站点击火车卡片上的 `🎫 打开本地电子票 / 二维码` 即可全屏亮票；也可一键复制预订号并点击 `🚆 去 Amtrak 查票` 跳转官方页面或查列车实时晚点。
3. **前一天调研后自定义第二天餐厅**
   - 每天的午餐/晚餐卡片里，除了预置顺路暖胃推荐外，点击 `✏️ 手动添加 / 修改餐厅` 输入店名、地址与用餐时间，保存后会自动生成专属 `Google Maps 导航` 按钮。
4. **电脑改完行程，1 秒扫码同步到手机**
   - 点击右上角 `📲 扫码同步`，电脑会生成一张包含你所有自定义餐厅、备忘、勾选进度与 Plan B 状态的二维码（如在网页部署址上，手机相机一扫即打开并自动合并数据；默认不同步隐私预订号，可按需勾选）。
   - 也可以随时点 `💾 导出 JSON 完整备份` 保存成文件发给妈妈的手机导入。
5. **妈妈专属：一键「大字模式」 & 「大字英文求助卡」**
   - 顶栏点 `🔍 大字模式` 整体放大字号与按钮。
   - 需要酒店提前寄存行李、退房存包、在车站问 Gate 或餐厅点温水不加冰时，打开 `🗣️ 大字英文求助卡` 全屏亮给工作人员看即可。

---

## 四、出发前（今日 2026-11-29 起）最急迫的待办提醒

1. **立即预约 DC 12/19（周六）免费门票**：
   - 国会大厦导览：[visitthecapitol.gov](https://www.visitthecapitol.gov)
   - 国会图书馆（周日周一闭馆，12/19 必去，提前 30 天窗口已开）：[loc.gov/visit](https://www.loc.gov/visit)
   - 如去航空航天博物馆（须预约免费定时票）：[airandspace.si.edu](https://airandspace.si.edu)
2. **核实费城学生票 & 买 MIT 门票**：
   - Barnes Foundation 持有效大学学生证仅 **$5**（若官网无学生购票入口可致电 `215-278-7000`），费城艺术博物馆学生票 **$14**，MIT 博物馆学生票 **$10**。
3. **注意 12/24 平安夜波士顿避坑**：
   - 官方公布 Boston Public Market 在 12/24 推迟至 **11:00–15:00** 营业，早上 8–9 点不会开门！本助手第 7 天已改为顺游酒店旁正常早开的 North End 咖啡馆/烘焙店或酒店 1 楼热早餐，并留足 10:10 到南站的 90 分钟大缓冲。
