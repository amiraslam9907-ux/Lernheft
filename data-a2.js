/* Lernheft content: A2 topics + corrections to the notes. */
(function () {
  const LH = window.LH;
  const { tbl, ex, M, F } = LH;
  const T = (t) => LH.topics.push(Object.assign({ level: "A2" }, t));

  // [verb, preposition, case, meaning]
  const FIXED = [
    ["achten", "auf", "A", "to pay attention to"], ["anfangen", "mit", "D", "to begin with"], ["antworten", "auf", "A", "to answer (a question)"],
    ["arbeiten", "für", "A", "to work for"], ["sich ärgern", "über", "A", "to be annoyed about"], ["beginnen", "mit", "D", "to begin with"],
    ["berichten", "über", "A", "to report on"], ["sich beschäftigen", "mit", "D", "to busy oneself with"], ["bestehen", "aus", "D", "to consist of"],
    ["sich bewerben", "um", "A", "to apply for"], ["bitten", "um", "A", "to ask for"], ["danken", "für", "A", "to thank for"],
    ["denken", "an", "A", "to think of"], ["diskutieren", "mit", "D", "to discuss with (someone)"], ["diskutieren", "über", "A", "to discuss (a topic)"],
    ["einladen", "zu", "D", "to invite to"], ["erzählen", "von", "D", "to tell about"], ["sich erinnern", "an", "A", "to remember"],
    ["sich entscheiden", "für", "A", "to decide on"], ["sich entschuldigen", "für", "A", "to apologise for"], ["sich entschuldigen", "bei", "D", "to apologise to"],
    ["fragen", "nach", "D", "to ask about"], ["sich freuen", "auf", "A", "to look forward to"], ["sich freuen", "über", "A", "to be pleased about"],
    ["gratulieren", "zu", "D", "to congratulate on"], ["gehören", "zu", "D", "to belong to, be part of"], ["glauben", "an", "A", "to believe in"],
    ["sich gewöhnen", "an", "A", "to get used to"], ["hören", "von", "D", "to hear from / about"], ["sich informieren", "über", "A", "to find out about"],
    ["sich interessieren", "für", "A", "to be interested in"], ["interessiert sein", "an", "D", "to be interested in"], ["sich kümmern", "um", "A", "to take care of"],
    ["lachen", "über", "A", "to laugh about"], ["schreiben", "an", "A", "to write to"], ["sprechen", "mit", "D", "to speak with"],
    ["sprechen", "über", "A", "to speak about"], ["sorgen", "für", "A", "to look after"], ["sich sorgen", "um", "A", "to worry about"],
    ["telefonieren", "mit", "D", "to phone (someone)"], ["teilnehmen", "an", "D", "to take part in"], ["träumen", "von", "D", "to dream of"],
    ["sich unterhalten", "mit", "D", "to chat with"], ["sich unterhalten", "über", "A", "to chat about"], ["überzeugt sein", "von", "D", "to be convinced of"],
    ["sich verabschieden", "von", "D", "to say goodbye to"], ["sich verlieben", "in", "A", "to fall in love with"], ["sich verstehen", "mit", "D", "to get on with"],
    ["warten", "auf", "A", "to wait for"], ["abhängen", "von", "D", "to depend on"],
  ];
  const CASE = { A: "Akk", D: "Dat" };
  const PREPS = ["auf", "über", "für", "mit", "an", "um", "von", "zu", "aus", "bei", "nach", "in"];

  T({
    id: "a2-fixedprep", title: "Verbs with prepositions", de: "Verben mit festen Präpositionen", src: "Typed notes p. 52–56 · A2 notes p. 1–3",
    summary: "warten auf, sich freuen auf / über, denken an … 50 verbs.",
    sections: [
      { h: "The idea", p: "Some verbs always use a fixed preposition, often not the one English would use: <i>Ich warte <b>auf</b> meinen Freund</i> (wait <b>for</b>). Learn the verb, the preposition and the case together." },
      { h: "The case comes from the preposition group", p: "Dativ prepositions (mit, von, zu, aus, bei, nach) → <b>Dativ</b>. Akkusativ prepositions (für, um …) → <b>Akkusativ</b>. Wechsel prepositions (an, auf, über, in) → <b>mostly Akkusativ</b> with these verbs. Exceptions to remember: <b>teilnehmen an + D</b>, <b>interessiert sein an + D</b>." },
      { h: "Same verb, different meaning", p: ex([["Ich freue mich <b>auf</b> das Wochenende.", "looking forward to (future)"], ["Ich freue mich <b>über</b> das Geschenk.", "pleased about (already here)"], ["Er sorgt <b>für</b> seine Kinder.", "He looks after his children."], ["Sie sorgt sich <b>um</b> ihre Kinder.", "She worries about her children."], ["Er entschuldigt sich <b>bei</b> seinem Freund <b>für</b> den Fehler.", "apologise to someone / for something"]]) },
      { h: "Full list", p: tbl(["Verb", "Prep. + case", "Meaning"], FIXED.map(([v, p, c, m]) => [v, `${p} + ${CASE[c]}`, m])) },
    ],
    gen: () => FIXED.map(([v, p, c, m], i) => {
      const valid = FIXED.filter((f) => f[0] === v).map((f) => f[1]);
      const otherCase = c === "A" ? "D" : "A";
      const d1 = `${p} + ${CASE[otherCase]}`;
      const d2p = LH.pick(PREPS, 1, valid)[0];
      return { id: `fp:${i}`, k: "mc", q: `${v} ___ — ${m}`, o: [`${p} + ${CASE[c]}`, d1, `${d2p} + ${CASE[c]}`], x: `${v} ${p} + ${CASE[c] === "Akk" ? "Akkusativ" : "Dativ"} — ${m}.` };
    }),
    cardsGen: () => FIXED.map(([v, p, c, m]) => [`${m}`, `${v} <b>${p}</b> + ${CASE[c]}`]),
    qs: [
      F("Ich warte ___ meinen Freund.", "auf", "warten auf + Akk."),
      F("Wir sprechen ___ das Wetter.", "über", "sprechen über + Akk = talk about."),
      F("Sie dankt ihrem Bruder ___ das Geschenk.", "für", "danken für + Akk."),
      F("Dieses Gedicht besteht ___ 20 Zeilen.", "aus", "bestehen aus + Dat."),
      F("Ich interessiere mich ___ Musik.", "für", "sich interessieren für + Akk."),
      F("Er denkt oft ___ seine Mutter.", "an", "denken an + Akk."),
      F("Ich freue mich ___ das Wochenende. (looking forward)", "auf", "auf = something in the future."),
      F("Ich freue mich ___ das Geschenk. (pleased, already received)", "über", "über = something already here."),
      F("Sie kümmert sich ___ ihre Kinder.", "um", "sich kümmern um + Akk."),
      F("Er telefoniert ___ seiner Schwester.", "mit", "telefonieren mit + Dat."),
      F("Wir nehmen ___ dem Kurs teil.", "an", "teilnehmen an + Dat (an exception: Dativ)."),
      F("Ich träume ___ einem Haus in Berlin.", "von", "träumen von + Dat."),
      F("Er entschuldigt sich ___ seinem Freund. (to)", "bei", "sich entschuldigen bei + Dat (to a person)."),
      F("Er entschuldigt sich ___ seinen Fehler. (for)", "für", "sich entschuldigen für + Akk (for something)."),
      F("Wir müssen ___ unsere Wörter achten.", "auf", "achten auf + Akk."),
      F("Sie bewirbt sich ___ diese Stelle.", "um", "sich bewerben um + Akk."),
      F("Ich warte auf ___ Bus. (the)", "den", "auf here takes Akk (fixed preposition) → den."),
      F("Hast du mit ___ Arbeit angefangen? (the)", "der", "anfangen mit + Dat; Arbeit is feminine → der."),
      M("sich freuen auf vs. sich freuen über:", ["auf = looking forward to; über = pleased about", "They mean the same", "auf = Dativ, über = Akkusativ"], "Both take Akkusativ; the meaning differs."),
      M("“Er sorgt für seine Kinder” vs “Sie sorgt sich um ihre Kinder”:", ["He looks after them / She worries about them", "Both mean worry", "Both mean look after"], "sorgen für = look after; sich sorgen um = worry."),
    ],
  });

  T({
    id: "a2-wechsel", title: "Two-way prepositions", de: "Wechselpräpositionen", src: "Typed notes p. 33–34, 43–47, 51–52",
    summary: "an auf hinter unter über vor in neben zwischen: motion → Akk, location → Dat.",
    sections: [
      { h: "A A H U U V I N Z", p: tbl(["Prep.", "Meaning"], [["an", "on (vertical), at, to (water)"], ["auf", "on (horizontal)"], ["hinter", "behind"], ["unter", "under, among"], ["über", "over, above, across, about"], ["vor", "in front of, before, to (time)"], ["in", "in, into"], ["neben", "next to"], ["zwischen", "between"]]) },
      { h: "Akk or Dat? (S D M A)", p: "<b>S</b>tatic → <b>D</b>ativ (wo?) · <b>M</b>otion → <b>A</b>kkusativ (wohin?)." + ex([["Ich lege das Buch auf <b>den</b> Tisch.", "motion → Akk"], ["Das Buch liegt auf <b>dem</b> Tisch.", "location → Dat"], ["Ich hänge das Bild an <b>die</b> Wand.", "motion"], ["Das Bild hängt an <b>der</b> Wand.", "location"]]) + tbl(["Motion (+ Akk)", "Location (+ Dat)"], [["legen (lay down)", "liegen (lie)"], ["stellen (stand up)", "stehen (stand)"], ["setzen (sit down)", "sitzen (sit)"], ["hängen, hängte (hang up)", "hängen, hing (be hanging)"]]) },
      { h: "in with places and countries", p: tbl(["Motion (Akk)", "Location (Dat)"], [["ins Kino / ins Büro", "im Kino / im Büro"], ["in die Schule", "in der Schule"], ["in die Schweiz / Türkei", "in der Schweiz / Türkei"], ["in die USA", "in den USA"], ["in den Iran", "im Iran"]]) + "an + water and edges: Er geht <b>an den</b> Fluss. Er steht <b>an der</b> Tür." },
    ],
    cards: [["S D M A", "Static → Dativ, Motion → Akkusativ"], ["legen / liegen", "lay down (Akk) / lie (Dat)"], ["stellen / stehen", "stand up (Akk) / stand (Dat)"], ["an vs auf", "an = vertical surface · auf = horizontal surface"]],
    qs: [
      F("Ich lege das Buch auf ___ Tisch.", "den", "legen = motion → Akk."),
      F("Das Buch liegt auf ___ Tisch.", "dem", "liegen = location → Dat."),
      F("Ich hänge das Bild an ___ Wand.", "die", "Motion → Akk; Wand is feminine."),
      F("Das Bild hängt an ___ Wand.", "der", "Location → Dat feminine → der."),
      F("Die Katze geht hinter ___ Sofa.", "das", "Motion → Akk neuter."),
      F("Die Katze sitzt hinter ___ Sofa.", "dem", "Location → Dat neuter."),
      F("Das Kind geht unter ___ Tisch.", "den", "Motion → Akk."),
      F("Das Kind sitzt unter ___ Tisch.", "dem", "Location → Dat."),
      F("Er geht ___ Kino. (in + das)", "ins", "Motion → in das = ins."),
      F("Er ist ___ Kino. (in + dem)", "im", "Location → in dem = im."),
      F("Ich setze mich neben ___ Vater. (my)", "meinen", "sich setzen = motion → Akk."),
      F("Das Kind sitzt neben ___ Vater. (his)", "seinem", "sitzen = location → Dat."),
      F("Das Wasser ist in ___ Flasche.", "der", "Location → Dat feminine."),
      F("Er legt den Stuhl zwischen den Tisch und ___ Bett.", "das", "Motion → Akk; Bett is neuter."),
      M("“He is in the USA.”", ["Er ist in den USA.", "Er ist in die USA.", "Er ist nach USA."], "die USA is plural; location → Dat plural den."),
      M("“He goes to Iran.”", ["Er geht in den Iran.", "Er geht nach Iran.", "Er geht in dem Iran."], "der Iran has an article → in + Akk."),
      M("an vs auf (“on”):", ["an = vertical surface (wall); auf = horizontal (table)", "an = horizontal; auf = vertical", "No difference"], "Bild an der Wand, Buch auf dem Tisch."),
      M("Two-way prepositions take Akkusativ when …", ["there is motion / direction (wohin?)", "there is no motion", "the object is a person"], "S D M A."),
      M("Which pair is motion + location?", ["stellen / stehen", "stehen / stellen", "liegen / legen"], "stellen (put upright) = motion; stehen = location."),
      M("“She studies at the university.”", ["Sie studiert an der Universität.", "Sie studiert auf der Universität.", "Sie studiert in die Universität."], "an der Universität is the fixed expression."),
    ],
  });

  T({
    id: "a2-reflexive", title: "Reflexive verbs", de: "Reflexivpronomen", src: "Typed notes p. 6 · A2 notes p. 19–20 · HAND WRITTEN NOTES p. 123–124",
    summary: "mich / mir, sich, and where the pronoun goes.",
    sections: [
      { h: "Forms", p: tbl(["", "Akk", "Dat"], [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er / es / sie", "sich", "sich"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie / Sie", "sich", "sich"]]) },
      { h: "Akk or Dat?", p: "If the sentence also has a simple object, the reflexive is <b>Dativ</b>; otherwise <b>Akkusativ</b>." + ex([["Ich wasche <b>mich</b>.", "I wash myself."], ["Ich wasche <b>mir</b> den Kopf.", "I wash my hair. (den Kopf is the object)"]]) },
      { h: "Position", p: "Statement: right <b>after the verb</b>. Question: right <b>after the subject</b>." + ex([["Ich bewerbe <b>mich</b> um diese Stelle.", ""], ["Bewerben Sie <b>sich</b> um diese Stelle?", ""], ["Wir freuen <b>uns</b> auf das Ergebnis.", ""], ["Setzen Sie <b>sich</b>!", "Sit down!"], ["Wir treffen <b>uns</b>.", "We meet (each other)."]]) },
    ],
    qs: [
      F("Ich bewerbe ___ um diese Stelle.", "mich", "ich → mich."),
      F("Wir freuen ___ auf das Ergebnis.", "uns", "wir → uns."),
      F("Setzen Sie ___!", "sich", "Sie → sich."),
      F("Freust du ___ über das Ergebnis?", "dich", "du → dich."),
      F("Ich wasche ___ den Kopf.", "mir", "There's another object (den Kopf), so Dativ."),
      F("Ich wasche ___.", "mich", "No other object, so Akkusativ."),
      F("Ihr interessiert ___ für Musik.", "euch", "ihr → euch."),
      F("Er entschuldigt ___ bei seinem Freund.", "sich", "er → sich."),
      F("Sie gewöhnen ___ an diese Situation.", "sich", "sie (they) → sich."),
      F("Wir ärgern ___ über das Wetter.", "uns", "wir → uns."),
      M("Reflexive pronoun for er, sie, es, sie (they) and Sie:", ["sich", "ihm", "sie"], "All 3rd persons and Sie use sich."),
      M("Where does the reflexive go in a question?", ["After the subject: Freust du dich …?", "After the verb: Freust dich du …?", "At the end"], "Question → after the subject."),
      M("When is the reflexive pronoun Dativ?", ["When there is also an Akkusativ object", "Always with ich", "Never"], "Ich wasche mir den Kopf."),
    ],
  });

  T({
    id: "a2-adjective", title: "Adjective endings", de: "Adjektivendungen", src: "Typed notes p. 62–66 · A2 notes p. 5–10 · HAND WRITTEN NOTES p. 108–114",
    summary: "Endings after der-words, ein-words and with no article — plus the shortcuts.",
    sections: [
      { h: "When is there an ending?", p: "Only when the adjective comes <b>before a noun</b> (visible or hidden). <i>Das Buch ist interessant</i> → no ending. <i>Welchen Kuli kaufst du? — Den blau<b>en</b>.</i> → ending, because Kuli is understood. Endings always start with <b>-e</b> and have one or two letters (e, en, em, er, es)." },
      { h: "1. After der / dieser / welcher", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "-e", "-e", "-e", "-en"], ["Akk", "-en", "-e", "-e", "-en"], ["Dat", "-en", "-en", "-en", "-en"], ["Gen", "-en", "-en", "-en", "-en"]]) },
      { h: "2. After ein / kein / mein …", p: tbl(["", "mas", "neu", "fem", "pl*"], [["Nom", "-er", "-es", "-e", "-en"], ["Akk", "-en", "-es", "-e", "-en"], ["Dat", "-en", "-en", "-en", "-en"], ["Gen", "-en", "-en", "-en", "-en"]]) + "*plural only after kein / mein … (ein has no plural)." },
      { h: "3. No article", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "-er", "-es", "-e", "-e"], ["Akk", "-en", "-es", "-e", "-e"], ["Dat", "-em", "-em", "-er", "-en"], ["Gen", "-en", "-en", "-er", "-er"]]) + "Trick: imagine the definite article and copy its ending — der → -er, den → -en, dem → -em, das → -es, die → -e (but des → <b>-en</b>)." },
      { h: "Class shortcuts", p: "1. After <b>den, dem, des, einen, einem, eines, einer</b> → always <b>-en</b>.<br>2. After <b>das, eine</b> → <b>-e</b>.<br>3. After <b>der</b>: masculine → -e; feminine/plural (Dat, Gen) → -en.<br>4. After <b>die</b>: feminine → -e; plural → -en.<br>5. After <b>ein</b>: masculine → -er; neuter → -es.<br>6. Possessives and kein: singular like ein; plural → -en." + ex([["Er kauft ein blau<b>es</b> Auto.", "ein + neuter → -es"], ["Sie kauft einen neu<b>en</b> Kuli.", "einen → -en"], ["Das klein<b>e</b> Kind geht mit seiner alt<b>en</b> Mutter.", "das → -e; seiner → -en"], ["Gut<b>e</b> Leute helfen alt<b>en</b> Leuten.", "no article: Nom pl -e, Dat pl -en"]]) },
    ],
    cards: [["after den, dem, des, einen, einem, eines, einer", "-en"], ["after das, eine", "-e"], ["ein + masculine (Nom)", "-er"], ["ein + neuter (Nom/Akk)", "-es"], ["no article + dem-case (Dat m/n)", "-em"], ["no article, imagine …", "der→er, den→en, dem→em, des→en, das→es, die→e"]],
    qs: [
      F("Ich brauche einen blau___ Kuli.", "en", "einen → -en."),
      F("Die neu___ Uhr ist schön.", "e", "die + feminine → -e."),
      F("Ein gut___ Buch ist ein guter Freund.", "es", "ein + neuter → -es."),
      F("Ein gutes Buch ist ein gut___ Freund.", "er", "ein + masculine → -er."),
      F("Das intelligent___ Kind liest ein neues Buch.", "e", "das → -e."),
      F("Das intelligente Kind liest ein neu___ Buch.", "es", "ein + neuter → -es."),
      F("Er hilft dem alt___ Mann.", "en", "dem → -en."),
      F("Sie ist eine gut___ Studentin.", "e", "eine → -e."),
      F("Der gut___ Mann hilft der alten Frau.", "e", "der + masculine → -e."),
      F("Der gute Mann hilft der alt___ Frau.", "en", "der + feminine (Dativ) → -en."),
      F("Ich helfe einem gut___ Freund.", "en", "einem → -en."),
      F("Blau___ Kuli liegt hier.", "er", "No article: imagine der → -er."),
      F("Ich brauche blau___ Kuli.", "en", "No article: imagine den → -en."),
      F("Neu___ Bücher sind interessant.", "e", "No article, plural Nom: imagine die → -e."),
      F("Meine alt___ Freunde kommen heute.", "en", "Possessive + plural → -en."),
      F("Dieses neu___ Buch gefällt mir.", "e", "dieses (Nom) works like das → -e."),
      F("Der Sohn dieses alt___ Mannes ist Arzt.", "en", "Genitiv → -en."),
      F("Er kauft ein blau___ Auto.", "es", "ein + neuter → -es."),
      F("Sie kauft einen neu___ Kuli.", "en", "einen → -en."),
      F("Gut___ Leute helfen alten Leuten.", "e", "No article, plural Nom → -e."),
      F("Ich trinke Tee mit warm___ Milch.", "er", "No article, mit + Dat feminine: imagine der → -er."),
      M("“Das Buch ist interessant” — why no ending?", ["The adjective comes after the noun", "Buch is neuter", "ist never takes endings"], "Endings only before a noun."),
      M("Welchen Kuli kaufst du? — Den blau___.", ["en", "e", "er"], "The noun is hidden but still there; den → -en."),
      M("After den, dem, des, einen, einem, eines, einer the ending is …", ["-en", "-e", "-er"], "Shortcut 1."),
      M("After das and eine the ending is …", ["-e", "-en", "-es"], "Shortcut 2."),
    ],
  });

  T({
    id: "a2-comparison", title: "Comparison", de: "Komparativ und Superlativ", src: "Typed notes p. 68–70 · A2 notes p. 11–13",
    summary: "alt – älter – am ältesten, and the irregular ones.",
    sections: [
      { h: "Rules", p: tbl(["", "Form", "alt"], [["Komparativ", "word + (umlaut) + er", "älter"], ["Superlativ + noun", "word + (umlaut) + (e)st + adj. ending", "der älteste Junge"], ["Superlativ alone", "am + word + (umlaut) + (e)sten", "am ältesten"]]) + "Umlaut on a / o / u in short words (alt, jung, kurz, groß). Extra <b>e</b> when needed for pronunciation (after -d, -t, -s, -z: am ältesten, am kürzesten). “than” = <b>als</b>." + ex([["Stefan ist alt. Markus ist älter als Stefan.", ""], ["Alexander ist der älteste Junge. / Alexander ist am ältesten.", ""]]) },
      { h: "Irregular", p: tbl(["Positiv", "Komparativ", "Superlativ"], [["gut", "besser", "am besten"], ["viel", "mehr", "am meisten"], ["gern", "lieber", "am liebsten"], ["hoch", "höher", "am höchsten"], ["nah", "näher", "am nächsten"], ["teuer", "teurer", "am teuersten"], ["dunkel", "dunkler", "am dunkelsten"]]) },
    ],
    cards: [["gut", "besser · am besten"], ["viel", "mehr · am meisten"], ["gern", "lieber · am liebsten"], ["hoch", "höher · am höchsten"], ["nah", "näher · am nächsten"], ["alt", "älter · am ältesten"], ["kurz", "kürzer · am kürzesten"]],
    qs: [
      F("Markus ist ___ als Stefan. (alt)", "älter", "Umlaut + er."),
      F("Alexander ist am ___. (alt)", "ältesten", "am + umlaut + esten."),
      F("Alexander ist der ___ Junge. (alt)", "älteste", "Superlative + adjective ending (der → -e)."),
      F("gut → besser → am ___", "besten", "Irregular."),
      F("viel → ___ → am meisten", "mehr", "Irregular."),
      F("gern → lieber → am ___", "liebsten", "Irregular."),
      F("hoch → ___ → am höchsten", "höher", "The c drops: höher."),
      F("nah → näher → am ___", "nächsten", "Irregular: nächst-."),
      F("Heute ist der ___ Tag. (kalt, superlative)", "kälteste", "kält + est + e."),
      F("Das Buch ist am ___. (interessant)", "interessantesten", "Ends in -t, so extra e: interessant-esten."),
      F("teuer → ___", "teurer", "The e of -er drops: teurer."),
      F("Ich trinke Tee ___ als Kaffee. (gern)", "lieber", "gern → lieber."),
      M("“than” in comparisons:", ["als", "wie", "dann"], "Markus ist älter als Stefan."),
      M("Superlative without a noun uses …", ["am … -sten", "der … -ste", "most …"], "Alexander ist am ältesten."),
    ],
  });

  T({
    id: "a2-ordinal", title: "Ordinal numbers & dates", de: "Ordinalzahlen", src: "A2 notes p. 14 · HAND WRITTEN NOTES p. 118, 188",
    summary: "der erste, zweite, dritte … zwanzigste; am zehnten Juli.",
    sections: [
      { h: "Rules", p: tbl(["Range", "Rule", "Examples"], [["2nd–19th", "number + t + ending", "zweit-, zehnt-, elft-, neunzehnt-"], ["20th +", "number + st + ending", "zwanzigst-, dreißigst-, dreiundzwanzigst-"], ["Exceptions", "learn them", "erst- (1st), dritt- (3rd), siebt- (7th), acht- (8th)"]]) + "Ordinals take adjective endings." + ex([["Das zweit<b>e</b> Kind ist intelligent.", "The second child is intelligent."], ["Ich habe am zehnt<b>en</b> Juli Geburtstag.", "am = an dem → -en"], ["Heute ist der viert<b>e</b> Zweite.", "Today is the 4th of February."]]) },
    ],
    qs: [
      F("1st: der ___ Tag", "erste", "Exception: erst-."),
      F("3rd: der ___ Tag", "dritte", "Exception: dritt-."),
      F("7th: der ___ Tag", "siebte", "Exception: siebt-."),
      F("20th: der ___ Tag", "zwanzigste", "20 + st + e."),
      F("Ich habe am ___ Juli Geburtstag. (10th)", "zehnten", "am → -en."),
      F("Das ___ Kind ist intelligent. (2nd)", "zweite", "das → -e."),
      F("Heute ist der ___ Zweite. (4th)", "vierte", "der → -e."),
      M("Ordinal rule from 20 upwards:", ["number + st + ending", "number + t + ending", "number + te"], "zwanzigste, dreißigste."),
      M("Which ordinal is irregular?", ["erst-", "viert-", "fünft-"], "erst, dritt, siebt, acht."),
    ],
  });

  T({
    id: "a2-genitive", title: "Genitive", de: "Genitiv", src: "Typed notes p. 72–73 · A2 notes p. 15–18",
    summary: "des Mannes, Tinas Bruder, and statt / trotz / wegen / während.",
    sections: [
      { h: "Use", p: "Answers <b>wessen?</b> (whose?). The Genitiv noun comes <b>after</b> the thing owned. Masculine and neuter nouns add <b>-es</b> (one syllable) or <b>-s</b> (two or more)." + ex([["Der Sohn des Mann<b>es</b> wohnt in Berlin.", "The man's son lives in Berlin."], ["Der Bruder mein<b>es</b> Freund<b>es</b> ist Arzt.", "My friend's brother is a doctor."], ["Der Bruder mein<b>er</b> Mutter ist mein Onkel.", "My mother's brother is my uncle."], ["Wie ist der Name dein<b>es</b> Vater<b>s</b>?", "What is your father's name?"]]) },
      { h: "Names", p: "Proper names go <b>first</b> and take -s without an apostrophe: <i>Tinas Bruder ist 8 Jahre alt.</i>" },
      { h: "Genitiv prepositions", p: tbl(["Prep.", "Meaning", "Example"], [["statt", "instead of", "Statt des Geldes schickte er die Bücher."], ["trotz", "in spite of", "Trotz des warmen Tages trägt er einen Pulli."], ["wegen", "because of", "Wegen der Prüfung gehe ich nicht ins Kino."], ["während", "during", "Während der Nacht bleibe ich zu Haus."]]) },
    ],
    qs: [
      F("Der Bruder ___ Freundes ist Arzt. (my)", "meines", "Genitiv masculine → meines."),
      F("Der Bruder ___ Mutter ist mein Onkel. (my)", "meiner", "Genitiv feminine → meiner."),
      F("Der Freund seines ___ wohnt in Berlin. (Bruder)", "Bruders", "Two syllables → -s."),
      F("Der Sohn des ___ wohnt in Berlin. (Mann)", "Mannes", "One syllable → -es."),
      F("___ Bruder wohnt in Frankfurt. (Tina's)", "Tinas", "Name + s, no apostrophe."),
      F("Wie ist der Name deines ___? (Vater)", "Vaters", "Genitiv masculine → -s."),
      F("Trotz ___ warmen Tages trägt er einen Pulli.", "des", "trotz + Genitiv."),
      F("Wegen ___ Prüfung gehe ich nicht ins Kino.", "der", "wegen + Genitiv; Prüfung is feminine."),
      F("Während ___ Nacht bleibe ich zu Haus.", "der", "während + Genitiv."),
      F("Statt ___ Geldes schickte er die Bücher.", "des", "statt + Genitiv; Geld is neuter."),
      M("One-syllable masculine nouns in Genitiv take …", ["-es (des Mannes)", "-s (des Manns)", "-n"], "One syllable → -es; two or more → -s."),
      M("Which prepositions take Genitiv?", ["statt, trotz, wegen, während", "mit, von, zu", "für, um, durch"], "statt, trotz, wegen, während."),
      M("Proper names in Genitiv:", ["Tinas Bruder", "der Bruder von Tinas", "Tina's Bruder"], "No apostrophe."),
    ],
  });

  T({
    id: "a2-past", title: "Simple past", de: "Präteritum", src: "Typed notes p. 13–15, 18–26 · A2 notes p. 27–28",
    summary: "spielte, kam, war, hatte, konnte — and when to use it.",
    sections: [
      { h: "When", p: "For <b>sein, haben and the modal verbs</b>, use the Präteritum (in speech too). For other verbs, the Perfekt is preferred in speaking; the Präteritum is used in writing and stories." },
      { h: "Weak verbs: stem + te / ete", p: "spielen → spiel<b>te</b>, arbeiten → arbeit<b>ete</b>. ich and er/es/sie are the same." + tbl(["", "fragen", "arbeiten"], [["ich", "fragte", "arbeitete"], ["du", "fragtest", "arbeitetest"], ["er/es/sie", "fragte", "arbeitete"], ["wir", "fragten", "arbeiteten"], ["ihr", "fragtet", "arbeitetet"], ["sie/Sie", "fragten", "arbeiteten"]]) },
      { h: "Strong verbs: learn them (with clues)", p: "No -e with ich and er: ich kam, er kam. Clues: e → a (helfen → half, geben → gab, lesen → las) · ei → ie (bleiben → blieb, schreiben → schrieb) · i → a (beginnen → begann, schwimmen → schwamm) · ie → o (fliegen → flog, bieten → bot). Mixed: haben → hatte, bringen → brachte, denken → dachte." + tbl(["", "sein", "haben", "kommen", "können"], [["ich", "war", "hatte", "kam", "konnte"], ["du", "warst", "hattest", "kamst", "konntest"], ["er/es/sie", "war", "hatte", "kam", "konnte"], ["wir", "waren", "hatten", "kamen", "konnten"], ["ihr", "wart", "hattet", "kamt", "konntet"], ["sie/Sie", "waren", "hatten", "kamen", "konnten"]]) },
      { h: "Word order", p: "Same as the present: separable verbs split (Der Zug <b>kam</b> um 4 Uhr <b>an</b>); modal in position 2, infinitive at the end (Ich <b>wollte</b> Deutsch <b>lernen</b>)." },
    ],
    gen: () => [...LH.STRONG, ...LH.WEAK].map(([inf, m, past]) => ({
      id: `past:${inf}`, k: "fill",
      q: `Präteritum of ${inf} (${m}) — er ___${past.includes("…") ? " (write it as e.g. “kam an”)" : ""}`,
      a: past.includes("…") ? [past.replace(" … ", " "), past] : [past],
      x: `er ${past}.`,
    })).concat([["wollen", "wollte"], ["sollen", "sollte"], ["können", "konnte"], ["dürfen", "durfte"], ["müssen", "musste"], ["mögen", "mochte"]].map(([v, p]) => ({ id: `past:${v}`, k: "fill", q: `Präteritum of ${v} — ich ___`, a: [p], x: `ich ${p} (modals lose the umlaut in the past).` }))),
    cardsGen: () => LH.STRONG.map(([inf, m, past, perf]) => [`${inf} — ${m}`, `er <b>${past}</b> · ${perf}`]),
    qs: [
      M("Which verbs are normally used in the Präteritum, even in speech?", ["sein, haben and the modal verbs", "All strong verbs", "All separable verbs"], "A2 notes p. 28: sein, haben, modals → Präteritum."),
      F("Er ___ gestern. (kommen)", "kam", "kommen → kam."),
      F("Ich ___ Deutsch lernen. (wollen)", "wollte", "wollen → wollte."),
      F("Sie ___ die Hausaufgabe nicht machen. (können)", "konnte", "können → konnte."),
      F("Wir ___ die Leute ein. (einladen)", "luden", "einladen → lud … ein; wir luden."),
      F("Der Zug ___ um 4 Uhr an. (ankommen)", "kam", "ankommen → kam … an."),
      F("Ich ___ krank. (sein)", "war", "sein → war."),
      F("Er ___ keine Zeit. (haben)", "hatte", "haben → hatte."),
      F("Du ___ müde. (sein)", "warst", "du warst."),
      F("Ihr ___ in Berlin. (sein)", "wart", "ihr wart."),
      F("Wir ___ viel Spaß. (haben)", "hatten", "wir hatten."),
      M("Weak verb past rule:", ["stem + te / ete (spielte, arbeitete)", "ge + stem + t", "stem + en"], "Root + te / ete."),
      M("Strong verbs: e → i/ie in the present often becomes … in the past", ["a (helfen → half)", "o (helfen → holf)", "ie (helfen → hielf)"], "geben → gab, lesen → las, sehen → sah."),
      M("ei becomes … in the past (bleiben, schreiben)", ["ie (blieb, schrieb)", "a", "u"], "ei → ie."),
    ],
  });

  T({
    id: "a2-passive", title: "Passive", de: "Passiv", src: "Typed notes p. 66–68 · A2 notes p. 21–26 · HAND WRITTEN NOTES p. 186, 194–198",
    summary: "werden / wurde + Partizip II; von + Dativ for the doer.",
    sections: [
      { h: "When and how", p: "Use the passive when the action matters more than the doer. The Akk object becomes the subject (Nominativ). The doer is optional, with <b>von + Dativ</b>." + ex([["Das Kind isst einen Apfel.", "active"], ["<b>Ein Apfel</b> wird von dem Kind gegessen.", "passive"]]) },
      { h: "All five tenses", p: tbl(["Tense", "Position 2", "End", "Example"], [["Present", "werden", "Partizip", "Das Buch wird gelesen."], ["Past", "wurde", "Partizip", "Das Buch wurde gelesen."], ["Future", "werden", "Partizip + werden", "Das Buch wird gelesen werden."], ["Present perfect", "sein", "Partizip + worden", "Das Buch ist gelesen worden."], ["Past perfect", "war", "Partizip + worden", "Das Buch war gelesen worden."]]) + "In the passive perfect, <b>geworden</b> loses its ge-: <b>worden</b>." },
      { h: "werden / wurde", p: tbl(["", "werden (present)", "wurde (past)"], [["ich", "werde", "wurde"], ["du", "wirst", "wurdest"], ["er/es/sie", "wird", "wurde"], ["wir", "werden", "wurden"], ["ihr", "werdet", "wurdet"], ["sie/Sie", "werden", "wurden"]]) },
      { h: "Dativ verbs", p: "A Dativ object stays Dativ, so there's no real subject: <i>Er hilft dem Mann → <b>Dem Mann</b> wird geholfen.</i> or <i>Es wird dem Mann geholfen.</i>" },
    ],
    qs: [
      M("Das Kind isst einen Apfel → passive (present)", ["Ein Apfel wird von dem Kind gegessen.", "Ein Apfel ist von dem Kind essen.", "Einen Apfel wird von dem Kind gegessen."], "Akk object → Nominativ subject; werden + Partizip."),
      F("Das Auto ___ von dem Mann verkauft. (present)", "wird", "Singular → wird."),
      F("Die Äpfel ___ von den Kindern gegessen. (present)", "werden", "Plural → werden."),
      F("Ein Brief ___ von ihm geschrieben. (past)", "wurde", "Past → wurde."),
      F("Die Bücher ___ von uns gelesen. (past)", "wurden", "Plural past → wurden."),
      F("Der Roman wird von dem ___ gelesen. (Student)", "Studenten", "von + Dativ; Student is an N-Deklination noun → Studenten."),
      F("Ein Apfel ist von dem Kind gegessen ___. (present perfect)", "worden", "Passive perfect: worden, not geworden."),
      F("Die Bücher werden von uns gelesen ___. (future)", "werden", "Future passive: werden … Partizip + werden."),
      F("Ein Brief wird von ___ geschrieben. (er)", "ihm", "von + Dativ: er → ihm."),
      M("In the passive the doer is expressed with …", ["von + Dativ", "durch + Nominativ", "mit + Akkusativ"], "von dem Kind, von ihm."),
      M("Er hilft dem Mann → passive", ["Dem Mann wird geholfen.", "Der Mann wird geholfen.", "Den Mann wird geholfen."], "Dativ objects stay Dativ."),
      M("The present perfect passive uses …", ["sein + Partizip + worden", "haben + Partizip + geworden", "werden + Partizip + gewesen"], "Das Buch ist gelesen worden."),
      M("Future passive of “Ein Apfel wird gegessen”:", ["Ein Apfel wird gegessen werden.", "Ein Apfel wird gegessen worden.", "Ein Apfel ist gegessen werden."], "Future = wird … werden. (The typed notes have a typo here.)"),
    ],
  });

  T({
    id: "a2-relative", title: "Relative clauses", de: "Relativpronomen", src: "Typed notes p. 7 · A2 notes p. 29–36 · HAND WRITTEN NOTES p. 130–137",
    summary: "der, den, dem, denen, dessen, deren — verb at the end.",
    sections: [
      { h: "Rules", p: "A relative pronoun (who / which / whom / whose) links two sentences. It depends on <b>(1) the gender/number of the repeated word</b> and <b>(2) its case in the second clause</b>. The verb goes to the <b>end</b> of the relative clause, which sits between commas. A preposition comes before the pronoun and decides its case." },
      { h: "Forms (11 of 16 look like der/die/das)", p: tbl(["", "mas", "neu", "fem", "pl"], [["Nom", "der", "das", "die", "die"], ["Akk", "den", "das", "die", "die"], ["Dat", "dem", "dem", "der", "<b>denen</b>"], ["Gen", "<b>dessen</b>", "<b>dessen</b>", "<b>deren</b>", "<b>deren</b>"]]) },
      { h: "Examples", p: ex([["Der Mann, <b>der</b> mein Freund ist, kommt heute.", "Nom"], ["Der Mann, <b>den</b> ich frage, kommt heute.", "fragen → Akk"], ["Meine Schwester, <b>der</b> ich helfe, wohnt in Berlin.", "helfen → Dat"], ["Das Auto, mit <b>dem</b> wir fahren, ist neu.", "mit → Dat"], ["Die Leute, <b>denen</b> wir geholfen haben, sind nett.", "Dat plural"], ["Der Mann, <b>dessen</b> Tochter Ärztin ist, wohnt in Delhi.", "whose"]]) },
    ],
    qs: [
      F("Der Mann, ___ mein Freund ist, kommt heute.", "der", "Subject of the relative clause → Nom masculine."),
      F("Der Mann, ___ ich frage, kommt heute.", "den", "fragen → Akk masculine."),
      F("Meine Schwester, ___ ich helfe, wohnt in Berlin.", "der", "helfen → Dat feminine."),
      F("Meine Schwester, ___ mir hilft, wohnt in Berlin.", "die", "She is the subject → Nom feminine."),
      F("Das Auto, mit ___ wir fahren, ist neu.", "dem", "mit → Dat neuter."),
      F("Das Kind, ___ mit mir spielt, ist frech.", "das", "Nom neuter."),
      F("Das Buch, ___ sie liest, ist sehr interessant.", "das", "Akk neuter."),
      F("Die Leute, ___ wir geholfen haben, sind sehr nett.", "denen", "helfen → Dat plural → denen."),
      F("Die Frau, ___ Sohn Arzt ist, wohnt hier. (whose)", "deren", "Feminine Genitiv → deren."),
      F("Der Mann, ___ Tochter Ärztin ist, wohnt in Delhi. (whose)", "dessen", "Masculine Genitiv → dessen."),
      F("Die Bücher, ___ er auf den Tisch legt, sind neu.", "die", "Akk plural."),
      F("Mein Bruder, ___ ich anrufe, wohnt in Berlin.", "den", "anrufen → Akk masculine."),
      F("Kennst du die Leute, ___ heute gekommen sind?", "die", "Nom plural."),
      F("Das Auto, in ___ wir sitzen, ist neu.", "dem", "sitzen = location → in + Dat."),
      M("A relative pronoun depends on …", ["the gender of the repeated word + its case in the 2nd clause", "the case in the 1st clause", "the verb of the main clause"], "Gender from clause 1, case from clause 2."),
      M("Where does the verb go in a relative clause?", ["At the end", "In position 2", "Right after the pronoun"], "Relative clauses send the verb to the end."),
      M("Dativ plural relative pronoun:", ["denen", "den", "deren"], "denen."),
    ],
  });

  T({
    id: "a2-indirect", title: "Indirect questions", de: "Indirekte Fragen", src: "A2 notes p. 37–43 · HAND WRITTEN NOTES p. 138–144",
    summary: "Ich möchte wissen, wo du wohnst. / Ich frage, ob du kommst.",
    sections: [
      { h: "Rules", p: "Used when a question is repeated or starts with a phrase like <i>Ich möchte wissen …, Weißt du …, Er hat gefragt …</i><br>1. <b>W-question</b>: the W-word acts like weil → verb to the end.<br>2. <b>Yes/no question</b>: use <b>ob</b> → verb to the end.<br>Comma before the W-word / ob. Full stop at the end (unless the opening phrase is itself a question)." + ex([["Wo wohnst du? → Ich möchte wissen, wo du <b>wohnst</b>.", ""], ["Kommst du heute? → Ich frage, ob du heute <b>kommst</b>.", ""], ["Er hat mich gefragt, wo ich <b>wohne</b>.", "the person changes"], ["Ich möchte wissen, was du essen <b>willst</b>.", "modal last"]]) },
    ],
    qs: [
      M("Wo wohnst du? → Ich möchte wissen, …", ["wo du wohnst.", "wo wohnst du.", "wo du wohnst?"], "Verb to the end; full stop."),
      M("Kommst du heute? → Ich frage, …", ["ob du heute kommst.", "wenn du heute kommst.", "kommst du heute."], "Yes/no → ob."),
      M("Indirect yes/no questions use …", ["ob", "dass", "wenn"], "ob = whether."),
      M("Indirect questions (after Ich möchte wissen …) end with …", ["a full stop", "a question mark", "an exclamation mark"], "They're statements."),
      F("Er hat mich gefragt, wo ich ___. (wohnen)", "wohne", "Verb to the end, conjugated for ich."),
      F("Ich möchte wissen, was du essen ___. (wollen)", "willst", "Modal goes last."),
      F("Weißt du, ___ der Zug ankommt? (when)", "wann", "W-word stays; verb to the end."),
      F("Ich bin nicht sicher, ___ Buch das ist. (whose)", "wessen", "wessen = whose."),
      F("Ich weiß nicht, ___ er heute kommt. (whether)", "ob", "Yes/no → ob."),
    ],
  });

  T({
    id: "a2-indefinite", title: "man, jemand, niemand", de: "Indefinitpronomen", src: "A2 notes p. 4 · HAND WRITTEN NOTES p. 107",
    summary: "one / someone / no one in three cases.",
    sections: [
      { h: "Forms", p: tbl(["", "man (one)", "jemand (someone)", "niemand (no one)"], [["Nom", "man", "jemand", "niemand"], ["Akk", "einen", "jemanden", "niemanden"], ["Dat", "einem", "jemandem", "niemandem"]]) + "man takes the <b>er/es/sie</b> verb form. Don't confuse <b>man</b> (one) with <b>der Mann</b> (the man)." + ex([["Man darf hier nicht rauchen. / Hier darf man nicht rauchen.", "One may not smoke here."], ["Der Mann raucht viel.", "The man smokes a lot."]]) },
    ],
    qs: [
      F("Hier darf ___ nicht rauchen. (one)", "man", "man = one / people."),
      F("Sie sollen ___ fragen. (one — Akk)", "einen", "man in Akk → einen."),
      F("Ist hier ___? (someone)", "jemand", "Nom → jemand."),
      F("Ich sehe ___. (no one)", "niemanden", "sehen + Akk → niemanden."),
      F("Ich helfe ___. (someone)", "jemandem", "helfen + Dat → jemandem."),
      M("man vs. der Mann:", ["man = one / people; der Mann = the man", "Same word", "man is the plural of Mann"], "Different words."),
      M("man takes the verb form of …", ["er / es / sie", "sie (they)", "wir"], "Man spricht Deutsch."),
    ],
  });

  T({
    id: "a2-ndekl", title: "Weak masculine nouns", de: "n-Deklination", src: "Typed notes p. 70–71 · HAND WRITTEN NOTES p. 247–258",
    summary: "den Jungen, dem Studenten, des Herrn.",
    sections: [
      { h: "Rule", p: "Some masculine nouns add <b>-n / -en</b> in Akk, Dat <b>and</b> Gen (instead of the usual Genitiv -s)." + tbl(["", "-n", "-en"], [["Nom", "der Junge", "der Student"], ["Akk", "den Junge<b>n</b>", "den Student<b>en</b>"], ["Dat", "dem Junge<b>n</b>", "dem Student<b>en</b>"], ["Gen", "des Junge<b>n</b>", "des Student<b>en</b>"]]) },
      { h: "Which nouns?", p: "Masculine nouns ending in <b>-e</b> for people/animals (der Junge, Kollege, Kunde, Neffe, Löwe, Affe) · nouns ending in <b>-ent, -ant, -ist, -oge, -at, -af</b> (der Student, Präsident, Elefant, Journalist, Polizist, Biologe, Soldat, Fotograf) · der Mensch, Herr (des Herrn), Nachbar, Bär, Held.<br>Special: der Name, der Gedanke, das Herz add -n + -s in Genitiv (des Namens, des Herzens)." + ex([["Ich frage den Junge<b>n</b>.", ""], ["Ich antworte dem Junge<b>n</b>.", ""], ["Der Vater des Junge<b>n</b> ist Arzt.", ""]]) },
    ],
    qs: [
      F("Ich frage den ___. (Junge)", "Jungen", "N-Deklination: Akk → -n."),
      F("Ich antworte dem ___. (Student)", "Studenten", "Dat → -en."),
      F("Das Buch des ___ ist interessant. (Journalist)", "Journalisten", "Genitiv → -en (not -s)."),
      F("Er hilft dem ___. (Mensch)", "Menschen", "Dat → -en."),
      F("Ich kenne den ___. (Herr)", "Herrn", "der Herr → den Herrn."),
      F("Wir besuchen den ___. (Kollege)", "Kollegen", "Akk → -n."),
      M("Which noun follows the n-Deklination?", ["der Student", "der Tisch", "der Vater"], "-ent nouns for people."),
      M("Genitiv of der Junge:", ["des Jungen", "des Junges", "des Jungens"], "-n in every case except Nom."),
      M("Genitiv of der Name:", ["des Namens", "des Namen", "des Names"], "Special: -n + -s."),
    ],
  });

  T({
    id: "a2-woprep", title: "Wo(r)- and da(r)-", de: "Präpositionaladverbien", src: "HAND WRITTEN NOTES p. 177, 184–185",
    summary: "Mit wem? Worüber? Darüber.",
    sections: [
      { h: "Questions and answers with prepositions", p: tbl(["", "Question", "Answer"], [["Person", "preposition + wen / wem", "preposition + pronoun"], ["Thing", "wo(r) + preposition", "da(r) + preposition"]]) + "Add <b>r</b> when the preposition starts with a vowel: wo<b>r</b>auf, da<b>r</b>über." + ex([["Mit <b>wem</b> spielt das Kind? — Mit seiner Mutter. / Mit ihr.", "person"], ["<b>Worüber</b> sprechen Sie? — Über das Wetter. / <b>Darüber</b>.", "thing"], ["<b>Worauf</b> wartest du? — Auf den Bus. / <b>Darauf</b>.", "thing"], ["Auf <b>wen</b> wartest du? — Auf meinen Freund.", "person"]]) },
    ],
    qs: [
      M("“Mit wem spielt das Kind?” asks about …", ["a person", "a thing", "a place"], "Preposition + wem/wen for people."),
      F("___ sprechen Sie? (about what — über)", "Worüber", "wo + r + über."),
      F("___ wartest du? (for what — auf)", "Worauf", "wo + r + auf."),
      F("Auf ___ wartest du? (for whom)", "wen", "warten auf + Akk; person → wen."),
      F("Ja, wir sprechen ___. (about it — über)", "darüber", "da + r + über."),
      F("___ interessierst du dich? (in what — für)", "Wofür", "wo + für (no r: für starts with a consonant)."),
      F("Mit ___ telefonierst du? (with whom)", "wem", "mit + Dat → wem."),
      M("Why worauf and not woauf?", ["An r is added before a vowel", "It's an exception", "auf takes Dativ"], "wo(r) / da(r)."),
    ],
  });

  // ---------- corrections ----------
  LH.fixes = [
    { src: "Typed notes p. 68", topic: "a2-passive", wrong: "Future: Ein Apfel wird von dem Kind gegessen worden.", right: "Ein Apfel wird von dem Kind gegessen werden.", why: "Future passive ends in werden. worden belongs to the perfect forms. Your handwritten notes (p. 186, 197) have it right." },
    { src: "Typed notes p. 13", topic: "a1-modal", wrong: "müssen: du must", right: "du musst", why: "The ss stays: ich muss, du musst." },
    { src: "Typed notes p. 12", topic: "a1-present", wrong: "tragen: ihr target · laden (to lead) · er fäangt", right: "ihr tragt · laden (to load) · er fängt", why: "Typing slips in the a → ä table." },
    { src: "Typed notes p. 10", topic: "a1-present", wrong: "liegen (to keep, put): lege, legst, legt …", right: "legen (to lay, put): lege, legst, legt …", why: "The verb with these forms is legen. liegen means to lie / be situated." },
    { src: "Typed notes p. 19", topic: "a1-perfect", wrong: "folgen — ist gefolt", right: "ist gefolgt", why: "Missing g." },
    { src: "Typed notes p. 22", topic: "a1-perfect", wrong: "spanzieren · schichkte · sich konzentieren", right: "spazieren · schickte · sich konzentrieren", why: "Spelling." },
    { src: "Typed notes p. 23", topic: "a2-past", wrong: "anrufen — reif … an · beginnen — began", right: "rief … an · begann", why: "rufen → rief; beginnen → begann (double n)." },
    { src: "Typed notes p. 24", topic: "a2-past", wrong: "gehen — to give — gab — ist gegangen", right: "gehen — to go — ging — ist gegangen", why: "gab is the past of geben (to give). gehen → ging." },
    { src: "Typed notes p. 24", topic: "a2-past", wrong: "geniesen · klingen — hat geklingelt", right: "genießen · klingen — hat geklungen", why: "geklingelt comes from klingeln (to ring a bell)." },
    { src: "Typed notes p. 23", topic: "a2-past", wrong: "dürfen — may be, have to", right: "dürfen — may, be allowed to", why: "“have to” is müssen." },
    { src: "Typed notes p. 25", topic: "a2-past", wrong: "schneiden — entschied · sich unterhalten — (no past form)", right: "schneiden — schnitt · sich unterhalten — unterhielt", why: "entschied is the past of entscheiden." },
    { src: "Typed notes p. 25", topic: "a1-perfect", wrong: "umziehen (to move house) — hat umgezogen", right: "ist umgezogen", why: "Moving house is a change of place → sein (as your list on p. 28 says). sich umziehen (change clothes) takes hat." },
    { src: "Typed notes p. 61", topic: "a1-conjunctions", wrong: "Als ich in Mumbai war, hatte ich viel Spaß gehabt.", right: "Als ich in Mumbai war, hatte ich viel Spaß.", why: "hatte … gehabt is the past perfect; the simple past fits here." },
    { src: "Typed notes p. 69", topic: "a2-comparison", wrong: "glücklich — glückst_", right: "glücklichst_ / am glücklichsten", why: "The whole word stays: glücklich + st." },
    { src: "Typed notes p. 78", topic: "a1-imperative", wrong: "Seien Sie gedudig!", right: "Seien Sie geduldig!", why: "Spelling." },
    { src: "Typed notes p. 82", topic: "a1-gender", wrong: "die Frequence", right: "die Frequenz", why: "German spelling; -enz words are feminine." },
    { src: "Typed notes p. 85–86", topic: "a1-numbers", wrong: "zwietausendfünfhundert… · fünfundzwanignachacht", right: "zweitausendfünfhundertsiebenunddreißig · fünfundzwanzig nach acht", why: "Spelling; clock times are written as separate words." },
    { src: "Typed notes p. 73", topic: "a2-genitive", wrong: "Er hiflt dem Bruder seines Freindes.", right: "Er hilft dem Bruder seines Freundes.", why: "Typing slips." },
    { src: "Typed notes p. 49", topic: "a1-gender", wrong: "libeling + das Buch = das Lieblingsbuch", right: "Liebling + das Buch = das Lieblingsbuch", why: "Spelling." },
    { src: "Typed notes p. 39", topic: "a1-prepositions", wrong: "She is living here since one month.", right: "She has been living here for a month.", why: "German uses the present with seit; English needs “has been … for”." },
    { src: "HAND WRITTEN NOTES p. 185", topic: "a1-prepositions", wrong: "Das Kind spielt mit seines Mutter.", right: "Das Kind spielt mit seiner Mutter.", why: "mit takes Dativ; feminine → seiner." },
    { src: "HAND WRITTEN NOTES p. 154", topic: "a2-passive", wrong: "Die Kindes werden von ihrem Vater gefragt.", right: "Die Kinder werden von ihrem Vater gefragt.", why: "Plural of Kind is Kinder." },
  ];
})();
