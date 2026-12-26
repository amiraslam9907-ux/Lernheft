/* Lernheft content: A2 concepts — area E (communication). Phrases from the Netzwerk neu A2 Redemittel
   (Kursbuch chapters + appendix) and the Redemittel lists in Fit fürs Goethe-Zertifikat A2 (p. 92–93, 122–123). */
(function () {
  const LH = window.LH;
  const { tbl, M, F, O, SF } = LH;
  const C = LH.CONCEPT;
  const ph = (rows, cap) => tbl(["German", "English / when"], rows, cap);

  // ---------------- 43. Talking about yourself ----------------
  C({
    id: "c-e-person", n: 43, area: "E", title: "Talking about yourself and your past", de: "Sich vorstellen · von sich erzählen",
    summary: "Name, origin, family, job, hobbies, languages — and what you did. Goethe Sprechen Teil 1 and 2.",
    ch: [1, 2, 10], notes: ["a1-phrases"], kb: "Kursbuch p. 17 · Fit fürs A2 p. 95–113, 122–123",
    idea: `<p>In the Goethe A2 <b>Sprechen Teil 1</b> you ask and answer questions about yourself using word cards (e.g. <i>Geburtstag? Wohnort? Beruf? Hobby?</i>). In <b>Teil 2</b> you talk for about a minute about your life (e.g. <i>Was machen Sie am Wochenende?</i>). Both need the same building blocks:</p>
      <ul><li><b>Present facts</b> (who you are now) → Präsens.</li><li><b>Your story</b> (school, training, moving) → Perfekt + war/hatte (concept 4).</li><li><b>Reasons</b> → weil / denn (concept 34).</li><li><b>Frequency</b> → immer, meistens, oft, manchmal, selten, nie.</li></ul>
      <p>A good answer is <b>more than one sentence</b>: fact + detail + reason. <i>Ich spiele gern Fußball. Ich spiele jeden Samstag in einem Verein, weil ich gern mit anderen Sport mache.</i></p>`,
    steps: [
      "Answer the question directly (one sentence).",
      "Add a detail: when, where, with whom, how often.",
      "Add a reason or feeling: …, weil … / Das macht mir Spaß.",
      "Ask back if it's a conversation: Und du? / Und Sie?",
    ],
    forms: ph([
      ["Ich heiße … / Mein Name ist …", "name"], ["Ich komme aus … und lebe jetzt in …", "origin / where you live"], ["Ich bin … Jahre alt. / Ich habe am … Geburtstag.", "age / birthday"],
      ["Ich bin verheiratet / ledig / geschieden. Ich habe zwei Kinder.", "family"], ["Ich arbeite als … bei … / Ich bin … von Beruf.", "job"],
      ["Ich habe eine Ausbildung zum / zur … gemacht. / Ich habe … studiert.", "training / studies"], ["Ich spreche … und ein bisschen Deutsch. / Ich spreche fließend …", "languages"],
      ["In meiner Freizeit … gern … / Mein Hobby ist …", "free time"], ["Am Wochenende … ich meistens …", "routine"],
      ["Früher habe ich in … gewohnt. 2019 bin ich nach … gezogen.", "your story"], ["Als Kind war ich … / musste ich …", "childhood"],
    ], "Fragen zur Person and von sich erzählen"),
    examples: [
      ["Wo wohnen Sie? — Ich wohne in Pune, aber ich komme aus Delhi. Ich wohne seit drei Jahren dort.", "fact + detail"],
      ["Was ist Ihr Hobby? — Ich koche sehr gern, am liebsten indisches Essen. Am Wochenende koche ich oft für Freunde.", "fact + detail + frequency"],
      ["Was haben Sie letztes Wochenende gemacht? — Ich war in München. Ich habe ein Museum besucht und bin viel spazieren gegangen.", "past: war + Perfekt"],
    ],
    contrast: `<p><b>Sie or du?</b> In the exam you speak with another candidate — the cards often use <b>Sie</b>; follow what the examiner says. With strangers and in offices always <b>Sie</b>; with friends, family, children and in most student groups <b>du</b>.</p>`,
    mistakes: [
      ["Ich habe 25 Jahre.", "Ich <b>bin</b> 25 (Jahre alt).", "Age uses sein, not haben."],
      ["Ich arbeite wie Ingenieur.", "Ich arbeite <b>als</b> Ingenieur.", "as (a job) = als."],
      ["Ich wohne in Berlin seit 2 Jahren.", "Ich wohne <b>seit 2 Jahren in Berlin</b>.", "Time before place; seit + present."],
      ["Ich bin ein Lehrer.", "Ich bin <b>Lehrer</b>.", "No article with jobs."],
    ],
    tip: "Prepare a 1-minute “me” text in the Perfekt + Präsens and practise it aloud until it's automatic. It fits many Teil 2 topics.",
    tryit: { task: "Introduce yourself in 5–6 sentences: name, origin, where you live, job/studies, hobbies, and one thing you did last year.", model: ["Ich heiße Ravi und komme aus Indien.", "Ich wohne seit zwei Jahren in Pune.", "Ich bin Ingenieur von Beruf und arbeite bei einer IT-Firma.", "In meiner Freizeit spiele ich gern Cricket und lese Bücher.", "Letztes Jahr habe ich mit dem Deutschkurs angefangen, weil ich in Deutschland arbeiten möchte."] },
    qs: [
      M("Card: “Beruf?” — The best question:", ["Was sind Sie von Beruf?", "Wer ist Ihr Beruf?", "Wie viel Beruf haben Sie?"], "Was sind Sie von Beruf? / Was machen Sie beruflich?"),
      M("Card: “Geburtstag?” — The best question:", ["Wann haben Sie Geburtstag?", "Wo ist Ihr Geburtstag?", "Wie alt Geburtstag?"], "Wann haben Sie Geburtstag?"),
      M("Card: “Sprachen?” — The best question:", ["Welche Sprachen sprechen Sie?", "Was für Sprachen sind Sie?", "Wie sprechen Sie?"], "Welche Sprachen sprechen Sie?"),
      M("“I work as a nurse.”", ["Ich arbeite als Krankenpfleger.", "Ich arbeite wie Krankenpfleger.", "Ich arbeite ein Krankenpfleger."], "als + job, no article."),
      M("Most natural spoken past: “Last year I moved to Berlin.”", ["Letztes Jahr bin ich nach Berlin gezogen.", "Letztes Jahr ich bin nach Berlin gezogen.", "Letztes Jahr zog ich nach Berlin gezogen."], "Perfekt, verb 2nd; ziehen (move) → sein."),
      M("Which is the best exam answer to “Was machen Sie am Wochenende?”", ["Am Samstag gehe ich meistens schwimmen, weil das gut für den Rücken ist. Am Sonntag besuche ich oft meine Eltern.", "Schwimmen.", "Ich mache Wochenende."], "Fact + detail + reason."),
      F("Ich habe eine Ausbildung ___ Koch gemacht. (zu + dem)", "zum", "Ausbildung zum (m) / zur (f)."),
      F("Ich lerne ___ einem Jahr Deutsch.", "seit", "seit + present tense."),
      O("Put in order:", "Ich komme aus Indien und wohne jetzt in Köln", "und → normal order."),
      O("Put in order:", "In meiner Freizeit spiele ich gern Gitarre|Ich spiele in meiner Freizeit gern Gitarre", "Verb 2nd.", true),
    ],
  });

  // ---------------- 44. Making plans ----------------
  C({
    id: "c-e-plan", n: 44, area: "E", title: "Making plans together", de: "Sich verabreden · gemeinsam etwas planen",
    summary: "Suggest, accept, decline with a reason, make a counter-suggestion, move an appointment. Goethe Sprechen Teil 3.",
    ch: [1, 9, 11], notes: [], kb: "Kursbuch p. 17, 109, 135 · Fit fürs A2 p. 93, 114–121",
    idea: `<p>In the Goethe A2 <b>Sprechen Teil 3</b> you and your partner each have a <b>diary page</b> with appointments, and you have to find a time to do something together (e.g. visit a friend in hospital, buy a present). It's a real conversation: you <b>suggest</b>, <b>react</b>, <b>give reasons</b> and <b>agree</b> in the end. The same skills work for every-day plans and for Schreiben (answering an invitation).</p>
      <p>The pattern is always: <b>suggestion → reaction (yes / no + reason) → new suggestion → agreement</b>.</p>`,
    steps: [
      "Suggest: Wollen wir … ? / Wir könnten … / Hast du am … Zeit?",
      "React: yes → Gute Idee! / Ja, das passt mir. — no → Leider kann ich nicht, ich muss … / Da habe ich schon einen Termin.",
      "Counter-suggestion: Wie wäre es mit …? / Geht es auch am …? / Wollen wir nicht lieber …?",
      "Agree and confirm: Gut, dann treffen wir uns am … um … vor/bei …",
    ],
    forms: ph([
      ["Hast du / Haben Sie am Samstag Zeit?", "asking if free"], ["Wollen wir zusammen ins Kino gehen? / Gehen wir zusammen …?", "suggest (Kapitel 1)"], ["Wir könnten … / Ich habe eine Idee: Wir …", "suggest (Kapitel 9, 11)"], ["Hast du Lust, … ?", "Do you fancy …?"], ["Darf ich etwas vorschlagen?", "May I suggest something?"],
      ["Gute Idee! / Einverstanden. / Oh ja, gern. / Klar, gern.", "accept"], ["Ja, das passt mir gut. / Ja, da kann ich.", "the time is OK"],
      ["Tut mir leid, da kann ich leider nicht. Ich muss …", "decline + reason"], ["Schade, am … geht es leider nicht.", "decline"], ["Ich möchte gern, aber …", "decline politely"], ["Nee, lieber nicht. / Das finde ich nicht so gut.", "decline (informal)"],
      ["Wie wäre es mit Freitag? / Geht es auch am Freitag?", "counter-suggestion"], ["Wollen wir nicht lieber …? / Wir könnten doch auch …", "counter-suggestion (Kapitel 11)"],
      ["Passt dir / Ihnen 15 Uhr? / Geht das bei dir?", "checking"], ["Können wir den Termin verschieben?", "move an appointment"],
      ["Gut, dann treffen wir uns am Samstag um 3 vor dem Kino.", "confirm"], ["Kümmerst du dich um …? / Denkst du an …?", "share tasks"],
    ], "Kursbuch Kapitel 1, 9, 11 and Fit fürs A2 Redemittel"),
    examples: [
      ["A: Wollen wir am Samstag zusammen Pizza essen gehen?", ""],
      ["B: Am Samstag kann ich leider nicht, da muss ich arbeiten. Wie wäre es mit Sonntag?", "decline + reason + counter-suggestion"],
      ["A: Sonntag passt mir gut. Um wie viel Uhr?", ""],
      ["B: Geht es um 19 Uhr?", ""],
      ["A: Ja, super. Dann treffen wir uns um 19 Uhr vor dem Restaurant.", "confirm"],
    ],
    contrast: `<p><b>Wollen wir …?</b> (Shall we …?) is a friendly suggestion, not “Do we want …?”. <b>Lass uns …</b> (Let's …) is also common in speech: <i>Lass uns doch ins Theater gehen!</i></p>`,
    mistakes: [
      ["Ich kann nicht.", "Ich kann <b>leider</b> nicht, <b>weil ich arbeiten muss</b>.", "In the exam always give a reason — it shows grammar and keeps the conversation going."],
      ["Hast du Zeit am Samstag um 3?", "Hast du am Samstag um 3 Zeit?", "Zeit usually goes at the end."],
      ["Wir treffen uns in 7 Uhr.", "Wir treffen uns <b>um</b> 7 Uhr.", "Clock → um."],
    ],
    tip: "In Teil 3 don't just accept the first suggestion — the examiners want to hear <b>suggest → decline with reason → counter-suggestion → agree</b>.",
    tryit: { task: "Your friend invites you to a concert on Friday at 8 pm, but you have to work. Write your reply: decline politely with a reason and suggest another day.", model: ["Danke für die Einladung, ich würde gern mitkommen!", "Leider kann ich am Freitag nicht, weil ich bis 21 Uhr arbeiten muss.", "Wie wäre es mit Samstag? Gibt es da auch ein Konzert?", "Dann können wir vorher zusammen essen gehen."] },
    qs: [
      M("You accept a suggestion:", ["Gute Idee, das machen wir!", "Tut mir leid, da kann ich nicht.", "Wollen wir nicht lieber …?"], "Accepting."),
      M("You decline politely:", ["Am Montag kann ich leider nicht, da habe ich einen Arzttermin.", "Nein.", "Ich will nicht mit dir."], "leider + reason."),
      M("A counter-suggestion:", ["Wie wäre es mit Donnerstag?", "Das passt mir gut.", "Einverstanden."], "Wie wäre es mit …?"),
      M("“Shall we go swimming?”", ["Wollen wir schwimmen gehen?", "Wollen wir schwimmen gegangen?", "Möchten wir schwimmen gehen?"], "Wollen wir …? = Shall we …?"),
      M("“Does 3 o'clock suit you?” (du)", ["Passt dir 15 Uhr?", "Passt du 15 Uhr?", "Passt dich 15 Uhr?"], "passen + Dativ."),
      M("You need to move an appointment:", ["Können wir den Termin verschieben?", "Können wir den Termin verlieren?", "Können wir den Termin verpassen?"], "verschieben = postpone."),
      M("You confirm the plan:", ["Gut, dann treffen wir uns um 8 am Bahnhof.", "Gut, dann wir treffen uns um 8 am Bahnhof.", "Gut, dann treffen uns wir um 8 am Bahnhof."], "dann + verb + subject."),
      F("Hast du ___, am Sonntag wandern zu gehen? (fancy)", "Lust", "Hast du Lust, …?"),
      F("Am Freitag geht es leider nicht. Geht es ___ am Samstag?", "auch", "Geht es auch am …?"),
      O("Put in order:", "Wollen wir am Wochenende zusammen kochen", "Wollen wir …?", true),
      O("Put in order:", "Am Montag kann ich leider nicht, weil ich arbeiten muss", "decline + weil.", true),
    ],
  });

  // ---------------- 45. Opinions ----------------
  C({
    id: "c-e-opinion", n: 45, area: "E", title: "Giving your opinion, agreeing and disagreeing", de: "Meinung sagen · zustimmen · widersprechen",
    summary: "Ich finde … · Ich bin der Meinung, dass … · Das stimmt. · Das sehe ich anders. · Vorteile und Nachteile.",
    ch: [2, 3, 7], notes: [], kb: "Kursbuch p. 27, 37, 89 · Fit fürs A2 p. 92",
    idea: `<p>At A2 you should be able to say <b>what you think</b>, <b>react</b> to someone else's opinion and name <b>advantages and disadvantages</b> (Kapitel 2, 3 and 7 — e.g. about school uniforms, smartphones or cars in the city).</p>
      <p>A strong opinion has three parts: <b>opinion → reason → example</b>. <i>Ich finde Schuluniformen gut, <b>weil</b> alle gleich aussehen. <b>Zum Beispiel</b> gibt es dann keinen Stress wegen Marken-Kleidung.</i></p>
      <p>Grammar you use: <b>dass</b> (concept 35), <b>weil/denn</b> (34), <b>Komparativ</b> (21).</p>`,
    steps: ["State your opinion (Ich finde … / Ich glaube, dass …).", "Give a reason (weil / denn).", "Add an example or experience (Zum Beispiel … / Bei mir war das …).", "React to others: agree or disagree politely, then say why."],
    forms: ph([
      ["Ich finde … gut / schlecht / wichtig.", "opinion"], ["Ich glaube / denke / meine, dass …", "opinion + dass"], ["Ich bin der Meinung, dass …", "my opinion is that (Kapitel 7)"], ["Meiner Meinung nach ist …", "in my opinion (+ verb next)"], ["…, finde ich. / Das ist meine Meinung.", "end of an opinion"],
      ["Ich bin für … / dafür, weil …", "for it"], ["Ich bin gegen … / dagegen, weil …", "against it"], ["Für mich ist … praktisch / sinnvoll / unpraktisch.", "evaluation"],
      ["Das stimmt. / Das ist richtig. / Genau. / Da hast du recht.", "agree"], ["Das sehe ich auch so.", "agree"],
      ["Das stimmt nicht. / Das sehe ich anders. / So einfach ist das nicht.", "disagree (Kapitel 2)"], ["Ich bin nicht sicher. / Ja, aber …", "partly agree"],
      ["Ein Vorteil / Nachteil ist, dass …", "advantage / disadvantage"], ["Auf der einen Seite …, auf der anderen Seite …", "on one hand … on the other"],
      ["Das kann ich gut verstehen. / Das kenne ich auch. / Das war bei mir auch so.", "commenting (Kapitel 2)"], ["Das überrascht mich, weil …", "surprise"],
    ]),
    examples: [
      ["Ich bin der Meinung, dass man in der Stadt kein Auto braucht. Mit dem Fahrrad ist man oft schneller.", "opinion + reason"],
      ["Ein Vorteil von E-Books ist, dass sie leicht sind. Ein Nachteil ist, dass man einen Akku braucht.", "pros and cons"],
      ["Das sehe ich anders. Für mich ist ein Auto sehr praktisch, weil ich auf dem Land wohne.", "disagree + reason"],
      ["Meiner Meinung nach <b>sollten</b> Kinder kein Smartphone haben.", "Meiner Meinung nach = position 1 → verb next"],
    ],
    mistakes: [
      ["Ich stimme mit dir zu.", "Ich <b>stimme dir zu</b>. / Da hast du recht.", "zustimmen + Dativ, no mit."],
      ["Meiner Meinung nach es ist gut.", "Meiner Meinung nach <b>ist es</b> gut.", "Position 1 → verb next."],
      ["Ich denke, dass es ist gut.", "Ich denke, dass es gut <b>ist</b>.", "dass → verb last."],
      ["Ich habe recht mit dir.", "<b>Du hast recht.</b>", "You're right = Du hast recht."],
    ],
    tip: "Memorise one opinion frame: <b>Ich bin der Meinung, dass … , weil … . Zum Beispiel …</b> — it works for any topic.",
    tryit: { task: "Give your opinion: Should cars be banned from city centres? Write 4 sentences with an opinion, a reason, an advantage and a disadvantage.", model: ["Ich bin der Meinung, dass Autos in der Innenstadt keine gute Idee sind.", "Ich finde das gut, weil die Luft dann sauberer ist.", "Ein Vorteil ist, dass es weniger Lärm gibt.", "Ein Nachteil ist aber, dass alte Menschen dann vielleicht schwer in die Stadt kommen."] },
    qs: [
      M("You agree:", ["Da hast du recht.", "Das sehe ich anders.", "So einfach ist das nicht."], "Agreeing."),
      M("You disagree politely:", ["Das sehe ich anders.", "Genau.", "Das stimmt."], "Disagreeing."),
      M("Which is correct?", ["Meiner Meinung nach ist das zu teuer.", "Meiner Meinung nach das ist zu teuer.", "Meiner Meinung das ist nach zu teuer."], "Position 1 → verb next."),
      M("“I'm against it.”", ["Ich bin dagegen.", "Ich bin gegen es.", "Ich bin dafür."], "da + gegen."),
      M("Which phrase introduces a disadvantage?", ["Ein Nachteil ist, dass …", "Ein Vorteil ist, dass …", "Das kenne ich auch."], "Nachteil = disadvantage."),
      M("A comment on a friend's post about strict teachers:", ["Das kenne ich auch. Meine Lehrer waren auch sehr streng.", "Das kenne ich auch. Meine Lehrer sind streng gewesen werden.", "Kenne ich das auch."], "Das kenne ich auch + experience."),
      F("Ich bin der ___, dass Sport wichtig ist.", "Meinung", "Ich bin der Meinung, dass …"),
      F("Das ___ nicht! Der Film war super.", "stimmt", "Das stimmt nicht."),
      O("Put in order:", "Ich finde es gut, dass es hier viele Radwege gibt", "dass → verb at the end."),
      O("Put in order:", "Ein Vorteil ist, dass man schneller ist", "Ein Vorteil ist, dass …", true),
    ],
  });

  // ---------------- 46. Feelings ----------------
  C({
    id: "c-e-feelings", n: 46, area: "E", title: "Feelings: congratulating, thanking, joy, regret", de: "Gefühle ausdrücken · gratulieren · sich bedanken",
    summary: "Herzlichen Glückwunsch! · Vielen Dank für … · Das tut mir leid. · So ein Pech! · Wahnsinn!",
    ch: [4, 9, 11], notes: [], kb: "Kursbuch p. 53, 109, 135 · Fit fürs A2 p. 92",
    idea: `<p>Kapitel 4, 9 and 11 are full of short reactions. They make you sound natural, and they're perfect for <b>cards, messages and e-mails</b> in Schreiben.</p>
      <p>Most of them are <b>fixed phrases</b> — learn them as blocks, don't build them word by word. Watch the prepositions: <i>gratulieren <b>zu</b> + Dat</i>, <i>danken <b>für</b> + Akk</i>, <i>sich freuen <b>auf / über</b> + Akk</i>.</p>`,
    steps: ["Choose the situation: good news, bad news, thanks, an event.", "Pick a fixed phrase.", "Add one sentence of detail: Ich freue mich so für dich! / Das ist ja toll, dass …"],
    forms: ph([
      ["Herzlichen Glückwunsch zum Geburtstag / zur Hochzeit / zur Prüfung!", "congratulations (zum = m/n, zur = f)"], ["Alles Gute! / Alles Liebe! / Viel Glück! / Viel Erfolg!", "good wishes"], ["Wir gratulieren dir / euch / Ihnen sehr herzlich zu …", "formal congratulations"],
      ["Vielen Dank / Herzlichen Dank / Tausend Dank für …", "thanks + für + Akk"], ["Danke, dass du an mich gedacht hast.", "thanks (Fit fürs A2)"],
      ["Das ist ja toll! / So ein Glück! / Ich freue mich riesig!", "joy"], ["Das gibt's doch nicht! / Wahnsinn! / Einfach genial!", "amazement, enthusiasm (Kapitel 9)"],
      ["Das tut mir (wirklich) leid. / Schade! / So ein Pech!", "regret, bad luck"], ["Oh je, du Arme / du Armer! / Ach, Mensch, das ist ja blöd!", "sympathy (Kapitel 11)"],
      ["Das macht doch nichts. / Keine Sorge. / Das ist nicht so schlimm.", "comforting"], ["Hoffentlich klappt es! / Das nächste Mal klappt es bestimmt.", "hope"],
      ["So ein Mist! / Das kann doch nicht wahr sein!", "disappointment (informal)"], ["Oh, ist das peinlich! / Das tut mir schrecklich leid!", "embarrassment (Kapitel 4)"],
    ]),
    examples: [
      ["Liebe Sara, herzlichen Glückwunsch <b>zur</b> bestandenen Prüfung! Ich freue mich so für dich!", "card"],
      ["Vielen Dank <b>für</b> die Einladung zu deiner Party. Ich komme sehr gern!", "thanks"],
      ["Du hast deinen Schlüssel verloren? So ein Pech! Das tut mir leid.", "sympathy"],
      ["Entschuldige, ich habe dein Glas kaputt gemacht. — Das macht doch nichts!", "comforting"],
    ],
    mistakes: [
      ["Glückwunsch für deinen Geburtstag", "Glückwunsch <b>zum</b> Geburtstag", "gratulieren / Glückwunsch zu + Dativ."],
      ["Danke für deine Hilfe zu …", "Danke <b>für</b> deine Hilfe.", "danken für + Akk."],
      ["Es tut mich leid.", "Es tut <b>mir</b> leid.", "leidtun + Dativ."],
      ["Ich bin leid.", "Es tut mir leid.", "“I'm sorry” = Es tut mir leid."],
    ],
    tip: "<b>zu</b> for congratulations, <b>für</b> for thanks: <i>Glückwunsch <b>zum</b> …, Danke <b>für</b> …</i>",
    tryit: { task: "Write a short card (3–4 sentences) to a colleague who has a new baby: congratulate, wish something, and say thank you for the invitation to visit.", model: ["Liebe Maria, herzlichen Glückwunsch zur Geburt von eurem Sohn!", "Wir wünschen euch alles Gute und viel Freude mit dem Baby.", "Vielen Dank für die Einladung, wir besuchen euch gern nächste Woche.", "Viele Grüße, Ravi"] },
    qs: [
      M("Your friend passed the driving test:", ["Herzlichen Glückwunsch zur Prüfung!", "Das tut mir leid.", "So ein Pech!"], "Congratulations."),
      M("Your friend lost his wallet:", ["So ein Pech! Das tut mir leid.", "Herzlichen Glückwunsch!", "Das ist ja toll!"], "Sympathy."),
      M("Someone apologises for a small accident. You say:", ["Das macht doch nichts.", "Das gibt's doch nicht!", "Viel Erfolg!"], "Comforting."),
      M("Herzlichen Glückwunsch ___ Hochzeit!", ["zur", "zum", "für die"], "die Hochzeit → zu der = zur."),
      M("Herzlichen Glückwunsch ___ Geburtstag!", ["zum", "zur", "für"], "der Geburtstag → zum."),
      M("Vielen Dank ___ das Geschenk!", ["für", "zu", "über"], "danken für."),
      M("“I'm sorry.”", ["Es tut mir leid.", "Ich bin leid.", "Es tut mich leid."], "leidtun + Dativ."),
      M("Your team lost the final. You're disappointed:", ["So ein Mist! Das kann doch nicht wahr sein!", "Einfach genial!", "Hoffentlich klappt es!"], "Disappointment."),
      F("Ich wünsche dir viel ___ bei der Prüfung! (success)", "Erfolg|Glück", "Viel Erfolg / Viel Glück!"),
      F("Danke, ___ du an mich gedacht hast!", "dass", "Danke, dass …"),
    ],
  });

  // ---------------- 47. Requests, favours, complaints, apologies ----------------
  C({
    id: "c-e-request", n: 47, area: "E", title: "Asking politely, complaining, apologising", de: "Höflich bitten · sich beschweren · sich entschuldigen",
    summary: "Könnten Sie bitte …? · Könntest du mir einen Gefallen tun? · Es stört mich, wenn … · Das kommt nicht mehr vor.",
    ch: [5, 10], notes: [], kb: "Kursbuch p. 63, 125 · Fit fürs A2 p. 92",
    idea: `<p>Living with neighbours, flatmates and colleagues means asking for things, complaining sometimes and saying sorry (Kapitel 5 and 10). German politeness relies on the <b>Konjunktiv II</b> (concept 13) and on small words like <b>bitte, mal, vielleicht</b>.</p>
      <p>A polite complaint has three steps: <b>polite opening → the problem → a request</b>: <i>Entschuldigung, Frau Kurz. Ihre Musik ist sehr laut, und ich muss morgen früh arbeiten. Könnten Sie sie bitte etwas leiser machen?</i></p>`,
    steps: ["Open politely: Entschuldigung, … / Hallo Herr …, ich hätte eine Bitte.", "Say what you need or what the problem is.", "Make a request with Könnten Sie / Könntest du … bitte …?", "React: yes → Ja, gern. / Kein Problem. — no → Das geht leider nicht, weil …"],
    forms: ph([
      ["Könnten Sie mir bitte helfen? / Könnten Sie bitte …?", "polite request"], ["Könnten Sie mir einen Gefallen tun?", "Could you do me a favour?"], ["Ich hätte eine Bitte: …", "I have a request"], ["Ich wollte Sie fragen, ob …", "I wanted to ask if …"],
      ["Ja, gern. / Kein Problem! / Natürlich, das mache ich gern.", "saying yes"], ["Schade, das geht leider nicht.", "saying no"],
      ["Entschuldigung, könnten Sie bitte … ?", "complaint, polite"], ["Es stört mich, wenn … / Das geht wirklich nicht.", "complaint, stronger"], ["Sie können doch nicht einfach …!", "complaint, strong"],
      ["Das tut mir leid. / Entschuldigung. / Verzeihung.", "apologising"], ["Entschuldigen Sie bitte, dass …", "apologising for something"], ["Das kommt nicht mehr vor.", "It won't happen again."], ["Leider konnte ich nicht kommen, weil …", "apologising for absence (Fit fürs A2)"],
    ], "Kursbuch Kapitel 5 and 10"),
    examples: [
      ["Hallo Herr Weber, könnten Sie mir einen Gefallen tun? Ich bin nächste Woche im Urlaub. Könnten Sie meine Blumen gießen?", "favour (Kapitel 10)"],
      ["Ja, natürlich, das mache ich gern.", "yes"],
      ["Entschuldigung, es stört mich, wenn Sie Ihr Fahrrad vor meine Tür stellen.", "complaint with wenn"],
      ["Oh, das tut mir leid. Das kommt nicht mehr vor.", "apology"],
      ["Könnten Sie mir bitte sagen, welches Formular ich brauche?", "at an office (Kapitel 5)"],
    ],
    mistakes: [
      ["Helfen Sie mir!", "Könnten Sie mir bitte helfen?", "Imperative alone sounds rude to strangers."],
      ["Ich möchte Sie fragen, wenn …", "Ich möchte Sie fragen, <b>ob</b> …", "whether → ob."],
      ["Es stört mich, wenn Sie machen laute Musik.", "…, wenn Sie laute Musik <b>machen</b>.", "wenn → verb at the end."],
      ["Entschuldigung für zu spät.", "Entschuldigung, dass ich zu spät <b>bin</b>/<b>komme</b>.", "Use a dass-clause."],
    ],
    tip: "Politeness = <b>Könnten Sie</b> + <b>bitte</b> + a reason. Complaint = <b>Es stört mich, wenn …</b> + a request.",
    tryit: { task: "Your neighbour's party is very loud at midnight. Write what you say: polite opening, the problem, a request. Then write the neighbour's apology.", model: ["Entschuldigung, Herr Klein, es ist schon Mitternacht.", "Ihre Musik ist sehr laut und ich muss morgen früh aufstehen.", "Könnten Sie die Musik bitte leiser machen?", "— Oh, das tut mir leid! Ich mache sie sofort leiser. Das kommt nicht mehr vor."] },
    qs: [
      M("Most polite request to a stranger:", ["Könnten Sie mir bitte helfen?", "Hilf mir!", "Sie helfen mir."], "Könnten Sie … bitte …?"),
      M("You ask a neighbour for a favour:", ["Könnten Sie mir einen Gefallen tun?", "Machen Sie mir einen Gefallen!", "Sie tun mir Gefallen?"], "Könnten Sie mir einen Gefallen tun?"),
      M("You say yes to a favour:", ["Natürlich, das mache ich gern.", "Das geht wirklich nicht.", "Das kommt nicht mehr vor."], "Agreeing."),
      M("You complain politely:", ["Entschuldigung, könnten Sie bitte leiser sein?", "Sie sind laut!", "Leise!"], "Polite complaint."),
      M("You promise it won't happen again:", ["Das kommt nicht mehr vor.", "Das kommt nicht.", "Das passiert immer."], "Fixed phrase."),
      M("Es stört mich, wenn …", ["… der Hund nachts bellt.", "… bellt der Hund nachts.", "… der Hund bellt nachts."], "wenn → verb at the end."),
      F("Ich ___ eine Bitte: Könnten Sie mein Päckchen annehmen? (haben, Konj. II)", "hätte", "Ich hätte eine Bitte."),
      F("Entschuldigen Sie bitte, ___ ich zu spät komme.", "dass", "Entschuldigen Sie, dass …"),
      O("Put in order:", "Könnten Sie bitte das Fenster zumachen", "Polite request.", true),
      O("Put in order:", "Ich wollte Sie fragen, ob Sie meine Katze füttern können", "ob → verb at the end.", true),
    ],
  });

  // ---------------- 48. Information and directions ----------------
  C({
    id: "c-e-info", n: 48, area: "E", title: "Asking for information and directions", de: "Informationen erfragen · nach dem Weg fragen · den Weg beschreiben",
    summary: "Können Sie mir sagen, wo …? · Wie komme ich zum …? · Gehen Sie geradeaus, dann links …",
    ch: [7], notes: [], kb: "Kursbuch p. 89 · Fit fürs A2 p. 92–93",
    idea: `<p>Asking a stranger for information is a typical A2 task — and a typical <b>Hören</b> text (announcements, people giving directions). Use <b>indirect questions</b> to be polite (concept 38) and <b>place prepositions</b> to describe the way (concepts 29, 30).</p>`,
    steps: ["Get attention: Entschuldigung, …", "Ask politely: Können Sie mir sagen, wo … ist? / Wie komme ich zum …?", "Understand / give directions: geradeaus, links, rechts, an der Ampel, bis zur Kreuzung, über die Brücke, am … vorbei, gegenüber von …", "Thank: Vielen Dank! — Gern geschehen. / Bitte schön."],
    forms: ph([
      ["Entschuldigung, wissen Sie, wo … ist?", "asking"], ["Können / Könnten Sie mir sagen, wie ich zum Bahnhof komme?", "asking (very polite)"], ["Wie komme ich zum / zur …?", "How do I get to …?"], ["Ist das weit? / Wie lange dauert das zu Fuß?", "distance"], ["Darf ich fragen, … / Ich möchte gern wissen, … / Mich interessiert, …", "asking for information (Kapitel 7)"],
      ["Gehen Sie hier geradeaus.", "straight on"], ["Gehen Sie die erste / zweite Straße links / rechts.", "first / second street left / right"], ["An der Ampel / Kreuzung gehen Sie nach links.", "at the lights / crossroads"], ["Gehen Sie bis zur Kreuzung / bis zum Rathaus.", "as far as"], ["Gehen Sie über die Brücke / durch den Park.", "over / through (Akk)"], ["Gehen Sie am Kino vorbei.", "past (Dat)"], ["Der Bahnhof ist gegenüber vom Supermarkt / neben der Post.", "opposite / next to"], ["Das ist ganz in der Nähe. / Das ist ziemlich weit.", "near / far"],
      ["Vielen Dank! — Gern geschehen. / Bitte.", "thanks"],
    ]),
    examples: [
      ["Entschuldigung, können Sie mir sagen, wie ich zur Post komme?", ""],
      ["Ja, gehen Sie hier geradeaus bis zur Ampel. Dann gehen Sie links und am Kino vorbei. Die Post ist gegenüber vom Rathaus.", ""],
      ["Wissen Sie, ob der Bus 5 zum Hauptbahnhof fährt?", "ob-question"],
      ["Ich möchte gern wissen, wann das Museum geöffnet ist.", "information"],
    ],
    mistakes: [
      ["Können Sie mir sagen, wo ist der Bahnhof?", "Können Sie mir sagen, wo der Bahnhof <b>ist</b>?", "Indirect question → verb at the end."],
      ["Wie komme ich nach dem Bahnhof?", "Wie komme ich <b>zum</b> Bahnhof?", "Places in a town → zu."],
      ["Gehen Sie durch dem Park.", "Gehen Sie durch <b>den</b> Park.", "durch + Akk."],
      ["Gehen Sie vorbei am Kino.", "Gehen Sie <b>am Kino vorbei</b>.", "an … vorbei surrounds the noun."],
    ],
    tip: "Directions = <b>geradeaus · links · rechts · bis zur/zum · am … vorbei · gegenüber vom</b>. Draw a little map and describe it aloud.",
    tryit: { task: "A tourist asks you the way from your home to the nearest supermarket or station. Write the directions in 3–4 sentences.", model: ["Gehen Sie hier geradeaus bis zur Ampel.", "Dann gehen Sie rechts und am Park vorbei.", "Nach etwa 200 Metern sehen Sie den Supermarkt.", "Er ist gegenüber von der Apotheke."] },
    qs: [
      M("Polite question to a stranger:", ["Entschuldigung, wissen Sie, wo die Post ist?", "Wo ist die Post?", "Sag mir, wo die Post ist!"], "Entschuldigung + indirect question."),
      M("“How do I get to the town hall?”", ["Wie komme ich zum Rathaus?", "Wie gehe ich nach Rathaus?", "Wo komme ich zum Rathaus?"], "Wie komme ich zum …?"),
      M("“Go straight on.”", ["Gehen Sie geradeaus.", "Gehen Sie rechts.", "Gehen Sie zurück."], "geradeaus = straight on."),
      M("“Go past the cinema.”", ["Gehen Sie am Kino vorbei.", "Gehen Sie vorbei das Kino.", "Gehen Sie durch das Kino."], "an … vorbei + Dat."),
      M("“The bank is opposite the post office.”", ["Die Bank ist gegenüber von der Post.", "Die Bank ist gegen die Post.", "Die Bank ist neben gegenüber Post."], "gegenüber von + Dat."),
      M("Someone thanks you. You say:", ["Gern geschehen.", "Das tut mir leid.", "Gute Besserung."], "You're welcome."),
      F("Gehen Sie ___ zur Kreuzung. (as far as)", "bis", "bis zur …"),
      F("Gehen Sie über ___ Brücke. (die)", "die", "über (Wohin?) + Akk."),
      O("Put in order:", "Können Sie mir sagen, wo die Haltestelle ist", "Indirect question.", true),
      O("Put in order:", "Gehen Sie die zweite Straße links", "Directions.", true),
    ],
  });

  // ---------------- 49. Advice and wishes ----------------
  C({
    id: "c-e-advice", n: 49, area: "E", title: "Giving advice and talking about wishes", de: "Ratschläge geben · Wünsche äußern",
    summary: "Du solltest … · An deiner Stelle würde ich … · Mach doch mal …! · Ich hätte gern … · Ich würde gern …",
    ch: [8, 11], notes: ["b1-k2"], kb: "Kursbuch p. 99, 135",
    idea: `<p>Friends ask for advice (stress, learning problems, exam nerves — Kapitel 8 and 11), and many writing tasks ask you to give a tip. Advice can be soft or direct:</p>
      ${tbl(["Strength", "Pattern", "Example"], [["soft", "Du könntest … / Vielleicht …", "Du könntest mit deiner Lehrerin sprechen."], ["normal", "Du solltest … / Man sollte …", "Du solltest einen Zeitplan machen."], ["personal", "An deiner Stelle würde ich … / Ich würde …", "An deiner Stelle würde ich früher ins Bett gehen."], ["direct (friends)", "Imperative + doch / mal", "Mach doch mal eine Pause! Trink viel Wasser!"]])}
      <p><b>Wishes</b> (Kapitel 11): <i>Ich hätte gern …</i> (thing), <i>Ich wäre gern …</i> (place/state), <i>Ich würde gern …</i> (activity) — concept 13.</p>`,
    steps: ["Show you understand: Oh je, das ist ja blöd! / Das kenne ich.", "Give 2–3 tips with different patterns.", "Optionally a reason: …, dann bist du nicht so müde."],
    forms: ph([
      ["Du solltest … / Sie sollten …", "you should"], ["Man sollte …", "one should (general)"], ["Du könntest … / Vielleicht kannst du …", "you could"], ["An deiner Stelle würde ich …", "if I were you"], ["Ich würde …", "I would"], ["Mach doch mal …! / Versuch doch mal …!", "direct, friendly"], ["Hast du schon mal … probiert?", "Have you tried …?"],
      ["Danke für den Tipp! / Das ist eine gute Idee. / Das probiere ich mal.", "reacting to advice"],
      ["Ich hätte gern mehr Zeit / einen Hund.", "wish: thing"], ["Ich wäre gern öfter zu Hause / am Meer.", "wish: place, state"], ["Ich würde gern mehr reisen / Gitarre lernen.", "wish: activity"],
    ], "Kursbuch Kapitel 8 and 11"),
    examples: [
      ["Ich habe Angst vor der Prüfung. — Du solltest mit anderen zusammen lernen. Und mach mehr Pausen!", "Kapitel 8"],
      ["Ich habe nie Zeit für meine Hobbys. — An deiner Stelle würde ich am Abend das Handy ausschalten.", "Kapitel 11"],
      ["Ich kann mir die Wörter nicht merken. — Hast du schon mal Vokabelkarten probiert?", ""],
      ["Wenn ich mehr Zeit hätte, würde ich gern ein Instrument lernen.", "preview of B1: wenn + Konjunktiv II"],
    ],
    mistakes: [
      ["Du sollst mehr schlafen. (my advice)", "Du <b>solltest</b> mehr schlafen.", "Advice → solltest; du sollst = an instruction."],
      ["An deiner Stelle ich würde …", "An deiner Stelle <b>würde ich</b> …", "Verb next."],
      ["Ich würde gern einen Hund.", "Ich <b>hätte</b> gern einen Hund.", "Thing → hätte gern."],
    ],
    tip: "Three tips, three patterns: <b>Du solltest … · Du könntest … · An deiner Stelle würde ich …</b>",
    tryit: { task: "Your friend writes: “Ich kann abends nicht schlafen.” Give 3 tips with three different patterns, then write 2 wishes of your own for next year.", model: ["Du solltest abends keinen Kaffee mehr trinken.", "Du könntest vor dem Schlafen ein Buch lesen.", "An deiner Stelle würde ich das Handy um 22 Uhr ausschalten.", "Ich hätte gern mehr Freizeit.", "Ich würde gern nach Deutschland reisen."] },
    qs: [
      M("Your friend is always tired. Advice:", ["Du solltest früher ins Bett gehen.", "Du sollst früher ins Bett gegangen.", "Du hättest früher ins Bett."], "solltest + infinitive."),
      M("“If I were you, I'd talk to the boss.”", ["An deiner Stelle würde ich mit dem Chef sprechen.", "An deiner Stelle ich spreche mit dem Chef.", "Wenn ich du, ich würde sprechen."], "An deiner Stelle würde ich …"),
      M("Direct, friendly advice:", ["Mach doch mal eine Pause!", "Machst du eine Pause gemacht!", "Du machtest eine Pause!"], "Imperative + doch mal."),
      M("You react to a tip:", ["Danke für den Tipp, das probiere ich mal.", "Das tut mir leid.", "Herzlichen Glückwunsch!"], "Reacting to advice."),
      M("Wish with an activity:", ["Ich würde gern Spanisch lernen.", "Ich hätte gern Spanisch lernen.", "Ich wäre gern Spanisch lernen."], "würde gern + infinitive."),
      M("Wish with a state:", ["Ich wäre gern reich.", "Ich hätte gern reich.", "Ich würde gern reich."], "wäre gern + adjective."),
      F("Man ___ viel Wasser trinken. (sollen, advice)", "sollte", "man sollte."),
      F("Du ___ mal mit deiner Lehrerin sprechen. (können, soft advice)", "könntest", "du könntest."),
      O("Put in order:", "Du solltest einen Zeitplan machen", "Advice.", true),
      O("Put in order:", "Ich würde gern mehr Zeit mit meiner Familie verbringen", "Wish.", true),
    ],
  });

  // ---------------- 50. Phone, ticket counter, offices ----------------
  C({
    id: "c-e-phone", n: 50, area: "E", title: "On the phone, at the station, at the bank", de: "Telefonieren · am Fahrkartenschalter · bei Bank und Behörde",
    summary: "Kann ich bitte mit … sprechen? · Eine Fahrkarte nach …, bitte. · Ich möchte ein Konto eröffnen.",
    ch: [5, 6], notes: [], kb: "Kursbuch p. 63, 73",
    idea: `<p>Service situations follow <b>scripts</b> — you can learn them almost by heart (Kapitel 5 and 6). They're also very common in Hören (phone messages, station announcements).</p>
      <p>Telephone tips from Kapitel 6: prepare and <b>write down your questions</b>, have a pen ready, speak slowly and clearly — and ask for repetition if needed (concept 53).</p>`,
    steps: ["Greet and say who you are / what you want.", "Ask the key question.", "Check details (time, platform, price, spelling).", "Thank and say goodbye: Vielen Dank, auf Wiederhören! (phone) / Auf Wiedersehen!"],
    forms: ph([
      ["Guten Tag, hier spricht … / Mein Name ist …", "starting a call"], ["Kann ich bitte mit Herrn / Frau … sprechen?", "asking for someone"], ["Können Sie mich bitte mit … verbinden?", "put me through"], ["Herr … ist gerade nicht am Platz / unterwegs / außer Haus.", "not available"], ["Kann ich eine Nachricht hinterlassen? / Möchten Sie eine Nachricht hinterlassen?", "leave a message"], ["Kann Herr … mich zurückrufen? / Können Sie später noch einmal anrufen?", "call back"], ["Können Sie mir bitte die Durchwahl geben?", "extension number"], ["Auf Wiederhören!", "goodbye on the phone"],
      ["Wann fährt der nächste Zug nach …?", "station"], ["Eine Fahrkarte nach …, bitte. Einfach / Hin und zurück.", "single / return"], ["Muss ich umsteigen? / Wann komme ich in … an?", "change / arrival"], ["Von welchem Gleis fährt der Zug ab?", "platform"], ["Möchten Sie einen Platz reservieren? / Haben Sie eine BahnCard?", "what the clerk asks"],
      ["Ich möchte ein Konto eröffnen / Geld abheben / einen Betrag überweisen.", "bank (Kapitel 5)"], ["Ich möchte meinen Pass verlängern / einen Personalausweis beantragen.", "office"], ["Ich möchte einen Diebstahl melden. / Bitte sperren Sie meine Karte.", "police / bank"], ["Welches Formular muss ich ausfüllen? / Wo muss ich unterschreiben?", "forms"],
    ], "Kursbuch Kapitel 5 and 6"),
    examples: [
      ["Guten Tag, hier spricht Ana Costa. Kann ich bitte mit Frau Weber sprechen?", "phone"],
      ["Frau Weber ist gerade nicht am Platz. Möchten Sie eine Nachricht hinterlassen?", ""],
      ["Ja, bitte. Könnte sie mich heute Nachmittag zurückrufen? Meine Nummer ist …", ""],
      ["Eine Fahrkarte nach Hamburg, bitte. — Einfach oder hin und zurück? — Hin und zurück, zweite Klasse.", "station"],
      ["Sie müssen in Hannover umsteigen. Der Zug fährt um 9.12 Uhr von Gleis 7.", ""],
    ],
    mistakes: [
      ["Auf Wiedersehen! (on the phone)", "Auf <b>Wiederhören</b>!", "On the phone you “hear” again."],
      ["Ich möchte sprechen mit Frau Weber.", "Ich möchte <b>mit Frau Weber sprechen</b>.", "Infinitive at the end."],
      ["Ein Ticket zu Berlin, bitte.", "Eine Fahrkarte <b>nach</b> Berlin, bitte.", "Cities → nach."],
    ],
    tip: "Write your 3 questions on paper before any phone call — that's the book's strategy, and it works in the exam too.",
    tryit: { task: "You call a doctor's practice to make an appointment. Write your part of the conversation (4–5 sentences): greeting, what you need, when you can come, checking the time, goodbye.", model: ["Guten Tag, hier spricht Ravi Kumar.", "Ich hätte gern einen Termin bei Dr. Berg, weil ich Rückenschmerzen habe.", "Ich kann am Dienstag oder am Donnerstag vormittags kommen.", "Also am Donnerstag um 10 Uhr? Gut, vielen Dank.", "Auf Wiederhören!"] },
    qs: [
      M("Goodbye on the phone:", ["Auf Wiederhören!", "Auf Wiedersehen!", "Bis gleich!"], "Wiederhören = hear again."),
      M("You want to speak to Mr Braun:", ["Kann ich bitte mit Herrn Braun sprechen?", "Kann ich bitte Herr Braun sprechen mit?", "Ich spreche Herrn Braun."], "mit Herrn … sprechen."),
      M("The clerk: “Einfach oder hin und zurück?” — You want a return ticket:", ["Hin und zurück, bitte.", "Einfach, bitte.", "Umsteigen, bitte."], "hin und zurück = return."),
      M("You ask about changing trains:", ["Muss ich umsteigen?", "Muss ich aussteigen?", "Muss ich einsteigen?"], "umsteigen = change."),
      M("At the bank you want to open an account:", ["Ich möchte ein Konto eröffnen.", "Ich möchte ein Konto öffnen machen.", "Ich möchte ein Konto aufmachen werden."], "ein Konto eröffnen."),
      M("“She's not at her desk at the moment.”", ["Sie ist gerade nicht am Platz.", "Sie ist gerade nicht auf dem Platz.", "Sie hat gerade keinen Platz."], "nicht am Platz."),
      F("Kann ich eine Nachricht ___? (leave)", "hinterlassen", "eine Nachricht hinterlassen."),
      F("Von welchem ___ fährt der Zug nach Bonn? (platform)", "Gleis", "das Gleis."),
      O("Put in order:", "Können Sie mich bitte mit Frau Klein verbinden", "Polite request.", true),
      O("Put in order:", "Wann fährt der nächste Zug nach München", "Station question.", true),
    ],
  });

  // ---------------- 51. Describing ----------------
  C({
    id: "c-e-describe", n: 51, area: "E", title: "Describing a city, a film, a picture, a chart", de: "Beschreiben: Stadt, Film, Bild, Grafik, Band",
    summary: "Die Stadt liegt im Norden … · Der Film erzählt die Geschichte von … · Im Vordergrund sieht man … · 40 Prozent …",
    ch: [3, 5, 7, 12], notes: [], kb: "Kursbuch p. 37, 63, 89, 145",
    idea: `<p>Several chapters end with a <b>description task</b>: your town (Kapitel 5), a film (3), a chart (7), a band and a picture (12). Each has its own frame of phrases. The grammar you use most: adjective endings (concepts 18–20), place prepositions (30), relative clauses (40) and es gibt.</p>
      <p>Good structure: <b>overview → details → your opinion</b>.</p>`,
    steps: ["Overview: what it is (Die Stadt heißt … / Der Film heißt … / Auf dem Bild sieht man …).", "Details: where, who, what happens, colours, numbers.", "Your opinion: Mir gefällt besonders, dass … / Ich finde …, weil …"],
    forms: ph([
      ["… liegt im Norden / Süden / Osten / Westen von …", "city: location"], ["In … leben ungefähr … Menschen.", "city: size"], ["Es gibt dort viele Parks / ein schönes Museum.", "city: places"], ["Mir gefällt besonders, dass … / Mir ist wichtig, dass …", "city: opinion (Kapitel 5)"],
      ["Der Film heißt … und erzählt die Geschichte von …", "film"], ["Die Geschichte spielt in … / Es geht um … / Die Hauptperson ist …", "film: setting, topic, hero"], ["Der Film war spannend / langweilig / zu lang. Das Ende hat mir (nicht) gefallen.", "film: opinion (Kapitel 3)"],
      ["Auf dem Bild mit dem Titel … von … sieht man …", "picture (Kapitel 12)"], ["Im Vordergrund / Im Hintergrund / In der Mitte / In der Ecke ist / sind …", "picture: where"], ["Oben / Unten / Links / Rechts steht / liegt …", "picture: where"], ["Das Bild ist bunt / dunkel / realistisch / abstrakt.", "picture: style"],
      ["… Prozent brauchen weniger als … Minuten.", "chart (Kapitel 7)"], ["Die meisten … / Nur wenige … / Über die Hälfte …", "chart: amounts"],
      ["Die Band gibt es seit … / Sie hat … Mitglieder. / Sie spielen Rock / Pop.", "band (Kapitel 12)"], ["Ein bekanntes Lied heißt … / In den Liedern geht es oft um …", "band: songs"],
    ], "Kursbuch Kapitel 3, 5, 7, 12"),
    examples: [
      ["Ich wohne in Pune. Die Stadt liegt im Westen von Indien. Dort leben ungefähr sieben Millionen Menschen.", "city"],
      ["Der Film heißt „Amelie rennt“. Er erzählt die Geschichte von einem Mädchen, das Asthma hat.", "film + relative clause"],
      ["Auf dem Bild sieht man einen Mann. Er steht im Vordergrund auf einem Berg. Im Hintergrund ist Nebel.", "picture"],
      ["40 Prozent der Menschen brauchen weniger als 20 Minuten zur Arbeit. Nur wenige fahren mit dem Fahrrad.", "chart"],
    ],
    mistakes: [
      ["Die Stadt liegt in Norden.", "Die Stadt liegt <b>im</b> Norden.", "im Norden / Süden …"],
      ["Im Bild sieht man …", "<b>Auf</b> dem Bild sieht man …", "auf dem Bild / Foto."],
      ["Der Film geht über …", "<b>Im Film geht es um</b> …", "es geht um + Akk."],
      ["In Hintergrund", "<b>Im</b> Hintergrund", "in dem → im."],
    ],
    tip: "Pictures: <b>Auf dem Bild sieht man … Im Vordergrund … Im Hintergrund … Mir gefällt …</b> — four sentences that always work.",
    tryit: { task: "Describe your town or city in 4–5 sentences: location, size, what there is, what you like and don't like.", model: ["Ich wohne in Pune. Die Stadt liegt im Westen von Indien.", "Dort leben ungefähr sieben Millionen Menschen.", "Es gibt viele Universitäten und schöne alte Tempel.", "Mir gefällt besonders, dass es viele junge Leute gibt.", "Ich finde den Verkehr aber nicht so gut, weil es oft Stau gibt."] },
    qs: [
      M("City location:", ["Hamburg liegt im Norden von Deutschland.", "Hamburg liegt in Norden von Deutschland.", "Hamburg ist auf dem Norden Deutschland."], "im Norden von …"),
      M("Film topic:", ["In dem Film geht es um eine Familie.", "Der Film geht um eine Familie.", "Der Film ist über eine Familie gegangen."], "es geht um."),
      M("Picture:", ["Auf dem Bild sieht man zwei Kinder.", "Im Bild man sieht zwei Kinder.", "Auf das Bild sieht man zwei Kinder."], "Auf dem Bild sieht man …"),
      M("“In the background there are mountains.”", ["Im Hintergrund sind Berge.", "In Hintergrund gibt Berge.", "Hinten Grund sind Berge."], "Im Hintergrund."),
      M("Chart: “Most people …”", ["Die meisten Menschen …", "Die mehr Menschen …", "Die viele Menschen …"], "die meisten."),
      M("Opinion about a city:", ["Mir gefällt besonders, dass es viele Parks gibt.", "Mir gefällt besonders, dass es gibt viele Parks.", "Ich gefalle besonders die Parks."], "dass → verb at the end."),
      F("Die Geschichte ___ in Berlin. (is set)", "spielt", "Die Geschichte spielt in …"),
      F("Die Band gibt es ___ 2010.", "seit", "seit + present."),
      O("Put in order:", "Im Vordergrund sieht man einen kleinen Hund|Einen kleinen Hund sieht man im Vordergrund", "Position 1 → verb next.", true),
      O("Put in order:", "Der Film erzählt die Geschichte von einem Jungen", "Film description.", true),
    ],
  });

  // ---------------- 52. Presentations ----------------
  C({
    id: "c-e-present", n: 52, area: "E", title: "Giving a short presentation", de: "Eine Präsentation halten",
    summary: "Ich möchte euch … vorstellen. · Zuerst … dann … · Zum ersten Punkt … · Kurz gesagt … · Vielen Dank! Gibt es Fragen?",
    ch: [2, 8], notes: [], kb: "Kursbuch p. 27, 99",
    idea: `<p>Kapitel 8 teaches a short presentation with a clear frame: <b>introduction → main part → conclusion</b>. The same frame helps for Sprechen Teil 2 (talking for a minute) and for any longer text.</p>
      <p>The book's strategy: record yourself on your phone, <b>don't read</b> from your notes, practise several times.</p>`,
    steps: ["Introduction: topic + why + plan (Zuerst spreche ich über …, dann über …).", "Main part: point by point, with an example and your opinion.", "Conclusion: short summary + thanks + questions."],
    forms: ph([
      ["Ich möchte Ihnen / euch heute … vorstellen.", "introduction"], ["Mein Thema ist … / Ich spreche heute über …", "topic"], ["Ich habe das Thema … gewählt, weil …", "why this topic"], ["Zuerst spreche ich über …, dann über … und zum Schluss über …", "plan"],
      ["Zum ersten / zweiten Punkt: …", "main part"], ["Ich gebe Ihnen / euch ein Beispiel: …", "example"], ["Mir gefällt besonders, dass … / Ich finde wichtig, dass …", "opinion"],
      ["Kurz gesagt: … / Zum Schluss möchte ich sagen, …", "conclusion"], ["Vielen Dank fürs Zuhören! / Haben Sie / Habt ihr Fragen? / Gibt es noch Fragen?", "ending"],
    ], "Kursbuch Kapitel 8 (p. 99)"),
    examples: [
      ["Ich möchte euch heute mein Hobby vorstellen: Fotografieren.", ""],
      ["Ich habe das Thema gewählt, weil Fotos für mich sehr wichtig sind.", ""],
      ["Zuerst spreche ich über meine Kamera, dann über meine Lieblingsfotos.", ""],
      ["Kurz gesagt: Fotografieren macht mir sehr viel Spaß. Vielen Dank! Habt ihr Fragen?", ""],
    ],
    mistakes: [
      ["Ich möchte euch vorstellen mein Hobby.", "Ich möchte euch mein Hobby <b>vorstellen</b>.", "Infinitive at the end."],
      ["Zuerst ich spreche über …", "Zuerst <b>spreche ich</b> über …", "Position 1 → verb next."],
      ["Danke für Zuhören.", "Vielen Dank <b>fürs</b> Zuhören.", "für das → fürs."],
    ],
    tip: "Memorise the first and the last sentence of any presentation — the middle is easier once you've started well.",
    tryit: { task: "Write the introduction and conclusion of a short presentation about your country or city (4 sentences).", model: ["Ich möchte euch heute meine Heimatstadt Jaipur vorstellen.", "Ich habe das Thema gewählt, weil die Stadt sehr schön und interessant ist.", "Zuerst spreche ich über die Geschichte, dann über das Essen.", "Kurz gesagt: Jaipur ist eine tolle Stadt. Vielen Dank! Habt ihr Fragen?"] },
    qs: [
      M("A good first sentence:", ["Ich möchte euch heute mein Lieblingsbuch vorstellen.", "Ich möchte vorstellen euch mein Lieblingsbuch.", "Heute ich stelle vor mein Lieblingsbuch."], "Infinitive at the end."),
      M("Presenting your plan:", ["Zuerst spreche ich über …, dann über …", "Zuerst ich spreche über …, dann ich …", "Am Schluss zuerst …"], "zuerst/dann + verb."),
      M("Giving an example:", ["Ich gebe euch ein Beispiel: …", "Ich gebe euch einen Beispiel.", "Ich beispiele euch."], "das Beispiel → ein Beispiel."),
      M("Ending:", ["Vielen Dank fürs Zuhören! Habt ihr Fragen?", "Vielen Dank für Zuhören! Ihr habt Fragen.", "Tschüss, das war's."], "Polite ending."),
      M("Summary phrase:", ["Kurz gesagt: …", "Lang gesagt: …", "Gesagt kurz: …"], "Kurz gesagt."),
      F("Ich habe das Thema ___, weil es mich interessiert. (wählen, Partizip)", "gewählt", "wählen → gewählt."),
      F("___ ersten Punkt: … (zu + dem)", "Zum|zum", "Zum ersten Punkt."),
      O("Put in order:", "Mein Thema ist die Geschichte von Berlin", "Introduction.", true),
      O("Put in order:", "Zum Schluss möchte ich sagen, dass mir das Projekt gefällt", "Conclusion + dass.", true),
    ],
  });

  // ---------------- 53. Reacting and keeping the conversation going ----------------
  C({
    id: "c-e-react", n: 53, area: "E", title: "Reacting, asking back, gaining time", de: "Reagieren · nachfragen · Zeit gewinnen",
    summary: "Ich finde interessant, dass … · Wie bitte? · Können Sie das wiederholen? · Wie sagt man …? · Ach so!",
    ch: [3, 6, 8, 10, 12], notes: [], kb: "Kursbuch p. 37, 73, 99, 125, 145",
    idea: `<p>Real conversations (and the Sprechen exam!) are not just questions and answers. You also need to:</p>
      <ul><li><b>react to information</b> (Kapitel 10): <i>Ich finde interessant, dass … · Das habe ich nicht gewusst.</i></li>
      <li><b>show you're listening</b> (Kapitel 6): <i>Ach so! · Ah, ja. · Ja, in Ordnung.</i></li>
      <li><b>ask back</b> when you don't understand (Kapitel 8, 12): <i>Wie bitte? · Was hat sie gesagt?</i></li>
      <li><b>gain time</b> when you're looking for a word (Kapitel 3): <i>Wie sagt man gleich? · Warte mal! · Ähm …</i></li></ul>
      <p>In the exam it's <b>completely fine</b> to ask for repetition or to say you don't know a word — it's part of communicating, and it's better than silence.</p>`,
    steps: ["Didn't understand? → Wie bitte? / Können Sie das bitte wiederholen? / Was bedeutet …?", "Missing a word? → Wie sagt man …? / Ich weiß das Wort nicht. Es ist ein Ding, mit dem man … (describe it).", "React to news → Ich finde interessant, dass … / Mich hat überrascht, dass …"],
    forms: ph([
      ["Wie bitte? / Entschuldigung, das habe ich nicht verstanden.", "didn't understand"], ["Können Sie das bitte wiederholen? / Können Sie bitte langsamer sprechen?", "repeat / slower"], ["Was bedeutet „…“? / Wie schreibt man das?", "meaning / spelling"], ["Wer spielt da? / Was hat sie gesungen?", "asking back about details (Kapitel 12)"],
      ["Wie sagt man gleich? / Warte mal! / Wie heißt das?", "gaining time (Kapitel 3)"], ["Mit dem Ding kann man … / Man braucht das, wenn …", "describing a word you don't know (Plattform 3)"],
      ["Ach so! / Ah, ja. / Ja, in Ordnung. / Also gut.", "feedback (Kapitel 6)"], ["Ach, nee! / Echt? / Ehrlich? / Ach, komm!", "surprise (Kapitel 2)"],
      ["Ich finde interessant, dass … / Mich hat überrascht, dass …", "reacting (Kapitel 10)"], ["Ich habe nicht gewusst, dass … / Für mich ist neu, dass …", "new information"], ["Das ist bei uns ganz anders / genauso.", "comparing cultures"],
      ["Ich kapier das nicht. / Ich check's nicht.", "I don't get it (very informal, Kapitel 8)"],
    ]),
    examples: [
      ["In Deutschland haben 45 Prozent der Haushalte ein Haustier. — Echt? Das habe ich nicht gewusst. Bei uns ist das ganz anders.", "Kapitel 10"],
      ["Entschuldigung, können Sie das bitte noch einmal sagen? Ich habe die Uhrzeit nicht verstanden.", ""],
      ["Ich brauche … wie sagt man gleich … ein Ding, mit dem man Wein öffnet. — Ach, einen Korkenzieher!", "describing a word"],
    ],
    mistakes: [
      ["Was? (to a stranger)", "<b>Wie bitte?</b>", "Was? sounds rude; Wie bitte? is polite."],
      ["Ich nicht verstehe.", "Ich verstehe das nicht.", "Verb 2nd, nicht after the object."],
      ["Können Sie wiederholen das?", "Können Sie das bitte <b>wiederholen</b>?", "Infinitive at the end."],
    ],
    tip: "Two emergency sentences for the exam: <b>Können Sie das bitte wiederholen?</b> and <b>Wie sagt man …? Es ist ein Ding, mit dem man …</b>",
    qs: [
      M("You didn't hear what the examiner said:", ["Wie bitte? Können Sie das bitte wiederholen?", "Was?", "Nein."], "Polite request for repetition."),
      M("You don't know the word “Korkenzieher”:", ["Ich weiß das Wort nicht. Mit dem Ding kann man Wein öffnen.", "Ich sage nichts.", "Korken … nein."], "Describe the thing."),
      M("Someone tells you surprising news:", ["Echt? Das habe ich nicht gewusst!", "Gute Besserung!", "Auf Wiederhören!"], "Reacting to news."),
      M("You show you understood on the phone:", ["Ach so, ja. In Ordnung.", "Wie bitte?", "Warte mal!"], "Feedback."),
      M("Comparing with your country:", ["Das ist bei uns ganz anders.", "Das ist uns bei anders ganz.", "Bei uns anders ist das."], "Fixed phrase."),
      M("You're searching for a word:", ["Wie sagt man gleich …?", "Wie sagt gleich man?", "Was man sagt?"], "Gaining time."),
      F("Was ___ „Stau“? (mean)", "bedeutet", "Was bedeutet …?"),
      F("Mich hat ___, dass es so viele Hunde gibt. (überraschen, Partizip)", "überrascht", "Mich hat überrascht, dass …"),
      O("Put in order:", "Können Sie bitte langsamer sprechen", "Polite request.", true),
      O("Put in order:", "Ich finde interessant, dass viele Leute mit dem Rad fahren", "dass → verb at the end.", true),
    ],
  });

  // ---------------- 54. Writing messages ----------------
  C({
    id: "c-e-write", n: 54, area: "E", title: "Writing messages and e-mails", de: "Nachrichten und E-Mails schreiben: informell und formell",
    summary: "Liebe/Lieber … / Sehr geehrte … · cover every point · Viele Grüße / Mit freundlichen Grüßen. Goethe Schreiben.",
    ch: [1, 2, 4, 10], notes: ["a2-goethe"], kb: "Fit fürs A2 p. 72–93 · Kursbuch p. 125 (Texte besser schreiben)",
    idea: `<p>The Goethe A2 <b>Schreiben</b> part has two tasks: a short <b>message</b> to a friend (Teil 1, about 20–30 words, informal) and an <b>e-mail</b> (Teil 2, about 30–40 words — often formal, e.g. to a teacher or company). The task always gives <b>points</b> you must cover — every missing point costs marks. Practise both in the <b>Exam</b> tab.</p>
      ${tbl(["", "informal (du)", "formal (Sie)"], [["Greeting", "Liebe Anna, / Lieber Tom, / Hallo Lisa,", "Sehr geehrte Frau Klein, / Sehr geehrter Herr Klein, / Sehr geehrte Damen und Herren,"], ["Pronouns", "du, dich, dir, dein", "Sie, Sie, Ihnen, Ihr (capital S/I)"], ["Ending", "Viele Grüße / Liebe Grüße / Bis bald!", "Mit freundlichen Grüßen"], ["Tone", "Wie geht's? Tut mir leid, …", "Leider kann ich … / Könnten Sie …?"]])}
      <p>After the greeting with a comma, the text starts with a <b>small letter</b> (unless the word is a noun): <i>Liebe Anna, <b>v</b>ielen Dank für …</i></p>`,
    steps: [
      "Read the task: who is it to (du or Sie)? What are the 3 points?",
      "Greeting with a comma.",
      "One or two sentences per point — in the order of the task. Use linking words: und, aber, denn, weil, deshalb, dann.",
      "A closing sentence (Ich freue mich auf … / Bis bald!) + ending + your name.",
      "Check: all points? du/Sie consistent? verb positions? word count?",
    ],
    forms: ph([
      ["Vielen Dank für deine Nachricht / Ihre E-Mail.", "opening"], ["Ich schreibe dir / Ihnen, weil …", "reason for writing"], ["Leider kann ich am … nicht kommen, weil …", "declining"], ["Ich komme gern! / Ich komme bestimmt.", "accepting"],
      ["Kannst du / Können Sie mir sagen, …?", "asking"], ["Ich möchte gern wissen, ob …", "asking"], ["Hast du am … Zeit? / Wollen wir …?", "suggesting"],
      ["Entschuldigung, dass … / Es tut mir leid, dass …", "apology"], ["Ich freue mich auf deine Antwort / auf Samstag.", "closing"], ["Bis bald! / Bis Samstag!", "informal closing"],
    ], "From the Fit fürs A2 Schreiben Redemittel (p. 92–93)"),
    examples: [
      ["Liebe Sara,\nvielen Dank für die Einladung zu deiner Party! Leider kann ich am Samstag nicht kommen, weil meine Eltern zu Besuch sind. Wollen wir am Sonntag zusammen frühstücken?\nViele Grüße\nRavi", "informal, 3 points"],
      ["Sehr geehrte Frau Berg,\nleider kann ich morgen nicht zum Kurs kommen, weil ich krank bin. Könnten Sie mir bitte die Hausaufgaben schicken?\nMit freundlichen Grüßen\nRavi Kumar", "formal"],
    ],
    mistakes: [
      ["Sehr geehrte Frau Berg, Vielen Dank …", "Sehr geehrte Frau Berg, <b>v</b>ielen Dank …", "After the comma: small letter."],
      ["Sehr geehrte Frau Berg, … Kannst du mir helfen?", "… <b>Können Sie</b> mir helfen?", "Formal → Sie all the way through."],
      ["Lieber Anna,", "<b>Liebe</b> Anna,", "Female → Liebe."],
      ["Mit freundlichen Grüße", "Mit freundlichen <b>Grüßen</b>", "mit + Dativ plural → -n."],
      ["Ich kann nicht kommen.", "Ich kann <b>leider</b> nicht kommen, <b>weil</b> …", "Always give a reason — it's usually one of the points."],
    ],
    tip: "Tick the task points with your pen as you write each one. A short text that covers every point beats a long one that misses one.",
    tryit: { task: "Write a message to your friend Jonas (20–30 words): you can't come to football on Saturday, say why, and suggest another day.", model: ["Lieber Jonas,", "leider kann ich am Samstag nicht zum Fußball kommen, weil ich arbeiten muss.", "Hast du am Sonntag Zeit? Wir können um 11 Uhr im Park spielen.", "Viele Grüße", "Ravi"] },
    qs: [
      M("Formal greeting to Mr Schulz:", ["Sehr geehrter Herr Schulz,", "Sehr geehrte Herr Schulz,", "Lieber Herr Schulz!"], "Herr → geehrter."),
      M("Formal ending:", ["Mit freundlichen Grüßen", "Viele Grüße", "Tschüss"], "Formal → Mit freundlichen Grüßen."),
      M("To a company when you don't know the name:", ["Sehr geehrte Damen und Herren,", "Liebe Leute,", "Hallo Firma,"], "Standard formal greeting."),
      M("After “Liebe Anna,” the next word …", ["starts with a small letter (unless it's a noun)", "always starts with a capital", "must be “Hallo”"], "Comma → small letter."),
      M("In a formal e-mail you write:", ["Könnten Sie mir bitte helfen?", "Kannst du mir bitte helfen?", "Hilf mir bitte!"], "Formal → Sie."),
      M("Which closing fits an informal message?", ["Viele Grüße und bis bald!", "Mit freundlichen Grüßen", "Hochachtungsvoll"], "Informal → Viele Grüße."),
      F("___ Lisa, danke für deine Nachricht! (lieb)", "Liebe", "Female → Liebe."),
      F("Ich freue mich ___ deine Antwort.", "auf", "sich freuen auf (future)."),
      F("Mit freundlichen ___", "Grüßen", "Dativ plural → Grüßen."),
      O("Put in order:", "Leider kann ich nicht kommen, weil ich krank bin", "Decline + reason.", true),
      SF("Write the formal greeting for Ms Wagner.", "Sehr geehrte Frau Wagner", "Frau → geehrte."),
    ],
  });
})();
