(function () {
  const MOBILE_BP = 768;

  // Inject mobile-first responsive CSS scoped to <= 768px
  const style = document.createElement("style");
  style.textContent = `
    .mobile-input-toggle-wrap {
      display: none;
    }

    @media (max-width: 768px) {
      body.has-mobile-dock {
        padding-bottom: 112px !important;
      }

      /* Compact sticky header on mobile */
      .app-header {
        padding-top: 6px !important;
        padding-bottom: 6px !important;
      }
      .app-header .brand-title {
        font-size: 1rem !important;
      }
      .app-header .brand-sub {
        display: none !important;
      }
      .app-header .preset-pill {
        font-size: 0.7rem !important;
        padding: 0.2rem 0.52rem !important;
      }

      /* Small toggle bar button floating at top */
      .mobile-input-toggle-wrap {
        display: flex !important;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        position: sticky;
        top: 46px;
        z-index: 96;
        padding: 6px 12px;
        background: rgba(245, 245, 247, 0.88);
        backdrop-filter: saturate(180%) blur(14px);
        -webkit-backdrop-filter: saturate(180%) blur(14px);
        border-bottom: 1px solid rgba(0, 0, 0, 0.06);
      }

      .mobile-toggle-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border: 1px solid rgba(0, 0, 0, 0.1);
        background: #ffffff;
        color: #1d1d1f;
        font-size: 0.76rem;
        font-weight: 600;
        padding: 4px 11px;
        border-radius: 999px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        cursor: pointer;
      }
      .mobile-toggle-btn.open {
        background: #0071e3;
        color: #ffffff;
        border-color: #0071e3;
      }

      .mobile-array-preview {
        font-size: 0.72rem;
        color: #6e6e73;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        flex: 1;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }

      /* Floating top input card */
      .mobile-top-controls {
        position: fixed !important;
        top: 86px !important;
        left: 10px !important;
        right: 10px !important;
        z-index: 98 !important;
        margin: 0 !important;
        padding: 12px !important;
        background: rgba(255, 255, 255, 0.96) !important;
        backdrop-filter: saturate(180%) blur(20px) !important;
        -webkit-backdrop-filter: saturate(180%) blur(20px) !important;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16) !important;
        border: 1px solid rgba(0, 0, 0, 0.1) !important;
        border-radius: 16px !important;
        max-height: 62vh;
        overflow-y: auto;
        transition: opacity 0.2s ease, transform 0.2s ease;
      }

      .mobile-top-controls.mobile-collapsed {
        opacity: 0 !important;
        pointer-events: none !important;
        transform: translateY(-10px) !important;
      }

      /* Floating bottom playback bar */
      .mobile-bottom-dock {
        position: fixed !important;
        bottom: 10px !important;
        left: 10px !important;
        right: 10px !important;
        z-index: 105 !important;
        background: rgba(255, 255, 255, 0.94) !important;
        backdrop-filter: saturate(180%) blur(20px) !important;
        -webkit-backdrop-filter: saturate(180%) blur(20px) !important;
        border: 1px solid rgba(0, 0, 0, 0.1) !important;
        border-radius: 16px !important;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.14) !important;
        padding: 8px 10px !important;
      }

      .mobile-bottom-dock .btn-group {
        width: 100%;
        display: flex;
      }
      .mobile-bottom-dock .btn-group .btn {
        flex: 1;
        padding: 0.44rem 0.4rem !important;
        font-size: 0.8rem !important;
      }
      .mobile-bottom-dock #playPauseBtn {
        min-width: 78px !important;
        flex: 1.35 !important;
      }
      .mobile-bottom-dock #speedSelect {
        padding: 0.35rem 0.5rem !important;
        font-size: 0.78rem !important;
      }

      /* Optimize visualization canvas & banners for mobile clarity */
      main.container-fluid {
        padding-top: 8px !important;
        padding-left: 10px !important;
        padding-right: 10px !important;
      }

      .step-banner {
        padding: 0.65rem 0.9rem !important;
      }
      #stepTitle {
        font-size: 0.86rem !important;
      }
      #stepDetail {
        font-size: 0.78rem !important;
        padding: 0.45rem 0.9rem !important;
      }

      .canvas-wrap {
        height: 295px !important;
        padding: 16px 10px 48px !important;
      }

      .bars-stage {
        gap: 4px !important;
      }
      .bar-val {
        font-size: 0.68rem !important;
        margin-bottom: 3px !important;
      }
      .bar-idx {
        font-size: 0.62rem !important;
        bottom: -18px !important;
      }
      .bar-ptr {
        font-size: 0.6rem !important;
        bottom: -33px !important;
        padding: 1px 4px !important;
      }

      .legend-bar {
        bottom: 6px !important;
        left: 8px !important;
        right: 8px !important;
        padding: 4px 8px !important;
        font-size: 0.68rem !important;
        gap: 8px !important;
        justify-content: center;
      }

      .stat-box {
        padding: 7px 6px !important;
      }
      .stat-val {
        font-size: 1rem !important;
      }
      .stat-lbl {
        font-size: 0.66rem !important;
      }

      .arr-cell, .res-cell {
        min-width: 38px !important;
        padding: 4px 6px !important;
      }
      .stack-bucket {
        width: 200px !important;
        min-height: 240px !important;
      }
    }
  `;
  document.head.appendChild(style);

  function initMobileUI() {
    const mainEl = document.querySelector("main");
    if (!mainEl) return;

    const topControlCard = mainEl.querySelector(":scope > .apple-card");
    if (!topControlCard) return;

    const playPauseBtn = document.getElementById("playPauseBtn");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    // Identify the playback column if this visualizer has playback controls
    let playbackCol = null;
    let playbackPlaceholder = null;
    if (playPauseBtn && prevBtn && nextBtn) {
      playbackCol = playPauseBtn.closest(".col-lg-7, .col-lg-5, .col-md-5, [class*='col-']");
      if (playbackCol && topControlCard.contains(playbackCol)) {
        playbackPlaceholder = document.createComment("mobile-playback-placeholder");
      } else {
        playbackCol = null;
      }
    }

    // Create small toggle bar right above main content
    const toggleBar = document.createElement("div");
    toggleBar.className = "mobile-input-toggle-wrap";

    const previewSpan = document.createElement("span");
    previewSpan.className = "mobile-array-preview";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "mobile-toggle-btn";
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.innerHTML = "<span>Inputs / Array</span><span>▾</span>";

    toggleBar.appendChild(previewSpan);
    toggleBar.appendChild(toggleBtn);
    mainEl.parentNode.insertBefore(toggleBar, mainEl);

    let isOpen = false;

    function updatePreviewText() {
      const inp =
        document.getElementById("arrayInput") ||
        document.getElementById("buildInput") ||
        document.getElementById("valInput") ||
        topControlCard.querySelector("input[type='text'], input[type='number']");
      if (inp && inp.value) {
        previewSpan.textContent = `Input: ${inp.value}`;
      } else {
        previewSpan.textContent = "Tap Inputs to edit";
      }
    }

    function setDrawerOpen(open) {
      isOpen = open;
      topControlCard.classList.toggle("mobile-collapsed", !open);
      toggleBtn.classList.toggle("open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.innerHTML = open
        ? "<span>Hide Inputs</span><span>▴</span>"
        : "<span>Inputs / Array</span><span>▾</span>";
    }

    toggleBtn.addEventListener("click", () => {
      setDrawerOpen(!isOpen);
    });

    // Auto-collapse floating input drawer after clicking Build/Insert/Preset on mobile
    topControlCard.addEventListener("click", (e) => {
      if (window.innerWidth > MOBILE_BP) return;
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.id === "buildBtn" || btn.id === "heapifyBtn" || btn.id === "randomBtn") {
        setTimeout(() => {
          updatePreviewText();
          setDrawerOpen(false);
        }, 120);
      }
    });

    document.querySelectorAll(".preset-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        setTimeout(updatePreviewText, 60);
      });
    });

    const inputs = topControlCard.querySelectorAll("input");
    inputs.forEach((inp) => inp.addEventListener("input", updatePreviewText));

    function syncLayout() {
      const isMobile = window.innerWidth <= MOBILE_BP;
      updatePreviewText();

      if (isMobile) {
        topControlCard.classList.add("mobile-top-controls");
        setDrawerOpen(isOpen);

        if (playbackCol && playbackPlaceholder) {
          document.body.classList.add("has-mobile-dock");
          if (playbackCol.parentNode !== document.body) {
            playbackCol.parentNode.insertBefore(playbackPlaceholder, playbackCol);
            playbackCol.classList.add("mobile-bottom-dock");
            document.body.appendChild(playbackCol);
          }
        }
      } else {
        topControlCard.classList.remove("mobile-top-controls", "mobile-collapsed");
        document.body.classList.remove("has-mobile-dock");
        if (playbackCol && playbackPlaceholder && playbackPlaceholder.parentNode) {
          playbackCol.classList.remove("mobile-bottom-dock");
          playbackPlaceholder.parentNode.insertBefore(playbackCol, playbackPlaceholder);
          playbackPlaceholder.parentNode.removeChild(playbackPlaceholder);
        }
      }
    }

    syncLayout();
    window.addEventListener("resize", syncLayout);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMobileUI);
  } else {
    initMobileUI();
  }
})();
