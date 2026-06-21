(() => {
  "use strict";

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     1. Top progress loader — restart the one-shot fill on load
     ------------------------------------------------------------------ */
  const progressBar = $(".page-progress__bar");
  if (progressBar && !prefersReducedMotion) {
    progressBar.style.animation = "none";
    void progressBar.offsetWidth;
    progressBar.style.animation = "";
  }

  /* ------------------------------------------------------------------
     2. Header — solid border + shadow once the page scrolls
     ------------------------------------------------------------------ */
  const header = $("#header");
  const onHeaderScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onHeaderScroll, { passive: true });
  onHeaderScroll();

  /* ------------------------------------------------------------------
     3. Marquee — run only while visible (header-marquee controller)
     ------------------------------------------------------------------ */
  const marqueeTop = $("#marqueeTop");
  const marqueeWrapper = $("#marqueeWrapper");
  if (marqueeTop && marqueeWrapper && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (prefersReducedMotion) return;
        marqueeWrapper.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, { threshold: 0 });
    io.observe(marqueeTop);
  } else if (marqueeWrapper && prefersReducedMotion) {
    marqueeWrapper.classList.remove("is-visible");
  }

  /* ------------------------------------------------------------------
     4. Explore mega-dropdown with tabs
     ------------------------------------------------------------------ */
  const exploreToggle = $(".js-explore-toggle");
  const exploreDropdown = $("#exploreDropdown");

  const closeExplore = () => {
    if (!exploreDropdown || exploreDropdown.hidden) return;
    exploreDropdown.hidden = true;
    if (exploreToggle) exploreToggle.setAttribute("aria-expanded", "false");
    const item = exploreToggle && exploreToggle.closest(".has-dropdown");
    if (item) item.classList.remove("is-open");
  };

  if (exploreToggle && exploreDropdown) {
    exploreToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = exploreDropdown.hidden;
      closeAllFilterDropdowns();
      exploreDropdown.hidden = !willOpen;
      exploreToggle.setAttribute("aria-expanded", String(willOpen));
      const item = exploreToggle.closest(".has-dropdown");
      if (item) item.classList.toggle("is-open", willOpen);
    });

    $$(".mega-tab", exploreDropdown).forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".mega-tab", exploreDropdown).forEach((t) => {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        $$(".mega-panel", exploreDropdown).forEach((panel) => {
          panel.classList.toggle("is-active", panel.dataset.panel === tab.dataset.tab);
        });
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".has-dropdown")) closeExplore();
    });
  }

  /* ------------------------------------------------------------------
     5. Mobile drawer
     ------------------------------------------------------------------ */
  const hamburgerBtn = $("#hamburgerBtn");
  const drawer = $("#mobileDrawer");
  const drawerClose = $("#drawerClose");

  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (hamburgerBtn) hamburgerBtn.setAttribute("aria-expanded", String(open));
    if (open && drawerClose) drawerClose.focus();
  };

  if (hamburgerBtn) hamburgerBtn.addEventListener("click", () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawer(false));

  /* ------------------------------------------------------------------
     6. Entry counter — count-up on load, orange pulse when filtering
     ------------------------------------------------------------------ */
  const counter = $("#entryCount");
  const formatCount = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  if (counter) {
    const target = parseInt(counter.dataset.count, 10) || 0;
    counter.textContent = formatCount(target);

    if (!prefersReducedMotion) {
      const start = performance.now();
      const dur = 900;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        counter.textContent = formatCount(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      counter.textContent = formatCount(0);
      requestAnimationFrame(tick);
    }
  }

  const pulseCount = () => {
    if (!counter || prefersReducedMotion) return;
    counter.classList.remove("is-pulsing");
    void counter.offsetWidth;
    counter.classList.add("is-pulsing");
  };

  if (counter) {
    counter.addEventListener("animationend", () =>
      counter.classList.remove("is-pulsing")
    );
  }

  /* ------------------------------------------------------------------
     7. Filter dropdowns (grid controller) + searchable facets
     ------------------------------------------------------------------ */
  const filterWraps = $$(".nav-filters__item-wrap");

  const closeAllFilterDropdowns = (except) => {
    filterWraps.forEach((wrap) => {
      if (wrap === except) return;
      const panel = $(".nav-filters__dropdown", wrap);
      const btn = $(".js-nav-filters-item", wrap);
      if (panel) panel.hidden = true;
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  };

  filterWraps.forEach((wrap) => {
    const btn = $(".js-nav-filters-item", wrap);
    const panel = $(".nav-filters__dropdown", wrap);
    if (!btn || !panel) return;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = panel.hidden;
      closeAllFilterDropdowns(wrap);
      closeExplore();
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) pulseCount();
    });

    const searchInput = $(".js-filter-search", wrap);
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        $$(".js-filter-item", wrap).forEach((li) => {
          const text = li.textContent.trim().toLowerCase();
          li.hidden = q !== "" && !text.includes(q);
        });
      });
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          panel.hidden = true;
          btn.setAttribute("aria-expanded", "false");
        }
      });
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-filters__item-wrap")) closeAllFilterDropdowns();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeAllFilterDropdowns();
    closeExplore();
    setDrawer(false);
  });

  /* ------------------------------------------------------------------
     8. Grid density toggles
     ------------------------------------------------------------------ */
  const gridCards = $("#gridCards");
  $$(".js-density").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!gridCards) return;
      gridCards.dataset.cols = btn.dataset.cols;
      $$(".js-density").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      pulseCount();
    });
  });

  /* ------------------------------------------------------------------
     9. Read more toggle
     ------------------------------------------------------------------ */
  const readMore = $("#readMoreToggle");
  const moreCopy = $("#moreCopy");
  if (readMore && moreCopy) {
    readMore.addEventListener("click", () => {
      const expanded = !moreCopy.hidden;
      moreCopy.hidden = expanded;
      readMore.textContent = expanded ? "Read more" : "Read less";
    });
  }

  /* ------------------------------------------------------------------
     10. Vote buttons — event delegation covers injected cards too
     ------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const voteBtn = e.target.closest(".js-vote");
    if (!voteBtn) return;
    e.preventDefault();
    e.stopPropagation();
    const voted = voteBtn.classList.toggle("is-voted");
    voteBtn.setAttribute("aria-pressed", String(voted));
    const label = $(".vote-label", voteBtn);
    if (label) label.textContent = voted ? "Voted" : "Vote now";
    const use = $("use", voteBtn);
    if (use) use.setAttribute("href", voted ? "#ico-check-ok" : "#ico-arrow");
  });

  /* ------------------------------------------------------------------
     11. Card reveal on scroll (appear / disappear controllers)
     ------------------------------------------------------------------ */
  const revealCards = () => {
    const cards = $$("[data-card]:not(.appear-in)");
    if (!("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("appear-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        card.style.animationDelay = `${(card.dataset.revealIndex || 0) % 6 * 60}ms`;
        card.classList.add("appear-in");
        io.unobserve(card);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    cards.forEach((card, i) => {
      card.dataset.revealIndex = i;
      io.observe(card);
    });
  };

  /* ------------------------------------------------------------------
     12. Infinite scroll — append generated batches at the sentinel
     ------------------------------------------------------------------ */
  const ENTRIES = [
    { title: "Solar Drift", studio: "Heliograph", country: "Portugal", cc: "PT", thumb: 1, tags: ["Site of the Day"], shiny: true },
    { title: "Fern & Fog", studio: "Undergrowth", country: "Ireland", cc: "IE", thumb: 3, tags: ["Honorable Mention"] },
    { title: "Kilo Type", studio: "Setzmaschine", country: "Austria", cc: "AT", thumb: 7, tags: ["Developer"] },
    { title: "Cobalt Loop", studio: "Blauwerk", country: "Denmark", cc: "DK", thumb: 4, tags: ["Nominee"] },
    { title: "Marmalade Sky", studio: "Studio Pulp", country: "Canada", cc: "CA", thumb: 5, tags: ["Site of the Day"], shiny: true },
    { title: "Quiet Machines", studio: "Tone Arm", country: "Norway", cc: "NO", thumb: 10, tags: ["Nominee", "UX Honors"] },
    { title: "Paper Planets", studio: "Orbital Press", country: "Belgium", cc: "BE", thumb: 2, tags: ["Honorable Mention"] },
    { title: "Volt Garden", studio: "Ampersand Lab", country: "Poland", cc: "PL", thumb: 12, tags: ["Developer"] },
    { title: "Midnight Arcade", studio: "Pixel Vault", country: "United States", cc: "US", thumb: 8, tags: ["Site of the Day"], shiny: true },
    { title: "Salt & Stone", studio: "Basalt Works", country: "Greece", cc: "GR", thumb: 11, tags: ["Nominee"] },
    { title: "Lumen Field", studio: "Northlight", country: "Switzerland", cc: "CH", thumb: 6, tags: ["Honorable Mention"] },
    { title: "Echo Park", studio: "Reverb Studio", country: "Australia", cc: "AU", thumb: 9, tags: ["Small Craft"] }
  ];

  const TAG_CLASS = {
    "Site of the Day": "budget-tag budget-tag--small--solid--black",
    "Honorable Mention": "budget-tag budget-tag--solid--black",
    Nominee: "budget-tag budget-tag--solid--black",
    Developer: "budget-tag budget-tag--dev",
    "UX Honors": "budget-tag budget-tag--purple",
    "Small Craft": "budget-tag budget-tag--slate"
  };

  const AVATAR_CLASS = [
    "avatar avatar--purple", "avatar avatar--orange", "avatar avatar--green",
    "avatar avatar--blue", "avatar avatar--mustard", "avatar avatar--yellow",
    "avatar avatar--connect", "avatar avatar--dusky"
  ];

  const NAMES = ["Yuki Mori", "Tom Becker", "Ines Duarte", "Carl Berg",
    "Maya Chen", "Otto Weiss", "Lena Vogel", "Rafa Costa"];

  let entryCursor = 0;

  const buildCard = (entry, index) => {
    const li = document.createElement("li");
    li.className = "col js-collectable";

    const tagsHtml = entry.tags.map((t) => {
      const cls = TAG_CLASS[t] || "budget-tag";
      const shiny = entry.shiny && t === "Site of the Day" ? " anim-shiny" : "";
      return `<span class="${cls}${shiny}">${t}</span>`;
    }).join("");

    const initials = entry.studio.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    const avatarCls = AVATAR_CLASS[index % AVATAR_CLASS.length];
    const name = NAMES[index % NAMES.length];

    li.innerHTML =
      '<article class="card-site" data-card>' +
        `<figure class="figure-rollover thumb-${entry.thumb}">` +
          `<a class="figure-rollover__link" href="#" aria-label="Preview ${entry.title} website"></a>` +
          '<div class="figure-rollover__hover">' +
            '<div class="figure-rollover__left"><span class="eyebrow">Website</span>' +
            `<strong class="row-title">${entry.title}</strong></div>` +
            '<div class="figure-rollover__center">' +
              '<button type="button" class="vote-button js-vote" aria-pressed="false">' +
              '<span class="vote-label">Vote now</span>' +
              '<svg class="ico-svg" viewBox="0 0 20 20" aria-hidden="true"><use href="#ico-arrow"></use></svg>' +
              "</button></div>" +
            '<div class="figure-rollover__right avatar-name">' +
              `<span class="${avatarCls}">${initials}</span>` +
              '<span class="avatar-name__meta">' +
              `<span class="avatar-name__name">${name}</span>` +
              `<span class="chip chip-country">${entry.cc}</span></span></div>` +
          "</div>" +
          `<figcaption class="sr-only">${entry.title} by ${entry.studio}</figcaption>` +
        "</figure>" +
        '<div class="card-site__info">' +
          `<div class="card-site__awards">${tagsHtml}</div>` +
          `<p class="card-site__byline">by ${entry.studio} · ${entry.country}</p>` +
        "</div>" +
      "</article>";
    return li;
  };

  const appendBatch = (count) => {
    if (!gridCards) return 0;
    for (let i = 0; i < count; i += 1) {
      const entry = ENTRIES[entryCursor % ENTRIES.length];
      gridCards.appendChild(buildCard(entry, entryCursor));
      entryCursor += 1;
    }
    revealCards();
    return count;
  };

  const loaderGrid = $("#loaderGrid");
  const endNote = $("#gridEndNote");
  let pagesLoaded = 0;
  const MAX_PAGES = 3;

  const finishFeed = () => {
    if (loaderGrid) loaderGrid.classList.add("is-hidden");
    if (endNote) endNote.hidden = false;
  };

  const loadMore = () => {
    if (pagesLoaded >= MAX_PAGES) {
      finishFeed();
      return;
    }
    pagesLoaded += 1;
    appendBatch(6);
    if (pagesLoaded >= MAX_PAGES) setTimeout(finishFeed, 400);
  };

  if (loaderGrid && "IntersectionObserver" in window) {
    const sentinel = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        sentinel.disconnect();
        loadMore();
        if (pagesLoaded < MAX_PAGES) {
          setTimeout(() => sentinel.observe(loaderGrid), 600);
        }
      }
    }, { rootMargin: "400px 0px" });
    sentinel.observe(loaderGrid);
  } else {
    loadMore();
  }

  /* ------------------------------------------------------------------
     13. Back-to-top button
     ------------------------------------------------------------------ */
  const backToTop = $("#backToTop");
  const onBackToTopScroll = () => {
    if (!backToTop) return;
    backToTop.classList.toggle("is-hidden", window.scrollY <= window.innerHeight * 0.9);
  };
  window.addEventListener("scroll", onBackToTopScroll, { passive: true });
  onBackToTopScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      backToTop.classList.add("is-spinning");
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      setTimeout(() => backToTop.classList.remove("is-spinning"), 700);
    });
  }

  /* ------------------------------------------------------------------
     14. Cookie popup
     ------------------------------------------------------------------ */
  const cookiePopup = $("#cookiesPopup");
  const acceptCookies = $("#acceptCookies");
  const COOKIE_KEY = "awwwards-showcase-cookies-ok";

  const storeGet = (key) => {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  };
  const storeSet = (key, val) => {
    try { window.localStorage.setItem(key, val); } catch (err) { return; }
  };

  if (cookiePopup && !storeGet(COOKIE_KEY)) {
    setTimeout(() => {
      cookiePopup.hidden = false;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => cookiePopup.classList.add("is-show"));
      });
    }, 1400);
  }

  if (acceptCookies) {
    acceptCookies.addEventListener("click", () => {
      if (cookiePopup) cookiePopup.classList.remove("is-show");
      storeSet(COOKIE_KEY, "1");
      setTimeout(() => {
        if (cookiePopup) cookiePopup.hidden = true;
      }, 450);
    });
  }

  /* ------------------------------------------------------------------
     15. Search form — swallow submits so the hash never changes
     ------------------------------------------------------------------ */
  const searchForm = $(".search-form");
  const searchInput = $("#siteSearch");
  if (searchForm) searchForm.addEventListener("submit", (e) => e.preventDefault());
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") searchInput.blur();
    });
  }

  /* ------------------------------------------------------------------
     16. Dead-link guard — keep # anchors from jumping to top
     ------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });
})();
