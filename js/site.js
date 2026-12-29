/* ==========================================================================
   the mōment · Shared Multi-Page Interaction & Splash Choreography (v3.1)
   Pure English Header/Controls + Bilingual EN/ZH Portfolio & Directory
   ========================================================================== */

(function () {
  "use strict";

  const body = document.body;
  const pageId = body.dataset.page || "home";
  const projects = (window.TM_DATA && window.TM_DATA.projects) || [];

  /* ------------------------------------------------------------------------
     1. Pure English Top Masthead Bar + Bilingual Level 2/3 Directory & Footer
     ------------------------------------------------------------------------ */
  function buildHeaderAndDrawer() {
    const headerSlot = document.getElementById("site-header-slot");
    if (!headerSlot) return;

    const navItems = [
      { id: "projects", href: "projects.html", label: "Projects" },
      { id: "about", href: "about.html", label: "About" },
      { id: "connect", href: "connect.html", label: "Connect" }
    ];

    const navHtml = navItems
      .map(
        (item) =>
          `<a class="nav-link${pageId === item.id || (pageId === "project" && item.id === "projects") ? " is-active" : ""}" href="${item.href}">${item.label}</a>`
      )
      .join("");

    const projectLinksHtml = projects
      .map(
        (p) =>
          `<li><a class="dir-link" href="project.html?id=${p.id}" data-preview="${p.thumbImg}" data-caption="${p.enTitle} · ${p.zhTitle} · ${p.area}"><span>${p.enTitle}</span><span class="dir-sub">${p.zhTitle}</span></a></li>`
      )
      .join("");

    headerSlot.innerHTML = `
      <header class="site-header" role="banner">
        <div class="header-inner">
          <a class="brand-link" href="index.html" aria-label="the mōment Home">
            <img class="brand-wordmark" src="assets/the_moment_wordmark_white.png" alt="the mōment" width="150" height="21" />
          </a>
          <nav class="header-nav" aria-label="Primary Navigation">
            ${navHtml}
            <button type="button" class="nav-menu-btn" id="dirToggleBtn" aria-expanded="false" aria-controls="directoryDrawer">
              <span>Menu</span>
              <span class="menu-lines" aria-hidden="true"><span></span><span></span></span>
            </button>
          </nav>
        </div>
      </header>
      <div class="directory-backdrop" id="directoryBackdrop" aria-hidden="true"></div>
      <aside class="directory-drawer" id="directoryDrawer" aria-label="Site Directory" aria-hidden="true">
        <div class="directory-grid">
          <div>
            <h2 class="dir-col-title">Projects</h2>
            <ul class="dir-list">
              <li><a class="dir-link" href="projects.html" data-preview="assets/space_sheer_dining.jpg" data-caption="All Residential Projects & Light Studies · 全部住宅空间作品"><span>All Projects</span><span class="dir-sub">全部空间</span></a></li>
              ${projectLinksHtml}
            </ul>
          </div>
          <div>
            <h2 class="dir-col-title">Studio</h2>
            <ul class="dir-list">
              <li><a class="dir-link" href="about.html#story" data-preview="assets/at_four_table_chair.jpg" data-caption="At Four & Unknown Design Heritage · 品牌故事与溯源"><span>At Four Story</span><span class="dir-sub">品牌故事</span></a></li>
              <li><a class="dir-link" href="about.html#process" data-preview="assets/craft_tape_floor.jpg" data-caption="Four Stages of Residential Design · 住宅设计四阶段"><span>Four Stages</span><span class="dir-sub">四阶段工作法</span></a></li>
              <li><a class="dir-link" href="about.html#materials" data-preview="assets/mat_linen_walnut.jpg" data-caption="Tactile Materiality & Light Archive · 材质与光线档案"><span>Material Archive</span><span class="dir-sub">材质档案</span></a></li>
              <li><a class="dir-link" href="about.html#curation" data-preview="assets/obj_chair_armrest.jpg" data-caption="Residential Interior Focus & Curation Boundary · 选物边界说明"><span>Practice Boundary</span><span class="dir-sub">业务边界</span></a></li>
            </ul>
          </div>
          <div>
            <h2 class="dir-col-title">Connect</h2>
            <ul class="dir-list">
              <li><a class="dir-link" href="connect.html" data-preview="assets/connect_night_window_hd.jpg" data-caption="Private Residence Inquiry · 预约私宅初谈"><span>Private Inquiry</span><span class="dir-sub">预约初谈</span></a></li>
              <li><a class="dir-link" href="index.html?splash=1" id="dirReplaySplash" data-preview="assets/hero_live_poster.jpg" data-caption="Replay Opening Light Sequence · 重播品牌开屏动画"><span>Replay Intro</span><span class="dir-sub">重播开屏</span></a></li>
            </ul>
          </div>
          <div class="dir-preview-col">
            <div class="dir-preview">
              <img id="dirPreviewImg" src="assets/at_four_lantern_table.jpg" alt="Directory Preview" />
            </div>
            <p class="dir-preview-caption" id="dirPreviewCaption">At Four Residence · 午后四点之家 · 142 m²</p>
          </div>
        </div>
      </aside>
    `;

    const toggleBtn = document.getElementById("dirToggleBtn");
    const drawer = document.getElementById("directoryDrawer");
    const backdrop = document.getElementById("directoryBackdrop");
    const previewImg = document.getElementById("dirPreviewImg");
    const previewCaption = document.getElementById("dirPreviewCaption");

    function setDrawer(open) {
      toggleBtn.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      drawer.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      body.classList.toggle("menu-open", open);
    }

    toggleBtn.addEventListener("click", function () {
      const next = toggleBtn.getAttribute("aria-expanded") !== "true";
      setDrawer(next);
    });

    backdrop.addEventListener("click", function () {
      setDrawer(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawer(false);
      }
    });

    drawer.querySelectorAll(".dir-link[data-preview]").forEach(function (link) {
      link.addEventListener("mouseenter", function () {
        const src = link.getAttribute("data-preview");
        const cap = link.getAttribute("data-caption");
        if (src && previewImg) previewImg.src = src;
        if (cap && previewCaption) previewCaption.textContent = cap;
      });
    });

    const replayBtn = document.getElementById("dirReplaySplash");
    if (replayBtn && pageId === "home") {
      replayBtn.addEventListener("click", function (e) {
        e.preventDefault();
        setDrawer(false);
        runSplash(true);
      });
    }
  }

  function buildFooter() {
    const footerSlot = document.getElementById("site-footer-slot");
    if (!footerSlot) return;

    footerSlot.innerHTML = `
      <footer class="site-footer" role="contentinfo">
        <div class="wrap">
          <div class="footer-grid">
            <div>
              <img class="footer-o" src="assets/the_moment_symbol_o_white.png" alt="ō" width="30" height="42" />
              <p class="copy-en" style="color: var(--ink-on-dark); max-width: 36ch; margin-bottom: 6px;">
                Residential interior architecture studio born from Unknown Design.
              </p>
              <p class="meta-text footer-bio-zh" style="color: var(--ink-on-dark-muted); max-width: 34ch;">
                专注于生活温度的住宅室内设计工作室，源于 Unknown Design 独立家居板块。
              </p>
            </div>
            <ul class="footer-mobile-nav" aria-label="Footer Quick Links">
              <li><a href="projects.html">Projects</a></li>
              <li><a href="about.html">About</a></li>
              <li><a href="connect.html">Connect</a></li>
              <li><button type="button" id="footerReplaySplashMob">Replay Intro</button></li>
            </ul>
            <div class="footer-col-desktop">
              <h2 class="footer-heading">Projects</h2>
              <ul class="footer-links">
                <li><a href="projects.html">All Projects<span class="zh-sub">全部空间</span></a></li>
                <li><a href="project.html?id=at-four">At Four Residence<span class="zh-sub">午后四点之家</span></a></li>
                <li><a href="project.html?id=light-renovation">2700K Light Study<span class="zh-sub">光影改造</span></a></li>
              </ul>
            </div>
            <div class="footer-col-desktop">
              <h2 class="footer-heading">Studio</h2>
              <ul class="footer-links">
                <li><a href="about.html">About<span class="zh-sub">关于我们</span></a></li>
                <li><a href="about.html#process">Four Stages<span class="zh-sub">四阶段</span></a></li>
                <li><a href="about.html#materials">Material Archive<span class="zh-sub">材质档案</span></a></li>
              </ul>
            </div>
            <div class="footer-col-desktop">
              <h2 class="footer-heading">Connect</h2>
              <ul class="footer-links">
                <li><a href="connect.html">Private Inquiry<span class="zh-sub">预约初谈</span></a></li>
                <li><button type="button" id="footerReplaySplash">Replay Intro<span class="zh-sub">重播开屏</span></button></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>the mōment · Residential Interior Design · At Four</span>
            <span class="footer-note-long">Prototype archive using studio-directed At Four light film and concept imagery prior to full site photography.</span>
          </div>
        </div>
      </footer>
    `;

    [document.getElementById("footerReplaySplash"), document.getElementById("footerReplaySplashMob")].forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener("click", function () {
        if (pageId === "home") {
          window.scrollTo({ top: 0, behavior: "instant" });
          runSplash(true);
        } else {
          window.location.href = "index.html?splash=1";
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Splash Intro Choreography (Dark ō Glow → Collapses Up Into 60px Bar)
     ------------------------------------------------------------------------ */
  let splashTimers = [];

  function clearSplashTimers() {
    splashTimers.forEach(function (id) {
      clearTimeout(id);
    });
    splashTimers = [];
  }

  function finishSplashImmediately(stage) {
    clearSplashTimers();
    stage.classList.remove("phase-1", "phase-2", "phase-3", "is-folding");
    stage.classList.add("is-gone");
    body.classList.remove("splash-lock");
    try {
      sessionStorage.setItem("tm_splash_seen", "1");
    } catch (_) {}
  }

  function runSplash(forceReplay) {
    const stage = document.getElementById("splashStage");
    if (!stage) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      finishSplashImmediately(stage);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const urlForced = params.get("splash") === "1";
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem("tm_splash_seen") === "1";
    } catch (_) {}

    if (!forceReplay && !urlForced && alreadySeen) {
      finishSplashImmediately(stage);
      return;
    }

    clearSplashTimers();
    stage.classList.remove("is-gone", "is-folding", "phase-1", "phase-2", "phase-3");
    body.classList.add("splash-lock");

    void stage.offsetWidth;

    splashTimers.push(
      setTimeout(function () {
        stage.classList.add("phase-1");
      }, 90)
    );
    splashTimers.push(
      setTimeout(function () {
        stage.classList.add("phase-2");
      }, 520)
    );
    splashTimers.push(
      setTimeout(function () {
        stage.classList.add("phase-3");
      }, 1100)
    );
    splashTimers.push(
      setTimeout(function () {
        stage.classList.add("is-folding");
        body.classList.remove("splash-lock");
      }, 2100)
    );
    splashTimers.push(
      setTimeout(function () {
        stage.classList.add("is-gone");
        try {
          sessionStorage.setItem("tm_splash_seen", "1");
        } catch (_) {}
      }, 3050)
    );

    const skipBtn = document.getElementById("splashSkipBtn");
    if (skipBtn && !skipBtn.dataset.bound) {
      skipBtn.dataset.bound = "1";
      skipBtn.addEventListener("click", function () {
        clearSplashTimers();
        stage.classList.add("is-folding");
        body.classList.remove("splash-lock");
        splashTimers.push(
          setTimeout(function () {
            finishSplashImmediately(stage);
          }, 760)
        );
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Gentle Scroll Reveal
     ------------------------------------------------------------------------ */
  function initReveals() {
    const els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!els.length) return;

    function revealVisibleByRect() {
      const vh = window.innerHeight || 900;
      els.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          el.classList.add("is-visible");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.005, rootMargin: "0px 0px -24px 0px" }
      );
      els.forEach(function (el) {
        io.observe(el);
      });
    }

    revealVisibleByRect();
    window.addEventListener("scroll", revealVisibleByRect, { passive: true });
  }

  /* ------------------------------------------------------------------------
     4. Home Video Playback Toggle (Pure English Control)
     ------------------------------------------------------------------------ */
  function initHomeVideo() {
    const video = document.getElementById("heroLiveVideo");
    const toggle = document.getElementById("heroVideoToggle");
    if (!video || !toggle) return;

    toggle.addEventListener("click", function () {
      if (video.paused) {
        video.play().catch(function () {});
        toggle.textContent = "Pause";
      } else {
        video.pause();
        toggle.textContent = "Play";
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Projects Index Page (Bilingual Filters + EN Overview/Index Switcher)
     ------------------------------------------------------------------------ */
  function initProjectsPage() {
    const overviewEl = document.getElementById("projectsOverview");
    const indexListEl = document.getElementById("projectsArchiveList");
    const previewImg = document.getElementById("archivePreviewImg");
    const previewCaption = document.getElementById("archivePreviewCaption");
    if (!overviewEl || !indexListEl) return;

    let currentFilter = "all";
    let currentView = "overview";

    function renderProjects() {
      const filtered =
        currentFilter === "all"
          ? projects
          : projects.filter(function (p) {
              return p.category === currentFilter;
            });

      let overviewHtml = "";
      for (let i = 0; i < filtered.length; i += 2) {
        const pair = filtered.slice(i, i + 2);
        const rowPattern = (i / 2) % 2 === 0 ? "pattern-a" : "pattern-b";
        overviewHtml += `<div class="project-row ${rowPattern}">`;
        pair.forEach(function (p, idx) {
          const isStaggered = idx === 1 ? " is-staggered" : "";
          const frameClass =
            (rowPattern === "pattern-a" && idx === 0) ||
            (rowPattern === "pattern-b" && idx === 1)
              ? "ratio-wide"
              : "ratio-tall";
          overviewHtml += `
            <a class="project-tile${isStaggered}" href="project.html?id=${p.id}">
              <div class="work-frame ${frameClass}">
                <img src="${p.thumbImg}" alt="${p.enTitle}" loading="lazy" />
              </div>
              <div class="work-title-row">
                <div class="work-title-stack">
                  <h2 class="work-title-en">${p.enTitle}</h2>
                  <p class="work-title-zh">${p.zhTitle}</p>
                </div>
                <span class="work-meta-tag">${p.categoryEn} · ${p.area}</span>
              </div>
              <div class="bilingual-copy">
                <p class="copy-en">${p.shortEn}</p>
                <p class="copy-zh">${p.shortZh}</p>
              </div>
            </a>
          `;
        });
        overviewHtml += `</div>`;
      }
      overviewEl.innerHTML = overviewHtml;

      indexListEl.innerHTML = filtered
        .map(
          (p) => `
          <a class="archive-row" href="project.html?id=${p.id}" data-img="${p.thumbImg}" data-cap="${p.enTitle} · ${p.zhTitle} · ${p.area}">
            <span class="archive-title-cell">
              <span class="archive-row-en">${p.enTitle}</span>
              <span class="archive-row-zh">${p.zhTitle}</span>
            </span>
            <span class="meta-text">${p.categoryEn}<br />${p.categoryZh}</span>
            <span class="meta-text">${p.area}</span>
            <span class="meta-text">${p.focusEn}<br />${p.focusZh}</span>
          </a>
        `
        )
        .join("");

      if (filtered[0] && previewImg) {
        previewImg.src = filtered[0].thumbImg;
        previewCaption.textContent =
          filtered[0].enTitle + " · " + filtered[0].zhTitle + " · " + filtered[0].area;
      }

      indexListEl.querySelectorAll(".archive-row").forEach(function (row) {
        row.addEventListener("mouseenter", function () {
          if (previewImg) previewImg.src = row.getAttribute("data-img");
          if (previewCaption) previewCaption.textContent = row.getAttribute("data-cap");
        });
      });

      const indexWrap = document.getElementById("projectsIndexView");
      if (currentView === "overview") {
        overviewEl.classList.remove("is-hidden");
        indexWrap.classList.remove("is-active");
      } else {
        overviewEl.classList.add("is-hidden");
        indexWrap.classList.add("is-active");
      }
    }

    document.querySelectorAll(".tab-control[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentFilter = btn.getAttribute("data-filter");
        document.querySelectorAll(".tab-control[data-filter]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderProjects();
      });
    });

    document.querySelectorAll(".view-btn[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentView = btn.getAttribute("data-view");
        document.querySelectorAll(".view-btn[data-view]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderProjects();
      });
    });

    renderProjects();
  }

  /* ------------------------------------------------------------------------
     6. Single Project Detail Page (Level 3 Depth Reader)
     ------------------------------------------------------------------------ */
  function initProjectDetailPage() {
    const root = document.getElementById("projectDetailRoot");
    if (!root || !projects.length) return;

    const params = new URLSearchParams(window.location.search);
    const reqId = params.get("id") || "at-four";
    let idx = projects.findIndex(function (p) {
      return p.id === reqId;
    });
    if (idx < 0) idx = 0;

    const proj = projects[idx];
    const nextProj = projects[(idx + 1) % projects.length];
    document.title = proj.enTitle + " · Projects · the mōment";

    const specsHtml = proj.specs
      .map(
        (s) => `
        <div>
          <p class="spec-label">${s.label}</p>
          <p class="spec-val">${s.value}</p>
        </div>
      `
      )
      .join("");

    const essayHtml = proj.essay
      .map(
        (para) => `
        <div class="bilingual-copy">
          <p class="copy-en">${para.en}</p>
          <p class="copy-zh">${para.zh}</p>
        </div>
      `
      )
      .join("");

    let planSectionHtml = "";
    if (proj.planImg && proj.planNotes && proj.planNotes.length) {
      planSectionHtml = `
        <section class="detail-section reveal">
          <div class="wrap">
            <div class="detail-section-head">
              <h2 class="section-heading">Plan & Scale</h2>
              <div class="bilingual-copy">
                <p class="copy-en">Every plan begins with daily movement and natural light paths before defining walls or cabinetry.</p>
                <p class="copy-zh">每一次平面调整都从屋主日常的高频动作出发，先厘清动线与采光路径，再落笔隔墙与柜体尺寸。</p>
              </div>
            </div>
            <div class="plan-stage">
              <div class="plan-sheet">
                <img src="${proj.planImg}" alt="${proj.enTitle} Floorplan" />
              </div>
              <ul class="plan-notes">
                ${proj.planNotes
                  .map(
                    (n) => `
                    <li>
                      <p class="plan-note-title">${n.title}</p>
                      <div class="bilingual-copy">
                        <p class="copy-en">${n.en}</p>
                        <p class="copy-zh">${n.zh}</p>
                      </div>
                    </li>
                  `
                  )
                  .join("")}
              </ul>
            </div>
          </div>
        </section>
      `;
    }

    let sequenceSectionHtml = "";
    if (proj.sequence) {
      sequenceSectionHtml = `
        <section class="detail-section reveal">
          <div class="wrap">
            <div class="detail-section-head">
              <h2 class="section-heading">${proj.sequence.title}</h2>
              <div class="bilingual-copy">
                <p class="copy-en">${proj.sequence.summaryEn}</p>
                <p class="copy-zh">${proj.sequence.summaryZh}</p>
              </div>
            </div>
            <div class="sequence-trio">
              ${proj.sequence.frames
                .map(
                  (f) => `
                  <figure>
                    <img src="${f.img}" alt="${f.caption}" />
                    <figcaption class="meta-text">${f.caption}</figcaption>
                  </figure>
                `
                )
                .join("")}
            </div>
          </div>
        </section>
      `;
    }

    let lightSectionHtml = "";
    if (proj.lightCompare) {
      const lc = proj.lightCompare;
      lightSectionHtml = `
        <section class="detail-section reveal">
          <div class="wrap">
            <div class="light-compare-wrap">
              <div class="light-stage" id="detailLightStage">
                <img class="layer-after" src="${lc.afterImg}" alt="${lc.afterLabel}" />
                <img class="layer-before" src="${lc.beforeImg}" alt="${lc.beforeLabel}" />
              </div>
              <div>
                <h2 class="section-heading">${lc.title}</h2>
                <div class="light-switch-group" role="tablist" aria-label="Lighting Comparison">
                  <button type="button" class="light-switch-btn is-active" data-state="after">${lc.afterLabel}</button>
                  <button type="button" class="light-switch-btn" data-state="before">${lc.beforeLabel}</button>
                </div>
                <div class="bilingual-copy">
                  <p class="copy-en" id="detailLightNoteEn">${lc.afterNoteEn}</p>
                  <p class="copy-zh" id="detailLightNoteZh">${lc.afterNoteZh}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    const galleryHtml = proj.gallery
      .map(
        (g) => `
        <figure>
          <img class="${g.kind}" src="${g.img}" alt="${g.caption}" />
          <figcaption class="meta-text">${g.caption}</figcaption>
        </figure>
      `
      )
      .join("");

    root.innerHTML = `
      <article>
        <section class="detail-opening">
          <div class="detail-hero-media">
            <img src="${proj.heroImg}" alt="${proj.enTitle}" />
          </div>
          <div class="detail-narrative-col">
            <div>
              <h1 class="detail-title">${proj.enTitle}</h1>
              <p class="detail-zh-title">${proj.zhTitle}</p>
              <div class="detail-spec-list">${specsHtml}</div>
              <div class="detail-essay">${essayHtml}</div>
            </div>
            <div>
              <a class="doorway-link" href="connect.html">Inquire About a Similar Space <span class="zh-sub">预约类似户型初谈</span></a>
            </div>
          </div>
        </section>

        ${planSectionHtml}
        ${sequenceSectionHtml}
        ${lightSectionHtml}

        <section class="detail-section reveal">
          <div class="wrap">
            <div class="detail-section-head">
              <h2 class="section-heading">Materials & Sequence</h2>
              <div class="bilingual-copy">
                <p class="copy-en">${proj.materialsEn}</p>
                <p class="copy-zh">${proj.materialsZh}</p>
              </div>
            </div>
            <div class="detail-photo-pair">
              ${galleryHtml}
            </div>
            <div class="curation-footnote" style="margin-top: 56px;">
              <p class="spec-label">Spatial Pairing Note · 方案内搭配注脚</p>
              <div class="bilingual-copy">
                <p class="copy-en">${proj.curationNoteEn}</p>
                <p class="copy-zh">${proj.curationNoteZh}</p>
              </div>
            </div>
          </div>
        </section>

        <nav class="wrap detail-pager" aria-label="Project Navigation">
          <a class="doorway-link" href="projects.html">All Projects <span class="zh-sub">返回全部作品</span></a>
          <a class="doorway-link" href="project.html?id=${nextProj.id}">Next: ${nextProj.enTitle} <span class="zh-sub">${nextProj.zhTitle}</span></a>
        </nav>
      </article>
    `;

    const lightStage = document.getElementById("detailLightStage");
    const lightNoteEn = document.getElementById("detailLightNoteEn");
    const lightNoteZh = document.getElementById("detailLightNoteZh");
    if (lightStage && proj.lightCompare) {
      root.querySelectorAll(".light-switch-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const st = btn.getAttribute("data-state");
          lightStage.classList.toggle("is-before", st === "before");
          root.querySelectorAll(".light-switch-btn").forEach(function (b) {
            b.classList.toggle("is-active", b === btn);
          });
          if (lightNoteEn) {
            lightNoteEn.textContent =
              st === "before" ? proj.lightCompare.beforeNoteEn : proj.lightCompare.afterNoteEn;
          }
          if (lightNoteZh) {
            lightNoteZh.textContent =
              st === "before" ? proj.lightCompare.beforeNoteZh : proj.lightCompare.afterNoteZh;
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. About Page Materiality Archive Ribbon
     ------------------------------------------------------------------------ */
  function initAboutMaterials() {
    const ribbon = document.getElementById("materialRibbon");
    const materials = (window.TM_DATA && window.TM_DATA.materials) || [];
    if (!ribbon || !materials.length) return;

    ribbon.innerHTML = materials
      .map(
        (m) => `
        <article class="material-card">
          <div class="material-photo">
            <img src="${m.img}" alt="${m.en}" loading="lazy" />
          </div>
          <h3 class="material-name-en">${m.en}</h3>
          <p class="material-name-zh">${m.zh}</p>
          <p class="meta-text" style="color: var(--ink-body); margin-bottom: 4px;">${m.summaryEn}</p>
          <p class="meta-text">${m.summaryZh}</p>
          <button type="button" class="material-toggle" aria-expanded="false">Material Notes</button>
          <div class="material-back">${m.notes}</div>
        </article>
      `
      )
      .join("");

    ribbon.querySelectorAll(".material-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const card = btn.closest(".material-card");
        const expanded = card.classList.toggle("is-expanded");
        btn.setAttribute("aria-expanded", String(expanded));
        btn.textContent = expanded ? "Close Notes" : "Material Notes";
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Connect Page Consultation Letter Form
     ------------------------------------------------------------------------ */
  function initConnectForm() {
    const form = document.getElementById("connectInquiryForm");
    const receipt = document.getElementById("connectReceipt");
    if (!form || !receipt) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameVal = (form.elements.name.value || "Friend").trim();
      const scopeVal = form.elements.scope.value || "Full Residence";
      receipt.textContent =
        nameVal +
        ", your inquiry (" +
        scopeVal +
        ") has been recorded locally in this prototype. 正式上线接入工作室官方联络渠道后，提交将直接送达主理人案头。";
      receipt.classList.add("is-shown");
    });
  }

  /* ------------------------------------------------------------------------
     Boot Sequence
     ------------------------------------------------------------------------ */
  buildHeaderAndDrawer();
  buildFooter();

  if (pageId === "home") {
    runSplash(false);
    initHomeVideo();
  } else if (pageId === "projects") {
    initProjectsPage();
  } else if (pageId === "project") {
    initProjectDetailPage();
  } else if (pageId === "about") {
    initAboutMaterials();
  } else if (pageId === "connect") {
    initConnectForm();
  }

  initReveals();
})();
