/* =====================================================================
 *  SVENSKA (SV)  ·  Maskinöversättning
 *  ---------------------------------------------------------------------
 *  • Tomma eller saknade nycklar visas på engelska (data/archive.js, data/i18n/en.js).
 *  • Saknar ett kort `note` döljs översättningsrutan för det kortet automatiskt.
 *  • Band-, album-, låt-, person- och ortnamn lämnas oöversatta.
 *  • Nycklarna under cards (s1c01 …) är samma id som i data/archive.js.
 *  • note är en lista med stycken: note: ["Första stycket", "Andra stycket"]
 * ===================================================================== */
window.I18N = window.I18N || {};
window.I18N.sv = {
  name: "Svenska",
  htmlLang: "sv",

  ui: {
    metaDescription:
      "Ett fangjort arkiv om The Crown (Sverige), 1990–2026: historien, bakom bandet och konsertguiden för Seoul, i 20 kort.",
    archive: "Arkiv",
    skip: "Hoppa till arkivet",
    backToTop: "Till toppen",
    footerTop: "Till toppen ↑",
    chaptersNav: "Kapitel",
    erasNav: "Kort i detta kapitel",
    langLabel: "Språk",
    scroll: "Scrolla",
    cardsCount: "{n} kort",
    openInSpotify: "Öppna i Spotify",
    openOnSpotifyAria: "Öppna {label} i Spotify (ny flik)",
    listenOn: "Lyssna på {platform}",
    listenOnAria: "Öppna spellistan i {platform} (ny flik)",
    playerTitle: "{title} — Spotify-spelare",
    playerPlaceholder: "Spotify-spelare för spellistan",
    codeAlt: "Spotify-kod för {title}",
    noteLabel: "Översättningsnot",
    noteMachine: "Maskinöversatt sammanfattning av kortet",
  },

  site: {
    title: "The Crown — Arkiv 1990–2026",
    kicker: "Ett fangjort arkiv i 20 kort",
    intro:
      "Från Crown of Thorns i Trollhättan till sista konserten på avskedsturnén No Tomorrow. Trettiosex år av svensk death/thrash, ett kort i taget.",
    disclaimer: "100 % DIY, gjort enbart för bandets skull. Ingen officiell marknadsföring.",
    rights: "Skivomslag och Spotify-koder tillhör respektive ägare.",
  },

  chapters: {
    chronicle: { label: "I · Historien", short: "Historien", title: "Historien" },
    behind: { label: "II · Bakom bandet", short: "Bakom", title: "Bakom bandet", span: "Berättelser & kuriosa" },
    seoul: { label: "III · Konsertguide Seoul", short: "Seoul", title: "Konsertguide Seoul" },
  },

  cards: {
    s1c01: {
      note: [
        "Bildades 1990 i Trollhättan i Västra Götaland och hette ursprungligen Crown of Thorns.",
        "Debutalbumet The Burning (1995) innehåller nyinspelade låtar från tidiga demos (Forever Heaven Gone, Forget the Light) och följdes av Eternal Death (1997). Efter två album bytte bandet namn till The Crown.",
        "Rekommenderat — The Burning: Of Good and Evil / Forget the Light · Eternal Death: Angels Die / In Bitterness and Sorrow / The Serpent Garden",
      ],
    },
    s1c02: {
      title: "Storhetstiden",
      note: [
        "Under storhetstiden satte bandet fart, rå kraft och obeveklig driv i centrum. Hell Is Here (1999), Deathrace King (2000) och Crowned in Terror (2002) gav dem en självklar plats i den svenska death/thrash-historien.",
        "Deathrace King (2000) valdes in i Decibels Hall of Fame (mars 2023, nummer 221) — ett knivskarpt angrepp i standardstämning som förenar punkig rock 'n' roll-känsla med en krossande, köttig ton. *Gäster: Tomas Lindberg (At The Gates) och Mika Luttinen (Impaled Nazarene)",
        "På Crowned in Terror (2002) tog Tomas Lindberg över sången och släppte lös ren fart, aggression och vilda vokaler.",
        "Rekommenderat — Hell Is Here: The Poison / At the End · Deathrace King: Deathexplosion / Blitzkrieg Witchcraft / Killing Star · Crowned in Terror: Crowned in Terror / Under the Whip",
      ],
    },
    s1c03: {
      note: [
        "Possessed 13 (2003) har tretton låtar och släpptes under bandets trettonde år. På skivbolagets begäran gav de också ut Crowned Unholy, en nyinspelning av Crowned in Terror med originalsångaren Johan Lindstrand.",
        "2004 — det första uppehållet. I mars meddelade bandet att de splittrades, med hänvisning till turnéförhållanden och omständigheter. Men den musikaliska resan slutade inte där.",
        "Rekommenderat — Possessed 13: Face Of Destruction / Deep Hit Of Death",
      ],
    },
    s1c04: {
      title: "The Crown återförenas",
      note: [
        "Bandet kom tillbaka med den nya sångaren Jonas Stålhammar. Det började som Dobermann 2008 och blev The Crown i december 2009.",
        "Doomsday King, som släpptes 2010, var comebackalbumet. 2011 återvände originalsångaren Johan Lindstrand.",
        "Rekommenderat — Doomsday King: Doomsday King / Angel of Death 1839",
      ],
    },
    s1c05: {
      note: [
        "2015 kom Death Is Not Dead, med Johan Lindstrand, som släpptes till bandets 25-årsjubileum.",
        "2018 gav det tionde albumet Cobra Speed Venom de svenska death metal-veteranerna ny energi, och 2021 följde Royal Destroyer. (Foto: Party.San Metal Open Air 2019)",
        "Rekommenderat — Death Is Not Dead: Headhunter · Cobra Speed Venom: Iron Crown / Cobra Speed Venom · Royal Destroyer: Let the Hammering Begin! / Motordeath",
      ],
    },
    s1c06: {
      title: "Crown of Thorns · Farväl",
      note: [
        "Cirkeln sluts: tillbaka till rötterna och finalen. Det sista albumet, Crown of Thorns, för bandets 30-åriga resa tillbaka dit allt började.",
        "Låtlistan formades inte av en enda vision utan genom samförstånd och ärliga val bland medlemmarna, i balans mellan rå aggression och melodier som binder samman då och nu. Omslaget har den råa, kontrastrika looken från tidigt 90-tals kopieringstryck och visar bron i hemstaden Trollhättan.",
        "Med avskedsturnén som avslutas 2026 handlar skivan inte om att blicka tillbaka på ett arv — det är helt enkelt bandet som sluter sin cirkel på egna villkor, utan ånger.",
        "”Var trogen det du tror på — allt kommer från en ärlig plats och en konstnärlig övertygelse.” — Marko Tervonen",
        "2026 — No Tomorrow, farväl. Rekommenderat — Crown of Thorns: Churchburner / Gone to Hell",
      ],
    },
    s1c07: {
      era: "Rekommenderat",
      title: "Rekommenderade låtar",
      links: { "Recommended Tracks": "Rekommenderade låtar" },
      note: [
        "Rekommenderade låtar ur The Crowns diskografi (Eternal Death, Hell Is Here, The Burning, Deathrace King). Skanna eller klicka på Spotify-koden för att lyssna — låtarna finns även på YouTube och Apple Music.",
      ],
    },

    s2c01: {
      era: "Namnet",
      title: "Namnet släpptes – och cirkeln slöts",
      note: [
        "Bandet bildades som Crown of Thorns, men under inspelningen av det tredje albumet upptäckte de att en amerikansk grupp redan hade samma namn och var tvungna att byta. De klippte helt enkelt bort ”of Thorns” från den befintliga logotypen och blev The Crown. Marko minns det som ”the easy way out”.",
        "I efterhand var beslutet lite olyckligt — sökningar visar ofta en Netflix-serie eller en brittisk pub före bandet. Ändå ser de tillbaka med ett skratt, tacksamma för att de trogna fansen aldrig tappade bort dem.",
        "2024 slöts cirkeln när det sista albumet släpptes under originalnamnet Crown of Thorns, med bron i hemstaden Trollhättan på omslaget.",
        "Sättningen under Crown of Thorns-tiden (The Burning, första albumet) — sång Johan Lindstrand · kompgitarr Marko Tervonen · sologitarr Marcus Sunesson · bas Magnus Olsfelt · trummor Janne Saarenpää",
      ],
    },
    s2c02: {
      era: "Uppehållet",
      title: "De gick vid toppen",
      note: [
        "Bandet nådde sin topp med Hell Is Here (1999), Deathrace King (2000) och Crowned in Terror (2002). 1999 turnerade de i Europa med Morbid Angel och Emperor, följt av en obeveklig Nordamerikaturné med Cannibal Corpse, Nile och Krisiun.",
        "Men 2004 hade den ekonomiska pressen av ständigt turnerande och familjeansvar tagit ut sin rätt. Marcus och Johan var tveksamma till splittringen, men gruppen bestämde gemensamt att sluta, djupt besvikna över att det tog stopp.",
        "Under uppehållet fortsatte Marcus med Engel medan Johan frontade One Man Army and the Undead Quartet. 2009 återförenades originalmedlemmarna genom Magnus nya projekt Dobermann, och elden tändes igen efter fem års tystnad.",
        "★ En paus i turnerandet var aldrig slutet på banden mellan medlemmarna.",
      ],
    },
    s2c03: {
      era: "Sättningen",
      title: "De som lämnade, kom tillbaka och anslöt",
      note: [
        "Efter återföreningen klev gitarristen Marcus och trummisen Janne av, och Robin Sörqvist och Henrik Axelsson tog över. 2022 lämnade även den mångåriga basisten och låtskrivaren Magnus bandet.",
        "Under Decibels bevakning av Deathrace King fick Marcus kontakt med Marko igen, och de stämde och spelade in gitarrer tillsammans för första gången på flera år. Hans återkomst var naturlig och odramatisk.",
        "När Mikael och Mattias kom med 2022 förde de med sig ny, kompromisslös energi — hälften av Markos tolv föreslagna demos ströks till förmån för snabbare tempon. De nya låtarna kom till på en enda vecka och hamnade på det senaste albumet.",
        "Den kemin syns i Mikaels text till ”God King”, baserad på Tolkiens The Silmarillion, medan ”I Hunt with the Devil” skrevs direkt av Mattias.",
        "★ De håller inte fast vid dem som går, välkomnar dem som återvänder och tar emot nya medlemmar.",
      ],
    },
    s2c04: {
      era: "Till minne",
      note: [
        "Tomas Lindberg sjöng på Crowned in Terror (2002). Marko, som varit ett fan ända sedan Grotesque och At the Gates, mindes skämtsamt att han föreställt sig att Tomas bodde i ett palats, med tanke på hans monumentala ställning i scenen.",
        "Under Possessed 13-eran föreslog Metal Blade att albumet skulle göras om med den återvändande sångaren Johan Lindstrand, vilket ledde till Crowned Unholy. Johan ansåg bestämt att ett album ska få förbli som det är och att det inte behövde spelas in igen. Han reflekterade uppriktigt: ”Jag kände mig som det svarta fåret.”",
        "★ Ömsesidig respekt och tillgivenhet kommer före musiken.",
      ],
    },
    s2c05: {
      era: "Kuriosa",
      title: "Bandkuriosa",
      note: [
        "Rötter och brödraskap — Namnet Crown of Thorns var basisten Magnus idé. Bandet växte upp i replokalen på en fritidsgård i Trollhättan, och Marko och Janne fann varandra genom sin gemensamma kärlek till heavy metal under konfirmationsläsningen.",
        "Ett skivkontrakt tack vare en ölburk — På en fransk festival under ”Blackheart” sparkade Johan en öl ur handen rakt ut i publiken. Den träffade av en slump en representant från Metal Blade Records i huvudet — men han var så imponerad av det vilda framträdandet att det ledde till kontrakt direkt efter turnén.",
        "Mötet med Kerry King — Under den första USA-turnén år 2000 dök Slayers Kerry King upp på en spelning. När bandet gav honom ett ex av skivan tackade han varmt och sa att han alltid hade velat ha den.",
        "Äkta smak och en rosa gitarr — Marcus hittade en lapp i en lokal skivaffär i början av 90-talet. Han tog fram en rosa gitarr med ett Lucky Luke-klistermärke och skämdes inte ett dugg för att han gillade Mr. Big och Poison vid sidan av Deicide. Marko tyckte att hans äkta musiksmak var riktigt cool.",
        "En bro mellan genrer — Mattias har sina rötter i hardcore/punk och skrev sina allra första metallåtar med The Crown. I gengäld mixade och producerade Marko det hyllade albumet Wildfire med Mattias eget band Deny.",
      ],
    },
    s2c06: {
      title: "Det första och sista kapitlet",
      note: [
        "Johan Lindstrand nämnde en gång Australien och kanske Sydkorea som platser han ännu inte satt sin fot på. När han såg filmer på extrema metalband som river ner koreanska scener sa han: ”Det hade varit riktigt coolt.”",
        "Nyfikenheten på Korea var en del av ett större mönster under avskedsturnén — bandet sökte sig till platser och upplevelser de ännu inte hunnit med, i stället för att bara spela på samma gamla ställen.",
        "Den 24 oktober 2026 blev drömmen verklighet. The Crown gick upp på scenen i Seoul för sin första och allra sista konsert i Korea.",
        "Arvet som började för 36 år sedan, när en handfull tonåriga metalheads i Trollhättan hoppades få sin demo recenserad i Hymen Magazine, når nu sitt definitiva slut på andra sidan jorden.",
        "Nuvarande sättning (inspelningen av Crown of Thorns) — sång Johan Lindstrand · kompgitarr Marko Tervonen · sologitarr Marcus Sunesson · bas Mattias Rasmussen · trummor Mikael Noren",
      ],
    },

    s3c01: {
      era: "Avskedsturné",
      note: [
        "THE CROWN · ANTANIA · SPIT ON MY TOMB — 2026-10-24 (lör) · Gamma Hall · Seoul",
        "Det sista kapitlet: No Tomorrow — Farewell Tour 2026. Den 1 december 2025 meddelade de svenska death metal-ikonerna The Crown att de lägger ner, och gav sig ut på en sista världsturné innan ridån går ner.",
        "Efter Europa, Maryland Deathfest (USA) och sommarens utomhusfestivaler gick avskedsturnén vidare till Asien i oktober: Tokyo, Nagoya, Osaka — och till sist Seoul den 24 oktober.",
        "De återstående datumen (per 2 november 2026) gick genom Sverige i november och Eindhoven Metal Meeting 2026 i december, och avslutades med den sista konserten den 19 december på Monument 031 i Göteborg (Gothenburg).",
      ],
    },
    s3c02: {
      era: "Låtlista",
      title: "Förhandstitt: låtlistan i Seoul",
      links: { "Predicted Setlist": "Förutspådd låtlista" },
      note: [
        "Vad vi väntade oss i moshpiten: en förhandstitt på låtlistan i Seoul.",
        "Aktuell låtlista — Killing Star (Superbia Luxuria XXX) · Deathexplosion · Under the Whip · Churchburner · At the End · Neverending Dream · Total Satan · Zombiefied! · Blitzkrieg Witchcraft",
        "Mest spelade låtar (enligt setlist.fm) — Deathexplosion 44 gånger · Total Satan 42 · Blitzkrieg Witchcraft 34 · Crowned in Terror 34 · Face of Destruction / Deep Hit of Death 29",
        "*Förutspått före konserten utifrån livestatistik; den faktiska låtlistan kan ha avvikit. Spotify-koden på kortet leder till spellistan med den förutspådda låtlistan.",
      ],
    },
    s3c03: {
      note: [
        "Antania: avantgardistisk industriell black metal från Kalifornien. Antania grundades av Doc Luna och Kali Mortem och skapar en kvävande blandning av avantgardistisk black metal och experimentell industriell elektronik.",
        "På singeln ”33” får gitarrerna ge plats åt syntar: förvrängda, krossande bastoner och obevekliga mekaniska rytmer som för tankarna till giganter som Dødheimsgard, Mysticum, Thorns, Skinny Puppy och Ministry.",
        "Texterna tar sig an true crime, psykologisk skräck och rått mänskligt våld. Efter släppet av The Unholy 33 den 16 oktober följde duon med The Crown i Förenade Arabemiraten, Japan och Korea.",
      ],
    },
    s3c04: {
      title: "Antania: att lyssna på",
      note: [
        "The God Complex (2024) — sätter en dyster, obeveklig industriell stämning redan från titelspåret. Ett måste är sekvensen från ”Angels and Demons III” till ”D3D Solz”. Nyckellåtar: D3D Solz / Angels and Demons III / The God Complex",
        "The Unholy 33 (2026) — släpptes strax före konserten i Seoul. Börja med den brutala förstasingeln ”33”. Nyckellåt: 33",
      ],
    },
    s3c05: {
      note: [
        "Spit On My Tomb: kompromisslös death/thrash från Seoul. Bandet bildades i augusti 2016 och är en tungviktare i Seouls extrema metal-underground, med en stormlik ljudvägg som blandar knivskarp thrash med brutal death metal.",
        "Efter en EP 2020 och debut-LP:n Necrosis 2021 följde en rad förödande singlar (The Extinction of Existence, Be Dyed Black, Cacophony of Chaos) innan det hyllade andra albumet Symbiosis of Mutated Transfiguration kom 2025.",
        "Nuvarande sättning är Cho Guk (bas/sång) och Kim Jun-seong (gitarr), och bandet har kontrakt med New Modern Authentic.",
      ],
    },
    s3c06: {
      title: "Spit On My Tomb: att lyssna på",
      note: [
        "Necrosis (2021) — deras vilda fullängdsdebut. Missa inte den kusliga musikvideon till ”God's Lesson” på YouTube. Nyckellåtar: God's Lesson / Human Hatred / Winter Is Coming",
        "Symbiosis of Mutated Transfiguration (2025) — ett krossande andra album, ännu tyngre och hårdare än debuten. Börja med den explosiva singeln ”Cacophony of Chaos”. Nyckellåtar: Cacophony of Chaos / Born to Decay / Human Plague",
      ],
    },
    s3c07: {
      era: "Spellista",
      title: "Uppvärmningslistan inför moshpiten",
    },
  },

  finale: {
    title: "Uppvärmningslistan inför moshpiten",
    note: "Vi värmde upp öronen – och möttes i moshpiten.",
  },
};
