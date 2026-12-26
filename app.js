/* Lernheft app: question bank, spaced repetition, views, and progress sync. */
(function () {
  const LH = window.LH;
  const VERSION = "1.0.0"; // keep in sync with sw.js — bump on every release so the iPhone app updates
  // the same files run as the claude.ai artifact and as the home-screen app (GitHub Pages)
  const IN_CLAUDE = !!(window.claude && typeof window.claude.use === "function");
  const TOPICS = LH.topics;
  const byId = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
  const LEVELS = ["A1", "A2", "B1"];
  const isLevel = (s) => LEVELS.includes(s);
  const alsoB1 = () => (LH.b1Also || []).length
    ? `<div class="also">Also in your B1 notes, covered in A2: ${LH.b1Also.map(([id, name, pg]) => `<button class="linkish" data-learn="${id}">${name}</button> <span class="muted">(${pg})</span>`).join(" · ")}</div>`
    : "";

  // ---------- build the question bank ----------
  const Q = {};
  TOPICS.forEach((t) => {
    const hand = (t.qs || []).map((q, i) => Object.assign({ id: `${t.id}:${i}` }, q));
    const gen = t.gen ? t.gen() : [];
    t.qids = [];
    [...hand, ...gen].forEach((q) => {
      q.topic = t.id;
      if (Q[q.id]) q.id = `${q.id}~${t.id}`;
      Q[q.id] = q;
      t.qids.push(q.id);
    });
    t.vids = [];
    (t.vgen ? t.vgen() : []).forEach((q) => {
      q.topic = t.id;
      if (Q[q.id]) q.id = `${q.id}~${t.id}`;
      Q[q.id] = q;
      t.vids.push(q.id);
    });
    t.cardList = [...(t.cards || []), ...(t.cardsGen ? t.cardsGen() : [])];
    t.fixes = (LH.fixes || []).filter((f) => f.topic === t.id);
  });
  const TOTAL_Q = Object.keys(Q).length;

  // Netzwerk chapters and the Anuj Sir A2 topics merged into them
  const CHAPTERS = TOPICS.filter((t) => t.group === "book").sort((a, b) => a.ch - b.ch);
  const chId = (n) => `nw-k${n}`;
  CHAPTERS.forEach((c) => { c.notes = []; });
  Object.entries(LH.a2Merge || {}).forEach(([id, chs]) => {
    const t = byId[id];
    if (!t) return;
    t.parents = chs.map(chId).filter((c) => byId[c]);
    t.parents.forEach((c) => byId[c].notes.push(id));
  });
  TOPICS.forEach((t) => { if (t.level === "A2" && !t.group) t.group = "notes"; });
  const A2EXTRA = TOPICS.filter((t) => t.group === "notes" && !(t.parents && t.parents.length));
  const A2TOOLS = TOPICS.filter((t) => t.group === "tool");

  // A2 concepts: one page per concept, linked to the chapters that teach it
  const CONCEPTS = TOPICS.filter((t) => t.group === "concept").sort((a, b) => a.n - b.n);
  const AREAS = (LH.AREAS || []).filter(([a]) => CONCEPTS.some((c) => c.area === a));
  const CORE = CONCEPTS.filter((c) => c.area !== "F");
  CHAPTERS.forEach((c) => { c.concepts = CONCEPTS.filter((k) => k.ch.includes(c.ch)); });
  const areaName = (a) => (AREAS.find((x) => x[0] === a) || [a, a])[1];
  const cLabel = (t) => `${t.area === "F" ? "Extra" : t.n}. ${t.title}`;
  const PLAT = LH.PLATTFORM || {};
  const platIds = (p) => PLAT[p].flatMap((n) => { const c = byId[chId(n)]; return c ? [...c.qids, ...c.notes.flatMap((id) => byId[id].qids)] : []; });
  const platName = (p) => `Review K${PLAT[p][0]}–${PLAT[p][PLAT[p].length - 1]} (Plattform ${p.slice(1)})`;
  // Sentence builder: one page per sentence pattern, ending with the cheat sheet
  const BUILDER = TOPICS.filter((t) => t.group === "builder").sort((a, b) => a.n - b.n);
  const bLabel = (t) => `S${t.n}. ${t.title}`;
  const tLabel = (t) => (t.group === "book" ? `K${t.ch} · ${t.title}` : t.group === "concept" ? cLabel(t) : t.group === "builder" ? bLabel(t) : t.title);

  // ---------- progress ----------
  const LS_KEY = "lernheft-progress-v1";
  const MIN = 60000, DAY = 86400000;
  const IV = [0, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 16 * DAY];
  const fresh = () => ({ v: 1, items: {}, days: {}, can: {}, writing: {}, exam: { list: [], del: [] }, finals: [], hl: {} });
  let P = fresh();
  try { const s = localStorage.getItem(LS_KEY); if (s) P = Object.assign(P, JSON.parse(s)); } catch (e) { /* storage unavailable */ }
  P.can = P.can || {}; P.writing = P.writing || {}; P.exam = P.exam || { list: [], del: [] }; P.finals = P.finals || []; P.hl = P.hl || {};

  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  function record(id, ok, counts = true) {
    const it = P.items[id] || [0, 0, 0, 0];
    it[0] = ok ? Math.min(it[0] + 1, 5) : 1;
    it[1] += 1;
    if (!ok) it[2] += 1;
    it[3] = Date.now() + IV[it[0]];
    P.items[id] = it;
    if (counts) {
      const k = dayKey();
      const d = P.days[k] || [0, 0];
      d[0] += 1; if (ok) d[1] += 1;
      P.days[k] = d;
    }
    save();
  }

  // ---------- sync to the viewer's private db space ----------
  const sync = { ref: null, timer: null, busy: false, again: false };
  const syncEl = document.getElementById("sync");
  function setSync(s) {
    const text = { account: "Synced to your account", saving: "Saving…", local: IN_CLAUDE ? "Saved in this browser" : "Saved on this device", error: "Sync paused — saved in this browser" }[s];
    syncEl.dataset.s = s;
    syncEl.querySelector("em").textContent = text;
    syncEl.title = text;
  }
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(P)); } catch (e) { /* ignore */ }
    if (!sync.ref) return;
    setSync("saving");
    clearTimeout(sync.timer);
    sync.timer = setTimeout(flush, 1500);
  }
  async function flush() {
    if (!sync.ref) return;
    if (sync.busy) { sync.again = true; return; }
    sync.busy = true;
    try {
      P.updated = Date.now();
      await sync.ref.set(JSON.parse(JSON.stringify(P)));
      setSync("account");
    } catch (e) {
      const code = e && e.code;
      if (code === "invalid_argument" || code === "revoked" || code === "not_granted" || code === "capability_disabled") { sync.ref = null; setSync("local"); }
      else setSync("error");
    }
    sync.busy = false;
    if (sync.again) { sync.again = false; flush(); }
  }
  function merge(remote) {
    let localNewer = false;
    const r = (remote && remote.items) || {};
    for (const k of new Set([...Object.keys(r), ...Object.keys(P.items)])) {
      const a = P.items[k], b = r[k];
      if (!a) P.items[k] = b;
      else if (b && b[1] > a[1]) P.items[k] = b;
      else if (!b || a[1] > b[1]) localNewer = true;
    }
    const rd = (remote && remote.days) || {};
    for (const k of new Set([...Object.keys(rd), ...Object.keys(P.days)])) {
      const a = P.days[k] || [0, 0], b = rd[k] || [0, 0];
      if (a[0] > b[0]) localNewer = true;
      P.days[k] = [Math.max(a[0], b[0]), Math.max(a[1], b[1])];
    }
    // checklists, writing drafts and highlights: keep the newer copy of each
    ["can", "writing", "hl"].forEach((key) => {
      const rem = (remote && remote[key]) || {};
      for (const k of new Set([...Object.keys(rem), ...Object.keys(P[key])])) {
        const a = P[key][k], b = rem[k];
        if (!a || (b && b.t > a.t)) P[key][k] = b;
        else if (!b || a.t > b.t) localNewer = true;
      }
    });
    // exam log: union of entries, minus deleted ones
    const re = (remote && remote.exam) || { list: [], del: [] };
    const del = new Set([...(re.del || []), ...P.exam.del]);
    const seenIds = new Set();
    const list = [...P.exam.list, ...(re.list || [])].filter((e) => !del.has(e.id) && !seenIds.has(e.id) && seenIds.add(e.id));
    if (P.exam.list.some((e) => !(re.list || []).find((r) => r.id === e.id)) || P.exam.del.length > (re.del || []).length) localNewer = true;
    P.exam = { list: list.sort((a, b) => b.t - a.t), del: [...del] };
    // final A2 test results: union by time
    const rf = (remote && remote.finals) || [];
    if (P.finals.some((f) => !rf.find((r) => r.t === f.t))) localNewer = true;
    const ft = new Set();
    P.finals = [...P.finals, ...rf].filter((f) => !ft.has(f.t) && ft.add(f.t)).sort((a, b) => b.t - a.t).slice(0, 20);
    return localNewer;
  }
  // Claude feedback on writing (optional — the page works without it)
  let sampleFn = null;
  async function connectSample() {
    try { sampleFn = await window.claude.use("sample"); } catch (e) { sampleFn = null; }
    if (S.view === "exam" || (S.view === "learn" && byId[S.topic] && byId[S.topic].tryit)) render();
  }
  async function connect() {
    if (!window.claude || typeof window.claude.use !== "function") return;
    connectSample();
    try {
      const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
      if (!db || !user) return;
      const uid = await user.id();
      if (!uid) return;
      const ref = db.doc(`data/users/${uid}/progress`);
      const snap = await ref.get();
      const localNewer = snap.exists ? merge(snap.data()) : Object.keys(P.items).length > 0;
      sync.ref = ref;
      setSync("account");
      try { localStorage.setItem(LS_KEY, JSON.stringify(P)); } catch (e) { /* ignore */ }
      if (localNewer) flush();
      render();
    } catch (e) {
      setSync("local");
    }
  }

  // ---------- derived stats ----------
  const mastery = (t) => t.qids.reduce((s, id) => s + (P.items[id] ? Math.min(P.items[id][0], 3) : 0), 0) / (3 * t.qids.length);
  const seen = (t) => t.qids.filter((id) => P.items[id]).length;
  function reviewIds(ids) {
    const now = Date.now();
    return ids.filter((id) => { const it = P.items[id]; return it && (it[0] <= 1 || it[3] <= now); });
  }
  function allIds(level) { return TOPICS.filter((t) => !level || level === "both" || t.level === level).flatMap((t) => t.qids); }
  function allWordIds(level) { return TOPICS.filter((t) => !level || level === "both" || t.level === level).flatMap((t) => t.vids); }

  // ---------- state ----------
  const S = {
    view: "home",
    level: load("lernheft-level", "both"),
    topic: load("lernheft-topic", TOPICS[0].id),
    quiz: null,
    quizScope: "A1", quizLen: 10,
    deck: null,
    resetAsk: false,
    backup: false, bkMsg: "",
    task: load("lernheft-task", "w1"),
    fb: { busy: false, err: "", ctl: null },
    tfb: { busy: false, err: "", ctl: null, off: false },
    logAsk: null,
  };
  function load(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function keep(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  const main = document.getElementById("main");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const blanks = (s) => esc(s).replace(/___/g, '<span class="blank">___</span>');

  function go(view) {
    S.view = view;
    S.resetAsk = false;
    render();
    window.scrollTo(0, 0);
  }

  // ---------- views ----------
  function render() {
    document.querySelectorAll("nav.tabs button").forEach((b) => b.setAttribute("aria-current", b.dataset.go === S.view ? "page" : "false"));
    main.innerHTML = { home: viewHome, learn: viewLearn, concepts: viewConcepts, cards: viewCards, quiz: viewQuiz, fixes: viewFixes, exam: viewExam, highlights: viewHighlights }[S.view]();
    if (S.view === "quiz") focusQuiz();
    if (S.view === "learn") applyHL();
    hideBar();
  }

  function viewHome() {
    const k = dayKey();
    const today = P.days[k] || [0, 0];
    let wk = [0, 0];
    const strip = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * DAY);
      const v = P.days[dayKey(d)] || [0, 0];
      wk[0] += v[0]; wk[1] += v[1];
      strip.push(v[0]);
    }
    const max = Math.max(10, ...strip);
    const acc = wk[0] ? Math.round((100 * wk[1]) / wk[0]) + "%" : "—";
    const shown = TOPICS.filter((t) => S.level === "both" || t.level === S.level);
    const rev = reviewIds([...allIds(S.level), ...allWordIds(S.level)]);
    const mastered = shown.filter((t) => mastery(t) >= 0.8).length;
    const answeredEver = Object.keys(P.items).filter((id) => Q[id]).length;
    const qcount = (ts) => ts.reduce((s, t) => s + t.qids.length, 0);

    const groups = LEVELS.filter((l) => S.level === "both" || S.level === l).map((l) => {
      const ts = TOPICS.filter((t) => t.level === l);
      if (l === "A2") {
        const merged = TOPICS.filter((t) => t.parents && t.parents.length).length;
        const solid = CORE.filter((c) => mastery(c) >= 0.8).length;
        const tried = CORE.filter((c) => seen(c)).length;
        const sb = BUILDER.length ? `<div class="lvl"><h2>A2 · Sentence builder</h2><span class="muted">how every sentence is built · ${qcount(BUILDER)} questions</span></div>
        <div class="cbanner">
          <div><b>${BUILDER.length - 1} sentence patterns</b> — present, past, Perfekt, future, modal and separable verbs, questions, commands, weil / dass / wenn … — all shown in the same colour-coded frame, plus a one-page cheat sheet.</div>
          <div class="row"><button class="btn" data-learn="${BUILDER[0].id}">Start</button><button class="btn ghost" data-learn="${BUILDER[BUILDER.length - 1].id}">Cheat sheet</button><button class="btn ghost" data-act="builder-mix">Mixed practice</button></div>
        </div>` : "";
        return `${sb}<div class="lvl"><h2>A2 · Concepts</h2><span class="muted">the whole level, concept by concept · ${qcount(CONCEPTS)} questions</span></div>
        <div class="cbanner">
          <div><b>${CORE.length} A2 concepts</b>, each explained from scratch with steps, examples, typical mistakes and practice. <span class="muted">${tried ? `${solid} solid · ${tried} started` : "Not started yet"}</span>
            <div class="bar" style="margin-top:8px"><i style="width:${Math.round((100 * solid) / CORE.length)}%"></i></div></div>
          <div class="row"><button class="btn" data-go="concepts">Concept map</button><button class="btn ghost" data-final="1">Final A2 test</button></div>
        </div>
        <div class="lvl"><h2>A2 · Netzwerk neu A2</h2><span class="muted">12 chapters · ${qcount(CHAPTERS)} questions · ${CHAPTERS.reduce((s, t) => s + t.words.length, 0)} words</span></div>
        <div class="topics">${CHAPTERS.map(topicRow).join("")}</div>
        <div class="also">${merged} of Anuj Sir's A2 topics are inside the matching chapter. Review units: ${Object.keys(PLAT).map((p) => `<button class="linkish" data-plat="${p}">K${PLAT[p][0]}–${PLAT[p][2]}</button>`).join(" · ")}</div>
        <div class="lvl"><h2 class="h3">A2 · Tools</h2><span class="muted">${qcount(A2TOOLS)} questions</span></div>
        <div class="topics">${A2TOOLS.map(topicRow).join("")}</div>
        ${A2EXTRA.length ? `<div class="lvl"><h2 class="h3">A2 · Extra from Anuj Sir's notes</h2><span class="muted">not in Netzwerk A2 · ${qcount(A2EXTRA)} questions</span></div>
        <div class="topics">${A2EXTRA.map(topicRow).join("")}</div>` : ""}`;
      }
      return `<div class="lvl"><h2>${l}</h2><span class="muted">${ts.length} topics · ${qcount(ts)} questions</span></div>
      <div class="topics">${ts.map(topicRow).join("")}</div>${l === "B1" ? alsoB1() : ""}`;
    }).join("");

    return `
    <div class="hero">
      <div>
        <div class="eyebrow">Revision from your Language Pantheon notes and Netzwerk neu A2</div>
        <h1>${answeredEver ? "Weiter so." : "Willkommen."} <span class="mark">${rev.length ? `${rev.length} to review` : "Pick a topic"}</span></h1>
        <p>${answeredEver ? `You've practised ${answeredEver} of ${TOTAL_Q} questions. Questions you miss come back sooner; ones you know come back later.` : `${TOTAL_Q} questions and ${TOPICS.length} topics from Anuj Sir's notes and the Netzwerk neu A2 books. Start with a topic, or take a quick mixed quiz.`}</p>
      </div>
      <div>
        <div class="stats">
          <div class="stat"><b>${today[0]}</b><span>answered today</span></div>
          <div class="stat"><b>${acc}</b><span>correct, last 7 days</span></div>
          <div class="stat"><b>${rev.length}</b><span>due for review</span></div>
          <div class="stat"><b>${mastered}/${shown.length}</b><span>topics mastered</span></div>
        </div>
        <div class="week" aria-label="Questions answered in the last 7 days">${strip.map((v) => `<i class="${v ? "on" : ""}" style="height:${Math.max(3, Math.round((22 * v) / max))}px" title="${v} answered"></i>`).join("")}</div>
      </div>
    </div>
    <div class="actions">
      <div class="row">
        <button class="btn" data-act="review" ${rev.length ? "" : "disabled"}>Review ${rev.length || ""} due</button>
        <button class="btn ghost" data-act="quick">Quick quiz · 10</button>
        ${hlCount() ? `<button class="btn ghost" data-go="highlights">My highlights · ${hlCount()}</button>` : ""}
      </div>
      <div class="seg" role="group" aria-label="Level">
        ${[...LEVELS, "both"].map((l) => `<button data-level="${l}" aria-pressed="${S.level === l}">${l === "both" ? "All" : l}</button>`).join("")}
      </div>
    </div>
    ${groups}
    <div class="foot">
      <span>${LH.fixes.length} mistakes in the notes are corrected in this app. <button class="linkish" data-go="fixes">See corrections</button></span>
      <span style="margin-left:auto">${S.resetAsk
        ? `Erase all progress? <button class="btn sm" data-act="reset-yes">Erase</button> <button class="btn sm ghost" data-act="reset-no">Keep</button>`
        : `<button class="btn sm ghost" data-act="backup">${S.backup ? "Hide backup" : "Backup / move progress"}</button> <button class="btn sm ghost" data-act="reset">Reset progress</button>`}</span>
      ${IN_CLAUDE ? "" : `<span style="flex-basis:100%">Version ${VERSION} · Your progress is stored only on this device. Export a backup now and then.</span>`}
    </div>
    ${S.backup ? backupPanel() : ""}`;
  }

  // ----- backup: move progress between the claude.ai artifact and the home-screen app -----
  function backupPanel() {
    const n = Object.keys(P.items).length;
    return `<section class="panel wide backup">
      <h2>Backup and move your progress</h2>
      <p class="muted" style="margin:0">Everything you've done: ${n} practised questions and words, self-ratings, checklists, highlights, writing drafts and final-test results.</p>
      <h3>Export</h3>
      ${IN_CLAUDE ? `<p style="margin:0">Tap <b>Copy</b>, open the Lernheft app on your phone, go to Home → Backup / move progress, and paste it into <b>Import</b>.</p>` : `<div class="row"><button class="btn" data-act="bk-file">Save backup file</button><span class="muted" style="font-size:.88rem">Saves to Files / iCloud Drive. Or copy the text below.</span></div>`}
      <textarea id="bk-out" rows="3" readonly spellcheck="false" aria-label="Backup text">${esc(JSON.stringify(P))}</textarea>
      <div class="row"><button class="btn ${IN_CLAUDE ? "" : "ghost"} sm" data-act="bk-copy">Copy</button></div>
      <h3>Import</h3>
      <p style="margin:0">Paste a backup or choose a backup file. It is <b>merged</b> with the progress already here, so nothing is lost.</p>
      <textarea id="bk-in" rows="3" spellcheck="false" placeholder="Paste a backup here" aria-label="Backup to import"></textarea>
      <div class="row"><button class="btn sm" data-act="bk-import">Import</button><label class="btn sm ghost">Choose file<input type="file" id="bk-file" accept=".json,application/json,text/plain" hidden></label></div>
      ${S.bkMsg ? `<p role="status" style="margin:0"><b>${esc(S.bkMsg)}</b></p>` : ""}
    </section>`;
  }
  function importBackup(text) {
    let d;
    try { d = JSON.parse(String(text).trim()); } catch (e) { d = null; }
    if (!d || typeof d !== "object" || typeof d.items !== "object") { S.bkMsg = "That doesn't look like a Lernheft backup."; return render(); }
    const before = Object.keys(P.items).length;
    ["can", "writing", "hl", "days"].forEach((k) => { if (typeof d[k] !== "object" || !d[k]) d[k] = {}; });
    if (!Array.isArray(d.finals)) d.finals = [];
    if (!d.exam || !Array.isArray(d.exam.list)) d.exam = { list: [], del: [] };
    merge(d);
    save();
    if (sync.ref) flush();
    S.bkMsg = `Imported ✓ — ${Object.keys(P.items).length} practised questions now (${before} before).`;
    render();
  }
  async function exportFile() {
    const name = `lernheft-backup-${dayKey()}.json`;
    const blob = new Blob([JSON.stringify(P)], { type: "application/json" });
    const file = new File([blob], name, { type: "application/json" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  async function copyBackup() {
    const ta = document.getElementById("bk-out");
    let ok = false;
    try { await navigator.clipboard.writeText(ta.value); ok = true; } catch (e) {
      try { ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length); ok = document.execCommand("copy"); } catch (e2) { ok = false; }
    }
    S.bkMsg = ok ? "Copied ✓ — now paste it into Import in the other app." : "Couldn't copy automatically: tap the box, Select All, then Copy.";
    render();
  }

  function topicRow(t) {
    const m = mastery(t);
    return `<div class="trow">
      <div><h3>${t.group === "book" ? `<span class="kb">K${t.ch}</span>` : ""}${t.title} <span class="de">· ${t.de}</span></h3><div class="sum">${t.summary}</div></div>
      <div class="meter"><div class="bar"><i style="width:${Math.round(m * 100)}%"></i></div><span>${Math.round(m * 100)}% · ${seen(t)}/${t.qids.length} tried</span></div>
      <div class="row"><button class="btn sm ghost" data-learn="${t.id}">Learn</button><button class="btn sm" data-practice="${t.id}">Practise</button></div>
    </div>`;
  }

  // topic groups in the order the menus show them: [label, topics]
  function menuGroups() {
    return LEVELS.flatMap((l) => l === "A2"
      ? [["A2 · Sentence builder", BUILDER], ...AREAS.map(([a, name]) => [`A2 concepts · ${name}`, CONCEPTS.filter((c) => c.area === a)]), ["A2 · Netzwerk neu A2", CHAPTERS], ["A2 · Anuj Sir's notes", TOPICS.filter((t) => t.group === "notes")], ["A2 · Tools", A2TOOLS]]
      : [[l, TOPICS.filter((t) => t.level === l)]]);
  }
  const sideLabel = (x) => (x.group === "book" ? `K${x.ch} ${x.title}` : x.group === "concept" ? cLabel(x) : x.group === "builder" ? bLabel(x) : x.parents && x.parents.length ? `↳ ${x.title}` : x.title);

  // self-rating for a concept, stored like a one-item checklist
  const RATE = ["Not yet", "Partly", "Got it"];
  const rating = (id) => (P.can[id] && P.can[id].v && P.can[id].v[0]) || 0;
  const rateBtn = (id, label) => `<button class="canb" data-can="${id}:0" data-s="${rating(id)}" aria-label="${esc(label)}: ${RATE[rating(id)]}"><i></i>${RATE[rating(id)]}</button>`;

  function conceptRefs(t) {
    const chs = t.ch.map((n) => byId[chId(n)]).filter(Boolean);
    const notes = t.refs.map((id) => byId[id]).filter(Boolean);
    return `<section><h2>Where to find it</h2><ul class="books">
      ${t.src ? `<li><b>Book:</b> ${esc(t.src)}</li>` : ""}
      ${chs.length ? `<li><b>Netzwerk chapter${chs.length > 1 ? "s" : ""}:</b> ${chs.map((c) => `<button class="linkish" data-learn="${c.id}">K${c.ch} ${c.title}</button>`).join(" · ")}</li>` : ""}
      ${notes.length ? `<li><b>More notes and practice:</b> ${notes.map((n) => `<button class="linkish" data-learn="${n.id}">${n.level} · ${n.title}</button> <span class="muted">(${n.qids.length} q)</span>`).join(" · ")}</li>` : ""}
    </ul></section>`;
  }

  function tryBox(t) {
    const key = `c:${t.id}`;
    const d = draft(key);
    const canAsk = sampleFn && !S.tfb.off;
    const fb = S.tfb.busy && S.tfb.id === t.id
      ? `<div class="fb" role="status"><h3>Claude is checking…</h3><button class="btn sm ghost" data-act="tfb-stop">Stop</button></div>`
      : S.tfb.err && S.tfb.id === t.id ? `<div class="fb no" role="status"><p>${esc(S.tfb.err)}</p></div>`
      : d.fb ? tryFbHtml(d.fb) : "";
    return `<section class="tryit"><h2>Try it yourself</h2>
      <p>${esc(t.tryit.task)}</p>
      <textarea data-ttext="${key}" rows="4" spellcheck="false" aria-label="Your sentences">${esc(d.text)}</textarea>
      <div class="row" style="justify-content:space-between;margin-top:6px">
        <details class="model"><summary>Show a model answer</summary>${LH.ex(t.tryit.model.map((m) => [esc(m), ""]))}</details>
        ${canAsk ? `<button class="btn sm" data-tfb="${t.id}" ${S.tfb.busy || !d.text.trim() ? "disabled" : ""}>Check with Claude</button>` : `<span class="muted" style="font-size:.85rem">${S.tfb.off ? "Claude feedback is off for this page." : (IN_CLAUDE ? "Open the app on claude.ai to get feedback from Claude." : "Compare your sentences with the model answer.")}</span>`}
      </div>
      ${fb}
    </section>`;
  }
  function tryFbHtml(f) {
    const mis = Array.isArray(f.mistakes) ? f.mistakes : [];
    return `<div class="fb ${mis.length ? "" : "ok"} wfb" role="status">
      ${f.comment ? `<p><b>${esc(f.comment)}</b></p>` : ""}
      ${mis.length ? `<h3>Mistakes</h3><ul class="missed">${mis.map((m) => `<li><s>${esc(m.wrong)}</s> → <b>${esc(m.right)}</b><div class="muted" style="font-size:.9rem">${esc(m.why || "")}</div></li>`).join("")}</ul>` : `<p>No mistakes found.</p>`}
      ${f.corrected && mis.length ? `<h3>Corrected</h3><p class="corr">${esc(f.corrected)}</p>` : ""}
      ${f.tip ? `<p><b>Tip:</b> ${esc(f.tip)}</p>` : ""}
    </div>`;
  }

  const CAN = ["Not yet", "Partly", "Yes"];
  function checklist(t) {
    const v = (P.can[t.id] && P.can[t.id].v) || [];
    const done = t.goals.filter((_, i) => v[i] === 2).length;
    return `<section><h2>Das kann ich · ${done}/${t.goals.length}</h2>
      <p class="muted" style="margin:0 0 8px;font-size:.9rem">Rate yourself like the “Das kann ich” page in the Übungsbuch. Tap to change.</p>
      <ul class="can">${t.goals.map((g, i) => `<li><button class="canb" data-can="${t.id}:${i}" data-s="${v[i] || 0}" aria-label="${esc(g)}: ${CAN[v[i] || 0]}"><i></i>${CAN[v[i] || 0]}</button><span>I can ${esc(g)}.</span></li>`).join("")}</ul></section>`;
  }

  function viewLearn() {
    const t = byId[S.topic] || TOPICS[0];
    const side = menuGroups().map(([label, ts]) => `<h4>${label}</h4>${ts.map((x) => `<button data-learn="${x.id}" aria-current="${x.id === t.id}">${sideLabel(x)}</button>`).join("")}${label === "B1" ? (LH.b1Also || []).map(([id, name]) => `<button data-learn="${id}" title="Covered in A2">↗ ${name}</button>`).join("") : ""}`).join("");
    const opts = menuGroups().map(([label, ts]) => `<optgroup label="${label}">${ts.map((x) => `<option value="${x.id}" ${x.id === t.id ? "selected" : ""}>${tLabel(x)}</option>`).join("")}</optgroup>`).join("");
    const fixes = t.fixes.length ? `<div class="callout"><b>Correction${t.fixes.length > 1 ? "s" : ""} to your notes:</b> ${t.fixes.map((f) => `<div style="margin-top:6px"><span class="muted">${esc(f.src)}:</span> <s>${esc(f.wrong)}</s> → <b>${esc(f.right)}</b></div>`).join("")}</div>` : "";
    const partOf = t.parents && t.parents.length ? `<p class="partof">From Anuj Sir's notes · part of ${t.parents.map((c) => `<button class="linkish" data-learn="${c}">Kapitel ${byId[c].ch}: ${byId[c].title}</button>`).join(" and ")}</p>` : "";
    const notes = t.notes && t.notes.length ? `<section class="notes"><h2>From Anuj Sir's notes</h2><p class="muted" style="margin:0 0 8px">The same grammar in your Language Pantheon notes — more examples and practice.</p>
      ${t.notes.map((id) => { const n = byId[id]; return `<div class="nrow"><div><b>${n.title}</b> <span class="muted">· ${n.de}</span><div class="muted" style="font-size:.88rem">${n.summary}</div></div><div class="row"><button class="btn sm ghost" data-learn="${id}">Open</button><button class="btn sm" data-practice="${id}">Practise · ${n.qids.length}</button></div></div>`; }).join("")}</section>` : "";
    const secs = t.sections.map((s) => `<section><h2>${s.h}</h2>${s.p.startsWith("<") ? s.p : `<p>${s.p}</p>`}</section>`);
    const isC = t.group === "concept";
    if (t.group === "book") {
      const cs = t.concepts && t.concepts.length ? `<section><h2>A2 concepts in this chapter</h2><p class="muted" style="margin:0 0 8px">Each grammar point and skill explained from scratch, with its own practice.</p><div class="clinks">${t.concepts.map((c) => `<button class="chip-btn" data-learn="${c.id}">${cLabel(c)}</button>`).join("")}</div></section>` : "";
      secs.splice(secs.length - 1, 0, cs, notes, checklist(t));
    }
    if (isC) secs.push(conceptRefs(t));
    const isB = t.group === "builder";
    const seq = isC ? CONCEPTS : isB ? BUILDER : [];
    const ci = seq.indexOf(t);
    const prev = ci > 0 ? seq[ci - 1] : null, nxt = ci >= 0 && ci < seq.length - 1 ? seq[ci + 1] : null;
    const pnLabel = isB ? bLabel : cLabel;
    return `<div class="learn">
      <aside class="side" aria-label="Topics">${side}</aside>
      <div>
        <label class="sr" for="pick" hidden>Topic</label>
        <select id="pick" class="pick" data-pick>${opts}</select>
        <article class="topic">
          <div class="eyebrow">${isC ? `A2 concept ${t.area === "F" ? "· extra" : t.n} · ${areaName(t.area)}` : isB ? `Sentence builder · ${t.n} of ${BUILDER.length}` : `${t.level}${t.group === "book" ? ` · Kapitel ${t.ch}` : ""} · ${esc(t.src)}`}</div>
          <h1><span class="mark">${t.title}</span></h1>
          ${partOf}
          <p class="lead">${t.de} — ${t.summary}</p>
          <p class="hlnote">${hlOf(t.id).length ? `<b>${hlOf(t.id).length} highlight${hlOf(t.id).length > 1 ? "s" : ""}</b> on this page · ` : ""}Select any text to highlight it.${hlCount() ? ` <button class="linkish" data-go="highlights">All my highlights</button>` : ""}</p>
          ${secs.join("")}
          ${fixes}
          ${(isC || isB) && t.tryit ? tryBox(t) : ""}
          ${isC ? `<section class="rate"><h2>How well do you know it?</h2><div class="row">${rateBtn(t.id, t.title)}<span class="muted">Tap to change. Your quiz score for this concept: <b>${Math.round(mastery(t) * 100)}%</b> (${seen(t)}/${t.qids.length} tried).</span></div></section>` : ""}
          <div class="cta">
            ${t.qids.length ? `<button class="btn" data-practice="${t.id}">Practise · ${t.qids.length} questions</button>` : ""}
            ${t.vids.length ? `<button class="btn ghost" data-words="${t.id}">Articles & plurals · ${t.vids.length}</button>` : ""}
            ${t.cardList.length ? `<button class="btn ghost" data-deck="${t.id}">${isC || (isB && t.id !== "s-cheat") ? "Mistake cards" : isB ? "Pattern cards" : "Flashcards"} · ${t.cardList.length}</button>` : ""}
          </div>
          ${seq.length ? `<div class="pn">${prev ? `<button class="linkish" data-learn="${prev.id}">← ${pnLabel(prev)}</button>` : "<span></span>"}${isC ? `<button class="linkish" data-go="concepts">Concept map</button>` : `<button class="linkish" data-learn="${BUILDER[BUILDER.length - 1].id}">Cheat sheet</button>`}${nxt ? `<button class="linkish" data-learn="${nxt.id}">${pnLabel(nxt)} →</button>` : "<span></span>"}</div>` : ""}
        </article>
      </div>
    </div>`;
  }

  // ----- concept map -----
  const weakConcepts = () => CORE.filter((c) => seen(c) && mastery(c) < 0.6);
  function viewConcepts() {
    const solid = CORE.filter((c) => mastery(c) >= 0.8).length;
    const started = CORE.filter((c) => seen(c)).length;
    const got = CORE.filter((c) => rating(c.id) === 2).length;
    const last = P.finals[0];
    const weak = weakConcepts();
    return `<div class="cmap">
      <div class="eyebrow">A2 concepts</div>
      <h1 class="xh"><span class="mark">All of A2, concept by concept</span></h1>
      <p class="muted" style="max-width:66ch;margin:6px 0 16px">Every grammar point and communication skill of A2, from Netzwerk neu A2 and Anuj Sir's notes. Open a concept to learn it from scratch, practise it, and rate yourself. A concept counts as <b>solid</b> when your quiz score for it reaches 80%.</p>
      <div class="stats four">
        <div class="stat"><b>${solid}/${CORE.length}</b><span>concepts solid</span></div>
        <div class="stat"><b>${started}</b><span>started</span></div>
        <div class="stat"><b>${got}</b><span>rated “Got it”</span></div>
        <div class="stat"><b>${last ? Math.round((100 * last.ok) / last.n) + "%" : "—"}</b><span>${last ? `last final test · ${new Date(last.t).toLocaleDateString()}` : "no final test yet"}</span></div>
      </div>
      <div class="row" style="margin:16px 0 4px">
        <button class="btn" data-final="1">Final A2 test · ${CORE.length} questions</button>
        <button class="btn ghost" data-final="2">Long version · ${CORE.length * 2}</button>
        <button class="btn ghost" data-act="weak" ${weak.length ? "" : "disabled"}>Practise weak concepts${weak.length ? ` · ${weak.length}` : ""}</button>
      </div>
      <p class="muted" style="font-size:.85rem;margin:0">The final test takes questions from every concept and shows your result per concept. Weak concepts = tried, but your score is below 60%.</p>
      ${AREAS.map(([a, name]) => {
        const cs = CONCEPTS.filter((c) => c.area === a);
        return `<div class="lvl"><h2 class="h3">${a === "F" ? "Extra" : a} · ${name}</h2><span class="muted">${cs.length} concept${cs.length > 1 ? "s" : ""}</span></div>
        <div class="topics">${cs.map((c) => {
          const m = mastery(c);
          return `<div class="crow">
            <div><h3><span class="cn">${c.area === "F" ? "+" : c.n}</span>${c.title}</h3><div class="sum">${c.summary}</div></div>
            <div class="meter"><div class="bar"><i style="width:${Math.round(m * 100)}%"></i></div><span>${Math.round(m * 100)}% · ${seen(c)}/${c.qids.length} tried</span></div>
            ${rateBtn(c.id, c.title)}
            <div class="row"><button class="btn sm ghost" data-learn="${c.id}">Learn</button><button class="btn sm" data-practice="${c.id}">Practise</button></div>
          </div>`;
        }).join("")}</div>`;
      }).join("")}
    </div>`;
  }

  // ----- quiz -----
  // word-order tiles: the first answer split into words; the first word is lower-cased unless it's a noun/name
  const LOWER_FIRST = new Set("ich du er es wir ihr am im um in an auf mit was wann wo wie warum wohin worauf woran wofür worüber wovon kannst kann könnten könntest können hast hat habe bin ist sind war wurde wird gestern heute morgen dann danach zuerst leider der die das den dem ein eine einen mein meine meiner meinem als wenn weil dass ob nach zum zur für durch vor über unter ab seit gern lange später zu jeden konntest könnte würde würdest würden kommst freust wollen gehen unser nächste diese dieser welche welcher welchen danach außerdem trotzdem deshalb mit".split(" "));
  function tilesOf(q) {
    const w = q.a[0].replace(/[.!?]+$/, "").replace(/[,„“"]/g, "").split(/\s+/).filter(Boolean);
    if (w.length && (!q.keep || LOWER_FIRST.has(w[0].toLowerCase()))) w[0] = w[0].charAt(0).toLowerCase() + w[0].slice(1);
    return w;
  }
  function startQuiz(ids, title, opt = {}) {
    if (!ids.length) return;
    S.quiz = {
      title, final: !!opt.final, total: ids.length,
      items: ids.map((id) => {
        const q = Q[id];
        if (q.k === "order") {
          const tiles = tilesOf(q);
          let order = tiles.map((_, i) => i);
          for (let k = 0; k < 5 && order.every((v, i) => v === i) && tiles.length > 1; k++) order = LH.shuffle(order);
          return { id, tiles, order, picked: [] };
        }
        if (q.k !== "mc") return { id };
        const order = LH.shuffle(q.o.map((_, i) => i));
        return { id, order };
      }),
      i: 0, answered: null, results: [],
    };
    go("quiz");
  }
  // final A2 test: n questions from every core concept
  function startFinal(per) {
    const ids = CORE.flatMap((c) => LH.shuffle(c.qids.slice()).slice(0, per));
    startQuiz(LH.shuffle(ids), "Final A2 test", { final: true });
  }
  function pickIds(pool, n, reviewFirst = true) {
    const now = Date.now();
    const weak = [], due = [];
    const byTopic = {};
    LH.shuffle(pool.slice()).forEach((id) => {
      const it = P.items[id];
      if (reviewFirst && it && (it[0] <= 1)) weak.push(id);
      else if (reviewFirst && it && it[3] <= now) due.push(id);
      else (byTopic[Q[id].topic] = byTopic[Q[id].topic] || { fresh: [], rest: [] })[it ? "rest" : "fresh"].push(id);
    });
    const out = [...weak, ...due].slice(0, n);
    const lanes = LH.shuffle(Object.values(byTopic).map((g) => [...g.fresh, ...g.rest]));
    while (out.length < n && lanes.some((l) => l.length)) {
      for (const l of lanes) { if (l.length && out.length < n) out.push(l.shift()); }
    }
    return LH.shuffle(out);
  }
  function scopeIds(scope) {
    if (isLevel(scope) || scope === "both") return allIds(scope);
    if (PLAT[scope]) return platIds(scope);
    if (scope === "words") return allWordIds("A2");
    if (scope === "concepts") return CORE.flatMap((c) => c.qids);
    if (scope === "builder") return BUILDER.flatMap((c) => c.qids);
    if (scope.startsWith("area:")) return CONCEPTS.filter((c) => c.area === scope.slice(5)).flatMap((c) => c.qids);
    return byId[scope] ? byId[scope].qids : [];
  }
  function scopeName(scope) {
    if (PLAT[scope]) return platName(scope);
    if (scope === "words") return "A2 words";
    if (scope === "concepts") return "All A2 concepts";
    if (scope === "builder") return "Sentence builder (mixed)";
    if (scope.startsWith("area:")) return `A2 concepts · ${areaName(scope.slice(5))}`;
    return scope === "both" ? "All levels" : isLevel(scope) ? `All ${scope}` : tLabel(byId[scope]);
  }

  function viewQuiz() {
    const z = S.quiz;
    if (!z) return quizSetup();
    if (z.i >= z.items.length) return quizSummary();
    const item = z.items[z.i];
    const q = Q[item.id];
    const t = byId[q.topic];
    const a = z.answered;
    let body;
    if (q.k === "mc") {
      body = `<div class="opts">${item.order.map((oi, n) => {
        let cls = "";
        if (a) cls = oi === 0 ? "ok" : oi === a.choice ? "no" : "dim";
        return `<button class="opt ${cls}" data-opt="${oi}" ${a ? "disabled" : ""}><kbd>${n + 1}</kbd><span>${esc(q.o[oi])}</span></button>`;
      }).join("")}</div>`;
    } else if (q.k === "order") {
      const used = new Set(item.picked);
      body = `<div class="tiles-line ${a ? (a.ok ? "ok" : "no") : ""}" aria-label="Your sentence">${item.picked.length ? item.picked.map((ti, pos) => `<button class="tile" data-untile="${pos}" ${a ? "disabled" : ""}>${esc(item.tiles[ti])}</button>`).join("") : `<span class="muted">Tap the words in the right order</span>`}</div>
        ${a ? "" : `<div class="tiles-pool">${item.order.map((ti) => used.has(ti) ? `<span class="tile ghost">${esc(item.tiles[ti])}</span>` : `<button class="tile" data-tile="${ti}">${esc(item.tiles[ti])}</button>`).join("")}</div>
        <div class="row" style="margin-top:12px"><button class="btn" data-act="order-check" ${item.picked.length === item.tiles.length ? "" : "disabled"}>Check</button><button class="btn ghost sm" data-act="order-clear" ${item.picked.length ? "" : "disabled"}>Clear</button></div>`}`;
    } else {
      body = `<form class="fill" data-fill autocomplete="off">
        <input id="ans" name="ans" type="text" spellcheck="false" autocapitalize="off" aria-label="Your answer" placeholder="${q.sent ? "Type the whole sentence" : "Type the missing word"}" value="${a ? esc(a.typed) : ""}" ${a ? `readonly class="${a.ok ? "ok" : "no"}"` : ""}>
        ${a ? "" : `<button class="btn" type="submit">Check</button>`}
      </form>
      ${a ? "" : `<div class="keys" aria-label="Insert special letters">${["ä", "ö", "ü", "ß"].map((c) => `<button type="button" data-key="${c}">${c}</button>`).join("")}</div>`}`;
    }
    let fb = "";
    if (a) {
      const right = q.k === "mc" ? q.o[0] : q.a[0];
      const alts = q.k === "order" || q.sent ? q.a.slice(1) : [];
      fb = `<div class="fb ${a.ok ? "ok" : "no"}" role="status">
        <h3>${a.ok ? (a.loose ? `Correct — spelled ${esc(right)}` : "Correct") : `Answer: ${esc(right)}`}</h3>
        ${alts.length ? `<p class="muted" style="font-size:.9rem">Also correct: ${alts.map(esc).join(" · ")}</p>` : ""}
        <p>${esc(q.x || "")}</p>
        <div class="src">${t.title} · ${esc(t.src)} <button class="linkish" data-learn="${t.id}">Open topic</button></div>
      </div>`;
    }
    const right = z.results.filter((r) => r.ok).length;
    return `<div class="panel">
      <div class="qhead"><span>${esc(z.title)} · ${z.i + 1} of ${z.items.length}</span><span>${right} correct</span></div>
      <div class="qbar"><i style="width:${(100 * z.i) / z.items.length}%"></i></div>
      <div class="eyebrow">${t.level} · ${tLabel(t)}</div>
      <div class="qtext">${blanks(q.q)}</div>
      ${body}
      ${fb}
      <div class="qnav">
        <button class="btn ghost sm" data-act="quit">End quiz</button>
        ${a ? `<button class="btn" data-act="next" id="next">${z.i + 1 < z.items.length ? "Next" : "See results"} <kbd style="opacity:.7;font-family:var(--mono);font-size:.75rem">Enter</kbd></button>` : ""}
      </div>
    </div>`;
  }

  function quizSetup() {
    const scopes = [...LEVELS.map((l) => [l, `All ${l}`]), ["both", "All levels"], ...Object.keys(PLAT).map((p) => [p, platName(p)]), ["words", "A2 words: articles & plurals"], ["builder", "Sentence builder (mixed)"], ["concepts", "All A2 concepts (mixed)"], ...AREAS.map(([a, n]) => [`area:${a}`, `A2 concepts · ${n}`])];
    const due = reviewIds(scopeIds(S.quizScope)).length;
    return `<div class="panel setup">
      <div><div class="eyebrow">Quiz</div><h1 style="font-size:1.8rem;margin-top:4px">Test yourself</h1>
      <p class="muted" style="margin:6px 0 0">Mistakes and due questions come first, then new questions mixed across topics.</p></div>
      <label for="scope">What to practise
        <select id="scope" data-scope>
          ${scopes.map(([v, n]) => `<option value="${v}" ${S.quizScope === v ? "selected" : ""}>${n}</option>`).join("")}
          ${menuGroups().map(([label, ts]) => `<optgroup label="${label}">${ts.filter((t) => t.qids.length).map((t) => `<option value="${t.id}" ${S.quizScope === t.id ? "selected" : ""}>${tLabel(t)} (${t.qids.length})</option>`).join("")}</optgroup>`).join("")}
        </select>
      </label>
      <div><div style="font-weight:600;margin-bottom:6px">Length</div>
        <div class="seg" role="group" aria-label="Number of questions">${[10, 20, 30].map((n) => `<button data-len="${n}" aria-pressed="${S.quizLen === n}">${n}</button>`).join("")}</div>
      </div>
      <div class="row"><button class="btn" data-act="start">Start · ${scopeName(S.quizScope)}</button>
      <span class="muted">${due ? `${due} due for review in this set` : "Nothing due here yet"}</span></div>
    </div>`;
  }

  function quizSummary() {
    const z = S.quiz;
    const ok = z.results.filter((r) => r.ok).length;
    const miss = z.results.filter((r) => !r.ok);
    const pct = Math.round((100 * ok) / z.results.length);
    let final = "";
    if (z.final) {
      const by = {};
      z.results.forEach((r) => { const c = Q[r.id].topic; (by[c] = by[c] || [0, 0])[1] += 1; if (r.ok) by[c][0] += 1; });
      const rows = Object.entries(by).map(([c, [k, n]]) => [byId[c], k, n]).sort((a, b) => a[1] / a[2] - b[1] / b[2] || a[0].n - b[0].n);
      const weak = rows.filter(([, k, n]) => k < n).map(([c]) => c.id);
      if (!z.saved && z.results.length === z.total) {
        P.finals.unshift({ t: Date.now(), ok, n: z.results.length, weak });
        P.finals = P.finals.slice(0, 20);
        z.saved = true;
        save();
      }
      z.weak = weak;
      final = `${z.results.length < z.total ? `<p class="muted">You ended the test early, so this result isn't saved.</p>` : ""}<h2 style="font-size:1.15rem;margin-top:18px">By concept</h2>
        <p class="muted" style="margin:0 0 8px">${weak.length ? `${weak.length} concept${weak.length > 1 ? "s" : ""} to revise — weakest first.` : "Every concept answered correctly. Ausgezeichnet!"}</p>
        <div class="tw"><table class="logt"><thead><tr><th>Concept</th><th>Score</th><th></th></tr></thead><tbody>${rows.map(([c, k, n]) => `<tr><td>${esc(cLabel(c))}</td><td><b class="${k === n ? "pass" : "fail"}">${k}/${n}</b></td><td>${k < n ? `<button class="linkish" data-learn="${c.id}">Revise</button>` : ""}</td></tr>`).join("")}</tbody></table></div>
        ${weak.length ? `<div class="row" style="margin-top:10px"><button class="btn" data-act="final-weak">Practise my weak concepts</button></div>` : ""}`;
    }
    return `<div class="panel">
      <div class="eyebrow">${esc(z.title)} · done</div>
      <div class="row" style="margin:10px 0 4px;align-items:baseline"><span class="score">${ok}/${z.results.length}</span><span class="muted">${pct}% · ${pct >= 80 ? "Sehr gut!" : pct >= 50 ? "Gut — keep going." : "These will come back soon."}</span></div>
      ${final}
      ${miss.length ? `<h2 style="font-size:1.15rem;margin-top:18px">To review</h2><ul class="missed">${miss.map((r) => {
        const q = Q[r.id];
        return `<li>${blanks(q.q)}<div>Answer: <b>${esc(q.k === "mc" ? q.o[0] : q.a[0])}</b>${r.typed != null ? ` <span class="muted">· you wrote “${esc(r.typed)}”</span>` : ""}</div><div class="muted" style="font-size:.9rem">${esc(q.x || "")}</div></li>`;
      }).join("")}</ul>` : `<p>No mistakes in this round.</p>`}
      <div class="row" style="margin-top:12px">
        ${miss.length ? `<button class="btn" data-act="redo-missed">Practise these ${miss.length} again</button>` : ""}
        <button class="btn ghost" data-act="again">New quiz</button>
        <button class="btn ghost" data-go="home">Home</button>
      </div>
    </div>`;
  }

  function norm(s, cs) {
    let x = String(s).normalize("NFC").trim().replace(/[.!?,;]+$/, "").replace(/\s*(…|\.\.\.?)\s*/g, " ").replace(/\s+/g, " ");
    if (!cs) x = x.toLowerCase();
    return x;
  }
  // whole sentences: commas, quotes and final punctuation don't count
  const normSent = (s) => norm(String(s).replace(/[,„“"’']/g, " ").replace(/[.!?]+\s*$/, ""), false);

  function answerOrder() {
    const z = S.quiz;
    if (!z || z.answered) return;
    const item = z.items[z.i];
    const q = Q[item.id];
    if (item.picked.length !== item.tiles.length) return;
    const typed = item.picked.map((ti) => item.tiles[ti]).join(" ");
    const ok = q.a.some((x) => normSent(x) === normSent(typed));
    z.answered = { typed, ok };
    z.results.push({ id: item.id, ok, typed });
    record(item.id, ok);
    render();
  }
  const loosen = (x) => x.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss");

  function answerMc(oi) {
    const z = S.quiz;
    if (!z || z.answered) return;
    const item = z.items[z.i];
    const ok = oi === 0;
    z.answered = { choice: oi, ok };
    z.results.push({ id: item.id, ok });
    record(item.id, ok);
    render();
  }
  function answerFill(typed) {
    const z = S.quiz;
    if (!z || z.answered) return;
    if (!typed.trim()) return;
    const item = z.items[z.i];
    const q = Q[item.id];
    const n = q.sent ? normSent : (s) => norm(s, q.cs);
    const t = n(typed);
    const exact = q.a.some((a) => n(a) === t);
    const loose = !exact && q.a.some((a) => loosen(n(a)) === loosen(t));
    const ok = exact || loose;
    z.answered = { typed, ok, loose };
    z.results.push({ id: item.id, ok, typed });
    record(item.id, ok);
    render();
  }
  function next() {
    const z = S.quiz;
    if (!z || !z.answered) return;
    z.i += 1;
    z.answered = null;
    render();
  }
  function focusQuiz() {
    const z = S.quiz;
    if (!z || z.i >= z.items.length) return;
    if (z.answered) { const n = document.getElementById("next"); if (n) n.focus({ preventScroll: true }); }
    else { const inp = document.getElementById("ans"); if (inp) inp.focus({ preventScroll: true }); }
  }

  // ----- flashcards -----
  function deckCards(scope) {
    const ts = isLevel(scope) ? TOPICS.filter((t) => t.level === scope) : [byId[scope]].filter(Boolean);
    return ts.flatMap((t) => t.cardList.map((c, i) => ({ id: `card:${t.id}:${i}`, front: c[0], back: c[1], topic: t.id })));
  }
  function startDeck(scope) {
    const now = Date.now();
    const cards = deckCards(scope);
    const weak = [], rest = [];
    LH.shuffle(cards).forEach((c) => { const it = P.items[c.id]; (it && (it[0] <= 1 || it[3] <= now) ? weak : rest).push(c); });
    S.deck = { scope, cards: [...weak, ...rest].slice(0, 40), i: 0, flipped: false, known: 0, again: 0 };
    go("cards");
  }
  function viewCards() {
    const d = S.deck;
    const sel = `<select id="deck" data-deckpick class="pick" style="display:block;max-width:420px;margin:0">
      <option value="">Choose a deck…</option>
      <option value="A1" ${d && d.scope === "A1" ? "selected" : ""}>All A1 cards</option>
      <option value="A2" ${d && d.scope === "A2" ? "selected" : ""}>All A2 cards</option>
      <option value="B1" ${d && d.scope === "B1" ? "selected" : ""}>All B1 cards</option>
      ${menuGroups().map(([label, ts]) => `<optgroup label="${label}">${ts.filter((t) => t.cardList.length).map((t) => `<option value="${t.id}" ${d && d.scope === t.id ? "selected" : ""}>${tLabel(t)} (${t.cardList.length})</option>`).join("")}</optgroup>`).join("")}
    </select>`;
    if (!d) {
      return `<div class="panel setup"><div><div class="eyebrow">Flashcards</div><h1 style="font-size:1.8rem;margin-top:4px">Flip and recall</h1>
        <p class="muted" style="margin:6px 0 0">Say the answer out loud, flip, then mark whether you knew it. Cards you miss come back first next time. Up to 40 cards per round.</p></div>
        <label for="deck">Deck ${sel}</label></div>`;
    }
    if (d.i >= d.cards.length) {
      return `<div class="panel"><div class="eyebrow">Round finished</div>
        <div class="row" style="margin:10px 0;align-items:baseline"><span class="score">${d.known}/${d.cards.length}</span><span class="muted">known first time</span></div>
        <div class="row"><button class="btn" data-deck="${d.scope}">Another round</button><button class="btn ghost" data-act="deck-change">Change deck</button></div></div>`;
    }
    const c = d.cards[d.i];
    const t = byId[c.topic];
    return `<div class="panel">
      <div class="qhead"><span>${tLabel(t)} · card ${d.i + 1} of ${d.cards.length}</span><button class="linkish" data-act="deck-change">Change deck</button></div>
      <div class="qbar"><i style="width:${(100 * d.i) / d.cards.length}%"></i></div>
      <div class="card" data-act="flip" role="button" tabindex="0" aria-label="Flip card">
        <div><div class="face">${c.front}</div>${d.flipped ? `<div class="back">${c.back}</div>` : ""}</div>
        ${d.flipped ? "" : `<div class="hint">Tap or press Space to flip</div>`}
      </div>
      <div class="qnav">${d.flipped
        ? `<button class="btn ghost" data-card="0">Didn't know <kbd style="font-family:var(--mono);font-size:.75rem;opacity:.7">1</kbd></button><button class="btn" data-card="1">Knew it <kbd style="font-family:var(--mono);font-size:.75rem;opacity:.7">2</kbd></button>`
        : `<span class="muted">${d.known} known so far</span><button class="btn" data-act="flip">Flip</button>`}</div>
    </div>`;
  }
  function rateCard(ok) {
    const d = S.deck;
    if (!d || !d.flipped) return;
    record(d.cards[d.i].id, ok, false);
    if (ok) d.known += 1;
    d.i += 1; d.flipped = false;
    render();
  }

  // ----- corrections -----
  function viewFixes() {
    return `<div style="max-width:780px">
      <div class="eyebrow">Corrections</div>
      <h1 style="font-size:clamp(1.7rem,3.6vw,2.3rem);margin:6px 0"><span class="mark">${LH.fixes.length} fixes</span> to the notes</h1>
      <p class="muted" style="margin:0 0 20px">Typing slips and a few grammar mistakes found while building this app. The app teaches the corrected versions.</p>
      <div class="fixes">${LH.fixes.map((f) => `<div class="fix">
        <div class="eyebrow">${esc(f.src)} · <button class="linkish" data-learn="${f.topic}" style="text-transform:none;letter-spacing:0">${byId[f.topic].title}</button></div>
        <div class="was">${esc(f.wrong)}</div><div class="now">${esc(f.right)}</div><div class="why">${esc(f.why)}</div></div>`).join("")}</div>
    </div>`;
  }

  // ----- exam: writing with Claude feedback, practice-test log -----
  const words = (s) => (String(s).trim().match(/\S+/g) || []).length;
  const draft = (id) => P.writing[id] || { text: "", fb: null, t: 0 };

  function viewExam() {
    const tasks = LH.WRITING || [];
    const w = tasks.find((x) => x.id === S.task) || tasks[0];
    const d = draft(w.id);
    const n = words(d.text);
    const fbHtml = S.fb.busy
      ? `<div class="fb" role="status"><h3>Claude is reading your text…</h3><p class="muted">This usually takes up to a minute.</p><button class="btn sm ghost" data-act="fb-stop">Stop</button></div>`
      : S.fb.err ? `<div class="fb no" role="status"><p>${esc(S.fb.err)}</p></div>`
      : d.fb ? feedbackHtml(d.fb) : "";
    const canAsk = sampleFn && !S.fb.off;
    const log = P.exam.list;
    const parts = ["Lesen", "Hören", "Schreiben", "Sprechen"];
    const avg = parts.map((p) => { const es = log.filter((e) => e.part === p); return [p, es.length ? Math.round(es.reduce((s, e) => s + (100 * e.score) / e.max, 0) / es.length) : null, es.length]; });
    return `<div class="exam">
      <div class="eyebrow">Goethe-Zertifikat A2</div>
      <h1 class="xh"><span class="mark">Exam practice</span></h1>
      <p class="muted" style="max-width:62ch;margin:6px 0 0">Write the two exam text types and get feedback, and keep a log of your practice-test scores. The format and strategies are in <button class="linkish" data-learn="a2-goethe">Goethe-Zertifikat A2</button>.</p>

      <section class="panel wide">
        <h2>Schreiben</h2>
        <label class="field">Task
          <select data-task>${tasks.map((x) => `<option value="${x.id}" ${x.id === w.id ? "selected" : ""}>${esc(x.part)} — ${esc(x.task.slice(0, 60))}…</option>`).join("")}</select>
        </label>
        <div class="task"><div class="eyebrow">${esc(w.part)} · ${w.words[0]}–${w.words[1]} words${w.reg === "formal" ? " · formal (Sie)" : w.reg === "informal" ? " · informal (du)" : ""}</div>
          <p>${esc(w.task)}</p>
          ${w.points.length ? `<ul class="pts">${w.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>${w.choose ? `<p class="muted">Choose ${w.choose} of these points.</p>` : ""}` : ""}
        </div>
        <textarea id="wtext" data-wtext="${w.id}" rows="7" spellcheck="false" placeholder="${w.reg === "formal" ? "Sehr geehrte Frau …," : "Hallo …,"}" aria-label="Your text">${esc(d.text)}</textarea>
        <div class="row" style="justify-content:space-between">
          <span class="muted" id="wcount" data-ok="${n >= w.words[0] && n <= w.words[1]}">${n} words · target ${w.words[0]}–${w.words[1]}</span>
          <span class="row">
            ${canAsk ? `<button class="btn" data-act="fb" ${S.fb.busy || !n ? "disabled" : ""}>Check with Claude</button>` : `<span class="muted" style="font-size:.88rem">${S.fb.off ? "Claude feedback is turned off for this page." : (IN_CLAUDE ? "Claude feedback appears here when you open the app on claude.ai." : "Check your text against the task points above.")}</span>`}
          </span>
        </div>
        <p class="muted" style="font-size:.82rem;margin:6px 0 0">Your text is saved to your progress. “Check with Claude” sends it to Claude on your own account and asks your permission the first time.</p>
        ${fbHtml}
      </section>

      <section class="panel wide">
        <h2>Practice-test log</h2>
        <p class="muted" style="margin:0 0 10px">After a practice test from one of your exam books, note the points for each part. The pass mark is 60%.</p>
        <div class="avg">${avg.map(([p, a, c]) => `<div class="stat"><b class="${a == null ? "" : a >= 60 ? "pass" : "fail"}">${a == null ? "—" : a + "%"}</b><span>${p} · ${c} test${c === 1 ? "" : "s"}</span></div>`).join("")}</div>
        <form class="logf" data-log autocomplete="off">
          <label>Book<select name="src">${["Übungsbuch Prüfungstraining", "Fit fürs Goethe-Zertifikat A2", "Mit Erfolg zum Goethe-Zertifikat A2", "Prüfungstraining Goethe-Zertifikat A2", "telc Mit Erfolg", "telc Prüfungstraining", "Other"].map((s) => `<option>${s}</option>`).join("")}</select></label>
          <label>Test<input name="test" placeholder="e.g. Modelltest 1" maxlength="40"></label>
          <label>Part<select name="part">${parts.map((p) => `<option>${p}</option>`).join("")}</select></label>
          <label>Points<input name="score" type="number" min="0" step="0.5" required inputmode="decimal"></label>
          <label>of<input name="max" type="number" min="1" step="0.5" value="25" required inputmode="decimal"></label>
          <button class="btn" type="submit">Add</button>
        </form>
        ${log.length ? `<div class="tw"><table class="logt"><thead><tr><th>Date</th><th>Book · test</th><th>Part</th><th>Score</th><th></th></tr></thead><tbody>${log.map((e) => `<tr><td>${new Date(e.t).toLocaleDateString()}</td><td>${esc(e.src)}${e.test ? ` · ${esc(e.test)}` : ""}</td><td>${esc(e.part)}</td><td><b class="${(100 * e.score) / e.max >= 60 ? "pass" : "fail"}">${e.score}/${e.max}</b> <span class="muted">${Math.round((100 * e.score) / e.max)}%</span></td><td>${S.logAsk === e.id ? `<button class="btn sm" data-logdel="${e.id}">Remove</button> <button class="btn sm ghost" data-act="log-keep">Keep</button>` : `<button class="linkish" data-logask="${e.id}">Remove</button>`}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">No scores yet.</p>`}
      </section>
    </div>`;
  }

  function feedbackHtml(f) {
    const pts = Array.isArray(f.points) ? f.points : [];
    const mis = Array.isArray(f.mistakes) ? f.mistakes : [];
    return `<div class="fb wfb" role="status">
      <div class="row" style="align-items:baseline"><span class="score sm">${esc(f.score ?? "–")}/10</span><span class="muted">Claude's estimate</span></div>
      ${pts.length ? `<h3>Task points</h3><ul class="pts done">${pts.map((p) => `<li data-ok="${!!p.covered}"><b>${p.covered ? "✓" : "✗"}</b> ${esc(p.point)}${p.comment ? ` <span class="muted">— ${esc(p.comment)}</span>` : ""}</li>`).join("")}</ul>` : ""}
      ${f.register ? `<p><b>Form:</b> ${esc(f.register)}</p>` : ""}
      ${mis.length ? `<h3>Mistakes</h3><ul class="missed">${mis.map((m) => `<li><s>${esc(m.wrong)}</s> → <b>${esc(m.right)}</b><div class="muted" style="font-size:.9rem">${esc(m.why || "")}</div></li>`).join("")}</ul>` : `<p>No mistakes found.</p>`}
      ${f.corrected ? `<h3>Corrected version</h3><p class="corr">${esc(f.corrected)}</p>` : ""}
      ${f.tip ? `<p><b>Tip:</b> ${esc(f.tip)}</p>` : ""}
    </div>`;
  }

  async function askFeedback() {
    const w = (LH.WRITING || []).find((x) => x.id === S.task);
    const d = draft(w.id);
    if (!sampleFn || !w || !d.text.trim()) return;
    const ctl = new AbortController();
    S.fb = { busy: true, err: "", ctl, off: S.fb.off };
    render();
    const prompt = `You are a friendly, precise German teacher marking a Goethe-Zertifikat A2 writing task for an English-speaking learner.

Task (${w.part}): ${w.task}
${w.points.length ? `Points the text must cover${w.choose ? ` (the learner chooses ${w.choose} of them)` : ""}:\n${w.points.map((p, i) => `${i + 1}. ${p}`).join("\n")}` : "No fixed points: judge the text as general A2 writing."}
Register: ${w.reg === "formal" ? "formal (Sie, Sehr geehrte/r …, Mit freundlichen Grüßen)" : w.reg === "informal" ? "informal (du, Hallo/Liebe/r …, Viele Grüße)" : "either"}
Target length: ${w.words[0]}–${w.words[1]} words. The learner wrote ${words(d.text)} words.

Learner's text:
"""
${d.text.slice(0, 3000)}
"""

Reply with only a JSON object of this shape:
{"points":[{"point":"<task point as given>","covered":true,"comment":"<short English comment>"}],
 "mistakes":[{"wrong":"<exact words from the text>","right":"<corrected words>","why":"<short English explanation>"}],
 "register":"<one English sentence on greeting, closing and du/Sie>",
 "corrected":"<the whole text corrected, keeping the learner's ideas and level>",
 "score":7,
 "tip":"<one concrete tip in English>"}
Score 0–10 like the exam: covering every point with the right length and register matters most, then grammar and vocabulary. List at most 8 mistakes, the most important first; ignore pure style preferences. If the text is not German, set score 0 and explain in tip.`;
    try {
      const fb = await sampleFn.json(prompt, { signal: ctl.signal });
      if (!fb || typeof fb !== "object") throw { code: "invalid_json" };
      P.writing[w.id] = { text: d.text, fb, t: Date.now() };
      save();
      S.fb = { busy: false, err: "", ctl: null, off: false };
    } catch (e) {
      const code = e && e.code;
      const off = ["not_granted", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"].includes(code);
      const msg = code === "cancelled" ? "" : off ? "Claude feedback isn't available here, so it's turned off for this visit." : code === "rate_limited" ? "Too many checks for now — try again in a little while." : code === "session_expired" ? "Please sign in to claude.ai again." : code === "refused" ? "Claude couldn't check this text. Try rewording it." : "Something went wrong while checking. Try again.";
      S.fb = { busy: false, err: msg, ctl: null, off };
    }
    if (S.view === "exam") render();
  }

  // Claude feedback on the "Try it yourself" sentences of a concept page
  async function askTry(id) {
    const t = byId[id];
    const key = `c:${id}`;
    const d = draft(key);
    if (!sampleFn || !t || !t.tryit || !d.text.trim()) return;
    const ctl = new AbortController();
    S.tfb = { busy: true, err: "", ctl, off: S.tfb.off, id };
    render();
    const prompt = `You are a friendly, precise German teacher. An English-speaking A2 learner is practising this concept: "${t.title}" (${t.de}).

Task: ${t.tryit.task}

Learner's text:
"""
${d.text.slice(0, 2000)}
"""

Check grammar, word order, spelling and whether the learner used the concept correctly. Be encouraging and keep explanations short and simple, in English.
Reply with only a JSON object of this shape:
{"comment":"<one short English sentence: how well the concept was used>",
 "mistakes":[{"wrong":"<exact words from the text>","right":"<corrected words>","why":"<short English explanation>"}],
 "corrected":"<the whole text corrected, keeping the learner's ideas and level>",
 "tip":"<one concrete tip in English>"}
List at most 6 mistakes, the most important first; ignore pure style preferences. If there are no mistakes, use an empty list.`;
    try {
      const fb = await sampleFn.json(prompt, { signal: ctl.signal });
      if (!fb || typeof fb !== "object") throw { code: "invalid_json" };
      P.writing[key] = { text: d.text, fb, t: Date.now() };
      save();
      S.tfb = { busy: false, err: "", ctl: null, off: false, id };
    } catch (e) {
      const code = e && e.code;
      const off = ["not_granted", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"].includes(code);
      const msg = code === "cancelled" ? "" : off ? "Claude feedback isn't available here, so it's turned off for this visit." : code === "rate_limited" ? "Too many checks for now — try again in a little while." : code === "session_expired" ? "Please sign in to claude.ai again." : code === "refused" ? "Claude couldn't check this text. Try rewording it." : "Something went wrong while checking. Try again.";
      S.tfb = { busy: false, err: msg, ctl: null, off, id };
    }
    if (S.view === "learn" && S.topic === id) render();
  }

  // ---------- highlights: select text on a Learn page, tap "Highlight" ----------
  // P.hl[topicId] = { list: [{ s: text, n: which occurrence of that text on the page, t }], t }
  const hlOf = (id) => (P.hl[id] && P.hl[id].list) || [];
  const hlCount = () => Object.keys(P.hl).reduce((s, id) => s + (byId[id] ? hlOf(id).length : 0), 0);
  function textNodes(root) {
    const out = [];
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest("textarea,button,select,option") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    for (let n = w.nextNode(); n; n = w.nextNode()) out.push(n);
    return out;
  }
  const nthIndex = (hay, s, n) => { let i = -1; for (let k = 0; k <= n; k++) { i = hay.indexOf(s, i + 1); if (i < 0) return -1; } return i; };
  function wrapRange(nodes, start, end, idx) {
    let base = 0;
    for (const n of nodes) {
      const len = n.length, a = Math.max(start, base), b = Math.min(end, base + len);
      if (a < b) {
        let node = n;
        if (a > base) node = node.splitText(a - base);
        if (b < base + len) node.splitText(b - a);
        if (node.data.trim()) {
          const m = document.createElement("mark");
          m.className = "hl"; m.dataset.hl = idx;
          node.parentNode.insertBefore(m, node); m.appendChild(node);
        }
      }
      base += len;
    }
  }
  function applyHL() {
    const art = main.querySelector && main.querySelector("article.topic");
    if (!art) return;
    hlOf(S.topic).forEach((h, i) => {
      const nodes = textNodes(art);
      const at = nthIndex(nodes.map((n) => n.data).join(""), h.s, h.n);
      if (at >= 0) wrapRange(nodes, at, at + h.s.length, i);
    });
  }
  // the selected text as {s, n}, measured in the same text nodes applyHL uses
  function selInfo() {
    const sel = document.getSelection && document.getSelection();
    const art = main.querySelector && main.querySelector("article.topic");
    if (!sel || sel.isCollapsed || !sel.rangeCount || !art) return null;
    const r = sel.getRangeAt(0);
    if (!art.contains(r.commonAncestorContainer)) return null;
    const nodes = textNodes(art);
    let base = 0, start = -1, end = -1;
    for (const n of nodes) {
      if (r.intersectsNode(n)) {
        const a = n === r.startContainer ? r.startOffset : 0, b = n === r.endContainer ? r.endOffset : n.length;
        if (b > a) { if (start < 0) start = base + a; end = base + b; }
      }
      base += n.length;
    }
    if (start < 0) return null;
    const all = nodes.map((n) => n.data).join("");
    while (start < end && /\s/.test(all[start])) start++;
    while (end > start && /\s/.test(all[end - 1])) end--;
    if (end - start < 2) return null;
    const s = all.slice(start, end).slice(0, 600);
    let n = 0;
    for (let i = all.indexOf(s); i >= 0 && i < start; i = all.indexOf(s, i + 1)) n++;
    return { s, n };
  }
  const hlbar = document.getElementById("hlbar");
  const HL = { sel: null, del: null, timer: null };
  function showBar(mode) {
    if (!hlbar) return;
    clearTimeout(HL.timer);
    hlbar.innerHTML = mode === "add"
      ? `<button class="btn" data-act="hl-add">Highlight</button>`
      : `<span>Highlighted</span><button class="btn" data-act="hl-del">Remove highlight</button><button class="btn ghost" data-act="hl-close" aria-label="Close">✕</button>`;
    hlbar.hidden = false;
  }
  function hideBar() { if (hlbar) { hlbar.hidden = true; HL.sel = null; HL.del = null; } }
  function saveHL(list) { P.hl[S.topic] = { list, t: Date.now() }; save(); }
  document.addEventListener("selectionchange", () => {
    if (S.view !== "learn" || !hlbar) return;
    const info = selInfo();
    if (info) { HL.sel = info; HL.del = null; showBar("add"); }
    else if (HL.sel) { clearTimeout(HL.timer); HL.timer = setTimeout(hideBar, 700); }
  });
  function viewHighlights() {
    const ids = Object.keys(P.hl).filter((id) => byId[id] && hlOf(id).length);
    const order = TOPICS.map((t) => t.id);
    ids.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    return `<div class="cmap">
      <div class="eyebrow">Your highlights</div>
      <h1 class="xh"><span class="mark">The parts you marked as important</span></h1>
      <p class="muted" style="max-width:66ch;margin:6px 0 16px">To add one, open any page in Learn and select the text. To remove one, tap it on its page.</p>
      ${ids.length ? ids.map((id) => {
        const t = byId[id];
        return `<div class="lvl"><h2 class="h3">${esc(tLabel(t))}</h2><span class="muted">${hlOf(id).length}</span></div>
        <ul class="hlist">${hlOf(id).map((h, i) => `<li><button class="hlitem" data-hljump="${id}:${i}"><mark class="hl">${esc(h.s)}</mark></button></li>`).join("")}</ul>`;
      }).join("") : `<p>No highlights yet.</p>`}
    </div>`;
  }

  // ---------- events ----------
  document.addEventListener("click", (e) => {
    const mk = e.target.closest && e.target.closest("mark.hl[data-hl]");
    if (mk && S.view === "learn" && !selInfo()) { HL.del = Number(mk.dataset.hl); HL.sel = null; return showBar("del"); }
    const el = e.target.closest("[data-go],[data-act],[data-level],[data-learn],[data-practice],[data-deck],[data-opt],[data-len],[data-key],[data-card],[data-plat],[data-words],[data-can],[data-logask],[data-logdel],[data-tile],[data-untile],[data-final],[data-tfb],[data-hljump]");
    if (!el) { if (hlbar && !hlbar.hidden && HL.del != null) hideBar(); return; }
    const ds = el.dataset;
    if (ds.go) return go(ds.go);
    if (ds.hljump) {
      const [id, i] = ds.hljump.split(":");
      S.topic = id; keep("lernheft-topic", id); go("learn");
      const m = main.querySelector(`mark.hl[data-hl="${Number(i)}"]`);
      if (m) { m.scrollIntoView({ block: "center" }); m.classList.add("flash"); }
      return;
    }
    if (ds.tile != null || ds.untile != null) {
      const z = S.quiz;
      if (!z || z.answered) return;
      const item = z.items[z.i];
      if (ds.tile != null) { const ti = Number(ds.tile); if (!item.picked.includes(ti)) item.picked.push(ti); }
      else item.picked.splice(Number(ds.untile), 1);
      return render();
    }
    if (ds.final) return startFinal(Number(ds.final));
    if (ds.tfb) return askTry(ds.tfb);
    if (ds.plat) { S.quizScope = ds.plat; return startQuiz(pickIds(platIds(ds.plat), 20), platName(ds.plat)); }
    if (ds.words) { const t = byId[ds.words]; return startQuiz(pickIds(t.vids, Math.min(20, t.vids.length)), `${tLabel(t)} · words`); }
    if (ds.can) {
      const [id, i] = ds.can.split(":");
      const c = P.can[id] || { v: [], t: 0 };
      const v = c.v.slice();
      v[Number(i)] = ((v[Number(i)] || 0) + 1) % 3;
      P.can[id] = { v, t: Date.now() };
      save();
      return render();
    }
    if (ds.logask) { S.logAsk = ds.logask; return render(); }
    if (ds.logdel) { P.exam.list = P.exam.list.filter((x) => x.id !== ds.logdel); P.exam.del.push(ds.logdel); S.logAsk = null; save(); return render(); }
    if (ds.level) { S.level = ds.level; keep("lernheft-level", S.level); return render(); }
    if (ds.learn) { S.topic = ds.learn; keep("lernheft-topic", S.topic); return go("learn"); }
    if (ds.practice) { const t = byId[ds.practice]; S.quizScope = t.id; return startQuiz(pickIds(t.qids, Math.min(S.quizLen, t.qids.length)), t.title); }
    if (ds.deck) return startDeck(ds.deck);
    if (ds.opt != null) return answerMc(Number(ds.opt));
    if (ds.len) { S.quizLen = Number(ds.len); return render(); }
    if (ds.card != null) return rateCard(ds.card === "1");
    if (ds.key) {
      const inp = document.getElementById("ans");
      if (inp && !inp.readOnly) {
        const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? inp.value.length;
        inp.value = inp.value.slice(0, s) + ds.key + inp.value.slice(en);
        inp.focus(); inp.setSelectionRange(s + 1, s + 1);
      }
      return;
    }
    switch (ds.act) {
      case "review": { const ids = reviewIds(allIds(S.level)); return startQuiz(LH.shuffle(ids).slice(0, 20), "Review"); }
      case "quick": return startQuiz(pickIds(allIds(S.level), 10), S.level === "both" ? "Quick quiz" : `Quick quiz · ${S.level}`);
      case "start": return startQuiz(pickIds(scopeIds(S.quizScope), S.quizLen), scopeName(S.quizScope));
      case "next": return next();
      case "quit": {
        const z = S.quiz;
        if (z && z.results.length) { z.items = z.items.slice(0, z.results.length); z.i = z.items.length; z.answered = null; }
        else S.quiz = null;
        return render();
      }
      case "again": S.quiz = null; return render();
      case "redo-missed": { const ids = S.quiz.results.filter((r) => !r.ok).map((r) => r.id); return startQuiz(LH.shuffle(ids), "Missed questions"); }
      case "flip": if (S.deck) { S.deck.flipped = !S.deck.flipped; render(); } return;
      case "deck-change": S.deck = null; return render();
      case "reset": S.resetAsk = true; return render();
      case "reset-no": S.resetAsk = false; return render();
      case "reset-yes": P = fresh(); S.resetAsk = false; save(); return render();
      case "backup": S.backup = !S.backup; S.bkMsg = ""; return render();
      case "bk-copy": return copyBackup();
      case "bk-file": return exportFile();
      case "bk-import": { const ta = document.getElementById("bk-in"); return ta && ta.value.trim() ? importBackup(ta.value) : undefined; }
      case "fb": return askFeedback();
      case "fb-stop": if (S.fb.ctl) S.fb.ctl.abort(); return;
      case "tfb-stop": if (S.tfb.ctl) S.tfb.ctl.abort(); return;
      case "order-check": return answerOrder();
      case "order-clear": if (S.quiz && !S.quiz.answered) { S.quiz.items[S.quiz.i].picked = []; render(); } return;
      case "weak": { const ws = weakConcepts(); return ws.length ? startQuiz(pickIds(ws.flatMap((c) => c.qids), 20), "Weak concepts") : undefined; }
      case "final-weak": { const ws = (S.quiz && S.quiz.weak || []).map((id) => byId[id]); return ws.length ? startQuiz(pickIds(ws.flatMap((c) => c.qids), 20), "Weak concepts from the final test") : undefined; }
      case "log-keep": S.logAsk = null; return render();
      case "builder-mix": S.quizScope = "builder"; return startQuiz(pickIds(scopeIds("builder"), 15), scopeName("builder"));
      case "hl-add": {
        const h = HL.sel;
        if (!h) return hideBar();
        const list = hlOf(S.topic).slice();
        if (!list.some((x) => x.s === h.s && x.n === h.n)) list.push({ s: h.s, n: h.n, t: Date.now() });
        saveHL(list);
        try { document.getSelection().removeAllRanges(); } catch (err) { /* ignore */ }
        return render();
      }
      case "hl-del": {
        if (HL.del == null) return hideBar();
        const list = hlOf(S.topic).slice();
        list.splice(HL.del, 1);
        saveHL(list);
        return render();
      }
      case "hl-close": return hideBar();
    }
  });
  document.addEventListener("submit", (e) => {
    if (e.target.matches("[data-fill]")) { e.preventDefault(); answerFill(e.target.ans.value); }
    if (e.target.matches("[data-log]")) {
      e.preventDefault();
      const f = e.target;
      const score = Number(f.score.value), max = Number(f.max.value);
      if (!(max > 0) || !(score >= 0) || score > max) return;
      P.exam.list.unshift({ id: `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, t: Date.now(), src: f.src.value, test: f.test.value.trim().slice(0, 40), part: f.part.value, score, max });
      save();
      render();
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.matches("[data-ttext]")) {
      const key = e.target.dataset.ttext;
      const d = draft(key);
      P.writing[key] = { text: e.target.value, fb: d.fb, t: Date.now() };
      save();
      const b = document.querySelector("[data-tfb]");
      if (b && !S.tfb.busy) b.disabled = !e.target.value.trim();
      return;
    }
    if (e.target.matches("[data-wtext]")) {
      const id = e.target.dataset.wtext;
      const d = draft(id);
      P.writing[id] = { text: e.target.value, fb: d.fb, t: Date.now() };
      save();
      const w = (LH.WRITING || []).find((x) => x.id === id);
      const n = words(e.target.value);
      const c = document.getElementById("wcount");
      if (c && w) { c.textContent = `${n} words · target ${w.words[0]}–${w.words[1]}`; c.dataset.ok = String(n >= w.words[0] && n <= w.words[1]); }
      const b = document.querySelector('[data-act="fb"]');
      if (b && !S.fb.busy) b.disabled = !n;
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-task]")) { S.task = e.target.value; keep("lernheft-task", S.task); S.fb = { busy: false, err: "", ctl: null, off: S.fb.off }; return render(); }
    if (e.target.matches("[data-pick]")) { S.topic = e.target.value; keep("lernheft-topic", S.topic); render(); window.scrollTo(0, 0); }
    if (e.target.matches("[data-scope]")) { S.quizScope = e.target.value; render(); }
    if (e.target.matches("[data-deckpick]") && e.target.value) startDeck(e.target.value);
    if (e.target.id === "bk-file" && e.target.files && e.target.files[0]) {
      const r = new FileReader();
      r.onload = () => importBackup(r.result);
      r.readAsText(e.target.files[0]);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const typing = e.target.matches && e.target.matches("input:not([readonly]),select,textarea");
    if (S.view === "quiz" && S.quiz && S.quiz.i < S.quiz.items.length) {
      const z = S.quiz;
      if (z.answered && e.key === "Enter") { e.preventDefault(); return next(); }
      if (!z.answered && !typing && e.key === "Enter" && Q[z.items[z.i].id].k === "order") { e.preventDefault(); return answerOrder(); }
      if (!z.answered && !typing && e.key === "Backspace" && Q[z.items[z.i].id].k === "order") { e.preventDefault(); z.items[z.i].picked.pop(); return render(); }
      if (!z.answered && !typing && Q[z.items[z.i].id].k === "mc" && /^[1-4]$/.test(e.key)) {
        const oi = z.items[z.i].order[Number(e.key) - 1];
        if (oi != null) answerMc(oi);
      }
    }
    if (S.view === "cards" && S.deck && S.deck.i < S.deck.cards.length && !typing) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); S.deck.flipped = !S.deck.flipped; render(); }
      else if (S.deck.flipped && e.key === "1") rateCard(false);
      else if (S.deck.flipped && e.key === "2") rateCard(true);
    }
  });

  // ---------- home-screen app: offline cache + "New version available" banner ----------
  if (!IN_CLAUDE && "serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("./sw.js").then((reg) => {
      const banner = document.getElementById("update");
      const show = (worker) => {
        if (!banner) return;
        banner.hidden = false;
        document.getElementById("updateBtn").onclick = () => worker.postMessage("skipWaiting");
      };
      if (reg.waiting && navigator.serviceWorker.controller) show(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const nw = reg.installing;
        nw.addEventListener("statechange", () => { if (nw.state === "installed" && navigator.serviceWorker.controller) show(nw); });
      });
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
    }).catch(() => {});
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (!refreshing) { refreshing = true; location.reload(); } });
  }

  render();
  connect();
})();
