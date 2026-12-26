/* Lernheft content: Sentence builder — the shape of every A2 sentence pattern, side by side.
   Rules follow the Netzwerk neu A2 grammar boxes and Anuj Sir's notes; the concept pages hold the full explanations.
   Examples and questions are Lernheft's own. */
(function () {
  const LH = window.LH;
  const { tbl, ex, M, F, O, SF } = LH;

  // ---------- sentence frames ----------
  // "1 Ich | v habe | m gestern Deutsch | e gelernt." — each part starts with its slot code:
  // 0 joining word that doesn't count (und, aber …), 1 position 1, v conjugated verb, m middle,
  // e end (second verb part), c joining word that sends the verb to the end (weil, dass, der …), x comma, k a whole other clause
  const SLOT = { 0: "s0", 1: "s1", v: "sv", m: "sm", e: "se", c: "sc", x: "sx", k: "sk" };
  const frRow = (s, fx) => `<div class="frs${fx ? " fx" : ""}">${s.split(" | ").map((p) => {
    const sp = p.indexOf(" ");
    const code = p.slice(0, sp), text = p.slice(sp + 1);
    return `<span class="${SLOT[code] || "sm"}">${text}</span>`;
  }).join("")}</div>`;
  const fr = (s, en) => `<div class="fr">${frRow(s)}${en ? `<div class="en">${en}</div>` : ""}</div>`;
  const frames = (list) => `<div class="frames">${list.map(([s, en]) => fr(s, en)).join("")}</div>`;
  const formula = (...rows) => `<div class="frames">${rows.map((s) => `<div class="fr">${frRow(s, true)}</div>`).join("")}</div>`;
  LH.frames = frames;
  const KEY = `<div class="frkey" aria-label="Colour key"><span class="s1">position 1</span><span class="sv">conjugated verb</span><span class="sm">middle</span><span class="se">end</span><span class="sc">weil / dass …</span><span class="s0">und / aber …</span></div>`;
  const tName = (id) => {
    const t = LH.topics.find((x) => x.id === id);
    return !t ? id : t.group === "concept" ? `${t.area === "F" ? "Extra" : t.n}. ${t.title}` : `${t.level} · ${t.title}`;
  };
  const more = (ids) => `<div class="clinks">${ids.map((id) => `<button class="chip-btn" data-learn="${id}">${tName(id)}</button>`).join("")}</div>`;

  // def: { id, n, title, de, summary, idea, pattern:[formula rows], examples:[[frame, en]], variants:[[heading, html]], mistakes, tip, refs, tryit, qs }
  LH.BUILD = function (def) {
    const sections = [];
    sections.push({ h: "The idea", p: def.idea + KEY });
    if (def.pattern) sections.push({ h: "The pattern", p: formula(...def.pattern) });
    if (def.examples) sections.push({ h: "Examples", p: frames(def.examples) });
    (def.variants || []).forEach(([h, p]) => sections.push({ h, p }));
    if (def.mistakes) sections.push({ h: "Typical mistakes", p: LH.mistakes(def.mistakes) });
    if (def.tip) sections.push({ h: "Memory tip", p: `<p class="tip">${def.tip}</p>` });
    if (def.refs && def.refs.length) sections.push({ h: "Full explanation", p: `<p class="muted" style="margin:0 0 8px">The concept pages explain the grammar behind this pattern step by step.</p>${more(def.refs)}` });
    LH.topics.push({
      id: def.id, level: "A2", group: "builder", n: def.n,
      title: def.title, de: def.de, summary: def.summary, src: "Sentence builder",
      refs: def.refs || [], tryit: def.tryit || null, sections, qs: def.qs || [],
      cards: def.cards || (def.mistakes || []).map(([w, r, why]) => [`✗ ${w}`, `${r}${why ? `<div class="why">${why}</div>` : ""}`]),
    });
  };
  const B = LH.BUILD;

  // ---------------- 1. The frame ----------------
  B({
    id: "s-frame", n: 1, title: "The sentence frame", de: "Der Satzbau",
    summary: "Every German sentence fits one frame: position 1, the verb in position 2, the middle, and the end.",
    idea: `<p>English word order is fairly free. German word order looks strict at first, but it is <b>very regular</b>: almost every sentence fits the same frame of four places.</p>
      <ol><li><b>Position 1</b> — one part of the sentence. Often the subject (<i>Ich</i>), but it can also be a time (<i>Heute</i>), a place (<i>In Berlin</i>) or an object.</li>
      <li><b>Position 2</b> — the <b>conjugated verb</b>, the verb with the person ending (<i>lerne, hast, muss</i>). In a normal statement it is <b>always</b> here.</li>
      <li><b>The middle</b> — everything else: subject (if it isn't in position 1), objects, time, place, <i>nicht</i> …</li>
      <li><b>The end</b> — the <b>second verb part</b>, if there is one: an infinitive after a modal verb, a Partizip II in the Perfekt, the little prefix of a separable verb.</li></ol>
      <p>A “position” is one <b>part</b> of the sentence, not one word: <i>Am Samstag</i>, <i>Meine kleine Schwester</i> and <i>Nach dem Essen</i> each fill position 1.</p>
      <p>When the verb has two parts, they make a <b>bracket</b> around the middle (the book calls it the <i>Satzklammer</i>). Every other page of the Sentence builder is just this frame with different things in the coloured boxes. The colours stay the same on every page:</p>`,
    pattern: [
      "1 Position 1 | v conjugated verb | m middle | e end (2nd verb part)",
    ],
    examples: [
      ["1 Ich | v lerne | m jeden Tag Deutsch.", "I learn German every day. (one verb → nothing at the end)"],
      ["1 Jeden Tag | v lerne | m ich Deutsch.", "Time in position 1 → the verb stays 2nd, the subject moves behind it."],
      ["1 Ich | v habe | m gestern Deutsch | e gelernt.", "Perfekt: helping verb 2nd, Partizip II at the end."],
      ["1 Ich | v will | m heute Deutsch | e lernen.", "Modal verb 2nd, infinitive at the end."],
      ["1 Ich | v stehe | m um 7 Uhr | e auf.", "Separable verb: the prefix goes to the end."],
      ["v Lernst | m du Deutsch?", "Yes/no question: the verb moves to position 1."],
      ["1 Ich | v lerne | m Deutsch | x , | c weil | m ich in Deutschland | e arbeiten | v möchte.", "After weil, dass, wenn … the conjugated verb goes to the very end."],
    ],
    variants: [
      ["Three questions for every sentence", `<ol class="steps"><li><b>Which verb is conjugated?</b> That one goes in position 2 (or at the very end after weil, dass …).</li><li><b>Is there a second verb part?</b> (infinitive, Partizip II, separable prefix) → it goes to the end.</li><li><b>What do I want to put first?</b> Subject, time or place — if it isn't the subject, the subject goes right after the verb.</li></ol>`],
    ],
    mistakes: [
      ["Heute ich gehe ins Kino.", "Heute <b>gehe ich</b> ins Kino.", "Time in position 1 → the verb is still 2nd, the subject comes after it."],
      ["Ich habe gelernt gestern Deutsch.", "Ich habe gestern Deutsch <b>gelernt</b>.", "The second verb part goes to the very end."],
      ["Ich kann sprechen Deutsch.", "Ich kann Deutsch <b>sprechen</b>.", "Infinitive at the end."],
      ["Ich lerne Deutsch, weil ich möchte in Deutschland arbeiten.", "…, weil ich in Deutschland arbeiten <b>möchte</b>.", "After weil the conjugated verb goes to the very end."],
    ],
    tip: "Think of the conjugated verb as the <b>hinge of a door</b>: it never leaves position 2 in a statement. Whatever you put in front of it, everything else swings around behind it.",
    refs: ["c-hauptsatz", "c-nebensatz"],
    tryit: { task: "Write the sentence “I learn German in the evening” twice: once starting with Ich, once starting with Am Abend. Then write it in the Perfekt.", model: ["Ich lerne am Abend Deutsch.", "Am Abend lerne ich Deutsch.", "Ich habe am Abend Deutsch gelernt."] },
    qs: [
      M("In a normal statement, the conjugated verb is …", ["always in position 2", "always at the end", "always the first word"], "Position 2 — even when something else than the subject comes first."),
      M("Which sentence is correct?", ["Morgen fahre ich nach Hamburg.", "Morgen ich fahre nach Hamburg.", "Morgen ich nach Hamburg fahre."], "Time first → verb second → subject."),
      M("“Am nächsten Samstag” in position 1 counts as …", ["one position", "three positions", "no position"], "A position is one part of the sentence, not one word."),
      M("Where does the second verb part (Partizip, infinitive, prefix) go?", ["To the very end", "Right after the verb", "To position 1"], "The two verb parts make a bracket around the middle."),
      M("Which sentence is correct?", ["Ich muss heute lange arbeiten.", "Ich muss arbeiten heute lange.", "Ich heute muss lange arbeiten."], "Modal verb 2nd, infinitive at the end."),
      SF("Start with “Heute”: Ich gehe ins Kino.", "Heute gehe ich ins Kino", "Heute (1) – gehe (2) – ich …"),
      SF("Start with “Am Abend”: Wir kochen zusammen.", "Am Abend kochen wir zusammen", "The verb stays in position 2, the subject moves behind it."),
      SF("Start with “In Berlin”: Meine Schwester wohnt in Berlin.", "In Berlin wohnt meine Schwester", "Place in position 1 → verb → subject."),
      O("Put in order:", "Ich trinke jeden Morgen einen Kaffee|Jeden Morgen trinke ich einen Kaffee|Einen Kaffee trinke ich jeden Morgen", "Verb (trinke) in position 2."),
      O("Put in order:", "Am Wochenende habe ich meine Eltern besucht|Ich habe am Wochenende meine Eltern besucht|Meine Eltern habe ich am Wochenende besucht", "habe in position 2, besucht at the end."),
      O("Put in order (question):", "Lernst du jeden Tag Deutsch", "Yes/no question: verb first."),
      O("Put in order:", "Ich lerne Deutsch weil ich in Wien arbeiten möchte|Weil ich in Wien arbeiten möchte lerne ich Deutsch", "After weil the conjugated verb (möchte) goes to the very end."),
    ],
  });

  // ---------------- 2. Present ----------------
  B({
    id: "s-present", n: 2, title: "Present tense", de: "Präsens",
    summary: "One verb with the right ending in position 2: Ich wohne in Köln.",
    idea: `<p>The present tense (<i>Präsens</i>) has just <b>one verb</b>, so there is nothing at the end. You only need the right <b>ending</b> on the verb.</p>
      <p>German uses the present for more than English does:</p>
      <ul><li>things happening <b>now</b>: <i>Ich koche</i> = I cook / I <b>am</b> cooking. (German has no “-ing” form — never <i>ich bin kochen</i>.)</li>
      <li><b>habits</b>: <i>Ich trinke jeden Morgen Tee.</i></li>
      <li>the <b>future</b>, together with a time word: <i>Morgen fahre ich nach Hamburg.</i></li>
      <li>something that started in the past and <b>is still going on</b>, with <i>seit</i>: <i>Ich lerne seit zwei Jahren Deutsch</i> = I <b>have been learning</b> German for two years.</li></ul>`,
    pattern: ["1 subject / time / place | v verb + ending | m everything else"],
    examples: [
      ["1 Ich | v wohne | m in Köln.", "I live in Cologne."],
      ["1 Meine Schwester | v arbeitet | m als Ärztin.", "My sister works as a doctor."],
      ["1 Am Wochenende | v spielen | m wir Fußball.", "At the weekend we play football."],
      ["1 Ich | v lerne | m seit zwei Jahren Deutsch.", "I have been learning German for two years."],
      ["1 Morgen | v fahre | m ich nach Hamburg.", "Tomorrow I'm going to Hamburg."],
      ["1 Ich | v arbeite | m heute nicht.", "I'm not working today. (nicht goes towards the end)"],
      ["1 Er | v trinkt | m keinen Kaffee.", "He doesn't drink coffee. (kein for nouns)"],
    ],
    variants: [
      ["The endings", tbl(["", "wohnen", "arbeiten", "fahren", "lesen"], [["ich", "wohn<b>e</b>", "arbeit<b>e</b>", "fahr<b>e</b>", "les<b>e</b>"], ["du", "wohn<b>st</b>", "arbeit<b>est</b>", "f<b>ä</b>hr<b>st</b>", "l<b>ie</b>st"], ["er / es / sie", "wohn<b>t</b>", "arbeit<b>et</b>", "f<b>ä</b>hr<b>t</b>", "l<b>ie</b>st"], ["wir", "wohn<b>en</b>", "arbeit<b>en</b>", "fahr<b>en</b>", "les<b>en</b>"], ["ihr", "wohn<b>t</b>", "arbeit<b>et</b>", "fahr<b>t</b>", "les<b>t</b>"], ["sie / Sie", "wohn<b>en</b>", "arbeit<b>en</b>", "fahr<b>en</b>", "les<b>en</b>"]]) + `<p>Stem ends in <b>-t / -d</b> → an extra <b>e</b> (du arbeit<b>e</b>st, er arbeit<b>e</b>t). Some irregular verbs change their vowel only for <b>du</b> and <b>er/es/sie</b>: fahren → du fährst, lesen → du liest, nehmen → du nimmst, sprechen → du sprichst.</p>`],
    ],
    mistakes: [
      ["Ich bin lernen Deutsch.", "Ich <b>lerne</b> Deutsch.", "No “-ing” form in German: one verb is enough."],
      ["Ich habe seit zwei Jahren Deutsch gelernt.", "Ich <b>lerne</b> seit zwei Jahren Deutsch.", "Still going on → present tense + seit."],
      ["Er fahrt nach Hause.", "Er <b>fährt</b> nach Hause.", "fahren: du fährst, er fährt."],
      ["Du arbeitst viel.", "Du arbeit<b>e</b>st viel.", "Stem ends in -t → extra e."],
    ],
    tip: "English “I am doing”, “I do” and (with a time word) “I'm going to do” are all just <b>one verb</b> in German: <i>ich mache</i>.",
    refs: ["a1-present", "c-hauptsatz", "c-negation"],
    tryit: { task: "Write 3 sentences about your normal week: where you live, what you do every day, and one thing you've been doing for a long time (use seit).", model: ["Ich wohne in Köln.", "Jeden Tag arbeite ich von neun bis fünf.", "Ich lerne seit einem Jahr Deutsch."] },
    qs: [
      M("“I am cooking right now” in German:", ["Ich koche gerade.", "Ich bin kochen gerade.", "Ich bin gekocht."], "Present tense = one verb. gerade = right now."),
      M("“I have been living here for 3 years”:", ["Ich wohne seit drei Jahren hier.", "Ich habe seit drei Jahren hier gewohnt.", "Ich wohnte seit drei Jahren hier."], "Still true now → present + seit."),
      M("Du ___ sehr gut Deutsch. (sprechen)", ["sprichst", "sprechst", "spricht"], "e → i for du and er: du sprichst."),
      M("Er ___ jeden Tag die Zeitung. (lesen)", ["liest", "lest", "lesst"], "lesen → er liest."),
      F("Ihr ___ in Hamburg, oder? (wohnen)", "wohnt", "ihr → -t."),
      F("Sie ___ als Lehrerin. (arbeiten — she)", "arbeitet", "Stem ends in -t → arbeitet."),
      SF("Make a sentence: ich / wohnen / in München", "Ich wohne in München|In München wohne ich", "ich wohne."),
      SF("Make a sentence starting with “Morgen”: wir / fahren / nach Wien", "Morgen fahren wir nach Wien", "Present tense + time word = future."),
      SF("Say it in German: I don't drink coffee.", "Ich trinke keinen Kaffee", "kein for nouns: keinen Kaffee (Akk, masculine)."),
      O("Put in order:", "Wir spielen am Wochenende Fußball|Am Wochenende spielen wir Fußball|Fußball spielen wir am Wochenende", "Verb (spielen) in position 2."),
      O("Put in order:", "Meine Schwester arbeitet in einem Krankenhaus|In einem Krankenhaus arbeitet meine Schwester", "arbeitet in position 2.", true),
      O("Put in order:", "Ich lerne seit zwei Jahren Deutsch|Seit zwei Jahren lerne ich Deutsch|Deutsch lerne ich seit zwei Jahren", "seit + present tense."),
    ],
  });

  // ---------------- 3. Perfekt ----------------
  B({
    id: "s-perfekt", n: 3, title: "Perfekt", de: "Perfekt",
    summary: "haben / sein in position 2, Partizip II at the end: Ich habe Deutsch gelernt.",
    idea: `<p>The Perfekt is the normal past tense for <b>speaking</b> and messages. It has <b>two verb parts</b>:</p>
      <ul><li><b>haben</b> or <b>sein</b> — conjugated, in position 2;</li><li>the <b>Partizip II</b> (gemacht, gegangen, angerufen …) — at the <b>very end</b>, never changes.</li></ul>
      <p><b>sein</b> for movement from A to B (gehen, fahren, fliegen, kommen) and change of state (aufstehen, einschlafen, werden), plus <i>sein, bleiben, passieren</i>. <b>haben</b> for everything else.</p>`,
    pattern: ["1 subject / time | v haben / sein | m … | e Partizip II"],
    examples: [
      ["1 Ich | v habe | m gestern viel | e gearbeitet.", "Yesterday I worked a lot."],
      ["1 Wir | v sind | m mit dem Zug nach Wien | e gefahren.", "We went to Vienna by train. (A → B: sein)"],
      ["1 Am Samstag | v hat | m meine Mutter einen Kuchen | e gebacken.", "On Saturday my mother baked a cake."],
      ["1 Ich | v habe | m das nicht | e verstanden.", "I didn't understand that. (nicht before the Partizip)"],
      ["v Hast | m du schon | e gegessen?", "Have you eaten yet? (yes/no question)"],
      ["1 Was | v hast | m du am Wochenende | e gemacht?", "What did you do at the weekend?"],
      ["1 Ich | v komme | m zu spät | x , | c weil | m ich den Bus | e verpasst | v habe.", "After weil: Partizip, then the helping verb last."],
    ],
    variants: [
      ["Partizip II in one table", tbl(["verb type", "pattern", "example"], [["regular", "ge + stem + t", "machen → gemacht"], ["stem in -t / -d", "ge + stem + et", "arbeiten → gearbeitet"], ["irregular", "ge + stem + en", "fahren → gefahren, trinken → getrunken"], ["separable", "prefix + ge + …", "einkaufen → eingekauft, anrufen → angerufen"], ["be-, ver-, er- … / -ieren", "no ge-", "besuchen → besucht, studieren → studiert"]])],
    ],
    mistakes: [
      ["Ich habe gegessen eine Pizza.", "Ich habe eine Pizza <b>gegessen</b>.", "Partizip at the very end."],
      ["Ich habe nach Berlin gefahren.", "Ich <b>bin</b> nach Berlin gefahren.", "Movement A → B → sein."],
      ["Was du hast gemacht?", "Was <b>hast du</b> gemacht?", "W-word 1st, verb 2nd."],
      ["…, weil ich habe den Bus verpasst.", "…, weil ich den Bus verpasst <b>habe</b>.", "After weil, the helping verb goes last."],
    ],
    tip: "The Perfekt is a <b>sandwich</b>: haben/sein is the top slice in position 2, the Partizip is the bottom slice at the end, and everything else is the filling.",
    refs: ["c-perfekt", "c-perf-praet", "a2-past"],
    tryit: { task: "Write 3 sentences about yesterday in the Perfekt. Use one verb with sein and one question.", model: ["Gestern habe ich lange gearbeitet.", "Am Abend bin ich ins Kino gegangen.", "Und was hast du gestern gemacht?"] },
    qs: [
      M("Wir ___ letztes Jahr nach Italien geflogen.", ["sind", "haben", "hatten"], "fliegen (A → B) → sein."),
      M("Which sentence is correct?", ["Ich habe gestern einen Film gesehen.", "Ich habe gesehen gestern einen Film.", "Gestern ich habe einen Film gesehen."], "habe 2nd, gesehen at the end."),
      M("Ich bin müde, weil ich schlecht ___.", ["geschlafen habe", "habe geschlafen", "geschlafen bin"], "After weil: Partizip + helping verb last. schlafen → haben."),
      M("Where does nicht go? Ich habe das ___ verstanden ___.", ["Ich habe das nicht verstanden.", "Ich habe nicht das verstanden.", "Ich habe das verstanden nicht."], "nicht before the Partizip at the end."),
      SF("Rewrite in the Perfekt: Ich kaufe ein Geschenk.", "Ich habe ein Geschenk gekauft", "kaufen → hat gekauft."),
      SF("Rewrite in the Perfekt: Wir fahren nach Köln.", "Wir sind nach Köln gefahren", "fahren (A → B) → sind gefahren."),
      SF("Rewrite in the Perfekt: Er ruft seine Mutter an.", "Er hat seine Mutter angerufen", "anrufen → hat angerufen (an + ge + rufen)."),
      SF("Rewrite in the Perfekt: Sie steht um 6 Uhr auf.", "Sie ist um 6 Uhr aufgestanden", "aufstehen = change of state → ist aufgestanden."),
      SF("Rewrite in the Perfekt: Was machst du am Wochenende?", "Was hast du am Wochenende gemacht", "W-question: Was – hast – du … gemacht."),
      O("Put in order:", "Ich habe gestern meine Oma besucht|Gestern habe ich meine Oma besucht|Meine Oma habe ich gestern besucht", "besuchen → besucht (no ge-)."),
      O("Put in order (question):", "Hast du das Buch schon gelesen", "Helping verb first, Partizip last."),
      O("Put in order:", "Ich bin müde weil ich schlecht geschlafen habe|Weil ich schlecht geschlafen habe bin ich müde", "After weil: … geschlafen habe."),
    ],
  });

  // ---------------- 4. Präteritum ----------------
  B({
    id: "s-praet", n: 4, title: "Präteritum (simple past)", de: "Präteritum",
    summary: "One past-tense verb in position 2: Ich war müde. Ich musste arbeiten.",
    idea: `<p>The Präteritum is the <b>one-word past</b> (like English “I was”, “I had”, “I went”). Its frame is the same as the present tense: one verb in position 2.</p>
      <p><b>When do you use it?</b></p>
      <ul><li><b>Speaking:</b> almost only for <b>sein, haben</b> and the <b>modal verbs</b>: <i>ich war, ich hatte, ich konnte, ich musste</i>. For other verbs, speak in the Perfekt.</li>
      <li><b>Writing stories, reports, news:</b> for all verbs: <i>er kam, sie ging, wir fuhren</i>.</li></ul>
      <p>Two things can still go to the end: the infinitive after a past modal (<i>Ich musste früh <b>aufstehen</b></i>) and the prefix of a separable verb (<i>Der Zug kam pünktlich <b>an</b></i>).</p>`,
    pattern: ["1 subject / time | v past verb | m … | e (infinitive / prefix)"],
    examples: [
      ["1 Gestern | v war | m ich krank.", "Yesterday I was ill."],
      ["1 Wir | v hatten | m keine Zeit.", "We had no time."],
      ["1 Ich | v musste | m früh | e aufstehen.", "I had to get up early. (past modal + infinitive at the end)"],
      ["1 Als Kind | v wollte | m ich Pilot | e werden.", "As a child I wanted to be a pilot."],
      ["1 Der Zug | v kam | m pünktlich | e an.", "The train arrived on time. (ankommen: prefix at the end)"],
      ["1 Er | v kaufte | m ein Fahrrad.", "He bought a bike. (written style)"],
      ["v Warst | m du schon in Berlin?", "Have you ever been to Berlin?"],
    ],
    variants: [
      ["The forms", tbl(["", "sein", "haben", "müssen", "kaufen", "kommen"], [["ich", "war", "hatte", "musste", "kaufte", "kam"], ["du", "warst", "hattest", "musstest", "kauftest", "kamst"], ["er / es / sie", "war", "hatte", "musste", "kaufte", "kam"], ["wir", "waren", "hatten", "mussten", "kauften", "kamen"], ["ihr", "wart", "hattet", "musstet", "kauftet", "kamt"], ["sie / Sie", "waren", "hatten", "mussten", "kauften", "kamen"]]) + `<p><b>ich</b> and <b>er/es/sie</b> are always the same. Regular verbs add <b>-te</b>; irregular verbs change the vowel (kommen → kam, gehen → ging, fahren → fuhr, sehen → sah). Modal verbs lose their umlaut: können → konnte, müssen → musste.</p>`],
    ],
    mistakes: [
      ["Gestern ich war krank.", "Gestern <b>war ich</b> krank.", "Time first → verb second, then the subject."],
      ["Ich müsste gestern arbeiten.", "Ich <b>musste</b> gestern arbeiten.", "Past = musste (no umlaut). müsste means “would have to”."],
      ["Ich konnte nicht kommen gestern.", "Ich konnte gestern nicht <b>kommen</b>.", "Infinitive at the very end."],
      ["Er warte zwei Stunden.", "Er <b>wartete</b> zwei Stunden.", "Stem in -t → -ete."],
    ],
    tip: "Speaking rule of thumb: <b>war, hatte, konnte, musste, wollte, durfte, sollte</b> — everything else in the Perfekt.",
    refs: ["c-praet1", "c-praet2", "c-perf-praet"],
    tryit: { task: "Write 3 sentences about your childhood using war, hatte and one modal verb in the Präteritum.", model: ["Als Kind war ich sehr aktiv.", "Wir hatten einen großen Garten.", "Ich durfte nicht lange fernsehen."] },
    qs: [
      M("In speaking, Germans use the Präteritum mainly for …", ["sein, haben and modal verbs", "all verbs", "only separable verbs"], "Other verbs → Perfekt when speaking."),
      M("Ich ___ gestern nicht kommen. (können)", ["konnte", "könnte", "konnten"], "Past of können = konnte (no umlaut)."),
      M("Der Film ___ um 20 Uhr an. (anfangen)", ["fing", "fang", "anfing"], "anfangen → fing … an; the prefix goes to the end."),
      M("Er ___ gestern nach Hause. (gehen, written)", ["ging", "gehte", "gang"], "gehen → ging."),
      F("Wir ___ keine Zeit. (haben)", "hatten", "wir hatten."),
      F("___ du schon in Berlin? (sein)", "Warst", "du warst."),
      SF("Präteritum: Ich bin müde.", "Ich war müde", "sein → war."),
      SF("Präteritum: Wir haben keine Zeit.", "Wir hatten keine Zeit", "haben → hatten."),
      SF("Präteritum: Ich muss arbeiten.", "Ich musste arbeiten", "müssen → musste; infinitive stays at the end."),
      SF("Präteritum: Sie will Ärztin werden.", "Sie wollte Ärztin werden", "wollen → wollte."),
      O("Put in order:", "Ich musste gestern lange arbeiten|Gestern musste ich lange arbeiten", "musste 2nd, arbeiten at the end."),
      O("Put in order:", "Der Zug kam pünktlich an|Pünktlich kam der Zug an", "kam 2nd, prefix an at the end.", true),
    ],
  });

  // ---------------- 5. Future ----------------
  B({
    id: "s-future", n: 5, title: "Future with werden", de: "Futur I: werden + Infinitiv",
    summary: "werden in position 2, infinitive at the end: Ich werde in Berlin studieren.",
    idea: `<p>The future works like a modal verb: <b>werden</b> (conjugated) in position 2, the main verb as an <b>infinitive</b> at the end.</p>
      <p>But Germans use it <b>less than English speakers expect</b>. For plans they usually say the <b>present + a time word</b>: <i>Nächstes Jahr <b>studiere</b> ich in Berlin.</i> <i>werden + infinitive</i> is used for predictions, promises and to sound more definite.</p>
      <p>Careful: <b>werden without a second verb</b> means <b>to become</b>: <i>Ich werde Lehrer</i> = I'm going to be / become a teacher.</p>`,
    pattern: ["1 subject / time | v werden | m … | e infinitive"],
    examples: [
      ["1 Ich | v werde | m nächstes Jahr in Berlin | e studieren.", "I will study in Berlin next year."],
      ["1 Morgen | v wird | m es | e regnen.", "It will rain tomorrow. (prediction)"],
      ["1 Ich | v werde | m dich | e anrufen.", "I'll call you. (promise; separable verb stays joined)"],
      ["1 Nächstes Jahr | v studiere | m ich in Berlin.", "Same meaning, more common: present + time word."],
      ["v Wirst | m du am Samstag | e kommen?", "Will you come on Saturday?"],
      ["1 Er | v wird | m Arzt.", "He is becoming a doctor. (werden alone = become)"],
      ["1 Ich | v glaube | x , | c dass | m es morgen | e regnen | v wird.", "After dass: infinitive, then werden last."],
    ],
    variants: [
      ["werden", tbl(["", "werden"], [["ich", "werde"], ["du", "wirst"], ["er / es / sie", "wird"], ["wir", "werden"], ["ihr", "werdet"], ["sie / Sie", "werden"]])],
    ],
    mistakes: [
      ["Ich will morgen kommen. (meaning: I will come)", "Ich <b>werde</b> morgen kommen. / Ich <b>komme</b> morgen.", "ich will = I want! For the future use werden or the present."],
      ["Ich werde kommen morgen.", "Ich werde morgen <b>kommen</b>.", "Infinitive at the very end."],
      ["Du werdest kommen.", "Du <b>wirst</b> kommen.", "du wirst, er wird."],
    ],
    tip: "<b>ich will ≠ I will.</b> <i>will</i> = want. The German “will” is <i>werde</i> — or just the present tense with a time word.",
    refs: ["c-werden", "c-modal"],
    tryit: { task: "Write 3 sentences about next year: one with werden + infinitive, one with present + time word, and one with werden meaning “become”.", model: ["Ich werde nächstes Jahr nach Deutschland ziehen.", "Im Sommer mache ich die A2-Prüfung.", "Mein Deutsch wird bestimmt besser."] },
    qs: [
      M("“I will call you tomorrow”:", ["Ich werde dich morgen anrufen.", "Ich will dich morgen anrufen.", "Ich werde dich anrufen morgen."], "werden + infinitive at the end. will = want."),
      M("What does “Ich will nach Hause” mean?", ["I want to go home.", "I will go home.", "I went home."], "wollen = want."),
      M("Er ___ nächstes Jahr 30.", ["wird", "werdet", "wirt"], "er wird (= becomes / will be)."),
      M("Most common way to say “I'm going to Berlin tomorrow”:", ["Morgen fahre ich nach Berlin.", "Morgen werde ich nach Berlin gefahren.", "Morgen ich fahre nach Berlin."], "Present tense + time word."),
      F("Du ___ das bestimmt schaffen. (werden)", "wirst", "du wirst."),
      F("Wir ___ euch im Sommer besuchen. (werden)", "werden", "wir werden."),
      SF("Rewrite with werden: Ich lerne mehr.", "Ich werde mehr lernen", "werde 2nd, lernen at the end."),
      SF("Rewrite with werden: Es regnet morgen.", "Es wird morgen regnen|Morgen wird es regnen", "wird 2nd, regnen at the end."),
      SF("Rewrite with werden: Er ruft dich an.", "Er wird dich anrufen", "Separable verb joined again at the end: anrufen."),
      O("Put in order:", "Ich werde nächstes Jahr in Berlin studieren|Nächstes Jahr werde ich in Berlin studieren", "werde … studieren."),
      O("Put in order (question):", "Wirst du am Samstag kommen", "Verb first in a yes/no question."),
    ],
  });

  // ---------------- 6. Modal verbs ----------------
  B({
    id: "s-modal", n: 6, title: "Modal verbs", de: "Modalverben",
    summary: "Modal verb in position 2, infinitive at the end: Ich muss heute arbeiten.",
    idea: `<p>The modal verbs say <b>can, must, want, may, should, would like</b>: <i>können, müssen, wollen, dürfen, sollen, möchten</i> (and <i>mögen</i> = like).</p>
      <p>The frame: the <b>modal verb</b> is conjugated in position 2, the <b>main verb</b> goes to the <b>end</b> in the infinitive (no <i>zu</i>!). A separable verb stays in one piece at the end: <i>Ich muss früh <b>aufstehen</b>.</i></p>
      <p>When the meaning is clear, the second verb can be left out: <i>Ich kann Deutsch. Ich möchte einen Kaffee.</i></p>
      <p><b>In the past</b> use the Präteritum (<i>ich musste, ich konnte</i>). A Perfekt of modal verbs exists (<i>Ich habe arbeiten müssen</i>) but you don't need it at A2.</p>`,
    pattern: ["1 subject / time | v modal verb | m … | e infinitive"],
    examples: [
      ["1 Ich | v muss | m heute lange | e arbeiten.", "I have to work late today."],
      ["v Kannst | m du mir | e helfen?", "Can you help me?"],
      ["1 Hier | v darf | m man nicht | e rauchen.", "You're not allowed to smoke here."],
      ["1 Ich | v möchte | m am Wochenende ins Kino | e gehen.", "I'd like to go to the cinema at the weekend."],
      ["1 Ich | v muss | m morgen um 6 Uhr | e aufstehen.", "I have to get up at 6 tomorrow. (separable verb joined at the end)"],
      ["1 Gestern | v konnte | m ich nicht | e kommen.", "Yesterday I couldn't come. (Präteritum)"],
      ["1 Ich | v bleibe | m zu Hause | x , | c weil | m ich | e lernen | v muss.", "After weil: infinitive, then the modal verb last."],
    ],
    variants: [
      ["The forms (present)", tbl(["", "können", "müssen", "wollen", "dürfen", "sollen", "möchten"], [["ich", "kann", "muss", "will", "darf", "soll", "möchte"], ["du", "kannst", "musst", "willst", "darfst", "sollst", "möchtest"], ["er / es / sie", "kann", "muss", "will", "darf", "soll", "möchte"], ["wir", "können", "müssen", "wollen", "dürfen", "sollen", "möchten"], ["ihr", "könnt", "müsst", "wollt", "dürft", "sollt", "möchtet"], ["sie / Sie", "können", "müssen", "wollen", "dürfen", "sollen", "möchten"]]) + `<p><b>ich</b> and <b>er/es/sie</b> have <b>no ending</b> and are the same: ich kann, er kann.</p>`],
    ],
    mistakes: [
      ["Ich kann sprechen Deutsch.", "Ich kann Deutsch <b>sprechen</b>.", "Infinitive at the end."],
      ["Ich muss zu arbeiten.", "Ich muss <b>arbeiten</b>.", "No zu after modal verbs."],
      ["Er kannt gut kochen.", "Er <b>kann</b> gut kochen.", "er kann — no ending."],
      ["Ich muss morgen früh stehen auf.", "Ich muss morgen früh <b>aufstehen</b>.", "Separable verb stays joined at the end."],
      ["…, weil ich muss lernen.", "…, weil ich lernen <b>muss</b>.", "After weil: modal verb last."],
    ],
    tip: "Modal verb = <b>the boss</b> in position 2. The real action waits at the end in its basic form.",
    refs: ["c-modal", "c-praet1", "a1-modal"],
    tryit: { task: "Write 4 sentences: something you can do, something you must do this week, something you want to do, and something you're not allowed to do at work or school.", model: ["Ich kann ein bisschen kochen.", "Diese Woche muss ich viel arbeiten.", "Im Sommer will ich nach Österreich fahren.", "Bei der Arbeit darf ich nicht privat telefonieren."] },
    qs: [
      M("Which sentence is correct?", ["Ich kann gut schwimmen.", "Ich kann schwimmen gut.", "Ich kann zu schwimmen gut."], "Infinitive at the end, no zu."),
      M("Er ___ heute nicht kommen. (können)", ["kann", "kannt", "könnt"], "er kann — no ending."),
      M("Ich bleibe zu Hause, weil ich ___.", ["arbeiten muss", "muss arbeiten", "arbeiten müssen"], "After weil: infinitive + modal verb last."),
      M("Ich muss morgen früh ___.", ["aufstehen", "stehen auf", "aufzustehen"], "Separable verb joined at the end."),
      F("___ du mir bitte helfen? (können)", "Kannst", "du kannst."),
      F("Hier ___ man nicht parken. (dürfen)", "darf", "man darf."),
      SF("Add “müssen”: Ich arbeite heute.", "Ich muss heute arbeiten", "muss 2nd, arbeiten at the end."),
      SF("Add “wollen”: Wir fahren nach Spanien.", "Wir wollen nach Spanien fahren", "wollen 2nd, fahren at the end."),
      SF("Add “können”: Er kommt morgen nicht.", "Er kann morgen nicht kommen", "nicht before the infinitive."),
      SF("Add “müssen”: Ich rufe meine Mutter an.", "Ich muss meine Mutter anrufen", "anrufen joined at the end."),
      O("Put in order:", "Ich möchte am Wochenende ins Kino gehen|Am Wochenende möchte ich ins Kino gehen|Ins Kino möchte ich am Wochenende gehen", "möchte 2nd, gehen at the end."),
      O("Put in order (question):", "Kannst du mir bitte helfen", "Modal verb first in a yes/no question."),
    ],
  });

  // ---------------- 7. Separable verbs ----------------
  B({
    id: "s-trennbar", n: 7, title: "Separable verbs in every tense", de: "Trennbare Verben",
    summary: "anrufen: Ich rufe dich an · Ich habe dich angerufen · Ich muss dich anrufen.",
    idea: `<p>Verbs like <i>anrufen, aufstehen, einkaufen, fernsehen, mitkommen</i> have a small <b>prefix</b>. In a simple sentence the prefix <b>breaks off and goes to the end</b>. Whenever the verb itself goes to the end (modal verb, werden, after weil …), it is <b>joined again</b>.</p>
      <p>Separable prefixes are usually little words you know: <b>ab, an, auf, aus, ein, mit, vor, zu, zurück, fern, los</b>. These prefixes are <b>never</b> separable: <b>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</b> (besuchen, verstehen, erzählen).</p>`,
    pattern: [
      "1 subject | v verb stem | m … | e prefix",
      "1 subject | v modal / werden | m … | e prefix+verb",
    ],
    examples: [
      ["1 Ich | v rufe | m dich morgen | e an.", "Present: prefix at the end."],
      ["1 Ich | v habe | m dich gestern | e angerufen.", "Perfekt: an + ge + rufen."],
      ["1 Ich | v muss | m dich morgen | e anrufen.", "With a modal verb: joined at the end."],
      ["1 Ich | v werde | m dich | e anrufen.", "Future: joined at the end."],
      ["1 Der Film | v fing | m um 8 Uhr | e an.", "Präteritum: prefix at the end."],
      ["v Kommst | m du heute Abend | e mit?", "Question: prefix still at the end."],
      ["v Ruf | m mich bitte | e an!", "Command: prefix at the end."],
      ["k Ich bin müde | x , | c weil | m ich jeden Tag um 6 Uhr | v aufstehe.", "After weil the whole verb goes to the end — joined: aufstehe."],
    ],
    mistakes: [
      ["Ich anrufe dich.", "Ich <b>rufe</b> dich <b>an</b>.", "Prefix to the end."],
      ["Ich muss morgen früh stehen auf.", "Ich muss morgen früh <b>aufstehen</b>.", "After a modal verb: joined."],
      ["…, weil ich um 6 Uhr stehe auf.", "…, weil ich um 6 Uhr <b>aufstehe</b>.", "After weil: joined, at the end."],
      ["Ich habe angeruft.", "Ich habe <b>angerufen</b>.", "rufen → gerufen → angerufen."],
      ["Ich stehe dich nicht ver.", "Ich <b>verstehe</b> dich nicht.", "ver- never separates."],
    ],
    tip: "<b>Two verb boxes → the prefix sits in the end box.</b> If the verb itself has to go to the end (modal, werden, weil …), it takes its prefix back.",
    refs: ["c-trennbar", "a1-separable"],
    tryit: { task: "Use einkaufen in 3 sentences: present, Perfekt and with müssen.", model: ["Ich kaufe heute im Supermarkt ein.", "Gestern habe ich auf dem Markt eingekauft.", "Morgen muss ich noch Brot einkaufen."] },
    qs: [
      M("Which sentence is correct?", ["Ich stehe jeden Tag um 7 Uhr auf.", "Ich aufstehe jeden Tag um 7 Uhr.", "Ich stehe auf jeden Tag um 7 Uhr."], "Prefix at the very end."),
      M("Ich muss heute ___.", ["einkaufen", "kaufen ein", "einzukaufen"], "With a modal verb: joined at the end."),
      M("Ich bin müde, weil ich so früh ___.", ["aufgestanden bin", "bin aufgestanden", "aufgestanden habe"], "Perfekt after weil: Partizip + helping verb last; aufstehen → sein."),
      M("Which verb is NOT separable?", ["verstehen", "aufstehen", "anrufen"], "ver- is never separable."),
      F("Der Zug kommt um 9 Uhr ___. (ankommen)", "an", "Prefix at the end."),
      F("Kommst du morgen ___? (mitkommen)", "mit", "Question: prefix still at the end."),
      SF("Perfekt: Ich kaufe im Supermarkt ein.", "Ich habe im Supermarkt eingekauft", "ein + ge + kauft."),
      SF("Add “müssen”: Ich rufe meinen Chef an.", "Ich muss meinen Chef anrufen", "Joined at the end."),
      SF("Join with weil: Ich bin müde. Ich stehe um 5 Uhr auf.", "Ich bin müde weil ich um 5 Uhr aufstehe", "After weil: aufstehe at the end, joined."),
      SF("Command (du): mitkommen, bitte", "Komm bitte mit|Bitte komm mit", "Komm … mit!"),
      O("Put in order:", "Ich rufe dich heute Abend an|Heute Abend rufe ich dich an", "rufe 2nd, an at the end."),
      O("Put in order:", "Wir sehen am Abend oft fern|Am Abend sehen wir oft fern|Wir sehen oft am Abend fern", "fernsehen: fern goes to the end."),
    ],
  });

  // ---------------- 8. Reflexive verbs ----------------
  B({
    id: "s-reflexiv", n: 8, title: "Reflexive verbs", de: "Reflexive Verben",
    summary: "The verb takes mich / dich / sich in the middle: Ich freue mich auf das Wochenende.",
    idea: `<p>Some verbs need a <b>reflexive pronoun</b> (myself, yourself …), even when English doesn't: <i>sich freuen, sich treffen, sich fühlen, sich beeilen, sich interessieren, sich anziehen, sich ärgern</i>.</p>
      <p>The frame doesn't change: the pronoun simply goes into the <b>middle</b>, usually <b>right after the verb</b> — or right after the subject if the subject comes after the verb. The Perfekt always uses <b>haben</b>.</p>`,
    pattern: ["1 subject | v verb | m mich / dich / sich … | e (2nd verb part)"],
    examples: [
      ["1 Ich | v freue | m mich auf das Wochenende.", "I'm looking forward to the weekend."],
      ["1 Heute | v fühle | m ich mich nicht gut.", "Today I don't feel well. (subject first, then mich)"],
      ["1 Wir | v treffen | m uns um 8 Uhr vor dem Kino.", "We're meeting at 8 in front of the cinema."],
      ["1 Du | v musst | m dich | e beeilen.", "You have to hurry."],
      ["1 Ich | v habe | m mich sehr | e gefreut.", "I was very pleased. (Perfekt: always haben)"],
      ["1 Er | v zieht | m sich schnell | e an.", "He gets dressed quickly. (separable + reflexive)"],
      ["k Ich bin froh | x , | c weil | m ich mich wieder gut | v fühle.", "After weil: the verb goes to the end, sich stays in the middle."],
    ],
    variants: [
      ["The pronouns", tbl(["", "Akkusativ", "Dativ (when there's another object)"], [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er / es / sie / man", "sich", "sich"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie / Sie", "sich", "sich"]]) + `<p>Usually you need the first column. When there is another object, use the second: <i>Ich wasche <b>mich</b></i>, but <i>Ich wasche <b>mir</b> die Hände</i>.</p>`],
    ],
    mistakes: [
      ["Ich freue auf die Ferien.", "Ich freue <b>mich</b> auf die Ferien.", "sich freuen needs the pronoun."],
      ["Ich bin mich gefreut.", "Ich <b>habe</b> mich gefreut.", "Reflexive verbs: Perfekt with haben."],
      ["Er freut ihn.", "Er freut <b>sich</b>.", "er/sie/es → sich."],
      ["Wir treffen um 8 Uhr.", "Wir treffen <b>uns</b> um 8 Uhr.", "sich treffen = to meet (each other)."],
    ],
    tip: "Learn these verbs <b>with sich</b>, like the article of a noun: <i>sich freuen auf</i>, <i>sich treffen</i>, <i>sich beeilen</i>.",
    refs: ["c-reflexiv", "a2-reflexive"],
    tryit: { task: "Write 3 sentences: what you're looking forward to, how you feel today, and when you last met a friend (Perfekt).", model: ["Ich freue mich auf den Urlaub.", "Heute fühle ich mich ein bisschen müde.", "Letzte Woche habe ich mich mit Ravi getroffen."] },
    qs: [
      M("Ich freue ___ auf deinen Besuch.", ["mich", "mir", "sich"], "ich → mich."),
      M("Perfekt: Wir ___ uns sehr gefreut.", ["haben", "sind", "werden"], "Reflexive verbs always take haben."),
      M("Heute fühle ___ nicht gut.", ["ich mich", "mich ich", "ich sich"], "Subject right after the verb, then the pronoun."),
      M("Ich wasche ___ die Hände.", ["mir", "mich", "sich"], "Another object (die Hände) → Dativ pronoun mir."),
      F("Er interessiert ___ für Fußball.", "sich", "er → sich."),
      F("Ihr müsst ___ beeilen!", "euch", "ihr → euch."),
      SF("Perfekt: Ich freue mich sehr.", "Ich habe mich sehr gefreut", "habe … gefreut."),
      SF("Start with “Morgen”: Wir treffen uns im Café.", "Morgen treffen wir uns im Café", "Verb 2nd, then subject, then uns."),
      SF("Add “müssen”: Du beeilst dich.", "Du musst dich beeilen", "musst 2nd, beeilen at the end."),
      O("Put in order:", "Ich freue mich auf das Wochenende|Auf das Wochenende freue ich mich", "freue 2nd, mich after the subject."),
      O("Put in order:", "Heute fühle ich mich nicht gut|Ich fühle mich heute nicht gut", "Time first → verb → ich → mich."),
    ],
  });

  // ---------------- 9. Konjunktiv II ----------------
  B({
    id: "s-k2", n: 9, title: "würde, hätte, könnte (Konjunktiv II)", de: "Konjunktiv II",
    summary: "würde … + infinitive at the end; hätte, wäre, könnte alone: Ich würde gern reisen.",
    idea: `<p>Konjunktiv II is the <b>“would” form</b>. You use it to be <b>polite</b>, to talk about <b>wishes</b>, to give <b>advice</b> and for things that are <b>not real</b>.</p>
      <ul><li><b>würde + infinitive</b> for most verbs: <i>Ich <b>würde</b> gern nach Japan <b>reisen</b>.</i> Same frame as a modal verb.</li>
      <li>A few verbs have their own one-word form, used instead of würde: <b>hätte</b> (haben), <b>wäre</b> (sein), <b>könnte</b>, <b>müsste</b>, <b>sollte</b>, <b>dürfte</b>.</li></ul>`,
    pattern: [
      "1 subject | v würde | m … | e infinitive",
      "1 subject | v hätte / wäre | m …",
    ],
    examples: [
      ["1 Ich | v würde | m gern nach Japan | e reisen.", "I would like to travel to Japan."],
      ["1 Ich | v hätte | m gern einen Kaffee.", "I'd like a coffee. (polite ordering)"],
      ["v Könnten | m Sie mir bitte | e helfen?", "Could you help me, please?"],
      ["1 Du | v solltest | m mehr | e schlafen.", "You should sleep more. (advice)"],
      ["1 Das | v wäre | m super!", "That would be great!"],
      ["v Würdest | m du das Fenster | e aufmachen?", "Would you open the window?"],
      ["c Wenn | m ich mehr Zeit | v hätte | x , | v würde | m ich mehr | e lesen.", "If I had more time, I would read more. (wenn-clause first → verb, verb)"],
    ],
    variants: [
      ["The forms", tbl(["", "würde", "hätte", "wäre", "könnte"], [["ich", "würde", "hätte", "wäre", "könnte"], ["du", "würdest", "hättest", "wärst", "könntest"], ["er / es / sie", "würde", "hätte", "wäre", "könnte"], ["wir", "würden", "hätten", "wären", "könnten"], ["ihr", "würdet", "hättet", "wärt", "könntet"], ["sie / Sie", "würden", "hätten", "wären", "könnten"]])],
    ],
    mistakes: [
      ["Ich würde gern haben einen Kaffee.", "Ich <b>hätte</b> gern einen Kaffee.", "haben → hätte (one word)."],
      ["Ich würde reisen gern nach Japan.", "Ich würde gern nach Japan <b>reisen</b>.", "Infinitive at the end."],
      ["Wenn ich Zeit hätte, ich würde kommen.", "Wenn ich Zeit hätte, <b>würde ich</b> kommen.", "The wenn-clause fills position 1 → verb comes next."],
      ["Ich musste mehr lernen. (meaning: I should / would have to)", "Ich <b>müsste</b> mehr lernen.", "musste = had to (past); müsste = would have to."],
    ],
    tip: "Politeness ladder: <i>Ich will …</i> (rude) → <i>Ich möchte …</i> → <i>Ich hätte gern …</i> / <i>Könnten Sie …?</i> (very polite).",
    refs: ["c-k2form", "c-k2use", "c-wenn"],
    tryit: { task: "Write 3 sentences: a polite request to a stranger, a wish for your next holiday, and one “Wenn ich …, würde ich …” sentence.", model: ["Könnten Sie mir bitte sagen, wo der Bahnhof ist?", "Ich würde gern eine Woche am Meer verbringen.", "Wenn ich mehr Geld hätte, würde ich eine größere Wohnung mieten."] },
    qs: [
      M("Most polite:", ["Könnten Sie mir bitte helfen?", "Helfen Sie mir!", "Sie müssen mir helfen."], "Könnten Sie … bitte …?"),
      M("“I'd like a tea” (ordering):", ["Ich hätte gern einen Tee.", "Ich würde gern haben einen Tee.", "Ich habe gern einen Tee."], "hätte gern = I'd like."),
      M("Wenn ich reich wäre, ___ ich ein Haus kaufen.", ["würde", "werde", "wurde"], "würde = would."),
      M("Which sentence is correct?", ["Wenn ich Zeit hätte, würde ich kommen.", "Wenn ich Zeit hätte, ich würde kommen.", "Wenn ich hätte Zeit, würde ich kommen."], "Clause first → verb, verb."),
      F("Du ___ mehr Wasser trinken. (should — advice)", "solltest", "sollen → du solltest."),
      F("Das ___ toll! (would be)", "wäre", "sein → wäre."),
      SF("Make it polite: Kannst du mir helfen?", "Könntest du mir helfen|Würdest du mir helfen", "können → könntest."),
      SF("Make it polite: Ich will einen Kaffee.", "Ich hätte gern einen Kaffee|Ich möchte einen Kaffee", "hätte gern / möchte."),
      SF("Wish with würde: Ich reise nach Kanada.", "Ich würde gern nach Kanada reisen|Ich würde nach Kanada reisen", "würde … reisen."),
      O("Put in order:", "Ich würde gern ein Jahr in Deutschland leben|Gern würde ich ein Jahr in Deutschland leben|Ein Jahr würde ich gern in Deutschland leben", "würde 2nd, leben at the end."),
      O("Put in order:", "Wenn ich mehr Zeit hätte würde ich mehr Sport machen|Ich würde mehr Sport machen wenn ich mehr Zeit hätte", "wenn-clause: hätte at the end; then würde ich …"),
    ],
  });

  // ---------------- 10. Questions ----------------
  B({
    id: "s-fragen", n: 10, title: "Questions", de: "Fragesätze",
    summary: "Yes/no: verb first (Kommst du?). W-question: W-word, then the verb (Wo wohnst du?).",
    idea: `<p>German has two kinds of questions, and both just move things around in the frame:</p>
      <ul><li><b>Yes/no questions</b>: the <b>conjugated verb goes to position 1</b>. <i><b>Kommst</b> du morgen?</i></li>
      <li><b>W-questions</b>: the <b>W-word</b> takes position 1, the <b>verb stays in position 2</b>. <i><b>Wo</b> <b>wohnst</b> du?</i></li></ul>
      <p>Everything else stays the same: a second verb part still goes to the <b>end</b>. English “do / does / did” doesn't exist — just move the verb.</p>`,
    pattern: [
      "v conjugated verb | m subject … | e (2nd verb part)?",
      "1 W-word | v conjugated verb | m subject … | e (2nd verb part)?",
    ],
    examples: [
      ["v Kommst | m du morgen?", "Are you coming tomorrow?"],
      ["v Hast | m du das schon | e gemacht?", "Have you done that already?"],
      ["v Kannst | m du | e schwimmen?", "Can you swim?"],
      ["1 Wo | v wohnst | m du?", "Where do you live?"],
      ["1 Was | v hast | m du gestern | e gemacht?", "What did you do yesterday?"],
      ["1 Wann | v musst | m du morgen | e aufstehen?", "When do you have to get up tomorrow?"],
      ["1 Wie lange | v lernst | m du schon Deutsch?", "How long have you been learning German?"],
      ["1 Mit wem | v fährst | m du in den Urlaub?", "Who are you going on holiday with? (preposition + W-word together in position 1)"],
    ],
    variants: [
      ["W-words", tbl(["W-word", "meaning", "example"], [["was", "what", "Was machst du?"], ["wer / wen / wem", "who (Nom / Akk / Dat)", "Wer ist das? Wen besuchst du? Wem hilfst du?"], ["wo / wohin / woher", "where / where to / where from", "Wohin fährst du?"], ["wann", "when", "Wann beginnt der Kurs?"], ["wie / wie lange / wie viel(e)", "how / how long / how much, many", "Wie viele Kinder hast du?"], ["warum", "why", "Warum lernst du Deutsch?"], ["welcher / welche / welches", "which", "Welcher Bus fährt zum Bahnhof?"], ["was für ein", "what kind of", "Was für ein Auto hast du?"]])],
      ["Answering: ja, nein, doch", `<p>Answer a <b>negative</b> question with <b>doch</b> to say “yes”: <i>Kommst du nicht mit? — <b>Doch</b>, ich komme mit!</i></p><p>For polite <b>indirect</b> questions (<i>Können Sie mir sagen, wo der Bahnhof ist?</i>) the verb goes to the end — see <button class="linkish" data-learn="s-nebensatz">weil, dass, wenn, ob</button>.</p>`],
    ],
    mistakes: [
      ["Wo du wohnst?", "Wo <b>wohnst du</b>?", "W-word 1st, verb 2nd."],
      ["Machst du lernen Deutsch?", "<b>Lernst</b> du Deutsch?", "No “do” in German: just move the verb."],
      ["Was du hast gemacht?", "Was <b>hast du</b> gemacht?", "Helping verb 2nd, Partizip at the end."],
      ["Kannst du schwimmen gut?", "Kannst du gut <b>schwimmen</b>?", "Infinitive at the end."],
    ],
    tip: "Yes/no question: <b>verb first</b>. W-question: <b>W-word first, verb second</b>. The end of the sentence never changes.",
    refs: ["a1-questions", "c-indirekt", "c-wasfuer"],
    tryit: { task: "Write 4 questions for a new colleague: two yes/no questions and two W-questions (one of them in the Perfekt).", model: ["Wohnst du schon lange in Berlin?", "Hast du Kinder?", "Wo hast du Deutsch gelernt?", "Was machst du am Wochenende?"] },
    qs: [
      M("Which question is correct?", ["Wo wohnst du?", "Wo du wohnst?", "Wohnst wo du?"], "W-word, verb, subject."),
      M("“Do you speak English?”", ["Sprichst du Englisch?", "Machst du Englisch sprechen?", "Du sprichst Englisch machen?"], "Just move the verb to position 1."),
      M("Kommst du nicht mit? — ___, ich komme mit!", ["Doch", "Ja", "Nein"], "Positive answer to a negative question → doch."),
      M("___ hilfst du? — Meiner Mutter.", ["Wem", "Wen", "Wer"], "helfen + Dativ → wem."),
      F("___ fährst du in Urlaub? — Nach Italien.", "Wohin", "Direction → wohin."),
      F("___ lernst du Deutsch? — Weil ich in Wien arbeiten möchte.", "Warum", "Reason → warum."),
      SF("Make a yes/no question: Du hast Zeit.", "Hast du Zeit", "Verb first."),
      SF("Make a yes/no question: Du kannst gut kochen.", "Kannst du gut kochen", "Modal verb first, kochen at the end."),
      SF("Ask with “Was”: Du hast am Wochenende etwas gemacht.", "Was hast du am Wochenende gemacht", "Was – hast – du … gemacht?"),
      O("Put in order (question):", "Wann musst du morgen aufstehen", "W-word, modal verb, subject … infinitive at the end."),
      O("Put in order (question):", "Hast du das Buch schon gelesen", "Helping verb first, Partizip last."),
    ],
  });

  // ---------------- 11. Commands ----------------
  B({
    id: "s-imperativ", n: 11, title: "Commands and requests", de: "Imperativ",
    summary: "Verb first: Komm! · Kommt! · Kommen Sie! — and the prefix still goes to the end.",
    idea: `<p>For instructions, requests and advice the <b>verb goes to position 1</b>. There are three forms, depending on who you talk to:</p>
      <ul><li><b>du</b> (one friend): the du-form <b>without -st</b> and without <i>du</i>: <i>du kommst → <b>Komm!</b></i>, <i>du nimmst → <b>Nimm!</b></i>. Verbs that change a → ä lose the umlaut: <i>du fährst → <b>Fahr!</b></i></li>
      <li><b>ihr</b> (several friends): the ihr-form without <i>ihr</i>: <i>ihr kommt → <b>Kommt!</b></i></li>
      <li><b>Sie</b> (polite): verb + <b>Sie</b>: <i><b>Kommen Sie!</b></i></li></ul>
      <p>Add <b>bitte</b> (please) or <b>mal</b> to sound friendlier. Separable prefixes still go to the end.</p>`,
    pattern: ["v verb | m (Sie) bitte … | e (prefix)!"],
    examples: [
      ["v Komm | m bitte | e mit!", "Come along, please! (du)"],
      ["v Nimm | m doch den Bus!", "Just take the bus! (du: nehmen → nimm)"],
      ["v Kommt | m bitte pünktlich!", "Please be on time! (ihr)"],
      ["v Warten | m Sie bitte einen Moment!", "Please wait a moment. (Sie)"],
      ["v Mach | m bitte das Fenster | e zu!", "Please close the window. (zumachen)"],
      ["v Sei | m bitte leise!", "Please be quiet! (sein → sei)"],
      ["v Vergiss | m das nicht!", "Don't forget that!"],
    ],
    variants: [
      ["The forms", tbl(["infinitive", "du", "ihr", "Sie"], [["kommen", "Komm!", "Kommt!", "Kommen Sie!"], ["warten", "Warte!", "Wartet!", "Warten Sie!"], ["nehmen", "Nimm!", "Nehmt!", "Nehmen Sie!"], ["fahren", "Fahr!", "Fahrt!", "Fahren Sie!"], ["anrufen", "Ruf … an!", "Ruft … an!", "Rufen Sie … an!"], ["sein", "Sei!", "Seid!", "Seien Sie!"]]) + `<p>After -t / -d (warten, arbeiten) the du-form keeps an -e: <i>Warte!</i></p>`],
    ],
    mistakes: [
      ["Du komm!", "<b>Komm!</b>", "No du in the command."],
      ["Kommst bitte!", "<b>Komm</b> bitte!", "Remove -st."],
      ["Nehm das Buch!", "<b>Nimm</b> das Buch!", "e → i stays: du nimmst → nimm."],
      ["Bitte Sie warten.", "<b>Warten Sie</b> bitte.", "Sie-form: verb first, then Sie."],
      ["Anrufe mich!", "<b>Ruf</b> mich <b>an</b>!", "Prefix at the end."],
    ],
    tip: "du-command = take the du-form, <b>cut off du and -st</b>: du schläfst → schlaf! (but a→ä loses the umlaut).",
    refs: ["a1-imperative", "c-e-request"],
    tryit: { task: "A friend is visiting your city. Give 3 tips as du-commands, then rewrite one as a polite Sie-command.", model: ["Nimm die U-Bahn, das geht schnell.", "Besuch unbedingt die Altstadt!", "Probier das Essen auf dem Markt!", "Nehmen Sie die U-Bahn."] },
    qs: [
      M("du-command of kommen:", ["Komm!", "Kommst!", "Du komm!"], "du kommst → komm."),
      M("du-command of nehmen:", ["Nimm!", "Nehm!", "Nehme!"], "du nimmst → nimm."),
      M("Polite command of warten:", ["Warten Sie bitte!", "Wartet Sie bitte!", "Sie warten bitte!"], "Verb + Sie."),
      M("du-command of sein:", ["Sei pünktlich!", "Bist pünktlich!", "Seid du pünktlich!"], "sein → sei (du), seid (ihr), seien Sie."),
      F("___ bitte das Fenster zu! (zumachen — du)", "Mach", "Mach … zu!"),
      F("Kinder, ___ bitte leise! (sein — ihr)", "seid", "ihr seid → seid!"),
      SF("du-command: Du rufst mich morgen an.", "Ruf mich morgen an", "Ruf … an!"),
      SF("Sie-command: Sie nehmen Platz.", "Nehmen Sie Platz", "Verb + Sie."),
      SF("du-command: Du fährst langsam.", "Fahr langsam", "du fährst → fahr (no umlaut)."),
      O("Put in order:", "Komm bitte morgen pünktlich|Komm morgen bitte pünktlich", "Verb first."),
      O("Put in order:", "Rufen Sie mich bitte morgen an|Rufen Sie mich morgen bitte an", "Verb + Sie first, prefix last."),
    ],
  });

  // ---------------- 12. und, aber, oder, denn, sondern ----------------
  B({
    id: "s-und", n: 12, title: "Joining: und, aber, oder, denn, sondern", de: "Hauptsatz + Hauptsatz",
    summary: "These words don't count as a position: … , aber ich muss arbeiten.",
    idea: `<p>To join two normal sentences you can use <b>und</b> (and), <b>aber</b> (but), <b>oder</b> (or), <b>denn</b> (because) and <b>sondern</b> (but rather, after a negative).</p>
      <p>These words stand in front of the second sentence, at “<b>position 0</b>” — they <b>don't count</b>. So the second sentence keeps its normal order: position 1, then the verb.</p>
      <p>Put a comma before <b>aber, denn, sondern</b>. Before <b>und / oder</b> there's normally no comma. With <i>und</i> you can leave out a repeated subject: <i>Ich stehe auf und <b>dusche</b>.</i></p>`,
    pattern: ["k sentence 1 | x , | 0 aber / denn … | 1 subject | v verb | m …"],
    examples: [
      ["1 Ich | v bin | m müde | x , | 0 aber | 1 ich | v muss | m noch | e arbeiten.", "I'm tired, but I still have to work."],
      ["1 Ich | v bleibe | m zu Hause | x , | 0 denn | 1 ich | v bin | m krank.", "I'm staying at home because I'm ill."],
      ["1 Er | v trinkt | m Tee | 0 und | 1 sie | v trinkt | m Kaffee.", "He drinks tea and she drinks coffee."],
      ["k Kommst du mit | 0 oder | v bleibst | m du hier?", "Are you coming with us or staying here?"],
      ["1 Ich | v trinke | m keinen Tee | x , | 0 sondern | m Kaffee.", "I don't drink tea, but coffee."],
      ["1 Ich | v bin | m müde | x , | 0 aber | 1 heute | v gehe | m ich trotzdem ins Kino.", "After aber the next sentence can also start with a time word."],
    ],
    variants: [
      ["denn or weil?", `<p>Both mean <i>because</i>. The meaning is the same, only the word order changes:</p>` + frames([["k …, | 0 denn | 1 ich | v bin | m krank.", "denn: normal order"], ["k …, | c weil | m ich krank | v bin.", "weil: verb at the end"]])],
    ],
    mistakes: [
      ["…, aber muss ich arbeiten.", "…, aber <b>ich muss</b> arbeiten.", "aber doesn't count: subject, then verb."],
      ["…, denn ich krank bin.", "…, denn <b>ich bin</b> krank.", "denn: normal order (unlike weil)."],
      ["Ich trinke keinen Tee, aber Kaffee.", "…, <b>sondern</b> Kaffee.", "After a negative + correction → sondern."],
    ],
    tip: "The five “zero” words: <b>ADUSO</b> — <b>a</b>ber, <b>d</b>enn, <b>u</b>nd, <b>s</b>ondern, <b>o</b>der. They change nothing.",
    refs: ["c-konnektoren", "a1-conjunctions", "c-weil"],
    tryit: { task: "Write 3 sentences about your day using aber, denn and sondern.", model: ["Ich möchte heute Sport machen, aber ich habe keine Zeit.", "Ich fahre mit dem Bus, denn mein Auto ist kaputt.", "Ich trinke morgens keinen Kaffee, sondern Tee."] },
    qs: [
      M("Ich habe Hunger, aber ___.", ["ich habe kein Geld", "habe ich kein Geld", "ich kein Geld habe"], "aber = position 0 → normal order."),
      M("Ich gehe nicht ins Kino, ___ ich muss lernen.", ["denn", "weil", "deshalb"], "Normal order after the gap → denn."),
      M("Er wohnt nicht in Berlin, ___ in Hamburg.", ["sondern", "aber", "oder"], "Negative + correction → sondern."),
      M("Which word does NOT change the word order?", ["denn", "weil", "dass"], "denn is a “zero” word; weil and dass send the verb to the end."),
      SF("Join with “aber”: Ich bin müde. Ich muss noch arbeiten.", "Ich bin müde aber ich muss noch arbeiten", "aber + normal order."),
      SF("Join with “denn”: Ich bleibe zu Hause. Ich bin krank.", "Ich bleibe zu Hause denn ich bin krank", "denn + normal order."),
      SF("Join with “und”: Ich stehe auf. Ich dusche.", "Ich stehe auf und dusche|Ich stehe auf und ich dusche", "The repeated subject can be left out."),
      SF("Join with “sondern”: Ich trinke keinen Kaffee. Ich trinke Tee.", "Ich trinke keinen Kaffee sondern Tee", "sondern + the correction."),
      O("Put in order:", "Ich möchte kommen aber ich habe keine Zeit|Ich habe keine Zeit aber ich möchte kommen", "aber is position 0."),
      O("Put in order:", "Wir gehen spazieren denn das Wetter ist schön", "denn + normal order.", false),
    ],
  });

  // ---------------- 13. deshalb, trotzdem, dann ----------------
  B({
    id: "s-deshalb", n: 13, title: "Joining: deshalb, trotzdem, dann", de: "deshalb, trotzdem, dann …",
    summary: "These words take position 1, so the verb comes straight after them: Deshalb bleibe ich zu Hause.",
    idea: `<p>Words like <b>deshalb</b> (that's why), <b>trotzdem</b> (anyway / still), <b>dann</b> and <b>danach</b> (then / after that), <b>außerdem</b> (also, besides) and <b>sonst</b> (otherwise) <b>do count</b>: they take <b>position 1</b> of the second sentence.</p>
      <p>So the <b>verb comes right after them</b>, and the subject comes after the verb — exactly like when you start with a time word.</p>
      <p>You can start a new sentence with them, or join with a comma or with <i>und</i>: <i>Ich bin krank, <b>deshalb bleibe</b> ich zu Hause.</i></p>`,
    pattern: ["k sentence 1 | x . / , | 1 deshalb / trotzdem / dann | v verb | m subject …"],
    examples: [
      ["1 Ich | v bin | m krank | x . | 1 Deshalb | v bleibe | m ich zu Hause.", "I'm ill. That's why I'm staying at home."],
      ["1 Es | v regnet | x . | 1 Trotzdem | v gehen | m wir | e spazieren.", "It's raining. We're going for a walk anyway."],
      ["1 Zuerst | v frühstücke | m ich | x , | 1 dann | v gehe | m ich zur Arbeit.", "First I have breakfast, then I go to work."],
      ["1 Ich | v hatte | m keine Zeit | x , | 1 deshalb | v habe | m ich nicht | e angerufen.", "I had no time, so I didn't call. (Perfekt)"],
      ["1 Die Wohnung | v ist | m groß | x . | 1 Außerdem | v hat | m sie einen Balkon.", "The flat is big. It also has a balcony."],
      ["k Beeil dich | x , | 1 sonst | v verpasst | m du den Zug.", "Hurry up, otherwise you'll miss the train."],
    ],
    variants: [
      ["weil or deshalb?", `<p>Same facts, two directions: <b>weil</b> gives the <b>reason</b> (verb at the end), <b>deshalb</b> gives the <b>result</b> (verb right after).</p>` + frames([["k Ich bleibe zu Hause | x , | c weil | m ich krank | v bin.", "reason"], ["k Ich bin krank | x , | 1 deshalb | v bleibe | m ich zu Hause.", "result"]])],
    ],
    mistakes: [
      ["Deshalb ich bleibe zu Hause.", "Deshalb <b>bleibe ich</b> zu Hause.", "deshalb is position 1 → verb next."],
      ["Es regnet, trotzdem wir gehen spazieren.", "…, trotzdem <b>gehen wir</b> spazieren.", "trotzdem is position 1."],
      ["Ich bin krank, deshalb ich bin zu Hause geblieben.", "…, deshalb <b>bin ich</b> zu Hause geblieben.", "Helping verb right after deshalb."],
    ],
    tip: "Treat <b>deshalb, trotzdem, dann</b> exactly like <b>heute</b>: <i>Heute bleibe ich … / Deshalb bleibe ich …</i>",
    refs: ["c-trotzdem", "c-konnektoren", "c-weil"],
    tryit: { task: "Write 3 pairs of sentences: one with deshalb, one with trotzdem, one with zuerst … dann.", model: ["Ich lerne für die Prüfung, deshalb habe ich wenig Zeit.", "Ich war müde, trotzdem bin ich zum Sport gegangen.", "Zuerst koche ich, dann esse ich mit meiner Familie."] },
    qs: [
      M("Ich bin krank. Deshalb ___.", ["bleibe ich zu Hause", "ich bleibe zu Hause", "ich zu Hause bleibe"], "deshalb = position 1 → verb next."),
      M("Es regnet. ___ gehen wir spazieren.", ["Trotzdem", "Deshalb", "Weil"], "Doing it anyway → trotzdem."),
      M("Der Bus kommt nicht. ___ nehme ich ein Taxi.", ["Deshalb", "Trotzdem", "Denn"], "Result → deshalb."),
      M("“Ich bin müde, deshalb gehe ich ins Bett” means the same as …", ["Ich gehe ins Bett, weil ich müde bin.", "Ich bin müde, weil ich ins Bett gehe.", "Ich bin müde, trotzdem gehe ich ins Bett."], "weil gives the reason, deshalb the result."),
      SF("Join with “deshalb”: Ich habe Hunger. Ich koche.", "Ich habe Hunger deshalb koche ich", "deshalb koche ich."),
      SF("Join with “trotzdem”: Das Wetter ist schlecht. Wir machen ein Picknick.", "Das Wetter ist schlecht trotzdem machen wir ein Picknick", "trotzdem machen wir."),
      SF("Join with “dann”: Zuerst dusche ich. Ich frühstücke.", "Zuerst dusche ich dann frühstücke ich", "dann frühstücke ich."),
      SF("Rewrite with deshalb: Ich bleibe zu Hause, weil ich krank bin.", "Ich bin krank deshalb bleibe ich zu Hause", "reason first, then deshalb + result."),
      O("Put in order:", "Ich hatte keine Zeit deshalb habe ich nicht angerufen", "deshalb habe ich …"),
      O("Put in order:", "Es ist kalt trotzdem gehen wir schwimmen", "trotzdem gehen wir …"),
    ],
  });

  // ---------------- 14. weil, dass, wenn, ob, als ----------------
  B({
    id: "s-nebensatz", n: 14, title: "weil, dass, wenn, ob, als", de: "Nebensätze",
    summary: "After these words the conjugated verb goes to the very end: …, weil ich krank bin.",
    idea: `<p>Some joining words start a <b>side clause</b> (<i>Nebensatz</i>) that can't stand alone. After them, the <b>conjugated verb jumps to the very end</b> of the clause:</p>
      <ul><li><b>weil</b> — because</li><li><b>dass</b> — that</li><li><b>wenn</b> — if / when / whenever</li><li><b>als</b> — when (one time in the past)</li><li><b>ob</b> — whether / if (yes/no)</li><li><b>W-words</b> in indirect questions: <i>Ich weiß nicht, <b>wo</b> er <b>wohnt</b>.</i></li></ul>
      <p>If there are two verb parts, the second part comes first and the <b>conjugated verb is the very last word</b>: <i>…, weil ich arbeiten <b>muss</b> / gearbeitet <b>habe</b></i>. A separable verb is joined again: <i>…, wenn der Zug <b>ankommt</b></i>.</p>
      <p><b>Side clause first?</b> Then the whole side clause is position 1, so the main clause starts with its verb: <i>Wenn ich Zeit habe, <b>komme</b> ich.</i> — verb, comma, verb.</p>`,
    pattern: [
      "k main clause | x , | c weil / dass / wenn … | m subject … | e (2nd part) | v conj. verb",
      "c Wenn … | v verb | x , | v verb | m subject …",
    ],
    examples: [
      ["k Ich bleibe zu Hause | x , | c weil | m ich krank | v bin.", "I'm staying at home because I'm ill."],
      ["k Ich freue mich | x , | c dass | m du morgen | v kommst.", "I'm glad that you're coming tomorrow."],
      ["k Ich komme zu spät | x , | c weil | m ich den Bus | e verpasst | v habe.", "Perfekt: Partizip, then haben last."],
      ["k Ich kann nicht kommen | x , | c weil | m ich | e arbeiten | v muss.", "Modal: infinitive, then the modal verb last."],
      ["k Ruf mich an | x , | c wenn | m der Zug | v ankommt.", "Separable verb joined again: ankommt."],
      ["k Ich weiß nicht | x , | c ob | m er heute | v kommt.", "ob = whether (yes/no)."],
      ["k Können Sie mir sagen | x , | c wo | m der Bahnhof | v ist?", "Indirect question: polite and common."],
      ["c Als | m ich ein Kind | v war | x , | v habe | m ich in einem Dorf | e gewohnt.", "Side clause first → verb, comma, verb."],
      ["c Wenn | m ich Zeit | v habe | x , | v komme | m ich.", "If I have time, I'll come."],
    ],
    variants: [
      ["wenn, als or ob?", tbl(["word", "use", "example"], [["wenn", "if (condition), when (present/future), whenever (repeated)", "Wenn es regnet, bleibe ich zu Hause."], ["als", "when — one single time in the past", "Als ich 18 war, habe ich den Führerschein gemacht."], ["ob", "whether / if — a yes/no question inside a sentence", "Weißt du, ob der Laden heute offen ist?"]])],
    ],
    mistakes: [
      ["…, weil ich bin krank.", "…, weil ich krank <b>bin</b>.", "After weil: verb at the end."],
      ["…, dass er kommt morgen.", "…, dass er morgen <b>kommt</b>.", "After dass: verb at the end."],
      ["…, weil ich muss arbeiten.", "…, weil ich arbeiten <b>muss</b>.", "Conjugated verb is the very last word."],
      ["Wenn ich Zeit habe, ich komme.", "Wenn ich Zeit habe, <b>komme ich</b>.", "Side clause = position 1 → verb next."],
      ["Ich weiß nicht, wenn er kommt.", "Ich weiß nicht, <b>ob</b> er kommt.", "Yes/no inside a sentence → ob."],
      ["Wenn ich ein Kind war, …", "<b>Als</b> ich ein Kind war, …", "One time in the past → als."],
    ],
    tip: "After <b>weil, dass, wenn, ob, als</b> the conjugated verb is <b>kicked to the end</b> — and with two verbs, it's always the <b>last word</b>.",
    refs: ["c-nebensatz", "c-weil", "c-dass", "c-wenn", "c-alswenn", "c-indirekt"],
    tryit: { task: "Write 4 sentences: one with weil + Perfekt, one with dass, one starting with Wenn …, and one polite indirect question.", model: ["Ich bin müde, weil ich schlecht geschlafen habe.", "Ich finde, dass Deutsch nicht so schwer ist.", "Wenn ich Zeit habe, lerne ich am Abend.", "Können Sie mir sagen, wann der Kurs beginnt?"] },
    qs: [
      M("Ich lerne Deutsch, weil ich in Deutschland ___.", ["arbeiten möchte", "möchte arbeiten", "arbeite möchte"], "Infinitive, then the modal verb last."),
      M("Wenn ich Zeit habe, ___.", ["komme ich", "ich komme", "ich kommen"], "Side clause first → verb, comma, verb."),
      M("___ ich 10 Jahre alt war, habe ich in Hamburg gewohnt.", ["Als", "Wenn", "Ob"], "One time in the past → als."),
      M("Weißt du, ___ der Supermarkt heute offen ist?", ["ob", "wenn", "dass"], "Yes/no inside a sentence → ob."),
      M("Ich komme zu spät, weil ich den Zug ___.", ["verpasst habe", "habe verpasst", "verpasse habe"], "Partizip + helping verb last."),
      SF("Join with “weil”: Ich bleibe zu Hause. Ich bin krank.", "Ich bleibe zu Hause weil ich krank bin", "weil … bin."),
      SF("Join with “dass”: Ich glaube. Er kommt morgen.", "Ich glaube dass er morgen kommt", "dass … kommt."),
      SF("Join with “weil”: Ich bin müde. Ich habe schlecht geschlafen.", "Ich bin müde weil ich schlecht geschlafen habe", "weil … geschlafen habe."),
      SF("Join with “weil”: Ich kann nicht kommen. Ich muss arbeiten.", "Ich kann nicht kommen weil ich arbeiten muss", "weil … arbeiten muss."),
      SF("Make it polite: Wo ist der Bahnhof? (Können Sie mir sagen, …)", "Können Sie mir sagen wo der Bahnhof ist", "Indirect question: verb at the end."),
      O("Put in order:", "Wenn es morgen regnet bleiben wir zu Hause|Wir bleiben zu Hause wenn es morgen regnet|Wir bleiben morgen zu Hause wenn es regnet|Wenn es regnet bleiben wir morgen zu Hause", "wenn … regnet, bleiben wir …"),
      O("Put in order:", "Ich weiß nicht ob er heute kommt|Ob er heute kommt weiß ich nicht", "ob … kommt."),
      O("Put in order:", "Ruf mich an wenn der Zug ankommt|Wenn der Zug ankommt ruf mich an", "Separable verb joined: ankommt."),
    ],
  });

  // ---------------- 15. Relative clauses ----------------
  B({
    id: "s-relativ", n: 15, title: "Relative clauses", de: "Relativsätze",
    summary: "der / die / das + verb at the end: Das ist der Mann, der neben mir wohnt.",
    idea: `<p>A relative clause describes a noun (“the man <b>who</b> lives next door”, “the film <b>that</b> I saw”). In German it starts with a <b>relative pronoun</b> — almost the same as the article: <b>der, die, das, den, dem …</b> — and, like after weil, the <b>verb goes to the end</b>.</p>
      <ol class="steps"><li><b>Gender and number</b> come from the noun it describes: <i>der Mann → der …</i>, <i>die Frau → die …</i>.</li><li><b>Case</b> comes from its job <b>inside</b> the relative clause: subject → Nom (<i>der</i>), object → Akk (<i>den</i>), after a Dativ verb or preposition → Dat (<i>dem</i>).</li><li>Commas around it, and the conjugated verb at the end.</li></ol>`,
    pattern: ["k main clause … noun | x , | c der / die / das … | m … | v verb | x ,"],
    examples: [
      ["k Das ist der Mann | x , | c der | m neben mir | v wohnt.", "That's the man who lives next to me. (subject → der)"],
      ["k Das ist der Film | x , | c den | m ich gestern | e gesehen | v habe.", "That's the film I saw yesterday. (object, masculine → den)"],
      ["k Wie heißt die Frau | x , | c die | m dort | v steht?", "What's the name of the woman standing over there?"],
      ["k Das ist das Kind | x , | c dem | m ich | e geholfen | v habe.", "That's the child I helped. (helfen + Dativ → dem)"],
      ["1 Die Leute | x , | c die | m hier | v arbeiten | x , | v sind | m sehr nett.", "The people who work here are very nice. (clause in the middle)"],
      ["k Ich suche eine Wohnung | x , | c die | m einen Balkon | v hat.", "I'm looking for a flat that has a balcony."],
    ],
    variants: [
      ["The relative pronouns", tbl(["", "m", "n", "f", "pl"], [["Nom", "der", "das", "die", "die"], ["Akk", "den", "das", "die", "die"], ["Dat", "dem", "dem", "der", "denen"]]) + `<p>Only the Dativ plural is different from the article: <b>denen</b>.</p>`],
    ],
    mistakes: [
      ["Das ist der Mann, der wohnt neben mir.", "…, der neben mir <b>wohnt</b>.", "Verb at the end."],
      ["Das ist der Film, der ich gesehen habe.", "…, <b>den</b> ich gesehen habe.", "ich is the subject; der Film is the object → den."],
      ["Die Frau, das dort steht …", "Die Frau, <b>die</b> dort steht …", "Gender from the noun: die Frau → die."],
      ["Das ist der Film, was ich gesehen habe.", "…, <b>den</b> ich gesehen habe.", "After a noun use der/die/das, not was."],
    ],
    tip: "Ask two questions: <b>“Which noun?”</b> (→ gender) and <b>“What job does it do in its own clause?”</b> (→ case).",
    refs: ["c-relativ", "a2-relative"],
    tryit: { task: "Describe 3 people or things in your life with a relative clause (der / die / das / den).", model: ["Ich habe einen Bruder, der in Kanada wohnt.", "Das ist die Stadt, die ich am liebsten mag.", "Das ist der Film, den ich am besten finde."] },
    qs: [
      M("Das ist der Mann, ___ neben mir wohnt.", ["der", "den", "dem"], "Subject of the clause → Nom der."),
      M("Das ist der Film, ___ ich gesehen habe.", ["den", "der", "dem"], "ich is the subject; der Film is the object → den."),
      M("Wie heißt die Frau, ___ dort steht?", ["die", "der", "das"], "die Frau, subject → die."),
      M("Das ist das Kind, ___ ich geholfen habe.", ["dem", "das", "den"], "helfen + Dativ → dem."),
      M("Which sentence is correct?", ["Das ist das Auto, das ich kaufen möchte.", "Das ist das Auto, das ich möchte kaufen.", "Das ist das Auto, das möchte ich kaufen."], "Verb at the end: kaufen möchte."),
      F("Die Leute, ___ hier arbeiten, sind nett.", "die", "Plural subject → die."),
      F("Das sind die Kinder, mit ___ ich spiele.", "denen", "mit + Dativ plural → denen."),
      SF("Join: Das ist der Mann. Der Mann wohnt neben mir.", "Das ist der Mann der neben mir wohnt", "der … wohnt."),
      SF("Join: Das ist die Frau. Ich habe die Frau gestern getroffen.", "Das ist die Frau die ich gestern getroffen habe", "die … getroffen habe."),
      O("Put in order:", "Ich suche eine Wohnung die einen Balkon hat", "die … hat."),
      O("Put in order:", "Das ist der Film den ich gestern gesehen habe", "den … gesehen habe."),
    ],
  });

  // ---------------- 16. The middle ----------------
  B({
    id: "s-mitte", n: 16, title: "The middle: nicht, time–manner–place, objects", de: "Das Mittelfeld",
    summary: "Where nicht goes, time before place, and who gets what: Ich gebe ihm das Buch.",
    idea: `<p>The middle of the sentence has a few rules of its own. Three are useful at A2:</p>
      <ol><li><b>nicht</b>: to say “not” for the whole sentence, put <i>nicht</i> <b>near the end</b> — but <b>before</b> the second verb part, a place or an adjective. For nouns without <i>der/die/das</i> use <b>kein</b>.</li>
      <li><b>Time – manner – place</b> (when – how – where): <i>Ich fahre <b>morgen</b> <b>mit dem Zug</b> <b>nach Berlin</b>.</i> (Reasons go between time and manner — the classic name is <i>TeKaMoLo</i>.)</li>
      <li><b>Two objects</b> (someone + something): two nouns → <b>Dativ before Akkusativ</b>. A <b>pronoun comes before a noun</b>. Two pronouns → <b>Akkusativ before Dativ</b>.</li></ol>`,
    pattern: ["1 subject | v verb | m time – (reason) – manner – place … nicht | e (2nd verb part)"],
    examples: [
      ["1 Ich | v komme | m heute nicht.", "I'm not coming today. (nicht near the end)"],
      ["1 Ich | v habe | m das nicht | e verstanden.", "I didn't understand that. (nicht before the Partizip)"],
      ["1 Ich | v wohne | m nicht in Berlin.", "I don't live in Berlin. (nicht before the place)"],
      ["1 Das Essen | v ist | m nicht teuer.", "The food isn't expensive. (nicht before the adjective)"],
      ["1 Ich | v habe | m keine Zeit.", "I have no time. (kein for nouns)"],
      ["1 Wir | v fahren | m am Samstag mit dem Auto nach Köln.", "We're driving to Cologne on Saturday. (time – manner – place)"],
      ["1 Ich | v gebe | m dem Kind das Buch.", "Two nouns: Dativ (dem Kind) before Akkusativ (das Buch)."],
      ["1 Ich | v gebe | m ihm das Buch.", "Pronoun before noun."],
      ["1 Ich | v gebe | m es ihm.", "Two pronouns: Akkusativ (es) before Dativ (ihm)."],
    ],
    mistakes: [
      ["Ich habe nicht das verstanden.", "Ich habe das <b>nicht</b> verstanden.", "nicht goes after the object, before the Partizip."],
      ["Ich habe nicht Zeit.", "Ich habe <b>keine</b> Zeit.", "Noun without article → kein."],
      ["Ich fahre nach Berlin morgen.", "Ich fahre <b>morgen</b> nach Berlin.", "Time before place."],
      ["Ich gebe das Buch ihm.", "Ich gebe <b>ihm</b> das Buch.", "Pronoun before noun."],
      ["Ich gebe ihm es.", "Ich gebe <b>es ihm</b>.", "Two pronouns: Akk before Dat."],
    ],
    tip: "<b>Wann – wie – wo?</b> Answer the questions in this order and your middle is right: <i>Ich fahre morgen (wann) mit dem Bus (wie) zur Arbeit (wo).</i>",
    refs: ["c-negation", "c-datakk", "c-hauptsatz"],
    tryit: { task: "Write 3 sentences: one with nicht in the Perfekt, one with time–manner–place, and one where you give someone something (use a pronoun).", model: ["Ich habe den Film noch nicht gesehen.", "Ich fahre jeden Tag mit dem Fahrrad zur Arbeit.", "Meine Schwester hat Geburtstag, ich schenke ihr ein Buch."] },
    qs: [
      M("Which sentence is correct?", ["Ich habe das nicht verstanden.", "Ich habe nicht das verstanden.", "Ich habe das verstanden nicht."], "nicht before the Partizip."),
      M("Which sentence is correct?", ["Ich fahre morgen mit dem Zug nach Berlin.", "Ich fahre nach Berlin mit dem Zug morgen.", "Ich fahre mit dem Zug morgen nach Berlin."], "Time – manner – place."),
      M("Ich gebe ___ .", ["ihm das Buch", "das Buch ihm", "ihm es"], "Pronoun before noun."),
      M("Ich gebe ___ .", ["es ihm", "ihm es", "es ihn"], "Two pronouns: Akk before Dat."),
      M("Ich habe ___ Hunger.", ["keinen", "nicht", "nichts"], "Noun without article → kein (der Hunger → keinen)."),
      M("Das Hotel ist ___ teuer.", ["nicht", "kein", "keine"], "Adjective → nicht."),
      SF("Make it negative: Ich komme heute.", "Ich komme heute nicht", "nicht near the end."),
      SF("Make it negative: Ich habe den Film gesehen.", "Ich habe den Film nicht gesehen", "nicht before the Partizip."),
      SF("Replace “das Buch” with “es”: Ich gebe dem Mann das Buch.", "Ich gebe es dem Mann", "Pronoun before noun."),
      O("Put in order:", "Wir fahren am Samstag mit dem Auto nach Köln|Am Samstag fahren wir mit dem Auto nach Köln|Mit dem Auto fahren wir am Samstag nach Köln|Nach Köln fahren wir am Samstag mit dem Auto", "Time – manner – place."),
      O("Put in order:", "Ich schenke meiner Mutter einen Schal|Meiner Mutter schenke ich einen Schal|Einen Schal schenke ich meiner Mutter", "Dativ before Akkusativ."),
    ],
  });

  // ---------------- 17. Cheat sheet ----------------
  const ROWS = [
    ["Statements", [
      ["Present", "1 Ich | v lerne | m heute Deutsch.", "s-present"],
      ["Time first", "1 Heute | v lerne | m ich Deutsch.", "s-frame"],
      ["Perfekt", "1 Ich | v habe | m gestern Deutsch | e gelernt.", "s-perfekt"],
      ["Perfekt with sein", "1 Ich | v bin | m nach Berlin | e gefahren.", "s-perfekt"],
      ["Präteritum (sein, haben)", "1 Ich | v war | m gestern krank.", "s-praet"],
      ["Präteritum (modal)", "1 Ich | v musste | m gestern | e arbeiten.", "s-praet"],
      ["Future", "1 Ich | v werde | m nächstes Jahr in Berlin | e studieren.", "s-future"],
      ["Modal verb", "1 Ich | v muss | m heute | e arbeiten.", "s-modal"],
      ["Separable verb", "1 Ich | v rufe | m dich morgen | e an.", "s-trennbar"],
      ["Separable + Perfekt", "1 Ich | v habe | m dich gestern | e angerufen.", "s-trennbar"],
      ["Separable + modal", "1 Ich | v muss | m dich morgen | e anrufen.", "s-trennbar"],
      ["Reflexive", "1 Ich | v freue | m mich auf das Wochenende.", "s-reflexiv"],
      ["Reflexive + Perfekt", "1 Ich | v habe | m mich sehr | e gefreut.", "s-reflexiv"],
      ["würde", "1 Ich | v würde | m gern nach Japan | e reisen.", "s-k2"],
      ["hätte gern", "1 Ich | v hätte | m gern einen Kaffee.", "s-k2"],
      ["nicht", "1 Ich | v habe | m das nicht | e verstanden.", "s-mitte"],
    ]],
    ["Questions and commands", [
      ["Yes/no question", "v Kommst | m du morgen?", "s-fragen"],
      ["Yes/no + Perfekt", "v Hast | m du schon | e gegessen?", "s-fragen"],
      ["W-question", "1 Wo | v wohnst | m du?", "s-fragen"],
      ["W-question + modal", "1 Wann | v musst | m du | e aufstehen?", "s-fragen"],
      ["Polite request", "v Könnten | m Sie mir bitte | e helfen?", "s-k2"],
      ["Command (du)", "v Ruf | m mich bitte | e an!", "s-imperativ"],
      ["Command (Sie)", "v Warten | m Sie bitte!", "s-imperativ"],
    ]],
    ["Joining sentences", [
      ["und, aber, oder, denn", "k Ich bin müde | x , | 0 aber | 1 ich | v muss | m noch | e arbeiten.", "s-und"],
      ["deshalb, trotzdem, dann", "k Ich bin krank | x , | 1 deshalb | v bleibe | m ich zu Hause.", "s-deshalb"],
      ["weil, dass, wenn, ob, als", "k …, | c weil | m ich krank | v bin.", "s-nebensatz"],
      ["… + modal verb", "k …, | c weil | m ich | e arbeiten | v muss.", "s-nebensatz"],
      ["… + Perfekt", "k …, | c weil | m ich den Bus | e verpasst | v habe.", "s-nebensatz"],
      ["… + separable verb", "k …, | c wenn | m der Zug | v ankommt.", "s-nebensatz"],
      ["Side clause first", "c Wenn | m ich Zeit | v habe | x , | v komme | m ich.", "s-nebensatz"],
      ["Indirect question", "k Können Sie mir sagen | x , | c wo | m der Bahnhof | v ist?", "s-nebensatz"],
      ["Relative clause", "k Das ist der Mann | x , | c der | m neben mir | v wohnt.", "s-relativ"],
    ]],
    ["Extra — beyond A2", [
      ["Passive (Präsens)", "1 Das Haus | v wird | m gerade | e renoviert.", "c-passiv"],
      ["Plusquamperfekt (B1)", "1 Ich | v hatte | m schon | e gegessen.", "b1-pqp"],
    ]],
  ];
  LH.BUILD({
    id: "s-cheat", n: 17, title: "Cheat sheet: every pattern", de: "Alle Satzmuster",
    summary: "All the sentence patterns of A2 on one page, in the same colours.",
    idea: `<p>Every pattern from the Sentence builder in one place. Read down the colours: the <b>yellow</b> box is always the conjugated verb, the <b>blue</b> box is always the end. Tap a pattern's name to open its page.</p>`,
    variants: ROWS.map(([h, rows]) => [h, `<div class="cheat">${rows.map(([label, s, id]) => `<div class="crow2"><button class="linkish" data-learn="${id}">${label}</button>${fr(s)}</div>`).join("")}</div>`]),
    refs: [],
    tryit: { task: "Take one simple sentence, e.g. “Ich lerne Deutsch.”, and write it in 5 patterns: Perfekt, with müssen, as a question, after weil, and with würde gern.", model: ["Ich habe Deutsch gelernt.", "Ich muss Deutsch lernen.", "Lernst du Deutsch?", "…, weil ich Deutsch lerne.", "Ich würde gern Deutsch lernen."] },
    cards: [
      ["Present", "subject + <b>verb</b> + …"], ["Perfekt", "<b>haben/sein</b> (2) … <b>Partizip II</b> (end)"], ["Präteritum", "one past verb in position 2 (war, hatte, musste …)"],
      ["Future", "<b>werden</b> (2) … <b>infinitive</b> (end)"], ["Modal verb", "<b>modal</b> (2) … <b>infinitive</b> (end), no zu"], ["Separable verb", "stem (2) … <b>prefix</b> (end) — joined again after modal / weil"],
      ["Yes/no question", "<b>verb</b> first"], ["W-question", "<b>W-word</b> (1) + <b>verb</b> (2)"], ["Command", "<b>verb</b> first: Komm! Kommt! Kommen Sie!"],
      ["und, aber, oder, denn, sondern", "position 0 — normal order after them"], ["deshalb, trotzdem, dann", "position 1 — verb right after them"],
      ["weil, dass, wenn, ob, als", "conjugated verb at the <b>very end</b>"], ["Side clause first", "Wenn …, <b>verb</b> + subject …"], ["Relative clause", "der/die/das … <b>verb</b> at the end"],
      ["Middle", "time – manner – place; nicht before the 2nd verb part"],
    ],
    qs: [
      SF("Perfekt: Ich lerne Deutsch.", "Ich habe Deutsch gelernt", "habe … gelernt."),
      SF("Add “müssen”: Ich lerne Deutsch.", "Ich muss Deutsch lernen", "muss … lernen."),
      SF("Question (yes/no): Du lernst Deutsch.", "Lernst du Deutsch", "Verb first."),
      SF("Complete with weil: Ich bin in der Bibliothek, weil … (ich lerne Deutsch)", "Ich bin in der Bibliothek weil ich Deutsch lerne", "weil … lerne."),
      SF("Wish with würde gern: Ich lerne Deutsch.", "Ich würde gern Deutsch lernen", "würde gern … lernen."),
      SF("Start with “Jeden Tag”: Ich lerne Deutsch.", "Jeden Tag lerne ich Deutsch", "Verb stays 2nd."),
      SF("Future with werden: Ich lerne Deutsch.", "Ich werde Deutsch lernen", "werde … lernen."),
      SF("Präteritum with müssen: Ich lerne Deutsch.", "Ich musste Deutsch lernen", "musste … lernen."),
      M("After which word does the verb go to the END?", ["dass", "aber", "deshalb"], "dass starts a side clause."),
      M("After which word does the verb come IMMEDIATELY?", ["deshalb", "weil", "denn"], "deshalb is position 1."),
      M("After which word does the order NOT change?", ["denn", "weil", "trotzdem"], "denn is position 0."),
      O("Put in order:", "Ich habe keine Zeit weil ich arbeiten muss|Weil ich arbeiten muss habe ich keine Zeit", "weil … arbeiten muss."),
    ],
  });
})();
