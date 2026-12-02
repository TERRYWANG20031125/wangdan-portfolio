/**
 * 王丹 · 个人作品集交互系统
 * 每个桌面对象均有明确含义与点击交互
 */

(function () {
  const { profile, categories } = PORTFOLIO_DATA;

  let activeCategoryId = "all";
  let vinylPlaying = false;
  let vinylIdx = 0;
  let ledIdx = 0;

  const VINYL_HIGHLIGHTS = [
    { title: "iQIYI · AI素材", desc: "爱奇艺新奇互娱实习\n30+ 套线上投放视频/图文" },
    { title: "National Awards", desc: "第17届大广赛全国三等奖\n2024学院奖全国优秀奖" },
    { title: "Top 1 / 35", desc: "本科生国家奖学金 ×2\n专业第1推免深圳大学" }
  ];

  // 4 种代表王丹专业方向的 7x7 LED 点阵图标
  const LED_MODES = [
    {
      label: "MODE · SPATIAL",
      grid: [
        0,0,1,1,1,0,0,
        0,1,0,0,0,1,0,
        1,0,1,1,1,0,1,
        1,0,1,0,1,0,1,
        1,0,1,1,1,0,1,
        0,1,0,0,0,1,0,
        0,0,1,1,1,0,0
      ]
    },
    {
      label: "MODE · UI / UX",
      grid: [
        1,1,1,1,1,1,1,
        1,0,0,0,0,0,1,
        1,1,1,1,1,1,1,
        1,0,1,0,0,0,1,
        1,0,1,0,1,1,1,
        1,0,1,0,0,0,1,
        1,1,1,1,1,1,1
      ]
    },
    {
      label: "MODE · GAME & IP",
      grid: [
        0,0,0,0,0,0,0,
        0,1,1,1,1,1,0,
        1,1,0,1,0,1,1,
        1,0,1,0,1,0,1,
        1,1,0,1,0,1,1,
        0,1,1,0,1,1,0,
        0,0,0,0,0,0,0
      ]
    },
    {
      label: "MODE · AIGC",
      grid: [
        0,0,0,1,0,0,0,
        0,0,1,1,1,0,0,
        0,1,1,1,1,1,0,
        1,1,1,0,1,1,1,
        0,1,1,1,1,1,0,
        0,0,1,1,1,0,0,
        0,0,0,1,0,0,0
      ]
    }
  ];

  const TERMINAL_COMMANDS = {
    whoami: {
      cmd: "~ $ whoami",
      out: "深圳大学设计硕士(推免) · 本科数字媒体艺术 1/35 · 2x 国家奖学金"
    },
    works: {
      cmd: "~ $ ls works/",
      out: "01_虚拟展厅  02_UI界面  03_IP  04_绘本  05_字体  06_海报  07_视频"
    },
    awards: {
      cmd: "~ $ cat awards.txt",
      out: "国家奖学金×2 · 大广赛全国三等奖/省一 · 学院奖国优 · NCDA省二 · 国创赛省铜"
    },
    tools: {
      cmd: "~ $ cat tools.txt",
      out: "Figma · Axure · PS · 剪映 · 即梦 · 可灵 · GPT · Gemini · Excel"
    }
  };

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("is-show"), 2000);
  }

  // 轻柔的 Web Audio 和弦反馈（点击黑胶时触发）
  function playSoftChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [392.0, 493.88, 587.33].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.05);
        gain.gain.setValueAtTime(0.001, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.035, now + i * 0.05 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.6);
      });
    } catch (_) {}
  }

  // 1. 开场动画（图1）
  function playIntro() {
    const overlay = document.getElementById("intro-overlay");
    if (!overlay) {
      document.body.classList.add("hero-ready");
      return;
    }
    document.body.classList.remove("hero-ready");
    overlay.classList.remove("is-hidden");

    overlay.querySelectorAll(".intro-char").forEach((el, idx) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = `introCharIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${idx * 60}ms forwards`;
    });

    setTimeout(() => {
      overlay.classList.add("is-hidden");
      setTimeout(() => document.body.classList.add("hero-ready"), 180);
    }, 1480);
  }

  // 2. LED 点阵
  function initLedMatrix() {
    const btn = document.getElementById("led-matrix-btn");
    const tag = document.getElementById("led-mode-tag");
    if (!btn || !tag) return;

    btn.innerHTML = Array.from({ length: 49 })
      .map(() => `<span class="led-dot"></span>`)
      .join("");
    const dots = btn.querySelectorAll(".led-dot");

    function renderMode(idx) {
      const mode = LED_MODES[idx % LED_MODES.length];
      dots.forEach((dot, i) => dot.classList.toggle("on", mode.grid[i] === 1));
      tag.textContent = mode.label;
    }

    renderMode(ledIdx);
    btn.addEventListener("click", () => {
      ledIdx = (ledIdx + 1) % LED_MODES.length;
      renderMode(ledIdx);
      showToast(`切换模式：${LED_MODES[ledIdx].label}`);
    });
  }

  // 3. 终端命令切换（带打字机动效）
  function initTerminal() {
    const cmdEl = document.getElementById("term-active-cmd");
    const outEl = document.getElementById("term-active-out");
    const tabs = document.querySelectorAll(".term-tab");
    if (!cmdEl || !outEl) return;

    let typeTimer = null;

    function runCmd(key) {
      const entry = TERMINAL_COMMANDS[key];
      if (!entry) return;
      tabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-cmd") === key));
      cmdEl.textContent = entry.cmd;
      clearInterval(typeTimer);
      outEl.textContent = "";
      let i = 0;
      typeTimer = setInterval(() => {
        i += 2;
        outEl.textContent = entry.out.slice(0, i);
        if (i >= entry.out.length) clearInterval(typeTimer);
      }, 16);
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => runCmd(tab.getAttribute("data-cmd")));
    });
  }

  // 4. 图标与文件夹
  function getCategoryIconSvg(type) {
    switch (type) {
      case "exhibition":
        return `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>`;
      case "ui":
        return `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M9 9v11"/></svg>`;
      case "ip":
        return `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="11" r="6"/><path d="M7 7.5L5.5 4.5M17 7.5l1.5-3"/><circle cx="10" cy="10.5" r="0.8" fill="currentColor"/><circle cx="14" cy="10.5" r="0.8" fill="currentColor"/><path d="M10.5 13.2c.8.6 2.2.6 3 0"/></svg>`;
      case "aigc":
        return `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M12 7l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"/></svg>`;
      case "type":
        return `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V5h16v2"/><path d="M12 5v14"/><path d="M9 19h6"/></svg>`;
      case "poster":
        return `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5"/><circle cx="14.5" cy="15.5" r="2"/></svg>`;
      default:
        return `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><polygon points="10 9.2 15.5 12 10 14.8 10 9.2" fill="currentColor" stroke="none"/></svg>`;
    }
  }

  function renderFolderSvg(color, iconType) {
    return `
      <div class="folder-svg-wrap" style="position:relative;width:88px;height:70px;">
        <svg width="88" height="70" viewBox="0 0 94 76" fill="none">
          <path d="M4 14C4 9.58 7.58 6 12 6H33.5C36.1 6 38.55 7.26 40.05 9.38L43 13.5H82C86.42 13.5 90 17.08 90 21.5V64C90 68.42 86.42 72 82 72H12C7.58 72 4 68.42 4 64V14Z" fill="${color}" fill-opacity="0.72"/>
          <rect x="11" y="16" width="72" height="44" rx="5" fill="#FFFFFF" fill-opacity="0.94"/>
          <path d="M4 26C4 22.69 6.69 20 10 20H84C87.31 20 90 22.69 90 26V64C90 68.42 86.42 72 82 72H12C7.58 72 4 68.42 4 64V26Z" fill="${color}"/>
          <path d="M4 26C4 22.69 6.69 20 10 20H84C87.31 20 90 22.69 90 26V28H4V26Z" fill="#FFFFFF" fill-opacity="0.24"/>
        </svg>
        <div style="position:absolute;inset:22px 0 0;display:grid;place-items:center;color:rgba(255,255,255,0.94);">
          ${getCategoryIconSvg(iconType)}
        </div>
      </div>
    `;
  }

  // 5. 7 列菱形目录
  function renderTOC() {
    const tocGrid = document.getElementById("toc-grid");
    if (!tocGrid) return;

    const diamondsHtml = Array.from({ length: 7 })
      .map(() => `<span class="toc-diamond" aria-hidden="true"></span>`)
      .join("");

    tocGrid.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="toc-col ${activeCategoryId === cat.id ? "is-active" : ""}" data-category-id="${cat.id}">
          <div class="toc-num">${cat.index}</div>
          <div class="toc-label">${cat.titleLine1}<br>${cat.titleLine2}</div>
          <div class="toc-diamonds">${diamondsHtml}</div>
          <div class="toc-page">${cat.page}</div>
          <div class="toc-en">${cat.titleEn}</div>
        </button>
      `
      )
      .join("");

    tocGrid.querySelectorAll(".toc-col").forEach((btn) => {
      btn.addEventListener("click", () => selectCategory(btn.getAttribute("data-category-id"), true));
    });
  }

  // 6. Finder 侧边栏与主视图
  function renderSidebar() {
    const sidebar = document.getElementById("finder-sidebar");
    if (!sidebar) return;

    sidebar.innerHTML = `
      <div class="sidebar-group-title">Favorites</div>
      <button type="button" class="sidebar-item ${activeCategoryId === "all" ? "is-active" : ""}" data-cat="all">
        <span class="sidebar-item-left"><span class="sidebar-dot" style="background:#1c1917;"></span><span>全部目录</span></span>
        <span class="sidebar-page">07</span>
      </button>
      ${categories
        .map(
          (cat) => `
          <button type="button" class="sidebar-item ${activeCategoryId === cat.id ? "is-active" : ""}" data-cat="${cat.id}">
            <span class="sidebar-item-left"><span class="sidebar-dot" style="background:${cat.folderColor};"></span><span>${cat.code} ${cat.title}</span></span>
            <span class="sidebar-page">${cat.page}</span>
          </button>
        `
        )
        .join("")}
    `;

    sidebar.querySelectorAll(".sidebar-item").forEach((btn) => {
      btn.addEventListener("click", () => selectCategory(btn.getAttribute("data-cat"), false));
    });
  }

  function renderFinderContent() {
    const content = document.getElementById("finder-content");
    const pathEl = document.getElementById("finder-path");
    const backBtn = document.getElementById("finder-back-btn");
    if (!content || !pathEl) return;

    if (activeCategoryId === "all") {
      pathEl.textContent = "~/wangdan/works";
      if (backBtn) backBtn.style.visibility = "hidden";

      content.innerHTML = `
        <div class="folder-grid">
          ${categories
            .map(
              (cat) => `
              <button type="button" class="folder-tile" data-open-cat="${cat.id}">
                ${renderFolderSvg(cat.folderColor, cat.icon)}
                <div class="folder-name">${cat.code} · ${cat.title}</div>
                <div class="folder-sub">${cat.titleEn}</div>
                <div class="folder-meta">${cat.works.length} 件作品 · 待填充</div>
              </button>
            `
            )
            .join("")}
        </div>
      `;

      content.querySelectorAll(".folder-tile").forEach((tile) => {
        tile.addEventListener("click", () => selectCategory(tile.getAttribute("data-open-cat"), false));
      });
      return;
    }

    const cat = categories.find((c) => c.id === activeCategoryId);
    if (!cat) return;

    pathEl.textContent = `~/wangdan/works/${cat.code}_${cat.title}`;
    if (backBtn) backBtn.style.visibility = "visible";

    const emptyCards = Array.from({ length: cat.placeholderSlots }).map((_, idx) => {
      const slotNum = String(idx + 1).padStart(2, "0");
      return `
        <button type="button" class="work-slot-card" data-empty-slot="${slotNum}">
          <div class="work-cover-empty">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>
            <span>SLOT ${cat.code}-${slotNum} · 封面预留</span>
          </div>
          <div class="work-slot-body">
            <div class="work-slot-kicker">${cat.title} · 作品位 ${slotNum}</div>
            <h4 class="work-slot-title">作品内容待补充</h4>
            <p class="work-slot-desc">点击预览单页作品排版结构，后续在 js/data.js 中填入即可展示。</p>
          </div>
        </button>
      `;
    });

    content.innerHTML = `
      <div class="category-banner">
        <div class="category-banner-title">
          <span class="category-banner-num">${cat.code}</span>
          <h3>${cat.title}</h3>
          <span class="category-banner-en">${cat.titleEn}</span>
        </div>
        <p>${cat.summary}</p>
      </div>
      <div class="works-grid">${emptyCards.join("")}</div>
    `;

    content.querySelectorAll("[data-empty-slot]").forEach((card) => {
      card.addEventListener("click", () => openSlotModal(cat, card.getAttribute("data-empty-slot")));
    });
  }

  function selectCategory(id, shouldScroll) {
    activeCategoryId = id;
    renderTOC();
    renderSidebar();
    renderFinderContent();
    if (shouldScroll) {
      const el = document.getElementById("works");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function openSlotModal(cat, slotNum) {
    const modal = document.getElementById("preview-modal");
    if (!modal) return;
    document.getElementById("modal-path").textContent = `${cat.code} ${cat.title} / SLOT ${slotNum}`;
    document.getElementById("modal-title").textContent = `${cat.title} · 作品位 ${slotNum}（待填充）`;
    document.getElementById("modal-desc").textContent = `此区域预留用于展示「${cat.title}」的项目背景、创意过程与最终成品。你可以随时在 js/data.js 的 "${cat.id}" 分类下填入图片、视频链接与说明。`;
    modal.classList.add("is-open");
  }

  function closeSlotModal() {
    const modal = document.getElementById("preview-modal");
    if (modal) modal.classList.remove("is-open");
  }

  // 7. 瑞士网格排版简历渲染
  function renderResume() {
    document.getElementById("resume-edu").innerHTML = profile.education
      .map(
        (e) => `
        <div class="resume-entry">
          <div class="re-top"><span class="re-title">${e.school}</span><span class="re-period">${e.period}</span></div>
          <div class="re-sub">${e.degree}</div>
          <p class="re-desc">${e.detail}</p>
        </div>
      `
      )
      .join("");

    document.getElementById("resume-intern").innerHTML = profile.internship
      .map(
        (item) => `
        <div class="resume-entry">
          <div class="re-top"><span class="re-title">${item.company}</span><span class="re-period">${item.period}</span></div>
          <div class="re-sub">${item.role}</div>
          <p class="re-desc">${item.highlights.join("<br>")}</p>
        </div>
      `
      )
      .join("");

    document.getElementById("resume-projects").innerHTML = profile.projects
      .map(
        (p) => `
        <div class="resume-entry">
          <div class="re-title">${p.name}</div>
          <div class="re-sub">${p.role}</div>
          <p class="re-desc">${p.desc}</p>
        </div>
      `
      )
      .join("");

    document.getElementById("resume-awards").innerHTML = profile.awards
      .map((a, idx) => `<div class="award-item"><span>${a}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--ink-faint);">0${idx + 1}</span></div>`)
      .join("");

    document.getElementById("skills-grid").innerHTML = profile.skills
      .map((s) => `<span class="skill-pill">${s}</span>`)
      .join("");
  }

  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    playIntro();
    initLedMatrix();
    initTerminal();
    renderTOC();
    renderSidebar();
    renderFinderContent();
    renderResume();
    initScrollReveal();

    // 1) 工牌点击 3D 翻转查看联系方式
    const badgeScene = document.getElementById("badge-flip-scene");
    if (badgeScene) {
      badgeScene.addEventListener("click", (e) => {
        if (e.target.closest("#copy-email-btn")) return;
        badgeScene.classList.toggle("is-flipped");
      });
    }

    // 复制邮箱按钮
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (navigator.clipboard) {
          navigator.clipboard.writeText(profile.email).catch(() => {});
        }
        showToast(`已复制邮箱：${profile.email}`);
      });
    }

    // 2) 黑胶点击旋转 + 切换履历高光 + 柔和音效
    const vinylCard = document.getElementById("vinyl-card");
    if (vinylCard) {
      vinylCard.addEventListener("click", () => {
        vinylPlaying = !vinylPlaying;
        vinylCard.classList.toggle("is-playing", vinylPlaying);
        if (vinylPlaying) {
          playSoftChime();
          vinylIdx = (vinylIdx + 1) % VINYL_HIGHLIGHTS.length;
          const item = VINYL_HIGHLIGHTS[vinylIdx];
          document.getElementById("vinyl-title").textContent = item.title;
          document.getElementById("vinyl-desc").innerHTML = item.desc.replace("\n", "<br>");
          document.getElementById("vinyl-state").textContent = "● Spinning · 点击切换";
        } else {
          document.getElementById("vinyl-state").textContent = "▶ Click to Spin";
        }
      });
    }

    // 3) 签名点击重绘
    const sigBtn = document.getElementById("signature-btn");
    if (sigBtn) {
      sigBtn.addEventListener("click", () => {
        const path = sigBtn.querySelector(".signature-path");
        if (!path) return;
        path.style.animation = "none";
        void path.offsetWidth;
        path.style.animation = "drawSig 1.3s cubic-bezier(0.35, 0, 0.2, 1) forwards";
      });
    }

    // 4) 3D 文件夹直达作品档案馆
    const heroFolder = document.getElementById("hero-folder-btn");
    if (heroFolder) {
      heroFolder.addEventListener("click", () => selectCategory("all", true));
    }

    // 5) 展览票根点击盖章 + 跳转作品目录
    const ticketBtn = document.getElementById("ticket-stub");
    if (ticketBtn) {
      ticketBtn.addEventListener("click", () => {
        ticketBtn.classList.add("is-stamped");
        showToast("CHECKED IN ✓ 前往 7 大作品目录");
        setTimeout(() => {
          document.getElementById("index").scrollIntoView({ behavior: "smooth", block: "start" });
        }, 420);
      });
    }

    // 返回全部目录
    const backBtn = document.getElementById("finder-back-btn");
    if (backBtn) backBtn.addEventListener("click", () => selectCategory("all", false));

    // 重播开场动画
    const replayBtn = document.getElementById("replay-intro-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(playIntro, 240);
      });
    }

    // 弹窗关闭
    const modalClose = document.getElementById("modal-close");
    const modalBackdrop = document.getElementById("preview-modal");
    if (modalClose) modalClose.addEventListener("click", closeSlotModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeSlotModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSlotModal();
    });
  });
})();
