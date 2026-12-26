/* Lernheft content: shared helpers + A1 topics.
   Sources: typed notes (164112.pdf = "Anuj Sir's Digital Notes"), Language P, Language P-8, HAND WRITTEN NOTES. */
(function () {
  const LH = (window.LH = window.LH || { topics: [], fixes: [] });

  // ---------- helpers ----------
  const GCLASS = { mas: "g-m", m: "g-m", neu: "g-n", n: "g-n", fem: "g-f", f: "g-f", pl: "g-p", plural: "g-p" };
  LH.tbl = function (head, rows, cap) {
    const th = head.map((h) => `<th class="${GCLASS[String(h).toLowerCase().replace(/\.$/, "")] || ""}">${h}</th>`).join("");
    const plain = (s) => String(s).replace(/<[^>]*>/g, "").replace(/"/g, "&quot;");
    // tables with 3+ columns and long cells are shown as stacked cards on phones (class "stack")
    const long = head.length >= 3 && rows.some((r) => r.some((c) => plain(c).length > 22));
    const tr = rows.map((r) => "<tr>" + r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td data-label="${plain(head[i] || "")}">${c}</td>`)).join("") + "</tr>").join("");
    return `<div class="tw"><table${long ? ' class="stack"' : ""}>${cap ? `<caption>${cap}</caption>` : ""}<thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
  };
  LH.ex = function (pairs) {
    return `<ul class="ex">${pairs.map(([de, en]) => `<li><span class="de">${de}</span>${en ? `<span class="en">${en}</span>` : ""}</li>`).join("")}</ul>`;
  };
  LH.M = (q, o, x) => ({ k: "mc", q, o, x });
  LH.F = (q, a, x, cs) => ({ k: "fill", q, a: a.split("|"), x, cs: !!cs });
  LH.g = (art) => ({ der: "g-m", die: "g-f", das: "g-n" }[art] || "g-p");
  LH.shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  LH.pick = (arr, n, not) => LH.shuffle(arr.filter((x) => !not || !not.includes(x))).slice(0, n);

  const { tbl, ex, M, F } = LH;

  // ---------- shared word lists ----------
  // [article, singular, plural, meaning]
  LH.NOUNS = [
    ["der", "Vater", "Väter", "father"], ["die", "Mutter", "Mütter", "mother"], ["der", "Bruder", "Brüder", "brother"],
    ["die", "Schwester", "Schwestern", "sister"], ["die", "Tochter", "Töchter", "daughter"], ["der", "Sohn", "Söhne", "son"],
    ["das", "Kind", "Kinder", "child"], ["der", "Junge", "Jungen", "boy"], ["das", "Mädchen", "Mädchen", "girl"],
    ["die", "Frau", "Frauen", "woman"], ["der", "Mann", "Männer", "man"], ["der", "Freund", "Freunde", "friend"],
    ["die", "Freundin", "Freundinnen", "friend (f)"], ["der", "Lehrer", "Lehrer", "teacher"], ["die", "Lehrerin", "Lehrerinnen", "teacher (f)"],
    ["der", "Student", "Studenten", "student"], ["der", "Arzt", "Ärzte", "doctor"], ["das", "Buch", "Bücher", "book"],
    ["das", "Heft", "Hefte", "notebook"], ["der", "Bleistift", "Bleistifte", "pencil"], ["der", "Kuli", "Kulis", "pen"],
    ["der", "Tisch", "Tische", "table"], ["der", "Stuhl", "Stühle", "chair"], ["das", "Haus", "Häuser", "house"],
    ["das", "Auto", "Autos", "car"], ["die", "Tasche", "Taschen", "bag"], ["das", "Fenster", "Fenster", "window"],
    ["das", "Zimmer", "Zimmer", "room"], ["die", "Wohnung", "Wohnungen", "flat"], ["die", "Schule", "Schulen", "school"],
    ["die", "Stadt", "Städte", "city"], ["der", "Garten", "Gärten", "garden"], ["der", "Apfel", "Äpfel", "apple"],
    ["die", "Banane", "Bananen", "banana"], ["das", "Wort", "Wörter", "word"], ["der", "Satz", "Sätze", "sentence"],
    ["die", "Antwort", "Antworten", "answer"], ["die", "Sprache", "Sprachen", "language"], ["der", "Name", "Namen", "name"],
    ["die", "Adresse", "Adressen", "address"], ["die", "Uhr", "Uhren", "clock, watch"], ["der", "Tag", "Tage", "day"],
    ["die", "Woche", "Wochen", "week"], ["der", "Monat", "Monate", "month"], ["das", "Jahr", "Jahre", "year"],
    ["die", "Stunde", "Stunden", "hour"], ["das", "Bild", "Bilder", "picture"], ["der", "Roman", "Romane", "novel"],
    ["der", "Brief", "Briefe", "letter"], ["das", "Geschenk", "Geschenke", "gift"], ["die", "Lampe", "Lampen", "lamp"],
    ["der", "Computer", "Computer", "computer"], ["das", "Baby", "Babys", "baby"], ["das", "Thema", "Themen", "topic"],
    ["der", "Fehler", "Fehler", "mistake"], ["die", "Hand", "Hände", "hand"], ["der", "Fuß", "Füße", "foot"],
    ["der", "Kopf", "Köpfe", "head"], ["die", "Familie", "Familien", "family"], ["der", "Zug", "Züge", "train"],
    ["der", "Bahnhof", "Bahnhöfe", "railway station"], ["die", "Prüfung", "Prüfungen", "exam"], ["das", "Sofa", "Sofas", "sofa"],
    ["die", "Flasche", "Flaschen", "bottle"], ["der", "Schüler", "Schüler", "pupil"], ["die", "Lektion", "Lektionen", "lesson"],
  ];

  // present tense: verb -> [meaning, ich, du, er/es/sie, wir, ihr, sie/Sie, type]
  LH.CONJ = {
    kommen: ["to come", "komme", "kommst", "kommt", "kommen", "kommt", "kommen", "regular"],
    spielen: ["to play", "spiele", "spielst", "spielt", "spielen", "spielt", "spielen", "regular"],
    wohnen: ["to live", "wohne", "wohnst", "wohnt", "wohnen", "wohnt", "wohnen", "regular"],
    finden: ["to find", "finde", "findest", "findet", "finden", "findet", "finden", "extra -e (stem ends in -d)"],
    arbeiten: ["to work", "arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitet", "arbeiten", "extra -e (stem ends in -t)"],
    antworten: ["to answer", "antworte", "antwortest", "antwortet", "antworten", "antwortet", "antworten", "extra -e (stem ends in -t)"],
    öffnen: ["to open", "öffne", "öffnest", "öffnet", "öffnen", "öffnet", "öffnen", "extra -e (hard to pronounce)"],
    heißen: ["to be called", "heiße", "heißt", "heißt", "heißen", "heißt", "heißen", "du takes only -t (stem ends in ß)"],
    sitzen: ["to sit", "sitze", "sitzt", "sitzt", "sitzen", "sitzt", "sitzen", "du takes only -t (stem ends in z)"],
    helfen: ["to help", "helfe", "hilfst", "hilft", "helfen", "helft", "helfen", "e → i"],
    geben: ["to give", "gebe", "gibst", "gibt", "geben", "gebt", "geben", "e → i"],
    sprechen: ["to speak", "spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen", "e → i"],
    nehmen: ["to take", "nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen", "e → i"],
    essen: ["to eat", "esse", "isst", "isst", "essen", "esst", "essen", "e → i"],
    treffen: ["to meet", "treffe", "triffst", "trifft", "treffen", "trefft", "treffen", "e → i"],
    werfen: ["to throw", "werfe", "wirfst", "wirft", "werfen", "werft", "werfen", "e → i"],
    lesen: ["to read", "lese", "liest", "liest", "lesen", "lest", "lesen", "e → ie"],
    sehen: ["to see", "sehe", "siehst", "sieht", "sehen", "seht", "sehen", "e → ie"],
    fahren: ["to drive, travel", "fahre", "fährst", "fährt", "fahren", "fahrt", "fahren", "a → ä"],
    laufen: ["to run", "laufe", "läufst", "läuft", "laufen", "lauft", "laufen", "a → ä"],
    schlafen: ["to sleep", "schlafe", "schläfst", "schläft", "schlafen", "schlaft", "schlafen", "a → ä"],
    tragen: ["to carry, wear", "trage", "trägst", "trägt", "tragen", "tragt", "tragen", "a → ä"],
    waschen: ["to wash", "wasche", "wäschst", "wäscht", "waschen", "wascht", "waschen", "a → ä"],
    einladen: ["to invite", "lade … ein", "lädst … ein", "lädt … ein", "laden … ein", "ladet … ein", "laden … ein", "a → ä, separable"],
    sein: ["to be", "bin", "bist", "ist", "sind", "seid", "sind", "irregular"],
    haben: ["to have", "habe", "hast", "hat", "haben", "habt", "haben", "irregular"],
    werden: ["to become; will", "werde", "wirst", "wird", "werden", "werdet", "werden", "irregular"],
    wissen: ["to know (a fact)", "weiß", "weißt", "weiß", "wissen", "wisst", "wissen", "irregular"],
    tun: ["to do", "tue", "tust", "tut", "tun", "tut", "tun", "irregular"],
    wollen: ["to want", "will", "willst", "will", "wollen", "wollt", "wollen", "modal"],
    sollen: ["should", "soll", "sollst", "soll", "sollen", "sollt", "sollen", "modal"],
    können: ["can, be able to", "kann", "kannst", "kann", "können", "könnt", "können", "modal"],
    dürfen: ["may, be allowed to", "darf", "darfst", "darf", "dürfen", "dürft", "dürfen", "modal"],
    müssen: ["must, have to", "muss", "musst", "muss", "müssen", "müsst", "müssen", "modal"],
    mögen: ["to like", "mag", "magst", "mag", "mögen", "mögt", "mögen", "modal"],
    möchten: ["would like to", "möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten", "modal"],
  };
  LH.PERSONS = ["ich", "du", "er/es/sie", "wir", "ihr", "sie/Sie"];
  LH.MODALS = ["wollen", "sollen", "können", "dürfen", "müssen", "mögen", "möchten"];

  function conjQs(verbs, idp) {
    const out = [];
    verbs.forEach((v) => {
      const c = LH.CONJ[v];
      const persons = v === "sein" || v === "haben" || v === "werden" ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 4];
      persons.forEach((p) => {
        const ans = c[p + 1];
        const accept = ans.includes("…") ? [ans, ans.replace(" … ", " ")] : [ans];
        out.push({
          id: `${idp}:${v}:${p}`, k: "fill",
          q: `${v} (${c[0]}) → ${LH.PERSONS[p]} ___`,
          a: accept,
          x: `${LH.PERSONS[p]} ${ans}. Pattern: ${c[7]}. Full table: ${c.slice(1, 7).join(", ")}.`,
        });
      });
    });
    return out;
  }

  // perfect/past lists: [infinitive, meaning, Präteritum (er), Perfekt]
  LH.WEAK = [
    ["arbeiten", "to work", "arbeitete", "hat gearbeitet"], ["antworten", "to answer", "antwortete", "hat geantwortet"],
    ["aufmachen", "to open", "machte … auf", "hat aufgemacht"], ["aufräumen", "to tidy up", "räumte … auf", "hat aufgeräumt"],
    ["aufhören", "to stop", "hörte … auf", "hat aufgehört"], ["abholen", "to pick up", "holte … ab", "hat abgeholt"],
    ["aufwachen", "to wake up", "wachte … auf", "ist aufgewacht"], ["besuchen", "to visit", "besuchte", "hat besucht"],
    ["bezahlen", "to pay", "bezahlte", "hat bezahlt"], ["brauchen", "to need", "brauchte", "hat gebraucht"],
    ["bestellen", "to order", "bestellte", "hat bestellt"], ["danken", "to thank", "dankte", "hat gedankt"],
    ["duschen", "to shower", "duschte", "hat geduscht"], ["einkaufen", "to shop", "kaufte … ein", "hat eingekauft"],
    ["erklären", "to explain", "erklärte", "hat erklärt"], ["erzählen", "to tell, narrate", "erzählte", "hat erzählt"],
    ["fragen", "to ask", "fragte", "hat gefragt"], ["fotografieren", "to photograph", "fotografierte", "hat fotografiert"],
    ["frühstücken", "to have breakfast", "frühstückte", "hat gefrühstückt"], ["feiern", "to celebrate", "feierte", "hat gefeiert"],
    ["folgen", "to follow", "folgte", "ist gefolgt"], ["glauben", "to believe", "glaubte", "hat geglaubt"],
    ["heiraten", "to marry", "heiratete", "hat geheiratet"], ["hören", "to hear, listen", "hörte", "hat gehört"],
    ["hoffen", "to hope", "hoffte", "hat gehofft"], ["kaufen", "to buy", "kaufte", "hat gekauft"],
    ["kochen", "to cook", "kochte", "hat gekocht"], ["kosten", "to cost", "kostete", "hat gekostet"],
    ["lachen", "to laugh", "lachte", "hat gelacht"], ["leben", "to live", "lebte", "hat gelebt"],
    ["lernen", "to learn", "lernte", "hat gelernt"], ["legen", "to lay, put", "legte", "hat gelegt"],
    ["machen", "to do, make", "machte", "hat gemacht"], ["öffnen", "to open", "öffnete", "hat geöffnet"],
    ["organisieren", "to organise", "organisierte", "hat organisiert"], ["passieren", "to happen", "passierte", "ist passiert"],
    ["reisen", "to travel", "reiste", "ist gereist"], ["sagen", "to say", "sagte", "hat gesagt"],
    ["suchen", "to look for", "suchte", "hat gesucht"], ["stellen", "to put (upright)", "stellte", "hat gestellt"],
    ["spielen", "to play", "spielte", "hat gespielt"], ["spazieren", "to stroll", "spazierte", "ist spaziert"],
    ["studieren", "to study", "studierte", "hat studiert"], ["tanzen", "to dance", "tanzte", "hat getanzt"],
    ["telefonieren", "to phone", "telefonierte", "hat telefoniert"], ["üben", "to practise", "übte", "hat geübt"],
    ["versuchen", "to try", "versuchte", "hat versucht"], ["verkaufen", "to sell", "verkaufte", "hat verkauft"],
    ["vorstellen", "to introduce", "stellte … vor", "hat vorgestellt"], ["wohnen", "to live", "wohnte", "hat gewohnt"],
    ["warten", "to wait", "wartete", "hat gewartet"], ["wandern", "to hike", "wanderte", "ist gewandert"],
    ["wiederholen", "to repeat", "wiederholte", "hat wiederholt"], ["zahlen", "to pay", "zahlte", "hat gezahlt"],
    ["zeigen", "to show", "zeigte", "hat gezeigt"], ["zumachen", "to close", "machte … zu", "hat zugemacht"],
  ];
  LH.STRONG = [
    ["aussteigen", "to get off", "stieg … aus", "ist ausgestiegen"], ["anrufen", "to call", "rief … an", "hat angerufen"],
    ["ankommen", "to arrive", "kam … an", "ist angekommen"], ["anfangen", "to begin", "fing … an", "hat angefangen"],
    ["abfahren", "to depart", "fuhr … ab", "ist abgefahren"], ["aufstehen", "to get up", "stand … auf", "ist aufgestanden"],
    ["bleiben", "to stay", "blieb", "ist geblieben"], ["beginnen", "to begin", "begann", "hat begonnen"],
    ["bieten", "to offer", "bot", "hat geboten"], ["bringen", "to bring", "brachte", "hat gebracht"],
    ["bekommen", "to get, receive", "bekam", "hat bekommen"], ["denken", "to think", "dachte", "hat gedacht"],
    ["einladen", "to invite", "lud … ein", "hat eingeladen"], ["einsteigen", "to get on", "stieg … ein", "ist eingestiegen"],
    ["essen", "to eat", "aß", "hat gegessen"], ["finden", "to find", "fand", "hat gefunden"],
    ["fliegen", "to fly", "flog", "ist geflogen"], ["fahren", "to drive, travel", "fuhr", "ist gefahren"],
    ["fallen", "to fall", "fiel", "ist gefallen"], ["gewinnen", "to win", "gewann", "hat gewonnen"],
    ["geben", "to give", "gab", "hat gegeben"], ["gehen", "to go", "ging", "ist gegangen"],
    ["helfen", "to help", "half", "hat geholfen"], ["heißen", "to be called", "hieß", "hat geheißen"],
    ["haben", "to have", "hatte", "hat gehabt"], ["kennen", "to know (person, place)", "kannte", "hat gekannt"],
    ["kommen", "to come", "kam", "ist gekommen"], ["lesen", "to read", "las", "hat gelesen"],
    ["laufen", "to run", "lief", "ist gelaufen"], ["liegen", "to lie", "lag", "hat gelegen"],
    ["nehmen", "to take", "nahm", "hat genommen"], ["rufen", "to call", "rief", "hat gerufen"],
    ["sehen", "to see", "sah", "hat gesehen"], ["sprechen", "to speak", "sprach", "hat gesprochen"],
    ["schreiben", "to write", "schrieb", "hat geschrieben"], ["singen", "to sing", "sang", "hat gesungen"],
    ["schlafen", "to sleep", "schlief", "hat geschlafen"], ["sein", "to be", "war", "ist gewesen"],
    ["stehen", "to stand", "stand", "hat gestanden"], ["sitzen", "to sit", "saß", "hat gesessen"],
    ["schwimmen", "to swim", "schwamm", "ist geschwommen"], ["sterben", "to die", "starb", "ist gestorben"],
    ["tun", "to do", "tat", "hat getan"], ["tragen", "to carry, wear", "trug", "hat getragen"],
    ["trinken", "to drink", "trank", "hat getrunken"], ["treffen", "to meet", "traf", "hat getroffen"],
    ["umsteigen", "to change (trains)", "stieg … um", "ist umgestiegen"], ["verstehen", "to understand", "verstand", "hat verstanden"],
    ["vergessen", "to forget", "vergaß", "hat vergessen"], ["werfen", "to throw", "warf", "hat geworfen"],
    ["waschen", "to wash", "wusch", "hat gewaschen"], ["wissen", "to know (a fact)", "wusste", "hat gewusst"],
    ["werden", "to become", "wurde", "ist geworden"],
  ];

  function wrongPart(p) {
    if (/en$/.test(p)) return p.replace(/en$/, "t");
    if (/et$/.test(p)) return p.replace(/et$/, "en");
    if (/t$/.test(p)) return p.replace(/t$/, "en");
    return p + "t";
  }
  function perfectQs(list, idp) {
    return list.map(([inf, mean, , perf]) => {
      const [aux, part] = perf.split(" ");
      const other = aux === "hat" ? "ist" : "hat";
      return {
        id: `${idp}:${inf}`, k: "mc",
        q: `Perfekt of ${inf} (${mean}) — er …`,
        o: [perf, `${other} ${part}`, `${aux} ${wrongPart(part)}`],
        x: `er ${perf}. ${aux === "ist" ? "sein, because it's a movement / change-of-state verb (or bleiben, sein, werden, passieren)." : "haben (99% of verbs)."}`,
      };
    });
  }
  LH.perfectQs = perfectQs;

  // ---------- A1 TOPICS ----------
  const T = (t) => LH.topics.push(Object.assign({ level: "A1" }, t));

  T({
    id: "a1-sounds", title: "Alphabet & sounds", de: "Das Alphabet", src: "Language P p. 2–4",
    summary: "30 letters, the umlauts and the sounds that differ from English.",
    sections: [
      { h: "30 letters", p: "The 26 English letters plus <b>ä, ö, ü</b> (umlauts) and <b>ß</b> (Eszett, said “es-tset”). The two dots are called an <i>Umlaut</i>." },
      { h: "Letter names", p: tbl(["Letter", "Said like"], [["a", "aa"], ["b", "bay"], ["c", "tsay"], ["d", "day"], ["e", "ay"], ["g", "gay"], ["h", "haa"], ["i", "ee"], ["j", "yot"], ["k", "kaa"], ["q", "koo"], ["r", "er"], ["v", "fow"], ["w", "vay"], ["x", "iks"], ["y", "üpsilon"], ["z", "tset"]]) },
      { h: "Sounds inside words", p: tbl(["Spelling", "Sound", "Example"], [["ei", "“eye”", "mein, drei, Zeit"], ["ie", "“ee”", "die, Liebe, sieben"], ["v", "f", "Vater, vier"], ["w", "v", "Wasser, wohnen"], ["z", "ts", "Zeit, zehn"], ["j", "y", "ja, Junge"], ["ß", "ss", "heißen, weiß"], ["ch", "kh after a/o/u; soft “sh” after e/i", "Buch / ich"], ["-ig", "like “ich”", "zwanzig, Honig"], ["ä", "like e in “bed”", "Männer"], ["ö", "say “e” with rounded lips", "schön"], ["ü", "say “ee” with rounded lips", "für, Tür"]]) },
    ],
    cards: [["ei (mein)", "sounds like English “eye”"], ["ie (die)", "sounds like English “ee”"], ["v (Vater)", "sounds like f"], ["w (Wasser)", "sounds like v"], ["z (Zeit)", "sounds like ts"], ["j (ja)", "sounds like y"], ["ß", "Eszett — sounds like ss"]],
    qs: [
      M("Which letter is called “Eszett”?", ["ß", "ä", "z"], "ß is the Eszett and sounds like ss."),
      M("How is “ei” in mein pronounced?", ["like English “eye”", "like English “ee”", "like “ay” in day"], "ei = “eye”: mein, drei, Zeit."),
      M("How is “ie” in die pronounced?", ["like English “ee”", "like English “eye”", "as two separate vowels"], "ie = “ee”: die, Liebe, sieben."),
      M("The w in Wasser sounds like English …", ["v", "w", "f"], "German w = English v."),
      M("The v in Vater usually sounds like English …", ["f", "v", "w"], "German v = English f (Vater, vier)."),
      M("The z in Zeit sounds like …", ["ts", "z", "s"], "German z = ts."),
      M("How many letters does German have, counting ä, ö, ü and ß?", ["30", "26", "28"], "26 + ä, ö, ü, ß = 30."),
      M("The j in ja sounds like English …", ["y", "j (as in jam)", "h"], "German j = English y."),
    ],
  });

  T({
    id: "a1-articles", title: "Articles", de: "Artikel", src: "Typed notes p. 2, 6 · Language P p. 5–8",
    summary: "der / ein / kein / dieser in all four cases.",
    sections: [
      { h: "GNP", p: "Every noun has a <b>Gender</b> (masculine <span class='chip g-m'>der</span>, neuter <span class='chip g-n'>das</span>, feminine <span class='chip g-f'>die</span>), a <b>Number</b> (singular or plural <span class='chip g-p'>die</span>) and a <b>Person</b>. Every noun is 3rd person, so a singular noun conjugates like er/es/sie and a plural noun like sie." },
      { h: "Three kinds of article", p: "<b>Bestimmt</b> (definite, “the”) · <b>Unbestimmt</b> (indefinite, “a/an” = literally “one”, so it has <b>no plural</b>) · <b>Negativ</b> (kein = “no / not a”). In the notes, r = der, s = das, e = die." },
      { h: "Bestimmter Artikel (the)", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "der", "das", "die", "die"], ["Akk", "den", "das", "die", "die"], ["Dat", "dem", "dem", "der", "den + -n"], ["Gen", "des + -s/-es", "des + -s/-es", "der", "der"]]) },
      { h: "Unbestimmter Artikel (a / an)", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "ein", "ein", "eine", "—"], ["Akk", "einen", "ein", "eine", "—"], ["Dat", "einem", "einem", "einer", "—"], ["Gen", "eines", "eines", "einer", "—"]]) },
      { h: "Negativer Artikel (no / not a)", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "kein", "kein", "keine", "keine"], ["Akk", "keinen", "kein", "keine", "keine"], ["Dat", "keinem", "keinem", "keiner", "keinen + -n"], ["Gen", "keines", "keines", "keiner", "keiner"]]) },
      { h: "Demonstrativ (this / these)", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "dieser", "dieses", "diese", "diese"], ["Akk", "diesen", "dieses", "diese", "diese"], ["Dat", "diesem", "diesem", "dieser", "diesen + -n"], ["Gen", "dieses", "dieses", "dieser", "dieser"]]) + "Without a noun, use <b>das</b>: <i>Was ist das? Das ist ein Auto.</i>" },
      { h: "Shortcut", p: "Only masculine changes from Nom to Akk (der → den, ein → einen). Neuter and feminine look the same in Nom and Akk." },
    ],
    cards: [["the — Nom (m / n / f / pl)", "der · das · die · die"], ["the — Akk", "den · das · die · die"], ["the — Dat", "dem · dem · der · den (+n)"], ["the — Gen", "des · des · der · der"], ["a — Nom", "ein · ein · eine · —"], ["a — Akk", "einen · ein · eine · —"], ["a — Dat", "einem · einem · einer · —"], ["no — Akk", "keinen · kein · keine · keine"]],
    qs: [
      F("Ich habe ___ Bruder. (a)", "einen", "Bruder is masculine; haben takes Akkusativ, so ein → einen."),
      F("Das ist ___ Auto. (a)", "ein", "Auto is neuter; Nominativ neuter is ein."),
      F("Ich habe ___ Zeit. (no)", "keine", "Zeit is feminine, so kein → keine."),
      F("Wir haben ___ Kinder. (no)", "keine", "Plural → keine. (ein has no plural, kein does.)"),
      F("___ Mann fragt den Arzt. (the)", "Der", "The subject is Nominativ; Mann is masculine → der."),
      F("Der Arzt antwortet ___ Mann. (the)", "dem", "antworten takes Dativ; masculine Dativ → dem."),
      F("Ich helfe ___ Frau. (the)", "der", "helfen takes Dativ; feminine Dativ → der."),
      F("Ich kaufe ___ Tasche. (this)", "diese", "Tasche is feminine; Akkusativ feminine → diese."),
      F("Wir benutzen ___ Bleistift. (this)", "diesen", "Bleistift is masculine; Akkusativ → diesen."),
      F("Ich spiele mit ___ Kindern. (the)", "den", "mit takes Dativ; plural Dativ → den + -n on the noun."),
      M("Which article has no plural form?", ["ein", "der", "kein"], "ein means “one”, so it can't be plural. Use the noun alone or keine."),
      M("Dativ plural of die Kinder:", ["den Kindern", "die Kindern", "den Kinder"], "Dativ plural = den + -n on the noun."),
      M("Genitiv of der Vater:", ["des Vaters", "dem Vater", "der Vaters"], "Masculine Genitiv: des + -s (two or more syllables) or -es (one syllable)."),
      M("In which gender does the article change between Nom and Akk?", ["masculine only", "feminine only", "all genders"], "der → den, ein → einen. das/die stay the same."),
      M("kein is used to negate …", ["a noun (no / not a)", "a verb", "a whole sentence"], "kein negates only nouns; nicht negates everything else."),
    ],
  });

  T({
    id: "a1-gender", title: "Gender & plural", de: "Genus und Plural", src: "Typed notes p. 81–84",
    summary: "Rules that predict der/die/das, and the 11 plural patterns.",
    sections: [
      { h: "Three ways to know the gender", p: "About 40% you already know from meaning (der Vater, die Mutter). Another 40–45% follow the rules below. The rest you learn with the noun, so always learn nouns <b>with</b> their article." },
      { h: "Masculine — der", p: "<b>Always:</b> times of day (except <i>die Nacht</i>), days, months, seasons, compass points · nouns ending <b>-ig, -ling, -ant, -us</b> (der Honig, der Feigling, der Diamant, der Zirkus) · car brands (der Porsche).<br><b>Mostly:</b> -el, -er, -or, -en (der Garten, der Computer, der Motor) · weather (der Regen, der Schnee)." },
      { h: "Feminine — die", p: "<b>Always:</b> <b>-ung, -heit, -keit, -schaft, -tät, -ion, -ik, -ei, -ie, -enz, -anz, -ur</b> (die Wohnung, die Freiheit, die Kultur) · most fruits (except <i>der Apfel, der Pfirsich</i>).<br><b>Mostly:</b> nouns ending in -e (die Flasche, die Adresse) · most German rivers (die Donau; but der Rhein)." },
      { h: "Neuter — das", p: "Verbs used as nouns (das Lesen, das Rauchen) · babies and young (das Baby, das Kind) · <b>-chen, -lein, -zeug, -ment, -um</b> (das Mädchen, das Flugzeug, das Museum) · most metals (das Gold)." },
      { h: "Plural: 11 patterns", p: tbl(["Pattern", "Singular", "Plural"], [["no change", "der Lehrer", "die Lehrer"], ["umlaut only", "der Bruder", "die Brüder"], ["-e", "das Heft", "die Hefte"], ["umlaut + -e", "der Satz", "die Sätze"], ["-er", "das Kind", "die Kinder"], ["umlaut + -er", "das Buch", "die Bücher"], ["-n", "der Name", "die Namen"], ["-en", "die Antwort", "die Antworten"], ["-nen", "die Lehrerin", "die Lehrerinnen"], ["-s", "das Auto", "die Autos"], ["irregular", "das Thema", "die Themen"]]) + "The plural article is always <span class='chip g-p'>die</span>." },
      { h: "Compound nouns (Komposita)", p: "The <b>last</b> word decides the gender: der Kaffee + das Haus = <b>das</b> Kaffeehaus; die Sprache + der Kurs = <b>der</b> Sprachkurs." },
    ],
    gen: () => {
      const out = [];
      LH.NOUNS.forEach(([art, sg, pl, en]) => {
        out.push({ id: `gender:${sg}`, k: "mc", q: `___ ${sg} (${en})`, o: [art, ...["der", "die", "das"].filter((a) => a !== art)], x: `${art} ${sg} — plural: die ${pl}.`, gender: true });
      });
      LH.NOUNS.filter((n) => n[1] !== n[2]).forEach(([art, sg, pl, en]) => {
        out.push({ id: `plural:${sg}`, k: "fill", q: `Plural of ${art} ${sg} (${en}): die ___`, a: [pl, "die " + pl], x: `${art} ${sg} → die ${pl}.` });
      });
      return out;
    },
    cardsGen: () => LH.NOUNS.map(([art, sg, pl, en]) => [`${en}`, `<span class="${LH.g(art)}">${art}</span> ${sg} · die ${pl}`]),
    qs: [
      M("Which ending is always feminine?", ["-ung", "-chen", "-ling"], "-ung is always feminine (die Wohnung). -chen is neuter, -ling masculine."),
      M("Days, months and seasons are …", ["masculine (der)", "feminine (die)", "neuter (das)"], "der Montag, der Januar, der Sommer."),
      M("Nouns ending in -chen and -lein are …", ["neuter (das)", "masculine", "feminine"], "das Mädchen, das Fräulein."),
      M("A verb used as a noun (Lesen, Rauchen) is …", ["neuter", "masculine", "feminine"], "das Lesen, das Rauchen."),
      M("Which time of day is the exception?", ["die Nacht", "der Abend", "der Morgen"], "All times of day are masculine except die Nacht."),
      M("Most fruits are feminine. Which is an exception?", ["der Apfel", "die Banane", "die Orange"], "der Apfel and der Pfirsich are masculine."),
      M("Nouns ending in -ig, -ling, -ant, -us are …", ["masculine", "feminine", "neuter"], "der Honig, der Feigling, der Diamant, der Zirkus."),
      M("Nouns ending in -heit, -keit, -schaft are …", ["feminine", "masculine", "neuter"], "die Freiheit, die Möglichkeit, die Freundschaft."),
      M("What gender is a compound noun?", ["The gender of the last word", "The gender of the first word", "Always neuter"], "die Arbeit + die Zeit = die Arbeitszeit; die Familie + der Name = der Familienname."),
      M("Plural of die Lehrerin:", ["die Lehrerinnen", "die Lehrerinen", "die Lehrerin"], "-in → -innen (double n)."),
    ],
  });

  T({
    id: "a1-pronouns", title: "Personal pronouns", de: "Personalpronomen", src: "Typed notes p. 3, 88–91 · Language P p. 10–12, 62–67",
    summary: "ich/mich/mir, things as er/es/sie, and telling sie, Sie and ihr apart.",
    sections: [
      { h: "The table", p: tbl(["Nom", "Akk", "Dat", "English"], [["ich", "mich", "mir", "I / me"], ["du", "dich", "dir", "you (informal)"], ["er", "ihn", "ihm", "he / him"], ["es", "es", "ihm", "it"], ["sie", "sie", "ihr", "she / her"], ["wir", "uns", "uns", "we / us"], ["ihr", "euch", "euch", "you all (informal)"], ["sie", "sie", "ihnen", "they / them"], ["Sie", "Sie", "Ihnen", "you (formal, sing. & pl.)"]]) },
      { h: "Things take the noun's gender", p: "A noun is replaced by the pronoun of its <b>grammatical</b> gender, not by “it”." + tbl(["", "der Kuli", "das Buch", "die Tasche", "pl"], [["Nom", "er", "es", "sie", "sie"], ["Akk", "ihn", "es", "sie", "sie"], ["Dat", "ihm", "ihm", "ihr", "ihnen"]]) + ex([["Der Kuli ist blau. <b>Er</b> ist neu. Ich kaufe <b>ihn</b>.", "The pen is blue. It is new. I buy it."], ["Die Tasche ist schön. <b>Sie</b> ist teuer. Sie will <b>sie</b> kaufen.", "The bag is beautiful. It is expensive. She wants to buy it."]]) },
      { h: "The 10 meanings of sie / Sie — the 4 C's", p: "Use <b>Capital</b>, <b>Conjugation</b>, <b>Context</b> and <b>Case</b>." + ex([["Wo wohnen <b>Sie</b>?", "you (formal) — capital, mid-sentence"], ["Ich frage <b>Sie</b>.", "you (formal), object"], ["Wo wohnen <b>sie</b>?", "they — verb ends in -en"], ["Wo wohnt <b>sie</b>?", "she — verb ends in -t"], ["Ist <b>sie</b> teuer? (die Tasche)", "it"], ["<b>Sie</b> fragt mich.", "she — capital only because it's first; -t ending"], ["<b>Sie</b> fragen mich.", "you (formal) or they — context decides"]]) },
      { h: "The meanings of ihr / Ihr", p: ex([["Wo wohnt <b>ihr</b>?", "you all — no noun, subject"], ["Er hilft <b>ihr</b>.", "her — Dativ object"], ["Wo wohnt <b>ihr</b> Bruder?", "her / their — with a noun = possessive"], ["Wo ist <b>Ihr</b> Haus?", "your (formal) — capital"]]) },
    ],
    cards: [["I / me / to me", "ich · mich · mir"], ["you (du)", "du · dich · dir"], ["he / him / to him", "er · ihn · ihm"], ["she / her / to her", "sie · sie · ihr"], ["we / us / to us", "wir · uns · uns"], ["you all (ihr)", "ihr · euch · euch"], ["they / them / to them", "sie · sie · ihnen"], ["you formal", "Sie · Sie · Ihnen"]],
    qs: [
      F("Der Kuli ist blau. ___ ist neu.", "Er", "Kuli is masculine (der), so it becomes er — even though English says “it”.", true),
      F("Die Tasche ist schön. Ich kaufe ___.", "sie", "Tasche is feminine; Akkusativ → sie."),
      F("Das Buch ist interessant. Ich lese ___.", "es", "Buch is neuter → es."),
      F("Der Stuhl ist schön. Willst du ___ kaufen?", "ihn", "Stuhl is masculine; kaufen takes Akkusativ → ihn."),
      F("Ich helfe ___. (him)", "ihm", "helfen takes Dativ: er → ihm."),
      F("Ich frage ___. (him)", "ihn", "fragen takes Akkusativ: er → ihn."),
      F("Er hilft ___. (me)", "mir", "helfen + Dativ: ich → mir."),
      F("Sie fragt ___. (me)", "mich", "fragen + Akkusativ: ich → mich."),
      F("Wir danken ___. (you, formal)", "Ihnen", "danken takes Dativ; formal you in Dativ = Ihnen (capital).", true),
      F("Ich besuche ___. (you all, informal)", "euch", "besuchen + Akk: ihr → euch."),
      F("Das Kind spielt mit ___. (her)", "ihr", "mit takes Dativ: sie → ihr."),
      F("Ich schreibe mit ___. (it — der Kuli)", "ihm", "Kuli is masculine; mit + Dativ → ihm."),
      F("Wir helfen ___. (them)", "ihnen", "helfen + Dativ: sie (they) → ihnen.", true),
      M("“Wo wohnen sie?” — sie means …", ["they", "she", "you (formal)"], "Small s and the verb ending -en → they."),
      M("“Wo wohnt sie?” — sie means …", ["she", "they", "you (formal)"], "The -t ending (wohnt) shows she."),
      M("“Ich frage Sie.” — Sie means …", ["you (formal)", "she", "they"], "Capital S in the middle of a sentence = formal you."),
      M("“Sie fragt mich.” — Sie means …", ["she", "you (formal)", "they"], "Capital only because it's the first word; fragt (-t) shows she."),
      M("“Wo wohnt ihr?” — ihr means …", ["you all (informal)", "her", "their"], "No noun after it and it's the subject → you all."),
      M("“Er hilft ihr.” — ihr means …", ["her", "you all", "their"], "Dativ object of helfen → her."),
      M("“Wo ist Ihr Haus?” — Ihr means …", ["your (formal)", "her", "you all"], "Capital Ihr + noun = your (formal)."),
      M("The 4 C's for sie/Sie are …", ["Capital, Conjugation, Context, Case", "Case, Clause, Comma, Capital", "Capital, Colour, Context, Count"], "Capital – Conjugation – Context – Case."),
    ],
  });

  T({
    id: "a1-possessive", title: "Possessive pronouns", de: "Possessivpronomen", src: "Typed notes p. 3–6 · Language P p. 13–18",
    summary: "mein, dein, sein, ihr, unser, euer, Ihr — with ein-endings.",
    sections: [
      { h: "Who owns it", p: tbl(["Person", "mas / neu", "fem / pl", "English"], [["ich", "mein", "meine", "my"], ["du", "dein", "deine", "your (inf.)"], ["er / es", "sein", "seine", "his / its"], ["sie", "ihr", "ihre", "her"], ["wir", "unser", "unsere", "our"], ["ihr", "euer", "eure", "your (pl. inf.)"], ["sie", "ihr", "ihre", "their"], ["Sie", "Ihr", "Ihre", "your (formal)"]]) + "Note: <b>euer</b> loses its e when an ending is added: eure, euren, eurem." },
      { h: "Endings = ein / kein endings", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "mein", "mein", "meine", "meine"], ["Akk", "meinen", "mein", "meine", "meine"], ["Dat", "meinem", "meinem", "meiner", "meinen + -n"], ["Gen", "meines", "meines", "meiner", "meiner"]]) },
      { h: "Examples", p: ex([["mein Bruder · mein Auto · meine Schwester · meine Bücher", "my brother / car / sister / books"], ["Ich rufe <b>meine</b> Mutter an.", "I call my mother."], ["Er wohnt mit <b>seinem</b> Onkel.", "He lives with his uncle."], ["Wo wohnt <b>ihr</b> Bruder?", "Where does her / their brother live?"]]) },
    ],
    cards: [["my (m / f)", "mein · meine"], ["your, du (m / f)", "dein · deine"], ["his (m / f)", "sein · seine"], ["her / their (m / f)", "ihr · ihre"], ["our (m / f)", "unser · unsere"], ["your, ihr (m / f)", "euer · eure"], ["your, Sie (m / f)", "Ihr · Ihre"]],
    qs: [
      F("Das ist ___ Bruder. (my)", "mein", "Bruder is masculine, Nominativ → mein (no ending)."),
      F("Das ist ___ Schwester. (my)", "meine", "Feminine → meine."),
      F("Ich besuche ___ Vater. (my)", "meinen", "besuchen + Akk, masculine → meinen."),
      F("Er hilft ___ Mutter. (his)", "seiner", "helfen + Dativ, feminine → seiner."),
      F("Sie antwortet ___ Vater. (her)", "ihrem", "antworten + Dativ, masculine → ihrem."),
      F("Wo ist ___ Haus? (our)", "unser", "Haus is neuter, Nominativ → unser."),
      F("Ist das ___ Auto? (your — ihr)", "euer", "Neuter Nominativ, no ending → euer."),
      F("Das sind ___ Bücher. (your — ihr)", "eure", "euer + e → eure (the middle e drops)."),
      F("Wie ist ___ Name? (your, formal)", "Ihr", "Formal your = Ihr, with a capital I.", true),
      F("Ich rufe ___ Mutter an. (my)", "meine", "anrufen + Akk, feminine → meine."),
      F("Er wohnt mit ___ Onkel. (his)", "seinem", "mit + Dativ, masculine → seinem."),
      F("Die Kinder spielen mit ___ Eltern. (their)", "ihren", "mit + Dativ plural → ihren."),
      M("Possessive endings follow the pattern of …", ["ein / kein", "der / die / das", "adjectives"], "mein, dein … take exactly the ein/kein endings (and kein's plural)."),
      M("“his car” =", ["sein Auto", "seine Auto", "ihr Auto"], "Auto is neuter → sein."),
    ],
  });

  T({
    id: "a1-present", title: "Present tense", de: "Konjugation (Präsens)", src: "Typed notes p. 7–13 · Language P p. 22–34",
    summary: "Endings e-st-t-en-t-en, the extra -e, and vowel-change verbs.",
    sections: [
      { h: "How to conjugate", p: "Remove <b>-en</b> from the infinitive (komm|en) and add the ending:" + tbl(["Person", "Ending", "kommen"], [["ich", "-e", "komme"], ["du", "-st", "kommst"], ["er / es / sie", "-t", "kommt"], ["wir", "-en", "kommen"], ["ihr", "-t", "kommt"], ["sie / Sie", "-en", "kommen"]]) + "Mnemonic from class: <b>e – st – t – en – t – en</b>." },
      { h: "Two spelling rules", p: "1. Stem ends in <b>-d / -t</b> (or is hard to say): add an extra <b>-e</b> for du, er, ihr → du find<b>e</b>st, er arbeit<b>e</b>t, ihr öffn<b>e</b>t.<br>2. Stem ends in <b>-s, -ss, -ß, -z</b>: du takes only <b>-t</b> → du heißt, du sitzt, du isst." },
      { h: "Four groups", p: "1. Regular · 2. <b>e → i / ie</b> (helfen → hilfst, lesen → liest) · 3. <b>a → ä</b> (fahren → fährst) · 4. Irregular (sein, haben, werden, wissen).<br>Changes in groups 2 and 3 happen <b>only with du and er/es/sie</b>. The plural never changes." },
      { h: "Irregular core verbs", p: tbl(["", "sein", "haben", "werden", "wissen"], [["ich", "bin", "habe", "werde", "weiß"], ["du", "bist", "hast", "wirst", "weißt"], ["er/es/sie", "ist", "hat", "wird", "weiß"], ["wir", "sind", "haben", "werden", "wissen"], ["ihr", "seid", "habt", "werdet", "wisst"], ["sie/Sie", "sind", "haben", "werden", "wissen"]]) },
      { h: "One German present = three English tenses", p: ex([["Ich lese ein Buch.", "I read / I am reading / I will read a book."]]) + "is / am / are are <b>never</b> translated as helping verbs." },
    ],
    gen: () => conjQs(["kommen", "spielen", "wohnen", "finden", "arbeiten", "antworten", "öffnen", "heißen", "sitzen", "helfen", "geben", "sprechen", "nehmen", "essen", "treffen", "werfen", "lesen", "sehen", "fahren", "laufen", "schlafen", "tragen", "waschen", "einladen", "sein", "haben", "werden", "wissen"], "conj"),
    cardsGen: () => ["helfen", "geben", "sprechen", "nehmen", "essen", "lesen", "sehen", "fahren", "laufen", "schlafen", "tragen", "sein", "haben", "werden", "wissen", "finden", "arbeiten", "heißen"].map((v) => [`${v} — ${LH.CONJ[v][0]}`, LH.CONJ[v].slice(1, 7).map((f, i) => `${LH.PERSONS[i]} <b>${f}</b>`).join("<br>")]),
    qs: [
      M("Why “du findest”, not “du findst”?", ["The stem ends in -d, so add an extra -e", "finden is irregular", "du always takes -est"], "Stems ending in -d/-t get an extra -e with du, er and ihr."),
      M("Why “du heißt”, not “du heißst”?", ["The stem ends in ß, so du takes only -t", "heißen is a modal verb", "It's a spelling exception"], "After -s, -ss, -ß, -z, du takes only -t."),
      M("Vowel changes (e → i, a → ä) happen with …", ["du and er/es/sie only", "all singular persons", "wir and sie"], "Only du and er/es/sie. The plural never changes."),
      M("Which verb follows no rule at all?", ["sein", "haben", "kommen"], "sein is a complete exception: bin, bist, ist, sind, seid, sind."),
      M("A singular noun subject (der Mann) conjugates like …", ["er/es/sie", "sie (they)", "ich"], "Every noun is 3rd person: der Mann kommt, die Männer kommen."),
      M("“I am reading a book.”", ["Ich lese ein Buch.", "Ich bin lese ein Buch.", "Ich bin lesen ein Buch."], "am/is/are are never translated as helping verbs."),
      F("Er ___ in Berlin. (wohnen)", "wohnt", "er → -t."),
      F("Sie ___ Deutsch. (sprechen, she)", "spricht", "e → i with er/es/sie."),
      F("Der Zug ___ um 4 Uhr. (fahren)", "fährt", "a → ä with er/es/sie."),
      F("Was ___ du? (lesen)", "liest", "e → ie, and the stem ends in s so du takes only -t."),
    ],
  });

  T({
    id: "a1-modal", title: "Modal verbs", de: "Modalverben", src: "Typed notes p. 9, 13 · Language P p. 35–40",
    summary: "wollen, sollen, können, dürfen, müssen, mögen, möchten.",
    sections: [
      { h: "The seven modals (W S K D M M M)", p: tbl(["Verb", "Meaning"], [["wollen", "to want"], ["sollen", "should"], ["können", "can, be able to"], ["dürfen", "may, be allowed to"], ["müssen", "must, have to"], ["mögen", "to like"], ["möchten", "would like to"]]) },
      { h: "Sentence rule", p: "Modal verb in <b>2nd position</b>, conjugated. Main verb at the <b>end</b>, in the infinitive (not conjugated)." + ex([["Er <b>kann</b> Deutsch <b>sprechen</b>.", "He can speak German."], ["Du <b>musst</b> morgen <b>kommen</b>.", "You must come tomorrow."], ["Sie <b>will</b> ihre Mutter <b>anrufen</b>.", "She wants to call her mother."], ["Ich <b>möchte</b> Tee <b>trinken</b>.", "I would like to drink tea."]]) },
      { h: "Conjugation pattern", p: tbl(["", "wollen", "können", "dürfen", "müssen", "mögen", "möchten"], [["ich", "will", "kann", "darf", "muss", "mag", "möchte"], ["du", "willst", "kannst", "darfst", "musst", "magst", "möchtest"], ["er/es/sie", "will", "kann", "darf", "muss", "mag", "möchte"], ["wir", "wollen", "können", "dürfen", "müssen", "mögen", "möchten"], ["ihr", "wollt", "könnt", "dürft", "müsst", "mögt", "möchtet"], ["sie/Sie", "wollen", "können", "dürfen", "müssen", "mögen", "möchten"]]) + "ich and er/es/sie are identical, with no ending. du = ich-form + st." },
      { h: "False friend: will", p: "German <b>will</b> = wants (wollen). English future “will” = <b>werden</b>." + ex([["Ich will ein Auto kaufen.", "I want to buy a car."], ["Ich werde ein Auto kaufen.", "I will buy a car."]]) },
    ],
    gen: () => conjQs(LH.MODALS, "modal"),
    cards: [["wollen", "to want — ich will"], ["sollen", "should — ich soll"], ["können", "can — ich kann"], ["dürfen", "may, be allowed — ich darf"], ["müssen", "must — ich muss"], ["mögen", "to like — ich mag"], ["möchten", "would like — ich möchte"]],
    qs: [
      F("Er ___ Deutsch sprechen. (can)", "kann", "können → er kann."),
      F("Du ___ morgen kommen. (must)", "musst", "müssen → du musst."),
      F("Sie ___ ihre Mutter anrufen. (wants)", "will", "wollen → sie will."),
      F("Ich ___ Tee trinken. (would like)", "möchte", "möchten → ich möchte."),
      F("Ich ___ nicht allein gehen. (am allowed)", "darf", "dürfen → ich darf."),
      F("Ihr ___ hier nicht rauchen. (may)", "dürft", "dürfen → ihr dürft."),
      F("Wir ___ ein Auto kaufen. (should)", "sollen", "sollen → wir sollen."),
      F("___ du Englisch sprechen? (can)", "Kannst", "Question: modal first, conjugated."),
      M("Correct word order:", ["Er kann Deutsch sprechen.", "Er kann sprechen Deutsch.", "Er kann Deutsch spricht."], "Modal 2nd, infinitive at the end."),
      M("“Ich will ein Auto kaufen” means …", ["I want to buy a car", "I will buy a car", "I would buy a car"], "will = wants. For the future use werden."),
      M("“I will buy a car” (future):", ["Ich werde ein Auto kaufen.", "Ich will ein Auto kaufen.", "Ich wird ein Auto kaufen."], "Future = werden + infinitive."),
      M("Which persons share the same modal form?", ["ich and er/es/sie", "du and ihr", "wir and ihr"], "ich kann / er kann."),
      M("“Ich kann Deutsch.” means …", ["I know German", "I can German", "I want German"], "können without a second verb, with a language or subject, means “know”."),
    ],
  });

  T({
    id: "a1-separable", title: "Separable verbs", de: "Trennbare Verben", src: "Typed notes p. 8–9 · Language P p. 41–49",
    summary: "anrufen, einladen, double-infinitive verbs, and kennen / wissen / können.",
    sections: [
      { h: "Rules", p: "1. The 2nd part is conjugated and goes to position 2; the prefix goes to the <b>end</b>: Ich <b>rufe</b> meine Mutter <b>an</b>.<br>2. With a modal verb, the separable verb goes to the end as <b>one word</b>, unconjugated: Ich will meine Mutter <b>anrufen</b>.<br>3. It separates even with nothing in between: Ich <b>rufe an</b>.<br>4. With weil, dass, wenn … (verb to the end) it becomes one conjugated word: …, weil ich mein Zimmer <b>aufräume</b>.<br>5. In a yes/no question the verb comes first, the prefix still at the end: <b>Rufst</b> du deinen Freund <b>an</b>?" },
      { h: "Prefixes", p: tbl(["Separable", "Not separable"], [["ab, an, auf, aus, bei, ein, los, mit, nach, um, vor, vorbei, weg, zu, zurück, zusammen", "be-, emp-, ent-, er-, ge-, miss-, ver-, zer-"]]) + "anrufen (call), ankommen (arrive), abfahren (depart), einladen (invite), aufstehen (get up), einkaufen (shop)." },
      { h: "Double-infinitive verbs", p: "spazieren gehen, schlafen gehen, einkaufen gehen, kennen lernen. Same rules as separable verbs." + ex([["Ich gehe um 11 Uhr <b>schlafen</b>.", "I go to sleep at 11."], ["Ich muss um 10 Uhr <b>schlafen gehen</b>.", "I must go to sleep at 10."], ["Sie geht jede Woche <b>einkaufen</b>.", "She goes shopping every week."]]) },
      { h: "Three ways to know", p: tbl(["Verb", "Used for"], [["kennen", "a person, place or thing"], ["wissen", "a fact or situation"], ["können", "a subject or language"]]) + ex([["Ich <b>kenne</b> das Kind.", "I know the child."], ["Ich <b>weiß</b> das.", "I know that."], ["Ich <b>kann</b> Deutsch.", "I know German."]]) + "<b>weiß</b> also means white: Das Auto ist weiß." },
    ],
    cards: [["anrufen", "to call — Ich rufe dich an."], ["ankommen", "to arrive — Der Zug kommt an."], ["abfahren", "to depart — Der Bus fährt ab."], ["einladen", "to invite — Er lädt mich ein."], ["aufstehen", "to get up — Ich stehe um 7 auf."], ["aufräumen", "to tidy — Ich räume auf."], ["einkaufen gehen", "to go shopping"], ["kennen / wissen / können", "person-place / fact / language-subject"]],
    qs: [
      M("“I call my mother.”", ["Ich rufe meine Mutter an.", "Ich anrufe meine Mutter.", "Ich rufe an meine Mutter."], "Prefix an goes to the end."),
      M("“I want to call my mother.”", ["Ich will meine Mutter anrufen.", "Ich will meine Mutter rufen an.", "Ich will anrufen meine Mutter."], "With a modal, the separable verb stays together at the end."),
      M("“I have no time because I'm tidying my room.”", ["Ich habe keine Zeit, weil ich mein Zimmer aufräume.", "Ich habe keine Zeit, weil ich räume mein Zimmer auf.", "Ich habe keine Zeit, weil ich mein Zimmer räume auf."], "After weil the verb goes to the end as one word."),
      M("“Are you calling your friend?”", ["Rufst du deinen Freund an?", "Anrufst du deinen Freund?", "Rufst an du deinen Freund?"], "Verb first, prefix at the end."),
      M("Which prefix is NOT separable?", ["ver-", "an-", "auf-"], "be-, emp-, ent-, er-, ge-, miss-, ver-, zer- never separate."),
      M("Which verb is separable?", ["einladen", "verstehen", "bekommen"], "ein- is separable: Er lädt mich ein."),
      M("“I go to sleep at 11.”", ["Ich gehe um 11 Uhr schlafen.", "Ich schlafe um 11 Uhr gehen.", "Ich gehe schlafen um 11 Uhr."], "gehen is conjugated in position 2; schlafen goes to the end."),
      M("“I must go to sleep at 10.”", ["Ich muss um 10 Uhr schlafen gehen.", "Ich muss um 10 Uhr gehe schlafen.", "Ich muss schlafen um 10 Uhr gehen."], "Modal 2nd; both infinitives at the end."),
      M("“I know the child.”", ["Ich kenne das Kind.", "Ich weiß das Kind.", "Ich kann das Kind."], "kennen for people, places and things."),
      M("“I know where he lives.”", ["Ich weiß, wo er wohnt.", "Ich kenne, wo er wohnt.", "Ich kann, wo er wohnt."], "wissen for facts."),
      M("“Das Auto ist weiß.” — weiß means …", ["white", "know", "wise"], "weiß = white (adjective) or know (wissen)."),
      F("Der Zug ___ um 4 Uhr an. (ankommen)", "kommt", "Conjugated part in position 2, an at the end."),
      F("Er ___ seinen Onkel ein. (einladen)", "lädt", "laden is an a → ä verb: er lädt … ein."),
      F("Wann ___ der Bus ab? (abfahren)", "fährt", "fahren: er fährt … ab."),
    ],
  });

  T({
    id: "a1-sentence", title: "Sentence structure", de: "Satzbau", src: "Typed notes p. 73–74 · Language P p. 77–81 · Language P-8 p. 1–7, 21",
    summary: "Verb in position 2, time before place, future with werden.",
    sections: [
      { h: "Golden rules", p: "1. The conjugated verb is in <b>2nd position</b>.<br>2. The subject stays next to the verb (just before or just after).<br>3. <b>Time before place</b>.<br>4. German word order is flexible: the meaning stays, the emphasis changes." + ex([["Ich lese ein Buch. = Ein Buch lese ich.", "Same meaning."], ["Der Mann hilft der Frau. = Der Frau hilft der Mann.", "Case shows who helps whom."]]) },
      { h: "English helping verbs", p: "is / am / are / was / were / do / does / did are <b>never</b> translated as helping verbs, but <b>always</b> translated as main verbs." + ex([["Ich bin Student.", "I am a student. (main verb)"], ["Ich lese ein Buch.", "I am reading a book. (helping verb, not translated)"]]) },
      { h: "Future", p: "Translating “will” is optional. With werden: <b>werden in position 2, infinitive at the end</b>." + ex([["Er kommt morgen. / Er wird morgen kommen.", "He will come tomorrow."], ["Sie wird Deutsch lernen.", "She will learn German."]]) },
      { h: "Useful fixed expressions", p: ex([["Er ist Arzt.", "He is a doctor. (no ein/eine with jobs)"], ["Ich habe Hunger.", "I am hungry. (not: Ich bin hungrig)"], ["Ich habe Durst.", "I am thirsty."], ["Du hast Recht.", "You are right."], ["Mir geht es gut.", "I am fine. (not: Ich bin gut)"]]) },
      { h: "Types of sentence", p: "<b>Aussagesatz</b> (statement): positive, negative, imperative · <b>Fragesatz</b> (question): W-Frage, Satzfrage." },
    ],
    qs: [
      M("Golden rule 1:", ["The conjugated verb is in 2nd position", "The subject always comes first", "The verb is always last"], "Verb 2nd, always."),
      M("Which is correct?", ["Heute gehe ich ins Kino.", "Heute ich gehe ins Kino.", "Ich heute gehe ins Kino."], "Heute takes position 1, so the verb follows immediately and the subject comes after."),
      M("Time and place — which is correct?", ["Ich fahre morgen nach Berlin.", "Ich fahre nach Berlin morgen."], "Time before place."),
      M("“He is a doctor.”", ["Er ist Arzt.", "Er ist ein Arzt.", "Er Arzt ist."], "No ein/eine with professions."),
      M("“I am hungry.”", ["Ich habe Hunger.", "Ich bin hungrig.", "Ich bin Hunger."], "German says “I have hunger”."),
      M("“I am thirsty.”", ["Ich habe Durst.", "Ich bin durstig.", "Ich bin Durst."], "Durst haben."),
      M("“You are right.”", ["Du hast Recht.", "Du bist richtig.", "Du bist Recht."], "Recht haben."),
      M("“I am fine.”", ["Mir geht es gut.", "Ich bin gut.", "Ich habe gut."], "Use es geht + Dativ."),
      M("“Der Frau hilft der Mann” means …", ["The man helps the woman", "The woman helps the man"], "der Mann is Nominativ (the subject), der Frau is Dativ."),
      M("“He will come tomorrow” — which is correct?", ["Both: Er kommt morgen. / Er wird morgen kommen.", "Only: Er wird morgen kommen.", "Only: Er will morgen kommen."], "The present can express the future; werden is optional."),
      F("Sie ___ Deutsch lernen. (will — future)", "wird", "werden: sie wird."),
      F("Wir ___ ein Haus kaufen. (will — future)", "werden", "werden: wir werden."),
      F("Du ___ das Buch lesen. (will — future)", "wirst", "werden: du wirst."),
    ],
  });

  T({
    id: "a1-negation", title: "Negation", de: "kein und nicht", src: "Typed notes p. 75–76 · Language P p. 83 · Language P-8 p. 18",
    summary: "kein vs nicht, where nicht goes, and doch.",
    sections: [
      { h: "kein or nicht?", p: tbl(["", "kein", "nicht"], [["Meaning", "no, not a", "not"], ["Negates", "only a noun (not proper names)", "everything, nouns included"], ["Position", "right before the noun", "anywhere"], ["Forms", "like ein (keinen, keiner…)", "never changes"]]) + ex([["Er hat kein Auto.", "He has no car."], ["Er liest das Buch nicht.", "He doesn't read the book."]]) + "<b>nicht + ein = kein</b>: never say <i>nicht ein Auto</i>." },
      { h: "Where nicht goes changes the meaning", p: ex([["Der Junge liest das Buch <b>nicht</b>.", "The whole sentence is negated."], ["Der Junge liest <b>nicht</b> das Buch.", "He reads something else, not the book."], ["<b>Nicht</b> der Junge liest das Buch.", "Someone else reads the book."]]) },
      { h: "Answering negative questions", p: ex([["Haben Sie keine Zeit? — <b>Doch</b>, ich habe Zeit.", "Doch = “yes I do”, contradicting a negative question."], ["Haben Sie keine Zeit? — Nein, ich habe keine Zeit.", "Agreeing with the negative."]]) },
    ],
    qs: [
      F("Er hat ___ Auto. (no)", "kein", "Negating a noun → kein (neuter Akk = kein)."),
      F("Er liest das Buch ___.", "nicht", "Negating the whole sentence → nicht at the end."),
      F("Ich habe ___ Zeit.", "keine", "Zeit is feminine → keine."),
      F("Wir haben ___ Bruder. (no)", "keinen", "Bruder is masculine, Akk → keinen."),
      M("“Haben Sie keine Zeit?” — Yes, I do:", ["Doch, ich habe Zeit.", "Ja, ich habe Zeit.", "Nein, ich habe Zeit."], "Doch contradicts a negative question."),
      M("“Der Junge liest nicht das Buch” suggests …", ["He reads something else", "He doesn't read at all", "Someone else reads the book"], "nicht before the object negates only the object."),
      M("“Nicht der Junge liest das Buch” suggests …", ["Someone else reads the book", "The boy reads something else", "Nobody reads"], "nicht before the subject negates the subject."),
      M("Which is wrong?", ["Er hat nicht ein Auto.", "Er hat kein Auto.", "Er hat das Auto nicht."], "nicht + ein becomes kein."),
      M("kein negates …", ["only nouns", "only verbs", "everything"], "nicht negates everything else."),
    ],
  });

  T({
    id: "a1-questions", title: "Questions", de: "Fragesatz", src: "Typed notes p. 79–81 · Language P-8 p. 8–20",
    summary: "W-words, yes/no questions, wie for names, welch-.",
    sections: [
      { h: "Two kinds", p: "<b>W-Frage</b>: W-word – verb – subject – rest. <i>Warum kommst du heute nicht?</i><br><b>Satzfrage</b> (yes/no): verb – subject – rest. <i>Kommt er heute?</i><br>With a modal or perfect, the modal/helping verb takes that spot and the main verb goes to the end: <i>Willst du Deutsch lernen?</i>" },
      { h: "W-words", p: tbl(["German", "English"], [["wer", "who (Nom)"], ["wen", "whom (Akk)"], ["wem", "whom (Dat)"], ["was", "what"], ["wo", "where"], ["woher", "where from"], ["wohin", "where to"], ["wann", "when"], ["warum", "why"], ["wie", "how"], ["wie viel", "how much"], ["wie viele", "how many"], ["wie alt", "how old"], ["welch-", "which"], ["was für ein-", "what kind of"], ["wessen", "whose"]]) },
      { h: "wie, not was", p: "For <b>Name, Vorname, Nachname, Adresse, E-Mail-Adresse, Telefonnummer, Muttersprache</b> German asks with <b>wie</b>: <i>Wie ist dein Name? Wie ist seine Adresse?</i>" },
      { h: "welch- (which) takes der-endings", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "welcher", "welches", "welche", "welche"], ["Akk", "welchen", "welches", "welche", "welche"], ["Dat", "welchem", "welchem", "welcher", "welchen"]]) + ex([["Welchen Kuli brauchst du?", "Which pen do you need?"], ["Mit welchem Kuli schreibst du?", "Which pen are you writing with?"]]) },
      { h: "Everyday questions", p: ex([["Wie heißen Sie? / Wie ist Ihr Name?", "What is your name?"], ["Wie spät ist es? / Wie viel Uhr ist es?", "What time is it?"], ["Wie geht es dir?", "How are you?"], ["Wie alt bist du?", "How old are you?"]]) },
    ],
    qs: [
      F("___ wohnst du? (where)", "Wo", "wo = where (location)."),
      F("___ kommst du? (where from)", "Woher", "woher = where from."),
      F("___ gehst du? (where to)", "Wohin", "wohin = where to."),
      F("___ ist dein Name?", "Wie", "For Name, Adresse, Telefonnummer, Muttersprache use wie."),
      F("___ ist deine Telefonnummer?", "Wie", "wie, not was."),
      F("___ fragst du? (whom — Akk)", "Wen", "fragen takes Akk → wen."),
      F("___ antwortest du? (whom — Dat)", "Wem", "antworten takes Dat → wem."),
      F("___ kostet das Buch? (how much)", "Wie viel", "wie viel = how much."),
      F("___ Leute gibt es im Zimmer? (how many)", "Wie viele", "wie viele = how many (countable)."),
      F("___ Kuli brauchst du? (which)", "Welchen", "Kuli is masculine, Akk → welchen."),
      F("Mit ___ Kuli schreibst du? (which)", "welchem", "mit + Dativ masculine → welchem."),
      F("___ Auto ist schön? (which)", "Welches", "Auto is neuter, Nom → welches."),
      M("Satzfrage (yes/no) structure:", ["Verb – subject – rest", "W-word – verb – subject", "Subject – verb – rest"], "Yes/no questions start with the verb."),
      M("“Why aren't you coming today?”", ["Warum kommst du heute nicht?", "Warum du kommst heute nicht?", "Warum nicht kommst du heute?"], "W-word – verb – subject – rest."),
      M("“Do you want to learn German?”", ["Willst du Deutsch lernen?", "Willst du lernen Deutsch?", "Wollst du Deutsch lernen?"], "Modal first, infinitive at the end. du willst."),
      M("Asking the time:", ["Wie spät ist es?", "Was ist die Zeit?", "Wie Zeit ist es?"], "Wie spät ist es? or Wie viel Uhr ist es?"),
      M("Asking someone's age:", ["Wie alt bist du?", "Was alt bist du?", "Wie viele Jahre du bist?"], "Wie alt bist du? — Ich bin 20 Jahre alt."),
    ],
  });

  T({
    id: "a1-imperative", title: "Imperative", de: "Imperativ", src: "Typed notes p. 76–79",
    summary: "Commands for Sie, ihr and du.",
    sections: [
      { h: "Rules", p: "Used to order, request or advise. Only for <b>Sie, ihr, du</b>. Add <i>bitte</i> anywhere to be polite. Separable verbs still separate: <i>Ruf mich an!</i>" + tbl(["Form", "How", "kommen"], [["Sie", "infinitive + Sie", "Kommen Sie!"], ["ihr", "ihr-form, drop ihr", "Kommt!"], ["du", "remove -en, drop du", "Komm!"]]) + "du-form details: add <b>-e</b> if the stem ends in -d / -t / -ig (Finde! Antworte! Entschuldige!). Verbs with <b>e → i / ie</b> keep the change but lose the ending (Lies! Gib! Nimm! Wirf!). a → ä does <b>not</b> apply (Fahr!)." },
      { h: "Examples", p: tbl(["English", "Sie", "ihr", "du"], [["Come tomorrow", "Kommen Sie morgen!", "Kommt morgen!", "Komm morgen!"], ["Find the book", "Finden Sie das Buch!", "Findet das Buch!", "Finde das Buch!"], ["Read the book", "Lesen Sie das Buch!", "Lest das Buch!", "Lies das Buch!"], ["Give me the money", "Geben Sie mir das Geld!", "Gebt mir das Geld!", "Gib mir das Geld!"], ["Take the medicine", "Nehmen Sie die Medikamente!", "Nehmt die Medikamente!", "Nimm die Medikamente!"], ["Be patient", "Seien Sie geduldig!", "Seid geduldig!", "Sei geduldig!"], ["Call me", "Rufen Sie mich an!", "Ruft mich an!", "Ruf mich an!"], ["Listen", "Hören Sie zu!", "Hört zu!", "Hör zu!"]]) },
    ],
    qs: [
      F("(du) ___ morgen! (kommen)", "Komm", "Remove -en, drop du."),
      F("(du) ___ das Buch! (lesen)", "Lies", "e → ie verbs keep the change: du liest → Lies!"),
      F("(du) ___ mir das Geld! (geben)", "Gib", "du gibst → Gib!"),
      F("(du) ___ die Medikamente! (nehmen)", "Nimm", "du nimmst → Nimm!"),
      F("(du) ___ geduldig! (sein)", "Sei", "sein: Sei / Seid / Seien Sie."),
      F("(ihr) ___ geduldig! (sein)", "Seid", "ihr seid → Seid!"),
      F("(Sie) ___ Sie geduldig! (sein)", "Seien", "The Sie-form of sein is Seien Sie.", true),
      F("(du) ___ das Buch! (finden)", "Finde", "Stem ends in -d → extra -e."),
      F("(du) ___! (antworten)", "Antworte", "Stem ends in -t → extra -e."),
      F("(ihr) ___ den Ball! (werfen)", "Werft", "ihr-form, without ihr."),
      F("(du) ___ den Ball! (werfen)", "Wirf", "du wirfst → Wirf!"),
      F("(ihr) ___ das Buch! (lesen)", "Lest", "ihr lest → Lest!"),
      M("“Call me!” (du)", ["Ruf mich an!", "Anruf mich!", "Rufst mich an!"], "Separable verbs separate in the imperative too."),
      M("“Listen!” (Sie)", ["Hören Sie zu!", "Zuhören Sie!", "Sie hören zu!"], "Infinitive + Sie, prefix at the end."),
      M("Which forms drop the pronoun?", ["du and ihr", "Sie only", "all three"], "Only Sie keeps its pronoun."),
      M("“Drive!” (du, fahren)", ["Fahr!", "Fähr!", "Fährst!"], "a → ä does not apply in the du-imperative."),
    ],
  });

  T({
    id: "a1-cases", title: "Cases: Akk or Dat?", de: "Nominativ, Akkusativ, Dativ", src: "Typed notes p. 29, 71–72 · Language P p. 50–60 · HAND WRITTEN NOTES p. 57–64, 228",
    summary: "The verb decides: ~97% Akkusativ, ~2% Dativ, ~1% both (PDTA).",
    sections: [
      { h: "Subject and object", p: "The <b>subject</b> (who does it) is always <b>Nominativ</b>. The <b>object</b> is <b>Akkusativ</b> or <b>Dativ</b>." + ex([["Der Mann fragt <b>den</b> Arzt.", "fragen → Akk"], ["Der Arzt antwortet <b>dem</b> Mann.", "antworten → Dat"]]) },
      { h: "The decisive factor is the verb", p: "Three steps: <b>Table</b> (which article/pronoun) → <b>Gender</b> → <b>Case</b>. The case comes from the verb:" + tbl(["Group", "Share", "Verbs"], [["Dativ", "≈ 2%", "antworten, danken, gefallen, gehören, fehlen, folgen, gelingen, gratulieren, helfen, passen, schaden, schmecken, raten, ähneln, begegnen, dienen, vertrauen"], ["Akkusativ", "≈ 97%", "haben, brauchen, fragen, finden, kaufen, lesen, sehen, besuchen, essen, trinken … (almost all)"], ["Dat + Akk", "≈ 1%", "geben, bringen, schenken, zeigen, erklären, erzählen, schreiben, senden, leihen, wünschen, kaufen"]]) },
      { h: "PDTA", p: "With Dat + Akk verbs: <b>Person = Dativ, Thing = Akkusativ</b>." + ex([["Ich bringe <b>meiner Mutter</b> <b>einen Stuhl</b>.", "I bring my mother a chair."], ["Der Lehrer erklärt <b>den Studenten</b> <b>die Regel</b>.", "The teacher explains the rule to the students."]]) },
      { h: "Order of two objects", p: "Two nouns: <b>Dat – Akk</b> · two pronouns: <b>Akk – Dat</b> · noun + pronoun: <b>pronoun first</b>." + ex([["Er kauft dem Kind den Bleistift.", "two nouns"], ["Er kauft ihn ihm.", "two pronouns"], ["Er kauft ihm den Bleistift. / Er kauft ihn dem Kind.", "pronoun first"]]) },
      { h: "Prepositions override the verb", p: "“Where the preposition begins, the effect of the verb ends.” <i>Ich helfe <b>meiner</b> Schwester</i> (verb) · <i>Ich diskutiere mit <b>meiner</b> Schwester</i> (preposition mit)." },
    ],
    gen: () => {
      const DAT = ["antworten", "danken", "gefallen", "gehören", "fehlen", "folgen", "gratulieren", "helfen", "passen", "schaden", "schmecken", "raten", "begegnen", "vertrauen"];
      const AKK = ["haben", "brauchen", "fragen", "finden", "kaufen", "lesen", "sehen", "besuchen", "essen", "trinken", "suchen", "lieben", "nehmen", "stören", "treffen", "einladen", "kennen"];
      const BOTH = ["geben", "bringen", "schenken", "zeigen", "erklären", "erzählen", "senden", "leihen"];
      const o = ["Dativ", "Akkusativ", "Dativ (person) + Akkusativ (thing)"];
      const mk = (v, i) => ({ id: `case:${v}`, k: "mc", q: `What case does ${v} take for its object?`, o: [o[i], ...o.filter((_, j) => j !== i)], x: i === 0 ? `${v} is one of the few Dativ verbs.` : i === 1 ? `${v} takes Akkusativ, like ≈97% of verbs.` : `${v}: person in Dativ, thing in Akkusativ (PDTA).` });
      return [...DAT.map((v) => mk(v, 0)), ...AKK.map((v) => mk(v, 1)), ...BOTH.map((v) => mk(v, 2))];
    },
    cards: [["Dativ verbs", "antworten, danken, gefallen, gehören, folgen, gratulieren, helfen, passen, schaden, schmecken"], ["PDTA", "Person Dativ, Thing Akkusativ"], ["two nouns", "Dativ – Akkusativ"], ["two pronouns", "Akkusativ – Dativ"]],
    qs: [
      F("Ich helfe ___ Mutter. (my)", "meiner", "helfen + Dativ; feminine → meiner."),
      F("Sie antwortet ___ Vater. (her)", "ihrem", "antworten + Dativ; masculine → ihrem."),
      F("Dieses Auto gehört ___ Schwester. (his)", "seiner", "gehören + Dativ."),
      F("Dieses Buch gefällt ___. (me)", "mir", "gefallen + Dativ: ich → mir."),
      F("Der Student dankt ___ Lehrer. (the)", "dem", "danken + Dativ."),
      F("Wir gratulieren ___ Mädchen. (the)", "dem", "gratulieren + Dativ; Mädchen is neuter → dem."),
      F("Das Rauchen schadet ___ Gesundheit. (the)", "der", "schaden + Dativ; feminine → der."),
      F("Dieses Hemd passt ___. (you, du)", "dir", "passen + Dativ."),
      F("Er fragt ___ Freund. (his)", "seinen", "fragen + Akkusativ."),
      F("Der Junge isst ___ Apfel. (an)", "einen", "essen + Akkusativ; Apfel is masculine."),
      F("Ich bringe ___ Mutter einen Stuhl. (my)", "meiner", "PDTA: the person is Dativ."),
      F("Sie kauft dem Kind ___ Bleistift. (a)", "einen", "PDTA: the thing is Akkusativ."),
      F("Der Lehrer erklärt ___ Studenten die Regel. (the, plural)", "den", "Person in Dativ plural → den."),
      F("Die Großmutter erzählt den ___ die Geschichte. (Kinder)", "Kindern", "Dativ plural adds -n to the noun."),
      M("Er kauft dem Kind den Bleistift → with two pronouns:", ["Er kauft ihn ihm.", "Er kauft ihm ihn.", "Er kauft ihn ihn."], "Two pronouns: Akk before Dat."),
      M("With two nouns the order is …", ["Dativ – Akkusativ", "Akkusativ – Dativ", "any order"], "Er kauft dem Kind den Bleistift."),
      M("Rule for verbs like geben, bringen, schenken:", ["Person Dativ, thing Akkusativ", "Person Akk, thing Dat", "Both Akkusativ"], "PDTA."),
      M("“Ich diskutiere mit ___ Schwester” — what decides the case?", ["The preposition mit (Dativ)", "The verb diskutieren", "The subject ich"], "Where the preposition begins, the verb's effect ends."),
      M("The subject is always in …", ["Nominativ", "Akkusativ", "Dativ"], "Subject = Nominativ."),
    ],
  });

  T({
    id: "a1-es", title: "es gibt, es geht", de: "Konstruktionen mit „es“", src: "Language P p. 68–71 · HAND WRITTEN NOTES p. 76–79",
    summary: "Fixed phrases where es is the subject.",
    sections: [
      { h: "Three constructions", p: tbl(["Phrase", "Meaning", "Case"], [["es gibt", "there is / there are", "Akkusativ"], ["es geht", "how someone is (well-being)", "Dativ"], ["es tut … leid", "… is sorry", "Dativ"]]) + "es is the permanent subject, so the verb is always <i>gibt / geht / tut</i>. The word that looks like the subject is really the object." },
      { h: "Examples", p: ex([["Es gibt <b>einen</b> Kuli.", "There is a pen."], ["Es gibt 20 Studenten in der Klasse.", "There are 20 students in the class."], ["Wie geht es <b>dir</b>? / <b>Ihnen</b>?", "How are you?"], ["Es geht <b>mir</b> gut. / <b>Mir</b> geht es gut.", "I'm fine. (never: Ich bin gut)"], ["Wie geht es <b>deinem</b> Bruder?", "How is your brother?"], ["Geht es <b>ihrer</b> Schwester gut? — Ja, es geht <b>ihr</b> gut.", "Is her sister well? — Yes, she is."], ["Es tut <b>mir</b> leid.", "I am sorry."]]) },
    ],
    qs: [
      F("Es ___ einen Kuli hier. (there is)", "gibt", "es gibt = there is / are."),
      F("Wie geht es ___? (you, du)", "dir", "es geht + Dativ."),
      F("Es geht ___ gut. (me)", "mir", "Dativ: mir."),
      F("Es tut ___ leid. (me)", "mir", "es tut leid + Dativ."),
      F("Es geht ___ Vater gut. (my)", "meinem", "Dativ masculine → meinem."),
      F("Geht es ___ Schwester gut? (her)", "ihrer", "Dativ feminine → ihrer."),
      F("Es gibt ___ Problem. (a)", "ein", "es gibt + Akk; Problem is neuter → ein."),
      F("Es gibt hier ___ Bahnhof. (no)", "keinen", "es gibt + Akk; Bahnhof is masculine → keinen."),
      M("“There are 20 students in the class.”", ["Es gibt 20 Studenten in der Klasse.", "Es sind gibt 20 Studenten in der Klasse.", "Da gibt 20 Studenten in der Klasse."], "es gibt + Akkusativ."),
      M("es gibt takes …", ["Akkusativ", "Dativ", "Nominativ"], "Es gibt einen Kuli."),
      M("es geht (well-being) takes …", ["Dativ", "Akkusativ", "Nominativ"], "Es geht mir gut."),
      M("“How is your brother?” (formal)", ["Wie geht es Ihrem Bruder?", "Wie geht es Ihr Bruder?", "Wie ist es Ihrem Bruder?"], "es geht + Dativ: Ihrem."),
    ],
  });

  T({
    id: "a1-perfect", title: "Perfect tense", de: "Perfekt", src: "Typed notes p. 15–17, 27–28 · Language P p. 84–93",
    summary: "haben / sein + Partizip II at the end.",
    sections: [
      { h: "Structure", p: "<b>haben or sein</b> conjugated in position 2 · <b>Partizip II</b> at the end." + ex([["Ich <b>habe</b> die Hausaufgabe <b>gemacht</b>.", "I have done the homework."], ["Der Student <b>ist</b> heute <b>gekommen</b>.", "The student has come today."]]) },
      { h: "haben or sein?", p: "<b>haben ≈ 99%</b>. <b>sein</b> for movement or change of place/state (gehen, kommen, fahren, fliegen, laufen, ankommen, abfahren, aufstehen, aufwachen, einsteigen, umsteigen, umziehen, sterben, wachsen) plus <b>sein, bleiben, werden, passieren, geschehen, folgen</b>." },
      { h: "Making the Partizip II", p: tbl(["Type", "Rule", "Examples"], [["Regular (weak)", "ge + stem + t / et", "gespielt, gewohnt, gekauft, gearbeitet, geantwortet"], ["Irregular (strong)", "ge + stem (may change) + en", "gekommen, gelesen, gefahren, gegangen, geschrieben"], ["No ge-", "be-, er-, ver-, ent-, ge-, über-, unter- · verbs in -ieren", "bekommen, erklärt, verstanden, studiert, telefoniert"], ["Separable", "ge in the middle", "angerufen, eingeladen, eingekauft, kennengelernt"], ["Mixed", "ge + changed stem + t", "gebracht, gedacht, gehabt"]]) },
      { h: "Clues for strong verbs", p: "No change: kommen → gekommen · ei → ie: schreiben → geschrieben · i → u: finden → gefunden, trinken → getrunken · e → o: treffen → getroffen, werfen → geworfen · i → o: beginnen → begonnen, schwimmen → geschwommen · must learn: sein → gewesen, gehen → gegangen, sitzen → gesessen, verstehen → verstanden." },
    ],
    gen: () => [...perfectQs(LH.STRONG, "perf"), ...perfectQs(LH.WEAK, "perfw")],
    cardsGen: () => [...LH.STRONG, ...LH.WEAK].map(([inf, m, , perf]) => [`${inf} — ${m}`, `er <b>${perf}</b>`]),
    qs: [
      M("Which verbs take sein in the Perfekt?", ["Movement or change of state (gehen, fahren, aufstehen) + sein, bleiben, werden", "All irregular verbs", "All verbs ending in -ieren"], "haben is the rule; sein is the exception."),
      F("Ich ___ ein Buch geschrieben.", "habe", "schreiben takes haben."),
      F("Er ___ heute gekommen.", "ist", "kommen is movement → sein."),
      F("Wir ___ zu Haus geblieben.", "sind", "bleiben always takes sein."),
      F("Das Kind ___ um 9 Uhr aufgestanden.", "ist", "aufstehen = change of state → sein."),
      F("Sie ___ ihre Mutter angerufen.", "hat", "anrufen takes haben."),
      F("Er ist Student ___. (sein)", "gewesen", "sein → ist gewesen."),
      F("Ich habe das Thema ___. (verstehen)", "verstanden", "ver- verbs take no ge-."),
      F("Sie hat ihre Mutter ___. (anrufen)", "angerufen", "Separable: ge goes in the middle."),
      F("Er hat eine Party ___. (organisieren)", "organisiert", "-ieren verbs take no ge-."),
      F("Wir haben das Buch ___. (bekommen)", "bekommen", "be- verbs take no ge-; the participle looks like the infinitive."),
      F("Ich habe einen Kuli ___. (kaufen)", "gekauft", "Regular: ge + kauf + t."),
      F("Der Zug ist um 4 Uhr ___. (ankommen)", "angekommen", "Separable + strong: an + ge + kommen."),
      M("Partizip II of studieren:", ["studiert", "gestudiert", "studieret"], "-ieren verbs take no ge-."),
      M("Partizip II of einladen:", ["eingeladen", "geeinladen", "eingeladet"], "ge goes between the prefix and the verb."),
      M("Partizip II of verstehen:", ["verstanden", "geverstanden", "verstehen"], "ver- takes no ge-; the stem changes to stand."),
      M("Where does the Partizip II go?", ["At the end", "In position 2", "Right after the subject"], "Helping verb 2nd, participle last."),
    ],
  });

  T({
    id: "a1-prepositions", title: "Prepositions (Dat & Akk)", de: "Präpositionen", src: "Typed notes p. 32–42, 49–52",
    summary: "The Dativ and Akkusativ groups, contractions, and “to / from”.",
    sections: [
      { h: "Always Dativ — von zu seit nach aus mit bei ab gegenüber", p: tbl(["Prep.", "Meaning", "Example"], [["aus", "from (origin), out of, made of", "Ich komme aus Neu Delhi."], ["von", "from (not origin), by, of", "Ein Geschenk von meiner Schwester."], ["nach", "to (cities, countries), after, past (time)", "Sie fliegt nach Deutschland."], ["zu", "to (people, places in town), for (occasions)", "Wir gehen zum Markt."], ["mit", "with, by (transport)", "Sie kommen mit dem Zug."], ["bei", "at someone's place, near, working for", "Das Kind wohnt bei seinen Eltern."], ["seit", "since, for (time)", "Seit einem Monat wohnt sie hier."], ["ab", "from … onwards", "ab Montag"], ["gegenüber", "opposite", "Mein Haus liegt dem Bahnhof gegenüber."]]) },
      { h: "Always Akkusativ — F U D B O G E", p: tbl(["Prep.", "Meaning", "Example"], [["für", "for", "Das Geschenk ist für meinen Vater."], ["um", "around, at (clock time)", "Der Lehrer kommt um 4 Uhr."], ["durch", "through", "Er geht durch den Garten."], ["bis", "until, up to, by", "Du musst das bis morgen machen."], ["ohne", "without", "ohne seinen Freund"], ["gegen", "against, around (time)", "Ich komme gegen vier Uhr."], ["entlang", "along (after the noun)", "Er geht den Fluss entlang."]]) },
      { h: "Contractions", p: tbl(["", "", ""], [["in + das = ins", "in + dem = im", "an + das = ans"], ["an + dem = am", "zu + dem = zum", "zu + der = zur"], ["von + dem = vom", "bei + dem = beim", ""]]).replace(/<thead>.*?<\/thead>/, "") },
      { h: "Which “to”? Which “from”?", p: tbl(["", "Use", "Example"], [["to", "nach — cities and countries (and nach Haus)", "Er geht nach Deutschland."], ["to", "zu — people and places inside a city", "Er geht zu seinen Großeltern / zum Markt."], ["to", "in — enclosed places, countries with an article", "Er geht ins Kino / in die Schweiz."], ["from", "aus = origin · von = coming back from", "Ich komme aus Delhi. / Er kommt von der Arbeit."], ["with", "mit = together · bei = living at someone's (dependent)", "Er wohnt mit seinem Onkel. / bei seinen Eltern."]]) + ex([["Er ist zu Haus.", "He is at home."], ["Er geht nach Haus.", "He goes home."], ["Er geht zu Fuß.", "He goes on foot."]]) },
    ],
    cards: [["Dativ prepositions", "aus, bei, mit, nach, seit, von, zu, ab, gegenüber"], ["Akkusativ prepositions", "für, um, durch, bis, ohne, gegen, entlang"], ["to (city / country)", "nach"], ["to (person / place in town)", "zu"], ["from (origin)", "aus"], ["at home / (to) home", "zu Haus / nach Haus"]],
    qs: [
      M("Which prepositions always take Dativ?", ["aus, bei, mit, nach, seit, von, zu", "für, um, durch, ohne", "an, auf, in"], "von zu seit nach aus mit bei ab gegenüber."),
      M("Which always take Akkusativ?", ["für, um, durch, bis, ohne, gegen, entlang", "mit, von, zu", "in, an, auf"], "F U D B O G E."),
      F("Das Geschenk ist für ___ Vater. (my)", "meinen", "für + Akk."),
      F("Sie kommen mit ___ Zug. (the)", "dem", "mit + Dat."),
      F("Er wohnt bei ___ Eltern. (his)", "seinen", "bei + Dat plural."),
      F("Seit ___ Monat wohnt sie hier. (one)", "einem", "seit + Dat."),
      F("Die Familie sitzt um ___ Tisch. (the)", "den", "um + Akk."),
      F("Er geht nicht ins Kino ohne ___ Freund. (his)", "seinen", "ohne + Akk."),
      F("Der Mann geht durch ___ Garten. (the)", "den", "durch + Akk."),
      F("Wir gehen ___ Markt. (zu + dem)", "zum", "zu + dem = zum."),
      F("Sie geht ___ Schule. (zu + der)", "zur", "zu + der = zur."),
      F("Sie ist ___ Zahnarzt. (bei + dem)", "beim", "bei + dem = beim."),
      M("“He goes to Germany.”", ["Er geht nach Deutschland.", "Er geht zu Deutschland.", "Er geht in Deutschland."], "nach for countries without an article."),
      M("“He goes to Switzerland.”", ["Er geht in die Schweiz.", "Er geht nach Schweiz.", "Er geht zu der Schweiz."], "Countries with an article: in + Akk."),
      M("“We are going to the market.”", ["Wir gehen zum Markt.", "Wir gehen nach Markt.", "Wir gehen in Markt."], "zu for places inside a city."),
      M("“He is at home.”", ["Er ist zu Haus.", "Er ist nach Haus.", "Er ist bei Haus."], "zu Haus = at home."),
      M("“He goes home.”", ["Er geht nach Haus.", "Er geht zu Haus.", "Er geht zum Haus."], "nach Haus = (to) home."),
      M("“I come from New Delhi” (born there):", ["Ich komme aus Neu Delhi.", "Ich komme von Neu Delhi."], "aus = origin; von = returning from."),
      M("“by train”:", ["mit dem Zug", "bei dem Zug", "von dem Zug"], "mit for transport."),
      M("“The child lives with his parents.”", ["Das Kind wohnt bei seinen Eltern.", "Das Kind wohnt mit seinen Eltern."], "bei = living at someone's place (dependent)."),
      M("“He goes on foot.”", ["Er geht zu Fuß.", "Er geht mit Fuß.", "Er geht auf Fuß."], "Fixed expression: zu Fuß."),
      M("“at 4 o'clock”:", ["um 4 Uhr", "an 4 Uhr", "bei 4 Uhr"], "um for clock times."),
      M("“It is ten past ten.”", ["Es ist zehn nach zehn.", "Es ist zehn vor zehn.", "Es ist zehn zu zehn."], "nach = past, vor = to."),
    ],
  });

  T({
    id: "a1-conjunctions", title: "Conjunctions", de: "Konjunktionen", src: "Typed notes p. 56–62 · Language P p. 72–76",
    summary: "WWWOODA sends the verb to the end; OSUDA doesn't.",
    sections: [
      { h: "Subordinating — W W W O O D A (verb to the end)", p: tbl(["", "Meaning"], [["wenn", "when, whenever, if"], ["weil", "because"], ["wie", "how, as"], ["ob", "whether, if"], ["obwohl", "although"], ["dass", "that"], ["als", "when (one-time, past)"]]) + "Always use a comma. If the conjunction is in the 1st clause, its verb goes to the end and the 2nd clause starts with its verb: <b>verb, verb</b>." + ex([["Er kommt heute nicht, weil er krank <b>ist</b>.", "conjunction in the 2nd clause"], ["Weil er krank <b>ist</b>, <b>kommt</b> er heute nicht.", "conjunction in the 1st clause → “verb, verb”"], ["Er hat gesagt, dass er nicht kommen <b>kann</b>.", "modal goes last"]]) },
      { h: "Coordinating — O S U D A (no change)", p: "<b>oder</b> (or), <b>sondern</b> (but rather, after a negative), <b>und</b> (and), <b>denn</b> (because), <b>aber</b> (but). They sit in “position 0” and don't move the verb." + ex([["Er kommt heute nicht, denn er <b>ist</b> krank.", ""], ["Sie geht nicht heute, sondern morgen.", "She goes not today but tomorrow."]]) },
      { h: "weil or denn? wenn or als?", p: "weil and denn both mean because — your choice, only the word order differs." + tbl(["", "wenn", "als"], [["Present", "✓", "✗"], ["Past", "repeated (whenever)", "one-time (when)"], ["Future", "✓", "✗"]]) + ex([["Als ich zwei Jahre alt war, konnte ich laufen.", "one-time past"], ["Wenn ich Zeit habe, gehe ich ins Kino.", "whenever / if"]]) },
    ],
    qs: [
      M("Er kommt heute nicht. Er ist krank. (weil)", ["Er kommt heute nicht, weil er krank ist.", "Er kommt heute nicht, weil er ist krank.", "Er kommt heute nicht, weil ist er krank."], "weil sends the verb to the end."),
      M("Same with weil first:", ["Weil er krank ist, kommt er heute nicht.", "Weil er krank ist, er kommt heute nicht.", "Weil er ist krank, kommt er heute nicht."], "verb, verb."),
      M("Same with denn:", ["Er kommt heute nicht, denn er ist krank.", "Er kommt heute nicht, denn er krank ist.", "Er kommt heute nicht, denn ist er krank."], "denn doesn't change the word order."),
      M("Which conjunction does NOT move the verb?", ["denn", "weil", "dass"], "OSUDA: oder, sondern, und, denn, aber."),
      M("Which group sends the verb to the end?", ["wenn, weil, wie, ob, obwohl, dass, als", "oder, sondern, und, denn, aber", "both groups"], "WWWOODA."),
      M("“When I was two years old …” (one-time past)", ["Als ich zwei Jahre alt war, …", "Wenn ich zwei Jahre alt war, …"], "als for a single event in the past."),
      M("“Whenever I have time, I go to the cinema.”", ["Wenn ich Zeit habe, gehe ich ins Kino.", "Als ich Zeit habe, gehe ich ins Kino.", "Wenn ich Zeit habe, ich gehe ins Kino."], "wenn for present/repeated; then verb, verb."),
      M("“I don't know whether the teacher is coming today.”", ["Ich weiß nicht, ob der Lehrer heute kommt.", "Ich weiß nicht, wenn der Lehrer heute kommt.", "Ich weiß nicht, ob der Lehrer kommt heute."], "ob = whether; verb at the end."),
      M("“She isn't going today but tomorrow.”", ["Sie geht nicht heute, sondern morgen.", "Sie geht nicht heute, aber morgen.", "Sie geht nicht heute, denn morgen."], "sondern after a negative = but rather."),
      F("Sie kann nicht tanzen, ___ sie krank ist. (because)", "weil", "Verb ist at the end → weil."),
      F("Ich weiß, ___ meine Studenten fleißig sind. (that)", "dass", "dass = that."),
      F("___ das Wetter schlecht ist, gehen die Kinder in die Schule. (although)", "Obwohl", "obwohl = although."),
      M("weil vs denn:", ["Same meaning; weil sends the verb to the end, denn doesn't", "weil = since, denn = then", "denn sends the verb to the end"], "Both mean because."),
    ],
  });

  T({
    id: "a1-numbers", title: "Numbers & time", de: "Zahlen und Uhrzeit", src: "Typed notes p. 84–87",
    summary: "0 to a million, the tricky spellings, and telling the time.",
    sections: [
      { h: "Numbers", p: tbl(["", "", ""], [["0 null", "13 dreizehn", "20 zwanzig"], ["1 eins", "14 vierzehn", "21 einundzwanzig"], ["2 zwei", "15 fünfzehn", "30 dreißig"], ["3 drei", "16 sechzehn", "40 vierzig"], ["6 sechs", "17 siebzehn", "60 sechzig"], ["7 sieben", "18 achtzehn", "70 siebzig"], ["11 elf", "19 neunzehn", "100 (ein)hundert"], ["12 zwölf", "", "1000 (ein)tausend"]]).replace(/<thead>.*?<\/thead>/, "") + "<b>Watch out:</b> eins → einundzwanzig (s drops) · sechs → sechzehn, sechzig (s drops) · sieben → siebzehn, siebzig (en drops) · dreißig is the only number with ß · fünf and zwölf have umlauts.<br>Units come before tens, written as one word: 92 = zweiundneunzig, 785 = siebenhundertfünfundachtzig." },
      { h: "Time — informal", p: tbl(["Clock", "German"], [["8:00", "acht Uhr"], ["8:05", "fünf nach acht"], ["8:15", "Viertel nach acht"], ["8:25", "fünf vor halb neun"], ["8:30", "halb neun (half <i>to</i> nine)"], ["8:35", "fünf nach halb neun"], ["8:45", "Viertel vor neun"], ["8:50", "zehn vor neun"]]) },
      { h: "Time — formal (timetables)", p: "Hour + Uhr + minutes: 20:15 = <b>zwanzig Uhr fünfzehn</b>; 20:45 = zwanzig Uhr fünfundvierzig." },
    ],
    qs: [
      F("21 in words:", "einundzwanzig", "Units first: ein-und-zwanzig (the s of eins drops)."),
      F("16 in words:", "sechzehn", "The s of sechs drops."),
      F("17 in words:", "siebzehn", "The en of sieben drops."),
      F("30 in words:", "dreißig", "The only number with ß."),
      F("70 in words:", "siebzig", "The en of sieben drops."),
      F("92 in words:", "zweiundneunzig", "zwei-und-neunzig."),
      F("12 in words:", "zwölf", "zwölf has an umlaut."),
      F("785 in words:", "siebenhundertfünfundachtzig", "sieben-hundert-fünf-und-achtzig, one word."),
      M("8:30 (informal):", ["halb neun", "halb acht", "acht dreißig Uhr"], "halb neun = half an hour before nine."),
      M("8:15 (informal):", ["Viertel nach acht", "Viertel vor acht", "Viertel neun"], "Viertel nach = quarter past."),
      M("8:45 (informal):", ["Viertel vor neun", "Viertel nach neun", "Viertel vor acht"], "Viertel vor = quarter to."),
      M("8:50 (informal):", ["zehn vor neun", "zehn nach neun", "zehn vor acht"], "vor = to."),
      M("20:15 (formal):", ["zwanzig Uhr fünfzehn", "Viertel nach acht Uhr", "fünfzehn nach zwanzig"], "Hour + Uhr + minutes."),
      M("8:25 (informal):", ["fünf vor halb neun", "fünf nach halb neun", "fünf vor halb acht"], "Five minutes before half past eight (halb neun)."),
      M("Which number is spelled with ß?", ["dreißig", "dreizehn", "zwölf"], "Only dreißig."),
    ],
  });

  const OPP = [["schwer", "leicht", "heavy", "light"], ["früh", "spät", "early", "late"], ["hell", "dunkel", "bright", "dark"], ["lang", "kurz", "long", "short"], ["viel", "wenig", "much", "little"], ["langsam", "schnell", "slow", "fast"], ["richtig", "falsch", "right", "wrong"], ["gut", "schlecht", "good", "bad"], ["reich", "arm", "rich", "poor"], ["kalt", "heiß", "cold", "hot"], ["dumm", "klug", "stupid", "clever"], ["alt", "neu", "old", "new"], ["alt", "jung", "old", "young"], ["traurig", "glücklich", "sad", "happy"], ["langweilig", "interessant", "boring", "interesting"], ["rechts", "links", "right", "left"], ["billig", "teuer", "cheap", "expensive"], ["schön", "hässlich", "beautiful", "ugly"], ["ruhig", "laut", "quiet", "loud"]];
  T({
    id: "a1-vocab", title: "Everyday words", de: "Wortschatz", src: "HAND WRITTEN NOTES p. 210–221",
    summary: "Opposites, days, months, family, time words, am / im.",
    sections: [
      { h: "Opposites (Gegenteile)", p: tbl(["Word", "Opposite"], OPP.map(([a, b, ea, eb]) => [`${a} <span class='en'>${ea}</span>`, `${b} <span class='en'>${eb}</span>`])) },
      { h: "Days, months, seasons — all der", p: "der Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag · der Januar … Dezember · der Frühling, Sommer, Herbst, Winter · der Morgen, Vormittag, Mittag, Nachmittag, Abend — but <span class='chip g-f'>die</span> Nacht." },
      { h: "am or im?", p: "<b>am</b> + days, dates, times of day: am Montag, am 10. Juli, am Abend (but <b>in der Nacht</b>).<br><b>im</b> + months and seasons: im Juli, im Sommer." },
      { h: "Time words", p: tbl(["", ""], [["vorgestern", "the day before yesterday"], ["gestern", "yesterday"], ["heute", "today"], ["morgen", "tomorrow"], ["übermorgen", "the day after tomorrow"], ["immer", "always"], ["meistens", "mostly"], ["oft", "often"], ["manchmal", "sometimes"], ["selten", "seldom"], ["nie", "never"], ["täglich", "daily"], ["sofort", "immediately"], ["später", "later"]]).replace(/<thead>.*?<\/thead>/, "") },
      { h: "Family", p: "<span class='g-m'>der</span> Vater, Bruder, Sohn, Großvater, Onkel · <span class='g-f'>die</span> Mutter, Schwester, Tochter, Großmutter, Tante · <span class='g-n'>das</span> Kind · <span class='g-p'>die</span> Eltern, Großeltern, Geschwister (siblings)." },
    ],
    gen: () => OPP.map(([a, b, ea, eb], i) => ({ id: `opp:${i}`, k: "fill", q: `Opposite of ${a} (${ea}):`, a: [b], x: `${a} ↔ ${b} (${ea} ↔ ${eb}).` })),
    cardsGen: () => OPP.map(([a, b, ea, eb]) => [`${a} (${ea})`, `${b} (${eb})`]),
    qs: [
      F("Ich komme ___ Montag. (on)", "am", "am + days."),
      F("Ich habe ___ Juli Geburtstag. (in)", "im", "im + months."),
      F("Wir fahren ___ Sommer nach Berlin. (in the)", "im", "im + seasons."),
      F("___ Abend lese ich. (in the)", "Am", "am + times of day."),
      F("Ich schlafe ___ der Nacht.", "in", "The exception: in der Nacht."),
      M("übermorgen means …", ["the day after tomorrow", "the day before yesterday", "tomorrow morning"], "über-morgen = beyond tomorrow."),
      M("vorgestern means …", ["the day before yesterday", "the day after tomorrow", "last week"], "vor-gestern = before yesterday."),
      M("die Geschwister means …", ["siblings", "grandparents", "cousins"], "Brothers and sisters together."),
      M("selten means …", ["seldom", "often", "always"], "nie < selten < manchmal < oft < immer."),
      M("Which noun is feminine?", ["Nacht", "Abend", "Morgen"], "die Nacht is the exception among times of day."),
    ],
  });

  T({
    id: "a1-phrases", title: "Introductions & phrases", de: "Vorstellung und Redemittel", src: "HAND WRITTEN NOTES p. 189–192, 222–232",
    summary: "Introduce yourself, small talk, letter openings and closings.",
    sections: [
      { h: "Vorstellung (introducing yourself)", p: ex([["Wie heißt du? / Wie ist dein Name?", "Ich heiße … / Mein Name ist …"], ["Wie alt bist du?", "Ich bin … Jahre alt."], ["Woher kommst du?", "Ich komme aus …"], ["Wo wohnst du?", "Ich wohne in …"], ["Was bist du von Beruf?", "Ich bin … (von Beruf)."], ["Wie viele Geschwister hast du?", "Ich habe einen Bruder / keine Geschwister (= Ich bin Einzelkind)."], ["Bist du verheiratet?", "Ja, ich bin verheiratet. / Nein, ich bin nicht verheiratet."], ["Was sind deine Hobbys?", "Meine Hobbys sind Musik hören und Bücher lesen."], ["Warum lernst du Deutsch?", "…, weil ich in Deutschland studieren will."]]) },
      { h: "Small talk", p: ex([["Wie geht's? — Danke, sehr gut. / Gut. / Naja, es geht. / Ach, nicht so gut.", "How are you? — Very well / fine / so-so / not so good."], ["Entschuldigung!", "Excuse me / sorry."], ["Wie bitte?", "Pardon?"], ["Noch einmal, bitte.", "Once more, please."], ["Bitte sprechen Sie langsamer.", "Please speak more slowly."], ["Einen Moment, bitte.", "Just a moment, please."], ["Leider nicht.", "I'm afraid not."]]) },
      { h: "Goodbyes and wishes", p: ex([["Auf Wiedersehen / Tschüss", "Goodbye / bye"], ["Bis bald / Bis morgen", "See you soon / tomorrow"], ["Schönes Wochenende!", "Have a nice weekend!"], ["Gute Reise!", "Have a good trip!"], ["Viel Glück! / Alles Gute!", "Good luck! / All the best!"], ["Viel Spaß!", "Have fun!"]]) },
      { h: "Letters (Schreiben)", p: tbl(["", "Informal", "Formal"], [["Opening", "Liebe Anna, / Lieber Max,", "Sehr geehrte Frau …, / Sehr geehrter Herr …,"], ["Closing", "Viele Grüße", "Mit freundlichen Grüßen"]]) },
    ],
    qs: [
      M("“Wie heißt du?” — answer:", ["Ich heiße Varun.", "Ich bin heiße Varun.", "Mein heiße ist Varun."], "Ich heiße … or Mein Name ist …"),
      M("“Was bist du von Beruf?” asks about …", ["your job", "your age", "your hobbies"], "Beruf = profession."),
      M("“I have no siblings.”", ["Ich habe keine Geschwister.", "Ich habe nicht Geschwister.", "Ich bin keine Geschwister."], "kein negates the noun."),
      M("“Ich bin Einzelkind” means …", ["I am an only child", "I am single", "I am a child"], "Einzelkind = only child."),
      M("“Wie bitte?” means …", ["Pardon?", "How are you?", "Please"], "Used when you didn't hear or understand."),
      M("“Bitte sprechen Sie langsamer.”", ["Please speak more slowly.", "Please speak louder.", "Please repeat that."], "langsamer = slower."),
      M("“Viel Glück!”", ["Good luck!", "Have fun!", "Get well soon!"], "Glück = luck, happiness."),
      M("“Naja, es geht.”", ["Well, so-so.", "It's going now.", "Yes, let's go."], "A neutral answer to Wie geht's?"),
      M("Formal letter opening:", ["Sehr geehrte Frau Schmidt,", "Liebe Frau Schmidt,", "Hallo Frau Schmidt,"], "Sehr geehrte/r for formal letters."),
      M("Formal letter closing:", ["Mit freundlichen Grüßen", "Viele Grüße", "Tschüss"], "Viele Grüße is for informal letters."),
      F("Ich lerne Deutsch, weil ich in Deutschland studieren ___. (want)", "will", "Modal goes to the end after weil."),
      F("Woher kommst du? — Ich komme ___ Indien.", "aus", "aus for origin."),
    ],
  });
})();
