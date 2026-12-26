/* Lernheft content: B1 topics (B1 Anuj Sir Grammar Notes.pdf). */
(function () {
  const LH = window.LH;
  const { tbl, ex, M, F } = LH;
  const T = (t) => LH.topics.push(Object.assign({ level: "B1" }, t));
  const SRC = "B1 notes";

  // B1-notes pages that are already covered by A2 topics: [topic id, label, pages]
  LH.b1Also = [
    ["a2-genitive", "Genitive prepositions", "p. 3"],
    ["a2-relative", "dessen / deren", "p. 4"],
    ["a2-woprep", "Wo(r)- and da(r)-", "p. 19–20"],
    ["a2-passive", "Passive in all 5 tenses", "p. 21–23"],
  ];

  const PQP_VERBS = ["kaufen", "machen", "fragen", "lernen", "arbeiten", "besuchen", "spielen", "kommen", "gehen", "fahren", "bleiben", "lesen", "schreiben", "essen", "sehen", "aufstehen", "ankommen", "anrufen", "verstehen", "sein"];
  const VERB = Object.fromEntries([...LH.WEAK, ...LH.STRONG].map((v) => [v[0], v]));

  T({
    id: "b1-pqp", title: "Past perfect", de: "Plusquamperfekt", src: `${SRC} p. 1–2`,
    summary: "hatte / war + Partizip II — “had done”.",
    sections: [
      { h: "Structure", p: "Exactly like the Perfekt, but the helping verb is in the past: <b>hatte</b> or <b>war</b> in position 2, <b>Partizip II</b> at the end. It describes something that happened <i>before</i> another past event (“had done”). haben/sein are chosen the same way as in the Perfekt." + ex([["Ich habe ein Auto gekauft. → Ich <b>hatte</b> ein Auto <b>gekauft</b>.", "I had bought a car."], ["Er ist nach Berlin gefahren. → Er <b>war</b> nach Berlin <b>gefahren</b>.", "He had gone to Berlin."]]) },
      { h: "hatte and war", p: tbl(["", "haben → hatte", "sein → war"], [["ich", "hatte", "war"], ["du", "hattest", "warst"], ["er/es/sie", "hatte", "war"], ["wir", "hatten", "waren"], ["ihr", "hattet", "wart"], ["sie/Sie", "hatten", "waren"]]) },
      { h: "From the notes", p: ex([["Ich hatte den Lehrer gefragt.", "I had asked the teacher."], ["Er hatte seiner Mutter geantwortet.", "He had answered his mother."], ["Sie war zu Haus geblieben.", "She had stayed at home."], ["Der Mann war schnell gefahren.", "The man had driven fast."]]) },
    ],
    gen: () => PQP_VERBS.filter((v) => VERB[v]).map((v) => {
      const [inf, mean, , perf] = VERB[v];
      const [aux, part] = perf.split(" ");
      const pa = aux === "hat" ? "hatte" : "war";
      const other = aux === "hat" ? "war" : "hatte";
      return { id: `pqp:${inf}`, k: "mc", q: `Plusquamperfekt of ${inf} (${mean}) — er …`, o: [`${pa} ${part}`, `${other} ${part}`, perf], x: `er ${pa} ${part}. Same helping verb as the Perfekt (${perf}), just in the past.` };
    }),
    cards: [["Plusquamperfekt", "hatte / war + Partizip II at the end"], ["haben → hatte", "hatte, hattest, hatte, hatten, hattet, hatten"], ["sein → war", "war, warst, war, waren, wart, waren"]],
    qs: [
      F("Ich ___ den Lehrer gefragt. (past perfect)", "hatte", "fragen takes haben → hatte."),
      F("Er ___ seiner Mutter geantwortet. (past perfect)", "hatte", "antworten takes haben → hatte."),
      F("Sie ___ zu Haus geblieben. (past perfect)", "war", "bleiben takes sein → war."),
      F("Der Mann ___ schnell gefahren. (past perfect)", "war", "fahren takes sein → war."),
      F("Wir ___ das Buch gelesen. (past perfect)", "hatten", "wir hatten."),
      F("Ihr ___ nach Berlin gefahren. (past perfect)", "wart", "ihr wart."),
      F("Du ___ sehr müde gewesen. (past perfect)", "warst", "sein → du warst … gewesen."),
      M("Plusquamperfekt structure:", ["hatte / war in position 2 + Partizip II at the end", "habe / bin + infinitive", "würde + Partizip II"], "Perfekt with the helping verb in the past."),
      M("“Ich hatte ein Auto gekauft” means …", ["I had bought a car", "I have bought a car", "I would buy a car"], "had + past participle."),
      M("How do you choose hatte or war?", ["Same as haben / sein in the Perfekt", "Always hatte", "war only with modal verbs"], "Er ist gefahren → Er war gefahren."),
    ],
  });

  const K2 = [["wollen", "wollte"], ["sollen", "sollte"], ["können", "könnte"], ["dürfen", "dürfte"], ["müssen", "müsste"], ["mögen", "möchte"], ["sein", "wäre"], ["haben", "hätte"], ["werden", "würde"]];
  T({
    id: "b1-k2", title: "Konjunktiv II", de: "Konjunktiv II", src: `${SRC} p. 5–7 (also Studio d B1 p. 221–222)`,
    summary: "könnte, hätte, wäre, würde — polite requests and “if I had …”.",
    sections: [
      { h: "1. Modal and helping verbs", p: "Konjunktiv II = <b>past form + umlaut</b> on a / o / u. Exceptions: <b>wollte</b> and <b>sollte</b> take no umlaut." + tbl(["Infinitive", "Past", "Konjunktiv II"], [["wollen", "wollte", "wollte"], ["sollen", "sollte", "sollte"], ["können", "konnte", "könnte"], ["dürfen", "durfte", "dürfte"], ["müssen", "musste", "müsste"], ["mögen", "mochte", "möchte"], ["sein", "war", "wäre"], ["haben", "hatte", "hätte"], ["werden", "wurde", "würde"]]) + "Endings: ich könnte, du könntest, er könnte, wir könnten, ihr könntet, sie könnten (wäre: du wär(e)st, ihr wär(e)t)." },
      { h: "2. All other verbs", p: "<b>würde</b> (conjugated) in position 2 + <b>infinitive</b> at the end: kommen → würde … kommen, kaufen → würde … kaufen." },
      { h: "Uses", p: ex([["Kannst du morgen kommen? → <b>Könntest</b> du morgen kommen?", "Politer: could you …?"], ["<b>Könnten</b> Sie die Hausaufgabe machen?", "Could you do the homework?"], ["Ich will Tee. → Ich <b>möchte</b> Kaffee. → Ich <b>hätte</b> gern Brot.", "Increasingly polite ordering."], ["Ich habe Zeit. Ich komme bestimmt. → Ich <b>hätte</b> Zeit. Ich <b>würde</b> bestimmt <b>kommen</b>.", "real → unreal"], ["Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich bestimmt <b>kommen</b>.", "If I had time, I would definitely come."], ["Der Student <b>würde</b> die Prüfung <b>bestehen</b>.", "The student would pass the exam."]]) },
    ],
    gen: () => K2.map(([inf, k]) => ({ id: `k2:${inf}`, k: "fill", q: `Konjunktiv II of ${inf} — ich ___`, a: [k], x: inf === "wollen" || inf === "sollen" ? `ich ${k} — wollen and sollen take no umlaut.` : `ich ${k} (past + umlaut).` })),
    cardsGen: () => [...K2.map(([inf, k]) => [`${inf} — Konjunktiv II`, `ich <b>${k}</b>`]), ["all other verbs", "würde + infinitive at the end"], ["If I had time, I would come.", "Wenn ich Zeit hätte, würde ich kommen."]],
    qs: [
      F("___ Sie morgen kommen? (could — polite)", "Könnten", "können → könnten (Sie)."),
      F("___ du mir helfen? (could — polite)", "Könntest", "du könntest."),
      F("Wenn ich Zeit ___, würde ich bestimmt kommen. (had)", "hätte", "haben → hätte."),
      F("Wenn ich Zeit hätte, ___ ich bestimmt kommen. (would)", "würde", "Other verbs: würde + infinitive."),
      F("Ich ___ gern ein Brot. (would have — ordering)", "hätte", "Ich hätte gern … = I'd like …"),
      F("Ich ___ viel schlafen. (would)", "würde", "würde + infinitive."),
      F("Der Student ___ die Prüfung bestehen. (would)", "würde", "er würde."),
      F("Wenn ich reich ___, würde ich ein Haus kaufen. (were)", "wäre", "sein → wäre."),
      F("Wir ___ heute arbeiten. (would have to)", "müssten", "müssen → müssten."),
      M("Konjunktiv II of modals and helping verbs is made from …", ["past form + umlaut on a / o / u", "infinitive + würde", "present + umlaut"], "konnte → könnte, hatte → hätte."),
      M("Which two modals take NO umlaut?", ["wollen and sollen (wollte, sollte)", "können and dürfen", "müssen and mögen"], "wollte and sollte stay the same."),
      M("Konjunktiv II of kommen, kaufen, lesen …", ["würde + infinitive", "käme / kaufte … always", "hätte + infinitive"], "All other verbs: würde … + infinitive."),
      M("Ich habe Zeit. Ich komme bestimmt. → unreal:", ["Wenn ich Zeit hätte, würde ich bestimmt kommen.", "Wenn ich Zeit habe, würde ich bestimmt kommen.", "Wenn ich Zeit hätte, ich würde bestimmt kommen."], "hätte … , würde … — verb, verb."),
      M("Most polite way to order:", ["Ich hätte gern Brot.", "Ich will Brot.", "Ich brauche Brot."], "will < möchte < hätte gern."),
    ],
  });

  T({
    id: "b1-artpron", title: "Articles as pronouns", de: "Artikel als Pronomen", src: `${SRC} p. 8–11`,
    summary: "Ja, ich habe eins. / Nein, ich habe keins. / Einer liegt hier.",
    sections: [
      { h: "The idea", p: "When the noun is left out, the article stands alone and must show the gender itself. So <b>ein</b> → <b>einer</b> (m) and <b>eins</b> (n); kein → <b>keiner / keins</b>. All other forms stay the same as the article." },
      { h: "Table", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "der · einer · keiner", "das · eins · keins", "die · eine · keine", "die · — · keine"], ["Akk", "den · einen · keinen", "das · eins · keins", "die · eine · keine", "die · — · keine"], ["Dat", "dem · einem · keinem", "dem · einem · keinem", "der · einer · keiner", "denen · — · keinen"]]) },
      { h: "From the notes", p: ex([["Brauchst du einen Kuli? — Ja, ich brauche <b>einen</b>.", ""], ["Gibt es einen Kuli hier? — Ja, <b>einer</b> liegt hier. / Ja, es gibt hier <b>einen</b>.", "Nom: ein Kuli → einer"], ["Hast du ein Auto? — Ja, ich habe <b>eins</b>. / Nein, ich habe <b>keins</b>.", "neuter → eins / keins"], ["Brauchst du den Kuli? — Ja, ich brauche <b>den</b>. / <b>Den</b> brauche ich nicht.", "der-forms stay the same"]]) },
    ],
    cards: [["ein Kuli (Nom) — alone", "einer"], ["ein Auto — alone", "eins"], ["kein Auto — alone", "keins"], ["eine Tasche — alone", "eine"], ["einen Kuli (Akk) — alone", "einen"]],
    qs: [
      F("Hast du ein Auto? — Ja, ich habe ___.", "eins", "Neuter without a noun: ein → eins."),
      F("Hast du ein Auto? — Nein, ich habe ___.", "keins", "Neuter without a noun: kein → keins."),
      F("Brauchst du einen Kuli? — Ja, ich brauche ___.", "einen", "Akk masculine stays einen."),
      F("Gibt es einen Kuli hier? — Ja, ___ liegt hier.", "einer", "Subject (Nom) masculine without a noun → einer."),
      F("Hast du eine Tasche? — Ja, ich habe ___.", "eine", "Feminine doesn't change."),
      F("Hast du eine Tasche? — Nein, ich habe ___.", "keine", "Feminine: keine."),
      F("Hast du einen Bruder? — Nein, ich habe ___.", "keinen", "Akk masculine: keinen."),
      F("Kauft er ein Buch? — Nein, er kauft ___.", "keins", "Buch is neuter → keins."),
      F("Brauchst du den Kuli? — Ja, ich brauche ___.", "den", "der-forms stay as they are."),
      F("Hilfst du einem Freund? — Ja, ich helfe ___.", "einem", "Dat masculine stays einem."),
      M("Ein Kuli liegt hier. → without the noun:", ["Einer liegt hier.", "Ein liegt hier.", "Eins liegt hier."], "ein alone can't show masculine, so einer."),
      M("Why “eins” and not “ein” without a noun?", ["The ending must show the gender once the noun is gone", "eins is the plural", "It's the number one"], "ein → einer (m) / eins (n)."),
    ],
  });

  T({
    id: "b1-partadj", title: "Verbs as adjectives", de: "Partizip I und II als Adjektiv", src: `${SRC} p. 12–15`,
    summary: "das lesende Kind, die gesprochenen Wörter.",
    sections: [
      { h: "Partizip I = -ing (ongoing, active)", p: "<b>infinitive + d</b> + adjective ending: lesen → lesend_, laufen → laufend_, kochen → kochend_, schreiben → schreibend_." + ex([["Das lesend<b>e</b> Kind ist intelligent.", "The reading child is intelligent."], ["Er spricht mit dem lesend<b>en</b> Mann.", "He is talking with the reading man."], ["Das laufend<b>e</b> Kind antwortet der sitzend<b>en</b> Frau.", "The running child answers the sitting woman."]]) },
      { h: "Partizip II = -ed / -en (done, passive)", p: "<b>Partizip II</b> + adjective ending: gesprochen_, geworfen_, gelesen_, geschrieben_." + ex([["Du kannst die gesprochen<b>en</b> Wörter nicht zurücknehmen.", "You can't take back the spoken words."], ["Indien ist ein entwickelnd<b>es</b> Land.", "developing (Partizip I)"], ["Deutschland ist ein entwickelt<b>es</b> Land.", "developed (Partizip II)"]]) },
    ],
    cards: [["Partizip I", "infinitive + d + ending — lesend (reading)"], ["Partizip II as adjective", "Partizip II + ending — gelesen (read)"], ["developing country", "ein entwickelndes Land"], ["developed country", "ein entwickeltes Land"]],
    qs: [
      F("Das ___ Kind ist intelligent. (reading — lesen)", "lesende", "Partizip I lesend + -e (das)."),
      F("Er spricht mit dem ___ Mann. (reading — lesen)", "lesenden", "dem → -en."),
      F("Das laufende Kind antwortet der ___ Frau. (sitting — sitzen)", "sitzenden", "der (Dat fem) → -en."),
      F("Indien ist ein ___ Land. (developing — entwickeln)", "entwickelndes", "Partizip I + -es (ein, neuter)."),
      F("Deutschland ist ein ___ Land. (developed — entwickeln)", "entwickeltes", "Partizip II + -es."),
      F("Du kannst die ___ Wörter nicht zurücknehmen. (spoken)", "gesprochenen", "Partizip II + -en (die plural)."),
      F("Partizip I of kochen:", "kochend", "infinitive + d."),
      F("Der ___ Brief liegt auf dem Tisch. (written — schreiben)", "geschriebene", "Partizip II + -e (der, Nom m)."),
      F("Der ___ Mann ist sehr reich. (travelling — reisen)", "reisende", "Partizip I + -e."),
      M("Partizip I is formed by …", ["infinitive + d", "ge + stem + t", "stem + end"], "lesen → lesend."),
      M("“das lesende Kind” vs “das gelesene Buch”:", ["reading (ongoing) vs read (completed)", "Both mean reading", "Both mean read"], "Partizip I = -ing; Partizip II = -ed / done."),
      M("Do these participles take adjective endings?", ["Yes, like any adjective before a noun", "Only Partizip I", "Never"], "das lesende Kind, die gesprochenen Wörter."),
    ],
  });

  T({
    id: "b1-adjnoun", title: "Adjectives as nouns", de: "Adjektiv als Nomen", src: `${SRC} p. 16–18`,
    summary: "der Kranke, dem Armen, ein Armer, der Reisende.",
    sections: [
      { h: "Two things happen", p: "1. The first letter becomes a <b>capital</b>.<br>2. It <b>still takes the adjective ending</b>, as if the noun (Mann, Frau …) were still there." + ex([["Der kranke Mann liegt auf dem Bett. → Der <b>Kranke</b> liegt auf dem Bett.", "The sick man → the sick (one)."], ["der arme Mann = der Arme", ""], ["dem armen Mann = dem Armen", ""], ["ein armer Mann = ein Armer", ""], ["Er hilft dem armen Mann / dem Armen.", ""]]) },
      { h: "Verb → adjective → noun", p: "Partizip I can go one step further and become a noun." + ex([["Der Mann reist viel. → Der reisende Mann ist sehr reich. → Der <b>Reisende</b> ist Arzt.", "the traveller"]]) },
    ],
    cards: [["the sick man / the sick one", "der kranke Mann / der Kranke"], ["to the poor man", "dem armen Mann / dem Armen"], ["a poor man", "ein armer Mann / ein Armer"], ["the traveller", "der Reisende"]],
    qs: [
      F("Der ___ liegt auf dem Bett. (the sick man — krank)", "Kranke", "Capital + ending -e (der).", true),
      F("Er hilft dem ___. (the poor man — arm)", "Armen", "dem → -en, capitalised.", true),
      F("Ein ___ wohnt hier. (a poor man — arm)", "Armer", "ein + masculine → -er.", true),
      F("Der ___ ist Arzt. (the traveller — reisen)", "Reisende", "Partizip I as a noun.", true),
      F("Ich frage den ___. (the sick man — krank)", "Kranken", "den → -en.", true),
      F("Wir helfen den ___. (the old people — alt)", "Alten", "Dat plural → -en.", true),
      M("When an adjective becomes a noun …", ["It gets a capital letter and keeps the adjective ending", "It loses its ending", "It becomes neuter"], "der Kranke, dem Armen."),
      M("“a poor man” as a noun:", ["ein Armer", "ein Arme", "ein Armen"], "ein + masculine Nom → -er."),
      M("“dem Armen” means …", ["to the poor man", "the poor men", "to the arm"], "Dativ masculine."),
      M("Why is it “der Kranke” but “ein Kranker”?", ["Adjective endings: der → -e, ein → -er", "Kranker is plural", "No reason — both are fine"], "Same endings as before a noun."),
    ],
  });

  LH.fixes.push(
    { src: "B1 notes p. 9", topic: "b1-artpron", wrong: "Article as pronoun, Dativ plural: den", right: "denen", why: "When the article stands alone as a pronoun, Dativ plural is denen (Ich helfe denen)." },
    { src: "B1 notes p. 20", topic: "a2-woprep", wrong: "Das Kind spielt mit seines Mutter.", right: "Das Kind spielt mit seiner Mutter.", why: "mit takes Dativ; feminine → seiner. (Same slip as HAND WRITTEN NOTES p. 185.)" },
  );
})();
