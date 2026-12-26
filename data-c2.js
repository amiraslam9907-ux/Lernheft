/* Lernheft content: A2 concepts — area B (articles, nouns, adjectives, pronouns) and area C (prepositions). */
(function () {
  const LH = window.LH;
  const { tbl, M, F, O, SF } = LH;
  const C = LH.CONCEPT;

  // ---------------- 15. Cases and article words ----------------
  C({
    id: "c-kasus", n: 15, area: "B", title: "The three cases and article words", de: "Nominativ, Akkusativ, Dativ · der, ein, kein, dieser, welcher",
    summary: "Why der becomes den or dem — the job a noun does in the sentence.",
    ch: [2], notes: ["a1-articles", "a1-cases"], kb: "Kursbuch p. 27 · Grammatikübersicht p. 156–157",
    idea: `<p>In English, word order tells you who does what: “The dog bites the man” ≠ “The man bites the dog”. German shows it with the <b>article</b> instead. The article changes depending on the <b>job</b> the noun does. These jobs are called <b>cases</b>:</p>
      ${tbl(["Case", "Job in the sentence", "Question", "Example"], [["<b>Nominativ</b>", "the <b>subject</b> — who/what does the action or is described", "Wer? Was?", "<b>Der Mann</b> trinkt Kaffee."], ["<b>Akkusativ</b>", "the <b>direct object</b> — what/whom the action goes to", "Wen? Was?", "Ich sehe <b>den Mann</b>."], ["<b>Dativ</b>", "the <b>receiver</b> (to/for whom) · after Dativ prepositions · after some verbs", "Wem?", "Ich helfe <b>dem Mann</b>. Ich fahre mit <b>dem Bus</b>."]])}
      <p>That's why <i>Den Mann beißt der Hund</i> still means “the dog bites the man” — <i>den</i> marks the object.</p>
      <p><b>Good news:</b> in the Akkusativ only the <b>masculine</b> changes (der → den, ein → einen). In the Dativ, all genders change, and the plural noun gets an extra <b>-n</b>: <i>mit den Kinder<b>n</b></i>.</p>
      <p>Words like <b>dieser</b> (this), <b>welcher</b> (which), <b>jeder</b> (every) have the same endings as <i>der/die/das</i>. <b>kein</b> and the possessives (<i>mein, dein …</i>) have the same endings as <i>ein</i>.</p>`,
    steps: [
      "Find the noun's gender: der (masculine), das (neuter), die (feminine), die (plural).",
      "Find its job: subject → Nominativ; direct object → Akkusativ; receiver / after mit, bei, von, zu, aus, nach, seit / after helfen, danken, gefallen, gehören, gratulieren → Dativ.",
      "Pick the article from the table. Dativ plural: add -n to the noun (unless it already ends in -n or -s).",
    ],
    forms: tbl(["", "der (m)", "das (n)", "die (f)", "die (Pl.)"], [["Nominativ", "der / ein / kein", "das / ein / kein", "die / eine / keine", "die / – / keine"], ["Akkusativ", "<b>den / einen / keinen</b>", "das / ein / kein", "die / eine / keine", "die / – / keine"], ["Dativ", "dem / einem / keinem", "dem / einem / keinem", "der / einer / keiner", "den / – / keinen + <b>-n</b>"]]) +
      tbl(["", "m", "n", "f", "Pl."], [["Nom", "dieser", "dieses", "diese", "diese"], ["Akk", "diesen", "dieses", "diese", "diese"], ["Dat", "diesem", "diesem", "dieser", "diesen"]], "dieser / welcher / jeder: same endings as der, die, das (-er, -es, -e, -en, -em)") +
      tbl(["Verbs with Dativ", "Example"], [["helfen", "Ich helfe dir."], ["danken", "Ich danke Ihnen."], ["gefallen", "Das Kleid gefällt mir."], ["gehören", "Das Buch gehört dem Lehrer."], ["gratulieren", "Wir gratulieren dir zum Geburtstag."], ["antworten", "Antworte mir bitte!"], ["passen / schmecken", "Passt dir Freitag? Schmeckt es Ihnen?"]]),
    examples: [
      ["<b>Der</b> Kellner bringt <b>den</b> Kaffee.", "Nominativ (subject) + Akkusativ (object)"],
      ["Ich habe <b>einen</b> Bruder und <b>eine</b> Schwester.", "haben + Akkusativ: only masculine changes"],
      ["Ich gebe <b>dem</b> Kellner <b>das</b> Geld.", "Dativ (receiver) + Akkusativ"],
      ["<b>Welchen</b> Film möchtest du sehen? — <b>Diesen</b> hier.", "welcher / dieser like der → den"],
      ["Ich wohne bei <b>meiner</b> Tante.", "bei + Dativ"],
      ["Er spielt mit <b>den</b> Kinder<b>n</b>.", "Dativ plural + -n"],
    ],
    contrast: `<p><b>haben, brauchen, kaufen, sehen, suchen, es gibt …</b> → Akkusativ: <i>Es gibt <b>einen</b> Park.</i> <b>sein, werden, heißen</b> → Nominativ on both sides: <i>Das ist <b>ein</b> Park.</i></p>`,
    mistakes: [
      ["Ich habe ein Bruder.", "Ich habe <b>einen</b> Bruder.", "haben + Akkusativ; masculine → einen."],
      ["Ich helfe den Mann.", "Ich helfe <b>dem</b> Mann.", "helfen + Dativ."],
      ["mit die Kinder", "mit <b>den Kindern</b>", "mit + Dativ plural: den … -n."],
      ["Das ist einen Tisch.", "Das ist <b>ein</b> Tisch.", "sein → Nominativ."],
    ],
    tip: "Akkusativ: only <b>der → den</b> (and ein → einen) changes. Dativ: think <b>-m, -m, -r, -n</b> (dem, dem, der, den).",
    gen: () => {
      const N = [["der", "Tisch", "m"], ["das", "Buch", "n"], ["die", "Lampe", "f"], ["der", "Computer", "m"], ["das", "Fahrrad", "n"], ["die", "Tasche", "f"]];
      const AKK = { m: "einen", n: "ein", f: "eine" }, DAT = { m: "einem", n: "einem", f: "einer" };
      return N.flatMap(([art, w, g]) => [
        { id: `ckas:a:${w}`, k: "fill", q: `Ich kaufe ___ ${w}. (ein, ${art} ${w})`, a: [AKK[g]], x: `kaufen + Akkusativ: ${AKK[g]} ${w}.` },
        { id: `ckas:d:${w}`, k: "fill", q: `Was machst du mit ___ ${w}? (der/das/die → Dativ: ${art} ${w})`, a: [g === "f" ? "der" : "dem"], x: `mit + Dativ: ${g === "f" ? "der" : "dem"} ${w}.` },
      ]);
    },
    qs: [
      M("Ich sehe ___ Hund. (der Hund)", ["den", "der", "dem"], "Direct object, masculine → den."),
      M("___ Hund spielt im Garten. (der Hund)", ["Der", "Den", "Dem"], "Subject → Nominativ."),
      M("Ich gebe ___ Hund Wasser. (der Hund)", ["dem", "den", "der"], "Receiver → Dativ."),
      M("Hast du ___ Auto? (das Auto)", ["ein", "einen", "einem"], "Neuter Akk = Nom: ein."),
      M("Ich fahre mit ___ Straßenbahn. (die Straßenbahn)", ["der", "die", "den"], "mit + Dativ, feminine → der."),
      M("Das Kleid gefällt ___ Frau.", ["der", "die", "den"], "gefallen + Dativ."),
      M("Es gibt hier keinen ___.", ["Park", "Parks", "Parke"], "es gibt + Akk; masculine: keinen Park."),
      M("___ Jacke nimmst du? — Diese hier.", ["Welche", "Welcher", "Welchen"], "die Jacke, Akk = Nom: welche."),
      F("Ich helfe ___ Kindern. (die)", "den", "Dativ plural: den Kindern."),
      F("Ich kaufe ___ Pullover. (dieser)", "diesen", "Akk masculine: diesen."),
      F("Das ist ___ Lehrer. (ein)", "ein", "sein → Nominativ."),
      F("Ich danke ___ Lehrerin. (die)", "der", "danken + Dativ; feminine → der."),
      O("Put in order:", "Der Kellner bringt dem Gast die Rechnung|Dem Gast bringt der Kellner die Rechnung|Die Rechnung bringt der Kellner dem Gast", "Subject, verb, Dativ, Akkusativ.", true),
      SF("Correct the mistake: Ich habe ein Hund.", "Ich habe einen Hund", "haben + Akk, masculine → einen."),
    ],
  });

  // ---------------- 16. Possessive articles ----------------
  C({
    id: "c-possessiv", n: 16, area: "B", title: "Possessive articles in every case", de: "Possessivartikel: mein, dein, sein, ihr …",
    summary: "mein/dein/sein/ihr/unser/euer/Ihr take the same endings as ein: mit meinem Bruder, mit meiner Mutter.",
    ch: [2], notes: ["a1-possessive"], kb: "Kursbuch p. 27 · Grammatikübersicht p. 157",
    idea: `<p>Possessive articles say <b>whose</b> something is. Two decisions:</p>
      <ol><li><b>Who owns it?</b> → choose the word: ich → <b>mein</b>, du → <b>dein</b>, er/es → <b>sein</b>, sie (she) → <b>ihr</b>, wir → <b>unser</b>, ihr → <b>euer</b>, sie (they) → <b>ihr</b>, Sie → <b>Ihr</b>.</li>
      <li><b>What is owned, and what job does it do?</b> → choose the ending. It's exactly like <b>ein / kein</b>: <i>ein Bruder → mein Bruder, einen Bruder → meinen Bruder, mit einem Bruder → mit meinem Bruder.</i></li></ol>
      <p>Careful: the ending depends on the <b>thing owned</b>, not on the owner. <i>Er besucht <b>seine</b> Mutter</i> (die Mutter → -e), <i>Sie besucht <b>ihren</b> Vater</i> (den Vater → -en).</p>`,
    steps: [
      "Owner → stem: mein-, dein-, sein-, ihr-, unser-, euer-, ihr-, Ihr-.",
      "Owned noun → gender and case (concept 15).",
      "Add the ein-ending: Nom m/n –, f/Pl -e; Akk m -en; Dat m/n -em, f -er, Pl -en (+ noun -n).",
      "<b>euer</b> loses its e when it gets an ending: eu<b>re</b> Wohnung, mit eu<b>ren</b> Freunden.",
    ],
    forms: tbl(["", "m: der Job", "n: das Studium", "f: die Schule", "Pl.: die Freunde"], [["Nominativ", "mein Job", "mein Studium", "meine Schule", "meine Freunde"], ["Akkusativ", "mein<b>en</b> Job", "mein Studium", "meine Schule", "meine Freunde"], ["Dativ", "mein<b>em</b> Job", "mein<b>em</b> Studium", "mein<b>er</b> Schule", "mein<b>en</b> Freunde<b>n</b>"]], "Same endings for dein, sein, ihr, unser, euer (eure), Ihr — and for kein"),
    examples: [
      ["Sie ist zufrieden mit <b>ihrem</b> Job.", "mit + Dativ, der Job → ihrem"],
      ["Nach <b>seinem</b> Praktikum hat er eine Stelle gefunden.", "nach + Dativ, das Praktikum → seinem"],
      ["Wie gefällt es dir in <b>deiner</b> Schule?", "in (wo?) + Dativ, die Schule → deiner"],
      ["Wir fahren mit <b>unseren</b> Kindern in den Urlaub.", "Dativ plural → unseren Kindern"],
      ["Ist das <b>eure</b> Wohnung?", "euer + e → eure"],
      ["Frau Klein, ist das <b>Ihr</b> Schlüssel?", "Sie (formal) → Ihr with capital I"],
    ],
    contrast: `<p><b>sein or ihr?</b> English his/her: <i>Tom und <b>seine</b> Schwester · Anna und <b>ihre</b> Schwester · Tom und Anna und <b>ihre</b> Eltern</i> (their). <b>ihr</b> (her/their) vs <b>Ihr</b> (your, formal) — only the capital letter differs in writing.</p>`,
    mistakes: [
      ["Ich wohne mit mein Bruder.", "Ich wohne mit <b>meinem</b> Bruder.", "mit + Dativ."],
      ["Er besucht ihre Mutter. (his mother)", "Er besucht <b>seine</b> Mutter.", "Owner is er → sein-."],
      ["Ist das euer Wohnung?", "Ist das <b>eure</b> Wohnung?", "die Wohnung → eure."],
      ["Ich rufe meinen Freundin an.", "Ich rufe <b>meine</b> Freundin an.", "die Freundin, Akk = Nom: meine."],
    ],
    tip: "Possessive = owner stem + ein-ending. If you know “einen, einem, einer”, you know “meinen, meinem, meiner”.",
    tryit: { task: "Write 3 sentences about your family or friends using a possessive in the Dativ (mit meinem…, bei meiner…, von meinen…).", model: ["Am Wochenende telefoniere ich mit meiner Mutter.", "Ich wohne bei meinem Onkel.", "Ich habe ein Geschenk von meinen Freunden bekommen."] },
    qs: [
      M("Ich wohne bei ___ Eltern. (mein)", ["meinen", "meine", "meiner"], "bei + Dativ plural."),
      M("Sie telefoniert mit ___ Bruder. (her)", ["ihrem", "ihren", "seinem"], "mit + Dativ, der Bruder; owner is she → ihr-."),
      M("Er besucht ___ Oma. (his)", ["seine", "ihre", "seinen"], "die Oma, Akk; owner er → sein-."),
      M("Habt ihr ___ Schlüssel? (your, ihr)", ["euren", "euer", "eueren"], "der Schlüssel Akk → euren."),
      M("Herr Meier, ist das ___ Tasche? (formal your)", ["Ihre", "ihre", "deine"], "Formal → Ihr- with capital I."),
      M("Paul und Lisa besuchen ___ Großeltern. (their)", ["ihre", "seine", "Ihre"], "their → ihr-."),
      F("Ich gehe mit ___ Hund spazieren. (mein)", "meinem", "mit + Dativ, der Hund."),
      F("Das ist ___ Wohnung. (unser)", "unsere", "die Wohnung, Nom."),
      F("Ich suche ___ Handy. (mein)", "mein", "das Handy, Akk = Nom → mein."),
      F("Wir sprechen mit ___ Lehrerin. (unser)", "unserer", "mit + Dativ, die Lehrerin → unserer."),
      F("Kennst du ___ Freund? (sein)", "seinen", "der Freund, Akk → seinen."),
      O("Put in order:", "Ich fahre mit meinen Freunden nach Berlin|Mit meinen Freunden fahre ich nach Berlin|Nach Berlin fahre ich mit meinen Freunden", "mit + Dativ plural.", true),
      SF("Translate: She is happy with her job.", "Sie ist zufrieden mit ihrem Job|Sie ist mit ihrem Job zufrieden", "mit + Dativ, der Job → ihrem."),
    ],
  });

  // ---------------- 17. Genitiv ----------------
  C({
    id: "c-genitiv", n: 17, area: "B", title: "Whose? The Genitiv", de: "Genitiv: Julias Bruder, des Mannes",
    summary: "Names + s (Julias Schwester), des/der in writing, and von + Dativ in speech.",
    ch: [1], notes: ["a2-genitive"], kb: "Kursbuch p. 17",
    idea: `<p>The Genitiv answers <b>Wessen?</b> (whose?). At A2 you need three things:</p>
      <ol><li><b>Names + s</b> (Kapitel 1): <i>Julia<b>s</b> Schwester, Lilly<b>s</b> Freunde</i>. No apostrophe — unlike English “Julia's”! If the name ends in -s, -ß, -x or -z, write only an apostrophe: <i>Jonas' Freundin, Max' Bruder</i>.</li>
      <li><b>With nouns</b> the Genitiv comes <b>after</b> the thing owned, with <b>des</b> (m/n) or <b>der</b> (f/Pl). Masculine and neuter nouns also get <b>-s</b> or <b>-es</b>: <i>das Auto <b>des</b> Mann<b>es</b>, der Name <b>der</b> Stadt</i>. This is used mainly in writing.</li>
      <li><b>In everyday speech</b> Germans often use <b>von + Dativ</b> instead: <i>das Auto <b>von dem</b> (vom) Mann</i>, <i>die Freundin <b>von</b> Jonas</i>.</li></ol>
      <p>A few prepositions take the Genitiv: <b>wegen</b> (because of), <b>trotz</b> (despite), <b>während</b> (during), <b>statt</b> (instead of): <i>Wegen <b>des</b> Regens bleiben wir zu Hause.</i></p>`,
    steps: [
      "Person's name? → name + s (or just ' after -s/-x/-z), before the noun: <i>Annas Auto</i>.",
      "Other noun? → noun + des/der/eines/meines … + owner (+ -s/-es for m/n): <i>das Haus meines Vaters</i>.",
      "Speaking? → von + Dativ is fine: <i>das Haus von meinem Vater</i>.",
    ],
    forms: tbl(["", "m", "n", "f", "Pl."], [["Genitiv", "des / eines / meines … + -(e)s", "des / eines / meines … + -(e)s", "der / einer / meiner", "der / – / meiner"]]) +
      tbl(["Example", "Meaning"], [["Julias Schwester", "Julia's sister"], ["Jonas' Freundin · Max' Bruder", "after -s / -x: apostrophe only"], ["der Sohn des Mann<b>es</b>", "one-syllable m/n noun → -es (often)"], ["das Auto meines Vater<b>s</b>", "longer m/n noun → -s"], ["die Farbe der Tasche", "feminine: der, no ending on the noun"]]),
    examples: [
      ["<b>Lisas</b> Bruder studiert in Wien.", "Lisa's brother studies in Vienna."],
      ["Das ist <b>Thomas'</b> Fahrrad.", "Name ending in -s → apostrophe."],
      ["Die Wohnung <b>meiner</b> Eltern ist groß.", "My parents' flat is big. (written style)"],
      ["Die Wohnung <b>von meinen</b> Eltern ist groß.", "Same meaning, spoken style."],
      ["<b>Wegen des</b> Staus bin ich zu spät.", "Because of the traffic jam I'm late."],
    ],
    mistakes: [
      ["Julia's Schwester", "<b>Julias</b> Schwester", "No apostrophe in German (except after -s/-x/-z)."],
      ["Maxs Bruder", "<b>Max'</b> Bruder", "Name ends in -x → apostrophe only."],
      ["das Auto des Mann", "das Auto des <b>Mannes</b>", "m/n nouns add -(e)s in the Genitiv."],
      ["der Name der Stadts", "der Name der <b>Stadt</b>", "Feminine nouns get no ending."],
    ],
    tip: "Names: <b>Annas</b> not Anna's. Nouns: <b>des … -s</b> or simply <b>von + Dativ</b> when you speak.",
    qs: [
      F("Das ist ___ Fahrrad. (Peter)", "Peters", "Name + s, no apostrophe."),
      F("Das ist ___ Tasche. (Klaus)", "Klaus'|Klaus’", "Name ends in -s → apostrophe."),
      M("Which is correct?", ["Annas Wohnung", "Anna's Wohnung", "Annas' Wohnung"], "No apostrophe."),
      M("Which is correct?", ["Felix' Bruder", "Felixs Bruder", "Felix's Bruder"], "-x → apostrophe only."),
      M("Das Auto ___ Vaters ist neu. (mein)", ["meines", "meinem", "meinen"], "Genitiv masculine → meines … -s."),
      M("Die Farbe ___ Jacke gefällt mir.", ["der", "des", "die"], "Genitiv feminine → der."),
      M("Spoken alternative to “das Haus meines Bruders”:", ["das Haus von meinem Bruder", "das Haus meinem Bruder", "das Haus von mein Bruder"], "von + Dativ."),
      M("___ des Regens bleiben wir zu Hause.", ["Wegen", "Mit", "Für"], "wegen + Genitiv = because of."),
      F("Das ist der Hund ___ Nachbarin. (my)", "meiner", "Genitiv feminine → meiner."),
      F("Der Name des ___ ist Max. (Hund)", "Hundes|Hunds", "m/n + -(e)s."),
      SF("Make it spoken style: die Freundin meines Bruders", "die Freundin von meinem Bruder", "von + Dativ."),
    ],
  });

  // ---------------- 18. Adjective endings after der/die/das ----------------
  C({
    id: "c-adj1", n: 18, area: "B", title: "Adjective endings after der, die, das", de: "Adjektivdeklination nach bestimmtem Artikel",
    summary: "der schwarze Rock, den schwarzen Rock — only -e or -en.",
    ch: [5], notes: ["a2-adjective"], kb: "Kursbuch p. 63",
    idea: `<p>When an adjective stands <b>before a noun</b>, it needs an <b>ending</b>: <i>der schwarz<b>e</b> Rock</i>. When it stands <b>after</b> the noun (with sein, werden, finden …), it has <b>no ending</b>: <i>Der Rock ist schwarz.</i></p>
      <p>After <b>der, die, das</b> (and dieser, welcher, jeder) the article already shows gender and case clearly. So the adjective only needs a “weak” ending — and there are just <b>two</b>: <b>-e</b> or <b>-en</b>.</p>
      <p><b>The rule:</b> <b>-e</b> in the five “basic” places — the Nominativ singular (all three genders) and the Akkusativ singular of neuter and feminine (where the article doesn't change). <b>Everywhere else -en.</b></p>`,
    steps: [
      "Is the adjective before the noun? If not → no ending.",
      "Find gender + case of the noun.",
      "Nominativ singular, or Akkusativ singular of das/die? → <b>-e</b>. Everything else (den, dem, der in Dativ, all plurals) → <b>-en</b>.",
    ],
    forms: tbl(["", "m", "n", "f", "Pl."], [["Nom", "der schwarz<b>e</b> Rock", "das weiß<b>e</b> T-Shirt", "die weiß<b>e</b> Bluse", "die bequem<b>en</b> Schuhe"], ["Akk", "den schwarz<b>en</b> Rock", "das weiß<b>e</b> T-Shirt", "die weiß<b>e</b> Bluse", "die bequem<b>en</b> Schuhe"], ["Dat", "dem schwarz<b>en</b> Rock", "dem weiß<b>en</b> T-Shirt", "der weiß<b>en</b> Bluse", "den bequem<b>en</b> Schuhen"]], "The Kursbuch example (Kapitel 5): five times -e, all the rest -en"),
    examples: [
      ["<b>Der</b> neu<b>e</b> Kollege ist sehr nett.", "Nom m → -e"],
      ["Ich nehme <b>den</b> blau<b>en</b> Pullover.", "Akk m (den) → -en"],
      ["Wie findest du <b>das</b> rot<b>e</b> Kleid?", "Akk n → -e"],
      ["Wir wohnen in <b>der</b> klein<b>en</b> Wohnung.", "Dat f → -en"],
      ["<b>Die</b> neu<b>en</b> Nachbarn sind laut.", "Plural → always -en"],
      ["<b>Welcher</b> Rock? — <b>Der</b> lang<b>e</b>.", "noun understood → still an ending"],
    ],
    contrast: `<p><i>Der Rock ist <b>schwarz</b>.</i> (no ending, after the noun) vs <i>der <b>schwarze</b> Rock</i> (ending, before the noun). Comparatives and superlatives take the same endings: <i>der größ<b>ere</b> Bruder, die schön<b>ste</b> Stadt</i>.</p>`,
    mistakes: [
      ["der schwarz Rock", "der schwarz<b>e</b> Rock", "Before a noun → ending."],
      ["Der Rock ist schwarze.", "Der Rock ist <b>schwarz</b>.", "After sein → no ending."],
      ["Ich kaufe den schwarze Rock.", "Ich kaufe den schwarz<b>en</b> Rock.", "den → -en."],
      ["die neue Schuhe", "die neu<b>en</b> Schuhe", "Plural → -en."],
    ],
    tip: "Picture a table with a big <b>-e</b> in the top-left five cells and <b>-en</b> everywhere else. After <b>den, dem</b> and any plural it's always -en.",
    tryit: { task: "You're in a clothes shop. Write 3 sentences comparing items with der/die/das + adjective (e.g. Ich nehme den blauen …).", model: ["Der rote Pullover ist zu teuer.", "Ich nehme lieber den blauen Pullover.", "Die schwarzen Schuhe passen gut zu der grauen Hose."] },
    qs: [
      F("Der neu___ Lehrer ist nett.", "e", "Nom m → -e."),
      F("Ich kaufe den grün___ Mantel.", "en", "den → -en."),
      F("Das klein___ Kind schläft.", "e", "Nom n → -e."),
      F("Ich sehe das klein___ Kind.", "e", "Akk n → -e."),
      F("Ich spreche mit dem klein___ Kind.", "en", "dem → -en."),
      F("Die alt___ Frau wohnt hier.", "e", "Nom f → -e."),
      F("Ich helfe der alt___ Frau.", "en", "Dat f → -en."),
      F("Die teur___ Schuhe gefallen mir.", "en", "Plural → -en (teuer loses an e: teuren)."),
      F("Wie findest du diese rot___ Jacke?", "e", "diese like die, Akk f → -e."),
      M("Which is correct?", ["Die Tasche ist schön.", "Die Tasche ist schöne.", "Die schön Tasche."], "After sein → no ending."),
      M("Mit ___ Zug fährst du? — Mit dem schnell___.", ["welchem · en", "welchen · e", "welcher · en"], "der Zug, Dat → welchem / dem schnellen."),
      M("After der/die/das the adjective ending is always …", ["-e or -en", "-er, -es or -e", "the same as the article"], "Only two endings after the definite article."),
      O("Put in order:", "Ich nehme den roten Pullover|Den roten Pullover nehme ich", "den → -en."),
      SF("Make one phrase: der Stuhl + bequem (Nominativ)", "der bequeme Stuhl", "Nom m → -e."),
    ],
  });

  // ---------------- 19. Adjective endings after ein/kein/mein ----------------
  C({
    id: "c-adj2", n: 19, area: "B", title: "Adjective endings after ein, kein, mein", de: "Adjektivdeklination nach unbestimmtem Artikel",
    summary: "ein schöner Abend, ein aktuelles Thema — the adjective shows the gender when ein can't.",
    ch: [6], notes: ["a2-adjective"], kb: "Kursbuch p. 73",
    idea: `<p>After <b>ein, kein</b> and the possessives (<b>mein, dein, sein …</b>) the endings are <b>almost the same</b> as after der/die/das (concept 18). There are only <b>three differences</b> — exactly where <i>ein</i> has <b>no ending</b> and so can't show the gender:</p>
      <ul><li>masculine Nominativ: <i>ein</i> → adjective takes <b>-er</b> (from <i>d<b>er</b></i>): <i>ein schön<b>er</b> Abend</i></li>
      <li>neuter Nominativ and Akkusativ: <i>ein</i> → adjective takes <b>-es</b> (from <i>d<b>as</b></i>): <i>ein aktuell<b>es</b> Thema</i></li></ul>
      <p>Everything else is like concept 18: feminine <b>-e</b> (Nom/Akk), and <b>-en</b> after einen, einem, einer and in the plural after keine/meine.</p>
      <p>Think of it like this: <b>someone</b> has to show the gender. If the article can't (ein), the adjective does it.</p>`,
    steps: [
      "Find gender + case.",
      "Does the article have an ending (einen, einem, einer, eine, meine …)? → use the concept 18 rule (-e / -en).",
      "Is the article just <b>ein / kein / mein</b> with no ending? → masculine Nom: <b>-er</b>; neuter Nom/Akk: <b>-es</b>.",
    ],
    forms: tbl(["", "m", "n", "f", "Pl. (keine / meine)"], [["Nom", "ein schön<b>er</b> Abend", "ein aktuell<b>es</b> Thema", "eine groß<b>e</b> Sängerin", "meine nett<b>en</b> Freunde"], ["Akk", "einen schön<b>en</b> Abend", "ein aktuell<b>es</b> Thema", "eine groß<b>e</b> Sängerin", "meine nett<b>en</b> Freunde"], ["Dat", "einem schön<b>en</b> Abend", "einem aktuell<b>en</b> Thema", "einer groß<b>en</b> Sängerin", "meinen nett<b>en</b> Freunden"]], "From Kapitel 6 (Kursbuch p. 73). ein has no plural — see concept 20 for plural without article."),
    examples: [
      ["Das ist <b>ein</b> gut<b>er</b> Film.", "Nom m, ein → -er"],
      ["Ich habe <b>ein</b> neu<b>es</b> Handy.", "Akk n, ein → -es"],
      ["Sie hat <b>einen</b> interessant<b>en</b> Job.", "einen → -en"],
      ["Er wohnt in <b>einer</b> klein<b>en</b> Stadt.", "einer → -en"],
      ["<b>Mein</b> neu<b>er</b> Chef ist streng.", "mein like ein → -er"],
      ["Wir haben <b>keine</b> groß<b>en</b> Probleme.", "Plural after keine → -en"],
    ],
    mistakes: [
      ["ein schöne Abend", "ein schön<b>er</b> Abend", "Nom m after ein → -er."],
      ["ein neue Handy", "ein neu<b>es</b> Handy", "Neuter after ein → -es."],
      ["einen guter Freund", "einen gut<b>en</b> Freund", "einen already shows it → -en."],
      ["meine neue Freunde", "meine neu<b>en</b> Freunde", "Plural after meine → -en."],
    ],
    tip: "<b>ein + -er</b> (der) · <b>ein + -es</b> (das). Everything else: same as after der/die/das.",
    tryit: { task: "Describe your flat or your town in 3 sentences with ein/kein/mein + adjective.", model: ["Ich wohne in einer kleinen Wohnung.", "Sie hat einen schönen Balkon und ein großes Wohnzimmer.", "Leider gibt es keinen ruhigen Park in der Nähe."] },
    qs: [
      F("Das ist ein gut___ Restaurant.", "es", "Nom n after ein → -es."),
      F("Er ist ein nett___ Mann.", "er", "Nom m after ein → -er."),
      F("Ich suche einen günstig___ Laptop.", "en", "einen → -en."),
      F("Sie hat eine schön___ Stimme.", "e", "f Nom/Akk → -e."),
      F("Wir wohnen in einem alt___ Haus.", "en", "einem → -en."),
      F("Mein klein___ Bruder ist 5.", "er", "mein (m Nom) like ein → -er."),
      F("Hast du kein warm___ Wasser?", "es", "Akk n after kein → -es."),
      F("Ich treffe meine best___ Freunde.", "en", "Plural after meine → -en."),
      F("Sie arbeitet bei einer groß___ Firma.", "en", "einer → -en."),
      M("Which is correct?", ["ein langer Tag", "ein lange Tag", "ein langen Tag"], "Nom m → -er."),
      M("Which is correct? Ich habe ___ Auto.", ["ein neues", "ein neue", "einen neuen"], "das Auto Akk → ein neues."),
      M("Which is correct? Das ist ___ Idee!", ["eine tolle", "ein toller", "eine tollen"], "die Idee → eine tolle."),
      O("Put in order:", "Das ist ein sehr interessantes Buch", "ein + neuter → -es.", true),
      SF("Make one phrase: ein + Kaffee + heiß (Nominativ)", "ein heißer Kaffee", "der Kaffee → ein heißer."),
    ],
  });

  // ---------------- 20. Adjective endings without article ----------------
  C({
    id: "c-adj3", n: 20, area: "B", title: "Adjective endings with no article", de: "Adjektivdeklination ohne Artikel",
    summary: "günstige Preise, mit warmer Milch — with no article the adjective takes the der-ending.",
    ch: [6], notes: ["a2-adjective"], kb: "Kursbuch p. 73 (Plural ohne Artikel)",
    idea: `<p>Sometimes there's <b>no article at all</b> — especially in the <b>plural</b> (<i>Ich mag frische Brötchen</i>), with things you can't count (<i>Ich trinke kalt<b>es</b> Wasser</i>), and in adverts or menus.</p>
      <p>Then the adjective has to do <b>all</b> the work and takes the ending the article <i>would</i> have had: <b>der → -er, das → -es, die → -e, den → -en, dem → -em</b>.</p>
      <p>The Kursbuch shows the most important one: plural without article → <b>-e</b> (Nom/Akk): <i>günstig<b>e</b> Preise</i>. In the Dativ plural → <b>-en</b>: <i>mit günstig<b>en</b> Preisen</i>.</p>`,
    steps: [
      "No article before the adjective? Imagine der/das/die in the right case.",
      "Copy the last letter(s) of that article: der → -er, das → -es, die → -e, den → -en, dem → -em.",
    ],
    forms: tbl(["", "m", "n", "f", "Pl."], [["Nom", "heiß<b>er</b> Tee", "kalt<b>es</b> Wasser", "frisch<b>e</b> Milch", "günstig<b>e</b> Preise"], ["Akk", "heiß<b>en</b> Tee", "kalt<b>es</b> Wasser", "frisch<b>e</b> Milch", "günstig<b>e</b> Preise"], ["Dat", "mit heiß<b>em</b> Tee", "mit kalt<b>em</b> Wasser", "mit frisch<b>er</b> Milch", "mit günstig<b>en</b> Preisen"]]),
    examples: [
      ["Hier gibt es <b>günstige</b> Preise und <b>nette</b> Leute.", "plural, no article → -e"],
      ["Ich trinke gern <b>kaltes</b> Wasser.", "das Wasser → -es"],
      ["Kaffee mit <b>warmer</b> Milch, bitte.", "mit + Dat f (der) → -er"],
      ["<b>Liebe</b> Anna, … / <b>Lieber</b> Tom, …", "letter greeting: die Anna → -e, der Tom → -er"],
      ["<b>Viele</b> Grüße! · <b>Herzlichen</b> Glückwunsch!", "fixed phrases (Glückwunsch: Akk m → -en)"],
    ],
    mistakes: [
      ["Lieber Anna,", "<b>Liebe</b> Anna,", "Anna is female → -e."],
      ["Ich esse gern frisch Brot.", "Ich esse gern frisch<b>es</b> Brot.", "das Brot → -es."],
      ["mit nette Kollegen", "mit nett<b>en</b> Kollegen", "Dativ plural → -en."],
    ],
    tip: "No article? The adjective <b>becomes</b> the article: d<b>er</b> → -er, d<b>as</b> → -es, d<b>ie</b> → -e, d<b>em</b> → -em.",
    qs: [
      F("___ Anna, vielen Dank für deine Mail! (lieb)", "Liebe", "Anna → die → -e."),
      F("___ Herr Meier, … (lieb)", "Lieber", "Herr → der → -er."),
      F("Ich trinke gern heiß___ Tee.", "en", "Akk m (den) → -en."),
      F("Wir haben frisch___ Brot.", "es", "das Brot → -es."),
      F("Hier gibt es billig___ Bücher.", "e", "Plural, no article → -e."),
      F("Kaffee mit kalt___ Milch? Nein danke.", "er", "mit + Dat f (der) → -er."),
      F("Er spricht mit nett___ Leuten.", "en", "Dativ plural → -en."),
      M("Which greeting is correct?", ["Viele Grüße", "Vieler Grüße", "Vielen Grüße"], "Plural Akk → -e."),
      M("Which is correct?", ["Ich mag scharfes Essen.", "Ich mag scharf Essen.", "Ich mag scharfen Essen."], "das Essen → -es."),
      M("Which is correct?", ["Herzlichen Glückwunsch!", "Herzlicher Glückwunsch!", "Herzliche Glückwunsch!"], "Fixed phrase: Akk m → -en."),
      SF("Write the greeting for a letter to your friend Lisa (lieb).", "Liebe Lisa", "Lisa → -e."),
    ],
  });

  // ---------------- 21. Comparison ----------------
  C({
    id: "c-vergleich", n: 21, area: "B", title: "Comparing: größer als, so groß wie", de: "Komparativ, Superlativ, als und wie",
    summary: "billig – billiger – am billigsten · größer als · genauso groß wie.",
    ch: [3], notes: ["a2-comparison"], kb: "Kursbuch p. 37",
    idea: `<p>To compare things, German adds endings to the adjective — like English “cheap → cheap<b>er</b> → the cheap<b>est</b>”. German <b>never</b> uses “more” (mehr) for this: <i>interessant<b>er</b></i>, not “mehr interessant”.</p>
      ${tbl(["Step", "Form", "Example"], [["Positiv (basic)", "adjective", "billig"], ["Komparativ (more)", "+ <b>er</b>", "billig<b>er</b>"], ["Superlativ (most)", "<b>am</b> + … + <b>sten</b>", "<b>am</b> billig<b>sten</b>"]])}
      <p><b>Comparing two things:</b></p>
      <ul><li>different → Komparativ + <b>als</b>: <i>Das Handy ist billig<b>er als</b> der Laptop.</i></li>
      <li>the same → <b>(genau)so</b> + adjective + <b>wie</b>: <i>Das Tablet ist <b>genauso teuer wie</b> das Handy.</i></li>
      <li>not the same → <b>nicht so</b> + adjective + <b>wie</b>: <i>Der Film ist <b>nicht so gut wie</b> das Buch.</i></li></ul>`,
    steps: [
      "Komparativ: add -er. Many short words with a, o, u get an umlaut: alt → <b>ä</b>lter, groß → gr<b>ö</b>ßer, jung → j<b>ü</b>nger, kurz → k<b>ü</b>rzer.",
      "Superlativ: am + adjective + sten. After -d, -t, -s, -ß, -z add an e: am ält<b>e</b>sten, am kürz<b>e</b>sten, am heiß<b>e</b>sten.",
      "Before a noun, both take adjective endings: <i>der billig<b>ere</b> Laptop, das billig<b>ste</b> Handy</i>.",
      "Learn the irregular ones (table).",
    ],
    forms: tbl(["Positiv", "Komparativ", "Superlativ"], [["gut", "besser", "am besten"], ["viel", "mehr", "am meisten"], ["gern", "lieber", "am liebsten"], ["hoch", "höher", "am höchsten"], ["nah", "näher", "am nächsten"], ["groß", "größer", "am größten"], ["teuer", "teurer", "am teuersten"], ["dunkel", "dunkler", "am dunkelsten"], ["alt / jung", "älter / jünger", "am ältesten / am jüngsten"], ["warm / kalt", "wärmer / kälter", "am wärmsten / am kältesten"]], "Irregular and umlaut forms from the Kursbuch (p. 37) and Anuj Sir's notes"),
    examples: [
      ["Mein Bruder ist <b>älter als</b> ich.", "My brother is older than me."],
      ["Ein E-Book ist <b>leichter als</b> ein Buch.", "An e-book is lighter than a book."],
      ["Ich finde Krimis <b>genauso spannend wie</b> Thriller.", "I find crime films just as exciting as thrillers."],
      ["Der Film war <b>nicht so gut wie</b> das Buch.", "The film wasn't as good as the book."],
      ["Ich trinke <b>lieber</b> Tee <b>als</b> Kaffee.", "I prefer tea to coffee. (gern → lieber)"],
      ["Am Wochenende schlafe ich <b>am liebsten</b> lange.", "At the weekend I like sleeping in most of all."],
      ["Das ist <b>das beste</b> Restaurant in der Stadt.", "superlative before a noun"],
    ],
    contrast: `<p><b>als vs wie:</b> different → <b>als</b> (größer <b>als</b>). Same → <b>wie</b> (so groß <b>wie</b>). Many Germans say “größer wie” in speech, but it's wrong in the exam.</p>
      <p><b>Ich mag … / Ich … gern / lieber / am liebsten:</b> <i>Ich spiele gern Tennis, lieber Fußball und am liebsten Basketball.</i></p>`,
    mistakes: [
      ["Er ist mehr groß als ich.", "Er ist <b>größer</b> als ich.", "Never mehr + adjective."],
      ["Sie ist älter wie ich.", "Sie ist älter <b>als</b> ich.", "Komparativ → als."],
      ["Das ist so teuer als …", "Das ist so teuer <b>wie</b> …", "so … wie."],
      ["am gutesten", "am <b>besten</b>", "gut is irregular."],
      ["Ich trinke gerner Tee.", "Ich trinke <b>lieber</b> Tee.", "gern → lieber → am liebsten."],
    ],
    tip: "<b>als</b> = different, <b>wie</b> = same. “Comp-<b>a</b>rative → <b>a</b>ls”.",
    tryit: { task: "Compare two cities, two phones or two films in 3 sentences: one with als, one with (genau)so … wie, one with a superlative.", model: ["Berlin ist größer als München.", "Aber München ist genauso schön wie Berlin.", "Am schönsten finde ich Hamburg."] },
    qs: [
      F("Der Zug ist schnell, aber das Flugzeug ist ___. (schnell)", "schneller", "+ er."),
      F("Mein Opa ist ___ als meine Oma. (alt)", "älter", "Umlaut + er."),
      F("Welches Handy ist am ___? (billig)", "billigsten", "am … sten."),
      F("Heute ist es ___ als gestern. (warm)", "wärmer", "Umlaut + er."),
      F("Am ___ trinke ich Tee. (gern)", "liebsten", "gern → am liebsten."),
      F("Das Hotel war ___ als im Prospekt. (gut)", "besser", "gut → besser."),
      F("Der Laptop ist ___ als das Tablet. (teuer)", "teurer", "teuer loses an e: teurer."),
      M("Mein Bruder ist größer ___ ich.", ["als", "wie", "dann"], "Komparativ → als."),
      M("Sie ist genauso alt ___ ich.", ["wie", "als", "so"], "so … wie."),
      M("“The film wasn't as good as the book.”", ["Der Film war nicht so gut wie das Buch.", "Der Film war nicht besser wie das Buch.", "Der Film war nicht so gut als das Buch."], "nicht so … wie."),
      M("Which is correct?", ["interessanter", "mehr interessant", "interessantiger"], "Always + er, never mehr."),
      M("Superlativ of kurz:", ["am kürzesten", "am kurzsten", "am kürzsten"], "-z → extra e + umlaut."),
      O("Put in order:", "Ich finde Krimis spannender als Komödien|Krimis finde ich spannender als Komödien", "Komparativ + als.", true),
      SF("Compare (alt): Anna ist 20. Ben ist 25. → Ben …", "Ben ist älter als Anna", "Umlaut + er + als."),
    ],
  });

  // ---------------- 22. Was für ein? Welcher? ----------------
  C({
    id: "c-wasfuer", n: 22, area: "B", title: "Was für ein …? and Welcher …?", de: "Interrogativartikel",
    summary: "Was für ein Film? (what kind) vs Welcher Film? (which one of these).",
    ch: [8], notes: [], kb: "Kursbuch p. 99 · Grammatikübersicht p. 157",
    idea: `<p>Two question words that go <b>with a noun</b>:</p>
      <ul><li><b>Was für ein …?</b> = <b>what kind of …?</b> You ask about the type. The answer usually uses <b>ein</b>: <i>Was für einen Film möchtest du sehen? — Eine romantische Komödie.</i></li>
      <li><b>Welcher …?</b> = <b>which …?</b> You choose from things you can see or know. The answer usually uses <b>der/die/das</b> or <b>dieser</b>: <i>Welchen Film sehen wir? — Den neuen von Wim Wenders.</i></li></ul>
      <p><b>The endings:</b> in <i>was für ein</i>, only <b>ein</b> changes, like a normal ein (was für ein<b>en</b>, was für ein<b>em</b>, was für ein<b>er</b>). The <b>für</b> does not decide the case! In the plural, <i>ein</i> disappears: <i>Was für Filme magst du?</i> <b>welcher</b> has the same endings as der/dieser (welch<b>en</b>, welch<b>em</b>, welch<b>e</b>).</p>`,
    steps: [
      "What kind? → was für ein-. Which one? → welch-.",
      "Find gender and case of the noun in the question (for the verb, not for “für”).",
      "Add the ending: was für ein/einen/einem/eine/einer · welcher/welchen/welchem/welche/welches.",
    ],
    forms: tbl(["", "m", "n", "f", "Pl."], [["Nom", "was für ein", "was für ein", "was für eine", "was für –"], ["Akk", "was für einen", "was für ein", "was für eine", "was für –"], ["Dat", "was für einem", "was für einem", "was für einer", "was für –"]], "From Kapitel 8 (Kursbuch p. 99)") +
      tbl(["", "m", "n", "f", "Pl."], [["Nom", "welcher", "welches", "welche", "welche"], ["Akk", "welchen", "welches", "welche", "welche"], ["Dat", "welchem", "welchem", "welcher", "welchen"]], "welcher — like der/dieser"),
    examples: [
      ["<b>Was für einen</b> Film siehst du gern? — Am liebsten <b>einen</b> Krimi.", "Akk m (sehen + Akk)"],
      ["<b>Was für eine</b> Ausbildung machst du?", "Akk f"],
      ["Mit <b>was für einem</b> Auto fährst du? — Mit einem Elektroauto.", "Dat n (mit)"],
      ["<b>Was für</b> Musik hörst du? · <b>Was für</b> Bücher liest du?", "no ein: uncountable / plural"],
      ["<b>Welche</b> Jacke nimmst du? — <b>Die</b> blaue.", "choose from what's there"],
      ["<b>Welches</b> Handy ist billiger?", "Nom n"],
    ],
    mistakes: [
      ["Was für ein Film siehst du?", "Was für <b>einen</b> Film siehst du?", "sehen + Akk → einen. für doesn't decide the case."],
      ["Was für einen Film ist das?", "Was für <b>ein</b> Film ist das?", "sein → Nominativ."],
      ["Was für ein Bücher liest du?", "Was für Bücher liest du?", "Plural: no ein."],
      ["Welche Buch?", "<b>Welches</b> Buch?", "das Buch → welches."],
    ],
    tip: "<b>Was für</b> = type (answer: <i>ein …</i>). <b>Welch-</b> = choice (answer: <i>der/die/das …</i>).",
    qs: [
      M("You want to know the type of music: ___ Musik hörst du?", ["Was für", "Welche", "Was für eine"], "Type, uncountable → was für (no ein)."),
      M("In a shop with two jackets: ___ Jacke gefällt dir besser?", ["Welche", "Was für eine", "Was für"], "Choice → welche."),
      M("Was für ___ Film siehst du gern?", ["einen", "ein", "einem"], "sehen + Akk m → einen."),
      M("Was für ___ Auto hast du?", ["ein", "einen", "eine"], "haben + Akk n → ein."),
      M("In was für ___ Firma arbeitest du?", ["einer", "eine", "einem"], "in (wo?) + Dat f → einer."),
      M("___ Bus fährt zum Bahnhof?", ["Welcher", "Welchen", "Was für einen"], "Nom m, choice → welcher."),
      F("Mit ___ Zug kommst du? (which)", "welchem", "mit + Dat m → welchem."),
      F("Was für ___ Wohnung sucht ihr? — Eine kleine.", "eine", "suchen + Akk f → eine."),
      F("Was für ___ Ausbildung macht er? — Eine zum Koch.", "eine", "Akk f → eine."),
      F("___ Buch liest du gerade? (which)", "Welches|welches", "das Buch → welches."),
      O("Put in order:", "Was für einen Job möchtest du später haben", "Was für einen + noun first.", true),
    ],
  });

  // ---------------- 23. Personal pronouns ----------------
  C({
    id: "c-pronomen", n: 23, area: "B", title: "Personal pronouns: ich, mich, mir", de: "Personalpronomen im Nominativ, Akkusativ, Dativ",
    summary: "er → ihn → ihm, sie → sie → ihr … the little words that replace nouns.",
    ch: [9], notes: ["a1-pronouns"], kb: "Grammatikübersicht p. 158",
    idea: `<p>Pronouns replace nouns so you don't repeat them: <i>Ich kenne <b>den Mann</b>. — Ich kenne <b>ihn</b>.</i> Like articles, they change with the <b>case</b> (concept 15): Nominativ for the subject, Akkusativ for the direct object, Dativ for the receiver and after Dativ prepositions/verbs.</p>
      <p>The pronoun must match the noun's <b>grammatical gender</b>, even for things: <i>der Tisch → <b>er</b></i>, <i>die Lampe → <b>sie</b></i>, <i>das Buch → <b>es</b></i>. <i>Wo ist der Schlüssel? — <b>Er</b> liegt auf dem Tisch.</i></p>`,
    steps: [
      "What does the pronoun replace? → its gender/number (er, es, sie, sie Pl.).",
      "What job does it do? → Nominativ / Akkusativ / Dativ.",
      "Pick the form from the table.",
    ],
    forms: tbl(["Nominativ", "Akkusativ", "Dativ"], [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er", "ihn", "ihm"], ["es", "es", "ihm"], ["sie (she)", "sie", "ihr"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie (they)", "sie", "ihnen"], ["Sie (formal)", "Sie", "Ihnen"]]),
    examples: [
      ["Wie findest du den Film? — Ich finde <b>ihn</b> super.", "den Film → ihn (Akk)"],
      ["Wo ist die Tasche? — <b>Sie</b> ist im Auto.", "die Tasche → sie"],
      ["Kannst du <b>mir</b> helfen? — Ja, ich helfe <b>dir</b>.", "helfen + Dativ"],
      ["Das Kleid gefällt <b>ihr</b> sehr gut.", "gefallen + Dativ: her"],
      ["Ich fahre mit <b>ihnen</b> in den Urlaub.", "mit + Dativ: them"],
      ["Wie geht es <b>Ihnen</b>? — Danke, gut. Und <b>Ihnen</b>?", "formal Dativ"],
    ],
    mistakes: [
      ["Der Film? Ich finde es gut.", "Der Film? Ich finde <b>ihn</b> gut.", "der Film → ihn."],
      ["Kannst du mich helfen?", "Kannst du <b>mir</b> helfen?", "helfen + Dativ."],
      ["Ich gebe ihn das Buch.", "Ich gebe <b>ihm</b> das Buch.", "Receiver → Dativ: ihm."],
      ["Wie geht es dich?", "Wie geht es <b>dir</b>?", "es geht + Dativ."],
    ],
    tip: "Akkusativ: only <b>er → ihn</b> looks new; the others repeat (mich/dich/es/sie/uns/euch). Dativ: <b>mir, dir, ihm, ihm, ihr, uns, euch, ihnen</b>.",
    qs: [
      F("Kennst du Herrn Weber? — Ja, ich kenne ___ gut.", "ihn", "Akk m → ihn."),
      F("Wo ist meine Brille? — ___ liegt auf dem Tisch.", "Sie|sie", "die Brille → sie."),
      F("Das ist mein Freund. Ich helfe ___ oft.", "ihm", "helfen + Dat → ihm."),
      F("Meine Schwester hat Geburtstag. Ich schenke ___ ein Buch.", "ihr", "Dat f → ihr."),
      F("Wir besuchen unsere Großeltern. Wir fahren mit ___ ans Meer.", "ihnen", "mit + Dat plural → ihnen."),
      F("Herr Klein, wie geht es ___?", "Ihnen", "Formal Dat → Ihnen."),
      M("Wie findest du das Hotel? — Ich finde ___ schön.", ["es", "ihn", "ihm"], "das Hotel → es."),
      M("Kannst du ___ morgen anrufen? (me)", ["mich", "mir", "ich"], "anrufen + Akk → mich."),
      M("Gefällt ___ die Wohnung? (you, du)", ["dir", "dich", "du"], "gefallen + Dat → dir."),
      M("Wir warten auf ___. (you, ihr)", ["euch", "ihr", "dich"], "auf + Akk; ihr → euch."),
      O("Put in order:", "Ich rufe dich morgen an|Morgen rufe ich dich an", "Pronoun right after the verb.", true),
      SF("Replace the noun with a pronoun: Ich sehe den Bus.", "Ich sehe ihn", "den Bus → ihn."),
    ],
  });

  // ---------------- 24. Indefinite pronouns ----------------
  C({
    id: "c-indefinit", n: 24, area: "B", title: "man, jemand, niemand, etwas, nichts, alles", de: "Indefinitpronomen",
    summary: "Words for people and things you don't name exactly.",
    ch: [12], notes: ["a2-indefinite"], kb: "Kursbuch p. 145",
    idea: `<p>Sometimes you don't know or don't want to say exactly <b>who</b> or <b>what</b>. German uses these words (Kapitel 12):</p>
      ${tbl(["For people", "Meaning", "For things", "Meaning"], [["<b>man</b>", "one, you, people (in general)", "<b>etwas</b> (spoken: <b>was</b>)", "something"], ["<b>jemand</b>", "someone, anyone", "<b>nichts</b>", "nothing"], ["<b>niemand</b>", "no one, nobody", "<b>alles</b>", "everything"]])}
      <p>All of them take the <b>er/es/sie</b> verb form (singular): <i>Man <b>spricht</b> hier Deutsch. Ist jemand <b>da</b>? Alles <b>ist</b> gut.</i></p>
      <p><b>man</b> is very common: it's how German says “you / people” in general rules: <i>Hier darf <b>man</b> nicht parken.</i> (You can't park here.) Don't confuse it with <i>der Mann</i> (the man).</p>
      <p><b>jemand / niemand</b> can take an ending in Akk/Dat, but you can also leave it out: <i>Hast du jemand(en) gesehen? Ich habe niemand(en) getroffen.</i></p>`,
    steps: [
      "Person, in general → man. Some person → jemand. No person → niemand.",
      "Thing: some → etwas, none → nichts, all → alles.",
      "Verb in the er/es/sie form.",
    ],
    forms: tbl(["", "man", "jemand", "niemand"], [["Nom", "man", "jemand", "niemand"], ["Akk", "einen", "jemand(en)", "niemand(en)"], ["Dat", "einem", "jemand(em)", "niemand(em)"]], "Akk/Dat endings are optional for jemand/niemand"),
    examples: [
      ["Kann <b>man</b> hier Tickets kaufen?", "Can you buy tickets here?"],
      ["Hallo, ist da <b>jemand</b>?", "Hello, is anyone there?"],
      ["Ich kenne hier <b>niemand(en)</b>.", "I don't know anyone here."],
      ["Möchtest du <b>etwas</b> trinken? — Nein danke, ich möchte <b>nichts</b>.", "something / nothing"],
      ["Hast du <b>alles</b>? — Ja, ich habe alles.", "everything"],
      ["Ist <b>was</b>? Hast du ein Problem?", "spoken: was = etwas (Kapitel 12, Gut gesagt)"],
    ],
    contrast: `<p><b>nichts vs nicht:</b> <i>nichts</i> = nothing (a thing): <i>Ich sehe <b>nichts</b>.</i> <i>nicht</i> = not (negates a verb/adjective): <i>Ich sehe das <b>nicht</b>.</i></p>
      <p><b>niemand</b> already means “not anyone” — don't add <i>nicht</i>: <i>Niemand kommt.</i> (not “Niemand kommt nicht”).</p>`,
    mistakes: [
      ["Hier kann Mann parken.", "Hier kann <b>man</b> parken.", "man (small, one n) = one / people."],
      ["Man sprechen hier Deutsch.", "Man <b>spricht</b> hier Deutsch.", "man → er/es/sie form."],
      ["Ich habe nicht gegessen. (I ate nothing)", "Ich habe <b>nichts</b> gegessen.", "nichts = nothing."],
      ["Niemand ist nicht da.", "Niemand ist da.", "No double negative."],
    ],
    tip: "<b>jemand</b> ↔ <b>niemand</b>, <b>etwas</b> ↔ <b>nichts</b>. All singular, all with the er-form.",
    qs: [
      F("Im Kino darf ___ nicht telefonieren. (one)", "man", "man = people in general."),
      F("Ist hier ___? Ich höre etwas. (someone)", "jemand", "Someone → jemand."),
      F("Ich habe Hunger. Hast du ___ zu essen? (something)", "etwas|was", "etwas = something."),
      F("Es ist dunkel. Ich kann ___ sehen. (nothing)", "nichts", "nothing → nichts."),
      F("Die Party war leer, ___ war da. (no one)", "niemand", "no one → niemand."),
      F("Hast du ___ für die Reise? — Ja, alles ist im Koffer. (everything)", "alles", "everything → alles."),
      M("Man ___ hier gut essen.", ["kann", "können", "kannst"], "man + er-form."),
      M("“Is everything OK?”", ["Ist alles in Ordnung?", "Ist etwas in Ordnung?", "Sind alle in Ordnung?"], "everything → alles (singular)."),
      M("“I don't know anyone here.”", ["Ich kenne hier niemanden.", "Ich kenne hier nicht niemanden.", "Ich kenne hier nichts."], "niemand already negates."),
      M("“Ist was?” means …", ["Is something wrong?", "What is it?", "Is it water?"], "was = etwas (spoken)."),
      SF("Say it in general with man: In Deutschland trennen die Leute den Müll.", "In Deutschland trennt man den Müll", "man + er-form."),
    ],
  });

  // ---------------- 25. Ordinal numbers and dates ----------------
  C({
    id: "c-ordinal", n: 25, area: "B", title: "Ordinal numbers and dates", de: "Ordinalzahlen und Datum",
    summary: "der erste, zweite, dritte … am 3. Mai · Heute ist der 3. Mai.",
    ch: [], notes: ["a2-ordinal"], kb: "Anuj Sir's A2 notes p. 14",
    idea: `<p>Ordinal numbers say the <b>position</b>: first, second, third … In German they're made from the normal number:</p>
      <ul><li>2nd–19th: number + <b>t</b> + ending: zwei → <b>zweit</b>e, zehn → <b>zehnt</b>e</li>
      <li>20th and up: number + <b>st</b> + ending: zwanzig → <b>zwanzigst</b>e, einunddreißig → <b>einunddreißigst</b>e</li>
      <li>Learn the four exceptions: <b>erst</b>- (1st), <b>dritt</b>- (3rd), <b>siebt</b>- (7th), <b>acht</b>- (8th — only one t).</li></ul>
      <p>They behave like <b>adjectives</b>, so they take adjective endings (concepts 18–19). For <b>dates</b> you only need two patterns:</p>
      <ul><li><b>Which date is it?</b> → <i>Heute ist <b>der</b> dritt<b>e</b> Mai.</i> (Nominativ → -e)</li>
      <li><b>On which date?</b> → <i><b>am</b> dritt<b>en</b> Mai</i> (am = an dem → -en). Also: <i>vom 1. <b>bis zum</b> 5. Mai</i>.</li></ul>
      <p>In writing, an ordinal is a number with a <b>full stop</b>: <i>der 3. Mai = der dritte Mai</i>, <i>am 24.12.</i></p>`,
    steps: [
      "Make the stem: number + t (2–19) or + st (20+); exceptions erst-, dritt-, siebt-, acht-.",
      "Add the ending: der …e (Nominativ), am …en (Dativ).",
    ],
    forms: tbl(["Number", "Ordinal", "Date"], [["1", "der erste", "am ersten Januar"], ["2", "der zweite", "am zweiten Februar"], ["3", "der dritte", "am dritten März"], ["4", "der vierte", "am vierten April"], ["7", "der siebte", "am siebten Juli"], ["8", "der achte", "am achten August"], ["11", "der elfte", "am elften November"], ["20", "der zwanzigste", "am zwanzigsten Mai"], ["31", "der einunddreißigste", "am einunddreißigsten Dezember"]]),
    examples: [
      ["Heute ist <b>der erste</b> Juni.", "Today is the 1st of June."],
      ["Ich habe <b>am zwölften</b> Oktober Geburtstag.", "My birthday is on the 12th of October."],
      ["Wann ist die Prüfung? — <b>Am 15.</b> (fünfzehnten) März.", "written with a full stop"],
      ["Wir haben <b>vom 1. bis zum 14.</b> August Urlaub.", "from … to …"],
      ["Das ist mein <b>zweiter</b> Deutschkurs.", "mein + Nom m → -er (concept 19)"],
    ],
    mistakes: [
      ["der dreite Mai", "der <b>dritte</b> Mai", "Exception: dritt-."],
      ["am zwanzigten Mai", "am <b>zwanzigsten</b> Mai", "20+ → -st-."],
      ["Ich habe am 5 Mai Geburtstag.", "… am <b>5.</b> Mai …", "Written ordinal needs a full stop."],
      ["der achtte", "der <b>achte</b>", "Only one t."],
    ],
    tip: "<b>Heute ist der …te</b> · <b>am …ten</b>. Exceptions: 1 erst-, 3 dritt-, 7 siebt-, 8 acht-.",
    qs: [
      F("Heute ist der ___ Mai. (1.)", "erste", "Exception erst- + e."),
      F("Ich habe am ___ Juni Geburtstag. (3.)", "dritten", "am → -en; dritt-."),
      F("Der ___ Tag war am schönsten. (7.)", "siebte", "siebt- + e."),
      F("Wir fahren am ___ Juli. (20.)", "zwanzigsten", "20+ → -st-; am → -en."),
      F("Heute ist der ___ Oktober. (11.)", "elfte", "elf + t + e."),
      M("“on the 8th of March”", ["am achten März", "am achtten März", "der achte März"], "acht- has only one t; am → -en."),
      M("Which is the 31st?", ["einunddreißigste", "einunddreißigte", "dreißigeinste"], "20+ → -st-."),
      M("How do you read “am 2. April”?", ["am zweiten April", "am zwei April", "am zweite April"], "am → -en."),
      SF("Answer in words: Wann hast du Geburtstag? (4. September)", "Am vierten September|Ich habe am vierten September Geburtstag", "am + -en."),
    ],
  });

  // ---------------- 26. n-Deklination ----------------
  C({
    id: "c-ndekl", n: 26, area: "B", title: "Masculine nouns that add -n", de: "n-Deklination",
    summary: "der Kollege → den Kollegen, der Student → dem Studenten, der Herr → Herrn Meier.",
    ch: [], notes: ["a2-ndekl"], kb: "Anuj Sir's typed notes p. 70–71",
    idea: `<p>A small group of <b>masculine</b> nouns adds <b>-n</b> or <b>-en</b> in <b>every case except the Nominativ</b>. It doesn't change the meaning — it's just their pattern.</p>
      <p>Which nouns? Mostly masculine <b>people and animals</b>:</p>
      <ul><li>ending in <b>-e</b>: der Junge, der Kollege, der Kunde, der Neffe, der Löwe, der Affe</li>
      <li>ending in <b>-ent, -ant, -ist, -oge, -at, -af</b>: der Student, der Präsident, der Elefant, der Journalist, der Polizist, der Biologe, der Soldat, der Fotograf</li>
      <li>some others: der <b>Mensch</b>, der <b>Herr</b> (→ Herr<b>n</b>), der <b>Nachbar</b>, der Bär</li></ul>
      <p>You use it every day in letters: <i>Sehr geehrte<b>r</b> Herr Meier</i> (Nom) but <i>Ich schreibe Herr<b>n</b> Meier</i> (Dat), and on envelopes: <i>An Herrn Meier</i>.</p>`,
    steps: [
      "Is the noun masculine and on the list (or does it end in -e / -ent / -ist …)?",
      "Nominativ → no change. Akkusativ, Dativ, Genitiv → add -n (if it ends in -e) or -en.",
    ],
    forms: tbl(["", "der Kollege", "der Student", "der Herr", "der Mensch"], [["Nom", "der Kollege", "der Student", "der Herr", "der Mensch"], ["Akk", "den Kollege<b>n</b>", "den Student<b>en</b>", "den Herr<b>n</b>", "den Mensch<b>en</b>"], ["Dat", "dem Kollege<b>n</b>", "dem Student<b>en</b>", "dem Herr<b>n</b>", "dem Mensch<b>en</b>"], ["Gen", "des Kollege<b>n</b>", "des Student<b>en</b>", "des Herr<b>n</b>", "des Mensch<b>en</b>"]]),
    examples: [
      ["Ich frage meinen <b>Kollegen</b>.", "Akk → -n"],
      ["Wir helfen dem <b>Nachbarn</b>.", "Dat → -n"],
      ["Kennst du den neuen <b>Studenten</b>?", "Akk → -en"],
      ["Ich habe mit <b>Herrn</b> Weber telefoniert.", "mit + Dat → Herrn"],
      ["Der <b>Kunde</b> ist König.", "Nom → no change"],
    ],
    mistakes: [
      ["Ich frage den Student.", "Ich frage den <b>Studenten</b>.", "Akk → -en."],
      ["mit Herr Weber", "mit <b>Herrn</b> Weber", "Dat → Herrn."],
      ["der Studenten ist nett", "der <b>Student</b> ist nett", "Nominativ has no -en."],
    ],
    tip: "Envelope and e-mail trick: <b>An Herrn …</b> / <b>Lieber Herr …</b>. Only the Nominativ is without -n.",
    qs: [
      F("Ich kenne den ___. (Junge)", "Jungen", "Akk → -n."),
      F("Wir sprechen mit dem ___. (Kunde)", "Kunden", "Dat → -n."),
      F("Ich habe ___ Meier eine E-Mail geschrieben. (Herr)", "Herrn", "Dat → Herrn."),
      F("Der Lehrer hilft dem ___. (Student)", "Studenten", "Dat → -en."),
      F("Die Polizei sucht den ___. (Fotograf)", "Fotografen", "Akk → -en."),
      F("Ich besuche meinen ___. (Nachbar)", "Nachbarn", "Akk → -n."),
      M("Which noun follows the n-Deklination?", ["der Kollege", "der Lehrer", "der Freund"], "-e for a male person."),
      M("Which is correct?", ["Der Student wohnt in Berlin.", "Der Studenten wohnt in Berlin.", "Den Student wohnt in Berlin."], "Nominativ: no -en."),
      M("Envelope:", ["An Herrn Klein", "An Herr Klein", "An Herren Klein"], "Akk → Herrn."),
    ],
  });

  // ---------------- 27. Word building ----------------
  C({
    id: "c-wortbildung", n: 27, area: "B", title: "Building words: gender clues and new nouns", de: "Wortbildung",
    summary: "-ung, -heit, -keit → die · -chen → das · compound nouns take the last word's gender · verbs → nouns.",
    ch: [9, 10], notes: ["a1-gender"], kb: "Kursbuch p. 117 (-chen) · Plattform 3 (Nomen zu Verben)",
    idea: `<p>German builds lots of words from other words. Knowing a few patterns helps you <b>guess the gender</b> and <b>understand new words</b> (the Kapitel 9 reading strategy: split long words into parts).</p>
      <p><b>1. Endings that tell you the gender</b> (very reliable):</p>
      ${tbl(["Ending", "Gender", "Examples"], [["-ung, -heit, -keit, -ion, -schaft, -tät, -ei", "<b>die</b>", "die Wohnung, die Gesundheit, die Möglichkeit, die Information, die Freundschaft, die Universität, die Bäckerei"], ["-chen, -lein (small)", "<b>das</b>", "das Kätzchen (die Katze), das Häuschen (das Haus), das Mädchen"], ["-ment, -um", "das (mostly)", "das Dokument, das Museum, das Studium"], ["-er (person who does)", "der", "der Lehrer, der Fahrer, der Spieler"], ["-in (female person)", "die", "die Lehrerin, die Fahrerin"]])}
      <p><b>2. Compound nouns</b> (Komposita): two or more nouns joined together. The <b>last</b> word gives the meaning and the <b>gender</b>: <i>das Haus + die Tür = <b>die</b> Haustür</i>; <i>das Eis + die Höhle = <b>die</b> Eishöhle</i>; <i>der Park + das Haus = <b>das</b> Parkhaus</i>.</p>
      <p><b>3. Nouns from verbs:</b> <i>wohnen → die Wohn<b>ung</b>, üben → die Üb<b>ung</b>, übersetzen → die Übersetz<b>ung</b>, kommunizieren → die Kommunikat<b>ion</b>, spielen → der Spiel<b>er</b>, fahren → die Fahr<b>t</b>.</i> Word families help: wandern → die Wanderung → der Wanderweg.</p>`,
    steps: [
      "New noun? Look at the ending first: -ung/-heit/-keit/-ion → die; -chen → das.",
      "Long noun? Split it from the right: Kinder|garten → the main word is Garten → der Kindergarten.",
      "Know the verb? Look for its noun: -ung (die), -er (der, a person), -in (die, a woman).",
    ],
    examples: [
      ["die Zeitung, die Rechnung, die Meinung", "-ung → die"],
      ["das Brötchen, das Kätzchen, das Mäuschen", "-chen → das (often with umlaut)"],
      ["der Bahnhof (die Bahn + der Hof)", "last word → der"],
      ["die Krankheit (krank), die Freundlichkeit (freundlich)", "adjective + heit/keit → die"],
      ["erfahren → die Erfahrung · bestellen → die Bestellung", "verb → -ung"],
    ],
    mistakes: [
      ["der Wohnung", "<b>die</b> Wohnung", "-ung is always feminine."],
      ["die Mädchen (one girl)", "<b>das</b> Mädchen", "-chen is always neuter."],
      ["das Haustür", "<b>die</b> Haustür", "Compound → gender of the last word (die Tür)."],
    ],
    tip: "<b>-ung, -heit, -keit</b> = die (100%). <b>-chen</b> = das (100%). Compound = <b>last word</b> decides.",
    qs: [
      M("___ Übung", ["die", "der", "das"], "-ung → die."),
      M("___ Brötchen", ["das", "der", "die"], "-chen → das."),
      M("___ Freiheit", ["die", "das", "der"], "-heit → die."),
      M("___ Kindergarten (das Kind + der Garten)", ["der", "das", "die"], "Last word: der Garten."),
      M("___ Kaffeetasse (der Kaffee + die Tasse)", ["die", "der", "das"], "Last word: die Tasse."),
      M("___ Information", ["die", "das", "der"], "-ion → die."),
      M("___ Fahrer", ["der", "die", "das"], "-er person → der."),
      M("Noun from “wohnen”:", ["die Wohnung", "das Wohnen", "der Wohner"], "wohnen → die Wohnung (flat)."),
      M("Noun from “übersetzen” (to translate):", ["die Übersetzung", "der Übersatz", "das Übersetzen"], "-ung."),
      M("die Katze → small cat:", ["das Kätzchen", "die Kätzchen", "der Katzchen"], "-chen → das, often umlaut."),
      F("Noun from “erfahren” (to experience): die ___", "Erfahrung", "-ung."),
      F("Female form of der Lehrer: die ___", "Lehrerin", "-in."),
    ],
  });

  // ================= C. PREPOSITIONS =================

  // ---------------- 28. Prepositions with Akkusativ ----------------
  C({
    id: "c-prepakk", n: 28, area: "C", title: "Prepositions with the Akkusativ", de: "Präpositionen mit Akkusativ: durch, für, gegen, ohne, um",
    summary: "durch, für, gegen, ohne, um (+ bis) always take the Akkusativ.",
    ch: [5, 7], notes: ["a1-prepositions"], kb: "Kursbuch p. 63, 89 · Grammatikübersicht p. 159",
    idea: `<p>A preposition is a little word that links a noun to the sentence: <i>for</i> you, <i>through</i> the park, <i>without</i> money. In German every preposition decides the <b>case</b> of the noun after it. These five <b>always</b> take the <b>Akkusativ</b>:</p>
      ${tbl(["Preposition", "Meaning", "Example"], [["<b>durch</b>", "through", "Wir gehen <b>durch den</b> Park."], ["<b>für</b>", "for", "Das Geschenk ist <b>für meinen</b> Vater."], ["<b>gegen</b>", "against; around (time)", "Ich bin <b>gegen den</b> Plan. · gegen 8 Uhr"], ["<b>ohne</b>", "without", "<b>Ohne Ihren</b> Pass können Sie nicht reisen."], ["<b>um</b>", "around; at (clock time)", "Wir laufen <b>um den</b> See. · um 8 Uhr"]])}
      <p>Remember that only the <b>masculine</b> changes in the Akkusativ (der → den, ein → einen, mein → meinen). Pronouns: mich, dich, ihn, es, sie, uns, euch, sie/Sie.</p>`,
    steps: [
      "See durch, für, gegen, ohne or um? → Akkusativ, no thinking needed.",
      "Masculine noun? → den / einen / meinen … Other genders don't change.",
    ],
    examples: [
      ["Ich gehe jeden Tag <b>durch den</b> Park zur Arbeit.", "through the park"],
      ["Vielen Dank <b>für die</b> Einladung!", "thanks for the invitation"],
      ["Ich trinke Kaffee <b>ohne</b> Zucker.", "without sugar"],
      ["Das ist <b>für dich</b>!", "pronoun: dich"],
      ["Wir treffen uns <b>um</b> 7 Uhr.", "clock time"],
      ["Bist du <b>für</b> oder <b>gegen</b> das Projekt?", "for or against"],
    ],
    mistakes: [
      ["für mein Bruder", "für <b>meinen</b> Bruder", "für + Akk, masculine → meinen."],
      ["ohne dem Pass", "ohne <b>den</b> Pass", "ohne + Akk."],
      ["Das ist für mir.", "Das ist für <b>mich</b>.", "für + Akk → mich."],
    ],
    tip: "Learn them as one word: <b>DOGFU</b> — <b>D</b>urch, <b>O</b>hne, <b>G</b>egen, <b>F</b>ür, <b>U</b>m.",
    qs: [
      F("Das Geschenk ist für ___ Mutter. (mein)", "meine", "für + Akk; die Mutter → meine."),
      F("Das Geschenk ist für ___ Vater. (mein)", "meinen", "für + Akk; der Vater → meinen."),
      F("Wir fahren durch ___ Tunnel. (der)", "den", "durch + Akk."),
      F("Ich gehe nicht ohne ___ Handy aus dem Haus. (mein)", "mein", "das Handy → mein."),
      F("Ist der Brief für ___? (ich)", "mich", "für + Akk → mich."),
      M("Er läuft ___ den See.", ["um", "mit", "bei"], "um + Akk = around."),
      M("Ich habe nichts ___ dich.", ["gegen", "mit", "von"], "gegen + Akk = against."),
      M("Which takes the Akkusativ?", ["ohne", "mit", "bei"], "ohne → Akk; mit and bei → Dat."),
      M("Vielen Dank für ___ Hilfe!", ["deine", "deiner", "deinem"], "für + Akk; die Hilfe → deine."),
      O("Put in order:", "Wir gehen durch den Park nach Hause|Durch den Park gehen wir nach Hause", "durch + Akk.", true),
    ],
  });

  // ---------------- 29. Prepositions with Dativ ----------------
  C({
    id: "c-prepdat", n: 29, area: "C", title: "Prepositions with the Dativ (and going places)", de: "Präpositionen mit Dativ · nach, zu, in",
    summary: "aus, bei, mit, nach, seit, von, zu, gegenüber, an … vorbei, bis zu — and when to say nach, zu or in.",
    ch: [5, 7], notes: ["a1-prepositions"], kb: "Kursbuch p. 63, 89 · Grammatikübersicht p. 159–160",
    idea: `<p>These prepositions <b>always</b> take the <b>Dativ</b>:</p>
      ${tbl(["Preposition", "Meaning", "Example"], [["<b>aus</b>", "from (origin), out of", "Ich komme <b>aus der</b> Türkei. · aus dem Haus"], ["<b>bei</b>", "at (someone's place / a company), near", "Ich wohne <b>bei meinen</b> Eltern. · bei Siemens"], ["<b>mit</b>", "with; by (transport)", "<b>mit dem</b> Bus · mit meiner Freundin"], ["<b>nach</b>", "to (cities, countries without article); after", "nach Berlin · nach Hause · <b>nach dem</b> Essen"], ["<b>seit</b>", "since, for (until now)", "<b>seit einem</b> Jahr"], ["<b>von</b>", "from; of; by", "ein Brief <b>von meiner</b> Oma · von 9 bis 5"], ["<b>zu</b>", "to (people, places, events)", "<b>zum</b> Arzt · <b>zur</b> Arbeit · zu Hause"], ["<b>gegenüber (von)</b>", "opposite", "<b>gegenüber vom</b> Park"], ["<b>an … vorbei</b>", "past", "Sie geht <b>am</b> Kaufhaus <b>vorbei</b>."], ["<b>bis zu</b>", "as far as, up to", "<b>bis zum</b> Bahnhof"]])}
      <p>Short forms you'll use all the time: <b>zu dem → zum</b>, <b>zu der → zur</b>, <b>bei dem → beim</b>, <b>von dem → vom</b>.</p>
      <p><b>Going somewhere — nach, zu or in?</b></p>
      ${tbl(["Where to?", "Use", "Example"], [["city, country without article, home", "<b>nach</b>", "nach Wien, nach Spanien, <b>nach Hause</b>"], ["a person, a doctor, a shop/office, an event", "<b>zu</b> (+ Dat)", "zu meiner Freundin, zum Arzt, zur Bank, zum Konzert"], ["inside a building / country with article", "<b>in</b> (+ Akk)", "ins Kino, in die Schule, in die Schweiz"]])}
      <p>And <b>being</b> at home is <b>zu Hause</b> (no movement) — going home is <b>nach Hause</b>.</p>`,
    steps: [
      "See aus, bei, mit, nach, seit, von, zu, gegenüber? → Dativ (dem, dem, der, den + -n).",
      "Use the short forms zum, zur, beim, vom.",
      "Going somewhere: city/country → nach; person/doctor/office → zu; into a building → in + Akk.",
    ],
    forms: tbl(["", "m", "n", "f", "Pl."], [["Dativ", "dem / einem / meinem", "dem / einem / meinem", "der / einer / meiner", "den / – / meinen + -n"]]),
    examples: [
      ["Ich fahre <b>mit dem</b> Fahrrad <b>zur</b> Arbeit.", "by bike to work"],
      ["<b>Nach dem</b> Kurs gehen wir <b>zu</b> Anna.", "after the course we go to Anna's"],
      ["Ich lerne <b>seit</b> drei Monaten Deutsch.", "seit + present tense = for (still true)"],
      ["Gehen Sie hier geradeaus <b>bis zur</b> Ampel.", "as far as the traffic lights"],
      ["Die Apotheke ist <b>gegenüber vom</b> Bahnhof.", "opposite the station"],
      ["Er ist heute <b>zu Hause</b>. Er geht jetzt <b>nach Hause</b>.", "at home / (going) home"],
    ],
    contrast: `<p><b>seit</b> + present tense: <i>Ich wohne <b>seit</b> 2020 hier</i> = I <b>have lived</b> here since 2020 (and still do). English uses “have been”, German the present!</p>
      <p><b>von vs aus:</b> <i>Ich komme <b>aus</b> Indien</i> (origin) · <i>Ich komme gerade <b>vom</b> Arzt</i> (coming back from a place/person).</p>`,
    mistakes: [
      ["mit den Bus", "mit <b>dem</b> Bus", "mit + Dativ."],
      ["Ich gehe zu Hause.", "Ich gehe <b>nach Hause</b>.", "Movement home → nach Hause."],
      ["Ich fahre zu Berlin.", "Ich fahre <b>nach</b> Berlin.", "Cities → nach."],
      ["Ich gehe nach dem Arzt.", "Ich gehe <b>zum</b> Arzt.", "People/doctors → zu."],
      ["Ich habe seit 2 Jahren hier gewohnt. (and I still live here)", "Ich <b>wohne</b> seit 2 Jahren hier.", "Still true → present tense."],
    ],
    tip: "Dativ prepositions: <b>aus, bei, mit, nach, seit, von, zu</b> — sing them to the tune of the “Blue Danube”, as many German learners do! Plus gegenüber.",
    tryit: { task: "Describe your way to work or school in 3 sentences: transport (mit), places you pass (an … vorbei, durch, bis zu) and where you arrive (zu/nach/in).", model: ["Ich fahre mit dem Bus zur Arbeit.", "Der Bus fährt am Bahnhof vorbei und durch die Altstadt.", "Dann gehe ich zu Fuß bis zum Büro."] },
    qs: [
      F("Ich fahre mit ___ U-Bahn. (die)", "der", "mit + Dat f → der."),
      F("Wir wohnen bei ___ Eltern. (mein)", "meinen", "bei + Dat plural."),
      F("Ich gehe heute ___ Arzt. (zu + dem)", "zum", "zu dem → zum."),
      F("Sie geht ___ Arbeit. (zu + der)", "zur", "zu der → zur."),
      F("Er kommt ___ Türkei. (aus + die → Dativ)", "aus der", "aus + Dat f."),
      F("Ich lerne seit ___ Jahr Deutsch. (ein)", "einem", "seit + Dat n."),
      M("“I'm going home.”", ["Ich gehe nach Hause.", "Ich gehe zu Hause.", "Ich gehe zum Hause."], "Movement → nach Hause."),
      M("“I'm at home.”", ["Ich bin zu Hause.", "Ich bin nach Hause.", "Ich bin im Hause."], "Location → zu Hause."),
      M("Ich fliege nächste Woche ___ Spanien.", ["nach", "zu", "in"], "Country without article → nach."),
      M("Ich fahre morgen ___ meiner Schwester.", ["zu", "nach", "bei"], "Person → zu."),
      M("Die Post ist ___ Bahnhof. (opposite)", ["gegenüber vom", "gegenüber den", "gegenüber zum"], "gegenüber von + Dat → vom."),
      M("“I've lived in Berlin for two years (and still do).”", ["Ich wohne seit zwei Jahren in Berlin.", "Ich habe seit zwei Jahren in Berlin gewohnt.", "Ich wohne vor zwei Jahren in Berlin."], "seit + present."),
      M("Gehen Sie ___ Kirche vorbei.", ["an der", "an die", "bei der"], "an … vorbei + Dat."),
      O("Put in order:", "Ich fahre jeden Tag mit dem Fahrrad zur Arbeit|Jeden Tag fahre ich mit dem Fahrrad zur Arbeit|Mit dem Fahrrad fahre ich jeden Tag zur Arbeit", "Time – manner – place.", true),
      SF("Say where you're going: der Bäcker", "Ich gehe zum Bäcker", "Shop/person → zu + dem = zum."),
    ],
  });

  // ---------------- 30. Two-way prepositions ----------------
  C({
    id: "c-wechselprep", n: 30, area: "C", title: "Two-way prepositions: Wo? or Wohin?", de: "Wechselpräpositionen",
    summary: "an, auf, hinter, in, neben, über, unter, vor, zwischen: Wo? → Dativ, Wohin? → Akkusativ.",
    ch: [10], notes: ["a2-wechsel"], kb: "Kursbuch p. 125 · Grammatikübersicht p. 160",
    idea: `<p>Nine prepositions describe <b>place</b> and can take <b>either</b> case. The question decides:</p>
      <ul><li><b>Wo?</b> (where is it? — a position, no change of place) → <b>Dativ</b>: <i>Die Katze liegt <b>unter dem</b> Tisch.</i></li>
      <li><b>Wohin?</b> (where to? — movement to a new place) → <b>Akkusativ</b>: <i>Die Katze läuft <b>unter den</b> Tisch.</i></li></ul>
      ${tbl(["Preposition", "Meaning"], [["an", "at, on (a vertical surface: wall, door; edge: am Fenster, an der See)"], ["auf", "on (top of a horizontal surface)"], ["hinter", "behind"], ["in", "in, into"], ["neben", "next to"], ["über", "over, above"], ["unter", "under, below"], ["vor", "in front of"], ["zwischen", "between"]])}
      <p>Short forms: <b>in dem → im, in das → ins, an dem → am, an das → ans</b>.</p>
      <p>Movement <i>inside</i> one place still counts as Wo? → Dativ: <i>Wir laufen <b>im</b> Park.</i> (we're running around in the park), but <i>Wir laufen <b>in den</b> Park</i> (we run into the park).</p>`,
    steps: [
      "Ask: does something move to a new place? Yes → Wohin? → Akkusativ. No → Wo? → Dativ.",
      "The verb often tells you: stellen, legen, hängen (Akk), gehen, fahren, kommen, bringen → usually Wohin?; stehen, liegen, sitzen, sein, wohnen, arbeiten → Wo?",
      "Use the short forms im/ins/am/ans.",
    ],
    forms: tbl(["", "m", "n", "f", "Pl."], [["Wo? (Dativ)", "auf dem Tisch", "im (in dem) Regal", "an der Wand", "zwischen den Stühlen"], ["Wohin? (Akkusativ)", "auf den Tisch", "ins (in das) Regal", "an die Wand", "zwischen die Stühle"]]),
    examples: [
      ["Wo ist der Müll? — Er steht <b>neben der</b> Garage.", "Wo? → Dativ"],
      ["Wohin bringst du den Müll? — <b>Neben die</b> Garage.", "Wohin? → Akkusativ"],
      ["Ich gehe heute Abend <b>ins</b> Kino. Wir treffen uns <b>im</b> Kino.", "ins (Akk) vs im (Dat)"],
      ["Das Bild hängt <b>über dem</b> Sofa.", "position"],
      ["Wir fahren am Wochenende <b>an den</b> See / <b>ans</b> Meer.", "to the lake / seaside"],
      ["Er sitzt <b>zwischen</b> seinem Vater und seiner Mutter.", "Dativ for both nouns"],
    ],
    contrast: `<p>Don't mix up the two-way <b>in</b> with <b>nach</b>/<b>zu</b> (concept 29): <i>in die Stadt, in den Park</i> (into an area/building) but <i>nach Hamburg</i> (city name) and <i>zum Bahnhof</i>.</p>`,
    mistakes: [
      ["Ich gehe in dem Supermarkt.", "Ich gehe <b>in den</b> Supermarkt.", "Movement → Akk."],
      ["Das Buch liegt auf den Tisch.", "Das Buch liegt auf <b>dem</b> Tisch.", "liegen = position → Dat."],
      ["Ich hänge das Bild an der Wand.", "Ich hänge das Bild an <b>die</b> Wand.", "hängen (put) = movement → Akk."],
      ["Er ist ins Büro.", "Er ist <b>im</b> Büro.", "sein = position → Dat."],
    ],
    tip: "<b>Wohin?</b> → movement → <b>Akkusativ</b>. <b>Wo?</b> → position → <b>Dativ</b>. Not sure? Try asking the question with “hin” (Wohin?) — if it fits, use the Akkusativ.",
    tryit: { task: "Describe your living room in 3 sentences (where things are) and then say where you put 2 things when you tidy up.", model: ["Das Sofa steht vor dem Fenster.", "Über dem Sofa hängt ein großes Bild.", "Zwischen dem Sofa und dem Schrank steht eine Lampe.", "Ich lege die Bücher ins Regal und stelle die Tassen in den Schrank."] },
    qs: [
      F("Die Katze schläft auf ___ Sofa. (das)", "dem", "Wo? → Dat."),
      F("Die Katze springt auf ___ Sofa. (das)", "das", "Wohin? → Akk."),
      F("Ich gehe ___ Supermarkt. (in + der)", "in den", "Movement → in + Akk m."),
      F("Ich bin gerade ___ Supermarkt. (in + dem)", "im", "Position → in dem = im."),
      F("Das Auto steht vor ___ Haus. (das)", "dem", "Wo? → Dat."),
      F("Wir fahren im Sommer ___ Meer. (an + das)", "ans", "Wohin? → an das = ans."),
      F("Die Lampe hängt über ___ Tisch. (der)", "dem", "Position → Dat."),
      M("Wohin legst du die Zeitung?", ["Auf den Tisch.", "Auf dem Tisch.", "Auf der Tisch."], "Wohin → Akk."),
      M("Wo ist mein Handy?", ["In der Tasche.", "In die Tasche.", "In den Tasche."], "Wo → Dat f."),
      M("Ich stelle die Blumen ___ Fenster.", ["ans", "am", "an dem"], "stellen = movement → an das = ans."),
      M("Er sitzt ___ den Kindern.", ["zwischen", "zwischen die", "zwischen der"], "Position → Dat plural: zwischen den Kindern."),
      M("Wir joggen jeden Morgen ___ Park.", ["im", "in den", "ins"], "Movement inside one place → Dat."),
      O("Put in order:", "Ich hänge das Poster an die Wand|Das Poster hänge ich an die Wand|An die Wand hänge ich das Poster", "Movement → Akk.", true),
      SF("Answer: Wo ist das Handy? (auf / der Tisch)", "Es liegt auf dem Tisch|Das Handy liegt auf dem Tisch|Es ist auf dem Tisch|Das Handy ist auf dem Tisch|Auf dem Tisch", "Wo? → auf + Dativ: auf dem Tisch."),
    ],
  });

  // ---------------- 31. Time prepositions ----------------
  C({
    id: "c-prepzeit", n: 31, area: "C", title: "Time: am, um, im, seit, vor, nach, ab", de: "Temporale Präpositionen",
    summary: "um 8 Uhr · am Montag · im Mai · seit zwei Jahren · vor einer Woche · nach dem Essen · ab morgen.",
    ch: [], notes: ["a1-numbers", "a1-prepositions"], kb: "Grammatikübersicht p. 159 (Zeitangaben)",
    idea: `<p>Each kind of time has its own preposition. Learn them as a set:</p>
      ${tbl(["Preposition", "Used for", "Example"], [["<b>um</b>", "clock times", "um 8 Uhr, um halb neun"], ["<b>am</b> (an dem)", "days, parts of the day, dates, the weekend", "am Montag, am Abend, am 3. Mai, am Wochenende"], ["<b>im</b> (in dem)", "months, seasons", "im Mai, im Sommer"], ["<b>in</b> + Dat", "a time from now (future); also night", "in einer Woche = one week from now · in der Nacht"], ["<b>vor</b> + Dat", "ago; before", "vor zwei Jahren = two years ago · vor dem Essen"], ["<b>nach</b> + Dat", "after", "nach dem Kurs, nach der Arbeit"], ["<b>seit</b> + Dat", "since / for (still true — present tense!)", "seit 2019, seit drei Monaten"], ["<b>ab</b>", "from … on (starting point)", "ab Montag, ab 9 Uhr, ab morgen"], ["<b>von … bis</b>", "from … to / until", "von 9 bis 17 Uhr, von Montag bis Freitag"], ["<b>bis</b>", "until, by", "bis morgen, bis Freitag"], ["<b>gegen</b>", "around (approximate clock time)", "gegen 8 Uhr"]])}
      <p>Years: either no preposition (<i>Ich bin 2019 nach Deutschland gekommen</i>) or <i>im Jahr 2019</i> — <b>never</b> “in 2019”.</p>
      <p>Time words without a preposition (Akkusativ): <i>jeden Tag, nächste Woche, letztes Jahr, diesen Sommer</i>.</p>`,
    steps: [
      "Clock → um. Day/date/part of day → am. Month/season → im.",
      "Ago → vor (+ Dat). From now → in (+ Dat). Since/for until now → seit (+ present tense).",
      "Start point → ab. Range → von … bis.",
    ],
    examples: [
      ["Der Kurs beginnt <b>am</b> Montag <b>um</b> 9 Uhr.", "day + clock"],
      ["<b>Im</b> Winter fahre ich Ski.", "season"],
      ["Ich habe <b>vor</b> einer Woche angefangen.", "a week ago"],
      ["<b>In</b> zwei Wochen habe ich Urlaub.", "two weeks from now"],
      ["Ich arbeite <b>seit</b> drei Jahren bei Siemens.", "still working there"],
      ["Das Geschäft ist <b>von</b> 9 <b>bis</b> 18 Uhr geöffnet. <b>Ab</b> Mai auch samstags.", "range, start point"],
    ],
    contrast: `<p><b>vor vs in:</b> <i>vor</i> two weeks = two weeks <b>ago</b> (past). <i>in</i> two weeks = two weeks <b>from now</b> (future). <b>seit vs vor:</b> <i>seit</i> 2 Jahren = for 2 years (still going on); <i>vor</i> 2 Jahren = 2 years ago (one moment).</p>`,
    mistakes: [
      ["Ich bin in 2019 gekommen.", "Ich bin <b>2019</b> (im Jahr 2019) gekommen.", "No “in” before a year."],
      ["um Montag", "<b>am</b> Montag", "Days → am."],
      ["am Mai", "<b>im</b> Mai", "Months → im."],
      ["Ich bin hier seit 2 Jahren gewesen.", "Ich <b>bin</b> seit 2 Jahren hier.", "seit + present tense."],
      ["vor zwei Jahre", "vor zwei <b>Jahren</b>", "vor + Dativ plural → -n."],
    ],
    tip: "<b>um</b> the clock, <b>am</b> the day, <b>im</b> the month. <b>vor</b> = ago, <b>seit</b> = still.",
    qs: [
      M("Der Film beginnt ___ 20 Uhr.", ["um", "am", "im"], "Clock → um."),
      M("Wir sehen uns ___ Freitag.", ["am", "um", "im"], "Day → am."),
      M("___ Sommer fahren wir ans Meer.", ["Im", "Am", "Um"], "Season → im."),
      M("Ich bin ___ zwei Jahren nach Deutschland gekommen. (two years ago)", ["vor", "seit", "in"], "ago → vor."),
      M("Ich lerne ___ einem Jahr Deutsch. (and still do)", ["seit", "vor", "ab"], "still true → seit."),
      M("___ einer Woche habe ich Ferien. (one week from now)", ["In", "Vor", "Seit"], "from now → in."),
      M("Which is correct?", ["Ich bin 2020 umgezogen.", "Ich bin in 2020 umgezogen.", "Ich bin am 2020 umgezogen."], "No preposition (or im Jahr 2020)."),
      M("Die Praxis ist ___ Montag ___ Freitag geöffnet.", ["von · bis", "seit · bis", "ab · zu"], "von … bis."),
      F("Ich habe ___ 3. Juni Geburtstag.", "am", "Date → am."),
      F("Wir frühstücken ___ dem Aufstehen. (after)", "nach", "after → nach."),
      F("___ morgen mache ich Diät. (from … on)", "Ab|ab", "starting point → ab."),
      F("Ich bin müde. Ich habe ___ der Nacht schlecht geschlafen.", "in", "in der Nacht (fixed)."),
      SF("Answer: Seit wann lernst du Deutsch? (6 Monate)", "Ich lerne seit sechs Monaten Deutsch|Seit sechs Monaten|Ich lerne seit 6 Monaten Deutsch|Seit 6 Monaten", "seit + Dat plural → Monaten."),
    ],
  });
})();
