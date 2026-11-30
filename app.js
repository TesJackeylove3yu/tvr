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
    momMode: false,
    planB: {},
    customMeals: {},
    dayMemos: {},
    checklist: {},
    trainMeta: {},
    hotelMeta: {}
  };

  let state = loadState();
  let editingMealSlotId = null;
  let ticketMetaIndex = {}; // { [trainId]: { fileName, fileType, size, updatedAt } }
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
    showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
  }

  async function copyText(text, label = "内容") {
    if (!text) {
      showToast(`还没有填写${label}`);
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
        showToast("当前环境不支持自动复制，请手动长按复制");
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

  function structuredCloneCompat(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }

  // ---------- IndexedDB for Local Private Ticket Files ----------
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
      const store = tx.objectStore(DB_STORE);
      const req = store.getAll();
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
      // IndexedDB unavailable in some restricted private modes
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
      showToast(`已将 ${file.name} 安全保存到本机票夹`);
      renderCurrentView();
    } catch (err) {
      showToast("保存电子票失败，请重试或换一张图片/PDF");
      console.error(err);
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
      showToast("已删除本机保存的车票附件");
      renderCurrentView();
    } catch {
      showToast("删除失败");
    }
  }

  // ---------- Countdown & Initialization ----------
  function updateCountdown() {
    const pill = document.getElementById("countdown-pill");
    if (!pill) return;
    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startMid = new Date(2026, 11, 18); // Dec 18, 2026
    const endMid = new Date(2026, 11, 24);   // Dec 24, 2026
    const diffDays = Math.round((startMid - todayMid) / 86400000);

    if (diffDays > 0) {
      pill.textContent = `⏳ 距出发还有 ${diffDays} 天`;
    } else if (todayMid <= endMid) {
      const dayNum = Math.round((todayMid - startMid) / 86400000) + 1;
      pill.textContent = `🚆 旅途第 ${dayNum} / 7 天`;
    } else {
      pill.textContent = `✨ 美东暖冬回忆归档`;
    }
  }

  function applyMomMode() {
    document.body.classList.toggle("mom-mode", Boolean(state.momMode));
    const btn = document.getElementById("btn-mom-mode");
    if (btn) {
      btn.classList.toggle("active", Boolean(state.momMode));
      btn.innerHTML = state.momMode
        ? `<span>🔍</span><span class="btn-label-desktop">已开大字</span>`
        : `<span>🔍</span><span class="btn-label-desktop">大字模式</span>`;
    }
  }

  // ---------- Navigation Rendering ----------
  function renderNavigation() {
    // Desktop nav items
    document.querySelectorAll(".nav-item[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
    });
    // Mobile bottom tabs
    document.querySelectorAll(".mobile-tab[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
    });

    const sidebarDaysWrap = document.getElementById("sidebar-days-wrap");
    const mobileDayStrip = document.getElementById("mobile-day-strip");
    const showDays = state.activeTab === "itinerary";

    if (sidebarDaysWrap) sidebarDaysWrap.classList.toggle("hidden", !showDays);
    if (mobileDayStrip) mobileDayStrip.classList.toggle("hidden", !showDays);

    if (!showDays) return;

    const sidebarList = document.getElementById("sidebar-days-list");
    if (sidebarList) {
      sidebarList.innerHTML = DATA.days
        .map((d) => {
          const hotel = DATA.hotels.find((h) => h.id === d.hotelId);
          const isActive = d.id === state.activeDayId;
          return `
            <button type="button" class="day-nav-btn ${isActive ? "active" : ""}" data-day="${d.id}">
              <div class="day-nav-top">
                <span>Day ${d.dayNum} · ${escapeHtml(d.dateShort)}</span>
                <span>${escapeHtml(d.weekday.split(" ")[0])}</span>
              </div>
              <div class="day-nav-city">${escapeHtml(d.city)}</div>
              <div class="day-nav-hotel">🏨 ${escapeHtml(hotel ? hotel.shortName : "")}</div>
            </button>
          `;
        })
        .join("");
    }

    if (mobileDayStrip) {
      mobileDayStrip.innerHTML = DATA.days
        .map((d) => {
          const isActive = d.id === state.activeDayId;
          return `
            <button type="button" class="day-pill ${isActive ? "active" : ""}" data-day="${d.id}">
              <div class="day-pill-date">${escapeHtml(d.dateShort)} · D${d.dayNum}</div>
              <div class="day-pill-city">${escapeHtml(d.city)}</div>
            </button>
          `;
        })
        .join("");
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

    return `
      <section class="day-hero">
        <div class="day-hero-meta">
          <span class="hero-chip">Day ${day.dayNum} / 7</span>
          <span class="hero-chip">${escapeHtml(day.date)} · ${escapeHtml(day.weekday)}</span>
          <span class="hero-chip city">📍 ${escapeHtml(day.cityEn)}</span>
        </div>
        <h2>${escapeHtml(day.title)}</h2>
        <p class="day-hero-highlight">${escapeHtml(day.dayHighlight)}</p>
        <div class="hero-env-row">
          <span>🌡️ 气温参考：${escapeHtml(day.weather)}</span>
          <span>🌇 日落时间：${escapeHtml(day.sunset)}</span>
        </div>
      </section>

      <section class="card hotel-card">
        <div class="card-kicker">今日入住酒店 · ${escapeHtml(hotel.nights)}</div>
        <a class="card-title-link" href="${mapsPlaceUrl(hotelQuery)}" target="_blank" rel="noopener noreferrer">
          <span>🏨 ${escapeHtml(hotel.name)}</span>
          <span aria-hidden="true">↗</span>
        </a>
        <p class="address-line">📍 ${escapeHtml(hotel.address)}</p>
        <p class="address-line">🚇 ${escapeHtml(hotel.metro)}</p>
        <div class="tip-box">💡 ${escapeHtml(hotel.tips)}</div>
        ${
          hotelMeta.confCode
            ? `<div class="tip-box" style="background: var(--green-soft); color: var(--green);">🔑 本机备忘酒店确认号：<strong>${escapeHtml(hotelMeta.confCode)}</strong></div>`
            : ""
        }
        <div class="btn-row">
          <a class="btn btn-maps" href="${mapsPlaceUrl(hotelQuery)}" target="_blank" rel="noopener noreferrer">
            📍 Google Maps 导航到酒店
          </a>
          <button class="btn" type="button" data-copy="${escapeHtml(hotel.address)}" data-copy-label="酒店英文地址">
            📋 复制英文地址（打车用）
          </button>
          <button class="btn" type="button" data-edit-hotel-conf="${hotel.id}">
            🔐 ${hotelMeta.confCode ? "修改确认号" : "私密记录确认号"}
          </button>
        </div>
      </section>

      <section class="planb-bar">
        <div>
          <strong>出行天气模式切换</strong>
          <div class="small-note">如遇大风、雨雪或妈妈走累了，可随时切换室内备选方案</div>
        </div>
        <div class="planb-switch" role="group" aria-label="天气模式">
          <button type="button" class="${!isRainMode ? "active" : ""}" data-set-planb="${day.id}" data-val="0">
            ☀️ 常规推荐行程
          </button>
          <button type="button" class="${isRainMode ? "active rain" : ""}" data-set-planb="${day.id}" data-val="1">
            ☔ 雨雪室内 Plan B
          </button>
        </div>
      </section>

      ${
        isRainMode
          ? `
        <section class="planb-panel">
          <h3>${escapeHtml(day.planB.title)}</h3>
          <p style="margin:0; font-size:0.92rem;">${escapeHtml(day.planB.summary)}</p>
          <ul>
            ${day.planB.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ul>
          ${
            day.planB.spots && day.planB.spots.length
              ? `<div class="btn-row">
                  ${day.planB.spots
                    .map(
                      (sp) => `
                    <a class="btn btn-maps" href="${mapsPlaceUrl(`${sp.nameEn}, ${sp.address}`)}" target="_blank" rel="noopener noreferrer">
                      📍 导航备选：${escapeHtml(sp.name)}
                    </a>
                  `
                    )
                    .join("")}
                </div>`
              : ""
          }
        </section>
      `
          : ""
      }

      <section class="timeline" aria-label="今日精确时间安排">
        ${day.events.map((ev) => renderEventCard(day, ev)).join("")}
      </section>

      <section class="card day-memo-card">
        <div class="card-kicker">📝 Day ${day.dayNum} 随手备忘</div>
        <p class="small-note" style="margin:0 0 8px;">写下今天临时要带的东西、买票提醒或给妈妈看的注意事项（会自动保存在本机，并可扫码同步到手机）：</p>
        <textarea class="input" data-day-memo="${day.id}" placeholder="例如：明天 06:45 出发前检查护照和保温杯；晚上回房间提前定好外卖…">${escapeHtml(memoVal)}</textarea>
      </section>
    `;
  }

  function renderEventCard(day, ev) {
    const typeClass = `type-${ev.type}`;
    const optionalClass = ev.isOptional ? "optional-spot" : "";
    const placeQuery = ev.titleEn && ev.address ? `${ev.titleEn}, ${ev.address}` : ev.address || ev.titleEn || ev.title;
    const hasDir = Boolean(ev.prevAddress && ev.address);

    let extraHtml = "";

    // Ticket / reservation info
    if (ev.ticketInfo || ev.bookingUrl) {
      extraHtml += `
        <div class="ticket-box">
          <div><strong>🎫 门票与预约规则：</strong>${escapeHtml(ev.ticketInfo || "")}</div>
          ${
            ev.bookingUrl
              ? `<div class="btn-row" style="margin-top:8px;">
                   <a class="btn btn-primary" href="${escapeHtml(ev.bookingUrl)}" target="_blank" rel="noopener noreferrer">
                     🔗 ${escapeHtml(ev.bookingLabel || "前往官方预约页面")} ↗
                   </a>
                 </div>`
              : ""
          }
        </div>
      `;
    }

    // Train inline action box
    if (ev.type === "train" && ev.trainId) {
      const tr = DATA.trains.find((t) => t.id === ev.trainId);
      const tMeta = state.trainMeta[ev.trainId] || {};
      const hasFile = Boolean(ticketMetaIndex[ev.trainId]);
      extraHtml += `
        <div class="ticket-box" style="background: var(--amtrak-soft); border-color: rgba(0,76,122,0.22);">
          <div><strong>🚆 车次参考：</strong>${escapeHtml(tMeta.trainNo || tr.matchedTrain)}</div>
          <div style="margin-top:4px;"><strong>⏰ 候车与检票：</strong>${escapeHtml(tr.arriveStationTarget)}。${escapeHtml(tr.boardingTips)}</div>
          ${
            tMeta.confCode || tMeta.carSeat
              ? `<div style="margin-top:6px; color: var(--amtrak);">
                   ${tMeta.confCode ? `<strong>预订号：</strong>${escapeHtml(tMeta.confCode)}` : ""}
                   ${tMeta.carSeat ? ` &nbsp;|&nbsp; <strong>车厢/座位：</strong>${escapeHtml(tMeta.carSeat)}` : ""}
                 </div>`
              : ""
          }
          <div class="btn-row">
            ${
              hasFile
                ? `<button class="btn btn-green" type="button" data-view-ticket="${tr.id}">🎫 打开本地电子票 / 二维码</button>`
                : `<button class="btn btn-amtrak-soft" type="button" data-goto-vault="${tr.id}">📎 上传/绑定本段车票</button>`
            }
            ${
              tMeta.confCode
                ? `<button class="btn" type="button" data-copy="${escapeHtml(tMeta.confCode)}" data-copy-label="Amtrak 预订号">📋 复制预订号</button>`
                : ""
            }
            <a class="btn btn-amtrak" href="https://www.amtrak.com/" target="_blank" rel="noopener noreferrer">
              🚆 去 Amtrak 查票 (My Trip) ↗
            </a>
            <a class="btn btn-amtrak-soft" href="https://www.amtrak.com/track-your-train.html" target="_blank" rel="noopener noreferrer">
              ⏱️ 查列车实时晚点 ↗
            </a>
          </div>
        </div>
      `;
    }

    // Dining interactive selector & custom editor
    if (ev.type === "dining" && ev.mealSlotId) {
      extraHtml += renderMealSlot(day, ev);
    }

    // Map buttons (skip duplicate map buttons on custom dining if already inside custom block, still keep attraction/hotel/station map)
    let mapButtonsHtml = "";
    if (ev.address) {
      const placeLabel =
        ev.type === "hotel"
          ? "Google Maps 导航到酒店"
          : ev.type === "train"
          ? "Google Maps 导航到到达站"
          : ev.type === "dining"
          ? "Google Maps 看默认美食区"
          : "Google Maps 导航到景点";
      mapButtonsHtml = `
        <div class="btn-row">
          <a class="btn btn-maps" href="${mapsPlaceUrl(placeQuery)}" target="_blank" rel="noopener noreferrer">
            📍 ${placeLabel}
          </a>
          ${
            hasDir
              ? `<a class="btn btn-dir" href="${mapsDirUrl(ev.prevAddress, ev.address, ev.travelMode || "walking")}" target="_blank" rel="noopener noreferrer">
                   🧭 从上一站路线（${ev.travelMode === "driving" ? "打车" : ev.travelMode === "transit" ? "地铁/轨道" : "步行"}）
                 </a>`
              : ""
          }
        </div>
      `;
    }

    return `
      <article class="event-card ${typeClass} ${optionalClass}">
        <div class="event-head">
          <span class="time-pill">🕒 ${escapeHtml(ev.time)}${ev.endTime ? ` – ${escapeHtml(ev.endTime)}` : ""}</span>
          ${
            ev.ticketBadge
              ? `<span class="status-pill ${escapeHtml(ev.ticketUrgency || "neutral")}">${escapeHtml(ev.ticketBadge)}</span>`
              : ""
          }
        </div>

        ${
          ev.transitFromPrev
            ? `<div class="transit-banner"><span>➡️</span><span>${escapeHtml(ev.transitFromPrev)}</span></div>`
            : ""
        }

        <div class="event-title-wrap">
          ${
            ev.address
              ? `<a class="card-title-link" href="${mapsPlaceUrl(placeQuery)}" target="_blank" rel="noopener noreferrer">
                   <span>${escapeHtml(ev.title)}</span><span aria-hidden="true">↗</span>
                 </a>`
              : `<strong style="font-size:1.1rem;">${escapeHtml(ev.title)}</strong>`
          }
          ${ev.titleEn ? `<span class="en-sub">${escapeHtml(ev.titleEn)}</span>` : ""}
        </div>

        ${ev.durationNote ? `<div class="duration-note">⏱️ ${escapeHtml(ev.durationNote)}</div>` : ""}
        ${ev.details ? `<p class="event-desc">${escapeHtml(ev.details)}</p>` : ""}
        ${ev.address ? `<p class="address-line">📍 ${escapeHtml(ev.address)}</p>` : ""}

        ${mapButtonsHtml}
        ${extraHtml}
      </article>
    `;
  }

  function renderMealSlot(day, ev) {
    const slotId = ev.mealSlotId;
    const saved = state.customMeals[slotId];
    const isEditing = editingMealSlotId === slotId;

    let selectedHtml = "";
    if (saved && saved.name) {
      const mealQuery = saved.address ? `${saved.name}, ${saved.address}` : `${saved.name}, ${day.cityEn}`;
      selectedHtml = `
        <div class="selected-meal-banner">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap;">
            <div>
              <span class="status-pill" style="background:#FEF3C7; color:#92400E;">⭐ 已选定本餐计划</span>
              <div style="font-size:1.05rem; font-weight:800; margin-top:4px;">${escapeHtml(saved.name)}</div>
              ${saved.time ? `<div class="small-note">🕒 计划用餐时间：${escapeHtml(saved.time)}</div>` : ""}
              ${saved.address ? `<div class="small-note">📍 ${escapeHtml(saved.address)}</div>` : ""}
              ${saved.note ? `<div style="font-size:0.88rem; margin-top:4px;">📝 ${escapeHtml(saved.note)}</div>` : ""}
            </div>
          </div>
          <div class="btn-row">
            <a class="btn btn-maps" href="${mapsPlaceUrl(mealQuery)}" target="_blank" rel="noopener noreferrer">
              📍 Google Maps 导航去这家餐厅
            </a>
            ${
              ev.prevAddress
                ? `<a class="btn btn-dir" href="${mapsDirUrl(ev.prevAddress, mealQuery, "driving")}" target="_blank" rel="noopener noreferrer">
                     🧭 从上一站怎么去
                   </a>`
                : ""
            }
            <button class="btn" type="button" data-open-meal-form="${slotId}">✏️ 修改</button>
            <button class="btn" type="button" data-clear-meal="${slotId}">恢复未选</button>
          </div>
        </div>
      `;
    }

    const recos = (ev.recommendations || [])
      .map((rec, idx) => {
        const isChosen = saved && saved.name === rec.name;
        const q = `${rec.nameEn || rec.name}, ${rec.address}`;
        return `
          <div class="meal-reco-item ${isChosen ? "chosen" : ""}">
            <div class="meal-reco-head">
              <div>
                <strong>${escapeHtml(rec.name)}</strong>
                <div class="small-note">${escapeHtml(rec.nameEn || "")}</div>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <a class="btn btn-maps" style="min-height:34px; padding:5px 10px; font-size:0.8rem;" href="${mapsPlaceUrl(q)}" target="_blank" rel="noopener noreferrer">📍 地图</a>
                <button class="btn ${isChosen ? "btn-primary" : ""}" style="min-height:34px; padding:5px 10px; font-size:0.8rem;" type="button" data-pick-reco="${slotId}" data-reco-idx="${idx}">
                  ${isChosen ? "✓ 已选定" : "选为本餐"}
                </button>
              </div>
            </div>
            <div class="small-note" style="color:var(--ink);">${escapeHtml(rec.note)}</div>
          </div>
        `;
      })
      .join("");

    const formVal = saved || { name: "", address: "", time: ev.time || "", note: "" };
    const formHtml = isEditing
      ? `
        <form class="meal-form" data-meal-form="${slotId}">
          <div style="font-weight:750;">✏️ 手动自定义「${escapeHtml(ev.mealLabel || "本餐")}」</div>
          <div class="field-group">
            <label>餐厅名称（中文或英文，填完会自动生成 Google Maps 导航）*</label>
            <input class="input" name="name" required placeholder="例如：Legal Sea Foods - Copley Place" value="${escapeHtml(formVal.name)}" />
          </div>
          <div class="field-group">
            <label>餐厅地址或街区（选填，越精确导航越准）</label>
            <input class="input" name="address" placeholder="例如：100 Huntington Ave, Boston, MA" value="${escapeHtml(formVal.address)}" />
          </div>
          <div class="field-group">
            <label>计划用餐时间（选填）</label>
            <input class="input" name="time" placeholder="例如：17:45" value="${escapeHtml(formVal.time)}" />
          </div>
          <div class="field-group">
            <label>点菜/排队备注（选填）</label>
            <input class="input" name="note" placeholder="例如：点蛤蜊浓汤、记得要温水" value="${escapeHtml(formVal.note)}" />
          </div>
          <div class="btn-row" style="margin-top:4px;">
            <button class="btn btn-primary" type="submit">💾 保存并生成地图导航</button>
            <button class="btn" type="button" data-cancel-meal-form="1">取消</button>
          </div>
        </form>
      `
      : "";

    return `
      <div class="dining-section">
        ${selectedHtml}
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:0.9rem;">🍽️ 顺路暖胃推荐 & 自定义餐厅</strong>
          ${
            !isEditing
              ? `<button class="btn btn-primary" style="min-height:36px; padding:6px 12px; font-size:0.83rem;" type="button" data-open-meal-form="${slotId}">
                   ✏️ 手动添加 / 修改餐厅
                 </button>`
              : ""
          }
        </div>
        ${formHtml}
        <div class="meal-reco-list">${recos}</div>
      </div>
    `;
  }

  function renderTicketVaultView() {
    return `
      <section class="card" style="background: linear-gradient(135deg, #004C7A 0%, #0D3552 100%); color: #FFFFFF;">
        <div class="card-kicker" style="color: #93D5FF;">Amtrak 东北走廊专列票夹</div>
        <h2 style="margin: 4px 0 8px;">🎫 三段火车电子票与实时检票口</h2>
        <p style="margin: 0; font-size: 0.92rem; color: #DCEEF9;">
          所有确认号与上传的电子票 PDF / 二维码截图<strong>仅存储在你当前手机或电脑的本地浏览器里（不上传服务器）</strong>，即使后续把网页发布到 GitHub Pages 也不会泄露个人隐私。
        </p>
        <div class="btn-row">
          <a class="btn" style="background:#FFFFFF; color:#004C7A;" href="https://www.amtrak.com/" target="_blank" rel="noopener noreferrer">
            🚆 打开 Amtrak My Trip 查所有订单 ↗
          </a>
          <a class="btn" style="background:rgba(255,255,255,0.14); color:#FFFFFF; border-color:rgba(255,255,255,0.3);" href="https://www.amtrak.com/track-your-train.html" target="_blank" rel="noopener noreferrer">
            ⏱️ Amtrak 实时列车正晚点 ↗
          </a>
        </div>
      </section>

      <div class="vault-grid">
        ${DATA.trains
          .map((tr) => {
            const tMeta = state.trainMeta[tr.id] || {};
            const fileMeta = ticketMetaIndex[tr.id];
            return `
              <article class="train-vault-card" id="vault-${tr.id}">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                  <span class="status-pill" style="background:var(--amtrak-soft); color:var(--amtrak);">${escapeHtml(tr.dateLabel)}</span>
                  ${
                    fileMeta
                      ? `<span class="ticket-attached-badge">✓ 已绑定本地车票：${escapeHtml(fileMeta.fileName)}</span>`
                      : `<span class="small-note">尚未上传电子票截图/PDF</span>`
                  }
                </div>

                <h3 style="margin:10px 0 4px;">${escapeHtml(tr.routeCn)}</h3>
                <div class="small-note">参考匹配车次：${escapeHtml(tr.matchedTrain)}</div>

                <div class="train-route-hero">
                  <div>
                    <div class="station-time">${escapeHtml(tr.depTime)}</div>
                    <div class="station-code">${escapeHtml(tr.fromCode)} · ${escapeHtml(tr.fromName)}</div>
                  </div>
                  <div style="text-align:center;">
                    <div style="font-size:0.84rem; font-weight:700; color:var(--amtrak);">🚆 ${escapeHtml(tr.duration)}</div>
                    <div style="font-size:0.76rem; color:var(--ink-muted);">发车前 3 分钟关闸</div>
                  </div>
                  <div style="text-align:right;">
                    <div class="station-time">${escapeHtml(tr.arrTime)}</div>
                    <div class="station-code">${escapeHtml(tr.toCode)} · ${escapeHtml(tr.toName)}</div>
                  </div>
                </div>

                <div class="tip-box">⏰ <strong>${escapeHtml(tr.arriveStationTarget)}</strong><br/>${escapeHtml(tr.boardingTips)}</div>

                <div class="vault-inputs">
                  <div class="field-group">
                    <label>6 位预订号 Confirmation #（仅存本机）</label>
                    <input class="input" data-train-meta="${tr.id}" data-field="confCode" placeholder="例如：A1B2C3" value="${escapeHtml(tMeta.confCode || "")}" />
                  </div>
                  <div class="field-group">
                    <label>实际车次号 Train #</label>
                    <input class="input" data-train-meta="${tr.id}" data-field="trainNo" placeholder="例如：Regional 120" value="${escapeHtml(tMeta.trainNo || "")}" />
                  </div>
                  <div class="field-group">
                    <label>车厢 / 座位备注</label>
                    <input class="input" data-train-meta="${tr.id}" data-field="carSeat" placeholder="例如：Coach 3 · 12A/12B" value="${escapeHtml(tMeta.carSeat || "")}" />
                  </div>
                </div>

                <div class="btn-row">
                  ${
                    fileMeta
                      ? `<button class="btn btn-green" type="button" data-view-ticket="${tr.id}">🎫 全屏亮出本地车票 / 二维码</button>
                         <button class="btn" type="button" data-del-ticket="${tr.id}">🗑️ 移除附件</button>`
                      : ""
                  }
                  <label class="btn btn-amtrak-soft" style="cursor:pointer;">
                    📎 ${fileMeta ? "更换车票 PDF / 截图" : "上传电子票 PDF / 截图到本机"}
                    <input type="file" accept="application/pdf,image/*" data-upload-ticket="${tr.id}" class="hidden" />
                  </label>
                  <button class="btn" type="button" data-copy-train-conf="${tr.id}">📋 复制预订号</button>
                  <a class="btn btn-amtrak" href="https://www.amtrak.com/" target="_blank" rel="noopener noreferrer">
                    🚆 打开 Amtrak 查票 ↗
                  </a>
                  <a class="btn btn-maps" href="${mapsPlaceUrl(`${tr.fromName}, ${tr.fromAddress}`)}" target="_blank" rel="noopener noreferrer">
                    📍 导航到出发站
                  </a>
                </div>
              </article>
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
            <div class="check-item ${checked ? "checked" : ""}" data-toggle-check="${item.id}">
              <input type="checkbox" ${checked ? "checked" : ""} aria-label="${escapeHtml(item.title)}" />
              <div style="flex:1;">
                <div class="check-title" style="font-weight:700;">${escapeHtml(item.title)}</div>
                ${item.detail ? `<div class="small-note" style="margin-top:2px;">${escapeHtml(item.detail)}</div>` : ""}
                ${
                  showLink && item.url
                    ? `<div style="margin-top:6px;">
                         <a class="btn btn-primary" style="min-height:32px; padding:4px 10px; font-size:0.8rem;" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">
                           🔗 直达官网预约/核实 ↗
                         </a>
                       </div>`
                    : ""
                }
              </div>
            </div>
          `;
        })
        .join("");

    return `
      <section class="card" style="border-left: 5px solid var(--urgent);">
        <div class="card-kicker" style="color: var(--urgent);">🔥 距出发已不足 3 周 · 急需立刻抢票与核实清单</div>
        <h2 style="margin:4px 0 10px; font-size:1.22rem;">景点预约 & 门票优惠追踪</h2>
        <p class="small-note" style="margin:0 0 12px;">记住随身携带<strong>有效大学学生证</strong>（Barnes $5、费城艺术馆 $14、MIT 博物馆 $10 都要现场验看）与护照原件。</p>
        ${renderCheckGroup(wp.urgentBookings, true)}
      </section>

      <section class="card">
        <div class="card-kicker">🚇 三城地铁卡 & 手机闪付指南</div>
        <h2 style="margin:4px 0 12px; font-size:1.22rem;">DC · 费城 · 波士顿 乘车不迷路</h2>
        <div style="display:grid; gap:12px;">
          ${DATA.transitGuides
            .map(
              (tg) => `
              <div class="card transit-card ${tg.color}" style="padding:14px 16px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
                  <strong>${escapeHtml(tg.city)}</strong>
                  <span class="status-pill free">${escapeHtml(tg.badge)}</span>
                </div>
                <ul style="margin:0; padding-left:18px; font-size:0.9rem;">
                  ${tg.points.map((p) => `<li style="margin-bottom:4px;">${escapeHtml(p)}</li>`).join("")}
                </ul>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <section class="card">
        <div class="card-kicker">❄️ 12 月中下旬气温与日落参考</div>
        <div style="display:grid; gap:10px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); margin-top:8px;">
          ${wp.climateSummary
            .map(
              (c) => `
              <div class="tip-box" style="margin:0;">
                <strong>${escapeHtml(c.city)}</strong>
                <div class="small-note">🌡️ ${escapeHtml(c.temp)}</div>
                <div class="small-note">🌇 日落：${escapeHtml(c.sunset)}</div>
                <div style="font-size:0.86rem; margin-top:4px;">${escapeHtml(c.tip)}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <section class="card">
        <div class="card-kicker">📱 出发前 1 周手机与软件准备</div>
        ${renderCheckGroup(wp.preTripPrep)}
      </section>

      <section class="card">
        <div class="card-kicker">🧳 母女暖冬随身打包清单</div>
        ${renderCheckGroup(wp.packingList)}
      </section>
    `;
  }

  function renderHelpCardsView() {
    return `
      <section class="card">
        <div class="card-kicker">🗣️ 母女出行沟通零压力</div>
        <h2 style="margin:4px 0 6px; font-size:1.25rem;">大字英文求助展示卡</h2>
        <p class="small-note" style="margin:0;">在酒店寄存行李、火车站找闸口、买学生票或餐厅点温水时，点击任一卡片<strong>「全屏大字展示」</strong>，直接把手机屏幕递给工作人员看即可！</p>
      </section>

      <div class="help-grid">
        ${DATA.helpCards
          .map(
            (hc) => `
            <article class="help-card">
              <div>
                <span class="status-pill hotel">${escapeHtml(hc.tag)}</span>
                <h3 style="margin:8px 0 8px; font-size:1.06rem;">${escapeHtml(hc.cn)}</h3>
                <div class="help-en">${escapeHtml(hc.en)}</div>
                <div class="small-note" style="margin-top:8px;">💡 ${escapeHtml(hc.phoneticNote)}</div>
              </div>
              <div class="btn-row">
                <button class="btn btn-primary" type="button" data-zoom-card="${hc.id}">🔍 全屏大字亮给对方看</button>
                <button class="btn" type="button" data-copy="${escapeHtml(hc.en)}" data-copy-label="英文句子">📋 复制</button>
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    `;
  }

  // ---------- Modals (Sync, Ticket Viewer, Flashcard) ----------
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
    if (!obj || typeof obj !== "object") throw new Error("无效的同步数据");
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
    } catch (err) {
      qrHtml = `<div class="tip-box" style="color:var(--urgent);">内容较长超出单张二维码容量，请使用下方「复制同步口令」或「导出 JSON 文件」。</div>`;
    }

    body.innerHTML = `
      <p class="small-note" style="margin-top:0;">
        无需注册账号或服务器！你在电脑上修改了<strong>自定义餐厅、每日备忘、清单勾选或 Plan B</strong> 后，可直接让手机扫码或粘贴口令把改动带过去。（注：车票 PDF/截图出于体积与安全仅保留在各自本机中。）
      </p>

      <label class="check-item" style="margin-bottom:12px;">
        <input id="sync-include-secrets" type="checkbox" ${includeSecrets ? "checked" : ""} />
        <div>
          <div style="font-weight:700; font-size:0.9rem;">同时携带车票预订号与酒店确认号</div>
          <div class="small-note">默认关闭；仅在确认将同步链接发给自己手机时勾选</div>
        </div>
      </label>

      ${
        !isHttp
          ? `<div class="field-group" style="margin-bottom:12px;">
               <label>当前是本地离线文件（file://），填入你部署后的网址可生成手机扫码直达链接（选填）：</label>
               <div style="display:flex; gap:8px;">
                 <input id="sync-deploy-base" class="input" placeholder="例如：https://你的名字.github.io/tvr/" value="${escapeHtml(savedBase)}" />
                 <button id="btn-save-deploy-base" class="btn" type="button">保存</button>
               </div>
             </div>`
          : ""
      }

      <div class="qr-frame">${qrHtml}</div>
      <div class="small-note" style="text-align:center;">
        ${effectiveBase ? "📱 用手机相机直接扫上方二维码，自动打开网页并合并最新改动！" : "📋 当前生成的是同步口令，点下方复制并贴到手机端网页「粘贴口令导入」即可。"}
      </div>

      <div class="btn-row" style="justify-content:center;">
        <button class="btn btn-primary" type="button" data-copy="${escapeHtml(syncText)}" data-copy-label="${effectiveBase ? "同步链接" : "同步口令"}">
          📋 复制${effectiveBase ? "同步链接" : "同步口令"}
        </button>
        <button id="btn-export-json" class="btn" type="button">💾 导出 JSON 完整备份</button>
        <label class="btn" style="cursor:pointer;">
          📂 导入 JSON 备份
          <input id="input-import-json" type="file" accept="application/json,.json" class="hidden" />
        </label>
      </div>

      <hr style="border:none; border-top:1px solid var(--border); margin:16px 0;" />

      <div class="field-group">
        <label>📥 在这台设备上导入来自另一端的「同步链接 / TVR_SYNC 口令」：</label>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input id="input-paste-sync" class="input" style="flex:1; min-width:200px;" placeholder="粘贴 https://...#sync=... 或 TVR_SYNC:..." />
          <button id="btn-apply-paste-sync" class="btn btn-green" type="button">立即合并导入</button>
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

    title.textContent = `🎫 ${tr.routeCn}（${tr.depTime}）`;
    body.innerHTML = `<div class="tip-box">正在从本机票夹读取电子车票…</div>`;
    openModal("ticket-modal");

    try {
      const rec = await getTicketRecord(trainId);
      if (!rec) {
        body.innerHTML = `<div class="tip-box">本机尚未上传此段车票，请前往「Amtrak 车票夹」上传 PDF 或截图。</div>`;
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
            <strong>${escapeHtml(tMeta.trainNo || tr.matchedTrain)}</strong>
            ${tMeta.confCode ? ` · 预订号：<strong>${escapeHtml(tMeta.confCode)}</strong>` : ""}
            ${tMeta.carSeat ? ` · ${escapeHtml(tMeta.carSeat)}` : ""}
          </div>
          <div style="display:flex; gap:8px;">
            ${
              tMeta.confCode
                ? `<button class="btn" type="button" data-copy="${escapeHtml(tMeta.confCode)}" data-copy-label="预订号">📋 复制预订号</button>`
                : ""
            }
            <a class="btn btn-amtrak" href="${blobUrl}" target="_blank" rel="noopener noreferrer" download="${escapeHtml(rec.fileName)}">
              ⬇️ 下载 / 新标签全屏看
            </a>
          </div>
        </div>
        <div class="ticket-preview-wrap">
          ${
            isImage
              ? `<img src="${blobUrl}" alt="Amtrak 电子车票 ${escapeHtml(rec.fileName)}" />`
              : isPdf
              ? `<iframe src="${blobUrl}" title="Amtrak 电子票 PDF"></iframe>`
              : `<div class="tip-box">已保存文件 ${escapeHtml(rec.fileName)}，请点击上方按钮下载打开。</div>`
          }
        </div>
      `;
    } catch {
      body.innerHTML = `<div class="tip-box">读取本地车票失败，请重新上传。</div>`;
    }
  }

  function openFlashcardModal(cardId) {
    const hc = DATA.helpCards.find((c) => c.id === cardId);
    const body = document.getElementById("flashcard-modal-body");
    if (!hc || !body) return;
    body.innerHTML = `
      <div class="flashcard-zoom">
        <div style="font-size:0.86rem; color:#F4A27E; font-weight:700;">${escapeHtml(hc.cn)}</div>
        <div class="zoom-en">${escapeHtml(hc.en)}</div>
        <div style="font-size:0.84rem; color:#CBD5E1;">${escapeHtml(hc.phoneticNote)}</div>
      </div>
      <div class="btn-row" style="justify-content:flex-end;">
        <button class="btn" type="button" data-copy="${escapeHtml(hc.en)}" data-copy-label="英文句子">📋 复制英文</button>
        <button class="btn btn-primary" type="button" data-close-modal="flashcard-modal">关闭</button>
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
      showToast("✨ 已成功接收并合并来自另一设备的同步数据！");
    } catch (err) {
      console.error("Failed to parse sync hash:", err);
      showToast("同步链接解析失败，请重新生成或改用 JSON 导入");
    }
  }

  // ---------- Event Delegation ----------
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const tabBtn = e.target.closest("[data-tab]");
      if (tabBtn) {
        state.activeTab = tabBtn.dataset.tab;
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
        saveState();
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.closest("#btn-mom-mode")) {
        state.momMode = !state.momMode;
        saveState();
        applyMomMode();
        showToast(state.momMode ? "已开启大字阅读模式" : "已恢复标准字体");
        return;
      }

      if (e.target.closest("#btn-open-sync") || e.target.closest("#mobile-sync-tab")) {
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
        const val = window.prompt("输入酒店确认号（仅保存在你当前设备本地，留空可清除）：", curr);
        if (val !== null) {
          state.hotelMeta[hId] = { ...(state.hotelMeta[hId] || {}), confCode: val.trim() };
          saveState();
          renderCurrentView();
          showToast(val.trim() ? "已保存酒店确认号" : "已清除酒店确认号");
        }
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
        showToast("已恢复未选状态");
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
        saveState();
        renderCurrentView();
        const card = document.getElementById(`vault-${gotoVaultBtn.dataset.gotoVault}`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const delTicketBtn = e.target.closest("[data-del-ticket]");
      if (delTicketBtn) {
        if (window.confirm("确定从本机票夹删除这段电子票附件吗？")) {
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
          showToast("已保存部署网址，二维码已更新");
        }
        return;
      }

      if (e.target.closest("#btn-export-json")) {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `美东旅行助手备份_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("已导出 JSON 备份文件");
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
          showToast("✨ 已成功合并同步数据！");
        } catch {
          showToast("口令格式有误，请确认完整粘贴");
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
        showToast(`已保存今日餐厅：${name}`);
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
            applyMomMode();
            renderCurrentView();
            closeModal("sync-modal");
            showToast("✨ 已导入 JSON 备份文件");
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
  updateCountdown();
  applyMomMode();
  bindEvents();
  checkIncomingSyncHash();
  renderCurrentView();
  refreshTicketMetaIndex();
  registerSW();
})();
