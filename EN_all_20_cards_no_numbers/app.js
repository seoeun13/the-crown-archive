(function () {
  "use strict";

  var data = window.ARCHIVE;
  var I18N = window.I18N || {};
  var CARD_W = 1080;
  var CARD_H = 1350;

  /* =================================================================
   * Language
   * ================================================================= */
  var LANGS = ["en", "sv", "ja", "ko"].filter(function (l) { return l === "en" || I18N[l]; });
  var STORE_KEY = "crown-archive-lang";
  var lang = "en";
  try {
    var saved = window.localStorage.getItem(STORE_KEY);
    if (saved && LANGS.indexOf(saved) > -1) lang = saved;
  } catch (e) { /* storage unavailable: stay on EN */ }

  // Web fonts for CJK, loaded only when that language is first used.
  var FONT_URLS = {
    ja: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap",
    ko: "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap",
  };

  function pack() { return I18N[lang] || {}; }
  function htmlLang() { return pack().htmlLang || lang; }
  function fmt(s, vars) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }
  // Every lookup falls back to English: data/i18n/en.js for UI, data/archive.js for content.
  function ui(key, vars) {
    var p = pack().ui || {};
    var en = (I18N.en && I18N.en.ui) || {};
    return fmt(p[key] != null ? p[key] : en[key] != null ? en[key] : key, vars);
  }
  function siteT(key) { var p = pack().site || {}; return p[key] != null ? p[key] : data.site[key]; }
  function chapterT(ch, key) { var p = (pack().chapters || {})[ch.id] || {}; return p[key] != null ? p[key] : ch[key]; }
  function cardPack(c) { return (pack().cards || {})[c.id] || {}; }
  function cardT(c, key) { var p = cardPack(c); return p[key] != null ? p[key] : c[key]; }
  function linkT(c, label) { var p = cardPack(c); return (p.links && p.links[label]) || label; }
  function noteT(c) {
    var n = cardPack(c).note;
    if (!n || (Array.isArray(n) && !n.length)) return null;
    return Array.isArray(n) ? n : [n];
  }
  function finaleT(key) { var p = pack().finale || {}; return p[key] != null ? p[key] : data.finale[key]; }

  // Text that depends on the language registers a setter; switching language re-runs them all.
  var setters = [];
  function bind(fn) { setters.push(fn); fn(); }
  function bindText(node, fn) { bind(function () { node.textContent = fn(); }); return node; }
  function bindAttr(node, name, fn) { bind(function () { node.setAttribute(name, fn()); }); return node; }

  /* =================================================================
   * DOM helpers
   * ================================================================= */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "html") node.innerHTML = v;
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ext(href, cls, children) {
    return el("a", { class: cls, href: href, target: "_blank", rel: "noopener noreferrer" }, children);
  }
  // Turns any open.spotify.com link into its embed URL.
  function toSpotifyEmbed(url) {
    if (!url) return "";
    var m = String(url).match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(?:embed\/)?(playlist|album|track|artist|show|episode)\/([A-Za-z0-9]+)/);
    return m ? "https://open.spotify.com/embed/" + m[1] + "/" + m[2] + "?utm_source=generator&theme=0" : "";
  }

  var ICONS = {
    spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm4.82 15.15a.66.66 0 0 1-.9.22c-2.47-1.51-5.58-1.85-9.24-1.01a.66.66 0 1 1-.29-1.28c4-.92 7.45-.52 10.21 1.17.31.19.41.6.22.9Zm1.29-2.86a.82.82 0 0 1-1.13.27c-2.83-1.74-7.14-2.24-10.48-1.23a.82.82 0 1 1-.48-1.57c3.82-1.16 8.57-.6 11.82 1.4.39.24.51.74.27 1.13Zm.11-2.98C14.83 8.8 9.23 8.61 5.99 9.6a.98.98 0 1 1-.57-1.88c3.72-1.13 9.9-.91 13.8 1.4a.98.98 0 0 1-1 1.69Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-3.2.5-4.8s-.1-3.2-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.7c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.6-4.2ZM13.9 5.1A4.4 4.4 0 0 0 15 1.9a4.5 4.5 0 0 0-2.9 1.5 4.2 4.2 0 0 0-1.1 3.1c1.1.1 2.2-.6 2.9-1.4Z"/></svg>',
    arrow: '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M5 11 11 5M6 5h5v5"/></svg>',
  };
  function icon(name, cls) { return el("span", { class: "ico " + (cls || ""), html: ICONS[name] }); }

  /* =================================================================
   * Flatten cards
   * ================================================================= */
  var cards = [];
  data.chapters.forEach(function (ch, ci) {
    ch.cards.forEach(function (c) {
      cards.push({ card: c, chapter: ch, chapterIndex: ci, index: cards.length });
    });
  });
  var TOTAL = cards.length;

  /* =================================================================
   * Document-level text
   * ================================================================= */
  bind(function () {
    document.documentElement.lang = htmlLang();
    document.title = siteT("title");
  });
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) bindAttr(metaDesc, "content", function () { return ui("metaDescription"); });
  var skip = document.querySelector(".skip");
  if (skip) bindText(skip, function () { return ui("skip"); });

  /* =================================================================
   * Header: brand, tabs, language switcher
   * ================================================================= */
  var brand = document.querySelector(".brand");
  bindAttr(brand, "aria-label", function () { return ui("backToTop"); });
  bindText(document.querySelector(".brand__sub"), function () { return ui("archive"); });

  var tabsEl = document.getElementById("tabs");
  bindAttr(tabsEl, "aria-label", function () { return ui("chaptersNav"); });
  var tabLinks = data.chapters.map(function (ch, i) {
    var a = el("a", { class: "tab", href: "#ch-" + ch.id, "data-ch": i }, [
      bindText(el("span", { class: "tab__long" }), function () { return chapterT(ch, "label"); }),
      bindText(el("span", { class: "tab__short" }), function () { return chapterT(ch, "short"); }),
    ]);
    tabsEl.appendChild(a);
    return a;
  });
  document.getElementById("counterTotal").textContent = pad(TOTAL);

  var langEl = document.getElementById("lang");
  bindAttr(langEl, "aria-label", function () { return ui("langLabel"); });
  var langBtns = LANGS.map(function (l) {
    var b = el("button", {
      type: "button",
      class: "lang__btn",
      "data-lang": l,
      lang: (I18N[l] && I18N[l].htmlLang) || l,
      title: (I18N[l] && I18N[l].name) || l.toUpperCase(),
      text: l.toUpperCase(),
    });
    b.addEventListener("click", function () { setLang(l); });
    langEl.appendChild(b);
    return b;
  });

  /* =================================================================
   * Hero
   * ================================================================= */
  var hero = document.getElementById("hero");
  hero.appendChild(el("div", { class: "hero__inner" }, [
    bindText(el("p", { class: "hero__kicker" }), function () { return siteT("kicker"); }),
    el("h1", { class: "hero__title" }, [
      el("span", { text: data.site.headline }),
      el("span", { class: "hero__years", text: data.site.years }),
    ]),
    bindText(el("p", { class: "hero__intro" }), function () { return siteT("intro"); }),
    el("ol", { class: "hero__toc" }, data.chapters.map(function (ch) {
      return el("li", null, [el("a", { href: "#ch-" + ch.id }, [
        bindText(el("span", { class: "hero__toc-label" }), function () { return chapterT(ch, "label"); }),
        bindText(el("span", { class: "hero__toc-span" }), function () {
          return chapterT(ch, "span") + " · " + ui("cardsCount", { n: ch.cards.length });
        }),
      ])]);
    })),
    bindText(el("p", { class: "hero__scroll" }), function () { return ui("scroll"); }),
  ]));

  /* =================================================================
   * Archive
   * ================================================================= */
  var archive = document.getElementById("archive");
  var entryEls = [];

  data.chapters.forEach(function (ch, ci) {
    var section = el("section", { class: "chapter", id: "ch-" + ch.id, "aria-labelledby": "ch-" + ch.id + "-h" });
    section.appendChild(el("header", { class: "chapter__head" }, [
      el("span", { class: "chapter__num", text: ["I", "II", "III", "IV", "V"][ci] || String(ci + 1) }),
      el("div", null, [
        bindText(el("h2", { class: "chapter__title", id: "ch-" + ch.id + "-h" }), function () { return chapterT(ch, "title"); }),
        bindText(el("p", { class: "chapter__span" }), function () { return chapterT(ch, "span"); }),
      ]),
    ]));

    var list = el("div", { class: "timeline" });
    ch.cards.forEach(function (c) {
      var item = cards[entryEls.length];
      var n = item.index + 1;
      var entry = el("article", { class: "entry" + (c.finale ? " entry--finale" : ""), id: "card-" + pad(n), "data-i": item.index });

      entry.appendChild(el("div", { class: "entry__meta" }, [
        el("span", { class: "entry__no", text: pad(n) + " / " + pad(TOTAL) }),
        bindText(el("span", { class: "entry__era" }), function () { return cardT(c, "era"); }),
        bindText(el("span", { class: "entry__title" }), function () { return cardT(c, "title"); }),
      ]));
      entry.appendChild(el("div", { class: "entry__rail", "aria-hidden": "true" }, [el("span", { class: "entry__dot" })]));

      entry.appendChild(c.finale ? buildFinale() : buildCard(c, n));
      list.appendChild(entry);
      entryEls.push(entry);
    });
    section.appendChild(list);
    archive.appendChild(section);
  });

  function openTip() {
    return el("span", { class: "hit__tip" }, [
      icon("spotify"),
      bindText(el("span"), function () { return ui("openInSpotify"); }),
      icon("arrow"),
    ]);
  }

  function buildCard(c, n) {
    var noteId = "note-" + c.id;
    var img = el("img", {
      src: "cards/" + c.file,
      width: CARD_W,
      height: CARD_H,
      loading: n <= 2 ? "eager" : "lazy",
      decoding: "async",
      fetchpriority: n === 1 ? "high" : null,
    });
    // English keeps the full description; other languages use the translated alt or title,
    // and point screen readers at the translation note below.
    bind(function () {
      var p = cardPack(c);
      img.alt = p.alt || (lang === "en" ? c.alt || c.title : cardT(c, "title"));
      if (noteT(c)) img.setAttribute("aria-describedby", noteId); else img.removeAttribute("aria-describedby");
    });

    var frame = el("div", { class: "card" }, [img]);
    var links = (c.spotify || []).filter(function (sp) { return sp.area && sp.url; });
    links.forEach(function (sp) {
      var a = sp.area;
      var hit = ext(sp.url, "hit", [openTip()]);
      hit.setAttribute("style",
        "left:" + (a[0] / CARD_W * 100).toFixed(3) + "%;top:" + (a[1] / CARD_H * 100).toFixed(3) + "%;" +
        "width:" + ((a[2] - a[0]) / CARD_W * 100).toFixed(3) + "%;height:" + ((a[3] - a[1]) / CARD_H * 100).toFixed(3) + "%");
      bindAttr(hit, "aria-label", function () { return ui("openOnSpotifyAria", { label: linkT(c, sp.label) }); });
      frame.appendChild(hit);
    });

    var wrap = el("div", { class: "entry__body" }, [frame]);
    if (links.length) {
      wrap.appendChild(el("div", { class: "listen" }, links.map(function (sp) {
        var a = ext(sp.url, "listen__link", [
          icon("spotify"),
          bindText(el("span"), function () { return linkT(c, sp.label); }),
          icon("arrow", "ico--sm"),
        ]);
        bindAttr(a, "aria-label", function () { return ui("openOnSpotifyAria", { label: linkT(c, sp.label) }); });
        return a;
      })));
    }
    wrap.appendChild(buildNote(c, noteId));
    return wrap;
  }

  // Translation note under a card. Hidden when the current language has no note for it.
  function buildNote(c, noteId) {
    var head = el("p", { class: "note__head" }, [
      el("span", { class: "note__label" }),
      el("span", { class: "note__hint" }),
    ]);
    var body = el("div", { class: "note__body" });
    var note = el("aside", { class: "note", id: noteId }, [head, body]);
    bind(function () {
      var paras = noteT(c);
      body.innerHTML = "";
      if (!paras) { note.hidden = true; return; }
      note.hidden = false;
      note.setAttribute("lang", htmlLang());
      head.firstChild.textContent = ui("noteLabel");
      head.lastChild.textContent = ui("noteMachine");
      paras.forEach(function (p) { body.appendChild(el("p", { text: p })); });
    });
    return note;
  }

  function buildFinale() {
    var f = data.finale;
    var b = f.buttons || {};
    var embed = toSpotifyEmbed(f.spotifyEmbed);

    var player;
    if (embed) {
      player = el("iframe", {
        class: "finale__player",
        src: embed,
        width: "100%",
        height: "452",
        frameborder: "0",
        allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture",
        loading: "lazy",
      });
      bindAttr(player, "title", function () { return ui("playerTitle", { title: finaleT("title") }); });
    } else {
      player = el("div", { class: "finale__placeholder" }, [
        icon("spotify"),
        bindText(el("p"), function () { return ui("playerPlaceholder"); }),
        el("small", { text: "Set finale.spotifyEmbed in data/archive.js" }),
      ]);
    }

    var code = null;
    if (f.spotifyCode && f.spotifyCode.image) {
      var codeImg = el("img", { src: f.spotifyCode.image, width: 397, height: 99, loading: "lazy" });
      bindAttr(codeImg, "alt", function () { return ui("codeAlt", { title: finaleT("title") }); });
      code = ext(f.spotifyCode.url || b.spotify, "finale__code", [codeImg, openTip()]);
      bindAttr(code, "aria-label", function () { return ui("listenOnAria", { platform: "Spotify" }); });
    }

    function button(url, cls, iconName, platform) {
      if (!url) return null;
      var a = ext(url, "btn " + cls, [
        icon(iconName),
        bindText(el("span"), function () { return ui("listenOn", { platform: platform }); }),
      ]);
      bindAttr(a, "aria-label", function () { return ui("listenOnAria", { platform: platform }); });
      return a;
    }

    var note = el("p", { class: "finale__note" });
    bind(function () { var t = finaleT("note"); note.textContent = t || ""; note.hidden = !t; });

    return el("div", { class: "entry__body" }, [
      el("div", { class: "finale" }, [
        bindText(el("h3", { class: "finale__title" }), function () { return finaleT("title"); }),
        bindText(el("p", { class: "finale__sub" }), function () { return finaleT("subtitle"); }),
        code,
        player,
        el("div", { class: "finale__btns" }, [
          button(b.spotify, "btn--spotify", "spotify", "Spotify"),
          button(b.youtube, "btn--youtube", "youtube", "YouTube"),
          button(b.appleMusic, "btn--apple", "apple", "Apple Music"),
        ]),
        note,
      ]),
    ]);
  }

  /* =================================================================
   * Footer
   * ================================================================= */
  document.getElementById("footer").appendChild(el("div", { class: "footer__inner" }, [
    el("p", { class: "footer__brand", text: "THE CROWN · ARCHIVE" }),
    bindText(el("p"), function () { return siteT("disclaimer"); }),
    bindText(el("p", { class: "footer__muted" }), function () { return siteT("rights"); }),
    bindText(el("a", { class: "footer__top", href: "#top" }), function () { return ui("footerTop"); }),
  ]));

  /* =================================================================
   * Era chips (secondary nav)
   * ================================================================= */
  var erasEl = document.getElementById("eras");
  bindAttr(erasEl, "aria-label", function () { return ui("erasNav"); });
  var eraChips = [];
  function renderEras(ci) {
    erasEl.innerHTML = "";
    eraChips = [];
    cards.forEach(function (item) {
      if (item.chapterIndex !== ci) return;
      var chip = el("a", { class: "chip", href: "#card-" + pad(item.index + 1), "data-i": item.index, text: cardT(item.card, "era") });
      erasEl.appendChild(chip);
      eraChips.push(chip);
    });
  }

  /* =================================================================
   * Scroll tracking
   * ================================================================= */
  var topbar = document.getElementById("topbar");
  var fill = document.getElementById("progressFill");
  var counterNow = document.getElementById("counterNow");
  var current = -1;
  var currentCh = -1;
  var ticking = false;

  function highlightChips(i, smooth) {
    eraChips.forEach(function (c) {
      var on = Number(c.getAttribute("data-i")) === i;
      c.classList.toggle("is-active", on);
      if (on && erasEl.scrollWidth > erasEl.clientWidth) {
        erasEl.scrollTo({ left: c.offsetLeft - erasEl.offsetLeft - erasEl.clientWidth / 2 + c.offsetWidth / 2, behavior: smooth ? "smooth" : "auto" });
      }
    });
  }

  function setActive(i) {
    if (i === current) return;
    current = i;
    counterNow.textContent = pad(i + 1);
    entryEls.forEach(function (e, k) {
      e.classList.toggle("is-active", k === i);
      e.classList.toggle("is-past", k < i);
    });
    var ci = cards[i].chapterIndex;
    if (ci !== currentCh) {
      currentCh = ci;
      tabLinks.forEach(function (t, k) {
        t.classList.toggle("is-active", k === ci);
        if (k === ci) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
      });
      renderEras(ci);
    }
    highlightChips(i, true);
    var tab = tabLinks[ci];
    if (tabsEl.scrollWidth > tabsEl.clientWidth) {
      tabsEl.scrollTo({ left: tab.offsetLeft - tabsEl.offsetLeft - 8, behavior: "smooth" });
    }
  }

  function onScroll() {
    ticking = false;
    var vh = window.innerHeight;
    var line = topbar.offsetHeight + (vh - topbar.offsetHeight) * 0.4;
    var idx = 0;
    for (var k = 0; k < entryEls.length; k++) {
      if (entryEls[k].getBoundingClientRect().top <= line) idx = k; else break;
    }
    // At the very bottom of the page, the last card is the current one.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = entryEls.length - 1;
    setActive(idx);

    var r = archive.getBoundingClientRect();
    var total = r.height - (vh - line);
    var p = total > 0 ? Math.min(1, Math.max(0, (line - r.top) / total)) : 0;
    fill.style.transform = "scaleX(" + p.toFixed(4) + ")";
    document.body.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  function requestTick() {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick);

  function syncHeaderHeight() {
    document.documentElement.style.setProperty("--header-h", topbar.offsetHeight + "px");
  }
  window.addEventListener("resize", syncHeaderHeight);

  /* =================================================================
   * Switching language
   * ================================================================= */
  function loadFont(l) {
    if (!FONT_URLS[l] || document.getElementById("font-" + l)) return;
    document.head.appendChild(el("link", { id: "font-" + l, rel: "stylesheet", href: FONT_URLS[l] }));
  }

  function markLangButtons() {
    langBtns.forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function setLang(l) {
    if (l === lang || LANGS.indexOf(l) < 0) return;
    // Keep the card being read in the same place while text lengths change.
    var anchor = entryEls[Math.max(current, 0)];
    var before = anchor.getBoundingClientRect().top;

    lang = l;
    try { window.localStorage.setItem(STORE_KEY, l); } catch (e) { /* ignore */ }
    loadFont(l);
    setters.forEach(function (fn) { fn(); });
    markLangButtons();
    if (currentCh > -1) { renderEras(currentCh); highlightChips(current, false); }
    syncHeaderHeight();

    var after = anchor.getBoundingClientRect().top;
    if (window.scrollY > 0 && Math.abs(after - before) > 1) window.scrollBy(0, after - before);
    requestTick();
  }

  loadFont(lang);
  markLangButtons();
  syncHeaderHeight();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { syncHeaderHeight(); requestTick(); });
  onScroll();
})();
