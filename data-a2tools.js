/* Lernheft content: Netzwerk neu A2 helpers, Kursbuch irregular verbs, Goethe-Zertifikat A2 exam prep.
   Sources: NOTES\A2 — Kursbuch, Übungsbuch (Lernwortschatz, Prüfungstraining, Redemittel), exam-prep books. */
(function () {
  const LH = window.LH;
  const { tbl, ex, M, F } = LH;

  // ---------- where things are in the A2 folder ----------
  const A2 = "NOTES\\A2";
  LH.A2BOOKS = {
    kb: "Books\\Course\\NETZWERK NEU A2 KURSBUCH.pdf",
    ub: "Books\\Course\\NETZWERK NEU A2 UBUNGSBUCH.pdf",
    gl: "Books\\Course\\NETZWERK NEU A2 GLOSSAR.pdf",
  };

  // Anuj Sir A2 topics that belong inside a Netzwerk chapter: topic id -> chapter numbers
  LH.a2Merge = {
    "a2-genitive": [1], "a2-past": [2, 6], "a2-comparison": [3], "a2-reflexive": [4],
    "a2-adjective": [5, 6], "a2-indirect": [7], "a2-wechsel": [10],
    "a2-fixedprep": [11], "a2-woprep": [11], "a2-relative": [12], "a2-indefinite": [12],
  };
  // Review units in the Kursbuch: Plattform n covers chapters
  LH.PLATTFORM = { p1: [1, 2, 3], p2: [4, 5, 6], p3: [7, 8, 9], p4: [10, 11, 12] };

  // ---------- vocabulary parsing ----------
  // Entries look like "die Ausbildung, -en = training" or "ab|schließen, hat abgeschlossen = to finish".
  const UML = { a: "ä", o: "ö", u: "ü", A: "Ä", O: "Ö", U: "Ü" };
  function umlaut(w) {
    const m = w.match(/^(.*?)(au|Au|a|o|u|A|O|U)([^aeiouäöüAEIOUÄÖÜ]*(?:e[^aeiouäöü]*)?)$/);
    if (!m) return w;
    const [, pre, v, rest] = m;
    return pre + (v.toLowerCase() === "au" ? (v[0] === "A" ? "Äu" : "äu") : UML[v]) + rest;
  }
  function plural(word, mark) {
    if (!mark) return null;
    mark = mark.trim();
    if (/^\(Sg\.?\)$/.test(mark)) return null;
    if (/^[A-ZÄÖÜ]/.test(mark)) return mark; // full irregular plural written out
    if (mark === "-") return word;
    if (mark.startsWith("¨")) return umlaut(word) + mark.slice(1);
    if (mark.startsWith("-")) return word + mark.slice(1);
    return null;
  }
  LH.parseVocab = function (lines) {
    return lines.map((s) => {
      const [de, en] = s.split(" = ");
      const m = de.match(/^(der|die|das) ([^,(]+?)(?:, ([^ ]+))?(?: \((Sg\.|Pl\.)\))?$/);
      if (!m) return { de, en };
      const [, art, word, mark, num] = m;
      return { de, en, art, word, pl: num === "Pl." ? null : plural(word, mark), plOnly: num === "Pl." };
    });
  };
  const ARTS = ["der", "die", "das"];
  LH.vocabQs = function (n, list) {
    const out = [];
    list.forEach((v) => {
      if (!v.art || v.plOnly) return;
      const key = v.word.replace(/\s+/g, "_");
      out.push({ id: `voc:k${n}:${key}:art`, k: "mc", q: `___ ${v.word} — ${v.en}`, o: [v.art, ...ARTS.filter((a) => a !== v.art)], x: `${v.art} ${v.word}${v.pl ? ` · plural: die ${v.pl}` : ""}.` });
      if (v.pl) out.push({ id: `voc:k${n}:${key}:pl`, k: "fill", q: `Plural: ${v.art} ${v.word} → die ___ (${v.en})`, a: [v.pl, `die ${v.pl}`], x: `${v.art} ${v.word}, die ${v.pl}.`, cs: false });
    });
    return out;
  };
  LH.vocabTable = function (list) {
    const rows = list.map((v) => `<tr><td>${v.art ? `<b class="${LH.g(v.art)}">${v.art}</b> ${v.de.slice(v.art.length + 1)}` : v.de}</td><td>${v.en}</td></tr>`).join("");
    return `<div class="tw"><table class="vocab"><thead><tr><th>Deutsch</th><th>English</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  };

  // ---------- chapter builder ----------
  // def: { n, title, theme, summary, kb:[from,to], ub:[from,to], goals, grammar:[{h,p}], phrases:[[heading,[...]]],
  //        sound, strategy, culture, vocab:[...], qs, cards }
  LH.CH = function (def) {
    const n = def.n;
    const words = LH.parseVocab(def.vocab || []);
    const half = n <= 6 ? "1-6" : "7-12";
    const cd = n <= 6 ? "A2.1" : "A2.2";
    const books = `<ul class="books">
      <li><b>Kursbuch</b> p. ${def.kb[0]}–${def.kb[1]} <span class="muted">(PDF p. ${def.kb[0] + 2}–${def.kb[1] + 2})</span> · grammar box “Grammatik kurz und klar” on p. ${def.kb[1]}</li>
      <li><b>Übungsbuch</b> p. ${def.ub[0]}–${def.ub[1]} <span class="muted">(PDF p. ${def.ub[0] + 2}–${def.ub[1] + 2})</span> · “Das kann ich” and Lernwortschatz at the end of the chapter</li>
      <li><b>Answers</b> · Answers\\Course\\Netzwerk Neu A2 KB ${half}.pdf and … UB ${half}.pdf</li>
      <li><b>Audio</b> · Hören\\Course\\Netzwerk neu KB ${cd} (Kursbuch) and Netzwerk neu AB ${cd} (Übungsbuch) — track numbers are printed next to each exercise</li>
      <li><b>Transcripts</b> · Transcript\\Course\\NWneu_A2_KB_K${half}_transkript_audio.pdf, …UeB_K${half}…, and the video transcript</li>
    </ul>`;
    const sections = [...def.grammar];
    if (def.phrases) sections.push({ h: "Useful phrases (Redemittel)", p: def.phrases.map(([h, list]) => `<h3 class="sub">${h}</h3>${ex(list.map((p) => (Array.isArray(p) ? p : [p, ""])))}`).join("") });
    if (def.sound || def.strategy) sections.push({ h: "Pronunciation & strategy", p: [def.sound && `<p><b>Aussprache:</b> ${def.sound}</p>`, def.strategy && `<p><b>Strategie:</b> ${def.strategy}</p>`].filter(Boolean).join("") });
    if (def.culture) sections.push({ h: "Landeskunde", p: `<p>${def.culture}</p>` });
    if (words.length) sections.push({ h: `Lernwortschatz · ${words.length} words`, p: `<details><summary>Show the word list</summary>${LH.vocabTable(words)}</details><p class="muted" style="font-size:.88rem">From the Übungsbuch Lernwortschatz for this chapter (English by Lernheft). Drill articles and plurals with the button below.</p>` });
    sections.push({ h: "In your A2 folder", p: books });
    LH.topics.push({
      id: `nw-k${n}`, level: "A2", group: "book", ch: n,
      title: def.title, de: `Kapitel ${n} · ${def.theme}`,
      src: `Netzwerk neu A2 · KB p. ${def.kb[0]}–${def.kb[1]} · ÜB p. ${def.ub[0]}–${def.ub[1]}`,
      summary: def.summary, goals: def.goals, sections, qs: def.qs, gen: def.gen,
      words, vgen: () => LH.vocabQs(n, words),
      cards: def.cards || [],
      cardsGen: () => words.map((v) => [v.de, v.en]),
    });
  };

  // ---------- Kursbuch p. 164: unregelmäßige Verben ----------
  // [infinitive, er-form, Perfekt, meaning]; "hat/ist" means both are possible
  LH.KBVERBS = [
    ["ab|heben", "er hebt ab", "hat abgehoben", "to withdraw (money), lift"], ["an|fangen", "er fängt an", "hat angefangen", "to begin"],
    ["aus|steigen", "er steigt aus", "ist ausgestiegen", "to get off"], ["behalten", "er behält", "hat behalten", "to keep"],
    ["bekommen", "er bekommt", "hat bekommen", "to get, receive"], ["benehmen", "er benimmt", "hat benommen", "to behave (sich)"],
    ["beraten", "er berät", "hat beraten", "to advise"], ["beschreiben", "er beschreibt", "hat beschrieben", "to describe"],
    ["besitzen", "er besitzt", "hat besessen", "to own"], ["bestehen", "er besteht", "hat bestanden", "to pass (an exam)"],
    ["bewerben", "er bewirbt", "hat beworben", "to apply (sich)"], ["bieten", "er bietet", "hat geboten", "to offer"],
    ["bitten", "er bittet", "hat gebeten", "to ask, request"], ["bleiben", "er bleibt", "ist geblieben", "to stay"],
    ["brechen", "er bricht", "hat/ist gebrochen", "to break"], ["bringen", "er bringt", "hat gebracht", "to bring"],
    ["denken", "er denkt", "hat gedacht", "to think"], ["ein|laden", "er lädt ein", "hat eingeladen", "to invite"],
    ["ein|steigen", "er steigt ein", "ist eingestiegen", "to get on"], ["empfangen", "er empfängt", "hat empfangen", "to receive, welcome"],
    ["empfehlen", "er empfiehlt", "hat empfohlen", "to recommend"], ["entlassen", "er entlässt", "hat entlassen", "to dismiss, fire"],
    ["entscheiden", "er entscheidet", "hat entschieden", "to decide"], ["erhalten", "er erhält", "hat erhalten", "to receive"],
    ["erkennen", "er erkennt", "hat erkannt", "to recognise"], ["erschließen", "er erschließt", "hat erschlossen", "to work out (meaning)"],
    ["essen", "er isst", "hat gegessen", "to eat"], ["fahren", "er fährt", "ist gefahren", "to drive, go"],
    ["fallen", "er fällt", "ist gefallen", "to fall"], ["fern|sehen", "er sieht fern", "hat ferngesehen", "to watch TV"],
    ["finden", "er findet", "hat gefunden", "to find"], ["fliegen", "er fliegt", "ist geflogen", "to fly"],
    ["geben", "er gibt", "hat gegeben", "to give"], ["gefallen", "er gefällt", "hat gefallen", "to please (gefällt mir)"],
    ["gehen", "er geht", "ist gegangen", "to go"], ["gelten", "er gilt", "hat gegolten", "to be valid"],
    ["genießen", "er genießt", "hat genossen", "to enjoy"], ["gewinnen", "er gewinnt", "hat gewonnen", "to win"],
    ["gießen", "er gießt", "hat gegossen", "to water, pour"], ["haben", "er hat", "hat gehabt", "to have"],
    ["halten", "er hält", "hat gehalten", "to hold, stop"], ["hängen", "er hängt", "hat gehangen", "to hang (be hanging)"],
    ["heißen", "er heißt", "hat geheißen", "to be called"], ["helfen", "er hilft", "hat geholfen", "to help"],
    ["herunter|laden", "er lädt herunter", "hat heruntergeladen", "to download"], ["hinterlassen", "er hinterlässt", "hat hinterlassen", "to leave (a message)"],
    ["hoch|laden", "er lädt hoch", "hat hochgeladen", "to upload"], ["kennen", "er kennt", "hat gekannt", "to know (person, place)"],
    ["klingen", "er klingt", "hat geklungen", "to sound"], ["kommen", "er kommt", "ist gekommen", "to come"],
    ["lassen", "er lässt", "hat gelassen", "to let, leave"], ["laufen", "er läuft", "ist gelaufen", "to run, walk"],
    ["leid|tun", "es tut leid", "hat leidgetan", "to be sorry"], ["leihen", "er leiht", "hat geliehen", "to lend, borrow"],
    ["lesen", "er liest", "hat gelesen", "to read"], ["liegen", "er liegt", "hat/ist gelegen", "to lie (be lying)"],
    ["mit|bringen", "er bringt mit", "hat mitgebracht", "to bring along"], ["mögen", "er mag", "hat gemocht", "to like"],
    ["nehmen", "er nimmt", "hat genommen", "to take"], ["nennen", "er nennt", "hat genannt", "to name"],
    ["raten", "er rät", "hat geraten", "to guess, advise"], ["reiten", "er reitet", "ist geritten", "to ride (a horse)"],
    ["riechen", "er riecht", "hat gerochen", "to smell"], ["rufen", "er ruft", "hat gerufen", "to call"],
    ["runter|laden", "er lädt runter", "hat runtergeladen", "to download (informal)"], ["scheinen", "er scheint", "hat geschienen", "to shine, seem"],
    ["schießen", "er schießt", "hat geschossen", "to shoot"], ["schlafen", "er schläft", "hat geschlafen", "to sleep"],
    ["schließen", "er schließt", "hat geschlossen", "to close"], ["schneiden", "er schneidet", "hat geschnitten", "to cut"],
    ["schreiben", "er schreibt", "hat geschrieben", "to write"], ["schwimmen", "er schwimmt", "ist geschwommen", "to swim"],
    ["sehen", "er sieht", "hat gesehen", "to see"], ["sein", "er ist", "ist gewesen", "to be"],
    ["singen", "er singt", "hat gesungen", "to sing"], ["sitzen", "er sitzt", "hat/ist gesessen", "to sit"],
    ["sprechen", "er spricht", "hat gesprochen", "to speak"], ["statt|finden", "es findet statt", "hat stattgefunden", "to take place"],
    ["stehen", "er steht", "hat/ist gestanden", "to stand"], ["sterben", "er stirbt", "ist gestorben", "to die"],
    ["stinken", "er stinkt", "hat gestunken", "to stink"], ["streiten", "er streitet", "hat gestritten", "to argue"],
    ["teil|nehmen", "er nimmt teil", "hat teilgenommen", "to take part"], ["tragen", "er trägt", "hat getragen", "to carry, wear"],
    ["treffen", "er trifft", "hat getroffen", "to meet"], ["trinken", "er trinkt", "hat getrunken", "to drink"],
    ["tun", "er tut", "hat getan", "to do"], ["überweisen", "er überweist", "hat überwiesen", "to transfer (money)"],
    ["unterhalten", "er unterhält", "hat unterhalten", "to entertain; sich ~ to chat"], ["unternehmen", "er unternimmt", "hat unternommen", "to do (an activity)"],
    ["unterschreiben", "er unterschreibt", "hat unterschrieben", "to sign"], ["unterstreichen", "er unterstreicht", "hat unterstrichen", "to underline"],
    ["verbinden", "er verbindet", "hat verbunden", "to connect"], ["verbringen", "er verbringt", "hat verbracht", "to spend (time)"],
    ["vergehen", "es vergeht", "ist vergangen", "to pass (time)"], ["vergessen", "er vergisst", "hat vergessen", "to forget"],
    ["vergleichen", "er vergleicht", "hat verglichen", "to compare"], ["verlieren", "er verliert", "hat verloren", "to lose"],
    ["verschieben", "er verschiebt", "hat verschoben", "to postpone"], ["versprechen", "er verspricht", "hat versprochen", "to promise"],
    ["verstehen", "er versteht", "hat verstanden", "to understand"], ["vor|schlagen", "er schlägt vor", "hat vorgeschlagen", "to suggest"],
    ["waschen", "er wäscht", "hat gewaschen", "to wash"], ["weh|tun", "es tut weh", "hat wehgetan", "to hurt"],
    ["werden", "er wird", "ist geworden", "to become"], ["werfen", "er wirft", "hat geworfen", "to throw"],
    ["wiegen", "er wiegt", "hat gewogen", "to weigh"], ["wissen", "er weiß", "hat gewusst", "to know (a fact)"],
    ["ziehen", "er zieht", "hat/ist gezogen", "to pull; ist ~ to move"],
  ];
  const plain = (s) => s.replace("|", "");
  // vowel change in the er-form? (fährt, gibt, liest ...) — compare stems without the separable prefix
  const changes = (inf, er) => {
    const verb = plain(inf.includes("|") ? inf.split("|")[1] : inf);
    const form = er.split(" ")[1];
    const stem = verb.replace(/e?n$/, "");
    return !form.startsWith(stem);
  };

  LH.topics.push({
    id: "a2-kbverbs", level: "A2", group: "tool",
    title: "Irregular verbs", de: "Unregelmäßige Verben (Kursbuch)", src: "Netzwerk neu A2 · Kursbuch p. 164",
    summary: `All ${LH.KBVERBS.length} verbs from the Kursbuch list: er-form and Perfekt with haben or sein.`,
    sections: [
      { h: "How to learn them", p: `<p>The Kursbuch lists every irregular verb from A1 and A2 in three forms: <b>infinitive, er-form, Perfekt</b> — for example <i>an|fangen, er fängt an, hat angefangen</i>. Learn all three together. The er-form shows a vowel change (a→ä, e→i/ie), the Perfekt shows <b>haben</b> or <b>sein</b>.</p>${ex([["sein: movement from A to B, or change of state", "fahren, fliegen, gehen, kommen, laufen, aus|steigen, ein|steigen, werden, sterben, vergehen"], ["sein: also bleiben, sein, passieren", "ist geblieben, ist gewesen, ist passiert"], ["both possible", "liegen, sitzen, stehen: hat (North) / ist (South Germany, Austria, Switzerland); brechen, ziehen: hat (something), ist (moved / broke)"]])}` },
      { h: "The full list", p: `<details><summary>Show all ${LH.KBVERBS.length} verbs</summary>${tbl(["Infinitive", "er-form", "Perfekt", "Meaning"], LH.KBVERBS.map((v) => [v[0], v[1], v[2], v[3]]))}</details>` },
    ],
    qs: [],
    gen: () => LH.KBVERBS.flatMap(([inf, er, perf, mean]) => {
      const base = plain(inf);
      const out = [];
      const [aux, part] = perf.split(" ");
      const alts = aux === "hat/ist" ? [`hat ${part}`, `ist ${part}`, part] : [perf, part];
      out.push({ id: `kbv:perf:${base}`, k: "fill", q: `Perfekt: ${inf} (${mean}) → er ___`, a: alts, x: `${inf}, ${er}, ${perf}.` });
      if (changes(inf, er)) out.push({ id: `kbv:pres:${base}`, k: "fill", q: `Präsens: ${inf} (${mean}) → ___ (er-form)`, a: [er, er.replace(/^(er|es) /, "")], x: `${er} — this verb changes its vowel in the du- and er-form.` });
      if (aux !== "hat/ist") {
        const other = aux === "hat" ? "ist" : "hat";
        out.push({ id: `kbv:aux:${base}`, k: "mc", q: `${inf} (${mean}) — Perfekt with …`, o: [`${aux} ${part}`, `${other} ${part}`], x: `${perf}.${aux === "ist" ? " sein: movement or change of state (or bleiben/sein)." : ""}` });
      }
      return out;
    }),
    cardsGen: () => LH.KBVERBS.map(([inf, er, perf, mean]) => [`${inf} <span class="en">${mean}</span>`, `${er}, ${perf}`]),
  });

  // ---------- Goethe-Zertifikat A2 ----------
  const P = (h, list) => `<h3 class="sub">${h}</h3>${ex(list)}`;
  LH.topics.push({
    id: "a2-goethe", level: "A2", group: "tool",
    title: "Goethe-Zertifikat A2", de: "Prüfungsvorbereitung", src: "Übungsbuch Prüfungstraining p. 42–45, 82–85, 122–125, 162–165 · exam-prep books in A2\\Books\\Exam Prep",
    summary: "The four parts of the exam, what each task looks like, and how to tackle it.",
    sections: [
      { h: "The exam at a glance", p: tbl(["Part", "Time", "Tasks", "Points"], [
        ["Lesen (reading)", "30 min", "4 parts, 20 tasks", "25"],
        ["Hören (listening)", "about 30 min", "4 parts, 20 tasks", "25"],
        ["Schreiben (writing)", "30 min", "2 short texts", "25"],
        ["Sprechen (speaking)", "about 15 min, in pairs", "3 parts", "25"],
      ], "Pass: 60 of 100 points in total. Check the current rules on goethe.de before you register.") },
      { h: "Lesen — reading", p: ex([
        ["Teil 1 · Zeitungstext", "A short newspaper text; 5 tasks with a/b/c. Read the tasks first, then find the matching place in the text."],
        ["Teil 2 · Infotafel / Wegweiser", "A floor guide (Erdgeschoss, 1. Stock …) or information board; 5 situations, choose a/b/c. One answer is often “anderer Stock”."],
        ["Teil 3 · E-Mail", "A personal e-mail; 5 tasks with a/b/c."],
        ["Teil 4 · Anzeigen", "6 small ads, 5 people looking for something. For one person there is no matching ad — mark X."],
      ]) },
      { h: "Hören — listening", p: ex([
        ["Teil 1 · 5 kurze Texte (zweimal)", "Announcements, phone messages, radio — a/b/c. Listen for times, places, numbers."],
        ["Teil 2 · Gespräch (einmal)", "One conversation; match 5 people or days to pictures a–i. Each picture only once."],
        ["Teil 3 · 5 kurze Gespräche (einmal)", "Choose the right picture a/b/c for each question."],
        ["Teil 4 · Interview (zweimal)", "A radio interview; 5 statements, Ja or Nein."],
      ]) },
      { h: "Schreiben — writing", p: ex([
        ["Teil 1 · SMS, 20–30 words", "Write to a friend (du). Three points are given — answer all three. Start “Hallo …,” and end “Viele Grüße” / “Bis bald”."],
        ["Teil 2 · E-Mail, 30–40 words", "Often formal (Sie): “Sehr geehrte Frau …,” … “Mit freundlichen Grüßen”. Again three points — one or two sentences each."],
        ["Tip", "Use weil, dass, wenn, aber, deshalb to link ideas. Check verb position and capital letters on nouns. Write roughly the required number of words."],
      ]) + `<p>Practise both in the <button class="linkish" data-go="exam">Exam tab</button> — Claude can check your text.</p>` },
      { h: "Sprechen — speaking", p: ex([
        ["Teil 1 · Fragen zur Person", "You get 4 cards with topics (e.g. Hobby? Sprachen? Wohnort?). Ask your partner a question with each card and answer theirs."],
        ["Teil 2 · Von sich erzählen", "A card with a question (e.g. Was machen Sie am Wochenende?) and four prompts around it. Talk about yourself for about a minute."],
        ["Teil 3 · Gemeinsam etwas planen", "You and your partner each have a diary for the same day. Find a time to do something together: suggest, refuse, give reasons, agree."],
      ]) + P("Phrases for Teil 3", [["Hast du am Samstag um 10 Uhr Zeit?", "Do you have time at 10 on Saturday?"], ["Um 10 Uhr kann ich leider nicht, da muss ich …", "I can't at 10, I have to …"], ["Wie wäre es um 14 Uhr?", "How about 2 pm?"], ["Ja, das passt mir gut. / Einverstanden.", "Yes, that suits me. / Agreed."], ["Wollen wir nicht lieber …?", "Shall we … instead?"]]) },
      { h: "telc Deutsch A2 (Start Deutsch 2) — if you choose telc instead", p: ex([
        ["Hören", "about 20 min · Teil 1 telephone messages, Teil 2 radio infos (heard once), Teil 3 a conversation"],
        ["Lesen + Schreiben", "50 min together · Lesen: newspaper report (richtig/falsch), signs, ads; Schreiben Teil 1 fill in a form, Teil 2 a short message of about 40 words (3 of 4 points)"],
        ["Sprechen", "Teil 1 introduce yourself, Teil 2 everyday conversation with question-word cards, Teil 3 plan something together"],
      ]) },
      { h: "Practice material in your folder", p: `<ul class="books">
        <li><b>Übungsbuch Prüfungstraining</b> after chapters 3, 6, 9, 12 (ÜB p. 42, 82, 122, 162) — one Goethe or telc task per part, with audio.</li>
        <li><b>Fit fürs Goethe-Zertifikat A2</b> · Books\\Exam Prep\\Fit Furs A2.pdf — training by exam part plus a full simulation. Audio: Hören\\Exam Prep\\Fit Fürs Goethe-Zertifikat A2. Answers: Answers\\Exam Prep\\FIT FURS A2 ANSWERS.pdf</li>
        <li><b>Mit Erfolg zum Goethe-Zertifikat A2</b> · Books\\Exam Prep\\Mit Erfolg A2.pdf — answers in A2 Miterfolg Answer sheet.pdf</li>
        <li><b>Prüfungstraining Goethe-Zertifikat A2</b> · Books\\Exam Prep\\Prufungstraining A2.pdf — audio in Hören\\Exam Prep\\Goethe-Zertifikat A2 Prüfungstraining, solutions in Answers\\Exam Prep</li>
        <li><b>telc</b> · Books\\TELC — Mit Erfolg tests and the Start Deutsch 2 Prüfungstraining (answers + transcripts in A2 TELC PRUFUNGS ANSWERS.pdf; audio zipped in Hören\\TELC AUDIO)</li>
      </ul><p>Log your practice-test scores in the <button class="linkish" data-go="exam">Exam tab</button> to see which part needs work.</p>` },
    ],
    qs: [
      M("How many points do you need to pass the Goethe-Zertifikat A2?", ["60 of 100", "50 of 100", "75 of 100"], "60 points in total; each of the four parts is worth 25."),
      M("Schreiben Teil 1 (SMS): how long should your text be?", ["20–30 words", "30–40 words", "about 80 words"], "Teil 1 is a short SMS of 20–30 words; Teil 2 is an e-mail of 30–40 words."),
      M("Schreiben Teil 2 (E-Mail): how long?", ["30–40 words", "20–30 words", "100 words"], "30–40 words, three points."),
      M("Hören Teil 1 — how often do you hear each text?", ["twice", "once", "three times"], "Teil 1 and Teil 4 are played twice; Teil 2 and 3 only once."),
      M("Hören Teil 2 and Teil 3 — how often do you hear them?", ["once", "twice", "as often as you like"], "Only once — read the tasks carefully before the audio starts."),
      M("Lesen Teil 4: six ads, five people. What do you do if no ad fits a person?", ["Mark X", "Choose the closest ad", "Leave it empty"], "One task has no solution — mark X."),
      M("Sprechen Teil 1: what do you do with the cards?", ["Ask your partner a question with each word and answer their questions", "Describe a picture", "Give a short presentation"], "Teil 1 = Fragen zur Person: e.g. card “Hobby?” → Was ist Ihr Hobby?"),
      M("Sprechen Teil 3: what is the task?", ["Find a time together using two diaries", "Talk about yourself for a minute", "Read a text aloud"], "Gemeinsam etwas planen: suggest, decline with a reason, agree."),
      M("A formal e-mail starts with …", ["Sehr geehrte Frau Weber,", "Hallo Frau Weber!", "Liebe Weber,"], "Formal: Sehr geehrte Frau … / Sehr geehrter Herr … — and ends Mit freundlichen Grüßen."),
      M("An informal SMS to a friend ends with …", ["Viele Grüße / Liebe Grüße / Bis bald", "Mit freundlichen Grüßen", "Hochachtungsvoll"], "Informal: Viele Grüße, Liebe Grüße, Bis bald, LG."),
      M("Lesen Teil 2 (Infotafel). You want to buy a printer. The board says: “2. Stock: Computer, Handys, Drucker · 3. Stock: Sport”. Where do you go?", ["2. Stock", "3. Stock", "anderer Stock"], "Drucker = printer → 2nd floor."),
      M("Infotafel: “EG: Lebensmittel · 1. Stock: Damenmode · 2. Stock: Herrenmode”. You need a present for your father: a shirt.", ["2. Stock", "1. Stock", "Erdgeschoss"], "Herrenmode = men's clothing."),
      M("Infotafel: “EG: Information, Kasse · 1. Stock: Bücher · 2. Stock: Spielwaren”. You want a children's book.", ["1. Stock", "2. Stock", "anderer Stock"], "A children's book is still a book — Bücher. Don't be tricked by “Kinder”."),
      M("Anzeigen: Ben joggt gern, möchte aber nicht allein laufen. Which ad fits?", ["Laufgruppe sucht Mitglieder — Mo, Mi, Fr", "Neues Fitness-Studio, 24 Stunden geöffnet", "Schwimmbad nach Renovierung wieder offen"], "He wants company for running → the running group."),
      M("SMS task: “Sie können nicht zum Kino kommen. Entschuldigen Sie sich, sagen Sie warum, schlagen Sie einen neuen Termin vor.” Which text covers all 3 points?", ["Hallo Tim, tut mir leid, ich kann heute nicht ins Kino kommen. Ich muss lange arbeiten. Hast du am Freitag Zeit? Viele Grüße, Ana", "Hallo Tim, ich kann heute nicht kommen. Viele Grüße, Ana", "Hallo Tim, der Film ist toll. Hast du am Freitag Zeit? Ana"], "Sorry + reason + new date — all three points, about 25 words."),
      F("Sprechen Teil 1, card “Wohnort?” — ask the question: ___ wohnen Sie?", "Wo", "Wo wohnen Sie? — Ich wohne in …"),
      F("Sprechen Teil 1, card “Geburtstag?” — ___ haben Sie Geburtstag?", "Wann", "Wann haben Sie Geburtstag? — Am 3. Mai."),
      F("Sprechen Teil 1, card “Sprachen?” — Welche Sprachen ___ Sie?", "sprechen", "Welche Sprachen sprechen Sie?"),
      F("Sprechen Teil 3: decline politely — Um 11 Uhr kann ich leider ___, da habe ich einen Termin.", "nicht", "kann ich leider nicht + reason."),
      F("Sprechen Teil 3: suggest a time — Wie ___ es um 15 Uhr? (Konjunktiv II)", "wäre|waere", "Wie wäre es um 15 Uhr? = How about 3 pm?"),
    ],
    cards: [
      ["Sprechen T1 · Name?", "Wie heißen Sie? — Ich heiße …"], ["Sprechen T1 · Alter?", "Wie alt sind Sie? — Ich bin … Jahre alt."],
      ["Sprechen T1 · Land?", "Woher kommen Sie? — Ich komme aus …"], ["Sprechen T1 · Wohnort?", "Wo wohnen Sie? — Ich wohne in …"],
      ["Sprechen T1 · Sprachen?", "Welche Sprachen sprechen Sie? — Ich spreche …"], ["Sprechen T1 · Beruf?", "Was sind Sie von Beruf? — Ich bin … / Ich arbeite als …"],
      ["Sprechen T1 · Hobby?", "Was ist Ihr Hobby? / Was machen Sie in Ihrer Freizeit? — Ich lese gern …"], ["Sprechen T1 · Familie?", "Haben Sie Geschwister / Kinder? — Ja, ich habe …"],
      ["Sprechen T1 · Wohnung?", "Wohnen Sie in einer Wohnung oder in einem Haus? — Ich wohne in einer Wohnung mit …"], ["Sprechen T1 · Sport?", "Machen Sie gern Sport? Welchen? — Ja, ich spiele …"],
      ["Sprechen T1 · Arbeit?", "Wo arbeiten Sie? / Was machen Sie bei der Arbeit? — Ich arbeite bei …"], ["Sprechen T1 · Lieblingsessen?", "Was essen Sie am liebsten? — Am liebsten esse ich …"],
      ["Sprechen T2 · Was machen Sie am Wochenende? (mit wem? wo? wann? warum?)", "Am Wochenende schlafe ich oft lange. Am Samstag treffe ich meistens Freunde in der Stadt, weil … Am Sonntag …"],
      ["Sprechen T2 · Wie fahren Sie zur Arbeit / zur Uni? (Verkehrsmittel, wie lange, Vorteile, Nachteile)", "Ich fahre meistens mit der S-Bahn. Die Fahrt dauert 30 Minuten. Das ist praktisch, weil … Aber manchmal hat der Zug Verspätung."],
      ["Sprechen T2 · Was essen Sie gern? (Frühstück, Lieblingsessen, Restaurant, kochen)", "Zum Frühstück esse ich … Mein Lieblingsessen ist … Ich koche gern / nicht so gern, weil …"],
      ["Sprechen T3 · Vorschlag machen", "Hast du am … um … Zeit? / Wollen wir um … ? / Wie wäre es um …?"],
      ["Sprechen T3 · ablehnen", "Um … kann ich leider nicht, da muss ich … / Das geht bei mir leider nicht."],
      ["Sprechen T3 · zustimmen", "Ja, das passt mir gut. / Super, das machen wir. / Einverstanden."],
      ["Schreiben · Anfang formell / informell", "Sehr geehrte Frau …, / Sehr geehrter Herr …, — Liebe Anna, / Lieber Tom, / Hallo …,"],
      ["Schreiben · Schluss formell / informell", "Mit freundlichen Grüßen — Viele Grüße / Liebe Grüße / Bis bald"],
    ],
  });

  // ---------- writing tasks for the Exam tab (original tasks in exam format) ----------
  LH.WRITING = [
    { id: "w1", part: "Goethe Schreiben Teil 1", words: [20, 30], reg: "informal", task: "Sie sind mit Ihrem Freund Jonas um 19 Uhr vor dem Kino verabredet. Sie kommen zu spät. Schreiben Sie Jonas eine SMS.", points: ["Entschuldigen Sie sich.", "Schreiben Sie, warum Sie zu spät kommen.", "Schlagen Sie vor, was Sie jetzt machen."] },
    { id: "w2", part: "Goethe Schreiben Teil 1", words: [20, 30], reg: "informal", task: "Ihre Freundin Lena zieht am Samstag um. Sie möchten helfen. Schreiben Sie Lena eine SMS.", points: ["Sagen Sie, dass Sie helfen.", "Schreiben Sie, was Sie mitbringen.", "Fragen Sie, wann Sie kommen sollen."] },
    { id: "w3", part: "Goethe Schreiben Teil 1", words: [20, 30], reg: "informal", task: "Sie sind krank und können morgen nicht zum Deutschkurs kommen. Schreiben Sie Ihrem Kollegen Ali aus dem Kurs eine SMS.", points: ["Schreiben Sie, warum Sie nicht kommen.", "Fragen Sie nach den Hausaufgaben.", "Schlagen Sie ein Treffen zum Lernen vor."] },
    { id: "w4", part: "Goethe Schreiben Teil 2", words: [30, 40], reg: "formal", task: "In Ihrer Wohnung funktioniert die Heizung nicht. Schreiben Sie Ihrer Vermieterin, Frau Berger, eine E-Mail.", points: ["Beschreiben Sie das Problem.", "Fragen Sie, wann ein Techniker kommen kann.", "Schreiben Sie, wann Sie zu Hause sind."] },
    { id: "w5", part: "Goethe Schreiben Teil 2", words: [30, 40], reg: "informal", task: "Ihre Freundin Sara hat Sie zu ihrer Geburtstagsparty am Samstag eingeladen. Schreiben Sie Sara eine E-Mail.", points: ["Bedanken Sie sich für die Einladung.", "Sagen Sie, dass Sie kommen, aber später.", "Fragen Sie, was Sie mitbringen können."] },
    { id: "w6", part: "Goethe Schreiben Teil 2", words: [30, 40], reg: "formal", task: "Sie möchten an einer Sprachschule einen Abendkurs Deutsch besuchen. Schreiben Sie eine E-Mail an Herrn Krause von der Sprachschule.", points: ["Fragen Sie nach dem Preis.", "Fragen Sie, wann der Kurs beginnt.", "Fragen Sie, ob es einen Einstufungstest gibt."] },
    { id: "w7", part: "Goethe Schreiben Teil 2", words: [30, 40], reg: "formal", task: "Ihr Kollege, Herr Linner, möchte mit Ihnen in der Mittagspause einen Sportkurs besuchen. Schreiben Sie Herrn Linner eine E-Mail. (Task type from Übungsbuch p. 164.)", points: ["Sagen Sie, dass Sie mitkommen.", "Fragen Sie, was Sie mitbringen sollen.", "Fragen Sie nach dem genauen Ort und der Uhrzeit."] },
    { id: "w8", part: "telc Schreiben Teil 2", words: [35, 45], reg: "informal", task: "Ihre Kollegin Mona aus dem Deutschkurs feiert am 18. Mai ihren Geburtstag und lädt Sie ein. Wählen Sie drei Punkte aus und schreiben Sie zu jedem ein bis zwei Sätze. (Task type from Übungsbuch p. 123.)", points: ["jemanden mitbringen", "Ort und Wegbeschreibung", "Uhrzeit", "Geschenk"], choose: 3 },
    { id: "free", part: "Free writing", words: [20, 80], reg: "any", task: "Write about anything — your weekend, your city, your job — or paste a task from one of your exam books.", points: [] },
  ];
})();
