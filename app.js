(function () {
  "use strict";

  const DATA = window.TRIP_DATA;
  const STORAGE_KEY = "tvr_user_state_v1";
  const DEPLOY_BASE_KEY = "tvr_deploy_base_v1";
  const DB_NAME = "tvr_ticket_files_db";
  const DB_STORE = "tickets";

  const defaultState = {
    activeTab: "itinerary",
    activeDayId: "day-1",
    planB: {},
    customMeals: {},
    dayMemos: {},
    checklist: {},
    trainMeta: {},
    hotelMeta: {}
  };

  let state = loadState();
  let editingMealSlotId = null;
  let expandedAdvice = {};   // { [eventId]: boolean } -> default collapsed
  let expandedRecos = {};    // { [mealSlotId]: boolean } -> default hidden
  let expandedMemos = {};    // { [dayId]: boolean } -> default collapsed
  let toolboxOpen = false;
  let ticketMetaIndex = {};
  let activeBlobUrls = [];

  // ---------- Utilities ----------
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function mapsPlaceUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function mapsDirUrl(origin, destination, mode = "walking") {
    const validMode = ["walking", "transit", "driving"].includes(mode) ? mode : "walking";
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=${validMode}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(text, label = "内容") {
    if (!text) {
      showToast(`尚未填写${label}`);
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast(`已复制${label}：${text}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(`已复制${label}`);
      } catch {
        showToast("当前浏览器不支持自动复制，请手动复制");
      }
      ta.remove();
    }
  }

  function encodeBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeBase64Url(b64u) {
    let b64 = b64u.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  // ---------- Persistence ----------
  function structuredCloneCompat(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneCompat(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredCloneCompat(defaultState),
        ...parsed,
        planB: parsed.planB || {},
        customMeals: parsed.customMeals || {},
        dayMemos: parsed.dayMemos || {},
        checklist: parsed.checklist || {},
        trainMeta: parsed.trainMeta || {},
        hotelMeta: parsed.hotelMeta || {}
      };
    } catch {
      return structuredCloneCompat(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota issues
    }
  }

  // ---------- IndexedDB for Local Ticket Attachments ----------
  function openTicketDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE, { keyPath: "trainId" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function refreshTicketMetaIndex() {
    try {
      const db = await openTicketDB();
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).getAll();
      req.onsuccess = () => {
        const idx = {};
        for (const rec of req.result || []) {
          idx[rec.trainId] = {
            fileName: rec.fileName,
            fileType: rec.fileType,
            size: rec.size,
            updatedAt: rec.updatedAt
          };
        }
        ticketMetaIndex = idx;
        renderCurrentView();
      };
    } catch {
      // Ignore unavailable IndexedDB
    }
  }

  async function saveTicketFile(trainId, file) {
    try {
      const buf = await file.arrayBuffer();
      const db = await openTicketDB();
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put({
        trainId,
        fileName: file.name,
        fileType: file.type || "application/octet-stream",
        size: file.size,
        data: buf,
        updatedAt: Date.now()
      });
      await new Promise((res, rej) => {
        tx.oncomplete = res;
        tx.onerror = () => rej(tx.error);
      });
      ticketMetaIndex[trainId] = {
        fileName: file.name,
        fileType: file.type || "application/octet-stream",
        size: file.size,
        updatedAt: Date.now()
      };
      showToast(`已保存车票文件：${file.name}`);
      renderCurrentView();
    } catch {
      showToast("保存电子票失败，请重试");
    }
  }

  async function getTicketRecord(trainId) {
    const db = await openTicketDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).get(trainId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function deleteTicketFile(trainId) {
    try {
      const db = await openTicketDB();
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).delete(trainId);
      await new Promise((res, rej) => {
        tx.oncomplete = res;
        tx.onerror = () => rej(tx.error);
      });
      delete ticketMetaIndex[trainId];
      showToast("已移除本地车票附件");
      renderCurrentView();
    } catch {
      showToast("移除失败");
    }
  }

  // ---------- Navigation & Toolbox Menu ----------
  function setToolboxOpen(open) {
    toolboxOpen = open;
    const menu = document.getElementById("toolbox-menu");
    const btn = document.getElementById("btn-toolbox");
    if (menu) menu.classList.toggle("hidden", !open);
    if (btn) {
      btn.setAttribute("aria-expanded", String(open));
      btn.classList.toggle("active", open || state.activeTab !== "itinerary");
    }
  }

  function renderNavigation() {
    const btnToolbox = document.getElementById("btn-toolbox");
    const btnBack = document.getElementById("btn-back-itinerary");
    if (btnToolbox) {
      const labels = {
        tickets: "工具箱 · Amtrak",
        tools: "工具箱 · 清单",
        help: "工具箱 · 求助卡",
        itinerary: "工具箱"
      };
      btnToolbox.textContent = labels[state.activeTab] || "工具箱";
      btnToolbox.classList.toggle("active", toolboxOpen || state.activeTab !== "itinerary");
    }
    if (btnBack) {
      btnBack.classList.toggle("hidden", state.activeTab === "itinerary");
    }

    document.querySelectorAll(".toolbox-item[data-tab]").forEach((item) => {
      item.classList.toggle("active", item.dataset.tab === state.activeTab && item.dataset.tab !== "itinerary");
    });

    const bottomList = document.getElementById("bottom-day-list");
    if (bottomList) {
      bottomList.innerHTML = DATA.days
        .map((d) => {
          const isActive = state.activeTab === "itinerary" && d.id === state.activeDayId;
          return `
            <button type="button" class="day-tab-btn ${isActive ? "active" : ""}" data-day="${d.id}">
              <span class="d-num">D${d.dayNum}</span>
              <span class="d-date">${escapeHtml(d.dateShort)} ${escapeHtml(d.weekdayShort)}</span>
            </button>
          `;
        })
        .join("");

      const activeBtn = bottomList.querySelector(".day-tab-btn.active");
      if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
        activeBtn.scrollIntoView({ inline: "nearest", block: "nearest" });
      }
    }
  }

  // ---------- View Renderers ----------
  function renderCurrentView() {
    renderNavigation();
    const container = document.getElementById("main-content");
    if (!container) return;

    if (state.activeTab === "itinerary") {
      container.innerHTML = renderDayView(state.activeDayId);
    } else if (state.activeTab === "tickets") {
      container.innerHTML = renderTicketVaultView();
    } else if (state.activeTab === "tools") {
      container.innerHTML = renderToolsView();
    } else if (state.activeTab === "help") {
      container.innerHTML = renderHelpCardsView();
    }
  }

  function renderDayView(dayId) {
    const day = DATA.days.find((d) => d.id === dayId) || DATA.days[0];
    const hotel = DATA.hotels.find((h) => h.id === day.hotelId);
    const hotelMeta = state.hotelMeta[hotel.id] || {};
    const isRainMode = Boolean(state.planB[day.id]);
    const hotelQuery = `${hotel.name}, ${hotel.address}`;
    const memoVal = state.dayMemos[day.id] || "";
    const isMemoOpen = Boolean(expandedMemos[day.id]);

    return `
      <section class="overview-box" aria-label="今日总览">
        <div class="overview-head">
          <h1 class="overview-title">${escapeHtml(day.overviewTitle)}</h1>
          <span class="overview-date-tag">D${day.dayNum} · ${escapeHtml(day.date)} ${escapeHtml(day.weekdayShort)}</span>
        </div>

        <div class="overview-grid">
          <div class="overview-row">
            <span class="overview-label">入住酒店 · ${escapeHtml(hotel.nights)}</span>
            <span class="overview-value">${escapeHtml(hotel.name)}</span>
            <span class="small-note">${escapeHtml(hotel.address)}</span>
            ${
              hotelMeta.confCode
                ? `<span class="small-note" style="color:var(--orange); font-weight:700;">酒店确认号：${escapeHtml(hotelMeta.confCode)}</span>`
                : ""
            }
            <div class="action-row">
              <a class="btn-flat btn-orange" href="${mapsPlaceUrl(hotelQuery)}" target="_blank" rel="noopener noreferrer">Google Maps</a>
              <button class="btn-flat" type="button" data-copy="${escapeHtml(hotel.address)}" data-copy-label="酒店地址">复制地址</button>
              <button class="btn-flat btn-ghost" type="button" data-edit-hotel-conf="${hotel.id}">
                ${hotelMeta.confCode ? "修改确认号" : "记录确认号"}
              </button>
            </div>
          </div>

          <div class="overview-metrics">
            <div>
              <span class="overview-label">气温参考</span>
              <div class="overview-value">${escapeHtml(day.weather)}</div>
            </div>
            <div>
              <span class="overview-label">日落时间</span>
              <div class="overview-value">${escapeHtml(day.sunset)}</div>
            </div>
          </div>

          <div class="planb-row">
            <span class="overview-label" style="color:var(--ink);">天气备选切换</span>
            <div class="seg-switch" role="group" aria-label="Plan B 切换">
              <button type="button" class="${!isRainMode ? "active" : ""}" data-set-planb="${day.id}" data-val="0">常规行程</button>
              <button type="button" class="${isRainMode ? "active orange" : ""}" data-set-planb="${day.id}" data-val="1">室内 Plan B</button>
            </div>
          </div>
        </div>

        ${
          isRainMode
            ? `
          <div class="planb-detail">
            <strong>${escapeHtml(day.planB.title)}</strong>
            <div>${escapeHtml(day.planB.summary)}</div>
            <ul>
              ${day.planB.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
            </ul>
            ${
              day.planB.spots && day.planB.spots.length
                ? `<div class="action-row">
                     ${day.planB.spots
                       .map(
                         (sp) =>
                           `<a class="btn-flat btn-orange-outline" href="${mapsPlaceUrl(`${sp.nameEn}, ${sp.address}`)}" target="_blank" rel="noopener noreferrer">Google Maps · ${escapeHtml(sp.name)}</a>`
                       )
                       .join("")}
                   </div>`
                : ""
            }
          </div>
        `
            : ""
        }
      </section>

      <section aria-label="今日时间线">
        <div class="timeline-header">
          <h2 class="timeline-heading">时间线安排</h2>
          <span class="small-note">细节默认折叠，点击展开</span>
        </div>

        <div class="timeline-list">
          ${day.events.map((ev) => renderTimelineItem(day, ev)).join("")}
        </div>
      </section>

      <section class="memo-strip">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <button class="btn-flat btn-ghost" type="button" data-toggle-memo="${day.id}">
            ${isMemoOpen ? "− 收起当日备忘" : `+ 当日备忘${memoVal.trim() ? "（已填写）" : ""}`}
          </button>
        </div>
        ${
          isMemoOpen
            ? `<div style="margin-top:10px;">
                 <textarea class="input" rows="3" data-day-memo="${day.id}" placeholder="写下当日备忘，自动保存并可同步到手机…">${escapeHtml(memoVal)}</textarea>
               </div>`
            : ""
        }
      </section>
    `;
  }

  function renderTimelineItem(day, ev) {
    const typeClass = `is-${ev.type}`;
    const placeQuery = ev.titleEn && ev.address ? `${ev.titleEn}, ${ev.address}` : ev.address || ev.titleEn || ev.title;
    const isAdviceOpen = Boolean(expandedAdvice[ev.id]);
    const hasAdvice = Boolean(
      ev.transitFromPrev ||
      ev.durationNote ||
      ev.details ||
      ev.ticketInfo ||
      ev.bookingUrl ||
      (ev.prevAddress && ev.address) ||
      ev.type === "train"
    );

    let tagHtml = "";
    if (ev.type === "train") tagHtml = `<span class="tl-tag orange">AMTRAK</span>`;
    else if (ev.type === "dining") tagHtml = `<span class="tl-tag orange">${escapeHtml(ev.mealLabel || "餐饮")}</span>`;
    else if (ev.isOptional) tagHtml = `<span class="tl-tag">可选</span>`;

    let trainSummaryHtml = "";
    let trainActionHtml = "";
    if (ev.type === "train" && ev.trainId) {
      const tr = DATA.trains.find((t) => t.id === ev.trainId);
      const tMeta = state.trainMeta[ev.trainId] || {};
      const hasFile = Boolean(ticketMetaIndex[ev.trainId]);
      const showTrainNo = tMeta.trainNo || tr.trainNumber;

      trainSummaryHtml = `
        <div class="tl-train-summary">
          <strong>${escapeHtml(showTrainNo)}</strong> · ${escapeHtml(tr.fromCode)} ${escapeHtml(tr.depTime)} → ${escapeHtml(tr.toCode)} ${escapeHtml(tr.arrTime)}（${escapeHtml(tr.duration)}）
          ${tMeta.confCode ? ` · 预订号 <strong>${escapeHtml(tMeta.confCode)}</strong>` : ""}
        </div>
      `;

      trainActionHtml = `
        <a class="btn-flat btn-orange" href="https://www.amtrak.com/" target="_blank" rel="noopener noreferrer">Amtrak 查票</a>
        <a class="btn-flat" href="https://www.amtrak.com/track-your-train.html" target="_blank" rel="noopener noreferrer">实时状态</a>
        ${
          hasFile
            ? `<button class="btn-flat btn-black" type="button" data-view-ticket="${tr.id}">本地电子票</button>`
            : `<button class="btn-flat" type="button" data-goto-vault="${tr.id}">绑定车票</button>`
        }
        ${
          tMeta.confCode
            ? `<button class="btn-flat btn-ghost" type="button" data-copy="${escapeHtml(tMeta.confCode)}" data-copy-label="预订号">复制预订号</button>`
            : ""
        }
      `;
    }

    let diningPrimaryHtml = "";
    let diningExtraHtml = "";
    if (ev.type === "dining" && ev.mealSlotId) {
      const slotId = ev.mealSlotId;
      const saved = state.customMeals[slotId];
      const isEditing = editingMealSlotId === slotId;
      const isRecosOpen = Boolean(expandedRecos[slotId]);

      if (saved && saved.name) {
        const mealQuery = saved.address ? `${saved.name}, ${saved.address}` : `${saved.name}, ${day.cityEn}`;
        diningPrimaryHtml = `
          <div class="tl-selected-meal">
            <strong>已选餐厅：${escapeHtml(saved.name)}</strong>
            ${saved.time ? ` · ${escapeHtml(saved.time)}` : ""}
            ${saved.note ? `<div class="small-note" style="color:var(--ink); margin-top:2px;">${escapeHtml(saved.note)}</div>` : ""}
            <div class="action-row" style="margin-top:6px;">
              <a class="btn-flat btn-orange" href="${mapsPlaceUrl(mealQuery)}" target="_blank" rel="noopener noreferrer">Google Maps</a>
              <button class="btn-flat" type="button" data-open-meal-form="${slotId}">修改</button>
              <button class="btn-flat btn-ghost" type="button" data-clear-meal="${slotId}">清除</button>
            </div>
          </div>
        `;
      }

      const formVal = saved || { name: "", address: "", time: ev.time || "", note: "" };
      if (isEditing) {
        diningExtraHtml += `
          <form class="meal-form" data-meal-form="${slotId}">
            <div style="font-weight:750;">自定义「${escapeHtml(ev.mealLabel || "餐厅")}」</div>
            <div class="field-group">
              <label>餐厅名称（中文或英文，保存即生成 Google Maps 导航）*</label>
              <input class="input" name="name" required placeholder="例如：Legal Sea Foods - Copley" value="${escapeHtml(formVal.name)}" />
            </div>
            <div class="field-group">
              <label>地址或街区（选填）</label>
              <input class="input" name="address" placeholder="例如：100 Huntington Ave, Boston, MA" value="${escapeHtml(formVal.address)}" />
            </div>
            <div class="field-group">
              <label>用餐时间（选填）</label>
              <input class="input" name="time" placeholder="例如：17:45" value="${escapeHtml(formVal.time)}" />
            </div>
            <div class="field-group">
              <label>备注（选填）</label>
              <input class="input" name="note" placeholder="例如：点蛤蜊浓汤、要温水" value="${escapeHtml(formVal.note)}" />
            </div>
            <div class="action-row" style="margin-top:0;">
              <button class="btn-flat btn-orange" type="submit">保存</button>
              <button class="btn-flat" type="button" data-cancel-meal-form="1">取消</button>
            </div>
          </form>
        `;
      }

      if (isRecosOpen) {
        const recos = (ev.recommendations || [])
          .map((rec, idx) => {
            const isChosen = saved && saved.name === rec.name;
            const q = `${rec.nameEn || rec.name}, ${rec.address}`;
            return `
              <div class="reco-item ${isChosen ? "chosen" : ""}">
                <div class="reco-head">
                  <div>
                    <strong>${escapeHtml(rec.name)}</strong>
                    <div class="small-note">${escapeHtml(rec.nameEn || "")}</div>
                  </div>
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <a class="btn-flat btn-orange-outline" href="${mapsPlaceUrl(q)}" target="_blank" rel="noopener noreferrer">Google Maps</a>
                    <button class="btn-flat ${isChosen ? "btn-orange" : ""}" type="button" data-pick-reco="${slotId}" data-reco-idx="${idx}">
                      ${isChosen ? "已选" : "选定"}
                    </button>
                  </div>
                </div>
                <div class="small-note" style="margin-top:4px;">${escapeHtml(rec.note)}</div>
              </div>
            `;
          })
          .join("");

        diningExtraHtml += `<div class="tl-drawer"><div class="reco-list">${recos}</div></div>`;
      }
    }

    // Advice Drawer (collapsed by default)
    let adviceDrawerHtml = "";
    if (isAdviceOpen && hasAdvice) {
      const tr = ev.trainId ? DATA.trains.find((t) => t.id === ev.trainId) : null;
      adviceDrawerHtml = `
        <div class="tl-drawer">
          ${ev.transitFromPrev ? `<div class="tl-drawer-row"><strong>交通建议：</strong>${escapeHtml(ev.transitFromPrev)}</div>` : ""}
          ${ev.durationNote ? `<div class="tl-drawer-row"><strong>时长缓冲：</strong>${escapeHtml(ev.durationNote)}</div>` : ""}
          ${ev.details ? `<div class="tl-drawer-row"><strong>说明：</strong>${escapeHtml(ev.details)}</div>` : ""}
          ${tr ? `<div class="tl-drawer-row"><strong>经停与登车：</strong>${escapeHtml(tr.stopsNote)}<br/>${escapeHtml(tr.arriveStationTarget)}。${escapeHtml(tr.boardingTips)}</div>` : ""}
          ${ev.ticketInfo ? `<div class="tl-drawer-row"><strong>票务：</strong>${escapeHtml(ev.ticketInfo)}</div>` : ""}
          ${ev.address ? `<div class="tl-drawer-row"><strong>地址：</strong>${escapeHtml(ev.address)}</div>` : ""}
          <div class="action-row" style="margin-top:2px;">
            ${
              ev.prevAddress && ev.address
                ? `<a class="btn-flat" href="${mapsDirUrl(ev.prevAddress, ev.address, ev.travelMode || "walking")}" target="_blank" rel="noopener noreferrer">从上一站路线</a>`
                : ""
            }
            ${
              ev.bookingUrl
                ? `<a class="btn-flat btn-orange-outline" href="${escapeHtml(ev.bookingUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ev.bookingLabel || "官网预约")}</a>`
                : ""
            }
          </div>
        </div>
      `;
    }

    // Primary inline action bar (kept ultra concise)
    const mapLinkHtml = ev.address
      ? `<a class="btn-flat btn-orange-outline" href="${mapsPlaceUrl(placeQuery)}" target="_blank" rel="noopener noreferrer">${ev.type === "train" ? "到达站地图" : "Google Maps"}</a>`
      : "";

    const mealButtonsHtml =
      ev.type === "dining" && ev.mealSlotId
        ? `<button class="btn-flat" type="button" data-open-meal-form="${ev.mealSlotId}">自定义餐厅</button>
           <button class="btn-flat btn-ghost" type="button" data-toggle-recos="${ev.mealSlotId}">
             ${expandedRecos[ev.mealSlotId] ? "隐藏推荐餐厅" : "+ 推荐餐厅"}
           </button>`
        : "";

    const adviceToggleHtml = hasAdvice
      ? `<button class="btn-flat btn-ghost" type="button" data-toggle-advice="${ev.id}">
           ${isAdviceOpen ? "− 收起建议" : "+ 建议与细节"}
         </button>`
      : "";

    return `
      <article class="tl-item ${typeClass}">
        <span class="tl-node" aria-hidden="true"></span>
        <div class="tl-top">
          <span class="tl-time">${escapeHtml(ev.time)}</span>
          ${tagHtml}
        </div>
        <h3 class="tl-title">${escapeHtml(ev.title)}</h3>
        ${ev.titleEn ? `<div class="tl-title-en">${escapeHtml(ev.titleEn)}</div>` : ""}
        ${trainSummaryHtml}
        ${diningPrimaryHtml}
        <div class="action-row">
          ${ev.type === "train" ? trainActionHtml : ""}
          ${mapLinkHtml}
          ${mealButtonsHtml}
          ${adviceToggleHtml}
        </div>
        ${diningExtraHtml}
        ${adviceDrawerHtml}
      </article>
    `;
  }

  function renderTicketVaultView() {
    return `
      <div class="tool-header-bar">
        <h2>Amtrak 车票夹</h2>
        <button class="btn-flat btn-black" type="button" data-tab="itinerary">返回行程</button>
      </div>

      <p class="small-note" style="margin:0;">
        所有确认号与上传的电子票 PDF / 二维码截图仅保存在你当前设备的本地浏览器里（不上传服务器）。
      </p>

      <div class="action-row" style="margin-top:0;">
        <a class="btn-flat btn-orange" href="https://www.amtrak.com/" target="_blank" rel="noopener noreferrer">Amtrak My Trip 查票</a>
        <a class="btn-flat" href="https://www.amtrak.com/track-your-train.html" target="_blank" rel="noopener noreferrer">实时列车正晚点</a>
      </div>

      <div>
        ${DATA.trains
          .map((tr) => {
            const tMeta = state.trainMeta[tr.id] || {};
            const fileMeta = ticketMetaIndex[tr.id];
            return `
              <section class="sub-block" id="vault-${tr.id}">
                <div class="train-line-head">
                  <div>
                    <strong>${escapeHtml(tr.dateLabel)} · ${escapeHtml(tr.routeCn)}</strong>
                  </div>
                  <span class="train-no-badge">${escapeHtml(tMeta.trainNo || tr.trainNumber)}</span>
                </div>

                <div class="train-times-bar">
                  <div>
                    <div class="t-big">${escapeHtml(tr.depTime)}</div>
                    <div class="small-note">${escapeHtml(tr.fromCode)} · ${escapeHtml(tr.fromName)}</div>
                  </div>
                  <div style="text-align:center;">
                    <div class="small-note" style="color:var(--ink); font-weight:700;">${escapeHtml(tr.duration)}</div>
                    <div class="small-note">提前 3 分关闸</div>
                  </div>
                  <div style="text-align:right;">
                    <div class="t-big">${escapeHtml(tr.arrTime)}</div>
                    <div class="small-note">${escapeHtml(tr.toCode)} · ${escapeHtml(tr.toName)}</div>
                  </div>
                </div>

                <div class="small-note" style="margin-top:8px; color:var(--ink);">
                  <strong>${escapeHtml(tr.arriveStationTarget)}</strong><br/>
                  ${escapeHtml(tr.stopsNote)}<br/>
                  ${escapeHtml(tr.boardingTips)}
                </div>

                <div class="vault-inputs">
                  <div class="field-group">
                    <label>6 位预订号 Confirmation #（仅存本机）</label>
                    <input class="input" data-train-meta="${tr.id}" data-field="confCode" placeholder="例如：A1B2C3" value="${escapeHtml(tMeta.confCode || "")}" />
                  </div>
                  <div class="field-group">
                    <label>车次号（默认精确班次）</label>
                    <input class="input" data-train-meta="${tr.id}" data-field="trainNo" placeholder="${escapeHtml(tr.trainNumber)}" value="${escapeHtml(tMeta.trainNo || tr.trainNumber)}" />
                  </div>
                  <div class="field-group">
                    <label>车厢 / 座位备注</label>
                    <input class="input" data-train-meta="${tr.id}" data-field="carSeat" placeholder="例如：Car 3 · 12A/12B" value="${escapeHtml(tMeta.carSeat || "")}" />
                  </div>
                </div>

                <div class="action-row" style="margin-top:12px;">
                  ${
                    fileMeta
                      ? `<button class="btn-flat btn-orange" type="button" data-view-ticket="${tr.id}">打开本地车票（${escapeHtml(fileMeta.fileName)}）</button>
                         <button class="btn-flat btn-ghost" type="button" data-del-ticket="${tr.id}">删除附件</button>`
                      : ""
                  }
                  <label class="btn-flat" style="cursor:pointer;">
                    ${fileMeta ? "更换 PDF / 截图" : "上传电子票 PDF / 截图"}
                    <input type="file" accept="application/pdf,image/*" data-upload-ticket="${tr.id}" class="hidden" />
                  </label>
                  <button class="btn-flat" type="button" data-copy-train-conf="${tr.id}">复制预订号</button>
                  <a class="btn-flat btn-black" href="https://www.amtrak.com/" target="_blank" rel="noopener noreferrer">Amtrak 查票</a>
                  <a class="btn-flat btn-orange-outline" href="${mapsPlaceUrl(`${tr.fromName}, ${tr.fromAddress}`)}" target="_blank" rel="noopener noreferrer">出发站 Google Maps</a>
                </div>
              </section>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderToolsView() {
    const wp = DATA.weatherAndPacking;
    const renderCheckGroup = (items, showLink = false) =>
      items
        .map((item) => {
          const checked = Boolean(state.checklist[item.id]);
          return `
            <div class="check-row ${checked ? "checked" : ""}" data-toggle-check="${item.id}">
              <input type="checkbox" ${checked ? "checked" : ""} aria-label="${escapeHtml(item.title)}" />
              <div style="flex:1;">
                <div class="check-title" style="font-weight:700;">${escapeHtml(item.title)}</div>
                ${item.detail ? `<div class="small-note" style="margin-top:2px;">${escapeHtml(item.detail)}</div>` : ""}
                ${
                  showLink && item.url
                    ? `<div style="margin-top:6px;">
                         <a class="btn-flat btn-orange-outline" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">官网预约 / 核实</a>
                       </div>`
                    : ""
                }
              </div>
            </div>
          `;
        })
        .join("");

    return `
      <div class="tool-header-bar">
        <h2>交通指南 · 预约与清单</h2>
        <button class="btn-flat btn-black" type="button" data-tab="itinerary">返回行程</button>
      </div>

      <section class="sub-block" style="border-left:3px solid var(--orange);">
        <div class="overview-label" style="color:var(--orange);">行前预约与优惠门票核查</div>
        <div class="small-note" style="margin:4px 0 8px;">带好有效大学学生证（Barnes $5 / 费城艺术馆 $14 / MIT 博物馆 $10）与护照原件。</div>
        ${renderCheckGroup(wp.urgentBookings, true)}
      </section>

      <section class="sub-block">
        <div class="overview-label" style="margin-bottom:8px;">三城地铁卡与打车指南</div>
        ${DATA.transitGuides
          .map(
            (tg) => `
            <div style="padding:10px 0; border-bottom:1px solid var(--line);">
              <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <strong>${escapeHtml(tg.city)}</strong>
                <span class="tl-tag orange">${escapeHtml(tg.badge)}</span>
              </div>
              <ul style="margin:6px 0 0; padding-left:18px; font-size:0.86rem;">
                ${tg.points.map((p) => `<li style="margin-bottom:3px;">${escapeHtml(p)}</li>`).join("")}
              </ul>
            </div>
          `
          )
          .join("")}
      </section>

      <section class="sub-block">
        <div class="overview-label" style="margin-bottom:8px;">12 月下旬气候与日落</div>
        <div style="display:grid; gap:10px; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));">
          ${wp.climateSummary
            .map(
              (c) => `
              <div style="border:1px solid var(--line); padding:10px;">
                <strong>${escapeHtml(c.city)}</strong>
                <div class="small-note">气温：${escapeHtml(c.temp)}</div>
                <div class="small-note">日落：${escapeHtml(c.sunset)}</div>
                <div class="small-note" style="color:var(--ink); margin-top:4px;">${escapeHtml(c.tip)}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <section class="sub-block">
        <div class="overview-label" style="margin-bottom:4px;">软件与票务准备</div>
        ${renderCheckGroup(wp.preTripPrep)}
      </section>

      <section class="sub-block">
        <div class="overview-label" style="margin-bottom:4px;">随身打包清单</div>
        ${renderCheckGroup(wp.packingList)}
      </section>
    `;
  }

  function renderHelpCardsView() {
    return `
      <div class="tool-header-bar">
        <h2>英文求助展示卡</h2>
        <button class="btn-flat btn-black" type="button" data-tab="itinerary">返回行程</button>
      </div>

      <p class="small-note" style="margin:0;">点击「全屏展示」即可将英文句子高对比度放大显示在手机屏幕上，方便直接向酒店前台、车站或餐厅员工出示。</p>

      <div class="help-list">
        ${DATA.helpCards
          .map(
            (hc) => `
            <article class="help-item">
              <div>
                <span class="tl-tag">${escapeHtml(hc.tag)}</span>
                <h3 style="margin:8px 0 6px; font-size:1rem;">${escapeHtml(hc.cn)}</h3>
                <div class="help-en-box">${escapeHtml(hc.en)}</div>
                <div class="small-note" style="margin-top:6px;">${escapeHtml(hc.phoneticNote)}</div>
              </div>
              <div class="action-row" style="margin-top:4px;">
                <button class="btn-flat btn-orange" type="button" data-zoom-card="${hc.id}">全屏展示</button>
                <button class="btn-flat" type="button" data-copy="${escapeHtml(hc.en)}" data-copy-label="英文句子">复制</button>
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    `;
  }

  // ---------- Modals ----------
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("open");
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
    if (id === "ticket-modal") {
      activeBlobUrls.forEach((u) => URL.revokeObjectURL(u));
      activeBlobUrls = [];
    }
  }

  function buildSyncPayload(includeSecrets) {
    const payload = {
      v: 1,
      t: Date.now(),
      meals: state.customMeals,
      memos: state.dayMemos,
      checks: state.checklist,
      planB: state.planB
    };
    if (includeSecrets) {
      payload.trains = state.trainMeta;
      payload.hotels = state.hotelMeta;
    }
    return encodeBase64Url(JSON.stringify(payload));
  }

  function applyImportedSyncObject(obj) {
    if (!obj || typeof obj !== "object") throw new Error("Invalid sync object");
    state.customMeals = { ...state.customMeals, ...(obj.meals || {}) };
    state.dayMemos = { ...state.dayMemos, ...(obj.memos || {}) };
    state.checklist = { ...state.checklist, ...(obj.checks || {}) };
    state.planB = { ...state.planB, ...(obj.planB || {}) };
    if (obj.trains) state.trainMeta = { ...state.trainMeta, ...obj.trains };
    if (obj.hotels) state.hotelMeta = { ...state.hotelMeta, ...obj.hotels };
    saveState();
    renderCurrentView();
  }

  function renderSyncModalBody(includeSecrets = false) {
    const body = document.getElementById("sync-modal-body");
    if (!body) return;

    const isHttp = location.protocol === "http:" || location.protocol === "https:";
    const savedBase = localStorage.getItem(DEPLOY_BASE_KEY) || "";
    const effectiveBase = isHttp ? `${location.origin}${location.pathname}` : savedBase.trim();
    const token = buildSyncPayload(includeSecrets);
    const syncText = effectiveBase ? `${effectiveBase.replace(/#.*$/, "")}#sync=${token}` : `TVR_SYNC:${token}`;

    let qrHtml = "";
    try {
      qrHtml = window.MiniQR.renderSVG(syncText, 3);
    } catch {
      qrHtml = `<div class="small-note" style="color:var(--orange);">内容超出二维码容量，请改用「复制口令」或「导出 JSON 备份」。</div>`;
    }

    body.innerHTML = `
      <p class="small-note" style="margin-top:0;">
        无需注册账号。修改自定义餐厅、备忘、清单勾选或 Plan B 后，手机扫码或粘贴口令即可合并数据（车票附件文件仅存各自本机）。
      </p>

      <label class="check-row" style="border-top:1px solid var(--line); margin-bottom:10px;">
        <input id="sync-include-secrets" type="checkbox" ${includeSecrets ? "checked" : ""} />
        <div>
          <div style="font-weight:700; font-size:0.86rem;">同时包含车票预订号与酒店确认号</div>
          <div class="small-note">默认关闭；仅发给自己设备时勾选</div>
        </div>
      </label>

      ${
        !isHttp
          ? `<div class="field-group" style="margin-bottom:10px;">
               <label>当前为本地离线文件（file://），填入已部署网址可生成扫码直达链接（选填）：</label>
               <div style="display:flex; gap:8px;">
                 <input id="sync-deploy-base" class="input" placeholder="https://用户名.github.io/tvr/" value="${escapeHtml(savedBase)}" />
                 <button id="btn-save-deploy-base" class="btn-flat" type="button">保存</button>
               </div>
             </div>`
          : ""
      }

      <div class="qr-frame">${qrHtml}</div>
      <div class="small-note" style="text-align:center;">
        ${effectiveBase ? "用手机相机扫描二维码即可打开并合并改动" : "当前为离线同步口令，复制后粘贴到手机端导入"}
      </div>

      <div class="action-row" style="justify-content:center;">
        <button class="btn-flat btn-orange" type="button" data-copy="${escapeHtml(syncText)}" data-copy-label="${effectiveBase ? "同步链接" : "同步口令"}">
          复制${effectiveBase ? "同步链接" : "同步口令"}
        </button>
        <button id="btn-export-json" class="btn-flat" type="button">导出 JSON 备份</button>
        <label class="btn-flat" style="cursor:pointer;">
          导入 JSON
          <input id="input-import-json" type="file" accept="application/json,.json" class="hidden" />
        </label>
      </div>

      <div class="field-group" style="margin-top:14px; padding-top:12px; border-top:1px solid var(--line);">
        <label>粘贴来自另一端的同步链接或 TVR_SYNC 口令：</label>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input id="input-paste-sync" class="input" style="flex:1; min-width:180px;" placeholder="https://...#sync=... 或 TVR_SYNC:..." />
          <button id="btn-apply-paste-sync" class="btn-flat btn-black" type="button">合并导入</button>
        </div>
      </div>
    `;
  }

  async function openTicketModal(trainId) {
    const tr = DATA.trains.find((t) => t.id === trainId);
    const tMeta = state.trainMeta[trainId] || {};
    const body = document.getElementById("ticket-modal-body");
    const title = document.getElementById("ticket-modal-title");
    if (!body || !tr) return;

    title.textContent = `${tr.trainNumber} · ${tr.routeCn}`;
    body.innerHTML = `<div class="small-note">正在读取本机车票…</div>`;
    openModal("ticket-modal");

    try {
      const rec = await getTicketRecord(trainId);
      if (!rec) {
        body.innerHTML = `<div class="small-note">本机尚未绑定车票文件，请进入「工具箱 → Amtrak 车票」上传 PDF 或截图。</div>`;
        return;
      }
      const blob = new Blob([rec.data], { type: rec.fileType || "application/octet-stream" });
      const blobUrl = URL.createObjectURL(blob);
      activeBlobUrls.push(blobUrl);

      const isImage = (rec.fileType || "").startsWith("image/");
      const isPdf = (rec.fileType || "") === "application/pdf" || rec.fileName.toLowerCase().endsWith(".pdf");

      body.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <div>
            <strong>${escapeHtml(tMeta.trainNo || tr.trainNumber)}</strong>
            ${tMeta.confCode ? ` · 预订号 <strong>${escapeHtml(tMeta.confCode)}</strong>` : ""}
            ${tMeta.carSeat ? ` · ${escapeHtml(tMeta.carSeat)}` : ""}
          </div>
          <div style="display:flex; gap:8px;">
            ${
              tMeta.confCode
                ? `<button class="btn-flat" type="button" data-copy="${escapeHtml(tMeta.confCode)}" data-copy-label="预订号">复制预订号</button>`
                : ""
            }
            <a class="btn-flat btn-orange" href="${blobUrl}" target="_blank" rel="noopener noreferrer" download="${escapeHtml(rec.fileName)}">下载 / 新窗口查看</a>
          </div>
        </div>
        <div class="ticket-preview-wrap">
          ${
            isImage
              ? `<img src="${blobUrl}" alt="Amtrak 电子票" />`
              : isPdf
              ? `<iframe src="${blobUrl}" title="Amtrak 电子票 PDF"></iframe>`
              : `<div class="small-note">已保存 ${escapeHtml(rec.fileName)}，请点击上方按钮打开。</div>`
          }
        </div>
      `;
    } catch {
      body.innerHTML = `<div class="small-note">读取本机车票失败，请重新上传。</div>`;
    }
  }

  function openFlashcardModal(cardId) {
    const hc = DATA.helpCards.find((c) => c.id === cardId);
    const body = document.getElementById("flashcard-modal-body");
    if (!hc || !body) return;
    body.innerHTML = `
      <div class="flashcard-zoom">
        <div style="font-size:0.84rem; color:var(--orange); font-weight:700;">${escapeHtml(hc.cn)}</div>
        <div class="zoom-en">${escapeHtml(hc.en)}</div>
        <div style="font-size:0.82rem; color:#BDBDBD;">${escapeHtml(hc.phoneticNote)}</div>
      </div>
      <div class="action-row" style="justify-content:flex-end;">
        <button class="btn-flat" type="button" data-copy="${escapeHtml(hc.en)}" data-copy-label="英文句子">复制英文</button>
        <button class="btn-flat btn-black" type="button" data-close-modal="flashcard-modal">关闭</button>
      </div>
    `;
    openModal("flashcard-modal");
  }

  // ---------- URL Sync Hash Handler ----------
  function checkIncomingSyncHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/sync=([A-Za-z0-9_-]+)/);
    if (!match) return;
    try {
      const jsonStr = decodeBase64Url(match[1]);
      const obj = JSON.parse(jsonStr);
      applyImportedSyncObject(obj);
      history.replaceState(null, "", location.pathname + location.search);
      showToast("已接收并合并同步数据");
    } catch {
      showToast("同步链接解析失败");
    }
  }

  // ---------- Event Delegation ----------
  function bindEvents() {
    document.addEventListener("click", (e) => {
      // Toolbox dropdown toggle
      if (e.target.closest("#btn-toolbox")) {
        e.stopPropagation();
        setToolboxOpen(!toolboxOpen);
        return;
      }

      // Close toolbox when clicking outside
      if (toolboxOpen && !e.target.closest("#toolbox-menu")) {
        setToolboxOpen(false);
      }

      if (e.target.closest("#btn-home")) {
        state.activeTab = "itinerary";
        setToolboxOpen(false);
        saveState();
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const tabBtn = e.target.closest("[data-tab]");
      if (tabBtn) {
        state.activeTab = tabBtn.dataset.tab;
        setToolboxOpen(false);
        saveState();
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const dayBtn = e.target.closest("[data-day]");
      if (dayBtn) {
        state.activeDayId = dayBtn.dataset.day;
        state.activeTab = "itinerary";
        editingMealSlotId = null;
        setToolboxOpen(false);
        saveState();
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.closest("#btn-open-sync")) {
        setToolboxOpen(false);
        renderSyncModalBody(false);
        openModal("sync-modal");
        return;
      }

      const closeModalBtn = e.target.closest("[data-close-modal]");
      if (closeModalBtn) {
        closeModal(closeModalBtn.dataset.closeModal);
        return;
      }

      if (e.target.classList.contains("modal-backdrop")) {
        closeModal(e.target.id);
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.dataset.copy, copyBtn.dataset.copyLabel || "内容");
        return;
      }

      const copyTrainConfBtn = e.target.closest("[data-copy-train-conf]");
      if (copyTrainConfBtn) {
        const tid = copyTrainConfBtn.dataset.copyTrainConf;
        const code = (state.trainMeta[tid] && state.trainMeta[tid].confCode) || "";
        copyText(code.trim(), "Amtrak 预订号");
        return;
      }

      const planbBtn = e.target.closest("[data-set-planb]");
      if (planbBtn) {
        state.planB[planbBtn.dataset.setPlanb] = planbBtn.dataset.val === "1";
        saveState();
        renderCurrentView();
        return;
      }

      const editHotelBtn = e.target.closest("[data-edit-hotel-conf]");
      if (editHotelBtn) {
        const hId = editHotelBtn.dataset.editHotelConf;
        const curr = (state.hotelMeta[hId] && state.hotelMeta[hId].confCode) || "";
        const val = window.prompt("输入酒店确认号（仅存当前设备本地，留空清除）：", curr);
        if (val !== null) {
          state.hotelMeta[hId] = { ...(state.hotelMeta[hId] || {}), confCode: val.trim() };
          saveState();
          renderCurrentView();
          showToast(val.trim() ? "已记录酒店确认号" : "已清除酒店确认号");
        }
        return;
      }

      const toggleAdviceBtn = e.target.closest("[data-toggle-advice]");
      if (toggleAdviceBtn) {
        const eid = toggleAdviceBtn.dataset.toggleAdvice;
        expandedAdvice[eid] = !expandedAdvice[eid];
        renderCurrentView();
        return;
      }

      const toggleRecosBtn = e.target.closest("[data-toggle-recos]");
      if (toggleRecosBtn) {
        const sid = toggleRecosBtn.dataset.toggleRecos;
        expandedRecos[sid] = !expandedRecos[sid];
        renderCurrentView();
        return;
      }

      const toggleMemoBtn = e.target.closest("[data-toggle-memo]");
      if (toggleMemoBtn) {
        const did = toggleMemoBtn.dataset.toggleMemo;
        expandedMemos[did] = !expandedMemos[did];
        renderCurrentView();
        return;
      }

      const openMealBtn = e.target.closest("[data-open-meal-form]");
      if (openMealBtn) {
        editingMealSlotId = openMealBtn.dataset.openMealForm;
        renderCurrentView();
        return;
      }

      if (e.target.closest("[data-cancel-meal-form]")) {
        editingMealSlotId = null;
        renderCurrentView();
        return;
      }

      const clearMealBtn = e.target.closest("[data-clear-meal]");
      if (clearMealBtn) {
        delete state.customMeals[clearMealBtn.dataset.clearMeal];
        editingMealSlotId = null;
        saveState();
        renderCurrentView();
        showToast("已清除已选餐厅");
        return;
      }

      const pickRecoBtn = e.target.closest("[data-pick-reco]");
      if (pickRecoBtn) {
        const slotId = pickRecoBtn.dataset.pickReco;
        const idx = Number(pickRecoBtn.dataset.recoIdx);
        for (const d of DATA.days) {
          const ev = d.events.find((x) => x.mealSlotId === slotId);
          if (ev && ev.recommendations && ev.recommendations[idx]) {
            const rec = ev.recommendations[idx];
            state.customMeals[slotId] = {
              name: rec.name,
              address: rec.address,
              time: ev.time || "",
              note: rec.note
            };
            editingMealSlotId = null;
            saveState();
            renderCurrentView();
            showToast(`已选定：${rec.name}`);
            break;
          }
        }
        return;
      }

      const viewTicketBtn = e.target.closest("[data-view-ticket]");
      if (viewTicketBtn) {
        openTicketModal(viewTicketBtn.dataset.viewTicket);
        return;
      }

      const gotoVaultBtn = e.target.closest("[data-goto-vault]");
      if (gotoVaultBtn) {
        state.activeTab = "tickets";
        setToolboxOpen(false);
        saveState();
        renderCurrentView();
        const card = document.getElementById(`vault-${gotoVaultBtn.dataset.gotoVault}`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const delTicketBtn = e.target.closest("[data-del-ticket]");
      if (delTicketBtn) {
        if (window.confirm("确定从本机移除该电子票附件吗？")) {
          deleteTicketFile(delTicketBtn.dataset.delTicket);
        }
        return;
      }

      const checkRow = e.target.closest("[data-toggle-check]");
      if (checkRow) {
        const cid = checkRow.dataset.toggleCheck;
        state.checklist[cid] = !state.checklist[cid];
        saveState();
        renderCurrentView();
        return;
      }

      const zoomBtn = e.target.closest("[data-zoom-card]");
      if (zoomBtn) {
        openFlashcardModal(zoomBtn.dataset.zoomCard);
        return;
      }

      if (e.target.closest("#btn-save-deploy-base")) {
        const inp = document.getElementById("sync-deploy-base");
        if (inp) {
          localStorage.setItem(DEPLOY_BASE_KEY, inp.value.trim());
          const chk = document.getElementById("sync-include-secrets");
          renderSyncModalBody(Boolean(chk && chk.checked));
          showToast("已保存网址并更新二维码");
        }
        return;
      }

      if (e.target.closest("#btn-export-json")) {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `美东行程备份_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("已导出 JSON 备份");
        return;
      }

      if (e.target.closest("#btn-apply-paste-sync")) {
        const inp = document.getElementById("input-paste-sync");
        const raw = (inp ? inp.value : "").trim();
        if (!raw) {
          showToast("请先粘贴同步链接或口令");
          return;
        }
        try {
          let token = raw;
          if (raw.includes("#sync=")) token = raw.split("#sync=")[1].split("&")[0];
          else if (raw.startsWith("TVR_SYNC:")) token = raw.slice("TVR_SYNC:".length);
          const obj = JSON.parse(decodeBase64Url(token.trim()));
          applyImportedSyncObject(obj);
          closeModal("sync-modal");
          showToast("已成功合并同步数据");
        } catch {
          showToast("口令格式有误");
        }
      }
    });

    document.addEventListener("submit", (e) => {
      const mealForm = e.target.closest("[data-meal-form]");
      if (mealForm) {
        e.preventDefault();
        const slotId = mealForm.dataset.mealForm;
        const fd = new FormData(mealForm);
        const name = (fd.get("name") || "").toString().trim();
        if (!name) return;
        state.customMeals[slotId] = {
          name,
          address: (fd.get("address") || "").toString().trim(),
          time: (fd.get("time") || "").toString().trim(),
          note: (fd.get("note") || "").toString().trim()
        };
        editingMealSlotId = null;
        saveState();
        renderCurrentView();
        showToast(`已保存餐厅：${name}`);
      }
    });

    document.addEventListener("input", (e) => {
      const memoEl = e.target.closest("[data-day-memo]");
      if (memoEl) {
        state.dayMemos[memoEl.dataset.dayMemo] = memoEl.value;
        saveState();
        return;
      }
      const trainInp = e.target.closest("[data-train-meta]");
      if (trainInp) {
        const id = trainInp.dataset.trainMeta;
        const field = trainInp.dataset.field;
        state.trainMeta[id] = { ...(state.trainMeta[id] || {}), [field]: trainInp.value };
        saveState();
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target.id === "sync-include-secrets") {
        renderSyncModalBody(e.target.checked);
        return;
      }
      const uploadInp = e.target.closest("[data-upload-ticket]");
      if (uploadInp && uploadInp.files && uploadInp.files[0]) {
        saveTicketFile(uploadInp.dataset.uploadTicket, uploadInp.files[0]);
        return;
      }
      if (e.target.id === "input-import-json" && e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        file.text().then((txt) => {
          try {
            const obj = JSON.parse(txt);
            state = { ...structuredCloneCompat(defaultState), ...obj };
            saveState();
            renderCurrentView();
            closeModal("sync-modal");
            showToast("已导入 JSON 备份");
          } catch {
            showToast("JSON 文件格式无效");
          }
        });
      }
    });
  }

  function registerSW() {
    if (
      "serviceWorker" in navigator &&
      location.protocol.startsWith("http") &&
      !location.pathname.endsWith("travel-assistant-offline.html")
    ) {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch(() => {});
    }
  }

  // Boot
  bindEvents();
  checkIncomingSyncHash();
  renderCurrentView();
  refreshTicketMetaIndex();
  registerSW();
})();
