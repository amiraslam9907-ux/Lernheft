/* Lernheft content: A2 concepts — area D (building sentences) and area F (beyond A2). */
(function () {
  const LH = window.LH;
  const { tbl, M, F, O, SF } = LH;
  const C = LH.CONCEPT;

  // ---------------- 32. Main clause word order ----------------
  C({
    id: "c-hauptsatz", n: 32, area: "D", title: "Word order in a main clause", de: "Satzbau im Hauptsatz: Verb auf Position 2",
    summary: "The verb is always the second element. Everything else moves around it.",
    ch: [1], notes: ["a1-sentence", "a1-questions"], kb: "Grammatikübersicht p. 152",
    idea: `<p>The most important rule of German word order: in a normal statement the <b>conjugated verb is always in position 2</b>. Position 1 can be the subject — or something else (a time, a place, an object). If something else is in position 1, the <b>subject comes right after the verb</b>:</p>
      ${tbl(["Position 1", "Position 2 (verb)", "rest"], [["Ich", "<b>fahre</b>", "morgen nach Berlin."], ["Morgen", "<b>fahre</b>", "ich nach Berlin."], ["Nach Berlin", "<b>fahre</b>", "ich morgen."]])}
      <p>Position 1 is one <b>idea</b>, not one word: <i>Am nächsten Montag um 9 Uhr</i> is one block.</p>
      <p><b>The verb bracket (Satzklammer):</b> when there are two verb parts, the second part goes to the <b>very end</b>: modal + infinitive (<i>Ich <b>muss</b> heute <b>arbeiten</b></i>), Perfekt (<i>Ich <b>habe</b> gestern <b>gearbeitet</b></i>), separable verbs (<i>Ich <b>rufe</b> dich <b>an</b></i>), werden/würde + infinitive.</p>
      <p><b>Other sentence types:</b></p>
      <ul><li>W-question: W-word in position 1, verb 2: <i>Wann <b>kommst</b> du?</i></li>
      <li>Yes/no question: verb in position <b>1</b>: <i><b>Kommst</b> du morgen?</i></li>
      <li>Imperative: verb in position 1: <i><b>Komm</b> bitte pünktlich!</i></li></ul>
      <p><b>Inside the sentence</b> a good default order is: <b>time – reason – manner – place</b> (“wann – warum – wie – wo”, often remembered as <i>TeKaMoLo</i>): <i>Ich fahre <b>morgen</b> <b>wegen der Arbeit</b> <b>mit dem Zug</b> <b>nach Köln</b>.</i></p>`,
    steps: [
      "Put the conjugated verb in position 2 (statement) or 1 (yes/no question, imperative).",
      "Choose position 1: the subject, or something you want to stress (time, place …). If it's not the subject, put the subject right after the verb.",
      "Second verb part (infinitive, Partizip II, separable prefix) → the very end.",
      "In the middle: short pronouns early; then time – manner – place.",
    ],
    examples: [
      ["Am Wochenende <b>besuche</b> ich meine Oma.", "time in position 1 → verb → subject"],
      ["Meine Oma <b>wohnt</b> seit 2010 in Hamburg.", "subject first"],
      ["Gestern <b>bin</b> ich mit dem Bus zur Arbeit <b>gefahren</b>.", "time – manner – place, Partizip at the end"],
      ["Den Film <b>habe</b> ich schon <b>gesehen</b>.", "object in position 1 (stress)"],
      ["Wo <b>arbeitest</b> du? · <b>Arbeitest</b> du heute?", "W-question / yes-no question"],
    ],
    contrast: `<p><b>und, aber, oder, denn, sondern</b> don't count as a position (“position 0”): <i>Ich bin müde, <b>aber</b> ich <b>gehe</b> nicht ins Bett.</i> But <b>dann, deshalb, trotzdem, heute</b> do count: <i>…, <b>dann</b> <b>gehe</b> ich ins Bett.</i> (concepts 39, 41)</p>`,
    mistakes: [
      ["Morgen ich fahre nach Berlin.", "Morgen <b>fahre ich</b> nach Berlin.", "Verb in position 2."],
      ["Ich habe gesehen den Film.", "Ich habe den Film <b>gesehen</b>.", "Partizip at the end."],
      ["Ich fahre nach Köln morgen.", "Ich fahre <b>morgen</b> nach Köln.", "Time before place."],
      ["Wann du kommst?", "Wann <b>kommst du</b>?", "Question: verb right after the W-word."],
    ],
    tip: "Count the blocks: <b>1</b> anything · <b>2</b> VERB · then the subject if it wasn't first · second verb part at the <b>end</b>.",
    tryit: { task: "Write 3 sentences about your week, each starting with a time expression (Am Montag …, Am Wochenende …, Morgen …).", model: ["Am Montag gehe ich ins Fitnessstudio.", "Am Mittwoch habe ich einen Deutschkurs.", "Am Wochenende besuche ich meine Freunde in Köln."] },
    qs: [
      O("Put in order:", "Am Samstag gehe ich mit Freunden ins Kino|Ich gehe am Samstag mit Freunden ins Kino|Mit Freunden gehe ich am Samstag ins Kino", "Verb 2nd; time – manner – place.", true),
      O("Put in order:", "Heute muss ich lange arbeiten|Ich muss heute lange arbeiten", "Modal 2nd, infinitive at the end.", true),
      O("Put in order:", "Wann fängt der Kurs an", "W-word, verb, subject, prefix at the end.", true),
      O("Put in order:", "Gestern habe ich meine Tante besucht|Ich habe gestern meine Tante besucht", "Perfekt bracket.", true),
      O("Put in order:", "Ich fahre morgen mit dem Zug nach Köln|Morgen fahre ich mit dem Zug nach Köln", "time – manner – place.", true),
      M("Which is correct?", ["Im Sommer fahren wir nach Italien.", "Im Sommer wir fahren nach Italien.", "Im Sommer nach Italien wir fahren."], "Verb in position 2."),
      M("Which is correct?", ["Kommst du heute Abend?", "Du kommst heute Abend?", "Heute Abend du kommst?"], "Yes/no question: verb first (the 2nd is only possible as surprised intonation)."),
      M("Which is correct?", ["Ich gehe heute zu Fuß zur Arbeit.", "Ich gehe zur Arbeit heute zu Fuß.", "Ich gehe zu Fuß heute zur Arbeit."], "time – manner – place."),
      M("Which is correct?", ["Den Kuchen hat meine Mutter gebacken.", "Den Kuchen meine Mutter hat gebacken.", "Den Kuchen hat gebacken meine Mutter."], "Object first is fine: verb 2nd, subject next, Partizip last."),
      SF("Start with “Morgen”: Ich habe einen Termin beim Arzt.", "Morgen habe ich einen Termin beim Arzt", "Verb 2nd, subject after the verb."),
      SF("Start with “Am Abend”: Wir sehen einen Film.", "Am Abend sehen wir einen Film", "Verb 2nd."),
    ],
  });

  // ---------------- 33. Nebensatz rules ----------------
  C({
    id: "c-nebensatz", n: 33, area: "D", title: "Nebensätze: the verb goes to the end", de: "Nebensatz: Verb am Ende",
    summary: "After weil, dass, wenn, als, ob and W-words the conjugated verb goes to the very end.",
    ch: [1, 3, 4, 7, 10, 12], notes: ["a1-conjunctions"], kb: "Kursbuch p. 17, 37, 53, 89, 125, 145",
    idea: `<p>A <b>Nebensatz</b> (subordinate clause) is a part of a sentence that <b>can't stand alone</b>: “…because I'm tired”, “…that you're coming”. It starts with a linking word and is always separated by a <b>comma</b>.</p>
      <p>The one big rule: in a Nebensatz the <b>conjugated verb goes to the very end</b>.</p>
      ${tbl(["Main clause", "Nebensatz"], [["Ich <b>bin</b> müde.", "…, weil ich müde <b>bin</b>."], ["Er <b>kommt</b> morgen.", "…, dass er morgen <b>kommt</b>."], ["Ich <b>muss</b> arbeiten.", "…, weil ich arbeiten <b>muss</b>."], ["Ich <b>habe</b> den Bus verpasst.", "…, weil ich den Bus verpasst <b>habe</b>."], ["Sie <b>ruft</b> mich <b>an</b>.", "…, dass sie mich <b>anruft</b>."]])}
      <p>Words that start a Nebensatz at A2: <b>weil, dass, wenn, als, ob</b>, the <b>W-words</b> in indirect questions (wo, wann, warum …) and the <b>relative pronouns</b> (der, die, das …).</p>
      <p><b>Nebensatz first?</b> Then the whole Nebensatz counts as position 1, so the main clause starts with its <b>verb</b> — you get <b>verb, verb</b> around the comma: <i>Wenn ich Zeit <b>habe</b>, <b>komme</b> ich.</i></p>`,
    steps: [
      "Start with the linking word (weil, dass, wenn …), then usually the subject.",
      "Put everything else in the normal order.",
      "Conjugated verb at the very end. If there are two verbs, the conjugated one is last: …, weil ich arbeiten <b>muss</b> / gearbeitet <b>habe</b>.",
      "Separable verbs stay together: …, wenn der Zug <b>ankommt</b>.",
      "Nebensatz first? → comma → main clause starts with the verb.",
    ],
    examples: [
      ["Ich lerne Deutsch, <b>weil</b> ich in Wien arbeiten <b>möchte</b>.", "modal at the very end"],
      ["Ich finde es gut, <b>dass</b> du mich <b>anrufst</b>.", "separable verb together"],
      ["<b>Wenn</b> ich eine Prüfung <b>habe</b>, <b>bin</b> ich nervös.", "Nebensatz first → verb, verb"],
      ["Weißt du, <b>wann</b> der Film <b>anfängt</b>?", "indirect question"],
      ["Das ist der Mann, <b>der</b> neben mir <b>wohnt</b>.", "relative clause"],
    ],
    mistakes: [
      ["…, weil ich bin müde.", "…, weil ich müde <b>bin</b>.", "Verb to the end. (You'll hear this in speech, but it's wrong in writing and in the exam.)"],
      ["…, weil ich muss arbeiten.", "…, weil ich arbeiten <b>muss</b>.", "Modal after the infinitive."],
      ["…, dass sie ruft mich an.", "…, dass sie mich <b>anruft</b>.", "Separable verb together at the end."],
      ["Wenn ich Zeit habe, ich komme.", "Wenn ich Zeit habe, <b>komme ich</b>.", "Main clause after a Nebensatz starts with the verb."],
      ["Ich glaube dass er kommt.", "Ich glaube<b>,</b> dass er kommt.", "Always a comma before the Nebensatz."],
    ],
    tip: "Nebensatz = the verb “waits” until the end. And when the Nebensatz comes first: <b>…verb, verb…</b>",
    tryit: { task: "Write 3 sentences, each with a different Nebensatz: one with weil, one with dass, one starting with Wenn …", model: ["Ich lerne Deutsch, weil ich in Deutschland studieren möchte.", "Ich hoffe, dass ich die Prüfung bestehe.", "Wenn ich Zeit habe, lese ich deutsche Bücher."] },
    qs: [
      O("Put in order:", "Ich bleibe zu Hause, weil ich krank bin|Weil ich krank bin, bleibe ich zu Hause", "weil → verb at the end."),
      O("Put in order:", "Ich weiß, dass du morgen Geburtstag hast|Dass du morgen Geburtstag hast, weiß ich", "dass → verb at the end."),
      O("Put in order:", "Wenn das Wetter gut ist, gehen wir schwimmen|Wir gehen schwimmen, wenn das Wetter gut ist", "Nebensatz first → verb, verb.", true),
      O("Put in order:", "Er kommt nicht, weil er arbeiten muss|Weil er arbeiten muss, kommt er nicht", "Modal at the very end.", true),
      O("Put in order:", "Ich glaube, dass der Zug gleich ankommt|Dass der Zug gleich ankommt, glaube ich", "Separable verb together."),
      M("Which is correct?", ["…, weil ich keine Zeit habe.", "…, weil ich habe keine Zeit.", "…, weil habe ich keine Zeit."], "Verb at the end."),
      M("Which is correct?", ["…, dass er gestern angekommen ist.", "…, dass er ist gestern angekommen.", "…, dass er gestern ist angekommen."], "Helping verb last."),
      M("Which is correct?", ["Weil es regnet, bleiben wir hier.", "Weil es regnet, wir bleiben hier.", "Weil regnet es, bleiben wir hier."], "verb, verb."),
      SF("Join with weil: Ich bin müde. Ich habe schlecht geschlafen.", "Ich bin müde, weil ich schlecht geschlafen habe", "weil → habe at the end."),
      SF("Join with dass: Ich hoffe. Du kommst zu meiner Party.", "Ich hoffe, dass du zu meiner Party kommst", "dass → kommst at the end."),
    ],
  });

  // ---------------- 34. weil / denn / deshalb ----------------
  C({
    id: "c-weil", n: 34, area: "D", title: "Giving reasons: weil, denn, deshalb", de: "Gründe: weil, denn, deshalb",
    summary: "Three ways to connect a reason and a result — and each has different word order.",
    ch: [1, 9], notes: ["a1-conjunctions"], kb: "Kursbuch p. 17, 109",
    idea: `<p>You can say the same thing in three ways. Look at what happens to the <b>verb</b>:</p>
      ${tbl(["Word", "Introduces", "Verb position", "Example"], [["<b>weil</b>", "the reason", "<b>end</b> (Nebensatz)", "Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>."], ["<b>denn</b>", "the reason", "normal — denn is position 0", "Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank."], ["<b>deshalb</b>", "the result", "<b>right after</b> deshalb (position 1 → verb 2)", "Ich bin krank, <b>deshalb</b> <b>bleibe</b> ich zu Hause."]])}
      <p>Notice: with weil and denn, the <b>reason</b> comes after the word. With <b>deshalb</b> (= that's why, so), the reason comes <b>first</b> and the <b>result</b> after.</p>
      <p>Answering a <b>Warum?</b> question: in speech you can answer with the weil-clause alone: <i>Warum kommst du nicht? — <b>Weil</b> ich keine Zeit <b>habe</b>.</i></p>
      <p><b>deswegen</b> means the same as deshalb and works the same way.</p>`,
    steps: [
      "Reason after the word + verb at the end → weil.",
      "Reason after the word + normal order → denn (only in the middle of a sentence, never at the start).",
      "Reason first, then the result → …, deshalb + verb + subject …",
    ],
    examples: [
      ["Ich lerne Deutsch, <b>weil</b> ich in Österreich <b>arbeite</b>.", ""],
      ["Ich lerne Deutsch, <b>denn</b> ich <b>arbeite</b> in Österreich.", "same meaning"],
      ["Ich arbeite in Österreich, <b>deshalb</b> <b>lerne</b> ich Deutsch.", "same facts, reversed"],
      ["<b>Weil</b> es regnet, <b>nehme</b> ich den Bus.", "weil-clause first → verb, verb"],
      ["Alle spielen schlecht, <b>deshalb</b> <b>haben</b> sie verloren.", "Kursbuch Kapitel 9"],
    ],
    contrast: `<p><b>denn vs dann:</b> <i>denn</i> = because. <i>dann</i> = then (time order). <i>Ich esse, <b>dann</b> gehe ich.</i> = I eat, then I go.</p>`,
    mistakes: [
      ["…, denn ich krank bin.", "…, denn ich <b>bin</b> krank.", "denn → normal word order."],
      ["…, deshalb ich bleibe zu Hause.", "…, deshalb <b>bleibe ich</b> zu Hause.", "deshalb takes position 1 → verb next."],
      ["Denn ich bin krank, bleibe ich …", "<b>Weil</b> ich krank bin, bleibe ich …", "denn can't start a sentence like this."],
      ["Ich bin krank, weil ich bleibe zu Hause.", "Ich bin krank, <b>deshalb</b> bleibe ich zu Hause.", "weil introduces the reason, not the result."],
    ],
    tip: "<b>weil</b> → verb <b>w</b>aits till the end. <b>denn</b> → nothing changes. <b>deshalb</b> → verb comes <b>d</b>irectly after.",
    tryit: { task: "Say why you are learning German — once with weil, once with denn and once with deshalb.", model: ["Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", "Ich lerne Deutsch, denn meine Familie wohnt in Berlin.", "Ich möchte in Deutschland studieren, deshalb lerne ich Deutsch."] },
    qs: [
      M("Ich gehe ins Bett, ___ ich bin müde.", ["denn", "weil", "deshalb"], "Normal order after the comma → denn."),
      M("Ich gehe ins Bett, ___ ich müde bin.", ["weil", "denn", "deshalb"], "Verb at the end → weil."),
      M("Ich bin müde, ___ gehe ich ins Bett.", ["deshalb", "weil", "denn"], "Verb right after → deshalb (result)."),
      M("Warum lernst du so viel? — ___ ich nächste Woche eine Prüfung habe.", ["Weil", "Denn", "Deshalb"], "Short answer to Warum? → Weil … verb at the end."),
      M("Which is correct?", ["Es regnet, deshalb nehme ich einen Schirm.", "Es regnet, deshalb ich nehme einen Schirm.", "Es regnet, weil nehme ich einen Schirm."], "deshalb + verb."),
      M("“Then” in a sequence is …", ["dann", "denn", "deshalb"], "dann = then; denn = because."),
      O("Put in order:", "Ich komme später, denn ich habe noch einen Termin", "denn: normal order."),
      O("Put in order:", "Der Bus kommt nicht, deshalb gehe ich zu Fuß|Der Bus kommt nicht, ich gehe deshalb zu Fuß", "deshalb: verb next."),
      SF("Join with weil: Ich trinke Kaffee. Ich bin müde.", "Ich trinke Kaffee, weil ich müde bin|Weil ich müde bin, trinke ich Kaffee", "weil → verb at the end."),
      SF("Join with denn: Ich trinke Kaffee. Ich bin müde.", "Ich trinke Kaffee, denn ich bin müde", "denn → normal order."),
      SF("Join with deshalb: Ich bin müde. Ich trinke Kaffee.", "Ich bin müde, deshalb trinke ich Kaffee", "deshalb → verb next."),
    ],
  });

  // ---------------- 35. dass ----------------
  C({
    id: "c-dass", n: 35, area: "D", title: "Saying what you think: dass", de: "Nebensatz mit dass",
    summary: "Ich glaube, dass … · Ich finde es gut, dass … · Es ist wichtig, dass …",
    ch: [3, 5, 7], notes: ["a1-conjunctions"], kb: "Kursbuch p. 37",
    idea: `<p><b>dass</b> = <b>that</b>. It joins a statement to a verb of thinking, saying or feeling: <i>Ich glaube, <b>dass</b> er morgen kommt.</i> = I think (that) he's coming tomorrow.</p>
      <p>It's the key word for <b>giving your opinion</b> (Kapitel 3, 5, 7) — very useful in the exam:</p>
      <ul><li><i>Ich glaube / denke / finde / meine / hoffe / weiß, dass …</i></li>
      <li><i>Ich finde es gut / wichtig / schlecht / interessant, dass …</i></li>
      <li><i>Es ist gut / schade / wichtig, dass …</i> · <i>Ich bin froh, dass …</i> · <i>Mir gefällt, dass …</i></li>
      <li><i>Ich bin der Meinung, dass …</i></li></ul>
      <p>As a Nebensatz, the <b>verb goes to the end</b> (concept 33). In English you can drop “that”; in German you can too, but then you use normal main-clause order: <i>Ich glaube, er <b>kommt</b> morgen.</i></p>`,
    steps: [
      "Start with an opinion phrase: Ich glaube, … / Ich finde es gut, …",
      "Comma + dass + subject + … + verb at the end.",
    ],
    examples: [
      ["Ich finde es gut, <b>dass</b> man im Internet so viele Informationen <b>findet</b>.", ""],
      ["Ich bin froh, <b>dass</b> du da <b>bist</b>.", ""],
      ["Es ist wichtig, <b>dass</b> wir pünktlich <b>sind</b>.", ""],
      ["Mir gefällt besonders, <b>dass</b> die Stadt so grün <b>ist</b>.", "Kapitel 5"],
      ["Ich hoffe, <b>dass</b> du bald wieder gesund <b>wirst</b>.", ""],
      ["Ich glaube, er <b>hat</b> recht.", "without dass → normal order"],
    ],
    contrast: `<p><b>dass ≠ das.</b> <i>dass</i> (two s) joins a clause: “that …”. <i>das</i> (one s) is the article (<i>das Buch</i>), a demonstrative (<i>Das ist gut</i>) or a relative pronoun (<i>das Buch, das ich lese</i>). Test: if you can replace it with “dieses” or “welches”, write <b>das</b>.</p>`,
    mistakes: [
      ["Ich glaube, dass er kommt morgen.", "Ich glaube, dass er morgen <b>kommt</b>.", "Verb at the end."],
      ["Ich weiß, das du recht hast.", "Ich weiß, <b>dass</b> du recht hast.", "Conjunction → dass."],
      ["Ich glaube, dass er hat recht.", "Ich glaube, dass er recht <b>hat</b> / Ich glaube, er <b>hat</b> recht.", "dass → verb last; without dass → normal order."],
    ],
    tip: "Opinion in the exam = <b>Ich finde es … , dass …</b> + verb at the end.",
    tryit: { task: "Give your opinion on smartphones for children in 3 sentences with dass.", model: ["Ich finde es nicht gut, dass kleine Kinder ein Smartphone haben.", "Ich glaube, dass sie zu viel Zeit am Handy verbringen.", "Es ist aber wichtig, dass Jugendliche ihre Eltern anrufen können."] },
    qs: [
      F("Ich glaube, ___ das Wetter morgen schön wird.", "dass", "Conjunction → dass."),
      M("dass or das? Das Buch, ___ ich lese, ist spannend.", ["das", "dass"], "Relative pronoun → das (one s)."),
      M("Ich finde es gut, dass …", ["… man hier so viele Parks hat.", "… man hat hier so viele Parks.", "… hat man hier so viele Parks."], "Verb at the end."),
      M("Which is correct?", ["Ich hoffe, du kommst bald.", "Ich hoffe, du bald kommst.", "Ich hoffe, dass du kommst bald."], "Without dass → normal order."),
      M("dass or das? Ich weiß, ___ du müde bist.", ["dass", "das"], "Joins a clause → dass."),
      M("dass or das? ___ ist eine gute Idee.", ["Das", "Dass"], "Demonstrative → das."),
      O("Put in order:", "Ich finde es wichtig, dass man Sport macht", "dass → verb at the end."),
      O("Put in order:", "Es ist schade, dass du nicht kommen kannst", "Modal at the very end."),
      SF("Join with dass: Ich bin froh. Du hast die Prüfung bestanden.", "Ich bin froh, dass du die Prüfung bestanden hast", "hast at the end."),
      SF("Give your opinion with “Ich finde es gut, dass …”: Es gibt hier viele Radwege.", "Ich finde es gut, dass es hier viele Radwege gibt", "gibt at the end."),
    ],
  });

  // ---------------- 36. wenn ----------------
  C({
    id: "c-wenn", n: 36, area: "D", title: "Conditions and “whenever”: wenn", de: "Nebensatz mit wenn",
    summary: "Wenn ich Zeit habe, komme ich. — if / when / whenever.",
    ch: [4], notes: ["a1-conjunctions"], kb: "Kursbuch p. 53",
    idea: `<p><b>wenn</b> starts a Nebensatz (verb at the end) and means:</p>
      <ul><li><b>if</b> (a condition): <i><b>Wenn</b> es regnet, bleiben wir zu Hause.</i></li>
      <li><b>when / whenever</b> (every time): <i>Ich bin nervös, <b>wenn</b> ich eine Prüfung habe.</i></li>
      <li><b>when</b> (one event in the future): <i><b>Wenn</b> ich in Berlin bin, rufe ich dich an.</i></li></ul>
      <p>The wenn-clause can come <b>after</b> or <b>before</b> the main clause. When it comes first, the main clause starts with the <b>verb</b> — often with an extra <b>dann</b> (“then”), which is optional: <i>Wenn ich eine Prüfung habe, (dann) bin ich nervös.</i></p>`,
    steps: [
      "wenn + subject + … + verb at the end.",
      "wenn-clause first? → comma → (dann) + verb + subject …",
    ],
    examples: [
      ["Ich freue mich, <b>wenn</b> du <b>kommst</b>.", "I'm happy if/when you come."],
      ["<b>Wenn</b> ich müde <b>bin</b>, <b>trinke</b> ich einen Kaffee.", "every time"],
      ["<b>Wenn</b> du Hilfe <b>brauchst</b>, <b>dann</b> <b>ruf</b> mich an!", "with an imperative"],
      ["Man braucht das, <b>wenn</b> man Wein <b>öffnen will</b>.", "explaining a thing (Plattform 3)"],
      ["Es stört mich, <b>wenn</b> die Nachbarn laut Musik <b>hören</b>.", "complaining (Kapitel 10)"],
    ],
    contrast: `<p><b>wenn or ob?</b> English “if” has two meanings. “If = whether” (in a question) → <b>ob</b>: <i>Ich weiß nicht, <b>ob</b> er kommt.</i> “If = condition” → <b>wenn</b>. Test: can you say “whether”? → ob.</p>
      <p><b>wenn or als?</b> For one event in the past → <b>als</b> (concept 37).</p>`,
    mistakes: [
      ["Wenn ich habe Zeit, komme ich.", "Wenn ich Zeit <b>habe</b>, komme ich.", "Verb at the end."],
      ["Wenn ich Zeit habe, ich komme.", "Wenn ich Zeit habe, <b>komme ich</b>.", "verb, verb."],
      ["Ich weiß nicht, wenn er kommt.", "Ich weiß nicht, <b>ob</b> er kommt.", "whether → ob."],
    ],
    tip: "wenn-clause first = <b>…verb, verb…</b>: <i>Wenn ich Zeit hab<b>e</b>, komm<b>e</b> ich.</i>",
    tryit: { task: "Write 3 sentences with wenn about your habits or feelings (e.g. when you are nervous, happy, tired).", model: ["Wenn ich nervös bin, gehe ich spazieren.", "Ich bin glücklich, wenn die Sonne scheint.", "Wenn ich müde bin, trinke ich einen Tee."] },
    qs: [
      M("___ das Wetter schön ist, fahren wir ans Meer.", ["Wenn", "Ob", "Dass"], "Condition → wenn."),
      M("Ich weiß nicht, ___ ich morgen Zeit habe.", ["ob", "wenn", "dass"], "whether → ob."),
      M("Which is correct?", ["Wenn ich Hunger habe, esse ich einen Apfel.", "Wenn ich Hunger habe, ich esse einen Apfel.", "Wenn habe ich Hunger, esse ich einen Apfel."], "verb, verb."),
      M("Which is correct?", ["Ich rufe dich an, wenn ich zu Hause bin.", "Ich rufe dich an, wenn ich bin zu Hause.", "Ich rufe an dich, wenn ich zu Hause bin."], "Verb at the end."),
      O("Put in order:", "Wenn ich Zeit habe, lese ich gern|Ich lese gern, wenn ich Zeit habe", "verb, verb."),
      O("Put in order:", "Ich bin nervös, wenn ich eine Prüfung habe|Wenn ich eine Prüfung habe, bin ich nervös", "Verb at the end of the wenn-clause."),
      SF("Join with wenn (wenn-clause first): Es regnet. Wir bleiben zu Hause.", "Wenn es regnet, bleiben wir zu Hause|Wenn es regnet, dann bleiben wir zu Hause", "verb, verb."),
      SF("Join with wenn: Ich bin glücklich. Meine Familie besucht mich.", "Ich bin glücklich, wenn meine Familie mich besucht|Ich bin glücklich, wenn mich meine Familie besucht", "besucht at the end."),
    ],
  });

  // ---------------- 37. als vs wenn ----------------
  C({
    id: "c-alswenn", n: 37, area: "D", title: "als or wenn? “When” in the past", de: "Nebensatz mit als und wenn",
    summary: "als = one time in the past (Als ich 10 war, …) · wenn = repeated, or present/future.",
    ch: [10], notes: ["a1-conjunctions"], kb: "Kursbuch p. 125",
    idea: `<p>English uses one word, “when”. German has two — and chooses by <b>time</b> and <b>how often</b>:</p>
      ${tbl(["", "Past", "Present / Future"], [["<b>once</b> (one event or one period)", "<b>als</b>: <i>Als ich 14 war, …</i>", "<b>wenn</b>: <i>Wenn ich in Rom bin, …</i>"], ["<b>repeated</b> (every time, often)", "<b>wenn</b>: <i>(Immer) wenn ich traurig war, …</i>", "<b>wenn</b>: <i>Wenn ich traurig bin, …</i>"]])}
      <p>So <b>als</b> is only for <b>one time in the past</b> — this includes a longer <b>period</b> of life: <i>Als ich jung war … Als ich in Berlin gewohnt habe …</i> Everything else is <b>wenn</b>. Words like <i>immer, oft, jedes Mal, meistens</i> are a strong sign for wenn.</p>
      <p>Both start a Nebensatz → verb at the end.</p>`,
    steps: [
      "Is it in the past AND only one time / one period? → als.",
      "Repeated in the past, or present/future? → wenn.",
      "Verb at the end of the clause; clause first → verb, verb.",
    ],
    examples: [
      ["<b>Als</b> ich ein Kind <b>war</b>, <b>wohnte</b> ich auf dem Land.", "one period in the past"],
      ["<b>Als</b> ich nach Deutschland <b>kam</b>, <b>konnte</b> ich kein Deutsch.", "one event"],
      ["<b>Immer wenn</b> sie traurig <b>war</b>, <b>hat</b> sie Musik gehört.", "repeated in the past"],
      ["<b>Wenn</b> ich Zeit <b>habe</b>, <b>koche</b> ich gern.", "present"],
      ["<b>Als</b> Melly 14 Jahre alt <b>war</b>, <b>ist</b> sie umgezogen.", "Kursbuch Kapitel 10"],
    ],
    contrast: `<p><b>als</b> has other meanings too: “than” in comparisons (<i>größer <b>als</b></i>, concept 21) and “as” (<i>Ich arbeite <b>als</b> Lehrer</i> = I work as a teacher). Only the “when” meaning starts a Nebensatz.</p>`,
    mistakes: [
      ["Wenn ich ein Kind war, …", "<b>Als</b> ich ein Kind war, …", "One period in the past → als."],
      ["Als ich Zeit habe, …", "<b>Wenn</b> ich Zeit habe, …", "Present → wenn."],
      ["Immer als ich ihn sah, …", "Immer <b>wenn</b> ich ihn sah, …", "Repeated → wenn."],
      ["Als ich war jung, …", "Als ich jung <b>war</b>, …", "Verb at the end."],
    ],
    tip: "<b>als</b> = <b>a</b>lone (once) + p<b>a</b>st. Everything else → wenn.",
    tryit: { task: "Write 3 sentences about your childhood: two with als (one event, one period) and one with immer wenn.", model: ["Als ich sechs war, bin ich in die Schule gekommen.", "Als ich in Delhi gewohnt habe, hatte ich viele Freunde.", "Immer wenn wir Ferien hatten, haben wir die Großeltern besucht."] },
    qs: [
      M("___ ich 18 wurde, habe ich eine große Party gemacht.", ["Als", "Wenn", "Ob"], "One event in the past → als."),
      M("___ ich Kopfschmerzen habe, nehme ich eine Tablette.", ["Wenn", "Als", "Ob"], "Present, repeated → wenn."),
      M("Immer ___ wir in Italien waren, haben wir Pizza gegessen.", ["wenn", "als", "ob"], "Repeated in the past → wenn."),
      M("___ ich jung war, habe ich viel Sport gemacht.", ["Als", "Wenn", "Immer wenn"], "One period → als."),
      M("___ du morgen kommst, bring bitte Brot mit.", ["Wenn", "Als", "Ob"], "Future → wenn."),
      M("___ meine Oma uns besucht hat, hat sie immer Kuchen gebacken.", ["Wenn", "Als", "Ob"], "immer = repeated → wenn."),
      M("Which “als” starts a Nebensatz?", ["Als ich ankam, war es dunkel.", "Er ist größer als ich.", "Sie arbeitet als Ärztin."], "Only the time meaning."),
      O("Put in order:", "Als ich in Wien war, habe ich die Oper besucht|Ich habe die Oper besucht, als ich in Wien war", "als-clause first → verb, verb.", true),
      SF("Join with als: Ich war 10. Ich habe schwimmen gelernt.", "Als ich 10 war, habe ich schwimmen gelernt|Ich habe schwimmen gelernt, als ich 10 war|Als ich zehn war, habe ich schwimmen gelernt", "One event in the past → als."),
      SF("Join with wenn: Ich habe Zeit. Ich besuche meine Eltern.", "Wenn ich Zeit habe, besuche ich meine Eltern|Ich besuche meine Eltern, wenn ich Zeit habe", "Present → wenn."),
    ],
  });

  // ---------------- 38. Indirect questions ----------------
  C({
    id: "c-indirekt", n: 38, area: "D", title: "Indirect questions: Können Sie mir sagen, wo …?", de: "Indirekte Fragen mit W-Wort und ob",
    summary: "Wissen Sie, wann der Zug kommt? · Ich weiß nicht, ob er kommt.",
    ch: [7], notes: ["a2-indirect"], kb: "Kursbuch p. 89",
    idea: `<p>An indirect question is a question <b>inside</b> another sentence. You use it for two things (Kapitel 7):</p>
      <ul><li><b>to be polite</b>: <i><b>Können Sie mir sagen</b>, wo der Bahnhof ist?</i> sounds friendlier than <i>Wo ist der Bahnhof?</i></li>
      <li><b>to report</b> what someone asks: <i>Der Mann fragt, warum der Zug steht.</i></li></ul>
      <p>How to build it:</p>
      <ul><li><b>W-question</b> → keep the <b>W-word</b>: <i>Wann kommt der Bus? → Wissen Sie, <b>wann</b> der Bus <b>kommt</b>?</i></li>
      <li><b>Yes/no question</b> → use <b>ob</b> (= whether): <i>Muss ich umsteigen? → Wissen Sie, <b>ob</b> ich umsteigen <b>muss</b>?</i></li></ul>
      <p>Both are Nebensätze, so the <b>verb goes to the end</b>. When you report someone else's question, change the person: <i>Anna fragt: „Kommst <b>du</b>?“ → Anna fragt, ob <b>ich</b> komme.</i></p>
      <p><b>Punctuation:</b> question mark only if the <b>opening</b> is a question (<i>Wissen Sie, … ?</i>). After <i>Ich möchte wissen, … / Er fragt, …</i> use a full stop.</p>`,
    steps: [
      "Choose the opening: Können Sie mir sagen, … · Wissen Sie, … · Weißt du, … · Ich möchte wissen, … · Darf ich fragen, … · Er fragt, …",
      "W-question → W-word; yes/no question → ob.",
      "Subject + … + verb at the end. Change ich/du if you're reporting.",
      "? only if the opening is a question.",
    ],
    forms: tbl(["Direct question", "Indirect question"], [["Wo ist die Post?", "Können Sie mir sagen, <b>wo</b> die Post <b>ist</b>?"], ["Wann fährt der nächste Zug?", "Wissen Sie, <b>wann</b> der nächste Zug <b>fährt</b>?"], ["Wie viel kostet das Ticket?", "Ich möchte wissen, <b>wie viel</b> das Ticket <b>kostet</b>."], ["Braucht man eine Reservierung?", "Wissen Sie, <b>ob</b> man eine Reservierung <b>braucht</b>?"], ["Kann ich hier parken?", "Darf ich fragen, <b>ob</b> ich hier parken <b>kann</b>?"]]),
    examples: [
      ["Entschuldigung, wissen Sie, <b>wo</b> die Haltestelle <b>ist</b>?", "asking a stranger"],
      ["Könnten Sie mir sagen, <b>wann</b> das Museum <b>öffnet</b>?", "very polite"],
      ["Ich weiß nicht, <b>ob</b> ich morgen Zeit <b>habe</b>.", "yes/no → ob"],
      ["Simon fragt, <b>ob</b> man ein Ticket <b>braucht</b>.", "reporting"],
      ["Die Frau weiß nicht, <b>wohin</b> sie den Koffer stellen <b>kann</b>.", "Kursbuch example"],
    ],
    mistakes: [
      ["Wissen Sie, wo ist der Bahnhof?", "Wissen Sie, wo der Bahnhof <b>ist</b>?", "Verb at the end."],
      ["Ich weiß nicht, wenn er kommt.", "Ich weiß nicht, <b>ob</b> er kommt.", "yes/no → ob."],
      ["Ich möchte wissen, wann der Kurs beginnt?", "Ich möchte wissen, wann der Kurs beginnt<b>.</b>", "Statement opening → full stop."],
      ["Er fragt, ob du kommst. (Er fragt mich: „Kommst du?“)", "Er fragt, ob <b>ich</b> komme.", "Change the person when reporting."],
    ],
    tip: "The W-word / ob takes the place of “weil” → the verb goes to the end. Only the opening decides “?” or “.”",
    tryit: { task: "You're at a train station. Write 3 polite indirect questions to a stranger (two with a W-word, one with ob).", model: ["Entschuldigung, können Sie mir sagen, wann der nächste Zug nach Köln fährt?", "Wissen Sie, von welchem Gleis der Zug abfährt?", "Wissen Sie, ob ich in Frankfurt umsteigen muss?"] },
    qs: [
      M("Wo ist der Bahnhof? → Können Sie mir sagen, …", ["wo der Bahnhof ist?", "wo ist der Bahnhof?", "ob der Bahnhof ist?"], "Verb at the end."),
      M("Kommt der Bus pünktlich? → Wissen Sie, …", ["ob der Bus pünktlich kommt?", "wenn der Bus pünktlich kommt?", "kommt der Bus pünktlich?"], "yes/no → ob."),
      M("Which ends with a full stop?", ["Ich möchte wissen, wo du wohnst.", "Weißt du, wo er wohnt.", "Können Sie mir sagen, wo sie wohnt."], "Only a statement opening → full stop."),
      M("Anna fragt mich: „Hast du Zeit?“ → Anna fragt, …", ["ob ich Zeit habe.", "ob du Zeit hast.", "hast du Zeit."], "Change the person: du → ich."),
      F("Weißt du, ___ der Film anfängt? (when)", "wann", "W-word stays."),
      F("Ich weiß nicht, ___ das Geschäft heute geöffnet ist. (whether)", "ob", "whether → ob."),
      F("Können Sie mir sagen, wie ich zum Rathaus ___? (kommen)", "komme", "Verb at the end, ich-form."),
      F("Wissen Sie, ob man hier rauchen ___? (dürfen)", "darf", "Modal at the end."),
      O("Put in order:", "Wissen Sie, wo die nächste Apotheke ist", "W-word + verb at the end.", true),
      O("Put in order:", "Können Sie mir sagen, ob der Zug Verspätung hat", "ob + verb at the end.", true),
      SF("Make it polite with “Können Sie mir sagen, …”: Wann öffnet die Bank?", "Können Sie mir sagen, wann die Bank öffnet", "Verb at the end."),
      SF("Make it polite with “Wissen Sie, …”: Fährt dieser Bus zum Bahnhof?", "Wissen Sie, ob dieser Bus zum Bahnhof fährt", "yes/no → ob."),
    ],
  });

  // ---------------- 39. deshalb / trotzdem ----------------
  C({
    id: "c-trotzdem", n: 39, area: "D", title: "Results and surprises: deshalb and trotzdem", de: "Folge und Gegensatz: deshalb, trotzdem",
    summary: "Es regnet, deshalb bleibe ich zu Hause. · Es regnet, trotzdem gehe ich joggen.",
    ch: [9], notes: [], kb: "Kursbuch p. 109",
    idea: `<p>Two linking words from Kapitel 9 that join two main clauses:</p>
      <ul><li><b>deshalb</b> = <b>that's why, so</b> — the second part is the <b>expected result</b>: <i>Es regnet, <b>deshalb</b> nehme ich einen Schirm.</i></li>
      <li><b>trotzdem</b> = <b>still, anyway, nevertheless</b> — the second part is <b>surprising</b>, against what you'd expect: <i>Es regnet, <b>trotzdem</b> gehe ich joggen.</i></li></ul>
      <p>Both are adverbs that take <b>position 1</b> of their clause, so the <b>verb comes right after</b>, then the subject. They can also stand later in the clause, after the verb: <i>Es regnet. Ich gehe <b>trotzdem</b> joggen.</i></p>
      <p><b>deswegen</b> = deshalb. You'll meet <b>obwohl</b> (although — a Nebensatz with the verb at the end) at B1.</p>`,
    steps: [
      "Expected result → deshalb. Unexpected result → trotzdem.",
      "Comma (or full stop) + deshalb/trotzdem + verb + subject + …",
    ],
    examples: [
      ["Alle spielen schlecht, <b>deshalb</b> haben sie verloren.", "expected"],
      ["Alle spielen schlecht, <b>trotzdem</b> haben sie gewonnen.", "surprising (Kursbuch example)"],
      ["Ich habe keine Zeit, <b>trotzdem</b> komme ich zu deiner Party.", ""],
      ["Der Zug hatte Verspätung, <b>deshalb</b> habe ich den Anschluss verpasst.", ""],
      ["Ich bin müde. Ich gehe <b>trotzdem</b> ins Fitnessstudio.", "later in the clause"],
    ],
    mistakes: [
      ["Es regnet, trotzdem ich gehe spazieren.", "Es regnet, trotzdem <b>gehe ich</b> spazieren.", "Verb right after trotzdem."],
      ["Ich bin krank, trotzdem bleibe ich im Bett.", "Ich bin krank, <b>deshalb</b> bleibe ich im Bett.", "Expected result → deshalb."],
    ],
    tip: "<b>deshalb</b> = “so, of course”. <b>trotzdem</b> = “but still!”. Both: <b>verb next</b>.",
    tryit: { task: "Write 2 sentences with deshalb and 2 with trotzdem about sport or the weather.", model: ["Ich habe heute frei, deshalb gehe ich schwimmen.", "Es ist sehr kalt, deshalb ziehe ich eine Jacke an.", "Das Wetter ist schlecht, trotzdem spielen wir Fußball.", "Ich bin müde, trotzdem gehe ich joggen."] },
    qs: [
      M("Er hat viel gelernt, ___ hat er die Prüfung bestanden.", ["deshalb", "trotzdem", "denn"], "Expected → deshalb."),
      M("Er hat viel gelernt, ___ hat er die Prüfung nicht bestanden.", ["trotzdem", "deshalb", "weil"], "Surprising → trotzdem."),
      M("Ich habe Hunger, ___ esse ich ein Brot.", ["deshalb", "trotzdem", "aber"], "Expected → deshalb."),
      M("Das Hotel war teuer, ___ war es nicht gut.", ["trotzdem", "deshalb", "denn"], "Surprising → trotzdem."),
      M("Which is correct?", ["Es ist spät, trotzdem arbeite ich noch.", "Es ist spät, trotzdem ich arbeite noch.", "Es ist spät, trotzdem noch ich arbeite."], "Verb next."),
      O("Put in order:", "Es schneit, trotzdem fahren wir in die Berge|Es schneit, wir fahren trotzdem in die Berge", "trotzdem + verb."),
      O("Put in order:", "Ich habe den Bus verpasst, deshalb komme ich zu spät|Ich habe den Bus verpasst, ich komme deshalb zu spät", "deshalb + verb."),
      SF("Join with trotzdem: Ich habe wenig Geld. Ich fahre in den Urlaub.", "Ich habe wenig Geld, trotzdem fahre ich in den Urlaub", "Surprising → trotzdem + verb."),
      SF("Join with deshalb: Das Wetter ist schön. Wir grillen im Garten.", "Das Wetter ist schön, deshalb grillen wir im Garten", "Expected → deshalb + verb."),
    ],
  });

  // ---------------- 40. Relative clauses ----------------
  C({
    id: "c-relativ", n: 40, area: "D", title: "Relative clauses: der Mann, der …", de: "Relativsätze im Nominativ und Akkusativ",
    summary: "Give more information about a person or thing: der Film, den ich gesehen habe …",
    ch: [12], notes: ["a2-relative"], kb: "Kursbuch p. 145",
    idea: `<p>A relative clause describes a noun more exactly — like English “the man <b>who</b> lives next door”, “the film <b>that</b> I saw”. German uses <b>der, die, das</b> (the relative pronouns) for “who / which / that”.</p>
      <p>Two decisions:</p>
      <ol><li><b>Gender and number</b> come from the noun you describe: <i>der Mann → der/den, das Bild → das, die Sängerin → die, die Bands → die</i>.</li>
      <li><b>The case</b> comes from the pronoun's job <b>inside the relative clause</b>: is it the subject (<b>Nominativ</b>) or the object (<b>Akkusativ</b>)?</li></ol>
      ${tbl(["", "m", "n", "f", "Pl."], [["Nominativ", "der", "das", "die", "die"], ["Akkusativ", "<b>den</b>", "das", "die", "die"]], "At A2 only the masculine changes (der → den) — same as the article!")}
      <p>A relative clause is a Nebensatz: commas around it, <b>verb at the end</b>. It stands right after (or near) the noun, so it can be in the <b>middle</b> of a sentence: <i>Der Radiosprecher, <b>der in der Sendung eingeschlafen ist</b>, ist jetzt bekannt.</i></p>`,
    steps: [
      "Find the noun you want to describe and its gender (der/das/die/Pl.).",
      "In the new clause, is this noun the subject (does the action)? → Nominativ. Is it the object? → Akkusativ.",
      "Pick der/den/das/die. Comma + pronoun + … + verb at the end (+ comma if the sentence continues).",
    ],
    examples: [
      ["Das ist der Mann, <b>der</b> das Bild gekauft <b>hat</b>.", "der Mann does the buying → Nom"],
      ["Das ist der Mann, <b>den</b> ich <b>kenne</b>.", "ich know him → Akk"],
      ["Das ist das Bild, <b>das</b> billig <b>war</b> / <b>das</b> ich <b>beschreibe</b>.", "neuter: das, das"],
      ["Das ist die Sängerin, <b>die</b> nicht singen <b>konnte</b> / <b>die</b> wir gesehen <b>haben</b>.", "feminine: die, die"],
      ["Das sind die Bands, <b>die</b> sehr bekannt <b>sind</b> / <b>die</b> wir treffen <b>wollen</b>.", "plural: die, die"],
      ["Der Film, <b>den</b> wir gestern gesehen haben, war super.", "relative clause in the middle"],
    ],
    contrast: `<p>With <b>Dativ</b> (after helfen, mit, bei …) the pronoun changes again: <i>der Freund, <b>dem</b> ich helfe · die Freundin, mit <b>der</b> ich spiele · die Leute, <b>denen</b> ich danke</i>. That's mostly B1 — Anuj Sir's notes have the full table.</p>`,
    mistakes: [
      ["Der Mann, der ich kenne, …", "Der Mann, <b>den</b> ich kenne, …", "ich is the subject; der Mann is the object → den."],
      ["Das ist die Frau, die wohnt neben mir.", "Das ist die Frau, die neben mir <b>wohnt</b>.", "Verb at the end."],
      ["Das ist das Buch, was ich lese.", "Das ist das Buch, <b>das</b> ich lese.", "After a noun → das (not was)."],
      ["Der Film den ich gesehen habe war gut.", "Der Film<b>,</b> den ich gesehen habe<b>,</b> war gut.", "Commas around the relative clause."],
    ],
    tip: "Gender from the <b>noun before</b>, case from the <b>clause after</b>. At A2 only <b>der → den</b> can surprise you.",
    tryit: { task: "Describe 3 people or things with relative clauses (e.g. your favourite film, a friend, a singer).", model: ["Mein Lieblingsfilm ist ein Film, der in Berlin spielt.", "Anna ist eine Freundin, die ich seit der Schule kenne.", "Das ist der Sänger, den ich am liebsten höre."] },
    qs: [
      F("Das ist der Lehrer, ___ mir immer hilft.", "der", "He helps → subject → Nom m."),
      F("Das ist der Lehrer, ___ ich gestern gesehen habe.", "den", "I saw him → object → Akk m."),
      F("Das ist das Auto, ___ ich kaufen möchte.", "das", "Akk n = das."),
      F("Wie heißt die Frau, ___ dort steht?", "die", "Nom f."),
      F("Die Bücher, ___ du mir geliehen hast, sind toll.", "die", "Akk Pl. = die."),
      F("Der Pullover, ___ ich trage, war billig.", "den", "I wear it → Akk m."),
      M("Kennst du den Mann, ___ dort wohnt?", ["der", "den", "das"], "He lives there → Nom."),
      M("Das ist ein Film, ___ viele Leute mögen.", ["den", "der", "die"], "People like it → Akk m."),
      M("Which is correct?", ["Das ist die Stadt, die ich am schönsten finde.", "Das ist die Stadt, die ich finde am schönsten.", "Das ist die Stadt, was ich am schönsten finde."], "Verb at the end; die."),
      O("Put in order:", "Das ist die Wohnung, die wir mieten wollen", "Modal at the very end.", true),
      O("Put in order:", "Der Film, den ich gestern gesehen habe, war spannend", "Relative clause in the middle.", true),
      SF("Join with a relative clause: Das ist mein Bruder. Er wohnt in Wien.", "Das ist mein Bruder, der in Wien wohnt", "Nom m → der."),
      SF("Join with a relative clause: Das ist der Kuchen. Ich habe ihn gebacken.", "Das ist der Kuchen, den ich gebacken habe", "Akk m → den."),
    ],
  });

  // ---------------- 41. und, aber, oder, denn, sondern + linking adverbs ----------------
  C({
    id: "c-konnektoren", n: 41, area: "D", title: "Linking words: und, aber, sondern … dann, außerdem", de: "Konnektoren: Position 0 und Position 1",
    summary: "und/aber/oder/denn/sondern don't change the order; dann/danach/außerdem/deshalb take position 1.",
    ch: [9, 10], notes: ["a1-conjunctions"], kb: "Grammatikübersicht p. 152 · Kursbuch p. 125 (Texte besser schreiben)",
    idea: `<p>Linking words make your texts flow (the Kapitel 10 writing checklist asks for words like <i>dann, später, plötzlich</i>). They come in two groups, and the difference is <b>word order</b>:</p>
      <p><b>Group 1 — “position 0”: und, aber, oder, denn, sondern.</b> They stand <b>between</b> two main clauses and <b>don't count</b> as a position. The order after them stays normal: <i>Ich bin müde, <b>aber</b> ich <b>gehe</b> nicht ins Bett.</i> (Some learners remember them as “ADUSO”: aber, denn, und, sondern, oder.)</p>
      <p><b>Group 2 — adverbs in position 1: dann, danach, zuerst, später, außerdem, deshalb, trotzdem, plötzlich, zum Schluss …</b> They <b>are</b> position 1, so the <b>verb comes next</b>: <i>Zuerst <b>frühstücke</b> ich, dann <b>gehe</b> ich zur Arbeit.</i></p>
      <p><b>sondern</b> = “but (instead)”: only after a <b>negation</b> (nicht, kein) when you correct something: <i>Ich trinke <b>keinen</b> Kaffee, <b>sondern</b> Tee.</i> <b>aber</b> = “but” for a contrast/addition: <i>Ich trinke keinen Kaffee, <b>aber</b> ich trinke gern Tee.</i></p>`,
    steps: [
      "und / aber / oder / denn / sondern → just add the next clause in normal order.",
      "dann / danach / zuerst / außerdem / deshalb / trotzdem → this word + verb + subject …",
      "After nicht/kein and you correct it → sondern. Otherwise → aber.",
    ],
    forms: tbl(["Position 0 (no change)", "Position 1 (verb next)"], [["und — and", "zuerst — first"], ["aber — but", "dann / danach — then / after that"], ["oder — or", "später — later"], ["denn — because", "außerdem — also, besides"], ["sondern — but instead", "deshalb — so, that's why"], ["", "trotzdem — still, anyway"], ["", "plötzlich — suddenly"], ["", "zum Schluss — finally"]]),
    examples: [
      ["Ich koche <b>und</b> mein Mann deckt den Tisch.", "position 0"],
      ["Wir können ins Kino gehen <b>oder</b> wir bleiben zu Hause.", "position 0"],
      ["Das ist <b>nicht</b> mein Handy, <b>sondern</b> deins.", "correction after nicht"],
      ["<b>Zuerst</b> habe ich gefrühstückt, <b>dann</b> bin ich zur Arbeit gefahren.", "position 1 → verb next"],
      ["Die Wohnung ist groß. <b>Außerdem</b> hat sie einen Balkon.", "adding information"],
      ["<b>Plötzlich</b> klingelte das Telefon.", "stories"],
    ],
    mistakes: [
      ["…, aber habe ich keine Zeit.", "…, aber <b>ich habe</b> keine Zeit.", "aber = position 0 → normal order: subject, verb."],
      ["Dann ich gehe nach Hause.", "Dann <b>gehe ich</b> nach Hause.", "dann = position 1 → verb next."],
      ["Ich fahre nicht mit dem Bus, aber mit dem Rad.", "…, <b>sondern</b> mit dem Rad.", "Correction after nicht → sondern."],
      ["Außerdem es gibt einen Garten.", "Außerdem <b>gibt es</b> einen Garten.", "Verb next."],
    ],
    tip: "<b>und, aber, oder, denn, sondern</b> are like a bridge (nothing changes). <b>dann, deshalb, außerdem …</b> are like a door — the <b>verb walks in first</b>.",
    tryit: { task: "Write about your morning in 4 sentences using zuerst, dann, danach and zum Schluss.", model: ["Zuerst stehe ich um sieben Uhr auf.", "Dann dusche ich und ziehe mich an.", "Danach frühstücke ich mit meiner Familie.", "Zum Schluss fahre ich mit dem Bus zur Arbeit."] },
    qs: [
      M("Ich trinke keinen Kaffee, ___ Tee.", ["sondern", "aber", "oder"], "Correction after kein → sondern."),
      M("Das Hotel ist teuer, ___ es ist sehr schön.", ["aber", "sondern", "deshalb"], "Contrast → aber."),
      M("Which is correct?", ["Zuerst esse ich, dann gehe ich.", "Zuerst ich esse, dann ich gehe.", "Zuerst esse ich, dann ich gehe."], "Both are position 1 → verb next."),
      M("Which is correct?", ["Ich habe Hunger und ich habe Durst.", "Ich habe Hunger und habe ich Durst.", "Ich habe Hunger und ich Durst habe."], "und → normal order."),
      M("Die Wohnung ist hell. ___ ist sie billig.", ["Außerdem", "Und", "Aber"], "Capital + verb next → außerdem (position 1)."),
      M("Er kommt nicht heute, ___ morgen.", ["sondern", "aber", "denn"], "Correction after nicht → sondern."),
      O("Put in order:", "Danach sind wir ins Museum gegangen|Wir sind danach ins Museum gegangen", "danach + verb.", true),
      O("Put in order:", "Ich mag Pizza, aber ich esse lieber Pasta", "aber → normal order."),
      SF("Correct with sondern: Ich wohne nicht in Berlin. (in Hamburg)", "Ich wohne nicht in Berlin, sondern in Hamburg", "nicht … sondern."),
      SF("Start with “Dann”: Wir essen zusammen.", "Dann essen wir zusammen", "dann + verb + subject."),
    ],
  });

  // ---------------- 42. Negation ----------------
  C({
    id: "c-negation", n: 42, area: "D", title: "Saying no: nicht or kein? and where nicht goes", de: "Negation: nicht und kein",
    summary: "kein for nouns with ein/no article, nicht for everything else — and the position of nicht.",
    ch: [], notes: ["a1-negation"], kb: "Grammatikübersicht p. 152",
    idea: `<p><b>kein</b> = “no / not a / not any”. Use it to negate a <b>noun</b> that would have <b>ein</b> or <b>no article</b>: <i>Ich habe <b>ein</b> Auto → Ich habe <b>kein</b> Auto. Ich habe Zeit → Ich habe <b>keine</b> Zeit.</i> kein takes the same endings as ein (keinen, keinem, keine …).</p>
      <p><b>nicht</b> = “not”. Use it for <b>everything else</b>: verbs, adjectives, nouns with der/die/das or a possessive, names, places: <i>Ich komme <b>nicht</b>. Das ist <b>nicht</b> teuer. Das ist <b>nicht</b> mein Auto.</i></p>
      <p><b>Where does nicht go?</b></p>
      <ul><li>To negate the <b>whole sentence</b>: nicht goes towards the <b>end</b> — after objects and time words, but <b>before</b> the second verb part, adjectives, and place/direction phrases: <i>Ich kenne den Mann <b>nicht</b>. Ich habe ihn <b>nicht</b> gesehen. Er ist <b>nicht</b> nett. Wir fahren <b>nicht</b> nach Berlin.</i></li>
      <li>To negate <b>one part</b> (often with a correction): nicht goes <b>right before</b> that part: <i>Ich fahre <b>nicht</b> morgen, sondern übermorgen.</i></li></ul>`,
    steps: [
      "Noun with ein or no article? → kein (+ ein-ending).",
      "Anything else → nicht.",
      "nicht for the whole sentence: after the object/time, before the infinitive/Partizip/prefix, adjective or place.",
    ],
    forms: tbl(["Positive", "Negative"], [["Ich habe <b>einen</b> Bruder.", "Ich habe <b>keinen</b> Bruder."], ["Ich brauche Hilfe.", "Ich brauche <b>keine</b> Hilfe."], ["Ich komme.", "Ich komme <b>nicht</b>."], ["Ich kann schwimmen.", "Ich kann <b>nicht</b> schwimmen."], ["Ich habe ihn gesehen.", "Ich habe ihn <b>nicht</b> gesehen."], ["Ich rufe dich an.", "Ich rufe dich <b>nicht</b> an."], ["Das Essen ist gut.", "Das Essen ist <b>nicht</b> gut."], ["Ich wohne in Köln.", "Ich wohne <b>nicht</b> in Köln."]]) +
      tbl(["Phrase", "Meaning"], [["nicht mehr / kein … mehr", "not any more: Ich rauche <b>nicht mehr</b>. Ich habe <b>kein</b> Geld <b>mehr</b>."], ["noch nicht / noch kein", "not yet: Ich bin <b>noch nicht</b> fertig. Ich habe <b>noch keine</b> Wohnung."], ["nie", "never: Ich trinke <b>nie</b> Alkohol."], ["nichts / niemand", "nothing / no one (concept 24)"]]),
    examples: [
      ["Hast du Kinder? — Nein, ich habe <b>keine</b> Kinder.", ""],
      ["Kommst du mit? — Nein, ich habe <b>keine</b> Lust.", ""],
      ["Ich verstehe das <b>nicht</b>.", ""],
      ["Ich habe heute <b>keine</b> Zeit, ich komme <b>nicht</b>.", "both in one sentence"],
      ["Kommst du <b>nicht</b>? — <b>Doch</b>, ich komme!", "doch = yes, to a negative question"],
    ],
    contrast: `<p><b>doch:</b> to answer “yes” to a <b>negative</b> question, say <b>doch</b>, not ja: <i>Hast du keinen Hunger? — <b>Doch</b>! (= Yes, I am hungry.)</i></p>`,
    mistakes: [
      ["Ich habe nicht Zeit.", "Ich habe <b>keine</b> Zeit.", "Noun without article → kein."],
      ["Ich habe nicht ein Auto.", "Ich habe <b>kein</b> Auto.", "ein + noun → kein."],
      ["Ich habe nicht ihn gesehen.", "Ich habe ihn <b>nicht</b> gesehen.", "nicht after the object, before the Partizip."],
      ["Ich nicht komme.", "Ich komme <b>nicht</b>.", "nicht after the verb."],
      ["Hast du keine Zeit? — Ja, ich habe Zeit.", "<b>Doch</b>, ich habe Zeit.", "Yes to a negative question → doch."],
    ],
    tip: "Can you put <b>ein</b> in front of it (or is there no article)? → <b>kein</b>. Otherwise → <b>nicht</b>.",
    qs: [
      M("Ich habe ___ Hunger.", ["keinen", "nicht", "kein"], "der Hunger, no article → keinen."),
      M("Ich habe ___ Geschwister.", ["keine", "nicht", "keinen"], "Plural, no article → keine."),
      M("Das ist ___ mein Schlüssel.", ["nicht", "kein", "keinen"], "With a possessive → nicht."),
      M("Ich spiele ___ Tennis. (any more)", ["nicht mehr", "kein mehr", "nie mehr kein"], "not any more → nicht mehr."),
      M("Which is correct?", ["Ich habe den Film nicht gesehen.", "Ich habe nicht den Film gesehen.", "Ich nicht habe den Film gesehen."], "nicht before the Partizip."),
      M("Which is correct?", ["Er wohnt nicht in München.", "Er wohnt in München nicht.", "Er nicht wohnt in München."], "nicht before the place."),
      M("Bist du nicht müde? — ___, ich bin sehr müde!", ["Doch", "Ja", "Nein"], "Yes to a negative question → doch."),
      F("Ich habe ___ Auto. (no car)", "kein", "das Auto → kein."),
      F("Ich verstehe dich ___.", "nicht", "Verb negation → nicht."),
      F("Wir haben noch ___ Wohnung gefunden. (not yet a)", "keine", "noch keine."),
      O("Put in order:", "Ich kann heute leider nicht kommen|Leider kann ich heute nicht kommen|Heute kann ich leider nicht kommen", "nicht before the infinitive.", true),
      SF("Make negative: Ich habe einen Termin.", "Ich habe keinen Termin", "einen → keinen."),
      SF("Make negative: Ich rufe ihn an.", "Ich rufe ihn nicht an", "nicht before the prefix."),
    ],
  });

  // ================= F. BEYOND A2 =================
  C({
    id: "c-passiv", n: 55, area: "F", title: "The passive (preview)", de: "Passiv: wird gemacht",
    summary: "Das Haus wird gebaut. — when the action matters more than who does it. Netzwerk teaches it at B1.",
    ch: [], notes: ["a2-passive"], kb: "Anuj Sir's typed notes p. 66–68 · not in Netzwerk neu A2",
    idea: `<p>Most sentences say <b>who</b> does something (active): <i>Der Bäcker <b>backt</b> das Brot.</i> In the <b>passive</b>, the person doing it isn't important or isn't known — the <b>action</b> is the focus: <i>Das Brot <b>wird</b> jeden Morgen <b>gebacken</b>.</i> (The bread is baked every morning.)</p>
      <p>How it works: <b>werden</b> (position 2) + <b>Partizip II</b> (end). The old object becomes the new subject. If you want to say who did it, add <b>von + Dativ</b>: <i>Das Brot wird <b>vom</b> Bäcker gebacken.</i></p>
      <p>This is B1 grammar in Netzwerk, and Anuj Sir's notes cover it. At A2 you mainly need to <b>recognise</b> it on signs, in news and instructions: <i>Hier <b>wird</b> gebaut. Die Tür <b>wird</b> um 22 Uhr <b>geschlossen</b>. Das Museum <b>wurde</b> 1902 <b>eröffnet</b>.</i></p>`,
    steps: ["Take the object of the active sentence → it becomes the subject (Nominativ).", "werden in position 2 (present: wird/werden; past: wurde/wurden).", "Partizip II at the end. Optional: von + Dativ for the doer."],
    forms: tbl(["Tense", "Example"], [["Präsens", "Das Auto <b>wird</b> repariert."], ["Präteritum", "Das Auto <b>wurde</b> repariert."], ["Perfekt", "Das Auto <b>ist</b> repariert <b>worden</b>. (worden, not geworden!)"], ["with a modal", "Das Auto <b>muss</b> repariert <b>werden</b>."]]),
    examples: [
      ["In Deutschland <b>wird</b> viel Kaffee <b>getrunken</b>.", "A lot of coffee is drunk in Germany."],
      ["Die Briefe <b>werden</b> morgen <b>verschickt</b>.", "plural → werden"],
      ["Das Schloss <b>wurde</b> ab 1869 <b>gebaut</b>.", "past (Neuschwanstein, Kapitel 12)"],
    ],
    mistakes: [["Das Auto ist repariert.", "Das Auto <b>wird</b> repariert.", "Passive process = werden (ist repariert describes the result)."], ["Das Auto ist repariert geworden.", "Das Auto ist repariert <b>worden</b>.", "Passive Perfekt uses worden."]],
    qs: [
      M("“The house is being built.”", ["Das Haus wird gebaut.", "Das Haus ist bauen.", "Das Haus baut."], "werden + Partizip II."),
      M("Passive past: Das Museum ___ 1902 eröffnet.", ["wurde", "wird", "war"], "Präteritum → wurde."),
      M("Who did it? Das Bild wurde ___ Picasso gemalt.", ["von", "durch den", "mit"], "von + Dativ."),
      F("Die Fenster ___ jeden Freitag geputzt. (present)", "werden", "Plural → werden."),
      F("Das Paket ist gestern gebracht ___.", "worden", "Passive Perfekt → worden."),
      SF("Make passive (present): Man repariert das Auto.", "Das Auto wird repariert", "Object → subject; wird + Partizip."),
    ],
  });
})();
