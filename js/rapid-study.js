/* ============================================================
   rapid-study.js — Interactive Rapid Revision Study Mode
   Parses revision/unit-X-rapid-revision.html live (offline-ready)
   into an uncluttered interactive reader with:
   - Sheet stepper & cross-sheet instant search
   - Quick filters (All / Newly Added / Fixed Errors / To Review / Bookmarked)
   - Active Recall blur mode (tap any highlighted answer/formula to reveal)
   - Single-card Focus mode & Mastery / Bookmark persistence
   - Gamified Rapid-Fire Drill Flashcards with streak & shuffle
   ============================================================ */
(function () {
  "use strict";

  var STORAGE_KEY = "vanut_rev_study_v1";
  var UNIT_META = {
    "unit-1": { no: 1, paper: "Paper I", title: "Principles of Animal Nutrition and Feed Technology", html: "revision/unit-1-rapid-revision.html" },
    "unit-2": { no: 2, paper: "Paper I", title: "Applied Ruminant Nutrition-I", html: "revision/unit-2-rapid-revision.html" },
    "unit-3": { no: 3, paper: "Paper II", title: "Applied Ruminant Nutrition-II", html: "revision/unit-3-rapid-revision.html" },
    "unit-4": { no: 4, paper: "Paper II", title: "Applied Non-Ruminant Nutrition", html: "revision/unit-4-rapid-revision.html" }
  };

  var cache = {};
  var state = loadState();
  var session = {
    open: false,
    unitId: null,
    mode: "cards",       // "cards" | "focus" | "flashcards"
    sheetIdx: 0,
    filter: "all",       // "all" | "new" | "fix" | "review" | "bookmarked"
    search: "",
    recall: false,
    focusIdx: 0,
    fcFilter: "all",     // "all" | "review" | "updated"
    fcIndex: 0,
    fcFlipped: false,
    fcOrder: [],
    fcStreak: 0,
    fcDone: false
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return {
          mastered: parsed.mastered || {},
          bookmarks: parsed.bookmarks || {},
          drillKnown: parsed.drillKnown || {},
          unitTotals: parsed.unitTotals || {}
        };
      }
    } catch (e) {}
    return { mastered: {}, bookmarks: {}, drillKnown: {}, unitTotals: {} };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseUnitHtml(unitId, htmlText) {
    var doc = new DOMParser().parseFromString(htmlText, "text/html");
    var sheetEls = doc.querySelectorAll("section.sheet");
    var sheets = [];
    var allCards = [];
    var drills = [];

    for (var i = 0; i < sheetEls.length; i++) {
      var sEl = sheetEls[i];
      var numEl = sEl.querySelector(".shead .num");
      var titleEl = sEl.querySelector(".shead h2");
      var wtEl = sEl.querySelector(".shead .wt");

      var sNum = numEl ? numEl.textContent.trim() : String(i + 1).padStart(2, "0");
      var sTitle = titleEl ? titleEl.innerHTML : ("Sheet " + (i + 1));
      var sTitlePlain = titleEl ? titleEl.textContent.replace(/★\s*NEWLY ADDED|✎\s*FIXED/gi, "").trim() : ("Sheet " + (i + 1));
      var sWt = wtEl ? wtEl.textContent.trim() : "";

      var cardEls = sEl.querySelectorAll(".g > .b");
      var cards = [];

      for (var j = 0; j < cardEls.length; j++) {
        var cEl = cardEls[j].cloneNode(true);
        var h3 = cEl.querySelector("h3");
        var h3Html = h3 ? h3.innerHTML : "Study Card";
        if (h3) h3.remove();

        var classes = cEl.className || "";
        var accent = "blue";
        if (/\bt\b/.test(classes)) accent = "teal";
        else if (/\ba\b/.test(classes)) accent = "amber";
        else if (/\bc\b/.test(classes)) accent = "coral";
        else if (/\bs\b/.test(classes)) accent = "sage";
        else if (/\bp\b/.test(classes)) accent = "plum";
        if (/\bnew-card\b/.test(classes)) accent = "new";

        var isWide = /\bc12\b/.test(classes) || /\bc8\b/.test(classes) || cEl.querySelectorAll("table th").length >= 4;
        var hasNew = /\bnew-card\b/.test(classes) || !!cEl.querySelector(".badge-new, .new-line, .new-row") || /NEWLY ADDED/i.test(h3Html);
        var hasFix = !!cEl.querySelector(".badge-fix, .fix-line, .fix-row, .fix-cell") || /FIXED/i.test(h3Html);
        var isDrillCard = !!cEl.querySelector(".rf");

        // Extract drill flashcards
        if (isDrillCard) {
          var rfItems = cEl.querySelectorAll(".rf > div");
          for (var k = 0; k < rfItems.length; k++) {
            var item = rfItems[k];
            var qEl = item.querySelector(".q");
            var aEl = item.querySelector(".ans");
            if (qEl && aEl) {
              var qClone = qEl.cloneNode(true);
              var qBadges = qClone.querySelectorAll(".badge-new, .badge-fix");
              for (var b = 0; b < qBadges.length; b++) qBadges[b].remove();
              drills.push({
                id: unitId + "-d" + drills.length,
                q: qClone.innerHTML.trim(),
                a: aEl.innerHTML.trim(),
                isNew: item.classList.contains("new-line") || !!item.querySelector(".badge-new"),
                isFix: item.classList.contains("fix-line") || !!item.querySelector(".badge-fix"),
                text: (qClone.textContent + " " + aEl.textContent).toLowerCase()
              });
            }
          }
        }

        var cardId = unitId + "-s" + (i + 1) + "-c" + j;
        var bodyHtml = cEl.innerHTML;
        var plainText = (h3 ? h3.textContent : "") + " " + cEl.textContent;

        var cardObj = {
          id: cardId,
          sheetIdx: i,
          sheetNum: sNum,
          sheetTitle: sTitlePlain,
          titleHtml: h3Html,
          bodyHtml: bodyHtml,
          accent: accent,
          isWide: isWide,
          hasNew: hasNew,
          hasFix: hasFix,
          isDrill: isDrillCard,
          searchText: plainText.toLowerCase()
        };
        cards.push(cardObj);
        allCards.push(cardObj);
      }

      sheets.push({
        idx: i,
        num: sNum,
        titleHtml: sTitle,
        titlePlain: sTitlePlain,
        wt: sWt,
        cards: cards
      });
    }

    state.unitTotals[unitId] = allCards.length;
    saveState();

    return {
      unitId: unitId,
      sheets: sheets,
      allCards: allCards,
      drills: drills
    };
  }

  function loadUnit(unitId) {
    if (cache[unitId]) return Promise.resolve(cache[unitId]);
    var meta = UNIT_META[unitId];
    if (!meta) return Promise.reject(new Error("Unknown unit"));
    return fetch(meta.html, { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("Failed to load " + meta.html);
        return res.text();
      })
      .then(function (text) {
        var parsed = parseUnitHtml(unitId, text);
        cache[unitId] = parsed;
        return parsed;
      });
  }

  function getUnitStats(unitId) {
    var total = state.unitTotals[unitId] || 0;
    if (cache[unitId]) total = cache[unitId].allCards.length;
    var mastered = 0;
    var bookmarked = 0;
    var prefix = unitId + "-";
    Object.keys(state.mastered).forEach(function (k) {
      if (k.indexOf(prefix) === 0 && state.mastered[k]) mastered++;
    });
    Object.keys(state.bookmarks).forEach(function (k) {
      if (k.indexOf(prefix) === 0 && state.bookmarks[k]) bookmarked++;
    });
    return { total: total, mastered: mastered, bookmarked: bookmarked };
  }

  function getFilteredCards(data) {
    var q = session.search.trim().toLowerCase();
    var useAllSheets = q.length > 0 || session.filter !== "all";
    var pool = useAllSheets ? data.allCards : (data.sheets[session.sheetIdx] ? data.sheets[session.sheetIdx].cards : []);

    return pool.filter(function (c) {
      if (session.filter === "new" && !c.hasNew) return false;
      if (session.filter === "fix" && !c.hasFix) return false;
      if (session.filter === "review" && state.mastered[c.id]) return false;
      if (session.filter === "bookmarked" && !state.bookmarks[c.id]) return false;
      if (q && c.searchText.indexOf(q) === -1) return false;
      return true;
    });
  }

  function getFilteredDrills(data) {
    var list = data.drills.filter(function (d) {
      if (session.fcFilter === "review" && state.drillKnown[d.id]) return false;
      if (session.fcFilter === "updated" && !d.isNew && !d.isFix) return false;
      return true;
    });
    return list;
  }

  function syncCardTotalsFromCache(data) {
    var masteredCount = 0;
    data.allCards.forEach(function (c) {
      if (state.mastered[c.id]) masteredCount++;
    });
    return { mastered: masteredCount, total: data.allCards.length };
  }

  function open(unitId, opts) {
    opts = opts || {};
    var modal = document.getElementById("rev-study-modal");
    var root = document.getElementById("rev-study-modal-content");
    if (!modal || !root) return;

    session.open = true;
    session.unitId = unitId;
    session.mode = opts.mode || "cards";
    session.sheetIdx = opts.sheetIdx || 0;
    session.filter = opts.filter || "all";
    session.search = "";
    session.focusIdx = 0;
    session.fcIndex = 0;
    session.fcFlipped = false;
    session.fcStreak = 0;
    session.fcDone = false;

    var meta = UNIT_META[unitId];
    root.innerHTML =
      '<div class="rs-loading">' +
        '<div class="rs-spinner"></div>' +
        '<p>Preparing Interactive Study Studio for Unit ' + (meta ? meta.no : "") + '…</p>' +
      '</div>';
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";

    loadUnit(unitId).then(function (data) {
      if (!session.open || session.unitId !== unitId) return;
      session.fcOrder = data.drills.map(function (d) { return d.id; });
      render();
    }).catch(function () {
      if (!session.open) return;
      root.innerHTML =
        '<div class="rs-loading">' +
          '<p>Could not load interactive study sheets. Please try <b>PDF View</b> instead.</p>' +
          '<div style="display:flex;gap:8px;justify-content:center;margin-top:12px">' +
            '<button type="button" class="btn btn--primary btn--sm" data-rs-switch-pdf>Open PDF View</button>' +
            '<button type="button" class="btn btn--sm" data-rs-close>Close</button>' +
          '</div>' +
        '</div>';
      wireHeaderEvents(root);
    });
  }

  function close() {
    var modal = document.getElementById("rev-study-modal");
    if (!modal || modal.style.display === "none") return;
    session.open = false;
    var root = document.getElementById("rev-study-modal-content");
    if (root) root.innerHTML = "";
    modal.style.display = "none";
    document.body.style.overflow = "";
    // Refresh revision page cards so mastery counters update live
    if (window.app && (window.location.hash.indexOf("#/revision") === 0 || window.location.hash.indexOf("#revision") === 0) && typeof window.app.refreshRevision === "function") {
      window.app.refreshRevision();
    }
  }

  function render() {
    var root = document.getElementById("rev-study-modal-content");
    var data = cache[session.unitId];
    var meta = UNIT_META[session.unitId];
    if (!root || !data || !meta) return;

    var stats = syncCardTotalsFromCache(data);
    var pct = stats.total ? Math.round((stats.mastered / stats.total) * 100) : 0;

    // Header
    var headHtml =
      '<div class="rs-head">' +
        '<div class="rs-head__left">' +
          '<div class="rs-head__eyebrow">' +
            '<span class="chip chip--accent">Unit ' + meta.no + ' · ' + esc(meta.paper) + '</span>' +
            '<span class="rs-progress-pill" title="Cards marked as mastered">' +
              '<span class="rs-progress-bar"><span style="width:' + pct + '%"></span></span>' +
              '<span><b>' + stats.mastered + '</b>/' + stats.total + ' mastered (' + pct + '%)</span>' +
            '</span>' +
          '</div>' +
          '<h2 id="rs-modal-title">' + esc(meta.title) + '</h2>' +
        '</div>' +
        '<div class="rs-head__right">' +
          '<div class="rs-mode-tabs" role="tablist" aria-label="Study mode">' +
            '<button type="button" class="rs-mode-tab' + (session.mode === "cards" ? " is-active" : "") + '" data-rs-mode="cards">Study Cards</button>' +
            '<button type="button" class="rs-mode-tab' + (session.mode === "focus" ? " is-active" : "") + '" data-rs-mode="focus">Focus Mode</button>' +
            '<button type="button" class="rs-mode-tab' + (session.mode === "flashcards" ? " is-active" : "") + '" data-rs-mode="flashcards">Drill Flashcards (' + data.drills.length + ')</button>' +
          '</div>' +
          '<button type="button" class="btn btn--soft btn--sm" data-rs-switch-pdf title="Switch to printable PDF viewer">PDF View</button>' +
          '<button type="button" class="rev-pdf-close" data-rs-close aria-label="Close Interactive Study">&times;</button>' +
        '</div>' +
      '</div>';

    var bodyHtml = "";
    if (session.mode === "flashcards") {
      bodyHtml = renderFlashcards(data);
    } else {
      bodyHtml = renderCardsOrFocus(data);
    }

    root.innerHTML = headHtml + bodyHtml;
    wireEvents(root, data);
  }

  function renderCardsOrFocus(data) {
    var q = session.search.trim();
    var isFiltered = q.length > 0 || session.filter !== "all";
    var cards = getFilteredCards(data);

    // Count badges for quick filters
    var newCount = data.allCards.filter(function (c) { return c.hasNew; }).length;
    var fixCount = data.allCards.filter(function (c) { return c.hasFix; }).length;
    var bmCount = data.allCards.filter(function (c) { return !!state.bookmarks[c.id]; }).length;
    var revCount = data.allCards.filter(function (c) { return !state.mastered[c.id]; }).length;

    // Sheet stepper (only shown in Cards mode when not filtering across all sheets)
    var sheetTabsHtml = data.sheets.map(function (s, idx) {
      var sMastered = s.cards.filter(function (c) { return !!state.mastered[c.id]; }).length;
      var sDone = s.cards.length > 0 && sMastered === s.cards.length;
      return '<button type="button" class="rs-sheet-pill' + (!isFiltered && session.sheetIdx === idx ? " is-active" : "") + (sDone ? " is-done" : "") + '" data-rs-sheet="' + idx + '">' +
        '<span class="rs-sheet-pill__num">' + esc(s.num) + '</span>' +
        '<span class="rs-sheet-pill__title">' + esc(s.titlePlain) + '</span>' +
        (sDone ? '<span class="rs-sheet-pill__tick">✓</span>' : '<span class="rs-sheet-pill__cnt">' + sMastered + '/' + s.cards.length + '</span>') +
      '</button>';
    }).join("");

    var toolbarHtml =
      '<div class="rs-toolbar">' +
        '<div class="rs-search-wrap">' +
          '<span class="rs-search-ico">🔍</span>' +
          '<input type="search" id="rs-search-input" class="rs-search-input" placeholder="Search all sheets (urea, Ca:P, BIS)…" value="' + esc(session.search) + '" autocomplete="off">' +
          (q ? '<button type="button" class="rs-search-clear" data-rs-clear-search aria-label="Clear search">&times;</button>' : '') +
        '</div>' +
        '<div class="rs-filter-pills">' +
          '<button type="button" class="rs-pill' + (session.filter === "all" ? " is-active" : "") + '" data-rs-filter="all">All</button>' +
          '<button type="button" class="rs-pill rs-pill--new' + (session.filter === "new" ? " is-active" : "") + '" data-rs-filter="new">★ Newly Added (' + newCount + ')</button>' +
          '<button type="button" class="rs-pill rs-pill--fix' + (session.filter === "fix" ? " is-active" : "") + '" data-rs-filter="fix">✎ Fixed (' + fixCount + ')</button>' +
          '<button type="button" class="rs-pill' + (session.filter === "review" ? " is-active" : "") + '" data-rs-filter="review">To Review (' + revCount + ')</button>' +
          '<button type="button" class="rs-pill' + (session.filter === "bookmarked" ? " is-active" : "") + '" data-rs-filter="bookmarked">★ Saved (' + bmCount + ')</button>' +
        '</div>' +
        '<button type="button" class="rs-recall-btn' + (session.recall ? " is-active" : "") + '" data-rs-recall title="Blur key values, formulas & answers so you can test yourself">' +
          '<span>' + (session.recall ? "👁 Recall ON (tap blurred text to peek)" : "🧠 Active Recall") + '</span>' +
        '</button>' +
      '</div>';

    var stepperHtml = session.mode === "cards"
      ? '<div class="rs-stepper">' +
          (isFiltered
            ? '<div class="rs-filter-banner">Showing <b>' + cards.length + '</b> matching card' + (cards.length === 1 ? "" : "s") + ' across all ' + data.sheets.length + ' sheets <button type="button" class="rs-link-btn" data-rs-reset-filter>Reset filter</button></div>'
            : '<div class="rs-sheet-pills">' + sheetTabsHtml + '</div>') +
        '</div>'
      : '';

    var stageHtml = "";
    if (!cards.length) {
      stageHtml =
        '<div class="rs-empty">' +
          '<h3>No cards match this filter</h3>' +
          '<p>Try clearing your search or switching back to <b>All</b> cards.</p>' +
          '<button type="button" class="btn btn--primary btn--sm" data-rs-reset-filter>Show All Cards</button>' +
        '</div>';
    } else if (session.mode === "focus") {
      if (session.focusIdx >= cards.length) session.focusIdx = 0;
      if (session.focusIdx < 0) session.focusIdx = cards.length - 1;
      var fc = cards[session.focusIdx];
      stageHtml =
        '<div class="rs-focus-wrap' + (session.recall ? " is-recall" : "") + '">' +
          '<div class="rs-focus-meta">' +
            '<span class="chip">Sheet ' + esc(fc.sheetNum) + ' · ' + esc(fc.sheetTitle) + '</span>' +
            '<span class="rs-focus-counter">Card <b>' + (session.focusIdx + 1) + '</b> of ' + cards.length + '</span>' +
          '</div>' +
          renderSingleCard(fc, true) +
          '<div class="rs-focus-nav">' +
            '<button type="button" class="btn btn--soft btn--sm" data-rs-focus-prev>← Previous Card</button>' +
            '<span class="rs-kbd-hint">Tip: Use ← / → arrow keys</span>' +
            '<button type="button" class="btn btn--primary btn--sm" data-rs-focus-next>Next Card →</button>' +
          '</div>' +
        '</div>';
    } else {
      var cardsHtml = cards.map(function (c) {
        return renderSingleCard(c, false);
      }).join("");

      var curSheet = data.sheets[session.sheetIdx];
      var navFoot = !isFiltered
        ? '<div class="rs-sheet-foot">' +
            '<button type="button" class="btn btn--soft btn--sm" data-rs-prev-sheet' + (session.sheetIdx === 0 ? " disabled" : "") + '>← Previous Sheet</button>' +
            '<span class="rs-sheet-foot__label">Sheet ' + esc(curSheet.num) + ' of ' + data.sheets.length + (curSheet.wt ? " · " + esc(curSheet.wt) : "") + '</span>' +
            '<button type="button" class="btn btn--primary btn--sm" data-rs-next-sheet' + (session.sheetIdx >= data.sheets.length - 1 ? " disabled" : "") + '>Next Sheet →</button>' +
          '</div>'
        : '';

      stageHtml =
        '<div class="rs-grid' + (session.recall ? " is-recall" : "") + '">' + cardsHtml + '</div>' +
        navFoot;
    }

    return toolbarHtml + stepperHtml + '<div class="rs-stage">' + stageHtml + '</div>';
  }

  function renderSingleCard(c, isFocus) {
    var isMastered = !!state.mastered[c.id];
    var isSaved = !!state.bookmarks[c.id];
    var cls = "rs-card rs-card--" + c.accent +
      (c.isWide && !isFocus ? " rs-card--wide" : "") +
      (isMastered ? " is-mastered" : "") +
      (isFocus ? " rs-card--focus" : "");

    return '<article class="' + cls + '" data-card-id="' + esc(c.id) + '">' +
      '<div class="rs-card__head">' +
        '<h3>' + c.titleHtml + '</h3>' +
        '<div class="rs-card__quick">' +
          '<button type="button" class="rs-icon-btn' + (isSaved ? " is-saved" : "") + '" data-rs-bm="' + esc(c.id) + '" title="' + (isSaved ? "Remove bookmark" : "Bookmark card") + '" aria-label="Bookmark">' + (isSaved ? "★" : "☆") + '</button>' +
          (!isFocus ? '<button type="button" class="rs-icon-btn" data-rs-zoom="' + esc(c.id) + '" title="Open in Focus Mode" aria-label="Focus mode">⤢</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="rs-card__body">' + c.bodyHtml + '</div>' +
      '<div class="rs-card__foot">' +
        '<button type="button" class="rs-master-btn' + (isMastered ? " is-mastered" : "") + '" data-rs-master="' + esc(c.id) + '">' +
          (isMastered ? "✓ Mastered" : "○ Mark Mastered") +
        '</button>' +
        (session.recall ? '<button type="button" class="rs-peek-card-btn" data-rs-reveal-card>Peek All in Card</button>' : '') +
      '</div>' +
    '</article>';
  }

  function renderFlashcards(data) {
    var list = getFilteredDrills(data);
    var knownCount = data.drills.filter(function (d) { return !!state.drillKnown[d.id]; }).length;
    var updatedCount = data.drills.filter(function (d) { return d.isNew || d.isFix; }).length;
    var reviewCount = data.drills.length - knownCount;

    var barHtml =
      '<div class="rs-toolbar">' +
        '<div class="rs-filter-pills">' +
          '<button type="button" class="rs-pill' + (session.fcFilter === "all" ? " is-active" : "") + '" data-rs-fc-filter="all">All Drills (' + data.drills.length + ')</button>' +
          '<button type="button" class="rs-pill' + (session.fcFilter === "review" ? " is-active" : "") + '" data-rs-fc-filter="review">Still Learning (' + reviewCount + ')</button>' +
          '<button type="button" class="rs-pill rs-pill--new' + (session.fcFilter === "updated" ? " is-active" : "") + '" data-rs-fc-filter="updated">★ New &amp; ✎ Fixed (' + updatedCount + ')</button>' +
        '</div>' +
        '<div class="rs-fc-stats">' +
          '<span class="rs-streak">🔥 Streak: <b>' + session.fcStreak + '</b></span>' +
          '<button type="button" class="btn btn--soft btn--sm" data-rs-fc-shuffle>🔀 Shuffle</button>' +
        '</div>' +
      '</div>';

    if (!list.length) {
      return barHtml +
        '<div class="rs-stage"><div class="rs-empty">' +
          '<h3>All drill cards in this filter are mastered!</h3>' +
          '<p>Switch back to <b>All Drills</b> or reset progress to practice again.</p>' +
          '<div style="display:flex;gap:8px;justify-content:center">' +
            '<button type="button" class="btn btn--primary btn--sm" data-rs-fc-filter="all">Practice All</button>' +
            '<button type="button" class="btn btn--soft btn--sm" data-rs-fc-reset>Reset Drill Progress</button>' +
          '</div>' +
        '</div></div>';
    }

    // Order list by session.fcOrder
    var ordered = [];
    var byId = {};
    list.forEach(function (d) { byId[d.id] = d; });
    session.fcOrder.forEach(function (id) {
      if (byId[id]) { ordered.push(byId[id]); delete byId[id]; }
    });
    Object.keys(byId).forEach(function (id) { ordered.push(byId[id]); });

    if (session.fcDone) {
      return barHtml +
        '<div class="rs-stage"><div class="rs-empty rs-fc-celebrate">' +
          '<div class="rs-fc-trophy">🏆</div>' +
          '<h3>Drill Deck Complete!</h3>' +
          '<p>You reviewed <b>' + ordered.length + '</b> high-yield exam facts · <b>' + knownCount + '/' + data.drills.length + '</b> mastered overall.</p>' +
          '<div style="display:flex;gap:8px;justify-content:center;margin-top:8px">' +
            '<button type="button" class="btn btn--primary btn--sm" data-rs-fc-restart>Run Deck Again</button>' +
            '<button type="button" class="btn btn--soft btn--sm" data-rs-fc-filter="review">Practice Missed Only</button>' +
          '</div>' +
        '</div></div>';
    }

    if (session.fcIndex >= ordered.length) session.fcIndex = 0;
    var cur = ordered[session.fcIndex];
    var isKnown = !!state.drillKnown[cur.id];
    var pct = Math.round(((session.fcIndex + 1) / ordered.length) * 100);

    var tagHtml = cur.isFix
      ? '<span class="badge-fix">✎ FIXED FACT</span>'
      : (cur.isNew ? '<span class="badge-new">★ NEWLY ADDED</span>' : '<span class="chip">Rapid-Fire Fact</span>');

    return barHtml +
      '<div class="rs-stage"><div class="rs-fc-stage">' +
        '<div class="rs-fc-progress">' +
          '<span>Card <b>' + (session.fcIndex + 1) + '</b> of ' + ordered.length + '</span>' +
          '<div class="rs-progress-bar rs-progress-bar--lg"><span style="width:' + pct + '%"></span></div>' +
          '<span>' + (isKnown ? "✓ Mastered" : "In Queue") + '</span>' +
        '</div>' +
        '<div class="rs-flashcard' + (session.fcFlipped ? " is-flipped" : "") + '" data-rs-fc-flip tabindex="0" role="button" aria-label="Flip flashcard">' +
          '<div class="rs-flashcard__top">' + tagHtml + '<span class="rs-fc-tap">' + (session.fcFlipped ? "Tap to hide" : "Tap or Space to reveal") + '</span></div>' +
          '<div class="rs-flashcard__q">' + cur.q + '</div>' +
          (session.fcFlipped
            ? '<div class="rs-flashcard__a"><span>Answer</span>' + cur.a + '</div>'
            : '<div class="rs-flashcard__prompt">Think of the exact exam answer first…</div>') +
        '</div>' +
        '<div class="rs-fc-actions">' +
          '<button type="button" class="btn btn--soft" data-rs-fc-prev' + (session.fcIndex === 0 ? " disabled" : "") + '>← Back</button>' +
          '<button type="button" class="rs-fc-btn rs-fc-btn--again" data-rs-fc-rate="again" data-id="' + esc(cur.id) + '">↻ Still Learning</button>' +
          '<button type="button" class="rs-fc-btn rs-fc-btn--got" data-rs-fc-rate="got" data-id="' + esc(cur.id) + '">✓ Got It!</button>' +
        '</div>' +
      '</div></div>';
  }

  function wireHeaderEvents(root) {
    var closeBtn = root.querySelector("[data-rs-close]");
    if (closeBtn) closeBtn.addEventListener("click", close);

    var pdfBtn = root.querySelector("[data-rs-switch-pdf]");
    if (pdfBtn) {
      pdfBtn.addEventListener("click", function () {
        var uid = session.unitId;
        close();
        if (window.app && typeof window.app.openRevisionPdf === "function") {
          window.app.openRevisionPdf(uid);
        }
      });
    }
  }

  function wireEvents(root, data) {
    wireHeaderEvents(root);

    root.querySelectorAll("[data-rs-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        session.mode = btn.getAttribute("data-rs-mode");
        session.fcDone = false;
        render();
      });
    });

    root.querySelectorAll("[data-rs-sheet]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        session.sheetIdx = parseInt(btn.getAttribute("data-rs-sheet"), 10) || 0;
        session.filter = "all";
        session.search = "";
        render();
        var st = root.querySelector(".rs-stage");
        if (st) st.scrollTop = 0;
      });
    });

    var prevSheet = root.querySelector("[data-rs-prev-sheet]");
    if (prevSheet) prevSheet.addEventListener("click", function () {
      if (session.sheetIdx > 0) { session.sheetIdx--; render(); }
    });
    var nextSheet = root.querySelector("[data-rs-next-sheet]");
    if (nextSheet) nextSheet.addEventListener("click", function () {
      if (session.sheetIdx < data.sheets.length - 1) { session.sheetIdx++; render(); }
    });

    var searchInp = root.querySelector("#rs-search-input");
    if (searchInp) {
      searchInp.addEventListener("input", function () {
        var pos = searchInp.selectionStart;
        session.search = searchInp.value;
        session.focusIdx = 0;
        render();
        var nextInp = document.getElementById("rs-search-input");
        if (nextInp) {
          nextInp.focus();
          try { nextInp.setSelectionRange(pos, pos); } catch (e) {}
        }
      });
    }

    var clearSearch = root.querySelector("[data-rs-clear-search]");
    if (clearSearch) clearSearch.addEventListener("click", function () {
      session.search = "";
      render();
    });

    root.querySelectorAll("[data-rs-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        session.filter = btn.getAttribute("data-rs-filter");
        session.focusIdx = 0;
        render();
      });
    });

    root.querySelectorAll("[data-rs-reset-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        session.filter = "all";
        session.search = "";
        render();
      });
    });

    var recallBtn = root.querySelector("[data-rs-recall]");
    if (recallBtn) recallBtn.addEventListener("click", function () {
      session.recall = !session.recall;
      render();
    });

    root.querySelectorAll("[data-rs-master]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cid = btn.getAttribute("data-rs-master");
        if (state.mastered[cid]) delete state.mastered[cid];
        else state.mastered[cid] = true;
        saveState();
        render();
      });
    });

    root.querySelectorAll("[data-rs-bm]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cid = btn.getAttribute("data-rs-bm");
        if (state.bookmarks[cid]) delete state.bookmarks[cid];
        else state.bookmarks[cid] = true;
        saveState();
        render();
      });
    });

    root.querySelectorAll("[data-rs-zoom]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cid = btn.getAttribute("data-rs-zoom");
        var cards = getFilteredCards(data);
        var idx = cards.findIndex(function (x) { return x.id === cid; });
        session.focusIdx = idx >= 0 ? idx : 0;
        session.mode = "focus";
        render();
      });
    });

    var focusPrev = root.querySelector("[data-rs-focus-prev]");
    if (focusPrev) focusPrev.addEventListener("click", function () { session.focusIdx--; render(); });
    var focusNext = root.querySelector("[data-rs-focus-next]");
    if (focusNext) focusNext.addEventListener("click", function () { session.focusIdx++; render(); });

    // Recall peek-on-click for individual blurred atoms or entire card
    if (session.recall) {
      root.querySelectorAll("[data-rs-reveal-card]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var cardEl = btn.closest(".rs-card");
          if (!cardEl) return;
          var peeking = cardEl.classList.toggle("is-card-peeking");
          btn.textContent = peeking ? "Re-blur Card" : "Peek All in Card";
        });
      });

      root.querySelectorAll(".rs-card__body").forEach(function (body) {
        body.addEventListener("click", function (e) {
          var target = e.target.closest("b, strong, .num-hl, .fx, .rf .ans");
          if (target) {
            target.classList.toggle("is-peeked");
          }
        });
      });
    }

    // Flashcard events
    root.querySelectorAll("[data-rs-fc-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        session.fcFilter = btn.getAttribute("data-rs-fc-filter");
        session.fcIndex = 0;
        session.fcFlipped = false;
        session.fcDone = false;
        render();
      });
    });

    var fcFlip = root.querySelector("[data-rs-fc-flip]");
    if (fcFlip) {
      fcFlip.addEventListener("click", function () {
        session.fcFlipped = !session.fcFlipped;
        render();
      });
    }

    var fcPrev = root.querySelector("[data-rs-fc-prev]");
    if (fcPrev) fcPrev.addEventListener("click", function () {
      if (session.fcIndex > 0) { session.fcIndex--; session.fcFlipped = false; render(); }
    });

    root.querySelectorAll("[data-rs-fc-rate]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rate = btn.getAttribute("data-rs-fc-rate");
        var id = btn.getAttribute("data-id");
        if (rate === "got") {
          state.drillKnown[id] = true;
          session.fcStreak++;
        } else {
          delete state.drillKnown[id];
          session.fcStreak = 0;
        }
        saveState();
        var list = getFilteredDrills(data);
        if (session.fcFilter === "review" && rate === "got") {
          // Removing the mastered card shifts the next card into session.fcIndex
          if (!list.length || session.fcIndex >= list.length) {
            session.fcDone = true;
          }
        } else if (session.fcIndex + 1 >= list.length) {
          session.fcDone = true;
        } else {
          session.fcIndex++;
        }
        session.fcFlipped = false;
        render();
      });
    });

    var fcShuffle = root.querySelector("[data-rs-fc-shuffle]");
    if (fcShuffle) fcShuffle.addEventListener("click", function () {
      var arr = session.fcOrder.slice();
      for (var i = arr.length - 1; i > 0; i--) {
        var r = Math.floor(Math.random() * (i + 1));
        var tmp = arr[i]; arr[i] = arr[r]; arr[r] = tmp;
      }
      session.fcOrder = arr;
      session.fcIndex = 0;
      session.fcFlipped = false;
      session.fcDone = false;
      render();
    });

    var fcRestart = root.querySelector("[data-rs-fc-restart]");
    if (fcRestart) fcRestart.addEventListener("click", function () {
      session.fcIndex = 0;
      session.fcFlipped = false;
      session.fcDone = false;
      render();
    });

    var fcReset = root.querySelector("[data-rs-fc-reset]");
    if (fcReset) fcReset.addEventListener("click", function () {
      data.drills.forEach(function (d) { delete state.drillKnown[d.id]; });
      saveState();
      session.fcFilter = "all";
      session.fcIndex = 0;
      session.fcFlipped = false;
      session.fcDone = false;
      session.fcStreak = 0;
      render();
    });
  }

  // Global keyboard shortcuts while Interactive Study modal is open
  document.addEventListener("keydown", function (e) {
    if (!session.open) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) {
      if (e.key === "Escape") { e.target.blur(); }
      return;
    }
    var data = cache[session.unitId];
    if (!data) return;

    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (session.mode === "focus") {
      if (e.key === "ArrowLeft") { e.preventDefault(); session.focusIdx--; render(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); session.focusIdx++; render(); }
    } else if (session.mode === "flashcards" && !session.fcDone) {
      if (e.key === " " || e.key === "Enter") {
        if (e.target && (e.target.tagName === "BUTTON" || e.target.tagName === "A")) return;
        e.preventDefault();
        session.fcFlipped = !session.fcFlipped;
        render();
      } else if (e.key === "ArrowLeft" && session.fcIndex > 0) {
        e.preventDefault();
        session.fcIndex--; session.fcFlipped = false; render();
      }
    } else if (session.mode === "cards" && !session.search && session.filter === "all") {
      if (e.key === "ArrowLeft" && session.sheetIdx > 0) { e.preventDefault(); session.sheetIdx--; render(); }
      else if (e.key === "ArrowRight" && session.sheetIdx < data.sheets.length - 1) { e.preventDefault(); session.sheetIdx++; render(); }
    }
  });

  window.rapidStudy = {
    open: open,
    close: close,
    getUnitStats: getUnitStats
  };
})();
