# 美东行程 · 极简旅行助手部署与使用指南

本项目包含完整双端响应式网页工程，同时打包好了一个**零依赖单文件离线版** [travel-assistant-offline.html](file:///d:/gmn/tvr/travel-assistant-offline.html)。

---

## 一、文件结构说明

- [index.html](file:///d:/gmn/tvr/index.html) / [styles.css](file:///d:/gmn/tvr/styles.css) / [app.js](file:///d:/gmn/tvr/app.js)：主网页工程（极简黑白橙直边风格，支持 PWA 离线缓存）
- [data/trip-data.js](file:///d:/gmn/tvr/data/trip-data.js)：每日行程、酒店、Amtrak 车次（`Northeast Regional 120`、`Acela 2156`、`Northeast Regional 173`）、餐饮推荐、天气与交通指南数据
- [vendor/qrcode.js](file:///d:/gmn/tvr/vendor/qrcode.js)：纯本地离线二维码生成器
- [travel-assistant-offline.html](file:///d:/gmn/tvr/travel-assistant-offline.html)：单文件离线版，可单独保存或发给手机打开
- [build_offline.py](file:///d:/gmn/tvr/build_offline.py)：若后续修改了数据或样式，运行 `python build_offline.py` 即可重新打包离线单文件版

---

## 二、手机与电脑双端访问与部署

### 方式 A（推荐）：部署为网页地址 + 添加到手机主屏幕（PWA）

1. **GitHub Pages**：在 GitHub 新建仓库并上传 `index.html`、`styles.css`、`app.js`、`sw.js`、`manifest.webmanifest`、`data/`、`vendor/`、`icons/`，在 **Settings → Pages** 中启用 `main` 分支部署即可获得专属网址。
2. **Vercel / Cloudflare Pages**：直接拖入包含 `index.html` 的文件夹即可秒生成网址。
3. **添加到手机主屏幕**：iPhone Safari 点击底部分享按钮 →「添加到主屏幕」；Android Chrome 右上角菜单 →「安装应用 / 添加到主屏幕」。首次访问后即会自动离线缓存。

> 注意：不要把个人的 Amtrak 预订号或 PDF 电子票直接提交到公开仓库；请在部署完成后仅在自己的手机或电脑浏览器内输入/上传（只存本机，绝不上传服务器）。

### 方式 B：单文件离线版

直接用浏览器打开 [travel-assistant-offline.html](file:///d:/gmn/tvr/travel-assistant-offline.html)，或通过 AirDrop / 文件管理保存到手机。

---

## 三、界面与核心功能使用

1. **底部按天切换**：屏幕底部固定黑底白细线栏，显示 `D1`–`D7` 及日期星期，点击即可切换当天安排（若当前位于工具页，点击底栏任一天或顶栏「美东行程」标题即立刻返回行程）。
2. **顶部总览 + 折叠时间线**：
   - 顶部总览区标题为 `今日行程：xx市`，集中展示入住酒店（含 Google Maps、复制地址、本地确认号）、气温、日落时间与 `常规行程 / 室内 Plan B` 切换。
   - 下方时间线默认仅呈现 **时间 + 事项 + Google Maps / Amtrak 直达操作**；其余交通建议、耗时、票务规则、从上一站路线可按需点击 `+ 建议与细节` 展开。
   - 餐饮项支持隐藏/展开 `+ 推荐餐厅`，也可点 `自定义餐厅` 手动填写店名、地址与时间并自动生成 Google Maps 导航。
3. **右上角「工具箱」与「同步」**：
   - **工具箱**集成三大模块：`Amtrak 车票`（精确展示 `Northeast Regional 120`、`Acela 2156`、`Northeast Regional 173` 并支持本地绑定 PDF/截图与预订号）、`交通与清单`（三城地铁卡、抢票与打包勾选）、`英文求助卡`（全屏高对比度展示）。
   - **同步**：生成离线二维码、同步口令或导出/导入 JSON 备份，实现电脑改餐厅后手机扫码即合并。
