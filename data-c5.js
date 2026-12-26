/* Lernheft content: extra practice for the A2 concepts (appended, so existing question ids stay stable). */
(function () {
  const LH = window.LH;
  const { M, F, O, SF } = LH;
  const byId = (id) => LH.topics.find((t) => t.id === id);
  const add = (id, qs) => { const t = byId(id); t.qs = (t.qs || []).concat(qs); };
  const addGen = (id, fn) => { const t = byId(id); const old = t.gen; t.gen = () => [...(old ? old() : []), ...fn()]; };

  // ---------- generated drills (rule-based, so every answer follows the tables on the concept pages) ----------

  // ordinal numbers: der …te / am …ten
  const NUM = { 2: "zwei", 4: "vier", 5: "fünf", 6: "sechs", 9: "neun", 10: "zehn", 11: "elf", 12: "zwölf", 13: "dreizehn", 16: "sechzehn", 17: "siebzehn", 19: "neunzehn", 20: "zwanzig", 21: "einundzwanzig", 25: "fünfundzwanzig", 30: "dreißig" };
  const MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  addGen("c-ordinal", () => Object.entries(NUM).map(([n, w], i) => {
    const stem = Number(n) < 20 ? `${w}t` : `${w}st`;
    const m = MONTHS[i % 12];
    return i % 2
      ? { id: `cord:am:${n}`, k: "fill", q: `Wir fahren am ___ ${m} in den Urlaub. (${n}.)`, a: [`${stem}en`], x: `am + ordinal + -en: am ${stem}en ${m}. ${Number(n) < 20 ? "2–19 → number + t" : "20+ → number + st"}.` }
      : { id: `cord:der:${n}`, k: "fill", q: `Heute ist der ___ ${m}. (${n}.)`, a: [`${stem}e`], x: `der + ordinal + -e: der ${stem}e ${m}. ${Number(n) < 20 ? "2–19 → number + t" : "20+ → number + st"}.` };
  }));

  // n-Deklination
  const ND = [["Kollege", "Kollegen"], ["Kunde", "Kunden"], ["Junge", "Jungen"], ["Neffe", "Neffen"], ["Student", "Studenten"], ["Praktikant", "Praktikanten"], ["Journalist", "Journalisten"], ["Polizist", "Polizisten"], ["Tourist", "Touristen"], ["Fotograf", "Fotografen"], ["Mensch", "Menschen"], ["Nachbar", "Nachbarn"], ["Präsident", "Präsidenten"], ["Herr", "Herrn"]];
  addGen("c-ndekl", () => ND.map(([n, f], i) => {
    const ctx = [[`Ich frage den ___. (${n})`, f, "Akkusativ → -(e)n."], [`Wir helfen dem ___. (${n})`, f, "Dativ → -(e)n."], [`Der ___ wartet schon. (${n})`, n, "Nominativ → no ending."]][i % 3];
    return { id: `cnd:${n}`, k: "fill", q: ctx[0], a: [ctx[1]], x: `der ${n} → den/dem ${f}. ${ctx[2]}` };
  }));

  // adjective endings after der/die/das and after ein/eine/mein
  const NOUN = [["m", "Pullover", "Pullover"], ["n", "Kleid", "Kleid"], ["f", "Jacke", "Jacke"], ["pl", "Schuhe", "Schuhen"]];
  const ADJ = ["rot", "blau", "schwarz", "neu", "warm", "bequem"];
  const DEF = { Nom: { m: ["der", "e"], n: ["das", "e"], f: ["die", "e"], pl: ["die", "en"] }, Akk: { m: ["den", "en"], n: ["das", "e"], f: ["die", "e"], pl: ["die", "en"] }, Dat: { m: ["dem", "en"], n: ["dem", "en"], f: ["der", "en"], pl: ["den", "en"] } };
  const IND = { Nom: { m: ["ein", "er"], n: ["ein", "es"], f: ["eine", "e"], pl: ["meine", "en"] }, Akk: { m: ["einen", "en"], n: ["ein", "es"], f: ["eine", "e"], pl: ["meine", "en"] }, Dat: { m: ["einem", "en"], n: ["einem", "en"], f: ["einer", "en"], pl: ["meinen", "en"] } };
  const frame = (cas, g, phrase) => cas === "Nom" ? `${phrase.charAt(0).toUpperCase() + phrase.slice(1)} ${g === "pl" ? "sind" : "ist"} sehr schön.` : cas === "Akk" ? `Ich nehme ${phrase}.` : `Ich gehe mit ${phrase} zur Party.`;
  const adjGen = (pre, table, label) => () => {
    const out = [];
    ["Nom", "Akk", "Dat"].forEach((cas, ci) => NOUN.forEach(([g, sg, dat], ni) => {
      const adj = ADJ[(ci * 4 + ni) % ADJ.length];
      const [art, end] = table[cas][g];
      const noun = cas === "Dat" && g === "pl" ? dat : sg;
      out.push({ id: `${pre}:${cas}:${g}`, k: "fill", q: frame(cas, g, `${art} ${adj}___ ${noun}`), a: [end], x: `${cas}, ${g === "pl" ? "plural" : g === "m" ? "masculine" : g === "n" ? "neuter" : "feminine"} after ${art} → ${art} ${adj}${end} ${noun}. ${label}` });
    }));
    return out;
  };
  addGen("c-adj1", adjGen("cadj1", DEF, "After der/die/das: -e in the 5 basic places, otherwise -en."));
  addGen("c-adj2", adjGen("cadj2", IND, "After ein/kein/mein: like der/die/das, except ein + m Nom → -er and ein + n → -es."));

  // personal pronouns in Akkusativ and Dativ
  const PRON = [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er", "ihn", "ihm"], ["sie (she)", "sie", "ihr"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie (they)", "sie", "ihnen"], ["Sie", "Sie", "Ihnen"]];
  addGen("c-pronomen", () => PRON.flatMap(([n, a, d]) => [
    { id: `cpro:a:${n}`, k: "fill", q: `Der Lehrer besucht ___. (${n})`, a: [a], cs: n === "Sie", x: `besuchen + Akkusativ: ${n} → ${a}.` },
    { id: `cpro:d:${n}`, k: "fill", q: `Der Lehrer hilft ___. (${n})`, a: [d], cs: n === "Sie", x: `helfen + Dativ: ${n} → ${d}.` },
  ]));

  // ---------- hand-written extra questions ----------
  add("c-perf-praet", [
    M("Spoken: “Yesterday I was at the doctor's and got a prescription.”", ["Gestern war ich beim Arzt und habe ein Rezept bekommen.", "Gestern bin ich beim Arzt gewesen und bekam ein Rezept.", "Gestern war ich beim Arzt und bekomme ein Rezept."], "war (sein) + Perfekt for bekommen."),
    M("A news report: “The minister ___ yesterday in Berlin.”", ["sprach", "hat gesprochen werden", "spricht gestern"], "News → Präteritum (sprach)."),
    F("Spoken: Wir ___ leider keine Tickets mehr bekommen. (können, past)", "konnten", "Modal → Präteritum: konnten."),
  ]);
  add("c-wodar", [M("Ich bin für den Plan. — Ich bin auch ___.", ["dafür", "wofür", "für ihn"], "Thing → da + für.")]);
  add("c-possessiv", [
    F("Wo ist ___ Auto, Herr Klein? (Ihr)", "Ihr", "das Auto, Nom → Ihr.", true),
    M("Die Kinder spielen mit ___ Hund. (their)", ["ihrem", "seinem", "ihren"], "their → ihr-; mit + Dativ, der Hund → ihrem."),
  ]);
  add("c-genitiv", [
    M("Which is spoken style?", ["das Fahrrad von meinem Bruder", "das Fahrrad meines Bruders", "meines Bruders Fahrrad"], "von + Dativ is the everyday spoken form."),
    F("Das ist die Tasche ___ Lehrerin. (die)", "der", "Genitiv feminine → der."),
    F("Das Ende ___ Films war traurig. (der)", "des", "Genitiv masculine → des … -s."),
    M("“despite the rain”", ["trotz des Regens", "trotz dem Regen", "trotz der Regen"], "trotz + Genitiv (in speech you'll also hear trotz dem Regen)."),
  ]);
  add("c-adj3", [
    F("Ich esse gern frisch___ Obst. (das Obst)", "es", "das → -es."),
    F("Wir suchen nett___ Kollegen. (Plural, Akk)", "e", "Plural, no article → -e."),
    F("Das ist ein Hotel mit gut___ Service. (der Service, Dativ)", "em", "mit + Dat m (dem) → -em."),
    M("Which advert is correct?", ["Schöne Wohnung mit großem Balkon", "Schöner Wohnung mit großen Balkon", "Schöne Wohnung mit große Balkon"], "die Wohnung → -e; mit + Dat m → -em."),
  ]);
  add("c-vergleich", [M("Ich spiele lieber Tennis ___ Fußball.", ["als", "wie", "dann"], "lieber … als.")]);
  add("c-wasfuer", [
    M("Was für ___ Tasche suchen Sie?", ["eine", "einer", "einen"], "suchen + Akk f → eine."),
    M("“Which one?” about two cakes on the table:", ["Welchen Kuchen möchtest du?", "Was für einen Kuchen möchtest du?", "Was für Kuchen möchtest du?"], "Choice → welch-."),
    F("Was für ___ Hobby hast du? — Ich male gern.", "ein", "das Hobby, Akk → ein."),
    F("___ Kleid ziehst du an, das rote oder das blaue? (which)", "Welches|welches", "das Kleid → welches."),
  ]);
  add("c-indefinit", [
    F("Kann ___ hier mit Karte bezahlen? (one)", "man", "man = one."),
    M("Hast du ___ gehört? — Nein, nichts.", ["etwas", "jemand", "alles"], "something → etwas."),
    M("Ist ___ zu Hause? — Nein, niemand.", ["jemand", "etwas", "man"], "someone → jemand."),
    M("“Everything is ready.”", ["Alles ist fertig.", "Alle ist fertig.", "Etwas ist fertig."], "alles + singular verb."),
  ]);
  add("c-wortbildung", [
    M("___ Freundschaft", ["die", "das", "der"], "-schaft → die."),
    M("___ Häuschen", ["das", "die", "der"], "-chen → das."),
    M("___ Haustür (das Haus + die Tür)", ["die", "das", "der"], "Last word: die Tür."),
  ]);
  add("c-prepakk", [
    F("Wir gehen ohne ___ Hund spazieren. (unser)", "unseren|unsern", "ohne + Akk m → unseren."),
    F("Ich habe ein Geschenk für ___ Freundin. (dein)", "deine", "für + Akk f → deine."),
    M("Das Auto fährt gegen ___ Baum.", ["einen", "einem", "ein"], "gegen + Akk m → einen."),
    M("Wir sitzen um ___ Tisch.", ["den", "dem", "der"], "um + Akk m → den."),
    M("Ich bin ___ den Plan. (against)", ["gegen", "ohne", "durch"], "gegen = against."),
  ]);
  add("c-wechselprep", [M("Ich gehe ___ Bett. (in + das)", ["ins", "im", "in dem"], "Wohin? → ins Bett.")]);
  add("c-prepzeit", [
    M("Der Laden ist ___ 9 Uhr geöffnet. (from 9 on)", ["ab", "seit", "vor"], "Start point → ab."),
    M("___ dem Essen putze ich mir die Zähne. (after)", ["Nach", "Vor", "Seit"], "after → nach."),
  ]);
  add("c-hauptsatz", [
    O("Put in order:", "Leider habe ich heute keine Zeit|Ich habe heute leider keine Zeit|Heute habe ich leider keine Zeit", "Verb in position 2.", true),
    O("Put in order:", "Ruf mich bitte morgen an|Ruf mich morgen bitte an", "Imperative: verb first, prefix at the end.", true),
    M("Which is correct?", ["Wo wohnst du jetzt?", "Wo du wohnst jetzt?", "Wo jetzt wohnst du?"], "W-question: verb right after the W-word."),
    SF("Start with “Im Sommer”: Wir fahren nach Italien.", "Im Sommer fahren wir nach Italien", "Verb 2nd, subject after the verb."),
  ]);
  add("c-nebensatz", [
    O("Put in order:", "Weißt du, wann der Kurs beginnt", "W-word → verb at the end.", true),
    M("Which is correct?", ["Ich hoffe, dass du bald gesund wirst.", "Ich hoffe, dass du wirst bald gesund.", "Ich hoffe dass du bald gesund wirst."], "Verb last + comma."),
    M("Which is correct?", ["Als ich ankam, war niemand da.", "Als ich ankam, niemand war da.", "Als ankam ich, war niemand da."], "Nebensatz first → verb, verb."),
    SF("Join with weil: Ich lerne viel. Ich will die Prüfung bestehen.", "Ich lerne viel, weil ich die Prüfung bestehen will", "Modal at the very end."),
    SF("Join with dass: Es ist schön. Du bist hier.", "Es ist schön, dass du hier bist", "bist at the end."),
  ]);
  add("c-weil", [
    M("Ich mache heute nichts, ___ ich müde bin.", ["weil", "denn", "deshalb"], "Verb at the end → weil."),
    M("Ich mache heute nichts, ___ ich bin müde.", ["denn", "weil", "deshalb"], "Normal order → denn."),
    M("Ich bin müde, ___ mache ich heute nichts.", ["deshalb", "denn", "weil"], "Verb right after → deshalb."),
    O("Put in order:", "Weil ich keine Zeit habe, komme ich nicht|Ich komme nicht, weil ich keine Zeit habe", "weil-clause first → verb, verb.", true),
  ]);
  add("c-dass", [
    M("Ich bin froh, ___ du gekommen bist.", ["dass", "das", "ob"], "Conjunction → dass."),
    F("Es ist wichtig, dass man genug ___. (schlafen)", "schläft", "Verb at the end, man → er-form."),
    O("Put in order:", "Ich glaube, dass sie recht hat", "dass → verb at the end."),
    SF("Give your opinion with “Ich denke, dass …”: Das Wetter wird morgen besser.", "Ich denke, dass das Wetter morgen besser wird", "wird at the end."),
    SF("Same opinion without dass: Ich denke, … (das Wetter / morgen besser werden)", "Ich denke, das Wetter wird morgen besser", "Without dass → normal order."),
  ]);
  add("c-wenn", [
    M("Ich bin glücklich, ___ die Sonne scheint.", ["wenn", "ob", "als"], "Condition / every time → wenn."),
    M("___ du Hilfe brauchst, ruf mich an!", ["Wenn", "Ob", "Dass"], "Condition → wenn."),
    M("Ich weiß nicht, ___ das Geschäft heute offen ist.", ["ob", "wenn", "als"], "whether → ob."),
    M("Which is correct?", ["Wenn ich krank bin, bleibe ich im Bett.", "Wenn ich bin krank, bleibe ich im Bett.", "Wenn ich krank bin, ich bleibe im Bett."], "Verb at the end, then verb, verb."),
    O("Put in order:", "Wenn es kalt ist, trinke ich Tee|Ich trinke Tee, wenn es kalt ist", "verb, verb.", true),
    F("Wenn ich Zeit ___, gehe ich ins Kino. (haben)", "habe", "Verb at the end of the wenn-clause."),
    F("Wenn du morgen kommst, ___ ich einen Kuchen. (backen)", "backe", "Main clause after wenn-clause: verb first."),
  ]);
  add("c-alswenn", [
    M("___ wir in Spanien waren, hat es jeden Tag geregnet.", ["Als", "Wenn", "Ob"], "One holiday (one period) in the past → als."),
    M("___ ich in den Ferien bin, schlafe ich lange.", ["Wenn", "Als", "Ob"], "Present, repeated → wenn."),
    F("___ ich klein war, hatte ich einen Hund. (when)", "Als|als", "One period in the past → als."),
    F("Immer ___ es regnete, spielten wir drinnen. (when)", "wenn", "Repeated in the past → wenn."),
    O("Put in order:", "Als ich nach Hause kam, war das Essen fertig|Das Essen war fertig, als ich nach Hause kam", "als + verb at the end.", true),
  ]);
  add("c-indirekt", [
    M("Wie spät ist es? → Können Sie mir sagen, …", ["wie spät es ist?", "wie spät ist es?", "ob es spät ist?"], "W-word + verb at the end."),
    M("Er fragt mich: „Wo wohnst du?“ → Er fragt, …", ["wo ich wohne.", "wo du wohnst.", "wo wohne ich."], "Change the person, verb at the end."),
    SF("Make it polite with “Wissen Sie, …”: Wo ist hier eine Apotheke?", "Wissen Sie, wo hier eine Apotheke ist", "Verb at the end."),
  ]);
  add("c-trotzdem", [
    M("Es war kalt, ___ sind wir schwimmen gegangen.", ["trotzdem", "deshalb", "weil"], "Surprising → trotzdem."),
    M("Es war kalt, ___ sind wir zu Hause geblieben.", ["deshalb", "trotzdem", "denn"], "Expected → deshalb."),
    F("Ich habe Kopfschmerzen. ___ gehe ich zur Arbeit. (but still)", "Trotzdem|trotzdem", "Surprising → trotzdem."),
    F("Der Zug ist ausgefallen, ___ nehme ich ein Taxi. (so)", "deshalb|deswegen", "Expected → deshalb."),
    M("“deswegen” means …", ["the same as deshalb", "the same as trotzdem", "because"], "deswegen = deshalb."),
    M("Which is correct?", ["Ich habe viel gegessen, trotzdem habe ich Hunger.", "Ich habe viel gegessen, trotzdem ich habe Hunger.", "Ich habe viel gegessen, trotzdem Hunger ich habe."], "trotzdem + verb."),
  ]);
  add("c-relativ", [
    F("Wie heißt das Restaurant, ___ du so gut findest?", "das", "Akk n → das."),
    M("Das ist der Bus, ___ zum Bahnhof fährt.", ["der", "den", "die"], "The bus goes → Nom m."),
  ]);
  add("c-konnektoren", [
    M("Willst du Tee ___ Kaffee?", ["oder", "aber", "sondern"], "or → oder."),
    M("Ich komme gern, ___ ich muss früh nach Hause.", ["aber", "sondern", "dann"], "but (contrast) → aber."),
    M("Zuerst gehen wir einkaufen, ___ kochen wir.", ["dann", "denn", "aber"], "then → dann + verb."),
    O("Put in order:", "Zuerst lerne ich die Wörter, dann mache ich die Übungen", "Both adverbs take position 1.", true),
    SF("Start with “Außerdem”: Die Wohnung hat einen Balkon.", "Außerdem hat die Wohnung einen Balkon", "außerdem + verb + subject."),
  ]);
  add("c-negation", [
    M("Ich trinke ___ Alkohol. (never)", ["nie", "kein nie", "nicht nie"], "never → nie."),
    F("Ich habe ___ Lust auf Kino.", "keine", "die Lust → keine."),
  ]);
  add("c-e-person", [
    M("Card: “Wohnort?” — The best question:", ["Wo wohnen Sie?", "Wann wohnen Sie?", "Wer ist Ihr Wohnort?"], "Wo wohnen Sie?"),
    M("Card: “Hobby?” — The best question:", ["Was ist Ihr Hobby? / Was machen Sie in Ihrer Freizeit?", "Wie viel Hobby haben Sie?", "Wo ist Ihr Hobby?"], "Was ist Ihr Hobby?"),
    M("“I've been learning German for a year.”", ["Ich lerne seit einem Jahr Deutsch.", "Ich habe seit einem Jahr Deutsch gelernt.", "Ich lerne vor einem Jahr Deutsch."], "seit + present."),
    SF("Answer in a full sentence: Woher kommen Sie? (Indien)", "Ich komme aus Indien", "aus + country."),
  ]);
  add("c-e-plan", [
    M("Your partner suggests 10 am, but you have a doctor's appointment:", ["Um 10 Uhr kann ich leider nicht, da habe ich einen Termin beim Arzt.", "Um 10 Uhr ich kann nicht.", "Nein, 10 Uhr."], "Decline + reason."),
    M("You agree on the final time:", ["Gut, dann treffen wir uns um 14 Uhr.", "Gut, dann wir treffen uns um 14 Uhr.", "Gut, um 14 Uhr wir treffen."], "dann + verb."),
    F("Wie ___ es mit Sonntag? (Konjunktiv II of sein)", "wäre|waere", "Wie wäre es mit …?"),
    SF("Suggest going to the cinema together on Saturday (start with “Wollen wir …”).", "Wollen wir am Samstag zusammen ins Kino gehen|Wollen wir am Samstag ins Kino gehen|Wollen wir zusammen am Samstag ins Kino gehen", "Wollen wir … gehen?"),
  ]);
  add("c-e-opinion", [
    M("You partly agree:", ["Ja, aber …", "Genau!", "Das stimmt nicht."], "Ja, aber … = partly agree."),
    F("Ich bin ___, weil Autos die Luft schmutzig machen. (against it)", "dagegen", "da + gegen."),
    F("Ein ___ ist, dass man viel Geld spart. (advantage)", "Vorteil", "der Vorteil."),
    SF("Give your opinion with “Ich finde es gut, dass …”: Man kann online einkaufen.", "Ich finde es gut, dass man online einkaufen kann", "Modal at the very end."),
  ]);
  add("c-e-feelings", [
    M("A friend is ill:", ["Gute Besserung!", "Guten Appetit!", "Guten Rutsch!"], "Gute Besserung = get well soon."),
    M("New Year's Eve:", ["Guten Rutsch ins neue Jahr!", "Gute Besserung!", "Frohe Ostern!"], "Guten Rutsch (Plattform 2)."),
    F("Herzlichen Glückwunsch ___ Geburtstag! (zu + dem)", "zum", "zum Geburtstag."),
    F("Es tut ___ leid, dass ich nicht kommen kann. (ich)", "mir", "leidtun + Dativ."),
  ]);
  add("c-e-request", [
    M("You ask a colleague to open the window (very polite):", ["Würden Sie bitte das Fenster aufmachen?", "Machen Sie das Fenster auf!", "Sie machen das Fenster auf."], "Würden Sie bitte …?"),
    M("You apologise for being late:", ["Entschuldigung, dass ich zu spät komme.", "Entschuldigung für zu spät.", "Ich bin spät, sorry."], "Entschuldigung, dass …"),
    F("Könnten Sie mir einen ___ tun? (favour)", "Gefallen", "einen Gefallen tun."),
    SF("Make it polite with “Könnten Sie bitte …”: Machen Sie die Musik leiser!", "Könnten Sie bitte die Musik leiser machen|Könnten Sie die Musik bitte leiser machen", "Könnten Sie bitte … machen?"),
  ]);
  add("c-e-info", [
    M("“Is it far?”", ["Ist das weit?", "Ist das lang?", "Ist das groß?"], "weit = far."),
    M("“Turn left at the traffic lights.”", ["Gehen Sie an der Ampel links.", "Gehen Sie an die Ampel links.", "Gehen Sie bei Ampel links."], "an der Ampel (Wo? → Dat)."),
    F("Gehen Sie hier ___ und dann rechts. (straight on)", "geradeaus", "geradeaus."),
    SF("Ask politely with “Können Sie mir sagen, …”: Wo ist der Bahnhof?", "Können Sie mir sagen, wo der Bahnhof ist", "Verb at the end."),
  ]);
  add("c-e-advice", [
    M("Your friend can't remember new words. A tip:", ["Du könntest Vokabelkarten schreiben.", "Du könntest Vokabelkarten geschrieben.", "Du kannst Vokabelkarten schreibst."], "könntest + infinitive."),
    M("Which is advice, not an instruction?", ["Du solltest mehr schlafen.", "Du sollst mehr schlafen.", "Du musst schlafen!"], "solltest = advice."),
    F("An deiner ___ würde ich zum Arzt gehen.", "Stelle", "An deiner Stelle …"),
    SF("Give advice with “Du solltest …”: weniger Kaffee trinken", "Du solltest weniger Kaffee trinken", "solltest + infinitive at the end."),
  ]);
  add("c-e-phone", [
    M("The clerk asks “Möchten Sie einen Platz reservieren?” — You say yes, by the window:", ["Ja, gern, am Fenster bitte.", "Ja, gern, im Fenster bitte.", "Ja, Fenster gern reservieren."], "am Fenster / am Gang."),
    M("You want to withdraw money:", ["Ich möchte Geld abheben.", "Ich möchte Geld aufheben.", "Ich möchte Geld überweisen."], "Geld abheben = withdraw."),
    F("Kann Frau Klein mich ___? (call back)", "zurückrufen", "zurückrufen."),
    F("Wann ___ ich in Berlin an? (ankommen)", "komme", "an|kommen: komme … an."),
  ]);
  add("c-e-describe", [
    M("“In the middle there is a table.”", ["In der Mitte steht ein Tisch.", "Im Mitte steht ein Tisch.", "In die Mitte steht ein Tisch."], "in der Mitte (Dat f)."),
    M("Film opinion:", ["Der Film hat mir sehr gut gefallen.", "Der Film hat mich sehr gut gefallen.", "Ich habe den Film gut gefallen."], "gefallen + Dativ: mir."),
    F("Die Stadt ___ im Süden von Deutschland. (is situated)", "liegt", "liegen = be situated."),
    F("In dem Film ___ es um eine Familie. (is about)", "geht", "es geht um."),
  ]);
  add("c-e-present", [
    M("You introduce your plan:", ["Zuerst spreche ich über …, danach über …", "Zuerst ich spreche über …, danach ich …", "Ich spreche zuerst, danach ich."], "zuerst/danach + verb."),
    F("Ich gebe euch ein ___: … (example)", "Beispiel", "das Beispiel."),
    F("Gibt es noch ___? (questions)", "Fragen", "Gibt es noch Fragen?"),
    O("Put in order:", "Ich möchte euch heute mein Hobby vorstellen", "Infinitive at the end.", true),
  ]);
  add("c-e-react", [
    M("“Could you speak more slowly, please?”", ["Können Sie bitte langsamer sprechen?", "Können Sie bitte langsam sprechen werden?", "Sprechen Sie langsamer bitte können?"], "Polite request."),
    M("You didn't know that:", ["Das habe ich nicht gewusst.", "Das habe ich nicht gewissen.", "Das weiß ich nicht gewusst."], "wissen → gewusst."),
    F("Wie ___ man das? (spell — schreiben)", "schreibt", "Wie schreibt man das?"),
    F("Ich habe ___ gewusst, dass es in Deutschland so viele Hunde gibt. (not)", "nicht", "Ich habe nicht gewusst, dass …"),
  ]);
  add("c-e-write", [
    M("Informal message to your friend Tom — greeting:", ["Lieber Tom,", "Sehr geehrter Tom,", "Liebe Tom,"], "Male friend → Lieber."),
    M("You must cover 3 points but only answered 2. What happens?", ["You lose points for the missing one", "Nothing, 2 are enough", "The text is not marked"], "Every point counts."),
    SF("Write the informal ending + closing (2 words): Viele …", "Viele Grüße", "Viele Grüße."),
  ]);
  add("c-passiv", [
    M("A sign says: “Hier wird gebaut.” It means …", ["Construction is going on here.", "Someone built this.", "You must build here."], "Passive: wird gebaut."),
    M("Active: Der Arzt untersucht den Patienten. → Passive:", ["Der Patient wird vom Arzt untersucht.", "Den Patienten wird vom Arzt untersucht.", "Der Patient ist vom Arzt untersuchen."], "Akk object → Nom subject; wird + Partizip."),
  ]);
})();
