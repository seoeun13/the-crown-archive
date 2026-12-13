/* =====================================================================
 *  ENGLISH (default)  ·  UI strings
 *  ---------------------------------------------------------------------
 *  English page content (site text, chapters, card titles, finale) lives
 *  in data/archive.js. This file only holds interface strings, which the
 *  other languages fall back to when a key is missing.
 *
 *  The cards themselves are in English, so English has no card notes.
 *  To add one anyway:  cards: { s1c01: { note: ["…"] } }
 * ===================================================================== */
window.I18N = window.I18N || {};
window.I18N.en = {
  name: "English",
  htmlLang: "en",

  ui: {
    metaDescription:
      "A fan-made archive of The Crown (Sweden), 1990–2026: the history, behind the band, and the Seoul show guide, in 20 cards.",
    archive: "Archive",
    skip: "Skip to the archive",
    backToTop: "Back to top",
    footerTop: "Back to top ↑",
    chaptersNav: "Chapters",
    erasNav: "Cards in this chapter",
    langLabel: "Language",
    scroll: "Scroll",
    cardsCount: "{n} cards",
    openInSpotify: "Open in Spotify",
    openOnSpotifyAria: "Open {label} on Spotify (new tab)",
    listenOn: "{platform}",
    listenOnAria: "Open the playlist on {platform} (new tab)",
    playerTitle: "{title} — Spotify player",
    playerPlaceholder: "Spotify playlist player",
    codeAlt: "Spotify code for {title}",
    noteLabel: "Translation note",
    noteMachine: "Machine-translated summary",
  },

  site: {},
  chapters: {},
  cards: {},
  finale: {},
};
