(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------- toast ---------------------------------- */

  const toaster = $(".js-toaster");

  function toast(message, variant = "default") {
    if (!toaster) return;
    while (toaster.children.length >= 4) {
      toaster.removeChild(toaster.firstChild);
    }
    const el = document.createElement("div");
    el.className = `toast toast--${variant}`;
    el.setAttribute("role", "status");
    const dot = document.createElement("span");
    dot.className = "toast__dot";
    dot.setAttribute("aria-hidden", "true");
    const text = document.createElement("span");
    text.textContent = message;
    el.appendChild(dot);
    el.appendChild(text);
    el.addEventListener("animationend", (e) => {
      if (el.classList.contains("is-leaving")) el.remove();
    });
    toaster.appendChild(el);
    setTimeout(() => {
      if (!el.isConnected) return;
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 300);
    }, 4000);
  }

  /* ------------------------------- slideshow --------------------------------- */

  class Slideshow {
    constructor(hero) {
      this.hero = hero;
      this.track = $(".js-track", hero);
      this.slides = $$(".slide", this.track || hero);
      this.dots = $$(".hero__dot", hero);
      this.caption = $(".js-caption", hero);
      this.prevBtn = $(".js-prev", hero);
      this.nextBtn = $(".js-next", hero);
      this.index = 0;
      if (!this.track || !this.slides.length) return;
      this.dots.forEach((dot, i) => {
        dot.addEventListener("click", () => this.go(i));
      });
      if (this.prevBtn) this.prevBtn.addEventListener("click", () => this.go(this.index - 1));
      if (this.nextBtn) this.nextBtn.addEventListener("click", () => this.go(this.index + 1));
      hero.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); this.go(this.index - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); this.go(this.index + 1); }
      });
      let raf = null;
      window.addEventListener("resize", () => {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => this.jump());
      });
      this.go(0, true);
    }
    go(i, instant = false) {
      const last = this.slides.length - 1;
      this.index = Math.max(0, Math.min(last, i));
      const slide = this.slides[this.index];
      const x = slide.offsetLeft;
      if (instant || reducedMotion) {
        this.track.style.transition = "none";
        this.track.style.transform = `translate3d(${-x}px, 0, 0)`;
        requestAnimationFrame(() => { this.track.style.transition = ""; });
      } else {
        this.track.style.transform = `translate3d(${-x}px, 0, 0)`;
      }
      this.dots.forEach((d, di) => {
        if (di === this.index) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      if (this.prevBtn) this.prevBtn.disabled = this.index === 0;
      if (this.nextBtn) this.nextBtn.disabled = this.index === last;
      if (this.caption && slide.dataset.title) this.caption.textContent = slide.dataset.title;
    }
    jump() {
      this.go(this.index, true);
    }
  }

  const heroEl = $(".js-hero");
  if (heroEl) new Slideshow(heroEl);

  /* ------------------------------ filter tabs -------------------------------- */

  const filter = $(".js-filter");
  if (filter) {
    const tabs = $$('[role="tab"]', filter);
    const body = $(".js-filter-body", filter);
    const toggleBtn = $(".js-filter-toggle", filter);
    let collapsed = false;

    const swapPanel = (tab) => {
      const targetId = tab.getAttribute("aria-controls");
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
      });
      $$(".filter__panel", body).forEach((p) => {
        p.hidden = p.id !== targetId;
      });
      return $(`#${targetId}`, body);
    };

    const selectTab = (tab, focus = false) => {
      const apply = () => {
        const panel = swapPanel(tab);
        if (panel && !reducedMotion && !document.startViewTransition) {
          panel.classList.remove("filter__panel--in");
          void panel.offsetWidth;
          panel.classList.add("filter__panel--in");
        }
      };
      if (document.startViewTransition && !reducedMotion) {
        document.startViewTransition(apply);
      } else {
        apply();
      }
      if (focus) tab.focus();
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => selectTab(tab));
      tab.addEventListener("keydown", (e) => {
        const i = tabs.indexOf(tab);
        let next = -1;
        if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next >= 0) {
          e.preventDefault();
          selectTab(tabs[next], true);
        }
      });
    });

    if (toggleBtn && body) {
      toggleBtn.addEventListener("click", () => {
        collapsed = !collapsed;
        filter.classList.toggle("is-collapsed", collapsed);
        toggleBtn.setAttribute("aria-expanded", String(!collapsed));
        toggleBtn.setAttribute("aria-label", collapsed ? "Expand filter" : "Collapse filter");
        if (reducedMotion) {
          body.style.height = collapsed ? "0px" : "auto";
          return;
        }
        if (collapsed) {
          body.style.height = `${body.scrollHeight}px`;
          void body.offsetHeight;
          body.style.height = "0px";
        } else {
          body.style.height = `${body.scrollHeight}px`;
          const done = (e) => {
            if (e.propertyName === "height" && !collapsed) {
              body.style.height = "auto";
              body.removeEventListener("transitionend", done);
            }
          };
          body.addEventListener("transitionend", done);
        }
      });
    }
  }

  /* ------------------------------ lazy thumbs -------------------------------- */

  const lazyThumbs = $$(".js-thumb.not-loaded");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("not-loaded");
        entry.target.classList.add("is-loaded");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "120px", threshold: 0.01 });
    lazyThumbs.forEach((el) => io.observe(el));
  } else {
    lazyThumbs.forEach((el) => {
      el.classList.remove("not-loaded");
      el.classList.add("is-loaded");
    });
  }

  /* ------------------------------- bookmarks ---------------------------------- */

  $$(".js-bookmark").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const pressed = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", String(!pressed));
      const card = btn.closest(".card");
      const name = card ? card.getAttribute("aria-label").replace("Website card for ", "") : "site";
      toast(pressed ? `Removed “${name}” from your collection.` : `Saved “${name}” to your collection.`, pressed ? "default" : "success");
    });
  });

  /* ------------------------------ search form --------------------------------- */

  const searchInput = $("#site-search");
  const suggestBox = $("#search-suggestions");

  if (searchInput && suggestBox) {
    const catalog = Array.from(new Set(
      $$(".filter__link").map((a) => a.childNodes[0].textContent.trim())
    ));
    let activeIndex = -1;

    const closeSuggest = () => {
      suggestBox.hidden = true;
      suggestBox.innerHTML = "";
      activeIndex = -1;
      searchInput.setAttribute("aria-expanded", "false");
    };

    const renderSuggest = (list) => {
      suggestBox.innerHTML = "";
      if (!list.length) { closeSuggest(); return; }
      list.forEach((name) => {
        const li = document.createElement("li");
        const opt = document.createElement("button");
        opt.type = "button";
        opt.className = "search__option";
        opt.setAttribute("role", "option");
        opt.textContent = name;
        opt.addEventListener("mousedown", (e) => {
          e.preventDefault();
          searchInput.value = name;
          closeSuggest();
          searchInput.focus();
        });
        li.appendChild(opt);
        suggestBox.appendChild(li);
      });
      suggestBox.hidden = false;
      searchInput.setAttribute("aria-expanded", "true");
    };

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      activeIndex = -1;
      if (!q) { closeSuggest(); return; }
      renderSuggest(catalog.filter((n) => n.toLowerCase().includes(q)).slice(0, 6));
    });

    searchInput.addEventListener("keydown", (e) => {
      const options = $$(".search__option", suggestBox);
      if (e.key === "Escape") { closeSuggest(); return; }
      if (!options.length || suggestBox.hidden) {
        if (e.key === "Enter") {
          e.preventDefault();
          const q = searchInput.value.trim();
          if (q) toast(`Searching “${q}” is disabled in this recreation.`);
        }
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const delta = e.key === "ArrowDown" ? 1 : -1;
        activeIndex = (activeIndex + delta + options.length) % options.length;
        options.forEach((o, i) => o.classList.toggle("is-active", i === activeIndex));
      } else if (e.key === "Enter" && activeIndex >= 0) {
        e.preventDefault();
        searchInput.value = options[activeIndex].textContent;
        closeSuggest();
      }
    });

    searchInput.addEventListener("blur", () => {
      setTimeout(closeSuggest, 140);
    });
  }

  /* ------------------------------- newsletter ---------------------------------- */

  const newsletterForm = $(".js-newsletter");
  if (newsletterForm) {
    const input = $("#newsletter-email", newsletterForm);
    const submit = $(".js-newsletter-submit", newsletterForm);
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = (input.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        input.classList.add("is-invalid");
        toast("Please enter a valid email address.", "error");
        input.focus();
        return;
      }
      input.classList.remove("is-invalid");
      submit.classList.add("is-loading");
      submit.disabled = true;
      setTimeout(() => {
        submit.classList.remove("is-loading");
        submit.disabled = false;
        newsletterForm.reset();
        toast("Thanks — check your inbox to confirm.", "success");
      }, reducedMotion ? 50 : 900);
    });
    input.addEventListener("input", () => input.classList.remove("is-invalid"));
  }

  /* ------------------------------ mobile menu ---------------------------------- */

  const menuBtn = $(".menu-btn");
  const mobileMenu = $("#mobile-menu");
  if (menuBtn && mobileMenu) {
    const setOpen = (open) => {
      mobileMenu.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!mobileMenu.classList.contains("is-open"));
    });
    document.addEventListener("click", (e) => {
      if (mobileMenu.classList.contains("is-open") && !mobileMenu.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
    $$("a, button", mobileMenu).forEach((el) => el.addEventListener("click", () => setOpen(false)));
  }

  /* --------------------------- demo link handling ------------------------------ */

  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href="#"]');
    if (anchor) e.preventDefault();
    const demo = e.target.closest("[data-demo]");
    if (demo) toast(demo.getAttribute("data-demo"));
  });
})();
