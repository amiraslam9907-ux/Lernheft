/* Lernheft content: A2 concepts — helpers + area A (verbs and tenses).
   Every A2 concept explained from scratch, checked against Netzwerk neu A2 (Kursbuch "Grammatik kurz und klar" boxes,
   Grammatikübersicht KB p. 152–163) and Anuj Sir's notes. Explanations, examples and questions are Lernheft's own. */
(function () {
  const LH = window.LH;
  const { tbl, ex } = LH;

  // word-order tiles: the first answer is split into tiles; other answers are accepted orders of the same words
  LH.O = (q, a, x, keep) => ({ k: "order", q, a: a.split("|"), x, keep: !!keep });
  // write a whole sentence (commas and final punctuation are ignored when checking)
  LH.SF = (q, a, x) => ({ k: "fill", q, a: a.split("|"), x, sent: true });

  LH.AREAS = [
    ["A", "Verbs and tenses"],
    ["B", "Articles, nouns, adjectives, pronouns"],
    ["C", "Prepositions"],
    ["D", "Building sentences"],
    ["E", "Communication: what you can do in German"],
    ["F", "Beyond A2"],
  ];

  const mistakes = (list) => `<ul class="mist">${list.map(([w, r, why]) => `<li><span class="w">${w}</span><span class="r">${r}</span>${why ? `<span class="why">${why}</span>` : ""}</li>`).join("")}</ul>`;
  LH.mistakes = mistakes;

  // def: { id, n, area, title, de, summary, ch:[chapters], notes:[topic ids], kb, idea, steps, forms, examples,
  //        contrast, mistakes, tip, tryit:{task, model:[…]}, qs, gen, cards }
  LH.CONCEPT = function (def) {
    const sections = [];
    sections.push({ h: "The idea", p: def.idea });
    if (def.steps) sections.push({ h: "How to build it", p: `<ol class="steps">${def.steps.map((s) => `<li>${s}</li>`).join("")}</ol>` });
    if (def.forms) sections.push({ h: "Forms", p: def.forms });
    if (def.examples) sections.push({ h: "Examples", p: ex(def.examples) });
    if (def.contrast) sections.push({ h: "Don't mix up", p: def.contrast });
    if (def.mistakes) sections.push({ h: "Typical mistakes", p: mistakes(def.mistakes) });
    if (def.tip) sections.push({ h: "Memory tip", p: `<p class="tip">${def.tip}</p>` });
    LH.topics.push({
      id: def.id, level: "A2", group: "concept", area: def.area, n: def.n,
      title: def.title, de: def.de, summary: def.summary,
      src: def.kb || "Lernheft",
      ch: def.ch || [], refs: def.notes || [], tryit: def.tryit || null,
      sections, qs: def.qs, gen: def.gen,
      // flashcards: each typical mistake → the correct version
      cards: def.cards || (def.mistakes || []).map(([w, r, why]) => [`✗ ${w}`, `${r}${why ? `<div class="why">${why}</div>` : ""}`]),
    });
  };
  const C = LH.CONCEPT;
  const { M, F, O, SF } = LH;

  // ---------------- 1. Perfekt ----------------
  C({
    id: "c-perfekt", n: 1, area: "A", title: "The Perfekt", de: "Perfekt",
    summary: "The normal past tense for speaking and messages: haben/sein + Partizip II.",
    ch: [1], notes: ["a1-perfect"], kb: "Kursbuch p. 17 · Grammatikübersicht p. 155",
    idea: `<p>When Germans <b>talk</b> about the past (or write a message or an informal e-mail), they mostly use the <b>Perfekt</b>. It looks like the English “I <i>have</i> done”, but it is used where English says “I <i>did</i>”: <i>Gestern <b>habe</b> ich Pizza <b>gegessen</b></i> = Yesterday I ate pizza.</p>
      <p>The Perfekt always has <b>two parts</b>:</p>
      <ol><li>a <b>helping verb</b> — <i>haben</i> or <i>sein</i> — in the normal verb place (position 2), changed for the person (ich habe, du hast …);</li>
      <li>the <b>Partizip II</b> (the past participle, like English “eaten”, “gone”) at the <b>very end</b> of the sentence. It never changes.</li></ol>
      <p>The two parts make a bracket around the rest of the sentence. The book calls it the <b>Satzklammer</b> (sentence bracket): <i>Ich <b>habe</b> gestern mit meiner Schwester <b>telefoniert</b>.</i></p>`,
    steps: [
      "Choose the helping verb. Use <b>sein</b> when the verb means <b>moving from A to B</b> (gehen, fahren, fliegen, kommen, reisen, laufen) or a <b>change of state</b> (aufstehen, einschlafen, aufwachen, werden, sterben), and with <b>sein, bleiben, passieren</b>. Use <b>haben</b> for everything else — that's most verbs.",
      "Put the helping verb in <b>position 2</b> and give it the right ending: ich habe/bin, du hast/bist, er hat/ist, wir haben/sind, ihr habt/seid, sie haben/sind.",
      "Make the <b>Partizip II</b> (see the table) and put it at the <b>end</b>.",
    ],
    forms: tbl(["Type of verb", "Rule", "Examples"], [
      ["regular", "<b>ge</b> + stem + <b>t</b>", "machen → gemacht · kaufen → gekauft · spielen → gespielt"],
      ["stem ends in -t / -d", "<b>ge</b> + stem + <b>et</b>", "arbeiten → gearbeitet · warten → gewartet · reden → geredet"],
      ["irregular (learn them!)", "<b>ge</b> + stem + <b>en</b>, often a new vowel", "fahren → gefahren · finden → gefunden · trinken → getrunken · schreiben → geschrieben"],
      ["mixed", "<b>ge</b> + new stem + <b>t</b>", "bringen → gebracht · denken → gedacht · kennen → gekannt · wissen → gewusst"],
      ["separable (an-, auf-, ein- …)", "prefix + <b>ge</b> + rest", "einkaufen → eingekauft · anrufen → angerufen · aufstehen → aufgestanden"],
      ["inseparable (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-)", "<b>no ge-</b>", "besuchen → besucht · verstehen → verstanden · erzählen → erzählt · gefallen → gefallen"],
      ["ending in -ieren", "<b>no ge-</b>, ends in -t", "studieren → studiert · telefonieren → telefoniert · passieren → passiert"],
    ]) + tbl(["", "haben", "sein"], [["ich", "habe", "bin"], ["du", "hast", "bist"], ["er / es / sie", "hat", "ist"], ["wir", "haben", "sind"], ["ihr", "habt", "seid"], ["sie / Sie", "haben", "sind"]], "The helping verbs in the present tense"),
    examples: [
      ["Ich <b>habe</b> am Wochenende viel <b>gearbeitet</b>.", "I worked a lot at the weekend. (haben — no movement)"],
      ["Wir <b>sind</b> mit dem Zug nach Wien <b>gefahren</b>.", "We went to Vienna by train. (sein — A → B)"],
      ["Sie <b>ist</b> um 6 Uhr <b>aufgestanden</b>.", "She got up at 6. (sein — change of state; separable: auf-ge-standen)"],
      ["<b>Hast</b> du Anna schon <b>kennengelernt</b>?", "Have you met Anna yet? (question: helping verb first)"],
      ["Was <b>ist</b> <b>passiert</b>?", "What happened? (passieren takes sein)"],
      ["Er <b>ist</b> zu Hause <b>geblieben</b>.", "He stayed at home. (bleiben takes sein)"],
      ["Ich komme nicht, weil ich krank <b>geworden</b> <b>bin</b>.", "In a weil/dass clause the helping verb goes to the very end."],
    ],
    contrast: `<p><b>haben or sein?</b> Ask: “Does someone or something move from one place to another, or change its state?” — then <b>sein</b>. <i>Ich bin nach Hause gegangen</i> (movement) but <i>Ich habe zu Hause gegessen</i> (no movement).</p>
      <p>Careful: <i>fahren</i> with a direct object takes <b>haben</b>: <i>Ich <b>habe</b> das Auto in die Garage gefahren.</i> In southern Germany, Austria and Switzerland you will also hear <i>ich <b>bin</b> gestanden / gesessen / gelegen</i>; the books use <i>habe</i>.</p>`,
    mistakes: [
      ["Ich habe nach Berlin gefahren.", "Ich <b>bin</b> nach Berlin gefahren.", "Movement from A to B → sein."],
      ["Ich habe gestudiert.", "Ich habe <b>studiert</b>.", "-ieren verbs have no ge-."],
      ["Er hat besucht seine Oma.", "Er hat seine Oma <b>besucht</b>.", "The Partizip goes to the very end."],
      ["Ich habe angeruft.", "Ich habe <b>angerufen</b>.", "rufen is irregular: gerufen → angerufen."],
      ["Sie hat geverstanden.", "Sie hat <b>verstanden</b>.", "ver- is inseparable → no ge-."],
    ],
    tip: "sein-verbs in one picture: someone <b>gets up</b> (aufstehen), <b>goes</b> out (gehen), <b>travels</b> (fahren, fliegen) … something <b>happens</b> (passieren), they <b>become</b> tired (werden) and <b>stay</b> (bleiben) at home.",
    tryit: { task: "Write 3 sentences about what you did last weekend. Use at least one verb with sein.", model: ["Am Samstag habe ich lange geschlafen.", "Dann bin ich mit Freunden in die Stadt gefahren.", "Am Abend haben wir zusammen gekocht."] },
    qs: [
      M("Wir ___ letzten Sommer nach Spanien geflogen.", ["sind", "haben", "werden"], "fliegen = movement from A to B → sein."),
      M("Ich ___ gestern lange geschlafen.", ["habe", "bin", "war"], "schlafen: no movement → haben."),
      M("Was ___ passiert?", ["ist", "hat", "wird"], "passieren always takes sein."),
      M("Er ___ den ganzen Tag zu Hause geblieben.", ["ist", "hat", "war"], "bleiben takes sein (even though nobody moves)."),
      M("Partizip II of besuchen:", ["besucht", "gebesucht", "besuchen"], "be- is inseparable → no ge-."),
      M("Partizip II of einkaufen:", ["eingekauft", "geeinkauft", "einkauft"], "Separable: ein + ge + kauft."),
      M("Partizip II of telefonieren:", ["telefoniert", "getelefoniert", "telefonierte"], "-ieren → no ge-."),
      M("Partizip II of bringen:", ["gebracht", "gebringt", "gebrungen"], "Mixed verb: gebracht."),
      F("Ich habe den ganzen Tag ___. (arbeiten)", "gearbeitet", "Stem ends in -t → ge…et."),
      F("Hast du das Buch schon ___? (lesen)", "gelesen", "lesen → gelesen (irregular)."),
      F("Sie ist um sieben Uhr ___. (aufstehen)", "aufgestanden", "auf + ge + standen; change of state → sein."),
      F("Wir haben Kaffee ___. (trinken)", "getrunken", "trinken → getrunken."),
      F("Ich habe dich nicht ___. (verstehen)", "verstanden", "ver- → no ge-."),
      F("Er ___ mit dem Bus gekommen.", "ist", "kommen → sein."),
      F("Ihr ___ gestern lange gefeiert.", "habt", "feiern → haben; ihr habt."),
      O("Put in order (Perfekt):", "Ich habe gestern einen Film gesehen|Gestern habe ich einen Film gesehen|Einen Film habe ich gestern gesehen", "Helping verb in position 2, Partizip at the end."),
      O("Put in order (question):", "Hast du schon gegessen", "Yes/no question: helping verb first, Partizip last."),
      O("Put in order:", "Am Montag bin ich nach Hamburg gefahren|Ich bin am Montag nach Hamburg gefahren|Nach Hamburg bin ich am Montag gefahren", "Time first → verb (bin) second → subject → … → Partizip at the end.", true),
      SF("Rewrite in the Perfekt: Ich kaufe ein Geschenk.", "Ich habe ein Geschenk gekauft", "kaufen → hat gekauft."),
      SF("Rewrite in the Perfekt: Wir fahren nach Köln.", "Wir sind nach Köln gefahren", "fahren (A → B) → sind gefahren."),
      M("Which sentence is correct?", ["Ich bin um 7 Uhr aufgewacht.", "Ich habe um 7 Uhr aufgewacht.", "Ich bin um 7 Uhr aufwachte."], "aufwachen = change of state → sein + aufgewacht."),
      M("Ich komme zu spät, weil ich den Bus ___.", ["verpasst habe", "habe verpasst", "verpasst"], "In a weil-clause the helping verb goes to the very end."),
    ],
  });

  // ---------------- 2. Präteritum of sein, haben, werden, modals ----------------
  C({
    id: "c-praet1", n: 2, area: "A", title: "Past of sein, haben and modal verbs", de: "Präteritum: war, hatte, konnte …",
    summary: "For sein, haben, werden and the modal verbs, Germans use the simple past: ich war, ich hatte, ich musste.",
    ch: [2, 6], notes: ["a2-past"], kb: "Kursbuch p. 27, 73 · Grammatikübersicht p. 154",
    idea: `<p>German has two past tenses. For most verbs you use the Perfekt when speaking (concept 1). But a few very common verbs are almost always used in the <b>Präteritum</b> (simple past), even in speech:</p>
      <ul><li><b>sein</b> → <i>ich war</i> (I was)</li><li><b>haben</b> → <i>ich hatte</i> (I had)</li><li><b>werden</b> → <i>ich wurde</i> (I became)</li><li>the <b>modal verbs</b> → <i>ich konnte, musste, durfte, wollte, sollte, mochte</i></li></ul>
      <p><i>Ich bin krank gewesen</i> is correct German, but people nearly always say <i>Ich <b>war</b> krank</i>. The Kursbuch says the same: <i>ich bin gewesen / habe gehabt</i> is rarely used.</p>
      <p>Good news: the endings are easy, and <b>ich and er/es/sie have the same form</b> (no ending): <i>ich war, er war; ich musste, sie musste</i>.</p>`,
    steps: [
      "Take the past stem: sein → <b>war</b>, haben → <b>hatte</b>, werden → <b>wurde</b>, modal verb → stem <b>without umlaut</b> + <b>-te</b> (müssen → muss<b>te</b>, können → konn<b>te</b>, dürfen → durf<b>te</b>).",
      "Add the person ending: ich –, du <b>-st</b>, er/es/sie –, wir <b>-n</b>, ihr <b>-t</b>, sie/Sie <b>-n</b>.",
      "With a modal verb, the second verb goes to the end as an infinitive, just like in the present: <i>Ich <b>musste</b> früh <b>aufstehen</b>.</i>",
    ],
    forms: tbl(["", "sein", "haben", "werden"], [["ich", "war", "hatte", "wurde"], ["du", "warst", "hattest", "wurdest"], ["er / es / sie", "war", "hatte", "wurde"], ["wir", "waren", "hatten", "wurden"], ["ihr", "wart", "hattet", "wurdet"], ["sie / Sie", "waren", "hatten", "wurden"]]) +
      tbl(["", "können", "müssen", "dürfen", "wollen", "sollen", "mögen"], [["ich", "konnte", "musste", "durfte", "wollte", "sollte", "mochte"], ["du", "konntest", "musstest", "durftest", "wolltest", "solltest", "mochtest"], ["er / es / sie", "konnte", "musste", "durfte", "wollte", "sollte", "mochte"], ["wir", "konnten", "mussten", "durften", "wollten", "sollten", "mochten"], ["ihr", "konntet", "musstet", "durftet", "wolltet", "solltet", "mochtet"], ["sie / Sie", "konnten", "mussten", "durften", "wollten", "sollten", "mochten"]], "Modal verbs: no umlaut in the past. möchten has no past of its own — use wollte."),
    examples: [
      ["Gestern <b>war</b> ich müde.", "Yesterday I was tired."],
      ["Wir <b>hatten</b> keine Zeit.", "We had no time."],
      ["Als Kind <b>wollte</b> ich Pilot werden.", "As a child I wanted to become a pilot."],
      ["In der Schule <b>mussten</b> wir eine Uniform tragen.", "At school we had to wear a uniform."],
      ["<b>Durftest</b> du abends ausgehen?", "Were you allowed to go out in the evening?"],
      ["Es <b>wurde</b> kalt.", "It got cold."],
      ["Ich <b>konnte</b> nicht kommen, weil ich arbeiten <b>musste</b>.", "I couldn't come because I had to work."],
    ],
    contrast: `<p><b>musste ≠ müsste.</b> <i>Ich musste</i> (no umlaut) = I had to (past). <i>Ich müsste</i> (with ü) = I would have to (Konjunktiv II, concept 12). The same with <i>konnte</i> (could, past: was able to) and <i>könnte</i> (could, polite/possible). One dot-pair changes the meaning!</p>`,
    mistakes: [
      ["Ich bin gestern krank gewesen.", "Ich <b>war</b> gestern krank.", "Not wrong, but sounds unusual. Use war."],
      ["Er musstet arbeiten.", "Er <b>musste</b> arbeiten.", "er has no ending: er musste."],
      ["Ich müsste gestern arbeiten.", "Ich <b>musste</b> gestern arbeiten.", "Past = no umlaut."],
      ["Ich möchtete Kaffee.", "Ich <b>wollte</b> Kaffee.", "möchten has no past form."],
      ["Wir wart im Kino.", "Wir <b>waren</b> im Kino.", "wir waren, ihr wart."],
    ],
    tip: "ich = er/sie/es in the past. If you know <i>ich war</i>, you also know <i>sie war</i>.",
    tryit: { task: "Write 3 sentences about your childhood with war, hatte and a modal verb (musste, durfte, konnte, wollte).", model: ["Als Kind war ich sehr aktiv.", "Ich hatte einen Hund.", "Ich durfte abends nicht lange fernsehen."] },
    gen: () => {
      const forms = { sein: ["war", "warst", "war", "waren", "wart", "waren"], haben: ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"], werden: ["wurde", "wurdest", "wurde", "wurden", "wurdet", "wurden"] };
      const P = ["ich", "du", "er", "wir", "ihr", "sie (they)"];
      return Object.entries(forms).flatMap(([v, f]) => [1, 3, 4].map((i) => ({ id: `cpr1:${v}:${i}`, k: "fill", q: `Präteritum of ${v}: ${P[i]} ___`, a: [f[i]], x: `${v}: ${f.join(", ")}.` })));
    },
    qs: [
      F("Gestern ___ ich sehr müde. (sein)", "war", "ich war."),
      F("___ du am Wochenende Zeit? (haben)", "Hattest|hattest", "du hattest."),
      F("Wir ___ letztes Jahr in Italien. (sein)", "waren", "wir waren."),
      F("Als Kind ___ ich nicht gut schwimmen. (können)", "konnte", "können → konnte (no umlaut)."),
      F("Früher ___ wir jeden Tag Hausaufgaben machen. (müssen)", "mussten", "wir mussten."),
      F("Mit 16 ___ sie noch nicht Auto fahren. (dürfen)", "durfte", "sie durfte."),
      F("Er ___ Arzt werden, aber er ist Lehrer geworden. (wollen)", "wollte", "er wollte."),
      M("“I had to work.”", ["Ich musste arbeiten.", "Ich müsste arbeiten.", "Ich habe arbeiten gemusst."], "musste = past; müsste = would have to."),
      M("Most natural in speech:", ["Ich war krank.", "Ich bin krank gewesen.", "Ich wurde krank gewesen."], "With sein, Germans prefer war."),
      M("Which form is correct? ihr ___ (sein)", ["wart", "wart ihr", "wurdet"], "ihr wart."),
      M("Past of “ich möchte”:", ["ich wollte", "ich möchtete", "ich mochte"], "möchten has no past; use wollte."),
      M("Es ___ dunkel. (It got dark.)", ["wurde", "war geworden", "wird"], "werden → wurde."),
      O("Put in order:", "Als Kind musste ich früh ins Bett gehen|Ich musste als Kind früh ins Bett gehen", "Modal in position 2, infinitive at the end.", true),
      O("Put in order (question):", "Konntest du gestern kommen", "Yes/no question: modal first, infinitive last.", true),
      SF("Rewrite in the past: Ich habe keine Zeit.", "Ich hatte keine Zeit", "haben → hatte."),
      SF("Rewrite in the past: Wir müssen lange warten.", "Wir mussten lange warten", "müssen → mussten."),
    ],
  });

  // ---------------- 3. Präteritum of other verbs ----------------
  C({
    id: "c-praet2", n: 3, area: "A", title: "Past of other verbs (for reading)", de: "Präteritum: kam, ging, machte …",
    summary: "Stories, news and books use the Präteritum. Recognise it: kam = came, ging = went, sagte = said.",
    ch: [6, 7], notes: ["a2-past"], kb: "Kursbuch p. 164 (verb list) · Anuj Sir's Präteritum notes",
    idea: `<p>In <b>written</b> German — stories, news, books, reports — the past is usually told in the <b>Präteritum</b>: <i>Der Zug <b>kam</b> zu spät. Alle <b>warteten</b>.</i> At A2 you mostly need to <b>recognise</b> these forms when you read or listen to a story, and you will speak in the Perfekt.</p>
      <p>There are two kinds of verbs:</p>
      <ul><li><b>Regular (weak) verbs</b> add <b>-te</b>: mach<b>te</b>, wohn<b>te</b>, kauf<b>te</b>. After -t/-d: arbeit<b>ete</b>, wart<b>ete</b>.</li>
      <li><b>Irregular (strong) verbs</b> change their vowel and get <b>no ending</b> in ich/er: kommen → <b>kam</b>, gehen → <b>ging</b>, fahren → <b>fuhr</b>, sehen → <b>sah</b>. These must be learnt — the Kursbuch list on p. 164 gives the Perfekt; the Präteritum is in the Lernheft verb lists.</li></ul>
      <p>A handful are “mixed”: new vowel <i>and</i> -te: bringen → <b>brachte</b>, denken → <b>dachte</b>, kennen → <b>kannte</b>, wissen → <b>wusste</b>.</p>`,
    steps: [
      "Spot the form: a <b>-te</b> in the middle/end means a regular verb in the past (sag-te, hör-te-n).",
      "No -te but an unusual vowel (kam, ging, sah, las, fand)? It's an irregular verb — find the infinitive from the list.",
      "Separable verbs: the prefix is at the end of the clause, just like in the present: <i>Der Zug <b>kam</b> um 8 Uhr <b>an</b></i> = ankommen.",
    ],
    forms: tbl(["", "regular: machen", "irregular: kommen"], [["ich", "machte", "kam"], ["du", "machtest", "kamst"], ["er / es / sie", "machte", "kam"], ["wir", "machten", "kamen"], ["ihr", "machtet", "kamt"], ["sie / Sie", "machten", "kamen"]]) +
      tbl(["Infinitive", "Präteritum", "Infinitive", "Präteritum"], [["gehen", "ging", "geben", "gab"], ["kommen", "kam", "nehmen", "nahm"], ["fahren", "fuhr", "sprechen", "sprach"], ["sehen", "sah", "finden", "fand"], ["lesen", "las", "bleiben", "blieb"], ["schreiben", "schrieb", "rufen / anrufen", "rief (an)"], ["stehen / aufstehen", "stand (auf)", "liegen", "lag"], ["sitzen", "saß", "essen", "aß"], ["trinken", "trank", "schlafen", "schlief"], ["laufen", "lief", "treffen", "traf"]], "The most frequent irregular forms"),
    examples: [
      ["Es <b>war</b> einmal ein König. Er <b>hatte</b> drei Töchter.", "Once upon a time there was a king. He had three daughters."],
      ["Der Mann <b>stieg</b> in den Zug <b>ein</b> und <b>setzte</b> sich.", "The man got on the train and sat down. (einsteigen, sich setzen)"],
      ["Plötzlich <b>klingelte</b> das Telefon.", "Suddenly the phone rang."],
      ["Sie <b>las</b> die Nachricht und <b>lachte</b>.", "She read the message and laughed."],
    ],
    contrast: `<p>Same meaning, different style: <i>Er <b>ging</b> nach Hause</i> (written story) = <i>Er <b>ist</b> nach Hause <b>gegangen</b></i> (speaking). See concept 4.</p>`,
    mistakes: [
      ["Er gehte nach Hause.", "Er <b>ging</b> nach Hause.", "gehen is irregular."],
      ["Ich kamte spät.", "Ich <b>kam</b> spät.", "Irregular verbs don't add -te."],
      ["Der Zug ankam um 8.", "Der Zug <b>kam</b> um 8 <b>an</b>.", "Separable prefix at the end."],
    ],
    tip: "Read short stories or the Netzwerk Lesetexte and underline every Präteritum form. After a few texts the 20 most common ones become automatic.",
    gen: () => {
      const skip = ["sein", "haben", "werden"];
      const list = LH.STRONG.filter((s) => !skip.includes(s[0]));
      return list.map(([inf, mean, pr]) => {
        const others = LH.pick(list.map((s) => s[0]), 2, [inf]);
        return { id: `cpr2:${inf}`, k: "mc", q: `“${pr}” is the Präteritum of …`, o: [inf, ...others], x: `${inf} (${mean}) → ${pr}.` };
      });
    },
    qs: [
      M("“Sie sagte nichts.” — sagte is the past of …", ["sagen", "sehen", "sitzen"], "-te → a regular verb: sag-te."),
      M("“Wir warteten lange.” means …", ["We waited a long time.", "We wait a long time.", "We will wait a long time."], "warten → wartete (extra e after -t)."),
      M("Which verb is in the Präteritum?", ["Er ging.", "Er geht.", "Er ist gegangen."], "ging = Präteritum; ist gegangen = Perfekt."),
      M("“Der Bus fuhr ab.” — the infinitive is …", ["abfahren", "fahren ab", "abfuhren"], "Separable: the prefix ab stands at the end."),
      F("Präteritum, er: machen → er ___", "machte", "regular: mach + te."),
      F("Präteritum, sie (she): arbeiten → sie ___", "arbeitete", "Stem ends in -t → extra e: arbeit-ete."),
      F("Präteritum, ich: gehen → ich ___", "ging", "irregular."),
      F("Präteritum, wir: kommen → wir ___", "kamen", "kam + en."),
      F("Präteritum, er: denken → er ___", "dachte", "mixed verb: dachte."),
      M("Where do you usually find the Präteritum of verbs like gehen or kommen?", ["In stories, news and books", "In short chat messages", "In questions only"], "Written past → Präteritum; spoken → Perfekt."),
    ],
  });

  // ---------------- 4. Perfekt vs Präteritum ----------------
  C({
    id: "c-perf-praet", n: 4, area: "A", title: "Perfekt or Präteritum?", de: "Perfekt oder Präteritum",
    summary: "Same past, different style: speak in the Perfekt, write stories in the Präteritum — except sein, haben and modals.",
    ch: [1, 2, 6], notes: ["a1-perfect", "a2-past"], kb: "Grammatikübersicht p. 154–155",
    idea: `<p>Both tenses talk about the <b>finished past</b>. There is <b>no difference in meaning</b> like the English “I did” vs “I have done”. The difference is <b>style</b>:</p>
      ${tbl(["Situation", "Use", "Example"], [["talking, phone calls, chat messages, informal e-mails, the Goethe Sprechen and Schreiben parts", "<b>Perfekt</b> for most verbs", "Ich habe gestern Fußball gespielt."], ["the same situations, but with sein, haben, werden or a modal verb", "<b>Präteritum</b>", "Ich war müde. Ich musste arbeiten."], ["stories, news, books, reports", "<b>Präteritum</b> for all verbs", "Er spielte Fußball und war glücklich."]])}
      <p>So a typical spoken sentence mixes both: <i>Ich <b>war</b> gestern im Kino und <b>habe</b> einen tollen Film <b>gesehen</b>.</i></p>`,
    steps: [
      "Speaking or writing a message? Is the verb sein, haben, werden or a modal (können, müssen …)? → Präteritum (war, hatte, musste).",
      "Any other verb → Perfekt (habe gemacht, bin gefahren).",
      "Writing a story or report? → Präteritum is fine for every verb.",
    ],
    examples: [
      ["Am Wochenende <b>war</b> ich in Berlin. Ich <b>habe</b> viele Museen <b>besucht</b>.", "spoken: war + Perfekt"],
      ["Ich <b>konnte</b> nicht kommen, weil ich krank <b>war</b>.", "modal + sein → Präteritum"],
      ["Wir <b>hatten</b> viel Spaß und <b>haben</b> lange <b>getanzt</b>.", "haben → hatten; tanzen → Perfekt"],
      ["(Story) Der Junge <b>öffnete</b> die Tür und <b>sah</b> einen Hund.", "written story → Präteritum"],
    ],
    contrast: `<p>English uses “I have done” for things connected to now, and “I did” for finished time. German doesn't make this difference — <i>Gestern habe ich Pizza gegessen</i> is perfect German, even with “yesterday”.</p>`,
    mistakes: [
      ["Gestern ich habe gegessen Pizza.", "Gestern <b>habe ich</b> Pizza <b>gegessen</b>.", "Verb in position 2, Partizip at the end."],
      ["Ich habe Zeit gehabt und bin müde gewesen.", "Ich <b>hatte</b> Zeit und <b>war</b> müde.", "Correct, but the Präteritum sounds natural with haben/sein."],
      ["(chat message) Ich fuhr nach Hause.", "Ich <b>bin</b> nach Hause <b>gefahren</b>.", "In messages use the Perfekt for normal verbs."],
    ],
    tip: "Rule of thumb for the exam: <b>war, hatte, musste, konnte, wollte, durfte</b> + Perfekt for everything else.",
    tryit: { task: "Write a short message (3–4 sentences) to a friend about your last holiday. Mix war/hatte with the Perfekt.", model: ["Hallo Tom, wir waren eine Woche in Österreich.", "Das Wetter war super und wir sind viel gewandert.", "Leider hatte ich am letzten Tag Kopfschmerzen und musste im Hotel bleiben."] },
    qs: [
      M("Most natural in a chat message: “I went to the cinema.”", ["Ich bin ins Kino gegangen.", "Ich ging ins Kino.", "Ich war ins Kino gegangen."], "Messages → Perfekt for normal verbs."),
      M("Most natural in speech: “I was ill.”", ["Ich war krank.", "Ich bin krank gewesen.", "Ich wurde krank gewesen."], "sein → Präteritum."),
      M("Most natural in speech: “We had to wait.”", ["Wir mussten warten.", "Wir haben warten gemusst.", "Wir sind warten müssen."], "Modal → Präteritum."),
      M("In a fairy tale you read: “Der König ___ eine Tochter.”", ["hatte", "hat gehabt", "habt"], "Stories → Präteritum."),
      M("Is “Gestern habe ich Pizza gegessen” correct?", ["Yes — German uses the Perfekt with “gestern” too", "No — with gestern you must use Präteritum", "No — gestern needs the present tense"], "No English-style rule in German."),
      M("Choose the natural spoken pair: “Ich ___ müde und ___ früh ins Bett gegangen.”", ["war · bin", "bin gewesen · ging", "war · habe"], "war (sein → Präteritum) + bin gegangen (Perfekt, movement)."),
      M("Do Perfekt and Präteritum differ in meaning?", ["No, only in style (spoken vs written)", "Yes: Präteritum is further in the past", "Yes: Perfekt is only for today"], "Same meaning, different style."),
      F("Spoken: Wir ___ viel Spaß. (haben, past)", "hatten", "haben → hatten."),
      F("Spoken: Ich ___ gestern Fußball gespielt.", "habe", "spielen → Perfekt with haben."),
      F("Spoken: Leider ___ ich nicht kommen. (können, past)", "konnte", "Modal → Präteritum."),
      SF("Make it spoken style: Ich spielte Tennis.", "Ich habe Tennis gespielt", "Speaking → Perfekt."),
      SF("Make it spoken style: Wir fuhren nach Wien.", "Wir sind nach Wien gefahren", "fahren → sind gefahren."),
    ],
  });

  // ---------------- 5. werden ----------------
  C({
    id: "c-werden", n: 5, area: "A", title: "werden and talking about the future", de: "werden · Zukunft",
    summary: "werden = to become (Er wird Arzt). The future is usually just the present + a time word.",
    ch: [6], notes: [], kb: "Kursbuch p. 73",
    idea: `<p><b>werden</b> means <b>to become / to get</b>. It describes a change: someone gets a new job, a new age, a new feeling; the weather changes.</p>
      <ul><li><b>werden + job</b> (no article!): <i>Sie <b>wird</b> Ärztin.</i> = She is going to be a doctor.</li>
      <li><b>werden + adjective</b>: <i>Es <b>wird</b> kalt.</i> = It's getting cold. <i>Er <b>wird</b> nervös.</i></li>
      <li><b>werden + age</b>: <i>Meine Oma <b>wird</b> morgen 80.</i> = My grandma turns 80 tomorrow.</li></ul>
      <p><b>Talking about the future:</b> German usually uses the <b>present tense + a time word</b>: <i>Morgen <b>fahre</b> ich nach Berlin.</i> <i>Nächste Woche <b>habe</b> ich Urlaub.</i> That's perfectly correct and the most common way.</p>
      <p>You will also see <b>werden + infinitive</b> for plans, promises and predictions: <i>Ich <b>werde</b> dich <b>anrufen</b>.</i> (I will call you.) <i>Morgen <b>wird</b> es <b>regnen</b>.</i> This is mainly taught at B1, but it's good to recognise it.</p>`,
    steps: [
      "Conjugate werden — it's irregular: ich werde, du <b>wirst</b>, er <b>wird</b>, wir werden, ihr werdet, sie werden.",
      "Put the new state after it: a job (no article), an adjective or an age.",
      "Past: <i>wurde</i> (Präteritum) or <i>ist geworden</i> (Perfekt, with <b>sein</b> — it's a change of state).",
    ],
    forms: tbl(["", "Präsens", "Präteritum", "Perfekt"], [["ich", "werde", "wurde", "bin geworden"], ["du", "wirst", "wurdest", "bist geworden"], ["er / es / sie", "wird", "wurde", "ist geworden"], ["wir", "werden", "wurden", "sind geworden"], ["ihr", "werdet", "wurdet", "seid geworden"], ["sie / Sie", "werden", "wurden", "sind geworden"]]),
    examples: [
      ["Was willst du später <b>werden</b>? — Ich möchte Lehrerin <b>werden</b>.", "What do you want to be later? — I'd like to become a teacher."],
      ["Im Herbst <b>wird</b> es früh dunkel.", "In autumn it gets dark early."],
      ["Er ist arbeitslos <b>geworden</b>.", "He became unemployed."],
      ["Mein Sohn <b>wird</b> nächste Woche 10.", "My son turns 10 next week."],
      ["Nächstes Jahr <b>mache</b> ich eine Ausbildung.", "Future with the present tense + time word."],
    ],
    contrast: `<p><b>will ≠ will!</b> German <i>ich <b>will</b></i> means <b>I want</b> (wollen). English “I will” is <i>ich <b>werde</b></i>. <i>Ich will Arzt werden</i> = I <b>want</b> to become a doctor.</p>
      <p><b>bekommen ≠ become.</b> <i>bekommen</i> means <b>to get / receive</b>: <i>Ich bekomme ein Geschenk</i> = I get a present.</p>`,
    mistakes: [
      ["Ich werde ein Lehrer.", "Ich werde <b>Lehrer</b>.", "No article with jobs after werden/sein."],
      ["Er werdet müde.", "Er <b>wird</b> müde.", "werden is irregular: er wird."],
      ["Ich bekomme Arzt.", "Ich <b>werde</b> Arzt.", "bekommen = to receive."],
      ["Sie hat 30 geworden.", "Sie <b>ist</b> 30 geworden.", "werden → sein in the Perfekt."],
    ],
    tip: "Change → werden. Receive → bekommen. Want → wollen (ich will).",
    tryit: { task: "Write 3 sentences: what you wanted to become as a child, what you are becoming now, and one plan for next year (present tense + time word).", model: ["Als Kind wollte ich Pilot werden.", "Jetzt werde ich Ingenieur.", "Nächstes Jahr mache ich die B1-Prüfung."] },
    qs: [
      F("Du ___ jeden Tag besser! (werden)", "wirst", "du wirst."),
      F("Es ___ kalt. (werden)", "wird", "es wird."),
      F("Wir ___ langsam müde. (werden)", "werden", "wir werden."),
      F("Sie ist letztes Jahr Mutter ___. (Partizip II)", "geworden", "werden → ist geworden."),
      F("Als Kind ___ ich oft krank. (werden, Präteritum)", "wurde", "ich wurde."),
      M("“I want to become a doctor.”", ["Ich will Arzt werden.", "Ich werde Arzt wollen.", "Ich will ein Arzt bekommen."], "wollen = want; werden = become."),
      M("“Ich will” means …", ["I want", "I will", "I would"], "False friend!"),
      M("“Sie wird Lehrerin.”", ["She is going to be a teacher.", "She wants a teacher.", "She gets a teacher."], "werden + job, no article."),
      M("Which is correct?", ["Er wird Ingenieur.", "Er wird ein Ingenieur.", "Er bekommt Ingenieur."], "No article with jobs."),
      M("Most common way to say “I'm going to Berlin tomorrow”:", ["Morgen fahre ich nach Berlin.", "Morgen werde ich nach Berlin fahren werden.", "Morgen bin ich nach Berlin gefahren."], "Present tense + time word."),
      M("“Ich bekomme ein Geschenk.”", ["I get a present.", "I become a present.", "I'm going to be a present."], "bekommen = receive."),
      M("Perfekt of werden takes …", ["sein", "haben", "werden"], "Change of state → sein: ist geworden."),
      O("Put in order:", "Mein Bruder wird nächste Woche 18|Nächste Woche wird mein Bruder 18", "werden + age.", true),
      O("Put in order:", "Was willst du später werden", "Modal (willst) position 2, werden at the end.", true),
      SF("Translate: It is getting dark.", "Es wird dunkel", "werden + adjective."),
    ],
  });

  // ---------------- 6. Separable and inseparable verbs ----------------
  C({
    id: "c-trennbar", n: 6, area: "A", title: "Separable and inseparable verbs", de: "Trennbare und untrennbare Verben",
    summary: "anrufen → Ich rufe dich an. The prefix jumps to the end — except in Nebensätze and with modals.",
    ch: [1, 3], notes: ["a1-separable"], kb: "Kursbuch p. 17, 37 · Grammatikübersicht p. 153",
    idea: `<p>Many German verbs have a small word in front: <b>an</b>rufen, <b>auf</b>stehen, <b>ein</b>kaufen, <b>mit</b>kommen. This prefix changes the meaning (kommen = come, mitkommen = come along).</p>
      <p>With <b>separable</b> verbs the prefix <b>breaks off</b> and goes to the <b>end of the sentence</b> when the verb is in position 2: <i>Ich <b>rufe</b> dich morgen <b>an</b>.</i> It's another bracket, like the Perfekt.</p>
      <p>But the verb stays <b>in one piece</b> when it is at the end anyway:</p>
      <ul><li>with a modal verb: <i>Ich muss dich morgen <b>anrufen</b>.</i></li>
      <li>in a Nebensatz (weil, dass, wenn …): <i>…, weil ich früh <b>aufstehe</b>.</i></li>
      <li>in the Perfekt, with <b>ge</b> in the middle: <i>Ich habe dich <b>angerufen</b>.</i></li></ul>
      <p><b>Inseparable</b> prefixes never break off and have no <b>ge-</b> in the Partizip: <b>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</b>. <i>Ich <b>besuche</b> dich. Ich habe dich <b>besucht</b>.</i></p>`,
    steps: [
      "Is the prefix one of be-, emp-, ent-, er-, ge-, miss-, ver-, zer-? → inseparable: use the verb like a normal verb, Partizip without ge-.",
      "Otherwise (ab, an, auf, aus, ein, mit, nach, vor, weg, zu, zurück, fern, los …) it's separable. In speech you can hear it: the <b>prefix is stressed</b> (<u>an</u>rufen, <u>auf</u>stehen).",
      "Verb in position 2 (statement, question, imperative)? → prefix to the <b>end</b>.",
      "Verb at the end (modal, Nebensatz)? → verb <b>together</b>. Perfekt → prefix + <b>ge</b> + rest.",
    ],
    forms: tbl(["Situation", "anrufen", "aufstehen"], [["statement", "Ich <b>rufe</b> dich <b>an</b>.", "Ich <b>stehe</b> um 7 <b>auf</b>."], ["question", "<b>Rufst</b> du mich <b>an</b>?", "Wann <b>stehst</b> du <b>auf</b>?"], ["imperative", "<b>Ruf</b> mich <b>an</b>!", "<b>Steh</b> <b>auf</b>!"], ["with modal", "Ich kann dich <b>anrufen</b>.", "Ich muss früh <b>aufstehen</b>."], ["Nebensatz", "…, dass du mich <b>anrufst</b>.", "…, weil ich früh <b>aufstehe</b>."], ["Perfekt", "Ich habe dich <b>angerufen</b>.", "Ich bin früh <b>aufgestanden</b>."]]),
    examples: [
      ["Der Zug <b>fährt</b> um 9 Uhr <b>ab</b>.", "The train leaves at 9. (abfahren)"],
      ["<b>Kommst</b> du heute Abend <b>mit</b>?", "Are you coming along tonight? (mitkommen)"],
      ["Wir <b>kaufen</b> am Samstag <b>ein</b>.", "We go shopping on Saturday. (einkaufen)"],
      ["Ich finde es gut, dass sie mich <b>anruft</b>.", "dass → verb together at the end."],
      ["Sie hat mir die Stadt <b>gezeigt</b> und mir viel <b>erzählt</b>.", "erzählen: inseparable → erzählt"],
    ],
    contrast: `<p>A few prefixes can be both (durch, über, um, unter, wieder). The ones you need at A2: <i>umziehen</i> (move house) is separable → <i>Wir ziehen um. Wir sind umgezogen.</i> <i>übersetzen</i> (translate) and <i>wiederholen</i> (repeat) are inseparable → <i>Ich übersetze. Ich habe übersetzt. Ich habe es wiederholt.</i></p>`,
    mistakes: [
      ["Ich anrufe dich morgen.", "Ich <b>rufe</b> dich morgen <b>an</b>.", "Prefix to the end."],
      ["…, weil ich früh stehe auf.", "…, weil ich früh <b>aufstehe</b>.", "Nebensatz: verb together at the end."],
      ["Ich muss rufen dich an.", "Ich muss dich <b>anrufen</b>.", "With a modal: infinitive together at the end."],
      ["Ich habe geeinkauft.", "Ich habe <b>eingekauft</b>.", "ge goes between prefix and verb."],
      ["Ich habe ihn gebesucht.", "Ich habe ihn <b>besucht</b>.", "be- is inseparable: no ge-."],
    ],
    tip: "Listen to the stress. Separable prefixes are <b>stressed</b>: <u>an</u>rufen, <u>auf</u>stehen, <u>ein</u>kaufen. Inseparable ones (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) are <b>never stressed</b>: be<u>su</u>chen, ver<u>ste</u>hen, er<u>zäh</u>len.",
    tryit: { task: "Describe your morning routine in 3 sentences with separable verbs (aufstehen, anziehen, einkaufen, abfahren …).", model: ["Ich stehe um halb sieben auf.", "Dann ziehe ich mich an und frühstücke.", "Mein Bus fährt um acht Uhr ab."] },
    qs: [
      O("Put in order:", "Ich rufe dich heute Abend an|Heute Abend rufe ich dich an", "Prefix an goes to the end."),
      O("Put in order:", "Wann kommst du nach Hause zurück", "zurückkommen: prefix at the end.", true),
      O("Put in order:", "Ich muss morgen früh aufstehen|Morgen früh muss ich aufstehen|Morgen muss ich früh aufstehen", "With a modal the verb stays together at the end."),
      O("Put in order:", "Ich bin müde, weil ich früh aufgestanden bin|Weil ich früh aufgestanden bin, bin ich müde", "Nebensatz: Partizip + helping verb at the end."),
      M("Which is correct?", ["Kommst du mit?", "Mitkommst du?", "Kommst mit du?"], "Question: verb first, prefix at the end."),
      M("Which is correct?", ["…, weil der Zug um 8 abfährt.", "…, weil der Zug um 8 fährt ab.", "…, weil fährt der Zug um 8 ab."], "Nebensatz: verb together at the end."),
      M("Partizip II of verstehen:", ["verstanden", "geverstanden", "versteht"], "ver- → no ge-."),
      M("Partizip II of anfangen:", ["angefangen", "geanfangen", "anfangt"], "an + ge + fangen."),
      M("Which verb is separable?", ["einladen", "erzählen", "bezahlen"], "ein- is separable; er-, be- are not."),
      M("Which verb is inseparable?", ["empfehlen", "mitbringen", "aufräumen"], "emp- is inseparable."),
      F("Der Film ___ um 20 Uhr an. (anfangen)", "fängt", "an|fangen: er fängt … an."),
      F("Wir ___ am Samstag ein. (einkaufen)", "kaufen", "Prefix ein at the end."),
      F("Ich habe meine Freunde ___. (einladen)", "eingeladen", "ein + ge + laden."),
      F("Sie hat mir die Wohnung ___. (zeigen)", "gezeigt", "zeigen: no prefix → ge…t."),
      F("Wann bist du ___? (umziehen, Partizip II)", "umgezogen", "um|ziehen is separable: um + ge + zogen."),
      SF("Imperative (du): aufräumen + dein Zimmer!", "Räum dein Zimmer auf|Räume dein Zimmer auf", "Imperative: verb first, prefix at the end."),
    ],
  });

  // ---------------- 7. Modal verbs ----------------
  C({
    id: "c-modal", n: 7, area: "A", title: "Modal verbs", de: "Modalverben",
    summary: "können, müssen, dürfen, sollen, wollen, mögen/möchten — and the big trap: nicht müssen vs nicht dürfen.",
    ch: [2, 8], notes: ["a1-modal"], kb: "Grammatikübersicht p. 154",
    idea: `<p>Modal verbs add an <b>attitude</b> to another verb: ability, need, permission, wish. The modal verb stands in <b>position 2</b> and changes for the person; the main verb goes to the <b>end in the infinitive</b> (the dictionary form): <i>Ich <b>kann</b> gut <b>schwimmen</b>.</i></p>
      ${tbl(["Modal", "Meaning", "Example"], [["können", "can, be able to; be possible", "Ich kann Gitarre spielen."], ["müssen", "must, have to", "Ich muss heute arbeiten."], ["dürfen", "may, be allowed to", "Hier darf man nicht rauchen."], ["sollen", "should — <b>someone else</b> wants it", "Der Arzt sagt, ich soll mehr schlafen."], ["wollen", "want (a strong wish / plan)", "Ich will Deutsch lernen."], ["mögen", "like (mostly + noun)", "Ich mag Schokolade."], ["möchte(n)", "would like (polite wish)", "Ich möchte einen Kaffee."]])}
      <p>In the <b>singular</b> modal verbs are irregular: the vowel often changes, and <b>ich and er/es/sie are the same</b> with no ending: <i>ich kann, er kann; ich muss, sie muss</i>.</p>`,
    steps: [
      "Put the modal verb in position 2 with the right form (table below).",
      "Put the main verb at the very end, unchanged (infinitive).",
      "In a question, the modal goes first: <i><b>Kannst</b> du mir <b>helfen</b>?</i> In a Nebensatz the modal goes to the very end: <i>…, weil ich arbeiten <b>muss</b>.</i>",
    ],
    forms: tbl(["", "können", "müssen", "dürfen", "sollen", "wollen", "mögen", "möchten"], [["ich", "kann", "muss", "darf", "soll", "will", "mag", "möchte"], ["du", "kannst", "musst", "darfst", "sollst", "willst", "magst", "möchtest"], ["er / es / sie", "kann", "muss", "darf", "soll", "will", "mag", "möchte"], ["wir", "können", "müssen", "dürfen", "sollen", "wollen", "mögen", "möchten"], ["ihr", "könnt", "müsst", "dürft", "sollt", "wollt", "mögt", "möchtet"], ["sie / Sie", "können", "müssen", "dürfen", "sollen", "wollen", "mögen", "möchten"]]),
    examples: [
      ["<b>Kannst</b> du mir bitte <b>helfen</b>?", "Can you help me, please?"],
      ["Du <b>musst</b> nicht <b>kommen</b>.", "You don't have to come. (it's not necessary)"],
      ["Du <b>darfst</b> hier nicht <b>parken</b>.", "You mustn't park here. (it's forbidden)"],
      ["Meine Mutter sagt, ich <b>soll</b> mein Zimmer <b>aufräumen</b>.", "My mother says I should tidy my room."],
      ["Ich <b>möchte</b> einen Tisch für zwei Personen <b>reservieren</b>.", "I'd like to reserve a table for two."],
      ["Ich kann nicht kommen, weil ich arbeiten <b>muss</b>.", "Nebensatz: modal at the end."],
    ],
    contrast: `<p><b>nicht müssen ≠ must not!</b> <i>Du musst nicht kommen</i> = you <b>don't have to</b> come (but you can). “You must not” (forbidden) is <i>Du <b>darfst nicht</b> kommen</i>.</p>
      <p><b>mögen vs möchten:</b> <i>Ich mag Kaffee</i> = I like coffee (in general). <i>Ich möchte einen Kaffee</i> = I would like a coffee (now, polite).</p>
      <p><b>wollen vs werden:</b> <i>Ich will</i> = I want, not “I will”.</p>
      <p><b>sollen vs sollte:</b> <i>Ich soll …</i> = someone told me to. <i>Du solltest …</i> = advice, “you should” (concept 13).</p>`,
    mistakes: [
      ["Er kannt gut kochen.", "Er <b>kann</b> gut kochen.", "er has no ending with modals."],
      ["Ich muss gehen nach Hause.", "Ich muss nach Hause <b>gehen</b>.", "Infinitive at the very end."],
      ["Ich kann zu schwimmen.", "Ich kann <b>schwimmen</b>.", "No zu after modal verbs."],
      ["You must not smoke = Du musst nicht rauchen.", "Du <b>darfst nicht</b> rauchen.", "Forbidden = nicht dürfen."],
    ],
    tip: "<b>muss nicht</b> = no need · <b>darf nicht</b> = not allowed. Think of a sign “Rauchen verboten” → darf nicht.",
    tryit: { task: "Write 4 sentences about your job, school or flat: one each with kann, muss, darf nicht and möchte.", model: ["Bei der Arbeit kann ich manchmal im Homeoffice arbeiten.", "Ich muss jeden Tag um 8 Uhr anfangen.", "Im Büro darf man nicht essen.", "Nächstes Jahr möchte ich eine Fortbildung machen."] },
    qs: [
      F("Er ___ sehr gut kochen. (können)", "kann", "er kann."),
      F("___ du heute arbeiten? (müssen)", "Musst|musst", "du musst."),
      F("Hier ___ man nicht parken. (dürfen)", "darf", "man darf."),
      F("Ihr ___ mehr Wasser trinken. (sollen)", "sollt", "ihr sollt."),
      F("Was ___ du trinken? Einen Tee? (möchten)", "möchtest", "du möchtest."),
      F("Wir ___ nächstes Jahr nach Japan reisen. (wollen)", "wollen", "wir wollen."),
      M("“You don't have to come.”", ["Du musst nicht kommen.", "Du darfst nicht kommen.", "Du sollst nicht kommen."], "nicht müssen = not necessary."),
      M("“You're not allowed to smoke here.”", ["Hier darf man nicht rauchen.", "Hier muss man nicht rauchen.", "Hier mag man nicht rauchen."], "Forbidden → nicht dürfen."),
      M("“Ich mag Pizza” means …", ["I like pizza (in general).", "I would like a pizza now.", "I may have pizza."], "mögen = like."),
      M("Der Arzt sagt, ich ___ weniger arbeiten.", ["soll", "will", "mag"], "Someone else wants it → sollen."),
      M("Which is correct?", ["Ich kann gut tanzen.", "Ich kann gut zu tanzen.", "Ich kann gut tanze."], "Modal + infinitive, no zu."),
      O("Put in order:", "Kannst du mir bitte helfen", "Question: modal first, infinitive last.", true),
      O("Put in order:", "Am Wochenende muss ich arbeiten|Ich muss am Wochenende arbeiten", "Time first, modal second, infinitive last.", true),
      O("Put in order:", "Ich komme nicht, weil ich lernen muss|Weil ich lernen muss, komme ich nicht", "Nebensatz: modal at the very end."),
      SF("Add the modal verb (müssen): Ich arbeite heute.", "Ich muss heute arbeiten", "Modal in position 2, infinitive at the end."),
    ],
  });

  // ---------------- 8. Reflexive verbs ----------------
  C({
    id: "c-reflexiv", n: 8, area: "A", title: "Reflexive verbs", de: "Reflexive Verben",
    summary: "sich freuen, sich treffen, sich interessieren — verbs that need mich, dich, sich …",
    ch: [4], notes: ["a2-reflexive"], kb: "Kursbuch p. 53 · Grammatikübersicht p. 158",
    idea: `<p>A reflexive verb has a pronoun that points <b>back to the subject</b> — like English “myself, yourself”: <i>Ich wasche <b>mich</b></i> = I wash myself.</p>
      <p>The tricky part: many German verbs are reflexive where English is not. You simply learn them with <b>sich</b>: <i>sich freuen</i> (to be happy), <i>sich beeilen</i> (to hurry), <i>sich erinnern</i> (to remember), <i>sich ausruhen</i> (to rest). <i>Ich freue <b>mich</b>.</i> = I'm happy.</p>
      <p>With <b>wir, ihr, sie (plural)</b> the pronoun can also mean “each other”: <i>Wir treffen <b>uns</b> um 8.</i> = We meet (each other) at 8.</p>`,
    steps: [
      "Conjugate the verb normally: ich freue, du freust, er freut …",
      "Add the matching reflexive pronoun (table). Only er/es/sie, sie (they) and Sie use <b>sich</b>; the others look like normal object pronouns.",
      "Position: right after the conjugated verb (<i>Ich freue <b>mich</b> …</i>). In a question or after a time word: after the subject pronoun (<i>Freust du <b>dich</b>? Morgen treffe ich <b>mich</b> mit Anna.</i>).",
      "If there is already another object in the accusative (die Hände, die Zähne), the reflexive pronoun is <b>Dativ</b>: <i>Ich wasche <b>mir</b> die Hände.</i>",
      "Perfekt always with <b>haben</b>: <i>Ich <b>habe</b> mich gefreut.</i>",
    ],
    forms: tbl(["", "Akkusativ (normal)", "Dativ (with another object)"], [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er / es / sie", "sich", "sich"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie / Sie", "sich", "sich"]]) +
      tbl(["Verb", "Meaning", "Example"], [["sich freuen (auf / über)", "to look forward to / be happy about", "Ich freue mich auf den Urlaub."], ["sich ärgern (über)", "to be annoyed", "Er ärgert sich über den Stau."], ["sich ausruhen", "to rest", "Am Sonntag ruhe ich mich aus."], ["sich bedanken (für)", "to say thank you", "Wir bedanken uns für die Einladung."], ["sich entscheiden", "to decide", "Hast du dich entschieden?"], ["sich entschuldigen", "to apologise", "Ich entschuldige mich."], ["sich erinnern (an)", "to remember", "Erinnerst du dich an mich?"], ["sich langweilen", "to be bored", "Die Kinder langweilen sich."], ["sich streiten", "to argue", "Sie streiten sich oft."], ["sich treffen", "to meet", "Wir treffen uns am Bahnhof."], ["sich unterhalten", "to chat", "Wir haben uns lange unterhalten."], ["sich verabschieden", "to say goodbye", "Sie verabschiedet sich."], ["sich interessieren (für)", "to be interested in", "Ich interessiere mich für Kunst."], ["sich beeilen", "to hurry", "Beeil dich!"]], "Reflexive verbs from Netzwerk A2 (Kapitel 4 and 11)"),
    examples: [
      ["Ich freue <b>mich</b> sehr auf das Wochenende.", "I'm really looking forward to the weekend."],
      ["Freust du <b>dich</b> über das Geschenk?", "Are you happy about the present?"],
      ["Wir treffen <b>uns</b> um 19 Uhr vor dem Kino.", "We're meeting at 7 pm in front of the cinema."],
      ["Ich putze <b>mir</b> die Zähne.", "I brush my teeth. (die Zähne = Akk object → mir)"],
      ["Er hat <b>sich</b> bei mir entschuldigt.", "He apologised to me. (Perfekt with haben)"],
      ["Beeil <b>dich</b>! / Setzen Sie <b>sich</b>, bitte.", "Hurry up! / Please sit down."],
    ],
    mistakes: [
      ["Ich freue auf den Urlaub.", "Ich freue <b>mich</b> auf den Urlaub.", "sich freuen always needs the pronoun."],
      ["Er freut ihn.", "Er freut <b>sich</b>.", "3rd person → sich."],
      ["Ich wasche mich die Hände.", "Ich wasche <b>mir</b> die Hände.", "Another object → Dativ."],
      ["Ich bin mich gefreut.", "Ich <b>habe</b> mich gefreut.", "Reflexive verbs take haben."],
    ],
    tip: "Learn every reflexive verb with “sich” in your vocabulary list: not “freuen = be happy” but “<b>sich</b> freuen = be happy”.",
    tryit: { task: "Write 3 sentences: what you're looking forward to, what annoys you, and when you meet your friends.", model: ["Ich freue mich auf meinen Urlaub im August.", "Ich ärgere mich über den Lärm auf der Straße.", "Am Freitag treffe ich mich mit meinen Freunden."] },
    qs: [
      F("Ich freue ___ auf die Ferien.", "mich", "ich → mich."),
      F("Erinnerst du ___ an unseren Lehrer?", "dich", "du → dich."),
      F("Er ärgert ___ über das Wetter.", "sich", "er → sich."),
      F("Wir treffen ___ um acht.", "uns", "wir → uns."),
      F("Habt ihr ___ gut unterhalten?", "euch", "ihr → euch."),
      F("Die Kinder langweilen ___.", "sich", "sie (they) → sich."),
      F("Ich putze ___ die Zähne.", "mir", "die Zähne is the Akk object → Dativ mir."),
      F("Wasch ___ bitte die Hände! (du)", "dir", "Imperative du + another object → dir."),
      M("Perfekt: Ich ___ mich sehr gefreut.", ["habe", "bin", "werde"], "Reflexive verbs → haben."),
      M("Which is correct?", ["Morgen treffe ich mich mit Lisa.", "Morgen treffe mich ich mit Lisa.", "Morgen ich treffe mich mit Lisa."], "Verb 2nd, subject pronoun, then reflexive."),
      M("“We're meeting each other.”", ["Wir treffen uns.", "Wir treffen sich.", "Wir treffen euch."], "wir → uns."),
      M("Setzen Sie ___, bitte!", ["sich", "Sie", "ihnen"], "Sie → sich."),
      O("Put in order:", "Ich interessiere mich für Musik|Für Musik interessiere ich mich", "Reflexive right after the verb."),
      O("Put in order (question):", "Freust du dich auf die Party", "Question: verb, subject, reflexive.", true),
      SF("Make a sentence: ich / sich beeilen / müssen", "Ich muss mich beeilen", "Modal 2nd, reflexive, infinitive at the end."),
    ],
  });

  // ---------------- 9. Verbs with fixed prepositions ----------------
  C({
    id: "c-verbprep", n: 9, area: "A", title: "Verbs with a fixed preposition", de: "Verben mit Präposition",
    summary: "warten auf, sich freuen auf/über, denken an … the preposition belongs to the verb.",
    ch: [11], notes: ["a2-fixedprep"], kb: "Kursbuch p. 135 · Übungsbuch verb list",
    idea: `<p>Some verbs come with a <b>fixed preposition</b>. Together they make one meaning, and the preposition is often <b>not the one English uses</b>: <i>warten <b>auf</b></i> = wait <b>for</b>, <i>denken <b>an</b></i> = think <b>of</b>, <i>sich interessieren <b>für</b></i> = be interested <b>in</b>.</p>
      <p>The preposition also decides the <b>case</b> of the noun after it. With these verbs, <i>auf, über, an, für, um</i> almost always take the <b>Akkusativ</b>; <i>mit, von, zu, bei, nach, aus</i> always take the <b>Dativ</b>.</p>
      <p>There's no logic to guess them — learn each verb as a <b>package</b>: verb + preposition + case + an example sentence (that's the book's tip too).</p>`,
    steps: [
      "Find the verb's preposition: <i>warten → auf</i>.",
      "Find the case: auf/über/an/für/um here → Akkusativ; mit/von/zu/bei/nach/aus → Dativ.",
      "Put the preposition + the noun in that case into the sentence: <i>Ich warte <b>auf den</b> Bus.</i>",
    ],
    forms: tbl(["Verb + preposition", "Case", "Meaning", "Example"], [
      ["warten auf", "Akk", "wait for", "Ich warte auf den Bus."],
      ["sich freuen auf", "Akk", "look forward to (future)", "Ich freue mich auf das Wochenende."],
      ["sich freuen über", "Akk", "be happy about (now/past)", "Ich freue mich über das Geschenk."],
      ["sich ärgern über", "Akk", "be annoyed about", "Er ärgert sich über den Stau."],
      ["denken an", "Akk", "think of", "Ich denke oft an meine Familie."],
      ["sich erinnern an", "Akk", "remember", "Erinnerst du dich an den Urlaub?"],
      ["sich interessieren für", "Akk", "be interested in", "Sie interessiert sich für Kunst."],
      ["sich entscheiden für / gegen", "Akk", "decide on / against", "Wir haben uns für das Hotel entschieden."],
      ["sich kümmern um", "Akk", "take care of", "Wer kümmert sich um die Katze?"],
      ["sich vorbereiten auf", "Akk", "prepare for", "Ich bereite mich auf die Prüfung vor."],
      ["verzichten auf", "Akk", "do without", "Ich verzichte auf Zucker."],
      ["berichten über", "Akk", "report on", "Die Zeitung berichtet über das Fest."],
      ["sprechen mit / über", "Dat / Akk", "speak with / about", "Ich spreche mit dem Chef über das Problem."],
      ["träumen von", "Dat", "dream of", "Er träumt von einem Haus am Meer."],
      ["verbringen mit", "Dat", "spend (time) with", "Ich verbringe viel Zeit mit meinen Kindern."],
      ["teilnehmen an", "<b>Dat</b>!", "take part in", "Sie nimmt an einem Kurs teil."],
    ], "From Kapitel 11 (Kursbuch p. 135) plus common ones — more in Anuj Sir's list"),
    examples: [
      ["Wir warten schon lange <b>auf den</b> Zug.", "We've been waiting for the train for a long time."],
      ["Ich freue mich <b>auf</b> deinen Besuch!", "I'm looking forward to your visit!"],
      ["Danke, ich freue mich sehr <b>über</b> die Blumen.", "Thanks, I'm very happy about the flowers."],
      ["Kümmerst du dich <b>um</b> die Getränke?", "Will you take care of the drinks?"],
      ["Er hat lange <b>mit</b> seiner Mutter telefoniert.", "He phoned his mother for a long time."],
    ],
    contrast: `<p><b>sich freuen auf</b> = the thing is still <b>coming</b> (future). <b>sich freuen über</b> = the thing is <b>already here</b> (or happened). <i>Ich freue mich <b>auf</b> die Party</i> (on Saturday) vs <i>Ich freue mich <b>über</b> die Party</i> (it's happening / it happened).</p>
      <p><b>warten auf</b>, never <i>warten für</i> — English “for” misleads you.</p>`,
    mistakes: [
      ["Ich warte für den Bus.", "Ich warte <b>auf</b> den Bus.", "warten auf."],
      ["Ich interessiere mich in Musik.", "Ich interessiere mich <b>für</b> Musik.", "interested in = sich interessieren für."],
      ["Ich denke an dem Urlaub.", "Ich denke an <b>den</b> Urlaub.", "denken an + Akkusativ."],
      ["Sie nimmt an den Kurs teil.", "Sie nimmt an <b>dem</b> (am) Kurs teil.", "teilnehmen an + Dativ — the exception."],
    ],
    tip: "Make a flashcard per verb with a full mini-sentence: <i>Ich warte auf den Bus.</i> The sentence carries the preposition <b>and</b> the case.",
    tryit: { task: "Write 3 sentences with verbs + preposition: something you're looking forward to, something you're interested in, someone you often think of.", model: ["Ich freue mich auf den Sommer.", "Ich interessiere mich für Fotografie.", "Ich denke oft an meine Großeltern."] },
    qs: [
      F("Ich warte ___ meine Freundin.", "auf", "warten auf + Akk."),
      F("Er interessiert sich ___ Fußball.", "für", "sich interessieren für."),
      F("Denkst du ___ den Termin morgen?", "an", "denken an + Akk."),
      F("Wer kümmert sich ___ den Hund?", "um", "sich kümmern um."),
      F("Sie träumt ___ einer Reise nach Japan.", "von", "träumen von + Dat."),
      F("Ich ärgere mich ___ den Lärm.", "über", "sich ärgern über."),
      F("Wir bereiten uns ___ die Prüfung vor.", "auf", "sich vorbereiten auf."),
      F("Erinnerst du dich ___ unseren ersten Urlaub?", "an", "sich erinnern an + Akk."),
      M("Next week is your birthday party. Ich freue mich ___ die Party.", ["auf", "über", "für"], "Future → auf."),
      M("You just got a present. Ich freue mich ___ das Geschenk.", ["über", "auf", "an"], "Already here → über."),
      M("Ich warte auf ___ Bus.", ["den", "dem", "der"], "auf here → Akkusativ: den Bus."),
      M("Sie nimmt an ___ Deutschkurs teil.", ["einem", "einen", "ein"], "teilnehmen an + Dativ."),
      M("Ich spreche mit ___ Lehrerin.", ["der", "die", "den"], "mit + Dativ; die Lehrerin → der."),
      M("“I'm interested in history.”", ["Ich interessiere mich für Geschichte.", "Ich bin interessiert in Geschichte.", "Ich interessiere mich an Geschichte."], "sich interessieren für."),
      O("Put in order:", "Ich freue mich auf deinen Besuch|Auf deinen Besuch freue ich mich", "Reflexive + auf + Akk."),
      O("Put in order:", "Wir haben lange auf den Bus gewartet|Lange haben wir auf den Bus gewartet|Auf den Bus haben wir lange gewartet|Wir haben auf den Bus lange gewartet", "Perfekt: gewartet at the end."),
      SF("Translate: I'm waiting for the train.", "Ich warte auf den Zug", "warten auf + Akk."),
    ],
  });

  // ---------------- 10. wo(r)- / da(r)- ----------------
  C({
    id: "c-wodar", n: 10, area: "A", title: "Worauf? Darauf! Questions with prepositions", de: "wo(r)- und da(r)-Wörter",
    summary: "Worauf wartest du? (things) vs Auf wen wartest du? (people) — and darauf, daran …",
    ch: [11], notes: ["a2-woprep"], kb: "Kursbuch p. 135",
    idea: `<p>When a verb has a fixed preposition (concept 9), the question word must <b>include the preposition</b>. How depends on whether you ask about a <b>thing</b> or a <b>person</b>:</p>
      <ul><li><b>Thing / event</b> → <b>wo + preposition</b>: <i><b>Worauf</b> wartest du? — Auf den Bus.</i> If the preposition starts with a vowel, add an <b>r</b>: wo<b>r</b>auf, wo<b>r</b>über, wo<b>r</b>an, wo<b>r</b>um. Before a consonant: <b>wo</b>mit, <b>wo</b>für, <b>wo</b>von.</li>
      <li><b>Person</b> → <b>preposition + wen / wem</b>: <i><b>Auf wen</b> wartest du? — Auf meine Schwester.</i> (wen for Akkusativ, wem for Dativ.)</li></ul>
      <p>The answer word works the same way: instead of repeating a thing, say <b>da(r) + preposition</b>: <i>Freust du dich auf den Urlaub? — Ja, ich freue mich sehr <b>darauf</b>.</i> (= on it / about it). For people you use a pronoun: <i>Ja, ich warte <b>auf sie</b>.</i></p>`,
    steps: [
      "Find the verb's preposition (warten auf, sprechen über …).",
      "Thing? → wo(r) + preposition (r before a vowel). Person? → preposition + wen (Akk) / wem (Dat).",
      "Put the question word first, verb second: <i>Worüber sprecht ihr?</i>",
      "To answer without repeating a thing: da(r) + preposition: <i>Wir sprechen <b>darüber</b>.</i>",
    ],
    forms: tbl(["Preposition", "Question (thing)", "Answer word", "Question (person)"], [["auf", "worauf?", "darauf", "auf wen?"], ["über", "worüber?", "darüber", "über wen?"], ["an", "woran?", "daran", "an wen?"], ["um", "worum?", "darum", "um wen?"], ["für", "wofür?", "dafür", "für wen?"], ["mit", "womit?", "damit", "mit wem?"], ["von", "wovon?", "davon", "von wem?"], ["nach", "wonach?", "danach", "nach wem?"]]),
    examples: [
      ["<b>Worüber</b> ärgerst du dich? — Über den Stau.", "What are you annoyed about? — About the traffic jam."],
      ["<b>Über wen</b> ärgerst du dich? — Über meinen Chef.", "Who are you annoyed with? — My boss."],
      ["<b>Woran</b> denkst du? — An die Prüfung.", "What are you thinking about? — The exam."],
      ["<b>Mit wem</b> hast du gesprochen? — Mit Frau Klein.", "Who did you speak to? — Ms Klein."],
      ["Interessierst du dich für Kunst? — Ja, ich interessiere mich sehr <b>dafür</b>.", "Yes, I'm very interested in it."],
      ["Ich bin <b>dafür</b>. / Ich bin <b>dagegen</b>.", "I'm for it. / I'm against it. (Kapitel 7)"],
    ],
    mistakes: [
      ["Auf was wartest du?", "<b>Worauf</b> wartest du?", "Auf was is spoken but informal; worauf is standard."],
      ["Woauf freust du dich?", "<b>Worauf</b> freust du dich?", "r before a vowel."],
      ["Worauf wartest du? — Auf meine Mutter.", "<b>Auf wen</b> wartest du? — Auf meine Mutter.", "Person → auf wen."],
      ["Mit wen sprichst du?", "Mit <b>wem</b> sprichst du?", "mit + Dativ → wem."],
    ],
    tip: "<b>wo(r)-</b> = what (thing). <b>Präposition + wen/wem</b> = who (person).",
    qs: [
      F("___ wartest du? — Auf den Bus. (one word)", "Worauf|worauf", "Thing + auf → worauf."),
      F("___ denkst du? — An meinen Urlaub. (one word)", "Woran|woran", "Thing + an → woran."),
      F("___ interessierst du dich? — Für Musik. (one word)", "Wofür|wofür", "für starts with a consonant → wofür."),
      F("___ sprecht ihr? — Über das Fest. (one word)", "Worüber|worüber", "über → worüber."),
      F("Freust du dich auf die Ferien? — Ja, ich freue mich ___.", "darauf", "da + r + auf."),
      M("Auf ___ wartest du? — Auf meinen Bruder.", ["wen", "wem", "was"], "Person, auf + Akk → wen."),
      M("Mit ___ telefonierst du? — Mit meiner Oma.", ["wem", "wen", "wo"], "Person, mit + Dat → wem."),
      M("___ ärgert sich Milan? — Über den Regen.", ["Worüber", "Über wen", "Wovon"], "Thing → worüber."),
      M("___ ärgert sich Milan? — Über seinen Nachbarn.", ["Über wen", "Worüber", "Wem"], "Person → über wen."),
      M("“I'm against it.”", ["Ich bin dagegen.", "Ich bin wogegen.", "Ich bin gegen es."], "da + gegen."),
      M("___ träumst du? — Von einem Haus am Meer.", ["Wovon", "Woran", "Von wem"], "Thing, träumen von → wovon."),
      O("Put in order:", "Worauf freust du dich am meisten", "Question word first, verb second.", true),
      O("Put in order:", "Mit wem hast du gesprochen", "Preposition + wem first.", true),
      SF("Ask about the underlined thing: Ich warte auf den Zug. (one question)", "Worauf wartest du|Worauf warten Sie", "Thing → worauf."),
    ],
  });

  // ---------------- 11. Dativ + Akkusativ objects ----------------
  C({
    id: "c-datakk", n: 11, area: "A", title: "Giving someone something: two objects", de: "Verben mit Dativ und Akkusativ",
    summary: "Ich gebe dem Kind den Ball — person in Dativ, thing in Akkusativ, and which comes first.",
    ch: [9], notes: ["a1-cases"], kb: "Kursbuch p. 109",
    idea: `<p>Some verbs have <b>two objects</b>: a <b>person</b> who receives something and the <b>thing</b> that is given. Think of “give <i>someone</i> <i>something</i>”.</p>
      <ul><li>The <b>person</b> (to whom? → <b>Wem?</b>) is in the <b>Dativ</b>.</li><li>The <b>thing</b> (what? → <b>Was?</b>) is in the <b>Akkusativ</b>.</li></ul>
      <p><i>Ich schenke <b>meiner Mutter</b> (Dat) <b>einen Schal</b> (Akk).</i> = I give my mother a scarf.</p>
      <p>Verbs like this from Kapitel 9: <b>bringen, empfehlen, erklären, geben, leihen, schenken, schicken, vorlesen, vorschlagen, vorstellen, wünschen, zeigen</b>.</p>
      <p><b>Word order:</b> with two nouns, <b>Dativ comes before Akkusativ</b> (person before thing). But if the Akkusativ is a <b>pronoun</b> (ihn, es, sie), it moves <b>in front</b>: <i>Ich schenke <b>ihn</b> meiner Mutter.</i></p>`,
    steps: [
      "Who gets something? → Dativ (dem, der, einem, mir, dir, ihm, ihr …).",
      "What is given? → Akkusativ (den, das, die, einen, ihn, es, sie …).",
      "Order: two nouns → Dat + Akk. Akk is a pronoun → Akk pronoun + Dat. (Two pronouns → Akk + Dat too: <i>Ich gebe <b>es dir</b>.</i>)",
    ],
    forms: tbl(["", "Dativ (person)", "Akkusativ (thing)", "Sentence"], [["two nouns", "dem Kind", "den Ball", "Ich gebe <b>dem Kind</b> <b>den Ball</b>."], ["Dat pronoun + Akk noun", "ihm", "den Ball", "Ich gebe <b>ihm</b> <b>den Ball</b>."], ["Akk pronoun + Dat noun", "dem Kind", "ihn", "Ich gebe <b>ihn</b> <b>dem Kind</b>."], ["two pronouns", "ihm", "ihn", "Ich gebe <b>ihn</b> <b>ihm</b>."]]) +
      tbl(["", "ich", "du", "er", "es", "sie", "wir", "ihr", "sie / Sie"], [["Akk", "mich", "dich", "ihn", "es", "sie", "uns", "euch", "sie / Sie"], ["Dat", "mir", "dir", "ihm", "ihm", "ihr", "uns", "euch", "ihnen / Ihnen"]], "Personal pronouns (see concept 23)"),
    examples: [
      ["Wir erklären <b>den Gästen</b> <b>die Regeln</b>.", "We explain the rules to the guests. (from the Kursbuch topic)"],
      ["Wir erklären <b>sie</b> <b>den Gästen</b>.", "Akk pronoun (sie = die Regeln) comes first."],
      ["Kannst du <b>mir</b> <b>dein Fahrrad</b> leihen? — Ja, ich leihe <b>es dir</b>.", "Can you lend me your bike? — Yes, I'll lend it to you."],
      ["Ich empfehle <b>Ihnen</b> <b>den Fisch</b>.", "I recommend the fish (to you)."],
      ["Ich stelle <b>dir</b> <b>meine Freunde</b> vor.", "I'll introduce my friends to you. (the Akk can be people too)"],
      ["Wir wünschen <b>euch</b> <b>viel Glück</b>!", "We wish you lots of luck!"],
    ],
    mistakes: [
      ["Ich gebe den Ball dem Kind.", "Ich gebe <b>dem Kind den Ball</b>.", "Two nouns: Dativ first (not a big error, but the normal order)."],
      ["Ich gebe dem Kind ihn.", "Ich gebe <b>ihn dem Kind</b>.", "Akk pronoun moves to the front."],
      ["Kannst du mich helfen?", "Kannst du <b>mir</b> helfen?", "helfen always takes Dativ (no Akk object at all)."],
      ["Ich schenke meine Mutter einen Schal.", "Ich schenke <b>meiner</b> Mutter einen Schal.", "Person → Dativ: meiner."],
    ],
    tip: "<b>Person before thing</b> — unless the thing is a short pronoun (it jumps forward). Short words first!",
    tryit: { task: "Write 3 sentences about presents: what you gave someone, what someone recommended to you, and what you'll lend a friend (use a pronoun once).", model: ["Ich habe meinem Vater ein Buch geschenkt.", "Meine Freundin hat mir einen Film empfohlen.", "Mein Fahrrad? Ich leihe es dir gern."] },
    qs: [
      M("Ich schenke ___ Bruder ein Buch.", ["meinem", "meinen", "mein"], "Person → Dativ: der Bruder → meinem."),
      M("Ich zeige ___ Frau den Weg.", ["der", "die", "den"], "Person → Dativ: die Frau → der."),
      M("Kannst du ___ das Salz geben?", ["mir", "mich", "ich"], "Person → Dativ: mir."),
      M("Which order is normal?", ["Ich gebe dem Mann das Geld.", "Ich gebe das Geld dem Mann.", "Ich gebe dem Mann es."], "Two nouns → Dativ first."),
      M("Das Geld? Ich gebe ___ dem Mann.", ["es", "ihm", "ihn"], "das Geld → es (Akk pronoun), comes first."),
      M("Der Ball? Ich gebe ___.", ["ihn ihm", "ihm ihn", "ihn er"], "Two pronouns → Akk + Dat."),
      M("Wir wünschen ___ alles Gute!", ["dir", "dich", "du"], "Person → Dativ."),
      F("Ich empfehle ___ (Sie) das Restaurant.", "Ihnen", "Sie → Ihnen (Dativ)."),
      F("Er erklärt ___ (die Kinder) die Aufgabe.", "den Kindern", "Dativ plural: den Kindern (+n)."),
      F("Schickst du ___ (ich) ein Foto?", "mir", "ich → mir."),
      F("Die Bücher? Ich leihe ___ dir gern. (pronoun)", "sie", "die Bücher → sie (Akk)."),
      O("Put in order:", "Ich schenke meiner Mutter Blumen|Meiner Mutter schenke ich Blumen|Blumen schenke ich meiner Mutter", "Dativ (meiner Mutter) before Akkusativ (Blumen)."),
      O("Put in order:", "Kannst du mir deine Adresse schicken", "Dativ pronoun mir + Akk noun.", true),
      O("Put in order:", "Ich zeige es dir morgen|Morgen zeige ich es dir", "Two pronouns: Akk (es) + Dat (dir)."),
      SF("Replace the thing with a pronoun: Ich gebe dem Kind den Apfel.", "Ich gebe ihn dem Kind", "den Apfel → ihn, and it moves to the front."),
    ],
  });

  // ---------------- 12. Konjunktiv II forms ----------------
  C({
    id: "c-k2form", n: 12, area: "A", title: "Konjunktiv II: the forms", de: "Konjunktiv II: hätte, wäre, würde, könnte, sollte",
    summary: "The “would” forms: ich hätte, ich wäre, ich würde + infinitive, ich könnte, ich sollte.",
    ch: [5, 8, 11], notes: ["b1-k2"], kb: "Kursbuch p. 63, 99, 135",
    idea: `<p>The Konjunktiv II is the German “<b>would</b>” form. You use it to be <b>polite</b>, to give <b>advice</b>, and to talk about <b>wishes</b> and things that aren't real (concept 13 shows how).</p>
      <p>At A2 you need just <b>five</b> forms. They look like the past forms (war, hatte, konnte …) but most get <b>umlaut dots</b>:</p>
      <ul><li>haben → <b>hätte</b> (would have)</li><li>sein → <b>wäre</b> (would be)</li><li>können → <b>könnte</b> (could, would be able to)</li><li>sollen → <b>sollte</b> (should — no umlaut!)</li><li>all other verbs → <b>würde + infinitive</b> (would do): <i>ich würde gern reisen</i></li></ul>
      <p>Like the past, <b>ich and er/es/sie have the same form</b>.</p>`,
    steps: [
      "Pick the form: haben → hätte, sein → wäre, können → könnte, sollen → sollte, any other verb → würde + infinitive.",
      "Add the person ending: ich –, du -st, er –, wir -n, ihr -t, sie -n (wäre: du wär<b>e</b>st / wärst, ihr wär<b>e</b>t / wärt).",
      "With könnte, sollte and würde, the main verb goes to the <b>end</b> in the infinitive: <i>Ich <b>würde</b> gern mehr <b>schlafen</b>.</i>",
    ],
    forms: tbl(["", "haben", "sein", "können", "sollen", "werden → würde + Inf."], [["ich", "hätte", "wäre", "könnte", "sollte", "würde … machen"], ["du", "hättest", "wär(e)st", "könntest", "solltest", "würdest … machen"], ["er / es / sie", "hätte", "wäre", "könnte", "sollte", "würde … machen"], ["wir", "hätten", "wären", "könnten", "sollten", "würden … machen"], ["ihr", "hättet", "wär(e)t", "könntet", "solltet", "würdet … machen"], ["sie / Sie", "hätten", "wären", "könnten", "sollten", "würden … machen"]]),
    examples: [
      ["Ich <b>hätte</b> gern mehr Zeit.", "I'd like to have more time."],
      ["Das <b>wäre</b> super!", "That would be great!"],
      ["<b>Könnten</b> Sie mir bitte helfen?", "Could you help me, please?"],
      ["Du <b>solltest</b> mehr Wasser trinken.", "You should drink more water."],
      ["Ich <b>würde</b> gern nach Australien <b>reisen</b>.", "I'd love to travel to Australia."],
      ["An deiner Stelle <b>würde</b> ich mit dem Chef <b>sprechen</b>.", "If I were you, I'd talk to the boss."],
    ],
    contrast: `<p><b>Past vs Konjunktiv II — watch the dots:</b></p>${tbl(["Past (Präteritum)", "Konjunktiv II"], [["ich hatte = I had", "ich hätte = I would have"], ["ich war = I was", "ich wäre = I would be"], ["ich konnte = I was able to", "ich könnte = I could / would be able to"], ["ich musste = I had to", "ich müsste = I would have to"], ["ich sollte = I was supposed to", "ich sollte = I should (same form!)"]])}`,
    mistakes: [
      ["Ich würde gern mehr Zeit haben.", "Ich <b>hätte</b> gern mehr Zeit.", "Not wrong, but with haben/sein use hätte/wäre."],
      ["Ich würde gern reisen würden.", "Ich würde gern <b>reisen</b>.", "Only one würde; the main verb is an infinitive."],
      ["Könntest du mir helfen bitte?", "Könntest du mir bitte <b>helfen</b>?", "Infinitive at the very end."],
      ["Er wärst müde.", "Er <b>wäre</b> müde.", "er has no ending."],
    ],
    tip: "Two dots = would: <b>hätte, wäre, könnte, müsste, würde</b>. No dots = past: hatte, war, konnte, musste, wurde.",
    gen: () => {
      const V = { haben: ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"], sein: ["wäre", "wärst|wärest", "wäre", "wären", "wärt|wäret", "wären"], können: ["könnte", "könntest", "könnte", "könnten", "könntet", "könnten"], sollen: ["sollte", "solltest", "sollte", "sollten", "solltet", "sollten"], werden: ["würde", "würdest", "würde", "würden", "würdet", "würden"] };
      const P = ["ich", "du", "er", "wir", "ihr", "sie (they)"];
      return Object.entries(V).flatMap(([v, f]) => [1, 2, 3].map((i) => ({ id: `ck2:${v}:${i}`, k: "fill", q: `Konjunktiv II of ${v}: ${P[i]} ___`, a: f[i].split("|"), x: `${v} → ${f.map((s) => s.split("|")[0]).join(", ")}.` })));
    },
    qs: [
      M("“I would have” =", ["ich hätte", "ich hatte", "ich habe"], "Two dots: hätte."),
      M("“I was” =", ["ich war", "ich wäre", "ich würde"], "No dots: war (past)."),
      M("“That would be nice.”", ["Das wäre schön.", "Das war schön.", "Das würde schön."], "sein → wäre."),
      M("For most verbs the Konjunktiv II is …", ["würde + infinitive", "hätte + infinitive", "the past form"], "ich würde kommen, spielen, reisen …"),
      M("Which is the Konjunktiv II of sollen?", ["sollte (same as the past)", "söllte", "sollen würde"], "sollen has no umlaut."),
      M("Which sentence is correct?", ["Ich würde gern mehr reisen.", "Ich würde gern mehr reisen würde.", "Ich würde gern mehr reise."], "würde + infinitive at the end."),
      F("___ Sie mir bitte helfen? (können)", "Könnten|könnten", "Sie könnten."),
      F("Ich ___ gern einen Hund. (haben)", "hätte", "ich hätte."),
      F("Wir ___ gern am Meer. (sein)", "wären", "wir wären."),
      F("Du ___ mehr schlafen. (sollen)", "solltest", "du solltest."),
      O("Put in order:", "Ich würde gern eine Weltreise machen|Gern würde ich eine Weltreise machen", "würde 2nd, infinitive last."),
      O("Put in order:", "Könntest du mir bitte das Salz geben", "Polite question: könntest first, geben last.", true),
    ],
  });

  // ---------------- 13. Konjunktiv II uses ----------------
  C({
    id: "c-k2use", n: 13, area: "A", title: "Konjunktiv II: polite requests, advice, wishes", de: "Höfliche Bitten, Ratschläge, Wünsche",
    summary: "Könnten Sie …? · Du solltest … · Ich hätte gern … · An deiner Stelle würde ich …",
    ch: [5, 8, 10, 11], notes: ["b1-k2"], kb: "Kursbuch p. 63, 99, 135",
    idea: `<p>Once you know the forms (concept 12), you can do three very useful things — they come up again and again in the Goethe A2 Sprechen part:</p>
      ${tbl(["Use", "Pattern", "Example"], [["<b>1. Polite request</b>", "Könnten Sie / Könntest du … ? · Würden Sie / Würdest du … ?", "Könnten Sie mir bitte helfen? · Würdest du das Fenster zumachen?"], ["<b>2. Advice</b>", "Du solltest … · Du könntest … · An deiner Stelle würde ich … · Ich würde …", "Du solltest mehr schlafen. · An deiner Stelle würde ich zum Arzt gehen."], ["<b>3. Wish</b>", "Ich hätte gern … · Ich wäre gern … · Ich würde gern … (always with <b>gern</b>)", "Ich hätte gern mehr Freizeit. · Ich wäre gern am Strand. · Ich würde gern Gitarre lernen."]])}
      <p><b>Politeness scale</b> (Kapitel 5): <i>Gib mir bitte …!</i> (direct) → <i>Kannst du mir bitte … geben?</i> (friendly) → <i>Könntest du mir bitte … geben?</i> (most polite). With strangers, at the bank or the office: use <b>Könnten Sie …?</b></p>
      <p>In shops and restaurants, <i>Ich hätte gern …</i> is a very common polite way to order: <i>Ich hätte gern ein Stück Kuchen.</i></p>`,
    steps: [
      "Request → <b>Könnten/Würden</b> + Sie/du + … + infinitive at the end + ?",
      "Advice → <b>Du solltest</b> + … + infinitive. Or <b>An deiner Stelle würde ich</b> + … + infinitive.",
      "Wish → <b>Ich hätte gern</b> + noun / <b>Ich wäre gern</b> + place/adjective / <b>Ich würde gern</b> + … + infinitive.",
    ],
    examples: [
      ["<b>Könnten</b> Sie mir bitte sagen, wo der Bahnhof ist?", "Could you tell me where the station is?"],
      ["<b>Könntest</b> du mir einen Gefallen tun?", "Could you do me a favour? (Kapitel 10)"],
      ["Du hast Kopfschmerzen? Du <b>solltest</b> eine Pause machen.", "advice"],
      ["Ich <b>würde</b> mit dem Chef sprechen.", "advice: I would talk to the boss."],
      ["<b>An deiner Stelle würde ich</b> das Handy am Abend ausschalten.", "If I were you, I'd switch off the phone in the evening."],
      ["Ich <b>wäre</b> gern öfter zu Hause.", "I'd like to be at home more often."],
      ["Wir <b>hätten</b> gern einen Hund.", "We'd like to have a dog."],
    ],
    contrast: `<p><b>Ich möchte / Ich hätte gern / Ich würde gern</b> — all mean “I'd like”. <i>Ich möchte einen Kaffee</i> = <i>Ich hätte gern einen Kaffee</i> (+ noun). <i>Ich würde gern schwimmen gehen</i> (+ activity).</p>
      <p><b>Du sollst</b> (someone says you must) vs <b>du solltest</b> (my advice). <i>Der Arzt sagt, du sollst im Bett bleiben.</i> / <i>Du solltest vielleicht im Bett bleiben.</i></p>`,
    mistakes: [
      ["Ich hätte gern schwimmen.", "Ich <b>würde</b> gern schwimmen.", "Activity → würde gern + infinitive."],
      ["Ich würde gern ein Auto.", "Ich <b>hätte</b> gern ein Auto.", "Thing → hätte gern."],
      ["Du solltest gehen zum Arzt.", "Du solltest zum Arzt <b>gehen</b>.", "Infinitive at the end."],
      ["An deiner Stelle ich würde …", "An deiner Stelle <b>würde ich</b> …", "An deiner Stelle is position 1 → verb next."],
    ],
    tip: "Exam phrase pack: <b>Könnten Sie …? · Du solltest … · An deiner Stelle würde ich … · Ich hätte gern … · Das wäre toll!</b>",
    tryit: { task: "Your friend is always tired and stressed. Give 3 pieces of advice, then write 2 wishes of your own.", model: ["Du solltest früher ins Bett gehen.", "An deiner Stelle würde ich weniger arbeiten.", "Du könntest am Wochenende Sport machen.", "Ich hätte gern mehr Freizeit.", "Ich würde gern öfter reisen."] },
    qs: [
      M("Most polite way to ask a stranger for help:", ["Könnten Sie mir bitte helfen?", "Hilf mir!", "Kannst du mir helfen?"], "Könnten Sie … ? is the most polite."),
      M("Your friend has a headache. Advice:", ["Du solltest eine Tablette nehmen.", "Du hättest eine Tablette.", "Du würdest eine Tablette."], "Advice → du solltest + infinitive."),
      M("“If I were you, I'd stay at home.”", ["An deiner Stelle würde ich zu Hause bleiben.", "An deiner Stelle ich würde zu Hause bleiben.", "An deiner Stelle ich bleibe zu Hause."], "Verb (würde) right after An deiner Stelle."),
      M("A wish with a noun: “I'd like to have a garden.”", ["Ich hätte gern einen Garten.", "Ich würde gern einen Garten.", "Ich wäre gern einen Garten."], "Thing → hätte gern."),
      M("A wish with a place: “I'd like to be on the beach.”", ["Ich wäre gern am Strand.", "Ich hätte gern am Strand.", "Ich würde gern am Strand."], "sein → wäre gern."),
      M("A wish with an activity:", ["Ich würde gern Klavier spielen.", "Ich hätte gern Klavier spielen.", "Ich wäre gern Klavier spielen."], "Activity → würde gern + infinitive."),
      M("In a café you order politely:", ["Ich hätte gern einen Kaffee.", "Ich würde einen Kaffee.", "Ich habe gern einen Kaffee."], "Ich hätte gern … = I'd like …"),
      M("“Der Arzt sagt, ich ___ mehr schlafen.” (he told me)", ["soll", "sollte", "würde"], "Someone's instruction → sollen (present)."),
      F("___ du mir bitte das Buch geben? (würden)", "Würdest|würdest", "du würdest."),
      F("Ich ___ gern mehr Zeit für meine Hobbys. (haben)", "hätte", "Wish with a thing → hätte gern."),
      F("Du ___ mal mit deinem Chef sprechen. (sollen, advice)", "solltest", "Advice → solltest."),
      O("Put in order:", "Könnten Sie das bitte wiederholen|Könnten Sie bitte das wiederholen", "Polite request.", true),
      O("Put in order:", "An deiner Stelle würde ich mehr Sport machen|Ich würde an deiner Stelle mehr Sport machen", "An deiner Stelle + würde + ich.", true),
      SF("Make it more polite: Kannst du mir helfen?", "Könntest du mir helfen|Würdest du mir helfen|Könntest du mir bitte helfen|Würdest du mir bitte helfen", "Konjunktiv II = more polite."),
      SF("Give advice with sollte: du / mehr Wasser trinken", "Du solltest mehr Wasser trinken", "du solltest + infinitive at the end."),
    ],
  });

  // ---------------- 14. stehen/stellen, liegen/legen, hängen ----------------
  C({
    id: "c-stellen", n: 14, area: "A", title: "stehen/stellen, liegen/legen, hängen", de: "Positionsverben und Richtungsverben",
    summary: "Where is it? (stehen, liegen, hängen + Dativ) vs Where are you putting it? (stellen, legen, hängen + Akkusativ).",
    ch: [10], notes: ["a2-wechsel"], kb: "Kursbuch p. 125",
    idea: `<p>English often just says “put” and “is”. German is more exact: it says <b>how</b> something is placed — standing up, lying flat or hanging.</p>
      <p>There are two groups:</p>
      <ul><li><b>Position verbs</b> — something <b>is</b> somewhere (no movement). Question: <b>Wo?</b> → two-way preposition + <b>Dativ</b>. These verbs are irregular: <b>stehen</b> (stand, upright), <b>liegen</b> (lie, flat), <b>hängen</b> (hang).</li>
      <li><b>Direction verbs</b> — someone <b>puts</b> something somewhere (movement). Question: <b>Wohin?</b> → two-way preposition + <b>Akkusativ</b>. These verbs are regular: <b>stellen</b> (put upright), <b>legen</b> (lay flat), <b>hängen</b> (hang up).</li></ul>
      <p>So: <i>Ich <b>stelle</b> die Flasche auf <b>den</b> Tisch</i> (movement → Akk). Now <i>die Flasche <b>steht</b> auf <b>dem</b> Tisch</i> (position → Dat).</p>`,
    steps: [
      "Upright things (bottle, chair, glass, bike) → stehen / stellen. Flat things (book, phone, cushion, someone in bed) → liegen / legen. Pictures, coats, lamps → hängen.",
      "Is something just there (Wo?) → stehen/liegen/hängen + Dativ. Is someone putting it there (Wohin?) → stellen/legen/hängen + Akkusativ.",
      "Perfekt: position verbs are irregular (hat gestanden, gelegen, gehangen); direction verbs are regular (hat gestellt, gelegt, gehängt).",
    ],
    forms: tbl(["Position (Wo? + Dat)", "Perfekt", "Direction (Wohin? + Akk)", "Perfekt"], [["stehen — be standing", "hat gestanden", "stellen — put upright", "hat gestellt"], ["liegen — be lying", "hat gelegen", "legen — lay down", "hat gelegt"], ["hängen — be hanging", "hat gehangen", "hängen — hang up", "hat gehängt"]], "From Kapitel 10 (Kursbuch p. 125)"),
    examples: [
      ["Der Müll <b>steht</b> neben <b>der</b> Garage.", "The rubbish is (standing) next to the garage. — Wo? Dat"],
      ["Sie <b>stellen</b> das Fahrrad in <b>die</b> Garage.", "They put the bike in the garage. — Wohin? Akk"],
      ["Das Kissen <b>liegt</b> zwischen <b>den</b> Stühlen.", "The cushion is lying between the chairs."],
      ["Er <b>legt</b> das Kissen auf <b>den</b> Stuhl.", "He puts the cushion on the chair."],
      ["Ein Poster <b>hängt</b> an <b>der</b> Wand.", "A poster is hanging on the wall."],
      ["Sie <b>hängen</b> die Lampions in <b>den</b> Baum.", "They hang the lanterns in the tree."],
      ["Wo ist mein Handy? — Es <b>liegt</b> auf <b>dem</b> Sofa.", "Phones lie flat → liegen."],
    ],
    contrast: `<p>stehen/liegen/hängen = <b>is</b> (Dativ, no movement). stellen/legen/hängen = <b>put</b> (Akkusativ, movement). Same idea as sitzen (sit) / sich setzen (sit down).</p>`,
    mistakes: [
      ["Das Buch steht auf dem Tisch.", "Das Buch <b>liegt</b> auf dem Tisch.", "A book usually lies flat (unless it stands on a shelf)."],
      ["Ich lege die Flasche in den Kühlschrank.", "Ich <b>stelle</b> die Flasche in den Kühlschrank.", "Bottles stand upright."],
      ["Ich stelle die Tasse auf dem Tisch.", "Ich stelle die Tasse auf <b>den</b> Tisch.", "stellen = movement → Akkusativ."],
      ["Das Bild hängt an die Wand.", "Das Bild hängt an <b>der</b> Wand.", "Position → Dativ."],
    ],
    tip: "Ask the question first. <b>Wohin?</b> (someone moves it) → stellen / legen / hängen + Akkusativ. <b>Wo?</b> (it's just there) → stehen / liegen / hängen + Dativ. The “putting” verbs are the regular ones: stellte, legte, hängte.",
    tryit: { task: "Describe your desk or kitchen table in 3 sentences (what stands, lies or hangs where), then say where you put your keys when you come home.", model: ["Auf meinem Schreibtisch steht ein Computer.", "Daneben liegt mein Handy.", "Über dem Tisch hängt eine Lampe.", "Ich lege meine Schlüssel immer auf das Regal."] },
    qs: [
      M("Die Flasche ___ auf dem Tisch.", ["steht", "stellt", "legt"], "Position, upright → steht."),
      M("Ich ___ die Flasche auf den Tisch.", ["stelle", "stehe", "liege"], "Movement, upright → stellen."),
      M("Das Handy ___ auf dem Sofa.", ["liegt", "legt", "steht"], "Position, flat → liegt."),
      M("Er ___ das Handy auf das Sofa.", ["legt", "liegt", "stellt"], "Movement, flat → legen."),
      M("Das Bild ___ an der Wand.", ["hängt", "hängte", "stellt"], "Position → hängt (+ Dat)."),
      M("Das Buch liegt auf ___ Tisch.", ["dem", "den", "der"], "Position → Dativ."),
      M("Ich lege das Buch auf ___ Tisch.", ["den", "dem", "der"], "Movement → Akkusativ."),
      F("Die Gläser ___ im Schrank. (stehen/stellen)", "stehen", "Position, upright."),
      F("Wohin ___ du die Tassen? — In den Schrank. (stellen/stehen)", "stellst", "Wohin? → stellen."),
      F("Das Kind ___ im Bett und schläft. (liegen/legen)", "liegt", "Position."),
      F("Ich habe den Mantel an die Garderobe ___. (hängen, Partizip)", "gehängt", "Direction verb hängen → gehängt."),
      F("Der Mantel hat an der Garderobe ___. (hängen, Partizip)", "gehangen", "Position verb hängen → gehangen."),
      O("Put in order:", "Ich stelle das Fahrrad in die Garage|Das Fahrrad stelle ich in die Garage", "stellen + Akkusativ."),
      O("Put in order:", "Der Schlüssel liegt auf dem Regal|Auf dem Regal liegt der Schlüssel", "liegen + Dativ.", true),
      SF("Answer with liegen: Wo ist die Zeitung? (auf / der Tisch)", "Sie liegt auf dem Tisch|Die Zeitung liegt auf dem Tisch", "Wo? → liegen + Dativ."),
    ],
  });
})();
