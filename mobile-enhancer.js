(function () {
  const MOBILE_BP = 768;

  // Prevent .step-log active item scrollIntoView from scrolling the entire page/viewport on mobile
  const origScrollIntoView = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function () {
    const logContainer = this.closest && this.closest(".step-log");
    if (logContainer) {
      const itemTop = this.offsetTop;
      const itemBot = itemTop + this.offsetHeight;
      if (itemTop < logContainer.scrollTop) {
        logContainer.scrollTop = itemTop;
      } else if (itemBot > logContainer.scrollTop + logContainer.clientHeight) {
        logContainer.scrollTop = itemBot - logContainer.clientHeight;
      }
      return;
    }
    return origScrollIntoView.apply(this, arguments);
  };

  // Inject mobile-first responsive CSS scoped to <= 768px
  const style = document.createElement("style");
  style.textContent = `
    .mobile-input-toggle-wrap {
      display: none;
    }

    @media (max-width: 768px) {
      body.has-mobile-dock {
        padding-bottom: 92px !important;
      }

      /* Compact sticky header on mobile */
      .app-header {
        padding-top: 6px !important;
        padding-bottom: 6px !important;
      }
      .app-header .brand-title {
        font-size: 0.98rem !important;
      }
      .app-header .brand-sub {
        display: none !important;
      }
      .app-header .preset-pill {
        font-size: 0.7rem !important;
        padding: 0.2rem 0.5rem !important;
      }

      /* Small toggle bar button floating at top */
      .mobile-input-toggle-wrap {
        display: flex !important;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        position: sticky;
        top: 44px;
        z-index: 96;
        padding: 5px 10px;
        background: rgba(245, 245, 247, 0.9);
        backdrop-filter: saturate(180%) blur(14px);
        -webkit-backdrop-filter: saturate(180%) blur(14px);
        border-bottom: 1px solid rgba(0, 0, 0, 0.06);
      }

      .mobile-toggle-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        border: 1px solid rgba(0, 0, 0, 0.1);
        background: #ffffff;
        color: #1d1d1f;
        font-size: 0.74rem;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 999px;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
        cursor: pointer;
        flex-shrink: 0;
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
        min-width: 0;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }

      /* Floating top input card */
      .mobile-top-controls {
        position: fixed !important;
        top: 82px !important;
        left: 8px !important;
        right: 8px !important;
        z-index: 98 !important;
        margin: 0 !important;
        padding: 10px 12px !important;
        background: rgba(255, 255, 255, 0.97) !important;
        backdrop-filter: saturate(180%) blur(20px) !important;
        -webkit-backdrop-filter: saturate(180%) blur(20px) !important;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16) !important;
        border: 1px solid rgba(0, 0, 0, 0.1) !important;
        border-radius: 14px !important;
        max-height: 60vh;
        overflow-y: auto;
        transition: opacity 0.2s ease, transform 0.2s ease;
      }

      .mobile-top-controls.mobile-collapsed {
        opacity: 0 !important;
        pointer-events: none !important;
        transform: translateY(-10px) !important;
      }

      /* Compact Floating Bottom Playback Dock (No Overflow) */
      .mobile-bottom-dock {
        position: fixed !important;
        bottom: 8px !important;
        left: 8px !important;
        right: 8px !important;
        width: auto !important;
        max-width: calc(100vw - 16px) !important;
        z-index: 105 !important;
        background: rgba(255, 255, 255, 0.94) !important;
        backdrop-filter: saturate(180%) blur(20px) !important;
        -webkit-backdrop-filter: saturate(180%) blur(20px) !important;
        border: 1px solid rgba(0, 0, 0, 0.1) !important;
        border-radius: 14px !important;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14) !important;
        padding: 6px 8px !important;
        box-sizing: border-box !important;
        overflow: hidden !important;
      }

      /* Row 1: Prev/Next/Play + Speed dropdown on the exact same row */
      .mobile-bottom-dock > div:first-child {
        display: flex !important;
        flex-wrap: nowrap !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 5px !important;
        width: 100% !important;
      }

      .mobile-bottom-dock .btn-group {
        flex: 1 1 auto !important;
        min-width: 0 !important;
        width: auto !important;
        display: flex !important;
      }

      .mobile-bottom-dock .btn-group .btn {
        flex: 1 1 0 !important;
        min-width: 0 !important;
        padding: 0.34rem 0.2rem !important;
        font-size: 0.72rem !important;
        line-height: 1.2 !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }

      .mobile-bottom-dock #playPauseBtn {
        min-width: 0 !important;
        flex: 1.4 1 0 !important;
        font-size: 0.73rem !important;
        padding-left: 0.3rem !important;
        padding-right: 0.3rem !important;
      }

      .mobile-bottom-dock #speedSelect {
        flex: 0 0 auto !important;
        width: 56px !important;
        min-width: 56px !important;
        padding: 0.32rem 1.15rem 0.32rem 0.4rem !important;
        font-size: 0.72rem !important;
        background-position: right 0.28rem center !important;
        background-size: 10px 8px !important;
      }

      /* Row 2: Scrubber slider + counter at bottom */
      .mobile-bottom-dock > div:last-child {
        margin-top: 5px !important;
        gap: 6px !important;
        width: 100% !important;
      }

      .mobile-bottom-dock #stepScrubber {
        height: 14px !important;
      }

      .mobile-bottom-dock #stepCounter {
        font-size: 0.68rem !important;
        padding: 2px 6px !important;
        flex-shrink: 0 !important;
      }

      /* Optimize visualization canvas & banners for mobile clarity */
      main.container-fluid {
        padding-top: 8px !important;
        padding-left: 8px !important;
        padding-right: 8px !important;
      }

      .step-banner {
        padding: 0.6rem 0.85rem !important;
      }
      #stepTitle {
        font-size: 0.84rem !important;
      }
      #stepDetail {
        font-size: 0.76rem !important;
        padding: 0.42rem 0.85rem !important;
      }

      .canvas-wrap {
        height: 280px !important;
        padding: 14px 8px 46px !important;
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
        font-size: 0.66rem !important;
        gap: 8px !important;
        justify-content: center;
      }

      .step-log {
        max-height: 170px !important;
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

    // Auto-collapse floating input drawer after clicking Build/Random on mobile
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
