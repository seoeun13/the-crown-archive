/* =====================================================================
 *  THE CROWN — ARCHIVE  ·  EDIT THIS FILE
 *  ---------------------------------------------------------------------
 *  Everything you'll want to change lives here: chapter names, card
 *  order, Spotify links per era, and the final-card streaming links.
 *
 *  • Links still marked  // TODO  are search-page fallbacks. Replace
 *    them with the real album / playlist URLs
 *    (Spotify app → Share → Copy link to album / playlist).
 *  • `area` is the Spotify-code box on the card image, in pixels of
 *    the original 1080 × 1350 PNG: [left, top, right, bottom].
 * ===================================================================== */

window.ARCHIVE = {
  site: {
    title: "The Crown — Archive 1990–2026",
    kicker: "A fan-made archive in 20 cards",
    headline: "THE CROWN",
    years: "1990 — 2026",
    intro:
      "From Crown of Thorns in Trollhättan to the final show of the No Tomorrow farewell tour. Thirty-six years of Swedish death/thrash, one card at a time.",
    disclaimer: "100% DIY, made purely for the band. Not an official promo.",
    rights: "Album covers and Spotify codes belong to their respective owners.",
  },

  /* ---------------------------------------------------------------
   * Final card (#20): Spotify embed player + three buttons only.
   * `spotifyEmbed` accepts a normal Spotify link, e.g.
   *   https://open.spotify.com/playlist/XXXXXXXX
   * It's converted to an embed automatically. Leave it "" to show
   * a placeholder box instead.
   * ------------------------------------------------------------- */
  finale: {
    title: "The Pit Warm-Up Playlist",
    subtitle: "The Crown · Antania · Spit On My Tomb — 2026.10.24 · Gamma Hall · Seoul",
    note: "We prepped our ears, and met in the pit.",
    spotifyEmbed: "https://open.spotify.com/playlist/6Ok0ho7ctrDwoE4l4y4yFe?si=qsXrC7usTXa0lF6EiRGEZg",
    // Spotify code image shown above the player (same code as card 15) and where clicking it goes.
    spotifyCode: {
      image: "cards/spotify-code_playlist.png",
      url: "https://open.spotify.com/playlist/6Ok0ho7ctrDwoE4l4y4yFe?si=qsXrC7usTXa0lF6EiRGEZg",
    },
    buttons: {
      spotify: "https://open.spotify.com/playlist/6Ok0ho7ctrDwoE4l4y4yFe?si=qsXrC7usTXa0lF6EiRGEZg",
      youtube: "https://youtube.com/playlist?list=PLf77ATtoLpZM&si=5P07wwltxHmDTDJ3",
      appleMusic: "https://music.apple.com/us/artist/the-crown/56178858", // The Crown — artist page
    },
  },

  /* ---------------------------------------------------------------
   * Chapters (sticky header tabs). Cards appear in this order.
   * ------------------------------------------------------------- */
  chapters: [
    {
      id: "chronicle",
      label: "I · The History",
      short: "History",
      title: "The History",
      span: "1990 — 2026",
      cards: [
        {
          id: "s1c01",
          file: "EN_series1_card01_v4.png",
          era: "1990–1997",
          title: "Crown of Thorns",
          alt: "1990. Formed in Trollhättan, Sweden as Crown of Thorns. 1995 The Burning, 1997 Eternal Death.",
          spotify: [
            { label: "The Burning / Eternal Death", url: "https://open.spotify.com/album/5f8UYN3eIlCpd0OVqTdCSO?si=oPLJc9GTSQ2-45P1S8oJrg", area: [650, 605, 1010, 695] },
          ],
        },
        {
          id: "s1c02",
          file: "EN_series1_card02_v6.png",
          era: "1999–2002",
          title: "The Prime Years",
          alt: "1999 Hell Is Here, 2000 Deathrace King, 2002 Crowned in Terror: the band's prime era.",
          spotify: [
            { label: "Deathrace King", url: "https://open.spotify.com/search/The%20Crown%20Deathrace%20King", area: [725, 603, 1010, 673] }, // TODO
          ],
        },
        {
          id: "s1c03",
          file: "EN_series1_card03_v4.png",
          era: "2003–2004",
          title: "Possessed 13",
          alt: "2003 Possessed 13. 2004, the first hiatus: the band announced they were disbanding.",
          spotify: [
            { label: "Possessed 13", url: "https://open.spotify.com/search/The%20Crown%20Possessed%2013", area: [650, 605, 1010, 695] }, // TODO
          ],
        },
        {
          id: "s1c04",
          file: "EN_series1_card04_v4.png",
          era: "2009–2011",
          title: "The Crown Reunites",
          alt: "2009 The Crown reunites with vocalist Jonas Stålhammar. 2010 Doomsday King. 2011 Johan Lindstrand returns.",
          spotify: [],
        },
        {
          id: "s1c05",
          file: "EN_series1_card05_v4.png",
          era: "2015–2021",
          title: "Death Is Not Dead",
          alt: "2015 Death Is Not Dead, 2018 Cobra Speed Venom, 2021 Royal Destroyer.",
          spotify: [
            { label: "Cobra Speed Venom", url: "https://open.spotify.com/search/The%20Crown%20Cobra%20Speed%20Venom", area: [770, 1102, 1010, 1162] }, // TODO
          ],
        },
        {
          id: "s1c06",
          file: "EN_series1_card06_v4.png",
          era: "2024–2026",
          title: "Crown of Thorns · Farewell",
          alt: "2024 Crown of Thorns: full circle. 2026 No Tomorrow farewell.",
          spotify: [
            { label: "Crown of Thorns", url: "https://open.spotify.com/intl-ko/album/4cRSRu8MrusjOpjXfw1mqz?si=O1noWRY7R5qnx9kFOV1bew", area: [759, 1112, 1010, 1175] },
          ],
        },
        {
          id: "s1c07",
          file: "EN_series1_card07_v17.png",
          era: "Recommended",
          title: "Recommended Tracks",
          alt: "The Crown discography: recommended tracks from Eternal Death, Hell Is Here, The Burning and Deathrace King.",
          spotify: [
            { label: "Recommended Tracks", url: "https://open.spotify.com/playlist/4mKCRrlfUtU0WmcQ74Rnv6?si=fWns9-NaQq-wk0elhOHncA", area: [190, 912, 890, 1087] },
          ],
        },
      ],
    },

    {
      id: "behind",
      label: "II · Behind the Band",
      short: "Behind",
      title: "Behind the Band",
      span: "Stories & Trivia",
      cards: [
        {
          id: "s2c01",
          file: "EN_series2_card01_v9.png",
          era: "The Name",
          title: "Dropped the Name, Returned to Full Circle",
          alt: "Behind the band: how Crown of Thorns became The Crown, and the Crown of Thorns-era lineup.",
          spotify: [
            { label: "The Burning", url: "https://open.spotify.com/album/0o1OgnKAbi1zYDpxgY8Jyc?si=1ZxOTU4OR3aWrkTv6VjC_Q", area: [766, 1071, 1010, 1132] },
          ],
        },
        {
          id: "s2c02",
          file: "EN_series2_card02_v9.png",
          era: "The Hiatus",
          title: "Walked Away at the Peak",
          alt: "Behind the band: walked away at the peak, reunited after five years.",
          spotify: [],
        },
        {
          id: "s2c03",
          file: "EN_series2_card03_v9.png",
          era: "The Lineup",
          title: "Those Who Left, Came Back, and Joined",
          alt: "Behind the band: members who left, came back, and joined.",
          spotify: [],
        },
        {
          id: "s2c04",
          file: "EN_series2_card04_v9.png",
          era: "In Memory",
          title: "Tomas Lindberg (1972–2025)",
          alt: "Behind the band: holding onto the memories of Tomas Lindberg (1972–2025).",
          spotify: [],
        },
        {
          id: "s2c05",
          file: "EN_series2_card05_v10.png",
          era: "Trivia",
          title: "Band Trivia",
          alt: "Band trivia: roots and brotherhood, a record deal by a beer can, Kerry King, a pink guitar, a bridge across genres.",
          spotify: [],
        },
        {
          id: "s2c06",
          file: "EN_series2_card06_v10.png",
          era: "Seoul",
          title: "The First and the Final Chapter",
          alt: "Seoul: the first and the final chapter. Current lineup of The Crown.",
          spotify: [
            { label: "Crown of Thorns", url: "https://open.spotify.com/intl-ko/album/4cRSRu8MrusjOpjXfw1mqz?si=O1noWRY7R5qnx9kFOV1bew", area: [744, 1040, 1010, 1105] },
          ],
        },
      ],
    },

    {
      id: "seoul",
      label: "III · Seoul Show Guide",
      short: "Seoul",
      title: "Seoul Show Guide",
      span: "2026.10.24 · Gamma Hall",
      cards: [
        {
          id: "s3c01",
          file: "EN_series3_card01_v13.png",
          era: "Farewell Tour",
          title: "No Tomorrow — Farewell Tour 2026",
          alt: "Seoul show guide: The Crown, Antania, Spit On My Tomb at Gamma Hall, Seoul, 24 October 2026, and remaining farewell tour dates.",
          spotify: [],
        },
        {
          id: "s3c02",
          file: "EN_series3_card02_v16.png",
          era: "Setlist",
          title: "Seoul Setlist Preview",
          alt: "Seoul setlist preview and the most played songs via setlist.fm.",
          spotify: [
            { label: "Predicted Setlist", url: "https://open.spotify.com/playlist/6Ok0ho7ctrDwoE4l4y4yFe?si=qsXrC7usTXa0lF6EiRGEZg", area: [613, 694, 1010, 793] },
          ],
        },
        {
          id: "s3c03",
          file: "EN_series3_card03_v12.png",
          era: "Antania",
          title: "Antania",
          alt: "Antania: avant-garde industrial black metal from California.",
          spotify: [],
        },
        {
          id: "s3c04",
          file: "EN_series3_card04_v12.png",
          era: "Antania",
          title: "Antania: Essential Listening",
          alt: "Antania essential listening: The God Complex (2024) and The Unholy 33 (2026).",
          spotify: [
            { label: "Antania — The God Complex", url: "https://open.spotify.com/search/Antania%20The%20God%20Complex", area: [145, 614, 505, 704] }, // TODO
            { label: "Antania — The Unholy 33", url: "https://open.spotify.com/search/Antania%20The%20Unholy%2033", area: [575, 613, 935, 703] }, // TODO
          ],
        },
        {
          id: "s3c05",
          file: "EN_series3_card05_v11.png",
          era: "Spit On My Tomb",
          title: "Spit On My Tomb",
          alt: "Spit On My Tomb: Seoul's uncompromising death/thrash.",
          spotify: [],
        },
        {
          id: "s3c06",
          file: "EN_series3_card06_v11.png",
          era: "Spit On My Tomb",
          title: "Spit On My Tomb: Essential Listening",
          alt: "Spit On My Tomb essential listening: Necrosis (2021) and Symbiosis of Mutated Transfiguration (2025).",
          spotify: [
            { label: "Spit On My Tomb — Necrosis", url: "https://open.spotify.com/search/Spit%20On%20My%20Tomb%20Necrosis", area: [145, 620, 505, 710] }, // TODO
            { label: "Spit On My Tomb — Symbiosis", url: "https://open.spotify.com/search/Spit%20On%20My%20Tomb%20Symbiosis", area: [575, 620, 935, 710] }, // TODO
          ],
        },
        {
          // Card #20 is rendered as the `finale` block above (embed + 3 buttons).
          id: "s3c07",
          finale: true,
          era: "Playlist",
          title: "The Pit Warm-Up Playlist",
        },
      ],
    },
  ],
};
