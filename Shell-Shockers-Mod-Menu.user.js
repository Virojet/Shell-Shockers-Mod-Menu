// ==UserScript==
// @name         Shell Shockers Mod Menu
// @namespace    https://github.com/Virojet
// @version      1.10.0
// @description  One menu for your Shell Shockers mods. Add any userscript, switch themes and turn mods on or off without reloading.
// @author       Virojet
// @icon         data:image/png;base64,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
// @license      MIT
// @homepageURL  https://github.com/Virojet/Shell-Shockers-Mod-Menu
// @supportURL   https://github.com/Virojet/Shell-Shockers-Mod-Menu/issues
// @downloadURL  https://raw.githubusercontent.com/Virojet/Shell-Shockers-Mod-Menu/main/Shell-Shockers-Mod-Menu.user.js
// @updateURL    https://raw.githubusercontent.com/Virojet/Shell-Shockers-Mod-Menu/main/Shell-Shockers-Mod-Menu.user.js
// @match        *://*.shellshock.io/*
// @match        *://*.algebra.best/*
// @match        *://*.algebra.vip/*
// @match        *://*.biologyclass.club/*
// @match        *://*.deadlyegg.com/*
// @match        *://*.deathegg.world/*
// @match        *://*.eggboy.club/*
// @match        *://*.eggboy.xyz/*
// @match        *://*.eggcombat.com/*
// @match        *://*.egg.dance/*
// @match        *://*.eggfacts.fun/*
// @match        *://*.egghead.institute/*
// @match        *://*.eggisthenewblack.com/*
// @match        *://*.eggsarecool.com/*
// @match        *://*.geometry.best/*
// @match        *://*.geometry.monster/*
// @match        *://*.geometry.pw/*
// @match        *://*.geometry.report/*
// @match        *://*.hardboiled.life/*
// @match        *://*.hardshell.life/*
// @match        *://*.humanorganising.org/*
// @match        *://*.mathactivity.xyz/*
// @match        *://*.mathactivity.club/*
// @match        *://*.mathdrills.info/*
// @match        *://*.mathdrills.life/*
// @match        *://*.mathfun.rocks/*
// @match        *://*.mathgames.world/*
// @match        *://*.math.international/*
// @match        *://*.mathlete.fun/*
// @match        *://*.mathlete.pro/*
// @match        *://*.overeasy.club/*
// @match        *://*.risenegg.com/*
// @match        *://*.scrambled.tech/*
// @match        *://*.scrambled.today/*
// @match        *://*.scrambled.us/*
// @match        *://*.scrambled.world/*
// @match        *://*.shellshockers.club/*
// @match        *://*.shellshockers.life/*
// @match        *://*.shellshockers.site/*
// @match        *://*.shellshockers.us/*
// @match        *://*.shellshockers.world/*
// @match        *://*.shellshockers.xyz/*
// @match        *://*.shellsocks.com/*
// @match        *://*.softboiled.club/*
// @match        *://*.urbanegger.com/*
// @match        *://*.violentegg.club/*
// @match        *://*.violentegg.fun/*
// @match        *://*.yolk.best/*
// @match        *://*.yolk.life/*
// @match        *://*.yolk.rocks/*
// @match        *://*.yolk.tech/*
// @match        *://*.yolk.quest/*
// @match        *://*.yolk.today/*
// @match        *://*.zygote.cafe/*
// @match        *://*.shellshockers.best/*
// @match        *://*.eggboy.me/*
// @match        *://*.algebra.monster/*
// @match        *://*.combateggs.com/*
// @match        *://*.deathegg.life/*
// @match        *://*.eggbattle.com/*
// @match        *://*.egggames.best/*
// @match        *://*.eggshock.com/*
// @match        *://*.eggshock.me/*
// @match        *://*.eggshock.net/*
// @match        *://*.eggshooter.best/*
// @match        *://*.eggshooter.com/*
// @match        *://*.eggwarfare.com/*
// @match        *://*.eggwars.io/*
// @match        *://*.scrambled.best/*
// @match        *://*.shellgame.me/*
// @match        *://*.shellplay.live/*
// @match        *://*.shellshock.guru/*
// @match        *://*.shellshockers.ca/*
// @match        *://*.shellshockers.today/*
// @match        *://*.shellshockers.website/*
// @match        *://*.shellshockers.wiki/*
// @match        *://*.yolk.monster/*
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==

/* Mod Menu: one place to switch themes and turn mods on or off, live.

   Any userscript can be added to the menu: a link to its .user.js, its code, or the file. Tampermonkey can't turn
   one script off from another, so the menu runs the scripts added to it. While a script runs, the menu keeps track
   of what it does: what it adds to or changes on the page, its listeners, timers and observers, and the globals
   and built-in functions it replaces. Turning it off stops all of that and puts the page back; turning it on runs
   it again from the start. GM_* functions are there for them (values, styles, menu commands, and the downloads a
   site allows). What can't be undone live, like changes a script made to the game while the page loaded, is
   said on its card with a Reload button.

   Export saves all of it in one file to give someone else: the scripts the menu runs, with their code, and a link to
   install each mod Tampermonkey runs. Add script takes that file back and lists what's in it before adding anything.

   Mods it knows when Tampermonkey runs them: the Cherry Blossom, Blossom V4 and Fuji Dusk themes, and from Greasy Fork the
   NSC Clan, CatRolution's, ThatOneGuySS', Gaming and Ice themes (switched by turning their stylesheets off and hiding
   what they add), and Better HUD (listed, with a shortcut to its MODS tab; its game patches load with the page, so it
   can't be switched off live).

   A script can also add itself, with its own on/off code. Run your mod as usual, then:
     (window.ssModMenuQueue = window.ssModMenuQueue || []).push({
       id: "my-mod", name: "My Mod", description: "What it does.",
       group: "mod",                // or "theme": only one theme is on at a time
       enable() { ... }, disable() { ... },   // must work again and again, without a reload
     });
   The queue works whichever script Tampermonkey runs first. If the saved choice is "off", the menu calls
   disable() right away, before the first paint. Optional: version, defaultOn (false = starts off),
   active (false = not applied yet), openSettings() (adds a Settings button), alwaysOn (listed, no switch),
   url (its .user.js link: Export puts it in the file, so whoever imports it can install it).
   window.ssModMenu has register, setEnabled, isEnabled, setTheme, list, addScript, editScript, removeScript, open and close;
   it fires "ssmodmenu:change" on window with { id, enabled } after each change. */
(() => {
  "use strict";
  if (window.ssModMenu) return;

  const VERSION = "1.10.0";
  // Saved before anything can wrap it: the menu's own record of page changes uses it.
  const NativeMO = window.MutationObserver;
  const STORE = "ssmm.v1";
  const DEFAULT_KEY = "Backquote";
  const byId = id => document.getElementById(id);
  // The game's own UI sounds, used the way the game uses them: a button clicks, a switch or theme changes, the Add view
  // toggles like a tab, the menu opens and closes like a popup, an added script confirms, and a removal or a refusal
  // resets. One asked for before the game has loaded it logs an error, so it's skipped.
  // After a tab switch, an audio-device change or a phone call the browser suspends (or "interrupts") the game's
  // AudioContext, and a clip started then is lost. So the context is woken first and the sound plays once it runs,
  // unless that took more than 400 ms (it would arrive late, out of step with the click) or a newer sound was asked
  // for meanwhile (only the latest one plays, so they never stack).
  let soundGen = 0;
  const sound = name => {
    try {
      const b = window.BAWK;
      if (!b?.sounds?.[name] || typeof b.play !== "function") return;
      const gen = ++soundGen;
      const ctx = b.audioCtx;
      if (ctx && (ctx.state === "suspended" || ctx.state === "interrupted")) {
        const at = performance.now();
        const waits = [];
        try { if (typeof b.resume === "function") waits.push(b.resume()); } catch { /* the context's own resume still runs */ }
        try { if (typeof ctx.resume === "function") waits.push(ctx.resume()); } catch { /* nothing more to try */ }
        Promise.all(waits.map(p => Promise.resolve(p).catch(() => {}))).then(() => {
          if (gen !== soundGen || ctx.state !== "running" || performance.now() - at > 400) return;
          try { b.play(name); } catch { /* not ready */ }
        });
        return;
      }
      b.play(name);
    } catch { /* not ready yet */ }
  };

  /* ---- document.head.innerHTML += ---- */
  // Several themes made from the community's theme template add their stylesheet with
  // document.head.innerHTML += "<style>…</style>". That parses all of <head> again: every stylesheet already there,
  // Better HUD's and other mods' included, is replaced by a copy its mod no longer holds, so the mod's later changes
  // to it (a setting, a theme switch) stop showing, and the menu can't switch the theme off cleanly. When the new
  // markup is the old markup with more after it, only the addition goes in, and what was there stays as it was.
  // Applies to <head> and <body>, whoever's code does it, whether the menu or Tampermonkey runs it.
  (() => {
    const d = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
    if (!d?.set || !d.get || !d.configurable) return;
    const { get, set } = d, add = Element.prototype.insertAdjacentHTML;
    const appendOnly = function innerHTML(v) {
      if ((this === document.head || this === document.body) && typeof v === "string" && this.firstChild) {
        const now = get.call(this);
        if (v.length > now.length && v.startsWith(now)) return add.call(this, "beforeend", v.slice(now.length));
      }
      return set.call(this, v);
    };
    Object.defineProperty(appendOnly, "name", { value: "set innerHTML" });
    Object.defineProperty(Element.prototype, "innerHTML", { ...d, set: appendOnly });
  })();

  /* ---- Saved choices ---- */
  let state;
  try { state = JSON.parse(localStorage.getItem(STORE)); } catch { /* storage blocked: choices last this visit */ }
  if (!state || typeof state !== "object" || Array.isArray(state)) state = {};
  if (!state.on || typeof state.on !== "object") state.on = {};
  if (typeof state.key !== "string" || !state.key) state.key = DEFAULT_KEY;
  // A theme that wasn't here on the last visit was just installed, so it takes over. On the very first visit
  // the first theme found is used.
  const firstRun = !Array.isArray(state.seen);
  const seenBefore = new Set(firstRun ? [] : state.seen);
  if (firstRun) state.seen = [];
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { /* this visit only */ } };

  /* ---- Registry ---- */
  const mods = new Map();
  const ID_RE = /^[a-z0-9][a-z0-9._-]{0,47}$/i;
  // The order the Mods list is in, as the user dragged it: ids, first to last. A mod not in it goes after the rest, in
  // the order it was found. Ids of mods that aren't here this visit keep their place for when they're back.
  const ORDER_MAX = 200;
  state.order = Array.isArray(state.order) ? [...new Set(state.order.filter(id => typeof id === "string" && ID_RE.test(id)))].slice(0, ORDER_MAX) : [];
  // A link to a .user.js file: the kind a script manager offers to install when it's opened.
  const installLink = u => typeof u === "string" && /^https:\/\/[^\s/?#]+\/\S*\.user\.js(?:[?#]\S*)?$/i.test(u) ? u : "";
  const SCRIPT = Symbol("script");
  const emit = (type, detail) => window.dispatchEvent(new CustomEvent("ssmodmenu:" + type, { detail }));
  // The same theme twice: added to the menu, and run by Tampermonkey too. Tampermonkey's copy starts with the page
  // whatever the menu says, and a theme that finds itself already on the page doesn't start again, so the menu's copy
  // would switch on to nothing. The two share one card, the menu's: picking it uses the copy Tampermonkey runs, and
  // the menu's copy stays off.
  const sameName = n => shortName(String(n)).replace(/\([^)]*\)/g, "").replace(/\btheme\b/gi, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const twinOf = m => {
    if (m?.group !== "theme" || !m.script) return null;
    const n = sameName(m.script.name);
    for (const t of mods.values()) if (t.group === "theme" && !t.script && sameName(t.name) === n) return t;
    return null;
  };
  const carrierOf = t => {
    if (t?.group !== "theme" || t.script) return null;
    for (const m of mods.values()) if (twinOf(m) === t) return m;
    return null;
  };
  const cardOf = m => carrierOf(m) || m;
  const picked = m => {
    if (m.script && twinOf(m)) return false;
    const c = carrierOf(m);
    return state.theme === m.id || (!!c && state.theme === c.id);
  };
  const wanted = m => m.alwaysOn || (m.group === "theme" ? picked(m) : (state.on[m.id] ?? m.def.defaultOn !== false));
  const activeTheme = () => [...mods.values()].find(m => m.group === "theme" && m.active);

  function apply(m, on) {
    if (m.alwaysOn || m.active === on) return;
    try {
      (on ? m.def.enable : m.def.disable).call(m.def);
      m.active = on;
      m.error = "";
      emit("change", { id: m.id, enabled: on });
    } catch (err) {
      m.error = `Couldn't turn it ${on ? "on" : "off"}: ${(err && err.message) || err}`;
      console.warn("[Mod Menu]", m.name, err);
      // The saved choice follows what actually happened, so a broken mod isn't retried on every change.
      if (m.group !== "theme") state.on[m.id] = m.active;
      else if (on && (state.theme === m.id || state.theme === carrierOf(m)?.id)) state.theme = "none";
      save();
    }
  }
  // Everything that should be off goes off first, so two themes never stack.
  function sync() {
    within(MENU, () => {
      const list = [...mods.values()];
      for (const m of list) if (!wanted(m)) apply(m, false);
      for (const m of list) if (wanted(m)) apply(m, true);
      paint();
    }, null, []);
  }

  function register(def) {
    // A script the menu runs that adds itself joins its own card: its disable() runs before the rest is undone.
    const run = def && typeof def === "object" && !def[SCRIPT] ? callerRun(true, register) : null;
    if (run) return adopt(run, def);
    const ok = def && typeof def === "object" && ID_RE.test(String(def.id)) &&
      (def.alwaysOn || (typeof def.enable === "function" && typeof def.disable === "function"));
    if (!ok) {
      console.warn("[Mod Menu] A mod needs an id plus enable() and disable().", def);
      return null;
    }
    const id = String(def.id);
    if (mods.has(id)) return handle(id);
    const m = {
      id, def,
      name: String(def.name || id).slice(0, 60),
      description: String(def.description || "").slice(0, 220),
      version: def.version == null ? "" : String(def.version).slice(0, 20),
      group: def.group === "theme" ? "theme" : "mod",
      alwaysOn: !!def.alwaysOn,
      active: def.alwaysOn || def.active !== false,
      url: installLink(def.url),
      error: "",
      // Scripts the menu runs: the saved script, its run while it's on, and what its card says about it.
      script: def[SCRIPT] || null, run: null, warn: "", note: "", reload: false,
    };
    mods.set(id, m);
    // Saved only when something changed: every mod registers on every page load.
    let dirty = false;
    if (m.group === "theme" && (state.theme == null || (!firstRun && !seenBefore.has(id)))) { state.theme = id; dirty = true; }
    if (!state.seen.includes(id)) { state.seen.push(id); dirty = true; }
    if (dirty) save();
    sync();
    emit("register", { id });
    return handle(id);
  }
  const handle = id => ({ id, isEnabled: () => isEnabled(id), setEnabled: on => setEnabled(id, on), unregister: () => unregister(id) });
  function unregister(id) {
    if (!mods.delete(id)) return false;
    paint();
    return true;
  }
  function isEnabled(id) {
    const m = mods.get(id);
    return !!m && (m.active || !!twinOf(m)?.active);
  }
  function setEnabled(id, on) {
    const m = mods.get(id);
    if (!m || m.alwaysOn) return false;
    if (m.group === "theme") {
      if (on) state.theme = id;
      else if (state.theme === id) state.theme = "none";
    } else state.on[id] = !!on;
    save();
    sync();
    return !m.error;
  }
  function setTheme(id) {
    if (id === "none" || id == null) {
      state.theme = "none";
      save();
      sync();
      return true;
    }
    return mods.get(id)?.group === "theme" && setEnabled(id, true);
  }

  /* ---- Scripts the menu runs ---- */
  // Saved apart from the choices above: the list, then each script's code, the files it @requires, its
  // @resources and its GM values under keys of their own. Code is read synchronously at start-up, so a script set
  // to run at document-start still runs before the game. What doesn't fit goes to IndexedDB (below).
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => localStorage.setItem(k, v), // throws when storage is full
    del: k => { try { localStorage.removeItem(k); } catch { /* blocked */ } },
  };
  const LIST = "ssmm.scripts";
  const codeKey = k => "ssmm.code." + k, libKey = k => "ssmm.lib." + k, resKey = k => "ssmm.res." + k, valKey = k => "ssmm.val." + k;
  // The files scripts @require are kept once each, whichever scripts use them, under their SHA-256 (s.req lists them, in
  // order). Scripts built on the same template bring the same few hundred KB of libraries, and a copy for each one used
  // to fill the menu's share of localStorage, so the later ones started from IndexedDB, too late for the game.
  // A script saved before 1.8.0 has no s.req and keeps its own copy under libKey until it's saved again.
  const reqKey = h => "ssmm.req." + h, PART_RE = /^[0-9a-f]{32}$/;
  let scripts = [];
  try {
    const a = JSON.parse(store.get(LIST));
    if (Array.isArray(a)) scripts = a.filter(s => s && typeof s.key === "string" && typeof s.name === "string" && (s.req == null || (Array.isArray(s.req) && s.req.every(h => PART_RE.test(h)))));
  } catch { /* nothing saved yet */ }
  const saveScripts = () => store.set(LIST, JSON.stringify(scripts));

  // No limit on how many scripts the menu holds. localStorage has room for a few MB per site, shared with the game,
  // so the big parts of a script (its code, the files it @requires, its @resources) only go there while the menu's
  // share stays under ROOM characters, scripts that start with the page first. The rest is kept in IndexedDB, which
  // grows with the free disk space, and is read back as the page starts: a script kept there starts as soon as that's
  // done, a moment later. SHELVED lists which parts are there.
  const SHELVED = "ssmm.idb", ROOM = 2e6, IDB = window.indexedDB;
  let shelved = new Set();
  try {
    const a = JSON.parse(store.get(SHELVED));
    if (Array.isArray(a)) shelved = new Set(a.filter(k => typeof k === "string"));
  } catch { /* nothing kept there */ }
  let shelf = shelved.size ? null : new Map(), db = null; // shelf: what IndexedDB holds, once read
  const openDb = () => db || (db = new Promise((ok, no) => {
    const r = IDB.open("ssmm", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("files");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
    r.onblocked = () => no(new Error("IndexedDB is blocked"));
  }).catch(err => { db = null; throw err; }));
  // One transaction for the requests fn makes; their results once it has completed.
  const idb = async (fn, mode = "readwrite") => {
    const tx = (await openDb()).transaction("files", mode), reqs = [].concat(fn(tx.objectStore("files")));
    await new Promise((ok, no) => { tx.oncomplete = ok; tx.onerror = tx.onabort = () => no(tx.error || new Error("IndexedDB failed")); });
    return reqs.length > 1 ? reqs.map(r => r.result) : reqs[0].result;
  };
  const shelfRead = shelf ? Promise.resolve() : (async () => {
    try {
      const [keys, vals] = await idb(os => [os.getAllKeys(), os.getAll()], "readonly");
      shelf = new Map(keys.map((k, i) => [k, vals[i]]));
    } catch (err) {
      shelf = new Map();
      console.warn("[Mod Menu] Couldn't read the scripts kept in IndexedDB:", err);
    }
  })();
  const lsSize = skip => {
    let n = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k !== skip && k.startsWith("ssmm.")) n += k.length + (localStorage.getItem(k) || "").length;
      }
    } catch { /* blocked */ }
    return n;
  };
  const files = {
    // undefined: kept in IndexedDB, not read back yet.
    get: k => shelved.has(k) ? (shelf ? shelf.get(k) ?? null : undefined) : store.get(k),
    ready: s => !!shelf || (![codeKey, libKey, resKey].some(f => shelved.has(f(s.key))) && !(s.req || []).some(h => shelved.has(reqKey(h)))),
    // Save all of a script's parts together. IndexedDB changes share one transaction, and localStorage changes
    // have an undo copy until it commits, so a refused write cannot leave half of an edit saved.
    // parts: the @require files it lists (s.req), each { id, text }, text only for one that may not be saved yet.
    // Shared files no script in list uses any more are deleted in the same write.
    async write(key, code, parts, res, early, list) {
      await shelfRead;
      let conn = null;
      try { conn = await openDb(); } catch { /* small scripts can still use localStorage */ }
      const next = new Set(shelved), cache = new Map(shelf), undo = new Map();
      let tx = null, done;
      const disk = () => {
        if (!tx) {
          if (!conn) throw new Error("IndexedDB is unavailable");
          tx = conn.transaction("files", "readwrite");
          done = new Promise((ok, no) => { tx.oncomplete = ok; tx.onerror = tx.onabort = () => no(tx.error || new Error("IndexedDB failed")); });
          done.catch(() => { /* handled with the localStorage rollback below */ });
        }
        return tx.objectStore("files");
      };
      const set = (k, v) => {
        const before = store.get(k);
        store.set(k, v);
        if (!undo.has(k)) undo.set(k, before);
      };
      const del = k => {
        if (!undo.has(k)) undo.set(k, store.get(k));
        store.del(k);
      };
      const shelve = (k, v) => {
        disk().put(v, k);
        next.add(k);
        cache.set(k, v);
        del(k);
      };
      const unshelve = k => {
        if (!next.has(k)) return;
        disk().delete(k);
        next.delete(k);
        cache.delete(k);
      };
      // Later-starting scripts move out first when document-start scripts or the saved lists need room. A shared file
      // counts as later-starting only when no document-start script uses it.
      const late = skip => {
        const others = list.filter(s => s.key !== skip), first = new Set(others.filter(s => s.runAt === "document-start").flatMap(s => s.req || []));
        if (skip != null && early) for (const p of parts || []) first.add(p.id);
        return new Set(others.filter(s => s.runAt !== "document-start").flatMap(s => [codeKey, libKey, resKey].map(f => f(s.key)).concat((s.req || []).filter(h => !first.has(h)).map(reqKey))));
      };
      const biggest = only => {
        let big = "", n = -1;
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i), l = /^ssmm\.(code|lib|res|req)\./.test(k) && !next.has(k) && (!only || only.has(k)) ? (store.get(k) || "").length : -1;
          if (l > n) [big, n] = [k, l];
        }
        if (!big) return false;
        shelve(big, store.get(big));
        return true;
      };
      const place = (k, v) => {
        const fits = () => lsSize(k) + k.length + v.length <= ROOM;
        if (early) while (!fits() && biggest(late(key))) { /* move another later-starting part */ }
        let local = false;
        if (fits()) { try { set(k, v); local = true; } catch { /* full: use IndexedDB */ } }
        if (local) unshelve(k);
        else shelve(k, v);
      };
      try {
        // Its own copy from before 1.8.0 goes: the shared files replace it.
        del(libKey(key));
        unshelve(libKey(key));
        for (const [k, v] of [[codeKey(key), code], [resKey(key), res]]) {
          if (v == null) { del(k); unshelve(k); continue; }
          place(k, v);
        }
        for (const p of parts || []) {
          const k = reqKey(p.id);
          if (store.get(k) != null || next.has(k)) continue; // kept already, for this script or another
          if (typeof p.text !== "string") throw new Error("a file it needs is missing");
          place(k, p.text);
        }
        const used = new Set(list.flatMap(s => s.req || []).map(reqKey)), unused = [];
        for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith("ssmm.req.") && !used.has(k)) unused.push(k); }
        for (const k of unused) del(k);
        for (const k of [...next]) if (k.startsWith("ssmm.req.") && !used.has(k)) unshelve(k);
        for (;;) {
          try {
            set(SHELVED, JSON.stringify([...next]));
            set(LIST, JSON.stringify(list));
            break;
          } catch (err) {
            if (!biggest(late()) && !biggest()) throw err;
          }
        }
        await done;
        shelved = next;
        shelf = cache;
      } catch (err) {
        try { tx?.abort(); } catch { /* already finished */ }
        if (done) await done.catch(() => { /* aborted */ });
        const changed = [...undo].filter(([k, v]) => store.get(k) !== v);
        // Free the new values first so the previous values fit even when localStorage is full.
        for (const [k] of changed) store.del(k);
        for (const [k, v] of changed) if (v != null) store.set(k, v);
        throw err;
      }
    },
  };
  // The @require files a script runs with, in order: the shared copies, or its own from before 1.8.0. null when one
  // of the shared ones is gone.
  const libOf = s => {
    if (!Array.isArray(s.req)) return files.get(libKey(s.key)) || "";
    let text = "";
    for (const h of s.req) {
      const t = files.get(reqKey(h));
      if (typeof t !== "string") return null;
      text += t;
    }
    return text;
  };
  // A shared file's name: the first half of its SHA-256, so one script can't pass its own code off as another's file.
  // Without crypto.subtle (a page that isn't https) every file gets a name of its own and nothing is shared.
  const hex = bytes => [...bytes].map(b => b.toString(16).padStart(2, "0")).join("");
  const partOf = async text => {
    let id;
    try { id = hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)))).slice(0, 32); }
    catch { id = hex(crypto.getRandomValues(new Uint8Array(16))); }
    return { id, text };
  };
  // Saves and removals cannot overtake one another while IndexedDB is committing.
  let writes = Promise.resolve(), removal = 0;
  const removedAt = new Map();
  const changeScripts = fn => {
    const result = writes.then(fn);
    writes = result.catch(() => { /* the next change may still succeed */ });
    return result;
  };

  // The ==UserScript== block. Translated lines (@name:fr) are skipped.
  function parseMeta(code) {
    const meta = { name: "", namespace: "", version: "", description: "", author: "", icon: "", icon64: "", "run-at": "", match: [], include: [], exclude: [], "exclude-match": [], require: [], resource: [], grant: [] };
    const block = /\/\/[ \t]*==UserScript==[\s\S]*?\/\/[ \t]*==\/UserScript==/.exec(code);
    if (!block) return { meta, block: "" };
    for (const line of block[0].split(/\r?\n/)) {
      const m = /^\s*\/\/\s*@([\w-]+)(:\S+)?(?:\s+(.*?))?\s*$/.exec(line);
      if (!m || m[2] || !(m[1] in meta)) continue;
      const v = m[3] || "";
      if (Array.isArray(meta[m[1]])) { if (v) meta[m[1]].push(v); } else if (!meta[m[1]]) meta[m[1]] = v;
    }
    return { meta, block: block[0] };
  }
  const globRe = g => new RegExp("^" + g.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$", "i");
  function matchPattern(p, u) {
    if (p === "<all_urls>") return true;
    const m = /^(\*|[a-z-]+):\/\/(\*|\*\.[^/]+|[^/*]*)(\/.*)?$/i.exec(p);
    if (!m) return false;
    const [, scheme, host, path = "/*"] = m;
    if (scheme === "*" ? !/^https?:$/.test(u.protocol) : u.protocol !== scheme.toLowerCase() + ":") return false;
    const h = host.toLowerCase();
    if (h !== "*" && (h.startsWith("*.") ? !(u.hostname === h.slice(2) || u.hostname.endsWith(h.slice(1))) : u.hostname !== h)) return false;
    return globRe(path).test(u.pathname + u.search);
  }
  function includeRule(p, u) {
    const re = /^\/(.+)\/([a-z]*)$/i.exec(p);
    if (re) { try { return new RegExp(re[1], re[2]).test(u.href); } catch { return false; } }
    return globRe(p).test(u.href);
  }
  function runsHere(s) {
    const u = new URL(location.href);
    if ((s.exclude || []).some(p => includeRule(p, u)) || (s.excludeMatch || []).some(p => matchPattern(p, u))) return false;
    if (!s.match?.length && !s.include?.length) return true;
    return (s.match || []).some(p => matchPattern(p, u)) || (s.include || []).some(p => includeRule(p, u));
  }
  const hash = str => {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(36);
  };
  const slug = n => (n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "script").slice(0, 40);
  const shortName = n => n.replace(/^\s*shell[\s-]*shockers?\b\s*[-–—:|]?\s*/i, "").trim() || n;
  const fileName = u => { try { return decodeURIComponent(new URL(u).pathname.split("/").pop()) || u; } catch { return u; } };

  /* Who is running. Each script's code is compiled with its own source name (mm-script:/<run>/...), so the
     browser's stack says which script made a call, even after an await. The menu's own wrappers on top of the
     stack are skipped, and the code under them decides:
     - a page change belongs to the script whose code made it;
     - a listener, timer or observer belongs to a script only when nothing under the script's code is the page's
       or another script's. When a script wraps a game function and the game calls it, what the game sets up
       through the wrapper stays the game's, so turning the script off never stops the game's own loop. */
  const live = new Set();     // runs that are on
  const runs = new Map();     // run number → run, while it's on
  const MENU = { on: false }; // the menu's own code is running: nothing it does belongs to a script
  let current = null;         // the run whose code is running right now (null: the page's)
  let nextRun = 1;
  const RUN_URL = /^mm-script:\/(\d+)\//;
  // How many frames under the wrapper a look reads. The wrapper's own frames are left out of the count (see stack()),
  // so 8 covers the page's calls and a script's own callbacks at once; the long look is for deep script stacks.
  const PEEK = 8, DEPTH = 60;
  const v8 = typeof Error.captureStackTrace === "function";
  // The game's code is a script the page adds as text, which has no name: its frames give "" where the browser's
  // built-ins (forEach, map...) give null. Those frames are the page's; built-ins are skipped.
  const frameName = f => {
    const n = f.getScriptNameOrSourceURL?.();
    if (n) return n;
    if (n === "") return "inline";
    return f.getFileName?.() || (f.isEval?.() ? "eval" : "");
  };
  const textNames = text => String(text || "").split("\n").map(l => (/@(.+?)(?::\d+)*$/.exec(l)?.[1] || "").replace(/ line \d+ > .*$/, ""));
  // from: the wrapper that is asking. The browser leaves it and everything above it out of the stack, so the look
  // starts at the code that called the wrapper and the frames it reads are all ones that can decide.
  function stack(depth, prepare, from) {
    const keep = Error.prepareStackTrace, limit = Error.stackTraceLimit;
    try {
      Error.prepareStackTrace = prepare;
      Error.stackTraceLimit = depth;
      if (!from) return new Error().stack;
      const o = {};
      Error.captureStackTrace(o, from);
      return o.stack;
    } finally {
      Error.prepareStackTrace = keep;
      Error.stackTraceLimit = limit;
    }
  }
  const selfFile = (v8 && stack(1, (_, frames) => frameName(frames[0]))) || textNames(new Error().stack)[0] || "";
  const runOf = n => { const m = RUN_URL.exec(n); return m ? runs.get(+m[1]) || null : null; };
  const same = n => n;
  const PAGE = { page: true }; // the call came straight from the page's own code (no script's code above it)
  // frames: the stack, top first, and name(frame) its source name. Each name is read only when it's needed, since
  // most calls are settled by the first few. Returns a run, PAGE (the page's own code made the call, or no script's
  // code is anywhere on the stack), null (the page's: a script's code with the page's above or under it), or
  // undefined when the stack was cut off before it could tell.
  function ownerOf(frames, name, strict, cut) {
    let run = null;
    for (const f of frames) {
      const n = name(f);
      if (!n) continue;
      if (n === selfFile) {
        if (run) return run; // the menu called the script: what follows is the script's own call
        continue;            // the menu's wrappers
      }
      const r = runOf(n);
      if (!r) return run ? null : PAGE;
      if (run && r !== run) return null;
      if (!strict) return r;
      run = r;
    }
    return cut ? undefined : run || PAGE;
  }
  // One reader per kind of look, made once: this runs on every call a wrapped function gets while a script is on.
  const readers = [false, true].map(strict => [PEEK, DEPTH].map(depth => (_, frames) => ownerOf(frames, frameName, strict, frames.length >= depth)));
  // Who made the call to the wrapper `from`: a run, PAGE or null.
  function lookup(strict, from) {
    if (!live.size || current === MENU) return null;
    if (!v8) return ownerOf(textNames(new Error().stack), same, strict, false) || null;
    // A short look settles almost every call (the game's own calls at once); the long one is rarely needed.
    const look = readers[+strict], r = stack(PEEK, look[0], from);
    return (r !== undefined ? r : stack(DEPTH, look[1], from)) || null;
  }
  function callerRun(strict, from) {
    const r = lookup(strict, from);
    return r === PAGE ? null : r;
  }

  // Page changes are recorded only while a script's code runs (and whatever it calls), and handed to the run whose
  // code made them: the records are taken when its code starts and when it ends. Outside those spans nothing is
  // recorded, so the game's own frequent updates cost nothing extra.
  const journal = new NativeMO(() => { /* nothing is delivered: every span takes its own records */ });
  const JOURNAL = { childList: true, subtree: true, attributes: true, attributeOldValue: true, characterData: true, characterDataOldValue: true };
  let journalOn = false;
  function take(run) {
    if (!journalOn) return;
    const recs = journal.takeRecords();
    if (run && run.on && recs.length) run.note(recs);
  }
  // Runs fn as `run`: a script's run, the menu (MENU) or the page (null).
  function within(run, fn, self, args) {
    const prev = current;
    if (prev === run) return Reflect.apply(fn, self, args);
    take(prev);
    current = run;
    // The outermost span of a script's code turns the journal on, and off again when it ends.
    const outer = !journalOn && run && run !== MENU && run.on;
    if (outer) { journal.observe(document, JOURNAL); journalOn = true; }
    try {
      return Reflect.apply(fn, self, args);
    } finally {
      take(run);
      current = prev;
      if (outer) { journal.disconnect(); journalOn = false; }
      if (run && run !== MENU) wake();
    }
  }
  // Right after a script's code runs, the promise callbacks it started may run (the rest of an async function
  // after an await). For those few microtasks, every page change is checked for its owner; at other times only
  // nodes going on or off the page are, which keeps the game's own frequent updates cheap.
  const microtask = queueMicrotask.bind(window);
  let awake = 0;
  const settle = () => { if (awake && --awake) microtask(settle); };
  function wake() {
    if (!awake) microtask(settle);
    awake = 24;
  }
  const isMenuNode = n => n === host || n === launcher || n === pageCss;

  const KEEP = 3000; // a script that keeps removing what the game keeps adding: the oldest notes go
  const trim = map => { if (map.size > KEEP) for (const k of map.keys()) { map.delete(k); if (map.size <= KEEP * 0.8) break; } };
  const nat = {}; // the browser's own functions, saved before they're wrapped
  const wrappers = new WeakMap(); // a script's listener → its wrapped copies
  let scratch = null;
  function styleMap(text) {
    scratch ||= document.createElement("div");
    scratch.setAttribute("style", text || "");
    const map = new Map(), st = scratch.style;
    for (let i = 0; i < st.length; i++) map.set(st[i], [st.getPropertyValue(st[i]), st.getPropertyPriority(st[i])]);
    return map;
  }
  // Puts back an attribute or text the script changed, unless someone else changed it since. Classes and inline
  // styles go back one by one, so the game's own later changes to them stay.
  function restore(t, e) {
    if (e.name == null) { if (t.data === e.now) t.data = e.old ?? ""; return; }
    const now = e.ns ? t.getAttributeNS(e.ns, e.name) : t.getAttribute(e.name);
    if (now === e.old) return;
    // An attribute that wasn't there before goes away again once nothing is left in it.
    const tidy = () => { if (e.old == null && !(t.getAttribute(e.name) || "").trim()) t.removeAttribute(e.name); };
    if (!e.ns && e.name === "class" && now != null) {
      const was = new Set((e.old || "").split(/\s+/).filter(Boolean)), set = new Set((e.now || "").split(/\s+/).filter(Boolean));
      for (const c of set) if (!was.has(c)) t.classList.remove(c);
      for (const c of was) if (!set.has(c)) t.classList.add(c);
      return tidy();
    }
    if (!e.ns && e.name === "style" && now != null && t.style) {
      const was = styleMap(e.old), set = styleMap(e.now);
      for (const p of new Set([...was.keys(), ...set.keys()])) {
        const a = was.get(p), b = set.get(p);
        if (a && b && a[0] === b[0] && a[1] === b[1]) continue;
        if (t.style.getPropertyValue(p) !== (b ? b[0] : "")) continue;
        if (a) t.style.setProperty(p, a[0], a[1]); else t.style.removeProperty(p);
      }
      return tidy();
    }
    if (now !== e.now) return;
    if (e.old == null) e.ns ? t.removeAttributeNS(e.ns, e.name) : t.removeAttribute(e.name);
    else e.ns ? t.setAttributeNS(e.ns, e.name, e.old) : t.setAttribute(e.name, e.old);
  }

  // Globals and built-ins a script replaces at start-up are found by comparing these objects before and after it.
  function watchedObjects() {
    const W = window, p = name => W[name]?.prototype;
    const list = [W, document, W.navigator, W.performance, W.console, W.Math, W.JSON, W.Reflect, W.Object, Object.prototype, Function.prototype,
      Array.prototype, String.prototype, Number.prototype, p("Promise"), p("Date"), p("Map"), p("Set"), p("EventTarget"), p("Node"), p("Element"),
      p("HTMLElement"), p("Document"), p("HTMLDocument"), p("HTMLCanvasElement"), p("CanvasRenderingContext2D"), p("WebGLRenderingContext"),
      p("WebGL2RenderingContext"), p("XMLHttpRequest"), p("WebSocket"), p("Response"), p("Storage"), p("HTMLScriptElement"), p("HTMLMediaElement"),
      p("BaseAudioContext"), p("AudioNode"), p("Event"), p("KeyboardEvent"), p("MouseEvent"), p("Navigator"), p("History"), p("Performance")];
    return list.filter((o, i) => o && list.indexOf(o) === i);
  }
  const snapshot = () => watchedObjects().map(o => [o, new Map(Reflect.ownKeys(o).map(k => [k, Object.getOwnPropertyDescriptor(o, k)]))]);
  const sameDesc = (a, b) => !!a && !!b && Object.is(a.value, b.value) && a.get === b.get && a.set === b.set &&
    a.writable === b.writable && a.enumerable === b.enumerable && a.configurable === b.configurable;
  function changes(before) {
    const out = [];
    for (const [obj, was] of before) {
      for (const key of Reflect.ownKeys(obj)) {
        const now = Object.getOwnPropertyDescriptor(obj, key), old = was.get(key);
        if (!sameDesc(old, now)) out.push({ obj, key, was: old, now });
      }
      for (const [key, old] of was) if (!Object.prototype.hasOwnProperty.call(obj, key)) out.push({ obj, key, was: old, now: undefined });
    }
    return out;
  }
  // Hooks that change the game as it loads: what they did stays until a reload.
  function hooksTheGame(props) {
    const W = window, deep = new Set([W.XMLHttpRequest?.prototype, W.Response?.prototype, W.HTMLScriptElement?.prototype, W.WebSocket?.prototype, Function.prototype, Object.prototype]);
    return props.some(p => deep.has(p.obj) || (p.obj === W && (/^(fetch|eval|Function|XMLHttpRequest|WebSocket)$/.test(String(p.key)) || (!p.was && p.now && "get" in p.now))));
  }

  // One run of a script, from turning it on to turning it off.
  class Run {
    constructor(m) {
      this.n = nextRun++;
      this.m = m;
      this.on = true;
      this.booting = true;
      this.lateReady = document.readyState !== "loading";
      this.lateLoad = document.readyState === "complete";
      this.listeners = new Set();
      this.timers = new Set();
      this.intervals = new Set();
      this.frames = new Set();
      this.idles = new Set();
      this.observers = new Set();
      this.added = new Set();   // nodes it put on the page
      this.removed = new Map(); // nodes it took off, and where they were
      this.changed = new Map(); // attributes and text it changed: node → key → { old, now }
      this.props = [];
      this.defs = [];           // what it registered with the menu's API
      this.commands = new Map();
      this.watchers = new Map();
      this.hooks = false;
      this.stuck = false;       // something couldn't be put back
      this.gameError = "";      // the first error its code threw from inside the game's own code
      this.startError = "";     // the error it stopped on while starting, if it did
    }
    owns(node) {
      for (let n = node; n; n = n.parentNode || n.host) if (this.added.has(n)) return true;
      return false;
    }
    note(recs) {
      const touched = [];
      for (const r of recs) {
        const t = r.target;
        if (isMenuNode(t)) continue;
        if (r.type === "childList") {
          for (const n of r.removedNodes) {
            if (this.added.delete(n) || this.removed.has(n) || this.owns(t)) continue;
            this.removed.set(n, { parent: t, prev: r.previousSibling, next: r.nextSibling });
          }
          if (!this.owns(t)) for (const n of r.addedNodes) if (!isMenuNode(n)) this.added.add(n);
          continue;
        }
        if (this.owns(t)) continue;
        const key = r.type === "attributes" ? (r.attributeNamespace || "") + "|" + r.attributeName : "#text";
        let map = this.changed.get(t);
        if (!map) this.changed.set(t, map = new Map());
        let e = map.get(key);
        if (!e) map.set(key, e = { name: r.type === "attributes" ? r.attributeName : null, ns: r.attributeNamespace, old: r.oldValue, now: null });
        touched.push([t, e]);
      }
      for (const [t, e] of touched) e.now = e.name == null ? t.data : e.ns ? t.getAttributeNS(e.ns, e.name) : t.getAttribute(e.name);
      // Its nodes the page took away are forgotten now and then.
      if (this.added.size > KEEP) for (const n of this.added) if (!n.isConnected) this.added.delete(n);
      trim(this.removed);
      trim(this.changed);
    }
    stop() {
      if (!this.on) return;
      for (const d of this.defs) {
        if (typeof d.disable === "function") try { within(MENU, d.disable, d, []); } catch (err) { console.warn("[Mod Menu]", this.m.name, err); }
      }
      take(current);
      this.on = false;
      live.delete(this);
      runs.delete(this.n);
      const W = window;
      for (const id of this.timers) nat.clearTimeout.call(W, id);
      for (const id of this.intervals) nat.clearInterval.call(W, id);
      for (const id of this.frames) nat.cancelAnimationFrame.call(W, id);
      for (const id of this.idles) nat.cancelIdleCallback?.call(W, id);
      for (const e of this.listeners) {
        nat.removeEventListener.call(e.target, e.type, e.fn, e.capture);
        const list = wrappers.get(e.listener), i = list ? list.indexOf(e) : -1;
        if (i >= 0) list.splice(i, 1);
      }
      for (const o of this.observers) try { o.disconnect(); } catch { /* already gone */ }
      within(MENU, () => { this.undoPage(); this.undoProps(); }, null, []);
      this.commands.clear();
      this.watchers.clear();
      this.defs = [];
    }
    undoPage() {
      // Its nodes come out; what it took out goes back where it was, newest first.
      for (const n of this.added) if (n.parentNode) nat.removeChild.call(n.parentNode, n);
      for (const [n, at] of [...this.removed].reverse()) {
        if (n.isConnected) continue;
        const ref = at.next?.parentNode === at.parent ? at.next : at.prev?.parentNode === at.parent ? at.prev.nextSibling : null;
        try { nat.insertBefore.call(at.parent, n, ref); } catch { this.stuck = true; }
      }
      for (const [t, map] of this.changed) for (const e of map.values()) try { restore(t, e); } catch { this.stuck = true; }
      this.added.clear();
      this.removed.clear();
      this.changed.clear();
    }
    undoProps() {
      for (const { obj, key, was, now } of this.props.slice().reverse()) {
        const cur = Object.getOwnPropertyDescriptor(obj, key);
        try {
          if (!now) { if (!cur && was) Object.defineProperty(obj, key, was); continue; } // it deleted something
          if (!cur) continue;
          const trap = "get" in now || "set" in now;
          // A function of its own on window, from a script that changed the game's code as it loaded: the changed code
          // calls it by name (scripts built on one widely copied community template do this), so it stays until a reload.
          if (!was && !trap && this.hooks && obj === window && typeof cur.value === "function") { this.stuck = true; continue; }
          if (!was && !trap) { if (!("get" in cur)) delete obj[key]; continue; }   // a global of its own
          if (!sameDesc(cur, now)) { this.stuck = true; continue; }                 // replaced again since
          if (was) { Object.defineProperty(obj, key, was); continue; }
          // A trap it set for something the game adds later: the game's value stays, the trap goes.
          const v = cur.get ? cur.get.call(obj) : undefined;
          delete obj[key];
          if (v !== undefined) { obj[key] = v; this.stuck = true; }
        } catch { this.stuck = true; }
      }
      this.props = [];
    }
  }

  // Wraps the browser functions scripts use to listen, wait, observe and change the page. When no script the
  // menu runs is on, each wrapper just calls through.
  let patched = false;
  function patchPage() {
    if (patched) return;
    patched = true;
    const W = window, ET = EventTarget.prototype;
    const swap = (obj, key, wrap) => {
      const d = obj && Object.getOwnPropertyDescriptor(obj, key);
      if (!d || !d.configurable) return;
      if (typeof d.value === "function") {
        const fn = wrap(d.value);
        Object.defineProperty(fn, "name", { value: key });
        Object.defineProperty(obj, key, { ...d, value: fn });
      } else if (d.set) {
        const set = wrap(d.set);
        Object.defineProperty(set, "name", { value: "set " + key });
        Object.defineProperty(obj, key, { ...d, set });
      }
    };
    Object.assign(nat, {
      removeEventListener: ET.removeEventListener, clearTimeout: W.clearTimeout, clearInterval: W.clearInterval,
      cancelAnimationFrame: W.cancelAnimationFrame, cancelIdleCallback: W.cancelIdleCallback, setTimeout: W.setTimeout,
      removeChild: Node.prototype.removeChild, insertBefore: Node.prototype.insertBefore,
    });

    const captureOf = o => typeof o === "boolean" ? o : !!(o && o.capture);
    swap(ET, "addEventListener", add => function addEventListener(type, listener, options) {
      const target = this ?? W;
      const run = listener && (typeof listener === "function" || typeof listener === "object") ? callerRun(true, addEventListener) : null;
      if (!run) return add.call(target, type, listener, options);
      type = String(type);
      const capture = captureOf(options);
      let list = wrappers.get(listener);
      if (!list) wrappers.set(listener, list = []);
      let e = list.find(x => x.target === target && x.type === type && x.capture === capture);
      if (!e) {
        e = { run, target, type, capture, listener };
        e.fn = function (ev) {
          if (!run.on) return;
          const fn = typeof listener === "function" ? listener : listener.handleEvent;
          if (typeof fn === "function") return within(run, fn, typeof listener === "function" ? this : listener, [ev]);
        };
        list.push(e);
        run.listeners.add(e);
      }
      add.call(target, type, e.fn, options);
      // Turned on after the page loaded: it still gets the start-up events it waits for.
      if (run.booting && ((type === "DOMContentLoaded" && run.lateReady && (target === document || target === W)) || (type === "load" && run.lateLoad && target === W))) {
        nat.setTimeout.call(W, () => { if (run.on && run.listeners.has(e)) e.fn.call(target, new Event(type)); });
      }
    });
    swap(ET, "removeEventListener", remove => function (type, listener, options) {
      const target = this ?? W, list = listener && wrappers.get(listener), t = String(type), capture = captureOf(options);
      const i = list ? list.findIndex(x => x.target === target && x.type === t && x.capture === capture) : -1;
      if (i < 0) return remove.call(target, type, listener, options);
      const [e] = list.splice(i, 1);
      e.run.listeners.delete(e);
      return remove.call(target, type, e.fn, options);
    });

    const ownFn = (fn, from) => typeof fn === "function" ? callerRun(true, from) : null;
    // A callback the page's own code passed to a one-shot timer before is the page's, and skips the look: the game's
    // frame loop passes the same function every frame. Only callbacks passed straight from the page's code (no
    // script's code above it) are kept, and only for timers that run once, so at worst a script that hands one of the
    // game's own callbacks to a timer itself has that one call run after the script is turned off.
    const pageFns = new WeakSet();
    // The script callback a frame or timer of the menu's is running right now. When it sets itself up again while it
    // runs as its script (a frame loop, a timer chain), the new one is the script's too, without a look.
    let armedRun = null, armedFn = null;
    const arm = (run, fn, args) => {
      const r = armedRun, f = armedFn;
      armedRun = run;
      armedFn = fn;
      try { return within(run, fn, W, args); } finally { armedRun = r; armedFn = f; }
    };
    const oneShot = (fn, from) => {
      if (typeof fn !== "function" || pageFns.has(fn)) return null;
      if (fn === armedFn && current === armedRun) return armedRun;
      const r = lookup(true, from);
      if (r !== PAGE) return r;
      pageFns.add(fn);
      return null;
    };
    swap(W, "setTimeout", set => function setTimeout(fn, ms, ...args) {
      const run = oneShot(fn, setTimeout);
      if (!run) return set.call(W, fn, ms, ...args);
      const id = set.call(W, () => { run.timers.delete(id); if (run.on) arm(run, fn, args); }, ms);
      run.timers.add(id);
      return id;
    });
    swap(W, "setInterval", set => function setInterval(fn, ms, ...args) {
      const run = ownFn(fn, setInterval);
      if (!run) return set.call(W, fn, ms, ...args);
      const id = set.call(W, () => { if (run.on) within(run, fn, W, args); }, ms);
      run.intervals.add(id);
      return id;
    });
    swap(W, "requestAnimationFrame", set => function requestAnimationFrame(fn) {
      const run = oneShot(fn, requestAnimationFrame);
      if (!run) return set.call(W, fn);
      const id = set.call(W, t => { run.frames.delete(id); if (run.on) arm(run, fn, [t]); });
      run.frames.add(id);
      return id;
    });
    swap(W, "requestIdleCallback", set => function requestIdleCallback(fn, opts) {
      const run = oneShot(fn, requestIdleCallback);
      if (!run) return set.call(W, fn, opts);
      const id = set.call(W, d => { run.idles.delete(id); if (run.on) within(run, fn, W, [d]); }, opts);
      run.idles.add(id);
      return id;
    });
    swap(W, "queueMicrotask", set => function queueMicrotask(fn) {
      const run = oneShot(fn, queueMicrotask);
      return set.call(W, run ? () => { if (run.on) within(run, fn, W, []); } : fn);
    });

    for (const name of ["MutationObserver", "ResizeObserver", "IntersectionObserver", "PerformanceObserver", "ReportingObserver"]) {
      const Native = W[name], d = Object.getOwnPropertyDescriptor(W, name);
      if (typeof Native !== "function" || !d?.configurable) continue;
      const Observer = function (cb, ...rest) {
        if (!new.target) return Reflect.apply(Native, this, [cb, ...rest]); // throws, like the real one
        const run = ownFn(cb, Observer);
        const obs = Reflect.construct(Native, [run ? function (...a) { if (run.on) return within(run, cb, this, a); } : cb, ...rest], new.target === Observer ? Native : new.target);
        if (run) run.observers.add(obs);
        return obs;
      };
      Observer.prototype = Native.prototype;
      Object.defineProperty(Observer, "name", { value: name });
      Object.defineProperty(Observer, "length", { value: Native.length });
      Object.defineProperty(W, name, { ...d, value: Observer });
    }

    // Each change goes on the record of whoever's code made it: a script's after an await or in a promise
    // callback, and the game's when a script's code calls into the game. Changes off the page (to nodes not in
    // the document yet) aren't recorded, so they aren't checked either.
    const viaRun = light => f => function via(...a) {
      if (!live.size || current === MENU || (light && !current && !awake) || this?.isConnected === false) return Reflect.apply(f, this, a);
      const run = callerRun(false, via);
      return run === current ? Reflect.apply(f, this, a) : within(run, f, this, a);
    };
    const each = (proto, light, keys) => { if (proto) for (const k of keys) swap(proto, k, viaRun(light)); };
    // Nodes going on or off the page: always checked.
    each(Node.prototype, false, ["appendChild", "insertBefore", "removeChild", "replaceChild"]);
    each(Element.prototype, false, ["append", "prepend", "before", "after", "replaceWith", "replaceChildren", "remove", "insertAdjacentElement",
      "insertAdjacentHTML", "insertAdjacentText", "innerHTML", "outerHTML"]);
    each(W.CharacterData?.prototype, false, ["before", "after", "replaceWith", "remove"]);
    each(Document.prototype, false, ["append", "prepend", "replaceChildren"]);
    // Text, attributes, classes and styles: what the game changes most often, checked only right after a script ran.
    each(Node.prototype, true, ["textContent", "nodeValue"]);
    each(Element.prototype, true, ["setAttribute", "setAttributeNS", "removeAttribute", "removeAttributeNS", "toggleAttribute", "className", "id"]);
    each(W.CharacterData?.prototype, true, ["data", "appendData", "insertData", "deleteData", "replaceData"]);
    each(Document.prototype, true, ["title"]);
    each(HTMLElement.prototype, true, ["innerText", "outerText", "hidden", "title", "style"]);
    each(DOMTokenList.prototype, true, ["add", "remove", "toggle", "replace", "value"]);
    each(CSSStyleDeclaration.prototype, true, ["setProperty", "removeProperty", "cssText", "display", "visibility", "opacity", "pointerEvents", "zIndex", "position",
      "top", "left", "right", "bottom", "width", "height", "transform", "filter", "background", "backgroundColor", "backgroundImage", "color", "fontSize"]);
  }

  /* GM_* functions for the scripts the menu runs, close to Tampermonkey's. Values are kept per script. Downloads
     go through the page, so they only reach sites that allow it. */
  const API_NAMES = ["GM_info", "GM_getValue", "GM_setValue", "GM_deleteValue", "GM_listValues", "GM_getValues", "GM_setValues", "GM_deleteValues",
    "GM_addValueChangeListener", "GM_removeValueChangeListener", "GM_addStyle", "GM_addElement", "GM_xmlhttpRequest", "GM_registerMenuCommand",
    "GM_unregisterMenuCommand", "GM_setClipboard", "GM_openInTab", "GM_notification", "GM_getResourceText", "GM_getResourceURL", "GM_log", "GM", "unsafeWindow"];
  function gmRequest(run, d) {
    d = d || {};
    const ctrl = new AbortController();
    let timer = 0, done = false;
    const call = (name, res) => {
      const f = d[name];
      if (typeof f === "function" && run.on) try { within(run, f, d, [res]); } catch (err) { console.error(err); }
    };
    const fail = (name, error) => {
      if (done) return;
      done = true;
      const res = { readyState: 4, status: 0, statusText: "", finalUrl: String(d.url), responseHeaders: "", response: null, responseText: "", error, context: d.context };
      call(name, res);
      call("onloadend", res);
    };
    if (d.timeout > 0) timer = setTimeout(() => { fail("ontimeout", "timeout"); ctrl.abort(); }, d.timeout);
    (async () => {
      try {
        const r = await fetch(d.url, { method: d.method || "GET", headers: d.headers, body: d.data, signal: ctrl.signal, credentials: d.anonymous ? "omit" : "same-origin" });
        let response, text = "";
        if (d.responseType === "arraybuffer") response = await r.arrayBuffer();
        else if (d.responseType === "blob") response = await r.blob();
        else {
          response = text = await r.text();
          if (d.responseType === "json") try { response = JSON.parse(text); } catch { response = undefined; }
          else if (d.responseType === "document") response = new DOMParser().parseFromString(text, "text/html");
        }
        if (done) return;
        done = true;
        clearTimeout(timer);
        const res = { readyState: 4, status: r.status, statusText: r.statusText, finalUrl: r.url, responseHeaders: [...r.headers].map(([k, v]) => k + ": " + v).join("\r\n"),
          response, responseText: text, responseXML: null, context: d.context };
        call("onreadystatechange", res);
        call("onload", res);
        call("onloadend", res);
      } catch (err) {
        clearTimeout(timer);
        fail(err?.name === "AbortError" ? "onabort" : "onerror", `The request was blocked or failed: ${err?.message || err}`);
      }
    })();
    return { abort() { ctrl.abort(); } };
  }
  function gmApi(run) {
    const s = run.m.script, vk = valKey(s.key);
    const values = () => { try { const v = JSON.parse(store.get(vk)); return v && typeof v === "object" ? v : {}; } catch { return {}; } };
    const keep = v => { try { store.set(vk, JSON.stringify(v)); } catch (err) { console.warn("[Mod Menu]", s.name, "couldn't save a value:", err); } };
    const tell = (k, old, now) => { for (const w of run.watchers.values()) if (w.key === k) try { w.fn(k, old, now, false); } catch (err) { console.error(err); } };
    const getValue = (k, d) => { const v = values(); return Object.prototype.hasOwnProperty.call(v, k) ? v[k] : d; };
    const setValue = (k, val) => { const v = values(), old = v[k]; v[k] = val; keep(v); tell(k, old, val); };
    const deleteValue = k => { const v = values(), old = v[k]; delete v[k]; keep(v); tell(k, old, undefined); };
    const listValues = () => Object.keys(values());
    const getValues = keys => {
      const v = values();
      if (Array.isArray(keys)) return Object.fromEntries(keys.filter(k => Object.hasOwn(v, k)).map(k => [k, v[k]]));
      if (keys && typeof keys === "object") return Object.fromEntries(Object.entries(keys).map(([k, d]) => [k, Object.hasOwn(v, k) ? v[k] : d]));
      return v;
    };
    const setValues = obj => { for (const [k, val] of Object.entries(obj || {})) setValue(k, val); };
    const deleteValues = keys => { for (const k of keys || []) deleteValue(k); };
    let watch = 0, cmd = 0;
    const addValueChangeListener = (key, fn) => { run.watchers.set(++watch, { key, fn }); return watch; };
    const removeValueChangeListener = id => { run.watchers.delete(id); };
    const addStyle = css => within(run, () => {
      const st = document.createElement("style");
      st.textContent = String(css);
      (document.head || document.documentElement).appendChild(st);
      return st;
    }, null, []);
    const addElement = (parent, tag, attrs) => {
      if (typeof parent === "string") { attrs = tag; tag = parent; parent = null; }
      return within(run, () => {
        const n = document.createElement(tag);
        for (const [k, v] of Object.entries(attrs || {})) k === "textContent" || k === "innerHTML" ? (n[k] = v) : n.setAttribute(k, v);
        (parent || document.head || document.documentElement).appendChild(n);
        return n;
      }, null, []);
    };
    const registerMenuCommand = (caption, fn, opts) => {
      const id = opts && typeof opts === "object" && opts.id != null ? opts.id : ++cmd;
      run.commands.set(String(id), { caption: String(caption).slice(0, 40), fn });
      paint();
      return id;
    };
    const unregisterMenuCommand = id => { run.commands.delete(String(id)); paint(); };
    const setClipboard = text => { navigator.clipboard?.writeText(String(text)).catch(() => { /* not allowed right now */ }); };
    const openInTab = url => { window.open(url, "_blank", "noopener"); return { close() { }, closed: false }; };
    const notification = (d, title) => { const text = d && typeof d === "object" ? d.text || d.title : d || title; if (text) toast(`${run.m.name}: ${text}`); };
    let res = {};
    try { res = JSON.parse(files.get(resKey(s.key))) || {}; } catch { /* none */ }
    const getResourceURL = name => res[name] || null;
    const getResourceText = name => {
      const u = res[name];
      if (!u) return null;
      try { return new TextDecoder().decode(Uint8Array.from(atob(u.slice(u.indexOf(",") + 1)), c => c.charCodeAt(0))); } catch { return null; }
    };
    const info = {
      script: { name: s.name, namespace: s.namespace, version: s.version, description: s.description, author: s.author, matches: s.match || [], includes: s.include || [],
        excludes: s.exclude || [], "run-at": s.runAt, grant: s.grant || [], resources: Object.keys(res).map(name => ({ name })) },
      scriptMetaStr: s.meta || "", scriptHandler: "Mod Menu", version: VERSION,
    };
    const xmlhttpRequest = d => gmRequest(run, d);
    const later = f => (...a) => { try { return Promise.resolve(f(...a)); } catch (err) { return Promise.reject(err); } };
    const GM = Object.freeze({
      info, getValue: later(getValue), setValue: later(setValue), deleteValue: later(deleteValue), listValues: later(listValues),
      getValues: later(getValues), setValues: later(setValues), deleteValues: later(deleteValues),
      addValueChangeListener: later(addValueChangeListener), removeValueChangeListener: later(removeValueChangeListener),
      addStyle: later(addStyle), addElement: later(addElement), registerMenuCommand: later(registerMenuCommand), unregisterMenuCommand: later(unregisterMenuCommand),
      setClipboard: later(setClipboard), openInTab: later(openInTab), notification: later(notification), getResourceUrl: later(getResourceURL),
      getResourceText: later(getResourceText), log: console.log.bind(console),
      xmlHttpRequest(d = {}) {
        let h;
        const p = new Promise((ok, no) => {
          const pass = (name, end) => r => { if (typeof d[name] === "function") d[name](r); end(r); };
          h = xmlhttpRequest({ ...d, onload: pass("onload", ok), onerror: pass("onerror", no), ontimeout: pass("ontimeout", no), onabort: pass("onabort", no) });
        });
        p.abort = () => h.abort();
        return p;
      },
    });
    return {
      GM_info: info, GM_getValue: getValue, GM_setValue: setValue, GM_deleteValue: deleteValue, GM_listValues: listValues, GM_getValues: getValues,
      GM_setValues: setValues, GM_deleteValues: deleteValues, GM_addValueChangeListener: addValueChangeListener, GM_removeValueChangeListener: removeValueChangeListener,
      GM_addStyle: addStyle, GM_addElement: addElement, GM_xmlhttpRequest: xmlhttpRequest, GM_registerMenuCommand: registerMenuCommand,
      GM_unregisterMenuCommand: unregisterMenuCommand, GM_setClipboard: setClipboard, GM_openInTab: openInTab, GM_notification: notification,
      GM_getResourceText: getResourceText, GM_getResourceURL: getResourceURL, GM_log: console.log.bind(console), GM, unsafeWindow: window,
    };
  }

  // Scripts that run later than document-start wait for the page to be parsed, as in Tampermonkey. One kept in
  // IndexedDB waits until it has been read back.
  const pendingStart = new Set();
  let booted = false;
  function startScript(m, atLoad) {
    const s = m.script;
    m.warn = m.note = "";
    m.reload = false;
    if (!runsHere(s)) { m.note = "It isn't set to run on this site."; return; }
    if ((document.readyState === "loading" && s.runAt !== "document-start") || !files.ready(s)) { pendingStart.add(m); return; }
    const code = files.get(codeKey(s.key)), lib = libOf(s);
    if (code == null) throw new Error("its code is missing. Remove it and add it again");
    if (lib == null) throw new Error("a file it @requires is missing. Remove it and add it again");
    patchPage();
    const run = new Run(m);
    let fn;
    try {
      fn = new Function(...API_NAMES, `${lib}\n${code}\n//# sourceURL=mm-script:/${run.n}/${slug(s.name)}.user.js`);
    } catch (err) {
      throw new Error(`its code has an error: ${err.message}`);
    }
    runs.set(run.n, run);
    live.add(run);
    m.run = run;
    const api = gmApi(run), before = snapshot();
    try {
      within(run, fn, window, API_NAMES.map(k => api[k]));
    } catch (err) {
      run.startError = String((err && err.message) || err).slice(0, 160);
      m.warn = `It hit an error while starting: ${run.startError}`;
      console.error("[Mod Menu]", s.name, err);
    }
    run.booting = false;
    run.props = changes(before);
    run.hooks = hooksTheGame(run.props);
    // Started as part of the page's start (read back from IndexedDB a moment late), a reload wouldn't start it sooner.
    if (run.hooks && booted && !atLoad) {
      m.note = "Parts of it start with the page. Reload to start them.";
      m.reload = true;
    } else if (run.hooks && atLoad && s.runAt === "document-start" && document.readyState !== "loading") {
      m.note = "It's kept in IndexedDB, so it started a moment after the page and may have missed the game loading.";
    }
  }
  function stopScript(m) {
    if (pendingStart.delete(m)) return;
    const run = m.run;
    m.run = null;
    m.warn = "";
    if (!run) return;
    run.stop();
    m.reload = run.hooks || run.stuck;
    m.note = m.reload ? "Some of its changes stay until you reload." : "";
  }
  // An error a script's code throws from inside the game's own code: the usual sign of a script that hooks the game as
  // it loads and no longer fits the game (it looks for code the game doesn't have any more). The card says so, and if
  // the game hasn't started a while after the page loaded, a notice names the script, since the game's own screen
  // then never appears to say anything. Errors a script's own timers throw (polling for something not there yet) stay
  // in the console, as in Tampermonkey.
  function scriptError(e) {
    const err = e.type === "unhandledrejection" ? e.reason : e.error, st = String(err?.stack || "");
    const n = RUN_URL.exec((/mm-script:\/\d+\//.exec(st) || [""])[0]), run = n && runs.get(+n[1]);
    if (!run || run.gameError || !st.includes(location.origin + "/")) return;
    run.gameError = String(err?.message || err || "an error").slice(0, 160);
    const m = run.m;
    if (!m.warn) m.warn = `It hit an error inside the game's code (${run.gameError}). If the game misbehaves, turn it off and reload.`;
    paint();
  }
  window.addEventListener("error", scriptError, true);
  window.addEventListener("unhandledrejection", scriptError, true);
  window.addEventListener("load", () => setTimeout(() => {
    if (window.vueApp && window.extern) return;
    // First the scripts whose error came through the game's code; failing that, the ones that changed the game's
    // loading and then broke off while starting (the game's code may call what they never got to set up).
    let blame = [...mods.values()].filter(m => m.run?.on && m.run.gameError);
    if (!blame.length) blame = [...mods.values()].filter(m => m.run?.on && m.run.hooks && m.run.startError);
    if (!blame.length) return;
    for (const m of blame) {
      m.warn = m.run.gameError ? `The game didn't start: this script hit an error inside the game's code as it loaded (${m.run.gameError}). Turn it off, then reload.`
        : `The game didn't start: this script changes the game as it loads, and it hit an error while starting (${m.run.startError}). Turn it off, then reload.`;
      m.reload = true;
    }
    paint();
    const names = blame.map(m => m.name).join(", ");
    toast(`The game didn't start. ${names} hit an error as the game loaded. Press ${keyLabel(state.key)} to open the Mod Menu, turn ${blame.length > 1 ? "them" : "it"} off and reload.`, 20000);
  }, 45000), { once: true });
  function runPending(atLoad) {
    for (const m of [...pendingStart]) {
      pendingStart.delete(m);
      try {
        startScript(m, atLoad);
      } catch (err) {
        m.active = false;
        m.error = `Couldn't turn it on: ${(err && err.message) || err}`;
        console.warn("[Mod Menu]", m.name, err);
      }
    }
    paint();
  }
  function adopt(run, def) {
    run.defs.push(def);
    if (def.active === false && typeof def.enable === "function") {
      try { within(run, def.enable, def, []); } catch (err) { console.warn("[Mod Menu]", run.m.name, err); }
    }
    paint();
    const id = run.m.id;
    return { id, isEnabled: () => isEnabled(id), setEnabled: on => setEnabled(id, on), unregister: () => { run.defs = run.defs.filter(d => d !== def); paint(); return true; } };
  }
  function scriptDef(s) {
    return {
      id: "us." + s.key, name: shortName(s.name), version: s.version, group: s.group, active: false,
      description: s.description || (s.from ? `Added from ${fileName(s.from)}.` : "A script you added."),
      enable() { startScript(mods.get(this.id)); },
      disable() { stopScript(mods.get(this.id)); },
      [SCRIPT]: s,
    };
  }

  // Per-request fetch timeout and automatic jsDelivr mirror fallback for raw.githubusercontent.com downloads.
  const FETCH_TIMEOUT = 10000;
  function ghMirrorUrl(url) {
    let u;
    try { u = new URL(url); } catch { return ""; }
    if (u.hostname.toLowerCase() !== "raw.githubusercontent.com") return "";
    const parts = u.pathname.replace(/^\/+/, "").split("/");
    if (parts.length < 4) return "";
    const [owner, repo] = parts;
    let ref, rest;
    if (parts[2] === "refs" && (parts[3] === "heads" || parts[3] === "tags") && parts.length >= 6) {
      ref = parts[4];
      rest = parts.slice(5).join("/");
    } else {
      ref = parts[2];
      rest = parts.slice(3).join("/");
    }
    if (!owner || !repo || !ref || !rest) return "";
    return `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${ref}/${rest}`;
  }
  async function fetchWithFallback(url, read, opts = { credentials: "omit" }, timeoutMs = FETCH_TIMEOUT) {
    const mirror = ghMirrorUrl(url);
    const targets = mirror ? [url, mirror] : [url];
    let lastStatus = 0, timedOut = false;
    for (const target of targets) {
      const ctrl = typeof AbortController === "function" ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : 0;
      try {
        const r = await fetch(target, ctrl ? { ...opts, signal: ctrl.signal } : opts);
        if (!r.ok) {
          lastStatus = r.status;
          continue;
        }
        return await read(r);
      } catch (err) {
        if (err && err.name === "AbortError") timedOut = true;
      } finally {
        clearTimeout(timer);
      }
    }
    if (lastStatus) throw Object.assign(new Error(`HTTP ${lastStatus}`), { status: lastStatus });
    throw Object.assign(new Error(timedOut ? "timeout" : "network"), { timedOut });
  }
  // A Greasy Fork page link is looked up, and a GitHub file page becomes its raw file.
  async function download(url) {
    let u = url.trim();
    const gf = /^https?:\/\/(?:www\.)?(greasyfork|sleazyfork)\.org\/(?:[\w-]+\/)?scripts\/(\d+)(?:-[^/?#]*)?\/?(?:[?#].*)?$/i.exec(u);
    if (gf) {
      try {
        const meta = await fetchWithFallback(`https://${gf[1].toLowerCase()}.org/scripts/${gf[2]}.json`, r => r.json(), { credentials: "omit" });
        u = (meta && meta.code_url) || "";
      } catch { u = ""; }
      if (!u) throw new Error("Couldn't look up that Greasy Fork script. Open it, copy all of its code, and paste it here.");
    }
    const gh = /^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:blob|raw)\/(.+)$/i.exec(u);
    if (gh) u = `https://raw.githubusercontent.com/${gh[1]}/${gh[2]}/${gh[3]}`;
    try {
      return await fetchWithFallback(u, r => r.text(), { credentials: "omit", cache: "no-cache" });
    } catch (err) {
      if (err && err.status) throw new Error(`The download failed (error ${err.status}). Check the link.`);
      if (err && err.timedOut) throw new Error("The download timed out. Check your connection or paste the script's code here.");
      throw new Error("That site doesn't let the game download from it. Open the link, copy all of the code, and paste it here.");
    }
  }
  const dataUrl = blob => new Promise((ok, no) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.onerror = () => no(fr.error); fr.readAsDataURL(blob); });

  // Which saved script code belongs to: the same @name and @namespace, or the same code when it has no header.
  const scriptKey = (meta, block, code) => hash(block ? meta.namespace + "\n" + (meta.name.slice(0, 120) || "Pasted script") : code);
  // Adds a script from a link or its code, or updates one already added (same @name and @namespace). It's
  // turned on right away.
  function addScript(source) {
    const since = removal;
    return changeScripts(() => saveScript(source, null, since));
  }
  // Adds a script from a file of mods (Export), as it was there: on or off, with the files it needs.
  function addPacked(given) {
    const since = removal;
    return changeScripts(() => saveScript(given.code, null, since, given));
  }
  // Saves changed code for a script already added (the Edit view). It keeps its place: its settings, its on/off
  // choice, its group and the link it came from stay, whatever the new code calls itself. One that's on starts again.
  function editScript(id, code) {
    const since = removal;
    return changeScripts(() => {
      const s = mods.get(id)?.script;
      return s ? saveScript(code, s, since) : Promise.reject(new Error("That script isn't in the menu any more."));
    });
  }
  // given: a script from a file of mods, which brings the files it needs, the link it came from, its group and whether
  // it was on.
  async function saveScript(source, keep, since, given) {
    // One from a file of mods is kept exactly as it was saved there (a downloaded script keeps its last line break), so it
    // matches the copy it came from.
    let code = given ? given.code : String(source ?? "").trim(), from = keep ? keep.from || "" : given?.from || "";
    if (!code) throw new Error(keep ? "There's no code to save. Cancel keeps it as it was." : "Paste a link or a script first.");
    if (!keep && !given && /^https?:\/\/\S+$/i.test(code)) { from = code; code = await download(code); }
    if (!keep && /^\s*<(?:!doctype|html)/i.test(code)) throw new Error("That link opens a web page, not a script. Use the link to the .user.js file.");
    const { meta, block } = parseMeta(code);
    if (/^shell shockers mod menu$/i.test(meta.name)) throw new Error("That's the Mod Menu itself.");
    const name = meta.name.slice(0, 120) || "Pasted script";
    const key = keep ? keep.key : scriptKey(meta, block, code);
    await shelfRead;
    // An edit that leaves the @require and @resource lines as they were keeps the files already downloaded.
    const was = keep && parseMeta(files.get(codeKey(key)) || "").meta, same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    // Its @require files, each one shared with the other scripts that use the same file. One from a file of mods
    // brings them as one piece.
    let parts = [];
    if (given?.lib) parts = [await partOf(given.lib)];
    else if (was && same(was.require, meta.require)) {
      if (Array.isArray(keep.req)) parts = keep.req.map(id => ({ id, text: files.get(reqKey(id)) }));
      else if (files.get(libKey(key))) parts = [await partOf(files.get(libKey(key)))];
    } else for (const u of meta.require) {
      try { parts.push(await partOf((await download(u)) + "\n;\n")); } catch (err) { throw new Error(`Couldn't download ${fileName(u)}, a file it needs. ${err.message}`); }
    }
    if (parts.some(p => typeof p.text !== "string")) throw new Error("A file it needs is missing. Remove it and add it again.");
    const lib = parts.map(p => p.text).join("");
    let res = {};
    if (given && Object.keys(given.res).length) res = { ...given.res };
    else if (was && same(was.resource, meta.resource)) { try { res = JSON.parse(files.get(resKey(key))) || {}; } catch { /* none */ } }
    else for (const line of meta.resource) {
      const [, rn, ru] = /^(\S+)\s+(\S+)/.exec(line) || [];
      if (!rn) continue;
      const ghRes = /^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:blob|raw)\/(.+)$/i.exec(ru);
      const target = ghRes ? `https://raw.githubusercontent.com/${ghRes[1]}/${ghRes[2]}/${ghRes[3]}` : ru;
      try {
        const blob = await fetchWithFallback(target, r => r.blob(), { credentials: "omit" });
        res[rn] = await dataUrl(blob);
      } catch { throw new Error(`Couldn't download ${fileName(ru)}, a file it needs.`); }
    }
    try { new Function(...API_NAMES, lib + "\n" + code); } catch (err) { throw new Error(`Its code has an error: ${err.message}`); }
    const s = {
      key, name, namespace: meta.namespace, version: meta.version.slice(0, 24), description: meta.description.slice(0, 300), author: meta.author,
      runAt: meta["run-at"] || "document-idle", match: meta.match, include: meta.include, exclude: meta.exclude, excludeMatch: meta["exclude-match"],
      grant: meta.grant, group: keep ? keep.group : given?.group || (/theme|wallpaper/i.test(name) ? "theme" : "mod"), from, meta: block.slice(0, 6000),
      req: parts.map(p => p.id),
    };
    const id = "us." + key, old = mods.get(id);
    const wasRemoved = () => (removedAt.get(id) || 0) > since;
    if (wasRemoved()) throw new Error("That script was removed while it was being saved.");
    if (old) apply(old, false);
    const list = scripts.filter(x => x.key !== key);
    const at = scripts.findIndex(x => x.key === key);
    list.splice(at < 0 ? list.length : at, 0, s);
    try {
      await files.write(key, code, parts, Object.keys(res).length ? JSON.stringify(res) : null, s.runAt === "document-start", list);
    } catch (err) {
      console.warn("[Mod Menu] Couldn't save", name, err);
      if (old && !wasRemoved()) sync();
      throw new Error("There's no room left to save it. Free some disk space, or check that the browser lets this site store data, then try again.");
    }
    if (wasRemoved()) throw new Error("That script was removed while it was being saved.");
    scripts = list;
    if (old) mods.delete(id);
    // An edited theme doesn't take over the way one installed this visit would. One from a file of mods takes over only
    // if it was on there, and a script that was already here keeps the choice made here.
    const on = !given || given.on;
    if (keep || (given && old)) seenBefore.add(id);
    else {
      state.on[id] = on;
      if (s.group === "theme" && on) state.theme = id;
      else if (s.group === "theme") {
        seenBefore.add(id);
        state.theme ??= "none";
      }
    }
    save();
    register(scriptDef(s));
    // What the old code couldn't undo is still on the page, so its card keeps asking for a reload.
    const m = mods.get(id);
    if (old?.reload && m && !m.reload) {
      m.reload = true;
      m.note = m.note || "Some of its old changes stay until you reload.";
      paint();
    }
    return id;
  }
  function removeScript(id) {
    const m = mods.get(id);
    if (!m?.script) return false;
    // A theme Tampermonkey also runs keeps its look: its own card takes over.
    const twin = twinOf(m);
    removedAt.set(id, ++removal);
    apply(m, false);
    pendingStart.delete(m);
    const key = m.script.key;
    store.del(valKey(key));
    scripts = scripts.filter(x => x.key !== key);
    try { saveScripts(); } catch { /* the list only got shorter */ }
    changeScripts(() => files.write(key, null, null, null, false, scripts))
      .catch(err => console.warn("[Mod Menu] Couldn't remove the saved files:", err));
    delete state.on[id];
    if (state.theme === id) state.theme = twin ? twin.id : "none";
    state.seen = state.seen.filter(x => x !== id);
    state.order = state.order.filter(x => x !== id);
    save();
    mods.delete(id);
    sync();
    return true;
  }

  /* ---- Known mods ---- */
  // These scripts don't know about the menu, so they're switched from the outside: their stylesheet is turned
  // off with media="not all", and what they add to the page is hidden by a class on <html>.
  const root = () => document.documentElement;
  const styleOff = (id, off) => {
    const s = byId(id);
    if (s) off ? s.setAttribute("media", "not all") : s.removeAttribute("media");
  };
  const inMatchView = () => {
    const app = byId("app");
    return !!app && (app.classList.contains("game-screen") || app.classList.contains("photo-booth"));
  };
  // Fuji Dusk shows its corner button again on every screen change, and Right Shift opens its dialog while the
  // button isn't hidden, so while the theme is off the button is kept hidden.
  function hideFujiButton() {
    const c = byId("fuji-dusk-controls");
    if (!c) return;
    c.shadowRoot?.querySelector("dialog[open]")?.close();
    c.hidden = true;
  }
  const fujiWatch = new MutationObserver(() => {
    const c = byId("fuji-dusk-controls");
    if (c && !c.hidden && mods.get("fuji-dusk")?.active === false) c.hidden = true;
  });

  const known = [
    {
      marker: "ss-sakura-style",
      def: {
        id: "cherry-blossom", name: "Cherry Blossom", group: "theme",
        description: "Pink and plum menus with petals drifting down.",
        enable() { styleOff("ss-sakura-style", false); root().classList.remove("ssmm-off-cherry-blossom"); },
        disable() { styleOff("ss-sakura-style", true); root().classList.add("ssmm-off-cherry-blossom"); },
      },
    },
    {
      marker: "blossom-v4-style",
      def: {
        id: "blossom-v4", name: "Blossom V4", group: "theme",
        description: "Black and pink menus over cherry blossom art, with a pink HUD.",
        enable() { styleOff("blossom-v4-style", false); },
        disable() { styleOff("blossom-v4-style", true); },
      },
    },
    {
      marker: "fuji-dusk-style",
      def: {
        id: "fuji-dusk", name: "Fuji Dusk", group: "theme",
        description: "Slate glass panels and amber accents over a photo of Mount Fuji.",
        enable() {
          styleOff("fuji-dusk-style", false);
          root().classList.add("fd-theme");
          root().classList.remove("ssmm-off-fuji-dusk");
          const c = byId("fuji-dusk-controls");
          if (c) c.hidden = inMatchView();
        },
        disable() {
          styleOff("fuji-dusk-style", true);
          root().classList.remove("fd-theme");
          root().classList.add("ssmm-off-fuji-dusk");
          hideFujiButton();
        },
        openSettings() {
          const c = byId("fuji-dusk-controls");
          if (!c || c.hidden) return false;
          c.shadowRoot?.querySelector(".trigger")?.click();
          return true;
        },
      },
    },
  ];

  // Popular themes from Greasy Fork, by other authors, that don't know about the menu either. Their stylesheets have
  // no id, so each is found by a line only its own stylesheet has (or its id, for NSC). Off: every stylesheet of it
  // gets media="not all", and what else it puts on the page is hidden through a class on <html> (pageCss). Their
  // timers keep running: the menu can't stop code Tampermonkey runs. A stylesheet one adds later is switched off too.
  const GF = "https://update.greasyfork.org/scripts/";
  const foreign = [
    { id: "nsc-clan", name: "NSC Clan Theme", sheet: "ss-nsc-special-style", hide: "#nsc-special-particles",
      description: "Purple and black neon menus, with NSC, GOD and PRO falling down the screen. By Greasyfork1293.",
      url: GF + "599871/%F0%9F%94%A5%20NSC%20Clan%20Theme%20%F0%9F%94%A5.user.js" },
    { id: "catrolution", name: "CatRolution's Theme", marks: ["--ss-yolk: #ff6700", "Hide Spectator Messages"],
      description: "Orange and white menus. It also hides the chat, kill feed, kill streaks and server info. By CatRolution.",
      url: GF + "599478/Shell%20Shockers%20%7C%20CatRolution%27s%20Theme%21.user.js" },
    { id: "thatoneguyss", name: "ThatOneGuySS' Shell Shockers Theme", marks: ["1KA67a5GEuSDv6S3MvPGVTjFIp3ATo_HH"],
      description: "Its own colours and pictures for the menus, tabs and readouts. By ThatOneGuySS.",
      url: GF + "462581/ThatOneGuySS%27%20Shell%20Shockers%20Theme.user.js" },
    { id: "gaming-theme", name: "Gaming Theme", marks: ["funny-cat-names-1.jpg"],
      description: "Orange and yellow menus over a cat picture. By Mohamed.",
      url: GF + "457225/gaming%20Theme%20%28Shellshockio%29.user.js" },
    { id: "ice-theme", name: "Ice Theme", marks: ["#ice-crosshair"], hide: "canvas#snow",
      description: "Icy blue menus with snow falling over the screen. By B R.",
      url: GF + "563787/Shell%20Shockers%20Ice%20Theme%20%E2%9D%84%EF%B8%8F.user.js" },
  ];
  const nonMatch = new WeakSet(); // stylesheets already read that belong to none of them
  const sheetsOf = f => {
    const out = [];
    for (const s of document.querySelectorAll("html > style, head > style, body > style")) {
      if (nonMatch.has(s) || fromScript(s)) continue;
      if (f.sheet ? s.id === f.sheet : f.marks.some(mk => s.textContent.includes(mk))) { out.push(s); continue; }
      if (s.textContent && !foreign.some(g => g.sheet ? s.id === g.sheet : g.marks.some(mk => s.textContent.includes(mk)))) nonMatch.add(s);
    }
    return out;
  };
  for (const f of foreign) {
    const off = "ssmm-off-" + f.id;
    known.push({
      find: () => sheetsOf(f),
      def: {
        id: f.id, name: f.name, group: "theme", description: f.description, url: f.url,
        enable() { for (const s of sheetsOf(f)) s.removeAttribute("media"); root().classList.remove(off); },
        disable() { for (const s of sheetsOf(f)) s.setAttribute("media", "not all"); root().classList.add(off); },
      },
    });
  }

  // Where the published mods that Tampermonkey runs install from. Export puts these links in its file, because the menu
  // can't read those mods' code. A mod that adds itself to the menu can give its own (url).
  const RAW = "https://raw.githubusercontent.com/Virojet/";
  const LINKS = {
    "better-hud": RAW + "Shell-Shockers-Better-Hud-Mod/main/Shell-Shockers-Better-Hud.user.js",
    "cherry-blossom": RAW + "Shell-Shockers-Cherry-Blossom-Theme/main/Shell-Shockers-Cherry-Blossom.user.js",
    "blossom-v4": RAW + "Shell-Shockers-Blossom-V4-Theme/main/Shell-Shockers-Blossom-V4.user.js",
    "gun-sounds": RAW + "Shell-Shockers-Gun-Sounds/main/Shell-Shockers-Gun-Sounds.user.js",
    "stats-mod": RAW + "Shell-Shockers-Stats-Mod/main/Shell-Shockers-Stats-Mod.user.js",
    "valorant-kill-sounds": RAW + "Shell-Shockers-Valorant-Kill-Sounds/main/Shell-Shockers-Valorant-Kill-Sounds.user.js",
    "valorant-sensitivity": RAW + "Shell-Shockers-Valorant-Sensitivity/main/Shell-Shockers-Valorant-Sensitivity.user.js",
    "smoke-logo": RAW + "Shell-Shockers-Smoke-Logo/main/Shell-Shockers-Smoke-Logo.user.js",
    "shellstrike": RAW + "Shell-Shockers-Shellstrike-Mod/main/Shell-Shockers-Shellstrike-Mod.user.js",
    "crosshair-mod": RAW + "Shell-Shockers-Crosshair-Mod/main/Shell-Shockers-Crosshair-Mod.user.js",
  };
  const linkOf = m => m.url || (Object.hasOwn(LINKS, m.id) ? LINKS[m.id] : "");

  // What a script the menu runs puts on the page is already on that script's card.
  const fromScript = node => [...live].some(r => r.owns(node));
  function findBetterHud() {
    if (mods.has("better-hud") || !window.SSB_VERSION || !window.__ssbSettings) return;
    if ([...mods.values()].some(m => m.script && /better[\s-]*(hud|ui)/i.test(m.script.name)) ||
      [...live].some(r => r.props.some(p => p.obj === window && p.key === "__ssbSettings"))) return;
    register({
      id: "better-hud", name: "Better HUD", version: window.SSB_VERSION, alwaysOn: true,
      description: "Always on: it patches the game as the page loads. Its own switches are in Settings ▸ MODS.",
      openSettings() {
        if (typeof window.vueApp?.showSettingsPopup !== "function") return false;
        window.vueApp.showSettingsPopup();
        let tries = 0;
        const t = setInterval(() => {
          const tab = byId("mod-settings-tab");
          if (tab || ++tries > 40) { clearInterval(t); tab?.click(); }
        }, 50);
        return true;
      },
    });
  }

  const watched = new WeakSet();
  const watcher = new MutationObserver(scan);
  function scan() {
    for (const k of known) {
      if (k.found) {
        // One of the Greasy Fork themes that adds another stylesheet while it's off: that one goes off too.
        if (k.find && mods.get(k.def.id)?.active === false) within(MENU, k.def.disable, k.def, []);
        continue;
      }
      const mark = k.find ? k.find()[0] : byId(k.marker);
      if (mark && !fromScript(mark)) { k.found = true; register(k.def); }
    }
    // Only direct children are watched: the themes add their stylesheets to <html> or <head>, and their
    // extras to <body>, so the game's own DOM churn never wakes this up.
    for (const el of [document.documentElement, document.head, document.body]) {
      if (el && !watched.has(el)) { watched.add(el); watcher.observe(el, { childList: true }); }
    }
    const c = byId("fuji-dusk-controls");
    if (c && !watched.has(c)) {
      watched.add(c);
      fujiWatch.observe(c, { attributes: true, attributeFilter: ["hidden"] });
      if (mods.get("fuji-dusk")?.active === false) hideFujiButton();
    }
  }

  /* ---- Public API ---- */
  window.ssModMenu = Object.freeze({
    version: VERSION,
    register, unregister, isEnabled, setEnabled, setTheme, addScript, editScript, removeScript,
    getTheme: () => activeTheme()?.id || "none",
    list: () => [...mods.values()].map(m => ({ id: m.id, name: m.name, group: m.group, version: m.version, enabled: m.active, alwaysOn: m.alwaysOn, script: !!m.script })),
    open: () => open(), close: () => close(), toggle: () => toggle(),
  });
  const queued = Array.isArray(window.ssModMenuQueue) ? window.ssModMenuQueue : [];
  window.ssModMenuQueue = { push: (...defs) => { defs.forEach(register); return mods.size; } };

  /* ---- Menu ---- */
  // It looks like Better HUD's MODS tab, in the game's own colours. Each theme it knows gets a look of its own.
  // Any other theme is followed through the game's colour variables, and gets dark glass when it makes the text
  // light, so the menu stays readable whatever the theme does.
  const CSS = `
    :host { all: initial; }
    :host {
      --mm-size: clamp(13px, 1.48vh, 40px);
      --mm-font: "Nunito", system-ui, sans-serif;
      --mm-ease: cubic-bezier(.2, .8, .2, 1);
      --mm-spring: cubic-bezier(.34, 1.4, .64, 1);
      --mm-ink: var(--ss-blue5, #0C576F);
      --mm-sub: color-mix(in srgb, var(--mm-ink) 74%, transparent);
      --mm-head: #fff;
      --mm-head-sub: rgba(255, 255, 255, .9);
      --mm-panel: linear-gradient(to bottom, var(--ss-blue8, #1192BC), var(--ss-blue6, #8dd3ea));
      --mm-veil: color-mix(in srgb, var(--ss-blue8, #1192BC) 94%, transparent);
      --mm-frame: var(--ss-blue5, #0C576F);
      --mm-sheen: rgba(255, 255, 255, .28);
      --mm-glass: rgba(255, 255, 255, .24);
      --mm-glass-hi: rgba(255, 255, 255, .4);
      --mm-glass-on: rgba(255, 255, 255, .44);
      --mm-edge: rgba(255, 255, 255, .5);
      --mm-edge-hi: rgba(255, 255, 255, .9);
      --mm-line: rgba(255, 255, 255, .35);
      --mm-lip: inset 0 1px 0 rgba(255, 255, 255, .5);
      --mm-shade: 0 2px 6px rgba(8, 62, 84, .06);
      --mm-shade-hi: 0 .75em 1.5em -.6em rgba(8, 62, 84, .3);
      --mm-track: color-mix(in srgb, var(--mm-ink) 22%, transparent);
      --mm-track-shade: inset 0 2px 4px rgba(8, 62, 84, .28);
      --mm-knob: #fff;
      --mm-on: linear-gradient(180deg, #ffb23f, #ff961d);
      --mm-on-edge: #cf700c;
      --mm-on-ring: rgba(255, 152, 31, .65);
      --mm-bar: linear-gradient(180deg, color-mix(in srgb, var(--ss-blue0, #c8edf8) 45%, rgba(255, 255, 255, .75)), color-mix(in srgb, var(--ss-blue0, #c8edf8) 70%, rgba(255, 255, 255, .8)));
      --mm-bar-shade: inset 0 1px 0 rgba(255, 255, 255, .6), 0 8px 22px rgba(8, 62, 84, .12);
      --mm-btn: rgba(255, 255, 255, .72);
      --mm-btn-hi: #fff;
      --mm-kbd: rgba(255, 255, 255, .85);
      --mm-toast: color-mix(in srgb, var(--ss-blue0, #c8edf8) 35%, rgba(255, 255, 255, .97));
      --mm-toast-shade: 0 .75em 2em rgba(6, 44, 60, .3);
      --mm-err: #a3231a;
      --mm-focus: var(--mm-ink);
      --mm-close-hi: rgba(255, 255, 255, .16);
      --mm-backdrop: rgba(4, 34, 46, .5);
      --mm-lift: 0 1.6em 3.8em rgba(6, 44, 60, .42), 0 .4em 1em rgba(6, 44, 60, .16);
      --mm-title-font: 400 1.375em/1.15 "Sigmar One", var(--mm-font);
      --mm-title-shade: .15em .15em 0 color-mix(in srgb, var(--ss-blue3, #0B93BD) 90%, transparent);
    }
    /* A theme the menu has no look for, whose text is light. */
    :host([data-tone="dark"]) {
      --mm-glass: rgba(0, 0, 0, .24);
      --mm-glass-hi: rgba(0, 0, 0, .34);
      --mm-glass-on: rgba(0, 0, 0, .4);
      --mm-edge: rgba(255, 255, 255, .2);
      --mm-edge-hi: rgba(255, 255, 255, .45);
      --mm-line: rgba(255, 255, 255, .22);
      --mm-lip: inset 0 1px 0 rgba(255, 255, 255, .08);
      --mm-track: rgba(255, 255, 255, .18);
      --mm-bar: rgba(0, 0, 0, .3);
      --mm-bar-shade: none;
      --mm-btn: rgba(0, 0, 0, .3);
      --mm-btn-hi: rgba(0, 0, 0, .45);
      --mm-kbd: rgba(255, 255, 255, .1);
      --mm-toast: rgba(18, 20, 24, .96);
      --mm-err: #ffb4a8;
      --mm-title-shade: .12em .12em 0 rgba(0, 0, 0, .55);
    }
    /* Cherry Blossom: its plum and pink, with pink for what's on. */
    :host([data-skin="cherry-blossom"]) {
      --mm-ink: #5a2c4f;
      --mm-sub: rgba(90, 44, 79, .78);
      --mm-head-sub: rgba(255, 240, 247, .94);
      --mm-panel: linear-gradient(to bottom, #a8508a, #c47aa6 55%, #e7a6c6);
      --mm-veil: rgba(168, 80, 138, .94);
      --mm-frame: #5a2c4f;
      --mm-glass: rgba(255, 240, 247, .26);
      --mm-glass-hi: rgba(255, 240, 247, .42);
      --mm-glass-on: rgba(255, 240, 247, .5);
      --mm-edge: rgba(255, 228, 240, .55);
      --mm-line: rgba(255, 228, 240, .4);
      --mm-shade: 0 2px 6px rgba(90, 44, 79, .08);
      --mm-shade-hi: 0 .75em 1.5em -.6em rgba(90, 44, 79, .34);
      --mm-track-shade: inset 0 2px 4px rgba(90, 44, 79, .3);
      --mm-on: linear-gradient(180deg, #ff9fcb, #ff7fb8);
      --mm-on-edge: #c94f8c;
      --mm-on-ring: rgba(255, 127, 184, .8);
      --mm-bar: linear-gradient(180deg, rgba(255, 240, 247, .78), rgba(251, 227, 238, .86));
      --mm-bar-shade: inset 0 1px 0 rgba(255, 255, 255, .6), 0 8px 22px rgba(90, 44, 79, .14);
      --mm-btn: rgba(255, 245, 250, .78);
      --mm-kbd: rgba(255, 245, 250, .9);
      --mm-toast: rgba(255, 240, 247, .97);
      --mm-toast-shade: 0 .75em 2em rgba(60, 20, 50, .35);
      --mm-err: #9b1c3c;
      --mm-backdrop: rgba(37, 27, 45, .55);
      --mm-lift: 0 1.6em 3.8em rgba(40, 14, 34, .5), 0 .4em 1em rgba(40, 14, 34, .18);
      --mm-title-shade: .15em .15em 0 rgba(162, 77, 128, .9);
    }
    /* Blossom V4: black glass over its cherry blossom art, pink for what's on. */
    :host([data-skin="blossom-v4"]) {
      --mm-ink: #fff;
      --mm-sub: rgba(255, 255, 255, .7);
      --mm-head-sub: rgba(254, 197, 229, .92);
      --mm-panel: linear-gradient(rgba(12, 7, 10, .8), rgba(12, 7, 10, .9)), var(--bv-art, none) center / cover, #0c070a;
      --mm-veil: rgba(12, 7, 10, .92);
      --mm-frame: var(--bv-pink, #f9b5b5);
      --mm-sheen: rgba(255, 220, 235, .14);
      --mm-glass: rgba(0, 0, 0, .44);
      --mm-glass-hi: rgba(36, 14, 24, .62);
      --mm-glass-on: rgba(91, 23, 48, .5);
      --mm-edge: rgba(249, 181, 181, .24);
      --mm-edge-hi: rgba(249, 181, 181, .6);
      --mm-line: rgba(249, 181, 181, .28);
      --mm-lip: inset 0 1px 0 rgba(255, 220, 235, .07);
      --mm-shade: 0 0 transparent;
      --mm-shade-hi: 0 .75em 1.5em -.6em rgba(0, 0, 0, .6);
      --mm-track: rgba(255, 255, 255, .16);
      --mm-track-shade: inset 0 2px 4px rgba(0, 0, 0, .45);
      --mm-on: linear-gradient(180deg, #ffbfd8, #f594b5);
      --mm-on-edge: #f9b5b5;
      --mm-on-ring: rgba(249, 181, 181, .7);
      --mm-bar: rgba(0, 0, 0, .5);
      --mm-bar-shade: inset 0 1px 0 rgba(255, 220, 235, .07);
      --mm-btn: rgba(255, 255, 255, .08);
      --mm-btn-hi: rgba(249, 181, 181, .16);
      --mm-kbd: rgba(255, 255, 255, .1);
      --mm-toast: rgba(14, 8, 11, .96);
      --mm-toast-shade: 0 .75em 2em rgba(0, 0, 0, .55);
      --mm-err: #ff9bb0;
      --mm-focus: var(--bv-pink-light, #fec5e5);
      --mm-close-hi: rgba(249, 181, 181, .14);
      --mm-backdrop: rgba(0, 0, 0, .55);
      --mm-lift: 0 1.6em 4.5em rgba(0, 0, 0, .65);
      --mm-title-shade: .1em .1em 0 rgba(0, 0, 0, .85);
    }
    /* Fuji Dark: Blossom V4's look in Fuji colours, gray glass over its photo with blue for what's on. */
    :host([data-skin="fuji-dark"]) {
      --mm-ink: #eef3f8;
      --mm-sub: rgba(238, 243, 248, .72);
      --mm-head: #eef3f8;
      --mm-head-sub: rgba(188, 215, 242, .92);
      --mm-panel: linear-gradient(rgba(11, 13, 16, .78), rgba(11, 13, 16, .9)), var(--fk-art, none) center / cover, #0e1013;
      --mm-veil: rgba(11, 13, 16, .92);
      --mm-frame: var(--fk-blue, #8fb8e0);
      --mm-sheen: rgba(225, 238, 255, .14);
      --mm-glass: rgba(0, 0, 0, .44);
      --mm-glass-hi: rgba(32, 36, 41, .62);
      --mm-glass-on: rgba(36, 66, 100, .45);
      --mm-edge: rgba(201, 206, 212, .22);
      --mm-edge-hi: rgba(143, 184, 224, .6);
      --mm-line: rgba(201, 206, 212, .24);
      --mm-lip: inset 0 1px 0 rgba(225, 238, 255, .07);
      --mm-shade: 0 0 transparent;
      --mm-shade-hi: 0 .75em 1.5em -.6em rgba(0, 0, 0, .6);
      --mm-track: rgba(255, 255, 255, .16);
      --mm-track-shade: inset 0 2px 4px rgba(0, 0, 0, .45);
      --mm-on: linear-gradient(180deg, #bcd7f2, #7fadd9);
      --mm-on-edge: #8fb8e0;
      --mm-on-ring: rgba(143, 184, 224, .7);
      --mm-bar: rgba(0, 0, 0, .5);
      --mm-bar-shade: inset 0 1px 0 rgba(225, 238, 255, .07);
      --mm-btn: rgba(255, 255, 255, .08);
      --mm-btn-hi: rgba(143, 184, 224, .16);
      --mm-kbd: rgba(255, 255, 255, .1);
      --mm-toast: rgba(14, 16, 19, .96);
      --mm-toast-shade: 0 .75em 2em rgba(0, 0, 0, .55);
      --mm-err: #ffb4a8;
      --mm-focus: #bcd7f2;
      --mm-close-hi: rgba(143, 184, 224, .14);
      --mm-backdrop: rgba(0, 0, 0, .55);
      --mm-lift: 0 1.6em 4.5em rgba(0, 0, 0, .65);
      --mm-title-shade: .1em .1em 0 rgba(0, 0, 0, .85);
    }
    /* Gojo: black glass over his wallpaper in black, white and gray, with white for what's on. */
    :host([data-skin="gojo"]) {
      --mm-ink: #e9ebf5;
      --mm-sub: rgba(233, 235, 245, .8);
      --mm-head: #f7f8ff;
      --mm-head-sub: rgba(191, 195, 214, .92);
      --mm-panel: linear-gradient(rgba(8, 9, 13, .8), rgba(8, 9, 13, .9)), var(--gj-art, none) center / cover, #08090d;
      --mm-veil: rgba(8, 9, 13, .92);
      --mm-frame: var(--gj-ivory, #e9ebf5);
      --mm-sheen: rgba(247, 248, 255, .12);
      --mm-glass: rgba(0, 0, 0, .44);
      --mm-glass-hi: rgba(34, 36, 46, .62);
      --mm-glass-on: rgba(247, 248, 255, .11);
      --mm-edge: rgba(205, 208, 222, .22);
      --mm-edge-hi: rgba(247, 248, 255, .6);
      --mm-line: rgba(205, 208, 222, .24);
      --mm-lip: inset 0 1px 0 rgba(247, 248, 255, .07);
      --mm-shade: 0 0 transparent;
      --mm-shade-hi: 0 .75em 1.5em -.6em rgba(0, 0, 0, .6);
      --mm-track: rgba(255, 255, 255, .16);
      --mm-track-shade: inset 0 2px 4px rgba(0, 0, 0, .45);
      --mm-on: linear-gradient(180deg, #fff, #cdd0de);
      --mm-on-edge: #f7f8ff;
      --mm-on-ring: rgba(247, 248, 255, .55);
      --mm-bar: rgba(0, 0, 0, .5);
      --mm-bar-shade: inset 0 1px 0 rgba(247, 248, 255, .07);
      --mm-btn: rgba(255, 255, 255, .08);
      --mm-btn-hi: rgba(247, 248, 255, .16);
      --mm-kbd: rgba(255, 255, 255, .1);
      --mm-toast: rgba(10, 11, 15, .96);
      --mm-toast-shade: 0 .75em 2em rgba(0, 0, 0, .55);
      --mm-err: #f4b6ae;
      --mm-focus: #f7f8ff;
      --mm-close-hi: rgba(247, 248, 255, .12);
      --mm-backdrop: rgba(0, 0, 0, .55);
      --mm-lift: 0 1.6em 4.5em rgba(0, 0, 0, .65);
      --mm-title-shade: .1em .1em 0 rgba(0, 0, 0, .85);
    }
    /* Fuji Dusk paints with its own tokens, which reach in here from <html>. */
    :host([data-skin="fuji-dusk"]) {
      --mm-ink: var(--fd-text, #f4f0e7);
      --mm-sub: var(--fd-muted, #b4c1bb);
      --mm-head: var(--fd-text, #f4f0e7);
      --mm-head-sub: var(--fd-muted, #b4c1bb);
      --mm-panel: rgba(23, 34, 34, .97);
      --mm-veil: rgba(23, 34, 34, .95);
      --mm-frame: var(--fd-border, rgba(235, 232, 218, .16));
      --mm-sheen: rgba(255, 255, 241, .1);
      --mm-glass: rgba(255, 255, 255, .045);
      --mm-glass-hi: rgba(255, 255, 255, .085);
      --mm-glass-on: color-mix(in srgb, var(--fd-accent, #ddb47f) 9%, transparent);
      --mm-edge: var(--fd-border, rgba(235, 232, 218, .16));
      --mm-edge-hi: rgba(235, 232, 218, .34);
      --mm-line: var(--fd-border, rgba(235, 232, 218, .16));
      --mm-lip: inset 0 1px 0 rgba(255, 255, 241, .08);
      --mm-shade: 0 0 transparent;
      --mm-shade-hi: 0 .75em 1.5em -.6em rgba(0, 0, 0, .5);
      --mm-track: rgba(255, 255, 255, .14);
      --mm-track-shade: inset 0 2px 4px rgba(0, 0, 0, .35);
      --mm-on: var(--fd-accent, #ddb47f);
      --mm-on-edge: var(--fd-accent, #ddb47f);
      --mm-on-ring: color-mix(in srgb, var(--fd-accent, #ddb47f) 65%, transparent);
      --mm-bar: rgba(255, 255, 255, .045);
      --mm-bar-shade: none;
      --mm-btn: rgba(255, 255, 255, .08);
      --mm-btn-hi: rgba(255, 255, 255, .14);
      --mm-kbd: rgba(255, 255, 255, .08);
      --mm-toast: rgba(23, 34, 34, .96);
      --mm-toast-shade: 0 .75em 2em rgba(0, 0, 0, .5);
      --mm-err: #ffb4a8;
      --mm-focus: var(--fd-accent, #ddb47f);
      --mm-close-hi: rgba(255, 255, 255, .08);
      --mm-backdrop: rgba(10, 18, 18, .6);
      --mm-lift: 0 1.4em 4.5em rgba(0, 0, 0, .55);
      --mm-title-font: 800 1.375em/1.15 var(--mm-font);
      --mm-title-shade: none;
    }
    /* Siq's Theme: obsidian glass with its royal purple (#3f1269) for what's on, and lilac light text. */
    :host([data-skin="dark-purple"]) {
      --mm-ink: #ece4f7;
      --mm-sub: rgba(236, 228, 247, .8);
      --mm-head: #f6f0ff;
      --mm-head-sub: rgba(203, 186, 228, .92);
      --mm-panel: linear-gradient(rgba(20, 12, 30, .94), rgba(12, 7, 19, .97)), #0c0713;
      --mm-veil: rgba(12, 7, 19, .93);
      --mm-frame: #6b3aa8;
      --mm-sheen: rgba(226, 204, 255, .12);
      --mm-glass: rgba(255, 255, 255, .045);
      --mm-glass-hi: rgba(120, 66, 186, .2);
      --mm-glass-on: rgba(63, 18, 105, .55);
      --mm-edge: rgba(190, 160, 232, .2);
      --mm-edge-hi: rgba(206, 176, 247, .6);
      --mm-line: rgba(190, 160, 232, .22);
      --mm-lip: inset 0 1px 0 rgba(226, 204, 255, .07);
      --mm-shade: 0 0 transparent;
      --mm-shade-hi: 0 .75em 1.5em -.6em rgba(0, 0, 0, .6);
      --mm-track: rgba(255, 255, 255, .14);
      --mm-track-shade: inset 0 2px 4px rgba(0, 0, 0, .45);
      --mm-on: linear-gradient(180deg, #8c4fd6, #3f1269);
      --mm-on-edge: #b98af0;
      --mm-on-ring: rgba(185, 138, 240, .6);
      --mm-bar: rgba(0, 0, 0, .45);
      --mm-bar-shade: inset 0 1px 0 rgba(226, 204, 255, .07);
      --mm-btn: rgba(255, 255, 255, .08);
      --mm-btn-hi: rgba(140, 79, 214, .26);
      --mm-kbd: rgba(255, 255, 255, .1);
      --mm-toast: rgba(16, 9, 25, .96);
      --mm-toast-shade: 0 .75em 2em rgba(0, 0, 0, .55);
      --mm-err: #ffb4c8;
      --mm-focus: #cfa8ff;
      --mm-close-hi: rgba(185, 138, 240, .16);
      --mm-backdrop: rgba(6, 2, 12, .58);
      --mm-lift: 0 1.6em 4.5em rgba(0, 0, 0, .65);
      --mm-title-shade: .1em .1em 0 rgba(0, 0, 0, .85);
    }
    * { box-sizing: border-box; }
    button, textarea { font: inherit; color: inherit; }
    [hidden] { display: none !important; }

    dialog {
      padding: 0; margin: auto; border: 0; background: none; color: var(--mm-ink); overflow: visible; max-width: none; max-height: none;
      font: 700 var(--mm-size)/1.35 var(--mm-font); -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
    }
    dialog::backdrop { background: var(--mm-backdrop); }
    dialog[open]::backdrop { animation: mm-fade .24s ease-out; }
    dialog.out::backdrop { animation: mm-fade-out .16s ease-in both; }
    /* No backdrop blur: the game draws behind the menu every frame, so it would be worked out again every frame. */
    .panel {
      position: relative; display: flex; flex-direction: column; width: min(36em, calc(100vw - 32px)); max-height: min(48em, calc(100vh - 32px));
      padding: 1.2em 1.25em 1.1em; border: .15em solid var(--mm-frame); border-radius: .875em;
      background: var(--mm-panel); box-shadow: inset 0 1px 0 var(--mm-sheen), var(--mm-lift);
    }
    .panel:focus { outline: none; }
    dialog[open] .panel { animation: mm-in .3s var(--mm-ease) both; }
    dialog.out .panel { animation: mm-out .16s ease-in both; }
    @keyframes mm-in { from { opacity: 0; transform: translateY(.75em) scale(.98); } }
    @keyframes mm-out { to { opacity: 0; transform: translateY(.4em) scale(.98); } }
    @keyframes mm-fade { from { opacity: 0; } }
    @keyframes mm-fade-out { to { opacity: 0; } }

    header { display: flex; align-items: flex-start; gap: 1em; margin-bottom: 1em; padding-bottom: .9em; border-bottom: 1px solid var(--mm-line); }
    .titles { flex: 1; min-width: 0; }
    h2 { margin: 0; font: var(--mm-title-font); letter-spacing: .01em; color: var(--mm-head); text-shadow: var(--mm-title-shade); }
    .sub { margin: .3em 0 0; font-size: .84em; font-weight: 700; color: var(--mm-head-sub); }
    .close {
      flex: none; display: grid; place-items: center; width: 2.1em; height: 2.1em; margin: -.4em -.45em 0 0; padding: 0; border: 0; border-radius: 50%;
      background: transparent; color: var(--mm-head); cursor: pointer; transition: background-color .15s, transform .15s var(--mm-ease);
    }
    .close:hover { background-color: var(--mm-close-hi); transform: scale(1.06); }
    .close:active { transform: scale(.94); }
    .close svg { width: 1.3em; height: 1.3em; filter: drop-shadow(.08em .1em 0 rgba(0, 0, 0, .2)); }
    :host([data-skin="fuji-dusk"]) .close svg { filter: none; }

    .list {
      --ft: 0em; --fb: 0em;
      min-height: 0; overflow-y: auto; overscroll-behavior: contain; margin: 0 -.6em 0 0; padding: .15em .6em .3em 0;
      scrollbar-width: thin; scrollbar-color: color-mix(in srgb, var(--mm-ink) 35%, transparent) transparent;
    }
    /* Where there's more to scroll, the edge of the list fades out. */
    .list.more-up, .pack .cards.more-up { --ft: 1.6em; }
    .list.more-down, .pack .cards.more-down { --fb: 2.2em; }
    .list.more-up, .list.more-down, .pack .cards.more-up, .pack .cards.more-down {
      -webkit-mask-image: linear-gradient(transparent, #000 var(--ft), #000 calc(100% - var(--fb)), transparent);
      mask-image: linear-gradient(transparent, #000 var(--ft), #000 calc(100% - var(--fb)), transparent);
    }
    .group + .group { margin-top: 1.15em; }
    h3 {
      display: flex; align-items: baseline; gap: .6em; margin: 0 .15em .55em; font-size: .76em; font-weight: 900; letter-spacing: .08em;
      text-transform: uppercase; color: var(--mm-head-sub);
    }
    .count { margin-left: auto; font-weight: 800; letter-spacing: .03em; text-transform: none; opacity: .85; }
    .cards { display: grid; gap: .6em; }
    .themes { grid-template-columns: repeat(auto-fill, minmax(min(100%, 14.5em), 1fr)); }
    .themes > :last-child:nth-child(odd) { grid-column: 1 / -1; }

    .card {
      position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; grid-template-areas: "name btns ctl" "desc btns ctl";
      align-items: center; row-gap: .2em; min-height: 4.1em; padding: .75em .875em;
      border: 1px solid var(--mm-edge); border-radius: .875em; background-color: var(--mm-glass); box-shadow: var(--mm-lip), var(--mm-shade);
      cursor: pointer; -webkit-user-select: none; user-select: none; -webkit-tap-highlight-color: transparent;
      transition: background-color .18s, border-color .18s, box-shadow .2s, transform .2s var(--mm-ease), translate .22s var(--mm-ease);
    }
    .card:hover { background-color: var(--mm-glass-hi); box-shadow: var(--mm-lip), var(--mm-shade-hi); transform: translateY(-1px); }
    .card:active:not(:has(.btn:active)) { transform: scale(.99); transition-duration: .08s; }
    .card:has(input:checked) { background-color: var(--mm-glass-on); border-color: var(--mm-on-ring); }
    .card.fixed { cursor: default; }
    .card.fixed:hover, .card.fixed:active { transform: none; }
    .mod-icon {
      grid-area: art; display: grid; place-items: center; flex: none; align-self: center; pointer-events: none;
      width: 2.7em; height: 2.7em; margin-right: .75em; border-radius: .65em; overflow: hidden;
      color: var(--mm-ink); font-weight: 900; line-height: 1; background: var(--mm-glass-hi);
      box-shadow: inset 0 0 0 1px var(--mm-edge);
    }
    .mod-icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
    header .mod-icon { width: 3.25em; height: 3.25em; margin: 0; border-radius: .8em; }
    .mods .card { grid-template-columns: auto minmax(0, 1fr) auto auto; grid-template-areas: "art name btns ctl" "art desc btns ctl"; }
    .mods .card.has-cmds { grid-template-areas: "art name btns ctl" "art desc btns ctl" "cmds cmds cmds cmds"; }
    .themes .mod-icon { width: 2.25em; height: 2.25em; margin-right: .55em; border-radius: .55em; }
    .themes .card { grid-template-columns: auto minmax(0, 1fr) auto; grid-template-areas: "art name ctl" "art desc ctl"; }
    .themes .card.has-btns { grid-template-areas: "art name ctl" "art desc ctl" "btns btns btns"; }
    .themes .card.has-cmds { grid-template-areas: "art name ctl" "art desc ctl" "cmds cmds cmds"; }
    .themes .card.has-btns.has-cmds { grid-template-areas: "art name ctl" "art desc ctl" "btns btns btns" "cmds cmds cmds"; }
    .name { grid-area: name; align-self: end; min-width: 0; font-size: 1.03em; font-weight: 800; line-height: 1.25; overflow-wrap: anywhere; }
    .ver { margin-left: .45em; font-size: .78em; font-weight: 700; color: var(--mm-sub); }
    .desc {
      grid-area: desc; align-self: start; min-width: 0; font-size: .78em; font-weight: 600; line-height: 1.35; color: var(--mm-sub);
      display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden;
    }
    .desc.err { color: var(--mm-err); -webkit-line-clamp: 6; }
    .btns { grid-area: btns; display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: .45em; margin-left: .75em; }
    .btns:empty { display: none; }
    .themes .btns { justify-content: flex-start; margin: .5em 0 0; }
    .ctl { grid-area: ctl; display: flex; align-items: center; margin-left: .875em; }
    .cmds { grid-area: cmds; display: flex; flex-wrap: wrap; gap: .45em; margin-top: .5em; padding-top: .6em; border-top: 1px solid var(--mm-line); }
    /* With two mods or more, each card can be dragged to another place in the list. The grip says so, and on a touch
       screen it's where a finger takes the card (elsewhere a finger scrolls the list). */
    .grip { display: none; }
    .mods.sortable .card { grid-template-columns: auto auto minmax(0, 1fr) auto auto; grid-template-areas: "grip art name btns ctl" "grip art desc btns ctl"; }
    .mods.sortable .card.has-cmds { grid-template-areas: "grip art name btns ctl" "grip art desc btns ctl" "grip cmds cmds cmds cmds"; }
    /* Keep the icon and title together when a script has several actions or the list is narrow. */
    .mods { container-type: inline-size; }
    .mods .card:has(.btns > :nth-child(3)) .btns { grid-area: auto / 1 / auto / -1; justify-content: flex-start; margin: .4em 0 0; }
    @container (max-width: 27em) {
      .mods .card.has-btns .btns { grid-area: auto / 1 / auto / -1; justify-content: flex-start; margin: .4em 0 0; }
    }
    .mods.sortable .grip {
      grid-area: grip; display: block; align-self: center; width: .6em; height: 1em; margin: 0 .7em 0 -.15em; color: var(--mm-sub);
      opacity: .45; cursor: grab; touch-action: none; transition: opacity .15s;
    }
    .mods.sortable .card:hover .grip, .mods .card.dragging .grip { opacity: .95; }
    .grip svg { display: block; width: 100%; height: 100%; fill: currentColor; }
    .mods .card.dragging, .mods .card.dragging:active { z-index: 1; transform: scale(1.02); background-color: var(--mm-glass-hi); box-shadow: var(--mm-lip), var(--mm-shade-hi); }
    .mods .card.dragging { transition: background-color .18s, border-color .18s, box-shadow .2s, transform .2s var(--mm-ease); }
    .mods.settle .card { transition: none; }
    .panel.sorting, .panel.sorting *, .panel.sorting .grip { cursor: grabbing; }
    input { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; pointer-events: none; }

    .switch, .radio { flex: none; position: relative; background-color: var(--mm-track); box-shadow: var(--mm-track-shade); }
    .switch { width: 2.875em; height: 1.625em; border-radius: 999px; }
    .radio { width: 1.5em; height: 1.5em; border-radius: 50%; }
    /* The "on" fill fades in over the track, so the colour change is as smooth as the knob. */
    .switch::before, .radio::before {
      content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--mm-on);
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, .15), 0 0 0 1px var(--mm-on-edge); opacity: 0; transition: opacity .2s;
    }
    .switch::after, .radio::after { content: ""; position: absolute; border-radius: 50%; background: var(--mm-knob); box-shadow: 0 2px 5px rgba(0, 0, 0, .25); }
    .switch::after { top: .1875em; left: .1875em; width: 1.25em; height: 1.25em; transition: transform .28s var(--mm-spring); }
    .radio::after { inset: .42em; transform: scale(0); transition: transform .24s var(--mm-spring); }
    input:checked + .switch::before, input:checked + .radio::before { opacity: 1; }
    input:checked + .switch::after { transform: translateX(1.25em); }
    input:checked + .radio::after { transform: scale(1); }
    input:focus-visible + .switch, input:focus-visible + .radio, button:focus-visible { outline: 2px solid var(--mm-focus); outline-offset: 3px; }
    /* Gojo's "on" fill is white, which would swallow the white knob, so the knob turns dark while it sits on the fill. */
    :host([data-skin="gojo"]) .switch::after { transition: transform .28s var(--mm-spring), background-color .2s; }
    :host([data-skin="gojo"]) .radio::after { transition: transform .24s var(--mm-spring), background-color .2s; }
    :host([data-skin="gojo"]) input:checked + .switch::after, :host([data-skin="gojo"]) input:checked + .radio::after { background-color: #0c0c11; }

    .btn {
      flex: none; display: inline-flex; align-items: center; justify-content: center; gap: .45em; height: 2.2em; padding: 0 .9em;
      border: 1px solid var(--mm-edge); border-radius: .6em; background-color: var(--mm-btn); color: var(--mm-ink);
      font-size: .82em; font-weight: 900; white-space: nowrap; cursor: pointer;
      transition: background-color .15s, border-color .15s, color .15s, opacity .15s, transform .12s var(--mm-ease);
    }
    .btn:hover { background-color: var(--mm-btn-hi); border-color: var(--mm-edge-hi); }
    .btn:active { transform: translateY(1px); }
    .btn:disabled { opacity: .55; cursor: default; transform: none; }
    .btn.quiet { background-color: transparent; border-color: transparent; color: var(--mm-sub); }
    .btn.quiet:hover { background-color: var(--mm-glass-hi); border-color: var(--mm-edge); color: var(--mm-ink); }
    .btn.danger, .btn.danger:hover { background-color: var(--mm-btn); border-color: currentColor; color: var(--mm-err); }
    .btn.cmd { height: 2em; padding: 0 .8em; font-size: .76em; }

    .empty {
      display: grid; justify-items: center; gap: .9em; padding: 1.8em 1.2em; border: 1px dashed var(--mm-edge); border-radius: .875em;
      text-align: center; font-size: .9em; color: var(--mm-head-sub);
    }
    .empty p { margin: 0; max-width: 26em; }

    .add, .pack, .edit { min-height: 0; overflow-y: auto; }
    /* A long file of mods scrolls its rows, so the note above them and the buttons under them stay in view. */
    .pack { display: flex; flex-direction: column; }
    .pack .addbox { display: flex; flex-direction: column; min-height: 0; }
    .pack .cards {
      --ft: 0em; --fb: 0em;
      grid-auto-rows: max-content; min-height: 6em; overflow-y: auto; overscroll-behavior: contain; margin: 0 -.5em 0 0; padding: .15em .5em .3em 0;
      scrollbar-width: thin; scrollbar-color: color-mix(in srgb, var(--mm-ink) 35%, transparent) transparent;
    }
    /* A script's code gets a wider panel and a box that doesn't wrap its lines. */
    .panel.wide { width: min(54em, calc(100vw - 32px)); }
    .edit textarea {
      height: min(32em, calc(100vh - 25em - 40px)); min-height: 8em; max-height: none;
      white-space: pre; overflow-wrap: normal; overflow: auto; tab-size: 2;
    }
    .addbox {
      display: grid; gap: .75em; padding: .875em; border: 1px solid var(--mm-edge); border-radius: .875em;
      background-color: var(--mm-glass); box-shadow: var(--mm-lip), var(--mm-shade);
    }
    .addnote, .addmsg { margin: 0; font-size: .84em; line-height: 1.4; }
    .addnote { font-weight: 700; color: var(--mm-sub); }
    .addmsg { font-weight: 800; }
    .addmsg:empty { display: none; }
    .addmsg.warn { color: var(--mm-err); }
    textarea {
      display: block; width: 100%; min-height: 10em; max-height: 24em; resize: vertical; margin: 0; padding: .7em .8em;
      border: 1px solid var(--mm-edge); border-radius: .6em; outline: none; background-color: var(--mm-btn); color: var(--mm-ink);
      font: 600 .8em/1.45 ui-monospace, Consolas, monospace; scrollbar-width: thin; transition: border-color .15s, box-shadow .15s, opacity .15s;
    }
    textarea::placeholder { color: var(--mm-sub); opacity: 1; }
    textarea:focus { border-color: var(--mm-edge-hi); box-shadow: 0 0 0 3px color-mix(in srgb, var(--mm-focus) 22%, transparent); }
    textarea[aria-invalid="true"] { border-color: var(--mm-err); }
    textarea:read-only { opacity: .65; }
    .addbar { display: flex; align-items: center; gap: .6em; }
    .grow { flex: 1; }
    .go { min-width: 5.5em; }
    .go.busy::before {
      content: ""; flex: none; width: .95em; height: .95em; border-radius: 50%; border: .17em solid currentColor; border-right-color: transparent;
      animation: mm-spin .7s linear infinite;
    }
    @keyframes mm-spin { to { transform: rotate(1turn); } }
    .drop {
      position: absolute; inset: .45em; z-index: 2; display: grid; place-items: center; padding: 1em;
      border: 2px dashed var(--mm-edge-hi); border-radius: .7em; background: var(--mm-veil); color: var(--mm-head);
      font-size: 1.05em; font-weight: 900; text-align: center; opacity: 0; visibility: hidden; pointer-events: none;
      transition: opacity .15s, visibility .15s;
    }
    .panel.dropping .drop { opacity: 1; visibility: visible; }

    /* When the buttons don't fit beside the version and some room for a message, they go on a row of their own. The
       message's room doesn't depend on the message, so the buttons don't move when one shows. */
    footer {
      display: flex; flex-wrap: wrap; align-items: center; gap: .45em .6em; margin-top: 1em; padding: .5em .5em .5em .875em;
      border: 1px solid var(--mm-edge); border-radius: 1em; background: var(--mm-bar); box-shadow: var(--mm-bar-shade);
      font-size: .875em; font-weight: 900;
    }
    .mmver { flex: none; }
    .hint { flex: 1 1 8em; min-width: 0; font-size: .9em; font-weight: 700; color: var(--mm-sub); }
    .tools { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: .45em .6em; margin-left: auto; }
    .hint.warn { color: var(--mm-err); }
    .addbtn[aria-expanded="true"] { background-color: var(--mm-glass-on); border-color: var(--mm-edge-hi); }
    .key { padding-right: .35em; }
    kbd {
      display: inline-grid; place-items: center; min-width: 1.75em; height: 1.6em; padding: 0 .4em; border-radius: .35em;
      border: 1px solid color-mix(in srgb, var(--mm-ink) 30%, transparent); border-bottom-width: 2px; background: var(--mm-kbd);
      font: 900 1.05em/1 var(--mm-font); color: var(--mm-ink);
    }
    /* A one-character symbol key gets a typewriter face. \` and ' sit so high and small in any font that they're drawn
       as a stroke in the middle of the key instead; the character itself stays there for screen readers. */
    kbd { position: relative; }
    kbd span { display: inline-block; font: 700 1.2em/1 ui-monospace, Consolas, monospace; }
    kbd.mark::before { content: ""; width: .13em; height: .55em; border-radius: .1em; background: currentColor; }
    kbd.grave::before { transform: rotate(-38deg); }
    kbd.mark span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    .key.listening { border-color: var(--mm-on-edge); background-color: var(--mm-glass-on); }
    .key.listening kbd { color: var(--mm-on-edge); animation: mm-blink 1s ease-in-out infinite; }
    @keyframes mm-blink { 50% { opacity: .35; } }

    .toast {
      position: fixed; inset: 1.2em auto auto 50%; transform: translateX(-50%); margin: 0; display: none;
      max-width: min(30em, calc(100vw - 32px)); padding: .75em 1.15em; border: 1px solid var(--mm-edge); border-radius: .9em;
      background: var(--mm-toast); color: var(--mm-ink); font: 800 var(--mm-size)/1.35 var(--mm-font);
      box-shadow: var(--mm-toast-shade); overflow: visible; -webkit-font-smoothing: antialiased;
    }
    .toast.show { display: block; animation: mm-toast-in .32s var(--mm-ease) both; }
    .toast.hide { animation: mm-toast-out .2s ease-in both; }
    @keyframes mm-toast-in { from { opacity: 0; transform: translate(-50%, -.7em) scale(.97); } }
    @keyframes mm-toast-out { to { opacity: 0; transform: translate(-50%, -.5em) scale(.97); } }
    .probe { display: none; color: color-mix(in srgb, var(--mm-ink), transparent 0%); }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after, dialog::backdrop { transition: none !important; animation: none !important; }
    }
  `;

  let host, shadow, dialog, panel, listEl, themeGroup, modGroup, themeBox, modBox, countEl, emptyEl, keyBtn, keyCap, hintEl, toastEl, probe;
  let addView, addBtn, checkBtn, codeBox, addMsg, goBtn, pickBtn, launcher, toastTimer = 0, closing = 0, listening = false;
  let editView, editTitle, editIntro, editBox, editMsg, saveBtn, discardBtn, editing = "", draft = null, discarding = 0;
  let packView, packIntro, packList, packMsg, packGo, packCancel, exportBtn, pack = null;
  let adding = false, busy = false, checking = false, removing = null, inputs = 0, dragDepth = 0, drag = null, dropped = false;
  const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const calm = () => !!motion?.matches;

  function buildUi() {
    if (host || !document.body) return !!host;
    if (current !== MENU) return within(MENU, buildUi, null, []);
    host = document.createElement("div");
    host.id = "ss-mod-menu";
    shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>${CSS}</style>
      <dialog aria-labelledby="mm-title" aria-describedby="mm-sub">
        <div class="panel" tabindex="-1" autofocus>
          <header>
            <span class="mod-icon" aria-hidden="true"></span>
            <div class="titles">
              <h2 id="mm-title">Mod Menu</h2>
              <p class="sub" id="mm-sub">Switch themes and turn mods on or off. No reload needed.</p>
            </div>
            <button type="button" class="close" data-sound="" aria-label="Close" title="Close (Esc)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          </header>
          <div class="list">
            <section class="group" hidden>
              <h3 id="mm-themes">Theme</h3>
              <div class="cards themes" role="radiogroup" aria-labelledby="mm-themes"></div>
            </section>
            <section class="group" hidden>
              <h3><span id="mm-mods">Mods</span><span class="count"></span></h3>
              <div class="cards mods" role="group" aria-labelledby="mm-mods"></div>
            </section>
            <div class="empty" hidden>
              <p>No mods yet. Add a script, or install a theme or a mod that works with the Mod Menu.</p>
              <button type="button" class="btn" data-add data-sound="ui_toggletab">Add a script</button>
            </div>
          </div>
          <section class="add" hidden>
            <h3 id="mm-add-title">Add a script</h3>
            <div class="addbox">
              <p class="addnote">Paste a link to a .user.js file (raw GitHub, a GitHub file page or Greasy Fork), or the whole script. You can also drop the file here. A mods file someone exported works the same way.</p>
              <textarea spellcheck="false" autocomplete="off" placeholder="https://…/my-script.user.js" aria-labelledby="mm-add-title"></textarea>
              <p class="addmsg" role="status"></p>
              <div class="addbar">
                <button type="button" class="btn pick">Choose file</button>
                <span class="grow"></span>
                <button type="button" class="btn quiet cancel" data-sound="ui_toggletab">Cancel</button>
                <button type="button" class="btn go" data-sound="" title="Ctrl+Enter">Add</button>
              </div>
            </div>
            <input type="file" accept=".js,.json,text/javascript,application/javascript,application/json" hidden>
          </section>
          <section class="pack" hidden>
            <h3 id="mm-pack-title">Import mods</h3>
            <div class="addbox">
              <p class="addnote"></p>
              <div class="cards" role="list" aria-labelledby="mm-pack-title"></div>
              <p class="addmsg" role="status"></p>
              <div class="addbar">
                <span class="grow"></span>
                <button type="button" class="btn quiet cancel" data-sound="ui_toggletab">Cancel</button>
                <button type="button" class="btn go" data-sound=""></button>
              </div>
            </div>
          </section>
          <section class="edit" hidden>
            <h3 id="mm-edit-title">Edit script</h3>
            <div class="addbox">
              <p class="addnote"></p>
              <textarea spellcheck="false" autocomplete="off" autocapitalize="off" aria-labelledby="mm-edit-title"></textarea>
              <p class="addmsg" role="status"></p>
              <div class="addbar">
                <button type="button" class="btn copy" title="Copy the whole script, with any changes not saved yet">Copy</button>
                <span class="grow"></span>
                <button type="button" class="btn quiet cancel" data-sound="">Cancel</button>
                <button type="button" class="btn go" data-sound="" title="Ctrl+S">Save</button>
              </div>
            </div>
          </section>
          <footer>
            <span class="mmver">Mod Menu v${VERSION}</span>
            <span class="hint" role="status"></span>
            <div class="tools">
              <button type="button" class="btn checkbtn" data-sound="ui_toggletab" hidden>Check for updates</button>
              <button type="button" class="btn exportbtn" title="Save all your mods in one file someone else can import" hidden>Export</button>
              <button type="button" class="btn addbtn" data-sound="ui_toggletab" aria-expanded="false">Add script</button>
              <button type="button" class="btn key" title="Change the key that opens this menu">Hotkey <kbd></kbd></button>
            </div>
          </footer>
          <div class="drop" aria-hidden="true">Drop the script or mods file to add it</div>
        </div>
      </dialog>
      <div class="toast" popover="manual" role="status"></div>
      <i class="probe"></i>`;
    const q = s => shadow.querySelector(s);
    showIcon(q("header .mod-icon"), ICONS["mod-menu"], "Mod Menu");
    dialog = q("dialog");
    panel = q(".panel");
    listEl = q(".list");
    [themeGroup, modGroup] = shadow.querySelectorAll(".group");
    themeBox = q(".themes");
    modBox = q(".mods");
    countEl = q(".count");
    emptyEl = q(".empty");
    keyBtn = q(".key");
    keyCap = keyBtn.querySelector("kbd");
    hintEl = q(".hint");
    toastEl = q(".toast");
    probe = q(".probe");
    addView = q(".add");
    addBtn = q(".addbtn");
    checkBtn = q(".checkbtn");
    codeBox = q("textarea");
    addMsg = q(".addmsg");
    goBtn = q(".go");
    pickBtn = q(".pick");
    const fileIn = q("input[type=file]");
    editView = q(".edit");
    const eq = s => editView.querySelector(s);
    editTitle = eq("h3");
    editIntro = eq(".addnote");
    editBox = eq("textarea");
    editMsg = eq(".addmsg");
    saveBtn = eq(".go");
    discardBtn = eq(".cancel");
    packView = q(".pack");
    const pq = s => packView.querySelector(s);
    packIntro = pq(".addnote");
    packList = pq(".cards");
    packMsg = pq(".addmsg");
    packGo = pq(".go");
    packCancel = pq(".cancel");
    exportBtn = q(".exportbtn");

    // Keys pressed inside the open menu stay out of the game. Once it closes, they reach the game,
    // even while the browser hasn't moved focus out of the menu yet.
    for (const type of ["keydown", "keyup", "keypress"]) host.addEventListener(type, e => { if (dialog.open) e.stopPropagation(); });
    // Every button in the menu clicks, keyboard presses included. One with a sound of its own names it in
    // data-sound; an empty one leaves it to what the button does (closing, adding).
    shadow.addEventListener("click", e => {
      const b = e.target.closest?.("button"), s = b && (b.dataset.sound ?? "ui_click");
      if (s && !b.disabled) sound(s);
    });
    q(".close").addEventListener("click", () => close());
    // A click outside the panel lands on the dialog itself (its backdrop). One that started inside the panel,
    // like selecting text in the Add box and letting go outside, doesn't close it.
    let downOutside = false;
    dialog.addEventListener("pointerdown", e => { downOutside = e.target === dialog; });
    dialog.addEventListener("click", e => { if (e.target === dialog && downOutside) close(); });
    dialog.addEventListener("cancel", e => {
      e.preventDefault();
      back();
    });
    dialog.addEventListener("close", () => {
      dragEnd(false);
      clearTimeout(closing);
      closing = 0;
      dialog.classList.remove("out");
      stopListening();
      if (!busy) {
        pack = null;
        showAdd(false);
        showEdit(null);
      }
    });
    keyBtn.addEventListener("click", () => listening ? stopListening() : startListening());
    listEl.addEventListener("change", e => {
      const t = e.target;
      sound("ui_onchange");
      if (t.name === "mm-theme") morph(() => setTheme(t.value));
      else if (t.dataset.id) setEnabled(t.dataset.id, t.checked);
    });
    listEl.addEventListener("click", e => {
      const b = e.target.closest?.("button");
      if (!b) return;
      e.preventDefault();
      const d = b.dataset;
      if ("add" in d) return showAdd(true);
      const m = mods.get(d.settings || d.reload || d.remove || d.update || d.edit || d.of);
      if (!m) return;
      if (d.reload) return location.reload();
      if (d.remove) return removeClicked(m);
      if (d.update) return updateClicked(m);
      if (d.edit) return showEdit(m);
      // A mod's settings or command opens over the game, so the menu gets out of the way at once.
      close(true);
      if (d.cmd) return runCommand(m, d.cmd);
      let opened = false;
      const s = settingsOf(m);
      try { opened = !!s && within(s === m.def ? MENU : m.run, s.openSettings, s, []) !== false; } catch (err) { console.warn("[Mod Menu]", m.name, err); }
      if (!opened) toast(`${m.name} settings open from the home screen.`);
    });
    // A description cut short shows in full on hover.
    listEl.addEventListener("pointerover", e => {
      const d = e.target.closest?.(".desc");
      if (d) d.title = d.scrollHeight > d.clientHeight + 1 ? d.textContent : "";
    });
    // Dragging a mod to another place (see "Putting the mods in order").
    modBox.addEventListener("pointerdown", dragDown);
    shadow.addEventListener("pointermove", e => {
      const d = drag;
      if (!d || e.pointerId !== d.id) return;
      d.cy = e.clientY;
      if (!d.live) {
        if (Math.abs(d.cy - d.y0) < 6) return;
        dragLive();
      }
      dragMove();
    });
    shadow.addEventListener("pointerdown", () => { dropped = false; }, true);
    shadow.addEventListener("pointerup", e => {
      if (drag && e.pointerId === drag.id) dragEnd(true, true);
      else if (dropped) setTimeout(() => { dropped = false; });
    });
    shadow.addEventListener("pointercancel", e => { if (drag && e.pointerId === drag.id) dragEnd(false); });
    shadow.addEventListener("lostpointercapture", e => { if (drag?.live && e.pointerId === drag.id) dragEnd(false); });
    shadow.addEventListener("click", e => {
      if (!dropped) return;
      dropped = false;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    modBox.addEventListener("keydown", e => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.key !== "ArrowUp" && e.key !== "ArrowDown") || drag) return;
      const c = e.target.closest?.(".card");
      if (!c || c.parentNode !== modBox) return;
      e.preventDefault();
      moveCard(c, e.key === "ArrowUp" ? -1 : 1);
    });
    listEl.addEventListener("scroll", () => {
      edges();
      if (drag?.live) dragMove();
    }, { passive: true });
    new ResizeObserver(() => edges()).observe(listEl);
    packList.addEventListener("scroll", () => edges(packList), { passive: true });
    new ResizeObserver(() => edges(packList)).observe(packList);

    addBtn.addEventListener("click", () => showAdd(!adding));
    checkBtn.addEventListener("click", checkUpdates);
    exportBtn.addEventListener("click", exportMods);
    packGo.addEventListener("click", importPack);
    packCancel.addEventListener("click", () => showPack(null));
    packList.addEventListener("click", e => {
      const b = e.target.closest?.("button[data-install]");
      if (b) installClicked(pack?.rows[+b.dataset.install]);
    });
    q(".cancel").addEventListener("click", () => showAdd(false));
    pickBtn.addEventListener("click", () => fileIn.click());
    fileIn.addEventListener("change", () => {
      const f = fileIn.files[0];
      fileIn.value = "";
      if (f) addFrom(f);
    });
    goBtn.addEventListener("click", () => addFrom(codeBox.value));
    eq(".copy").addEventListener("click", copyCode);
    discardBtn.addEventListener("click", cancelEdit);
    saveBtn.addEventListener("click", saveEdit);
    editBox.addEventListener("input", edited);
    // Ctrl+S saves anywhere in the Edit view, instead of the browser saving the page.
    editView.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.code === "KeyS" || e.key === "Enter")) { e.preventDefault(); saveEdit(); }
    });
    codeBox.addEventListener("keydown", e => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); addFrom(codeBox.value); }
    });
    codeBox.addEventListener("input", () => {
      if (!codeBox.hasAttribute("aria-invalid")) return;
      codeBox.removeAttribute("aria-invalid");
      addNote("");
    });
    // A .user.js file dropped anywhere on the menu is added. While one is dragged over it, the menu says so.
    const files = e => !!e.dataTransfer?.types?.includes("Files");
    const dropping = on => { dragDepth = on ? dragDepth : 0; panel.classList.toggle("dropping", on); };
    panel.addEventListener("dragenter", e => { if (files(e) && !busy) { dragDepth++; dropping(true); } });
    panel.addEventListener("dragleave", e => { if (files(e) && --dragDepth <= 0) dropping(false); });
    panel.addEventListener("dragover", e => {
      if (!files(e)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = busy ? "none" : "copy";
    });
    panel.addEventListener("drop", e => {
      dropping(false);
      const f = e.dataTransfer?.files[0];
      if (!f) return;
      e.preventDefault();
      addFrom(f);
    });
    document.body.appendChild(host);
    paint();
    return true;
  }

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const updates = new Map();
  const button = (cls, text, data, title) => {
    const b = el("button", "btn" + (cls ? " " + cls : ""), text);
    b.type = "button";
    Object.assign(b.dataset, data);
    if (title) b.title = title;
    return b;
  };
  // Six dots: the handle a mod's card is dragged by.
  let gripModel = null;
  const grip = () => {
    if (!gripModel) {
      const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", "0 0 6 10");
      svg.setAttribute("aria-hidden", "true");
      for (const [cx, cy] of [[1, 1], [5, 1], [1, 5], [5, 5], [1, 9], [5, 9]]) {
        const dot = svg.appendChild(document.createElementNS(NS, "circle"));
        dot.setAttribute("cx", cx);
        dot.setAttribute("cy", cy);
        dot.setAttribute("r", "1");
      }
      gripModel = el("span", "grip");
      gripModel.title = "Drag to move it. Alt+Up and Alt+Down move it too.";
      gripModel.appendChild(svg);
    }
    return gripModel.cloneNode(true);
  };
  // The menu can't read another userscript manager's headers. Bundle the public mods' artwork
  // for registrations by ID, and prefer the script's own embedded icon when one is available.
  const ICONS = Object.freeze({
    none: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMxMTkyYmMiLz48cGF0aCBmaWxsPSIjZmZmIiBzdHJva2U9IiMwYzU3NmYiIHN0cm9rZS13aWR0aD0iMyIgZD0iTTMyIDdDMjEgNyAxMSAyNyAxMSAzOGEyMSAyMCAwIDAgMCA0MiAwQzUzIDI3IDQzIDcgMzIgN1oiLz48Y2lyY2xlIGN4PSIzMiIgY3k9IjM4IiByPSIxMiIgZmlsbD0iI2ZmOTgwMCIvPjxlbGxpcHNlIGN4PSIyOCIgY3k9IjM0IiByeD0iNCIgcnk9IjMiIGZpbGw9IiNmZmU4YTQiLz48L3N2Zz4=",
    "mod-menu": "data:image/png;base64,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",
    "better-hud": "data:image/png;base64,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",
    "smoke-logo": "data:image/png;base64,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",
    "gun-sounds": "data:image/png;base64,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",
    "crosshair-mod": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij4NCiAgPHJlY3QgeD0iNCIgeT0iNCIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iMTQiIGZpbGw9IiMwQzU3NkYiIHN0cm9rZT0iIzJkYjhkNCIgc3Ryb2tlLXdpZHRoPSI0Ii8+DQogIDxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjE0IiBmaWxsPSJub25lIiBzdHJva2U9IiMyZGI4ZDQiIHN0cm9rZS13aWR0aD0iMyIgb3BhY2l0eT0iMC40NSIvPg0KICA8ZyBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iNC41IiBzdHJva2UtbGluZWNhcD0icm91bmQiPg0KICAgIDxsaW5lIHgxPSIzMiIgeTE9IjExIiB4Mj0iMzIiIHkyPSIyMiIvPg0KICAgIDxsaW5lIHgxPSIzMiIgeTE9IjQyIiB4Mj0iMzIiIHkyPSI1MyIvPg0KICAgIDxsaW5lIHgxPSIxMSIgeTE9IjMyIiB4Mj0iMjIiIHkyPSIzMiIvPg0KICAgIDxsaW5lIHgxPSI0MiIgeTE9IjMyIiB4Mj0iNTMiIHkyPSIzMiIvPg0KICA8L2c+DQogIDxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjQiIGZpbGw9IiNGQUI3MDQiLz4NCjwvc3ZnPg0K",
    "stats-mod": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIyOSIgZmlsbD0iIzBiOTNiZCIgc3Ryb2tlPSIjMEM1NzZGIiBzdHJva2Utd2lkdGg9IjQiLz48ZyBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjIuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMy42IDMzLjYpIHNjYWxlKDEuOSkgdHJhbnNsYXRlKC0xMiAtMTIpIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1vcGFjaXR5PSIuMyIgZD0iTTMuNSAxMkE4LjUgOC41IDAgMSAxIDYgMThNMSA5LjZsMi41IDIuN0w2IDkuNk0xMiA3LjZWMTJsMyAyIi8+PHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzIgMzIpIHNjYWxlKDEuOSkgdHJhbnNsYXRlKC0xMiAtMTIpIiBzdHJva2U9IiNmZmYiIGQ9Ik0zLjUgMTJBOC41IDguNSAwIDEgMSA2IDE4TTEgOS42bDIuNSAyLjdMNiA5LjZNMTIgNy42VjEybDMgMiIvPjwvZz48L3N2Zz4K",
    "valorant-kill-sounds": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMwZjE5MjMiLz48cGF0aCBkPSJNOSAxNXYxM2wyMiAyMmgxNHoiIGZpbGw9IiNmZjQ2NTUiLz48cGF0aCBkPSJNNTUgMTUgMzcgMzdoMTFsNy04LjV6IiBmaWxsPSIjZmY0NjU1Ii8+PC9zdmc+",
    "valorant-sensitivity": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMwZjE5MjMiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5LjYgMCkgc2NhbGUoLjcpIiBmaWxsPSIjZmY0NjU1Ij48cGF0aCBkPSJNOSAxNXYxM2wyMiAyMmgxNHoiLz48cGF0aCBkPSJNNTUgMTUgMzcgMzdoMTFsNy04LjV6Ii8+PC9nPjx0ZXh0IHg9IjMyIiB5PSI1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgdGV4dExlbmd0aD0iNDYiIGxlbmd0aEFkanVzdD0ic3BhY2luZ0FuZEdseXBocyIgZm9udC1mYW1pbHk9IkFyaWFsLEhlbHZldGljYSxzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iOTAwIiBmb250LXNpemU9IjE1IiBmaWxsPSIjZWNlOGUxIj5TRU5TPC90ZXh0Pjwvc3ZnPg==",
    "shellstrike": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADpUlEQVR42s1X3WsUVxSPu5OmIgh9ktaHBhqEyM7MzmRjSpvd+JGKH5jqQz8CpeQtDypWaZKdmRTxxbwogmBAiP+C0AcflfwBefSpLy0tPq7duonuzr2TXznn3rkzES0bG3UXDnP33HPP+d3fOffMnb6+Ln9DQ2N7S677Q8lxV2zHXbOdcsN2yomWBulojmzItm+nfrZt2yooB0KXkvAa27b/V3DHcW9sI+grhXy80a41zdgZcde6ZsNxnKrOL3ZYGuS7i52/leAGxH8ysbO0vz4db63g3rgwNfV4p5JPhT7nWFz8BUIINhivTrBURsdQrR1m3emTE1h99AC3bl7D12cmWffleM04Ha9NYOzzL7oCQDFNh6PG0el0IIVgAFJIHpPMzc1DSsmLVh/9Csf1UBkdxdmzx1m3qedI4jiGiEXXzYo7JrVOUiRJwgEpwMrKPSRSMph6EDKA1Yf38eTPxzg3dQRfTVYxdeYYyp7Pc27Z1wAU+G7TQLEN/bybzU3jkJ4smpGZmW9wd3mJAeadkE2qIwa2BYDSkB69OO6g3W6rFOjgiUxw6afLSKTAqVNHsHz7Oq5d/RmVioM7t5dQn5s1gAmE0Cnc1pFMGw8t5BxqAEKP5xcC3hUFGPz0E0xPT+H7b09j8liVnaSpUusVW3H3ddDoy7/l2p0Og6DxP8/W0Ww2cfFKgKfNpln08b6PMDi43/xvtTZ4vtVax/MXL9Ba38Cz1gZs18NBv4aDIzUM+xPqWTmK4ZGj+CDsmELMAOg8FusCViRRDARK7ggKgWBdIZTY8+MaCvUYRZJIsNCawkKMXXMx+hck27MuiFEMZeYzkCiGKTPeFgCNVMnOtQMKooD5Suf6bENOPzz/Owai5wyUbRmwhDUvdBBPPV11OszYFLCXT0Ha/z1Y9RhWlDCQLE++2UnqbPfsb/js0HcZgFCgUBco0q4DyYxYYVYHBQIXdmDV2y8BcNdyx9AzAWlxnq5izhmNLaZfmhQwgAWBwrxigtKQgktZI7GCrSngY5g2IjaMshyS0wPOCZWaHAP9UYKBC39g4NLfbE86CkasMQuRSgHXjqkHmac9A0CNKG3FKke+2h2lIsx2kO2mzAEGLv6lQUrFWCQM7ZZmxQpiWIsyY0CzZgVJWhuJubwSFWRccnw96fO45Kqnnep1IZb0vCoqb8ua1K6U+79l7Proj+LsZdQTr+P3fiHpiStZT1xK3/u1vCc+THri06xnPk7fxef5v7HX9wQKlzDlAAAAAElFTkSuQmCC",
    "cherry-blossom": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzIgMzIpIj48ZyBpZD0icCI+PHBhdGggZD0iTTAtNEMtOS04LTEzLTIwLTgtMjctNS0zMC0yLTI4IDAtMjQgMi0yOCA1LTMwIDgtMjcgMTMtMjAgOS04IDAtNFoiIGZpbGw9IiNmN2E4YzgiIHN0cm9rZT0iI2EyNGQ4MCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTAtOFYtMjAiIHN0cm9rZT0iI2U1N2FhOCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L2c+PHVzZSBocmVmPSIjcCIgdHJhbnNmb3JtPSJyb3RhdGUoNzIpIi8+PHVzZSBocmVmPSIjcCIgdHJhbnNmb3JtPSJyb3RhdGUoMTQ0KSIvPjx1c2UgaHJlZj0iI3AiIHRyYW5zZm9ybT0icm90YXRlKDIxNikiLz48dXNlIGhyZWY9IiNwIiB0cmFuc2Zvcm09InJvdGF0ZSgyODgpIi8+PGNpcmNsZSByPSI2IiBmaWxsPSIjZmZkMTY2IiBzdHJva2U9IiNhMjRkODAiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=",
    "blossom-v4": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3QgeD0iMiIgeT0iMiIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiByeD0iMTQiIGZpbGw9IiMxMTEiIHN0cm9rZT0iI2Y5YjViNSIgc3Ryb2tlLXdpZHRoPSIzIi8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzEgMzQpIj48ZyBpZD0icCI+PHBhdGggZD0iTTAtM0MtOC03LTEyLTE3LTctMjMtNC0yNi0yLTI0IDAtMjAgMi0yNCA0LTI2IDctMjMgMTItMTcgOC03IDAtM1oiIGZpbGw9IiNmOWI1YjUiIHN0cm9rZT0iIzViMTczMCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTAtN1YtMTYiIHN0cm9rZT0iI2ZlYzVlNSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L2c+PHVzZSBocmVmPSIjcCIgdHJhbnNmb3JtPSJyb3RhdGUoNzIpIi8+PHVzZSBocmVmPSIjcCIgdHJhbnNmb3JtPSJyb3RhdGUoMTQ0KSIvPjx1c2UgaHJlZj0iI3AiIHRyYW5zZm9ybT0icm90YXRlKDIxNikiLz48dXNlIGhyZWY9IiNwIiB0cmFuc2Zvcm09InJvdGF0ZSgyODgpIi8+PGNpcmNsZSByPSI1LjUiIGZpbGw9IiM1YjE3MzAiIHN0cm9rZT0iI2ZlYzVlNSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjxwYXRoIGQ9Ik01MCA5YzQgMCA2IDMgNSA2LTMgMS02LTEtNS02WiIgZmlsbD0iI2ZlYzVlNSIgc3Ryb2tlPSIjNWIxNzMwIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==",
  });
  // Never request a third-party URL on menu open. Render embedded artwork only as an image.
  const localIcon = value => typeof value === "string" && value.length <= 131072 &&
    /^data:image\/(?:png|gif|jpeg|webp|avif|svg\+xml);base64,[A-Za-z0-9+/]+={0,2}$/i.test(value) ? value : "";
  const iconCache = new WeakMap();
  function scriptIcon(s) {
    if (!s) return "";
    if (iconCache.has(s)) return iconCache.get(s);
    // The small saved metadata preview can end in the middle of a base64 line. Read the full
    // header once per script, even for a disabled script installed by an older menu.
    const code = files.get(codeKey(s.key));
    if (code === undefined) return "";   // IndexedDB is still opening
    const { meta } = parseMeta(code || "");
    const icon = localIcon(meta.icon64) || localIcon(meta.icon);
    iconCache.set(s, icon);
    return icon;
  }
  function cardIcon(m) {
    const embedded = scriptIcon(m.script);
    if (embedded) return embedded;
    const defs = m.run?.defs || [m.def];
    for (const d of defs) {
      try {
        const supplied = localIcon(d?.icon);
        if (supplied) return supplied;
        if (Object.hasOwn(ICONS, d?.id)) return ICONS[d.id];
      } catch { /* optional fields from external mods */ }
    }
    if (Object.hasOwn(ICONS, m.id)) return ICONS[m.id];
    // An added script may be off and have a generated ID instead of its registration ID.
    if (m.script) {
      const name = sameName(m.name);
      const id = Object.keys(ICONS).find(k => sameName(k) === name);
      if (id) return ICONS[id];
    }
    return "";
  }
  function showIcon(box, src, name) {
    const words = name.match(/[\p{L}\p{N}]+/gu) || [];
    const initials = words.slice(0, 2).map(word => String.fromCodePoint(word.codePointAt(0))).join("").toUpperCase();
    box.setAttribute("aria-hidden", "true");
    box.textContent = initials || "?";
    if (!src) return;
    const img = el("img");
    img.alt = "";
    img.draggable = false;
    img.addEventListener("error", () => {
      if (img.parentNode === box) box.textContent = initials || "?";
    }, { once: true });
    box.replaceChildren(img);
    img.src = src;
  }

  // Its own settings, or those of what an added script registered with the menu.
  const settingsOf = m => (typeof m.def?.openSettings === "function" && m.def) || (m.run?.on && m.run.defs.find(d => typeof d.openSettings === "function")) || null;
  const NONE = { id: "none", name: "Game default", version: "", description: "The game's own look, with no theme.", group: "theme" };

  // Cards are kept and changed in place, so a switch slides across instead of being drawn again. Each part is
  // only touched when what it shows has changed.
  const cardEls = new Map();
  function card(m, theme, checked) {
    const key = m === NONE ? "" : m.id, kind = m.alwaysOn ? "fixed" : theme ? "radio" : "switch";
    let k = cardEls.get(key);
    if (!k || k.kind !== kind) {
      const c = el(m.alwaysOn ? "div" : "label", "card" + (m.alwaysOn ? " fixed" : ""));
      k = { el: c, kind, sig: {}, cmds: null, input: null };
      if (!theme) {
        c.dataset.mod = m.id;
        c.appendChild(grip());
      }
      k.art = c.appendChild(el("span", "mod-icon"));
      k.name = c.appendChild(el("span", "name"));
      k.desc = c.appendChild(el("span", "desc"));
      k.btns = c.appendChild(el("span", "btns"));
      if (!m.alwaysOn) {
        const ctl = c.appendChild(el("span", "ctl")), input = k.input = ctl.appendChild(el("input"));
        if (theme) {
          input.type = "radio";
          input.name = "mm-theme";
          input.value = m.id;
        } else {
          input.type = "checkbox";
          input.setAttribute("role", "switch");
          input.dataset.id = m.id;
        }
        // Clicking the card works its switch, not the first button on it.
        input.id = "mm-in-" + ++inputs;
        c.htmlFor = input.id;
        k.desc.id = input.id + "-d";
        input.setAttribute("aria-describedby", k.desc.id);
        ctl.appendChild(el("span", theme ? "radio" : "switch"));
      }
      cardEls.set(key, k);
    }
    const c = k.el, s = k.sig, name = m.name + "\n" + m.version;
    const icon = cardIcon(m);
    if (s.icon !== icon || s.name !== name) {
      s.icon = icon;
      showIcon(k.art, icon, m.name);
    }
    if (s.name !== name) {
      s.name = name;
      k.name.textContent = m.name;
      if (m.version) k.name.appendChild(el("span", "ver", "v" + m.version));
      k.input?.setAttribute("aria-label", m.name);
    }
    // A theme Tampermonkey runs too: the card says which copy it switches, and offers that copy's settings.
    const twin = twinOf(m), own = twin || m;
    const shared = twin && `Tampermonkey runs this theme too${twin.version ? ` (v${twin.version})` : ""}, so that copy is the one you see. To use this one, turn it off in Tampermonkey.`;
    const problem = m.error || m.warn || twin?.error, text = problem || shared || m.note || m.description, desc = (problem ? "!" : "") + text;
    if (s.desc !== desc) {
      s.desc = desc;
      k.desc.textContent = text;
      k.desc.classList.toggle("err", !!problem);
    }
    const btns = [];
    if (m.reload) btns.push(["", "Reload", "reload", "Reload the game"]);
    if ((own.alwaysOn || own.active) && settingsOf(own)) btns.push(["", "Settings", "settings", "", "", own.id]);
    if (m.script && updates.has(m.id)) btns.push(["", "Update", "update", `Update to version ${updates.get(m.id)}. Its settings are kept.`]);
    if (m.script) btns.push(["quiet", "Edit", "edit", "See its code, change it or copy it", "ui_toggletab"]);
    if (m.script) btns.push(removing?.id === m.id ?["danger", "Remove it?", "remove", "Click again to remove it and everything it saved", "ui_reset"] : ["quiet", "Remove", "remove"]);
    const bs = btns.join("|");
    if (s.btns !== bs) {
      s.btns = bs;
      k.btns.replaceChildren(...btns.map(([cls, label, act, title, snd, of = m.id]) => button(cls, label, snd ? { [act]: of, sound: snd } : { [act]: of }, title)));
      c.classList.toggle("has-btns", btns.length > 0);
    }
    // Commands the script added with GM_registerMenuCommand.
    const cmds = m.run?.on ? [...m.run.commands] : [], cs = cmds.map(([id, cmd]) => id + "\u0001" + cmd.caption).join("\u0002");
    if (s.cmds !== cs) {
      s.cmds = cs;
      k.cmds?.remove();
      k.cmds = null;
      if (cmds.length) {
        k.cmds = c.appendChild(el("span", "cmds"));
        for (const [id, cmd] of cmds) k.cmds.appendChild(button("cmd", cmd.caption, { cmd: id, of: m.id }));
      }
      c.classList.toggle("has-cmds", cmds.length > 0);
    }
    if (k.input && k.input.checked !== checked) k.input.checked = checked;
    return c;
  }
  // Which control had focus, so it can have it again if its card was drawn again.
  const focusKey = n => {
    const d = n?.dataset;
    if (!d) return "";
    if (n.name === "mm-theme") return "t:" + n.value;
    if (d.cmd) return `c:${d.of}:${d.cmd}`;
    for (const k of ["id", "settings", "reload", "remove", "update", "edit"]) if (d[k]) return k + ":" + d[k];
    return "";
  };
  function render() {
    if (!listEl || !dialog.open) return;
    const had = focusKey(shadow.activeElement), seen = new Set();
    checkBtn.hidden = !scripts.some(x => x.from);
    exportBtn.hidden = !scripts.length && ![...mods.values()].some(m => !m.script && linkOf(m));
    // A theme that is also added to the menu shows once, on the added copy's card.
    const all = [...mods.values()], themes = all.filter(m => m.group === "theme" && !carrierOf(m)), others = all.filter(m => m.group !== "theme");
    const chosen = cardOf(activeTheme())?.id || "none";
    // Mods in the order the user put them in.
    const rank = new Map(state.order.map((id, i) => [id, i]));
    others.sort((a, b) => (rank.get(a.id) ?? ORDER_MAX) - (rank.get(b.id) ?? ORDER_MAX));
    // Cards go in again only when the order changed: moving one would cut its switch's slide short. A card being
    // dragged when the list itself changes (a mod added or gone) goes back to its place first.
    const fill = (box, list) => {
      const nodes = list.map(([m, theme, on]) => (seen.add(m === NONE ? "" : m.id), card(m, theme, on)));
      if (nodes.length === box.children.length && nodes.every((n, i) => box.children[i] === n)) return;
      if (box === modBox && drag) dragEnd(false);
      box.replaceChildren(...nodes);
    };
    themeGroup.hidden = !themes.length;
    fill(themeBox, themes.length ? [[NONE, true, chosen === "none"], ...themes.map(m => [m, true, chosen === m.id])] : []);
    modGroup.hidden = !others.length;
    fill(modBox, others.map(m => [m, false, m.active]));
    modBox.classList.toggle("sortable", others.length > 1);
    const on = others.filter(m => m.active).length;
    countEl.textContent = on === others.length ? "All on" : on ? `${on} of ${others.length} on` : "All off";
    emptyEl.hidden = all.length > 0;
    for (const key of cardEls.keys()) if (!seen.has(key)) cardEls.delete(key);
    if (had && focusKey(shadow.activeElement) !== had) [...listEl.querySelectorAll("input, button")].find(n => focusKey(n) === had)?.focus({ preventScroll: true });
    edges();
  }
  // The list's edges (or the Import view's rows') fade where there's more to scroll.
  function edges(l = listEl) {
    const up = l.scrollTop > 1, down = l.scrollTop + l.clientHeight < l.scrollHeight - 1;
    if (l.classList.contains("more-up") !== up) l.classList.toggle("more-up", up);
    if (l.classList.contains("more-down") !== down) l.classList.toggle("more-down", down);
  }

  /* ---- Putting the mods in order ---- */
  // A mod's card is dragged to another place: with the mouse from anywhere on it but its buttons, with a finger by its
  // grip. Alt+Up and Alt+Down move the card whose switch has focus. The other cards slide aside while it moves, the
  // list scrolls when it's held near the top or bottom, and Esc puts it back. Only the list's order changes: when
  // and how each mod runs stays the same.
  const modCards = () => [...modBox.children];
  const shownAt = n => n.offsetTop + (parseFloat(n.style.translate.split(" ")[1]) || 0);
  function saveOrder(ids) {
    state.order = [...ids, ...state.order.filter(id => !ids.includes(id))].slice(0, ORDER_MAX);
    save();
  }
  // Changes the order with fn, then slides each card from where it was shown to its new place.
  function flip(fn) {
    const was = new Map(modCards().map(n => [n, shownAt(n)]));
    modBox.classList.add("settle");
    for (const n of was.keys()) n.style.translate = "";
    fn();
    const moved = modCards().filter(n => was.has(n) && was.get(n) !== n.offsetTop);
    for (const n of moved) n.style.translate = `0 ${was.get(n) - n.offsetTop}px`;
    void modBox.offsetHeight;
    modBox.classList.remove("settle");
    for (const n of moved) n.style.translate = "";
  }
  // The card being dragged stays above the others until it has landed.
  const landing = c => {
    c.style.zIndex = "1";
    setTimeout(() => { if (!c.classList.contains("dragging")) c.style.zIndex = ""; }, 260);
  };
  function dragDown(e) {
    if (drag || e.button !== 0 || !e.isPrimary || modBox.children.length < 2 || busy) return;
    const c = e.target.closest?.(".card");
    if (!c || c.parentNode !== modBox || e.target.closest(".btn")) return;
    if (e.pointerType === "touch" && !e.target.closest(".grip")) return;
    drag = { c, id: e.pointerId, y0: e.clientY, cy: e.clientY, live: false, raf: 0 };
  }
  function dragLive() {
    const d = drag, c = d.c, cards = modCards();
    d.live = true;
    d.cards = cards;
    d.from = d.to = cards.indexOf(c);
    d.tops = cards.map(n => n.offsetTop);
    d.hs = cards.map(n => n.offsetHeight);
    d.gap = cards.length > 1 ? d.tops[1] - d.tops[0] - d.hs[0] : 0;
    d.s0 = listEl.scrollTop;
    d.box = listEl.getBoundingClientRect();
    try { c.setPointerCapture(d.id); } catch { /* the pointer is already gone */ }
    c.classList.add("dragging");
    modBox.classList.add("sorting");
    panel.classList.add("sorting");
    d.raf = requestAnimationFrame(dragScroll);
  }
  function dragMove() {
    const d = drag, last = d.cards.length - 1, top = d.tops[d.from], h = d.hs[d.from];
    // The card stays inside the Mods list.
    const dy = Math.max(d.tops[0] - top, Math.min(d.tops[last] + d.hs[last] - top - h, d.cy - d.y0 + listEl.scrollTop - d.s0));
    d.c.style.translate = `0 ${dy}px`;
    // Its place: going up, it passes each card whose middle its top edge is above; going down, each card whose middle
    // its bottom edge is below. Held against either end of the list, it has passed them all.
    let to = d.from;
    for (let j = 0; j <= last; j++) {
      const mid = d.tops[j] + d.hs[j] / 2;
      if (j < d.from && top + dy < mid) to--;
      else if (j > d.from && top + h + dy > mid) to++;
    }
    if (to === d.to) return;
    d.to = to;
    const step = h + d.gap;
    d.cards.forEach((n, j) => {
      if (j === d.from) return;
      const s = d.from < to && j > d.from && j <= to ? -step : to < d.from && j >= to && j < d.from ? step : 0;
      n.style.translate = s ? `0 ${s}px` : "";
    });
  }
  // Held near the top or bottom of the list, it scrolls, faster the closer the pointer gets to the edge.
  function dragScroll() {
    const d = drag;
    if (!d?.live) return;
    const zone = Math.min(56, d.box.height / 4), over = d.cy - (d.box.bottom - zone), under = d.box.top + zone - d.cy;
    const v = over > 0 ? over : under > 0 ? -under : 0;
    if (v) {
      const was = listEl.scrollTop;
      listEl.scrollTop += Math.max(-18, Math.min(18, Math.round(v / 3))) || Math.sign(v);
      if (listEl.scrollTop !== was) dragMove();
    }
    d.raf = requestAnimationFrame(dragScroll);
  }
  function dragEnd(keep, released) {
    const d = drag;
    drag = null;
    if (!d?.live) return;
    cancelAnimationFrame(d.raf);
    try { if (d.c.hasPointerCapture(d.id)) d.c.releasePointerCapture(d.id); } catch { /* already released */ }
    // The click that ends a drag doesn't switch the mod, even when Esc put the card back before the button was let go.
    // The next press starts afresh.
    dropped = true;
    if (released) setTimeout(() => { dropped = false; });
    modBox.classList.remove("sorting");
    panel.classList.remove("sorting");
    landing(d.c);
    if (keep && d.to !== d.from && d.c.isConnected) {
      const ids = d.cards.map(n => n.dataset.mod);
      ids.splice(d.to, 0, ...ids.splice(d.from, 1));
      flip(() => {
        saveOrder(ids);
        render();
      });
      sound("ui_onchange");
    } else for (const n of d.cards) n.style.translate = "";
    d.c.classList.remove("dragging");
  }
  function moveCard(c, by) {
    const cards = modCards(), from = cards.indexOf(c), to = from + by;
    if (from < 0 || to < 0 || to >= cards.length) return;
    const ids = cards.map(n => n.dataset.mod);
    ids.splice(to, 0, ...ids.splice(from, 1));
    landing(c);
    flip(() => {
      saveOrder(ids);
      render();
    });
    sound("ui_onchange");
    const m = mods.get(c.dataset.mod);
    if (m) say(`${m.name} is now ${to + 1} of ${cards.length}.`);
  }

  // The look follows the active theme. A theme added as a script, under one of the known names, gets its look too.
  const SKINS = { "cherry-blossom": /cherry[\s-]*blossom/i, "blossom-v4": /blossom[\s-]*v4/i, "fuji-dusk": /fuji[\s-]*dusk/i, "fuji-dark": /fuji[\s-]*dark/i, "gojo": /gojo/i, "dark-purple": /siq'?s[\s-]*theme|dark[\s-]*purple/i };
  const skinOf = t => !t ? "" : Object.hasOwn(SKINS, t.id) ? t.id : (t.script && Object.keys(SKINS).find(k => SKINS[k].test(t.script.name))) || "";
  // Any other theme: the colour its text ends up with decides between the light glass and the dark.
  let toneOf = null;
  function tone(t, fresh) {
    const id = skinOf(t) ? "" : t?.id || "none";
    if (!fresh && id === toneOf) return;
    toneOf = id;
    let dark = false;
    if (id) {
      const c = getComputedStyle(probe).color, n = (c.match(/[\d.]+/g) || []).map(Number), max = c.startsWith("color(") ? 1 : 255;
      dark = n.length >= 3 && (.2126 * n[0] + .7152 * n[1] + .0722 * n[2]) / max > .6;
    }
    if (dark) host.dataset.tone = "dark";
    else delete host.dataset.tone;
  }
  // Cheap refresh after a change: the look follows the active theme, and the list is redrawn only while it shows.
  function paint() {
    if (!host) return;
    if (current !== MENU) return within(MENU, paint, null, []);
    const t = activeTheme(), skin = skinOf(t);
    if ((host.dataset.skin || "") !== skin) {
      if (skin) host.dataset.skin = skin;
      else delete host.dataset.skin;
    }
    if (dialog.open) tone(t);
    if (!listening) showKey(state.key);
    if (launcher) launcher.title = `Mod Menu (${keyLabel(state.key)})`;
    render();
  }

  function open() {
    if (!buildUi()) return;
    if (current !== MENU) return within(MENU, open, null, []);
    if (closing) { // opened again while it fades out
      clearTimeout(closing);
      closing = 0;
      dialog.classList.remove("out");
      panel.focus({ preventScroll: true });
      return;
    }
    if (dialog.open) return;
    findBetterHud();
    if (document.pointerLockElement) document.exitPointerLock();
    say("");
    dialog.showModal();
    tone(activeTheme(), true);
    paint();
    sound("ui_popupopen");
  }
  // Fades out, unless something else opens over the game right after (a mod's settings), which needs the page now, or
  // the browser asks for less motion. It closes with the game's popup sound whether it fades or not; a mod's settings
  // opening over it come with the game's own sound instead.
  function close(now) {
    if (!dialog?.open || (closing && !now)) return;
    shadow.activeElement?.blur();
    stopListening();
    if (!now) sound("ui_popupclose");
    if (now || calm()) return dialog.close();
    dialog.classList.add("out");
    closing = setTimeout(() => {
      closing = 0;
      dialog.classList.remove("out");
      dialog.close();
    }, 160);
  }
  function toggle() {
    dialog?.open && !closing ? close() : open();
  }
  // Esc steps back first: out of choosing a key, then out of Add a script, Import or Edit (as Cancel does there), then out of
  // the menu. Each sounds like the button that does the same.
  function back() {
    if (drag?.live) dragEnd(false);
    else if (listening) {
      stopListening();
      sound("ui_click");
    } else if (adding) {
      showAdd(false);
      sound("ui_toggletab");
    } else if (pack) {
      if (busy) return;
      showPack(null);
      sound("ui_toggletab");
    } else if (editing) cancelEdit();
    else close();
  }
  // A theme picked in the menu fades the whole screen from the old look to the new one, where the browser can.
  // While it fades, the browser shows a picture of the page, so a click can't reach the menu: the fade then ends at
  // once and the click goes to what's under it. Focus stays in the menu, so Esc still works.
  let fade = null, missed = null;
  function morph(fn) {
    if (calm() || document.hidden || typeof document.startViewTransition !== "function") return fn();
    let vt;
    try { vt = document.startViewTransition(fn); } catch { return fn(); }
    vt.ready.catch(() => { /* skipped before it began */ });
    fade = vt;
    vt.finished.catch(() => { /* skipped: the theme still changed */ }).finally(() => {
      if (fade !== vt) return;
      fade = null;
      if (dialog.open && !shadow.activeElement) panel.focus({ preventScroll: true });
    });
  }
  window.addEventListener("pointerdown", e => {
    missed = null;
    if (!fade || !dialog?.open) return;
    missed = { x: e.clientX, y: e.clientY };
    e.preventDefault();
    fade.skipTransition();
  }, true);
  window.addEventListener("click", e => {
    if (!missed) return;
    const at = missed;
    missed = null;
    if (e.target !== document.documentElement && e.target !== document.body) return; // it reached the menu after all
    e.preventDefault();
    e.stopImmediatePropagation();
    requestAnimationFrame(() => {
      const n = dialog.open && shadow.elementFromPoint(at.x, at.y);
      if (n === dialog) close();
      else if (n && dialog.contains(n)) (n.closest("button") || n).click?.(); // the close button's icon can't be clicked itself
    });
  }, true);
  const reveal = n => {
    if (!calm()) n.animate?.([{ opacity: 0, transform: "translateY(.4em)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "cubic-bezier(.2, .8, .2, 1)" });
  };

  function toast(text, ms = 4200) {
    if (!buildUi()) return;
    if (current !== MENU) return within(MENU, toast, null, [text, ms]);
    tone(activeTheme());
    clearTimeout(toastTimer);
    toastEl.textContent = text;
    // A new message slides in again, even over one still showing.
    if (toastEl.classList.contains("show")) {
      toastEl.classList.remove("show", "hide");
      void toastEl.offsetWidth;
    }
    toastEl.classList.add("show");
    // Shown again so it's above a menu opened since.
    try { if (toastEl.matches(":popover-open")) toastEl.hidePopover(); toastEl.showPopover(); } catch { /* no popover support: it shows as a fixed box */ }
    toastTimer = setTimeout(() => {
      toastEl.classList.add("hide");
      toastTimer = setTimeout(() => {
        toastEl.classList.remove("show", "hide");
        try { toastEl.hidePopover(); } catch { /* already hidden */ }
      }, calm() ? 0 : 200);
    }, ms);
  }

  /* ---- Adding and removing scripts ---- */
  // One view at a time where the list is: the list, Add a script, what a file of mods holds, or a script's code.
  function showViews() {
    listEl.hidden = adding || !!pack || !!editing;
    addView.hidden = !adding;
    packView.hidden = !pack;
    editView.hidden = !editing;
    panel.classList.toggle("wide", !!editing);
  }
  function showAdd(on) {
    const was = adding;
    adding = on;
    // Add takes the Edit view's place; what was typed there is kept for later.
    if (on) {
      editing = "";
      pack = null;
    }
    showViews();
    addBtn.setAttribute("aria-expanded", on);
    if (on) {
      if (!busy) {
        addNote("");
        codeBox.removeAttribute("aria-invalid");
      }
      codeBox.focus();
    } else {
      render();
      if (addView.contains(shadow.activeElement)) addBtn.focus();
    }
    if (was !== on && dialog.open) reveal(on ? addView : listEl);
  }
  function addNote(text, warn = false) {
    addMsg.textContent = text;
    addMsg.classList.toggle("warn", warn);
  }
  function setBusy(on) {
    busy = on;
    goBtn.disabled = pickBtn.disabled = packGo.disabled = packCancel.disabled = on;
    goBtn.classList.toggle("busy", on);
    packGo.classList.toggle("busy", on);
    saveBtn.classList.toggle("busy", on);
    saveBtn.disabled = on || !dirty();
    codeBox.readOnly = editBox.readOnly = on;
  }
  async function addFrom(src) {
    if (busy) return;
    setBusy(true);
    if (!adding) showAdd(true);
    codeBox.removeAttribute("aria-invalid");
    try {
      const text = typeof src === "string" ? src : await src.text(), link = typeof src === "string" && /^\s*https?:\/\/\S+\s*$/i.test(text);
      // A file of mods from Export opens its own view, which lists what it holds before anything is added.
      const p = readPack(text);
      if (p) {
        codeBox.value = "";
        setBusy(false);
        await showPack(p, typeof src === "string" ? "" : src.name);
        sound("ui_toggletab");
        return;
      }
      addNote(typeof src !== "string" ? `Adding ${src.name}…` : link ? "Downloading…" : "Adding…");
      // Code or a file is added at once and only its result sounds. A download takes a moment, so it clicks first.
      if (link) sound("ui_click");
      const m = mods.get(await addScript(text));
      codeBox.value = "";
      setBusy(false);
      showAdd(false);
      toast(m.error || m.warn ? `Added ${m.name}, but it ran into a problem. Its card says what.`
        : `Added ${m.name}. If Tampermonkey runs it too, turn it off there so it doesn't run twice.`, 7000);
      sound("ui_playconfirm");
    } catch (err) {
      addNote((err && err.message) || String(err), true);
      codeBox.setAttribute("aria-invalid", "true");
      sound("ui_reset");
    } finally {
      setBusy(false);
    }
  }
  // Check for updates: only when pressed. Each added script that came from a link is downloaded again and its @version
  // compared with the one added; a card gets an Update button only when the link now has a newer one.
  const newer = (a, b) => {
    const x = String(a).split(/[^\d]+/).filter(Boolean).map(Number), y = String(b).split(/[^\d]+/).filter(Boolean).map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    return false;
  };
  async function checkUpdates() {
    if (checking) return;
    const todo = scripts.filter(x => x.from);
    if (!todo.length) return;
    checking = true;
    checkBtn.disabled = true;
    say("Checking…");
    let failed = 0, next = 0;
    updates.clear();
    const workers = Math.min(4, todo.length);
    await Promise.all(Array.from({ length: workers }, async () => {
      while (next < todo.length) {
        const x = todo[next++];
        try {
          const v = parseMeta(await download(x.from)).meta.version;
          if (v && newer(v, x.version)) updates.set("us." + x.key, v);
        } catch { failed++; }
      }
    }));
    checking = false;
    checkBtn.disabled = false;
    const n = updates.size;
    say(n ? `${n} update${n > 1 ? "s" : ""} found.` : failed ? `Couldn't check ${failed} of ${todo.length}.` : "Everything is up to date.", !n && failed > 0);
    sound(n ? "ui_playconfirm" : "ui_click");
    render();
  }
  async function updateClicked(m) {
    const from = m.script.from;
    if (busy || !from) return;
    setBusy(true);
    say(`Updating ${m.name}…`);
    try {
      const id = await addScript(from);
      updates.delete(m.id);
      render();
      say("");
      toast(`Updated ${mods.get(id).name} to version ${mods.get(id).version}.`);
      sound("ui_playconfirm");
    } catch (err) {
      say((err && err.message) || String(err), true);
      sound("ui_reset");
    } finally {
      setBusy(false);
    }
  }
  // Remove asks once more: a second click within 4 seconds removes the script and everything it saved.
  function removeClicked(m) {
    if (removing?.id === m.id) {
      clearTimeout(removing.timer);
      removing = null;
      removeScript(m.id);
      panel.focus();
      toast(`Removed ${m.name}.`);
      return;
    }
    if (removing) clearTimeout(removing.timer);
    removing = { id: m.id, timer: setTimeout(() => { removing = null; render(); }, 4000) };
    render();
  }
  function runCommand(m, key) {
    const cmd = m.run?.on && m.run.commands.get(key);
    if (!cmd) return;
    try {
      within(m.run, cmd.fn, null, []);
    } catch (err) {
      console.error("[Mod Menu]", m.name, err);
      toast(`${m.name}: ${(err && err.message) || err}`);
    }
  }

  /* ---- Export and import ---- */
  // Export saves one file to give someone else: each script the menu runs (its code, the files it @requires, its
  // @resources, the link it came from and whether it's on) and, for each mod Tampermonkey runs, the link it installs
  // from, as the menu can't read their code. What the mods saved, their settings, stays out of it. Add script takes the
  // file back: the Import view lists what it holds, adds the scripts only when asked, and offers the rest to install.
  const PACK = "ssModMenuMods", PACK_V = 1;
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const hostOf = u => { try { return new URL(u).host; } catch { return u; } };
  // A link clicked for the user: a file to save, or a page in a new tab.
  const follow = (href, download) => {
    const a = el("a");
    a.href = href;
    if (download) a.download = download;
    else {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    shadow.appendChild(a);
    a.click();
    a.remove();
  };
  async function exportMods() {
    if (busy) return;
    await shelfRead;
    const list = [], install = [], left = [], theme = cardOf(activeTheme())?.id;
    for (const s of scripts) {
      const id = "us." + s.key, code = files.get(codeKey(s.key));
      if (code == null) { left.push(shortName(s.name)); continue; }
      let res = {};
      try { res = JSON.parse(files.get(resKey(s.key))) || {}; } catch { /* none */ }
      list.push({
        name: s.name, version: s.version, group: s.group, on: s.group === "theme" ? theme === id : state.on[id] !== false,
        from: s.from || "", code, lib: libOf(s) || "", res,
      });
    }
    for (const m of mods.values()) {
      if (m.script) continue;
      const url = linkOf(m);
      if (url) install.push({ id: m.id, name: m.name, version: m.version, url });
      else left.push(m.name);
    }
    if (!list.length && !install.length) return toast("There's nothing to export yet.");
    const d = new Date(), day = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, "0")).join("-");
    const name = `shell-shockers-mods-${day}.json`, text = JSON.stringify({
      [PACK]: PACK_V, about: "Shell Shockers mods exported from the Mod Menu. To import them, open the Mod Menu, press Add script and choose this file.",
      menu: VERSION, exported: d.toISOString(), scripts: list, install,
    }, null, 1);
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    follow(url, name);
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    const what = [list.length && plural(list.length, "script"), install.length && (install.length === 1 ? "a link to 1 mod" : `links to ${install.length} mods`)];
    toast(`Saved ${what.filter(Boolean).join(" and ")} in ${name}. Settings aren't in it.` +
      (left.length ? ` Left out, with no code or link to share: ${left.join(", ")}.` : ""), 8000);
  }
  // A file from Export, checked field by field, since it can come from anyone. null when the text isn't one.
  function readPack(text) {
    if (!/^\s*\{/.test(text)) return null;
    let p;
    try { p = JSON.parse(text); } catch { return null; }
    if (!p || typeof p !== "object") return null;
    if (!Object.hasOwn(p, PACK)) throw new Error("That file isn't a script, or mods exported from the Mod Menu.");
    if (typeof p[PACK] === "number" && p[PACK] > PACK_V) throw new Error("Those mods were exported from a newer Mod Menu. Update yours, then try again.");
    if (p[PACK] !== PACK_V) throw new Error("That mods file is damaged.");
    const str = (v, n) => typeof v === "string" ? v.slice(0, n) : "";
    const strings = o => o && typeof o === "object" && !Array.isArray(o) ? Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === "string")) : {};
    const list = (Array.isArray(p.scripts) ? p.scripts : []).filter(x => x && typeof x.code === "string" && x.code.trim()).map(x => ({
      code: x.code, on: x.on !== false, group: x.group === "theme" || x.group === "mod" ? x.group : "",
      from: typeof x.from === "string" && /^https?:\/\/\S+$/i.test(x.from) ? x.from : "", lib: typeof x.lib === "string" ? x.lib : "", res: strings(x.res),
    }));
    const install = (Array.isArray(p.install) ? p.install : []).filter(x => x && installLink(x.url)).map(x => ({
      id: ID_RE.test(String(x.id)) ? String(x.id) : "", name: str(x.name, 60) || fileName(x.url), version: str(x.version, 20), url: x.url,
    }));
    if (!list.length && !install.length) throw new Error("That mods file is empty.");
    return { scripts: list, install, exported: Date.parse(p.exported) || 0 };
  }
  // The Import view: a row for each script, saying what adding it does, and for each mod to install with Tampermonkey.
  async function showPack(p, label) {
    const was = !!pack;
    pack = null;
    if (p) {
      await shelfRead;
      const all = [...mods.values()], same = (a, b) => a.toLowerCase() === b.toLowerCase(), rows = [], keys = new Set();
      for (const x of p.scripts) {
        const { meta, block } = parseMeta(x.code), key = scriptKey(meta, block, x.code);
        if (keys.has(key)) continue;
        keys.add(key);
        const name = shortName(meta.name.slice(0, 120) || "Pasted script"), had = scripts.find(s => s.key === key);
        const theme = (x.group || (/theme/i.test(meta.name) ? "theme" : "mod")) === "theme";
        const r = { x, name, version: meta.version.slice(0, 24), todo: false, text: "" };
        if (/^shell shockers mod menu$/i.test(meta.name)) r.text = "That's the Mod Menu itself, so it isn't added.";
        else if (had && files.get(codeKey(key)) === x.code) r.text = "You have this one already.";
        else if (had) {
          r.todo = true;
          r.text = `Its code differs from your copy${had.version ? `, v${had.version}` : ""}: adding it replaces yours.`;
        } else if (all.some(m => !m.script && same(m.name, name))) r.text = "You have it already, from Tampermonkey.";
        else {
          r.todo = true;
          r.text = theme ? (x.on ? "A theme. Adding it switches to it." : "A theme. It's added without switching to it.")
            : x.on ? "It starts when you add it." : "It's added turned off, as it was there.";
        }
        rows.push(r);
      }
      for (const x of p.install) {
        const have = (!!x.id && mods.has(x.id)) || all.some(m => same(m.name, x.name));
        rows.push({ install: x, name: x.name, version: x.version, have,
          text: have ? "You have it already." : `Runs in Tampermonkey. Install opens it from ${hostOf(x.url)}.` });
      }
      const when = p.exported ? new Date(p.exported).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) : "";
      packIntro.textContent = `${label || "Pasted mods"}${when ? `, exported ${when}` : ""}. Nothing is added until you press Add. Settings aren't in the file.`;
      packMsg.textContent = "";
      packMsg.classList.remove("warn");
      pack = { rows };
      adding = false;
      editing = "";
      addBtn.setAttribute("aria-expanded", false);
    }
    showViews();
    if (pack) {
      renderPack();
      packView.scrollTop = packList.scrollTop = 0;
      edges(packList);
      packGo.focus({ preventScroll: true });
    } else {
      render();
      if (!shadow.activeElement || packView.contains(shadow.activeElement)) addBtn.focus({ preventScroll: true });
    }
    if (was !== !!pack && dialog.open) reveal(pack ? packView : listEl);
  }
  function renderPack() {
    const f = shadow.activeElement?.dataset?.install;
    packList.replaceChildren(...pack.rows.map((r, i) => {
      const c = el("div", "card fixed"), n = c.appendChild(el("span", "name", r.name));
      c.setAttribute("role", "listitem");
      if (r.version) n.appendChild(el("span", "ver", "v" + r.version));
      c.appendChild(el("span", "desc" + (r.error ? " err" : ""), r.error || r.text));
      if (r.install && !r.have) {
        c.appendChild(el("span", "btns")).appendChild(button("", "Install", { install: i }, `Open ${r.install.url}`));
        c.classList.add("has-btns");
      }
      return c;
    }));
    if (f != null) packList.querySelector(`[data-install="${f}"]`)?.focus({ preventScroll: true });
    const n = pack.rows.filter(r => r.todo && !r.done).length;
    packGo.textContent = n ? `Add ${plural(n, "script")}` : "Done";
    packCancel.hidden = !n;
  }
  // Adds the scripts one after another. Each row then says how it went; Done goes back to the list.
  async function importPack() {
    if (busy || !pack) return;
    const p = pack, todo = p.rows.filter(r => r.todo && !r.done);
    if (!todo.length) {
      showPack(null);
      sound("ui_toggletab");
      return;
    }
    setBusy(true);
    packMsg.classList.remove("warn");
    packMsg.textContent = "Adding…";
    let added = 0;
    for (const r of todo) {
      try {
        const m = mods.get(await addPacked(r.x));
        r.text = m?.error || m?.warn ? "Added, but it ran into a problem. Its card says what." : "Added.";
        added++;
      } catch (err) {
        r.error = (err && err.message) || String(err);
      }
      r.done = true;
      if (pack === p) renderPack();
    }
    setBusy(false);
    if (pack !== p) return;
    renderPack();
    const failed = todo.length - added;
    packMsg.textContent = !failed ? `Added ${plural(added, "script")}.`
      : `Added ${added} of ${todo.length}. ${failed === 1 ? "One couldn't be added: its row says" : "Some couldn't be added: their rows say"} why.`;
    packMsg.classList.toggle("warn", failed > 0);
    packGo.focus({ preventScroll: true });
    sound(added ? "ui_playconfirm" : "ui_reset");
  }
  // A mod Tampermonkey runs opens from its link in a new tab, where Tampermonkey offers to install it.
  function installClicked(r) {
    if (!r?.install || r.have) return;
    follow(r.install.url);
    r.text = "Opened in a new tab. Install it there, then reload the game.";
    renderPack();
  }

  /* ---- Editing a script ---- */
  // Edit shows the whole saved code of a script the menu runs. Closing the menu keeps what was typed: Edit on the same
  // script brings it back, as long as its saved code hasn't changed since. A text box reads line breaks as \n, so the
  // saved code is compared that way.
  const dirty = () => !!draft && editBox.value !== draft.base;
  function showEdit(m) {
    if (m && busy) return;
    const was = editing, code = m ? files.get(codeKey(m.script.key)) : null;
    if (m && code === undefined) return toast(`${m.name}'s code is still being read. Try again in a moment.`);
    if (m && code == null) return toast(`${m.name}: its code is missing. Remove it and add it again.`);
    editing = m ? m.id : "";
    let kept = false;
    if (m) {
      adding = false;
      pack = null;
      addBtn.setAttribute("aria-expanded", false);
      kept =draft?.id === m.id && draft.saved === code && dirty();
      if (!kept) {
        draft = { id: m.id, saved: code, base: code.replace(/\r\n?/g, "\n") };
        editBox.value = code;
        editBox.setSelectionRange(0, 0);
      }
      editTitle.textContent = `Edit ${m.name}`;
      editIntro.textContent = "Save starts it again with your changes and keeps its settings. Copy takes the whole script." +
        (m.script.from ? " Updating it from its link replaces your changes." : "");
      editNote(kept ? "Your changes from before are still here. They aren't saved yet." : "");
      editBox.removeAttribute("aria-invalid");
      unask();
      saveBtn.disabled = !dirty();
    }
    showViews();
    if (m) {
      editBox.focus({ preventScroll: true });
      if (!kept) editBox.scrollTop = editBox.scrollLeft = 0;
    } else {
      render();
      // Back on the list, focus goes to the card's Edit button (a disabled Save or Cancel may already have lost it). An id
      // is letters, digits and . _ - only (ID_RE), so it goes in the selector as it is: the game replaces window.CSS.
      const f = shadow.activeElement;
      if (was && dialog.open && (!f || editView.contains(f))) (listEl.querySelector(`[data-edit="${was}"]`) || panel).focus({ preventScroll: true });
    }
    if (was !== editing && dialog.open) reveal(m ? editView : listEl);
  }
  function editNote(text, warn = false) {
    editMsg.textContent = text;
    editMsg.classList.toggle("warn", warn);
  }
  function edited() {
    unask();
    saveBtn.disabled = busy || !dirty();
    if (!editBox.hasAttribute("aria-invalid")) return;
    editBox.removeAttribute("aria-invalid");
    editNote("");
  }
  // Copy takes everything in the box. Where the browser won't let the page write to the clipboard, the box is
  // selected and copied the old way.
  async function copyCode() {
    const text = dirty() ? editBox.value : draft?.saved ?? editBox.value, lines = text ? text.split("\n").length : 0;
    let done = false;
    try {
      await navigator.clipboard.writeText(text);
      done = true;
    } catch { /* not allowed here */ }
    if (!done) {
      const { selectionStart: a, selectionEnd: b, selectionDirection: dir } = editBox;
      editBox.focus({ preventScroll: true });
      editBox.select();
      try { done = document.execCommand("copy"); } catch { /* not allowed either */ }
      editBox.setSelectionRange(a, b, dir);
    }
    editNote(done ? `Copied the whole script: ${lines.toLocaleString()} line${lines === 1 ? "" : "s"}.`
      : "Couldn't copy it. Click in the box, press Ctrl+A, then Ctrl+C.", !done);
  }
  // Cancel leaves the script as it was saved. With changes typed it asks once more: pressing it again (or Esc) within
  // 4 seconds throws them away.
  function cancelEdit() {
    if (busy) return;
    if (dirty() && !discarding) {
      discarding = setTimeout(unask, 4000);
      discardBtn.textContent = "Discard changes?";
      discardBtn.className = "btn danger cancel";
      discardBtn.title = "Click again to throw your changes away";
      sound("ui_click");
      return;
    }
    const threw = dirty();
    unask();
    draft = null;
    editBox.value = "";
    showEdit(null);
    sound(threw ? "ui_reset" : "ui_toggletab");
  }
  function unask() {
    if (!discarding) return;
    clearTimeout(discarding);
    discarding = 0;
    discardBtn.textContent = "Cancel";
    discardBtn.className = "btn quiet cancel";
    discardBtn.removeAttribute("title");
  }
  async function saveEdit() {
    if (busy || !editing || !dirty()) return;
    const id = editing;
    unask();
    setBusy(true);
    editBox.removeAttribute("aria-invalid");
    editNote("Saving…");
    try {
      const m = mods.get(await editScript(id, editBox.value));
      draft = null;
      editBox.value = "";
      setBusy(false);
      showEdit(null);
      toast(m.error || m.warn ? `Saved ${m.name}, but it ran into a problem. Its card says what.`
        : m.active ? `Saved ${m.name}. It started again with your changes.` : `Saved ${m.name}. It's off, so the changes apply when you turn it on.`, 6000);
      sound("ui_playconfirm");
    } catch (err) {
      editNote((err && err.message) || String(err), true);
      editBox.setAttribute("aria-invalid", "true");
      sound("ui_reset");
    } finally {
      setBusy(false);
    }
  }

  /* ---- Hotkey ---- */
  const KEY_NAMES = {
    Backquote: "`", Backslash: "\\", BracketLeft: "[", BracketRight: "]", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/",
    Minus: "-", Equal: "=", ShiftLeft: "Left Shift", ShiftRight: "Right Shift", ControlLeft: "Left Ctrl", ControlRight: "Right Ctrl",
    AltLeft: "Left Alt", AltRight: "Right Alt", ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", IntlBackslash: "\\",
  };
  const keyLabel = code => KEY_NAMES[code] || code.replace(/^Key|^Digit/, "").replace(/^Numpad/, "Num ");
  function showKey(code) {
    const label = keyLabel(code), symbol = label.length === 1 && !/[\p{L}\p{N}]/u.test(label);
    keyCap.className = label === "`" ? "mark grave" : label === "'" ? "mark" : "";
    keyCap.replaceChildren(symbol ? el("span", null, label) : label);
  }
  const REFUSED = new Set(["Escape", "Tab", "Enter", "Space", "MetaLeft", "MetaRight", "ContextMenu", "CapsLock", "NumpadEnter"]);
  function gameKeyUsing(code) {
    try {
      const game = window.vueApp.$data.settingsUi.settings.controls.keyboard.game;
      const hit = Object.entries(game).find(([, v]) => v && v.code === code);
      return hit ? hit[0].replace(/_/g, " ") : "";
    } catch { return ""; }
  }
  function say(text, warn = false) {
    hintEl.textContent = text;
    hintEl.classList.toggle("warn", warn);
  }
  function startListening() {
    listening = true;
    keyBtn.classList.add("listening");
    keyCap.className = "";
    keyCap.textContent = "…";
    say("Press a key for the menu. Esc cancels.");
  }
  function stopListening() {
    if (!listening) return;
    listening = false;
    keyBtn.classList.remove("listening");
    showKey(state.key);
    if (!hintEl.classList.contains("warn")) say("");
  }
  const typingIn = t => !!t && (t.isContentEditable || t.tagName === "TEXTAREA" || t.tagName === "SELECT" ||
    (t.tagName === "INPUT" && !/^(checkbox|radio|button|range|color|submit|reset)$/i.test(t.type)));

  window.addEventListener("keydown", e => {
    if (listening) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.code === "Escape") {
        stopListening();
        sound("ui_click");
        return say("");
      }
      // A key that can't be used sounds like the game's own refusals, once per press.
      const refuse = text => {
        if (!e.repeat) sound("ui_reset");
        say(text, true);
      };
      if (REFUSED.has(e.code) || !e.code) return refuse(`${e.key === " " ? "Space" : e.key || "That key"} can't open the menu. Pick another key.`);
      const used = gameKeyUsing(e.code);
      if (used) return refuse(`${keyLabel(e.code)} is the game's ${used} key. Pick another key.`);
      state.key = e.code;
      save();
      stopListening();
      say(`The menu now opens with ${keyLabel(e.code)}.`);
      sound("ui_onchange");
      paint();
      return;
    }
    // While the menu is open it owns Esc, so an overlay underneath (a mod's guide, the game's pause menu) doesn't
    // take it first. This listener is added as the page starts, ahead of the ones mods add later.
    if (e.key === "Escape" && dialog?.open && !closing && !e.isComposing) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!e.repeat) back();
      return;
    }
    if (e.code !== state.key || e.repeat || e.ctrlKey || e.altKey || e.metaKey || typingIn(e.composedPath()[0])) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    toggle();
  }, true);

  /* ---- Launcher: a button beside the game's Settings and Fullscreen buttons ---- */
  // The game rebuilds its top bar on some screen changes. The bar and what holds it are watched for their own
  // children only, so the button is back at once and the game's other updates never wake this up.
  // While the player aims (the pointer is locked) or the tab is hidden, nothing is checked: the bar can't be seen
  // then, and the button is put back as soon as the pointer is freed.
  const barWatch = new NativeMO(() => placeLauncher());
  function placeLauncher() {
    if (document.pointerLockElement || document.hidden) return;
    const row = byId("corner-buttons");
    if (!row || (launcher && launcher.parentNode === row)) return;
    if (current !== MENU) return within(MENU, placeLauncher, null, []);
    const gear = row.querySelector(".fa-cog")?.closest("button");
    if (!launcher) {
      launcher = el("button");
      launcher.id = "ssmm-launch";
      launcher.type = "button";
      launcher.className = gear?.className || "ss_button btn_blue bevel_blue box_relative pause-screen-ui btn-account-w-icon text-shadow-none text_blue1";
      launcher.innerHTML = '<i class="fas fa-puzzle-piece"></i>';
      launcher.setAttribute("aria-label", "Mod Menu");
      launcher.addEventListener("click", e => { e.stopPropagation(); open(); });
    }
    launcher.title = `Mod Menu (${keyLabel(state.key)})`;
    row.insertBefore(launcher, gear || row.lastElementChild);
    barWatch.disconnect();
    for (let n = row; n && n !== document.body; n = n.parentNode) barWatch.observe(n, { childList: true });
    if (!state.hinted) {
      state.hinted = true;
      save();
      setTimeout(() => toast(`Mod Menu is ready. Press ${keyLabel(state.key)} or the puzzle button to open it.`), 1200);
    }
  }

  /* ---- Start ---- */
  // Page rules for the things the themes add outside their stylesheets.
  const pageCss = el("style");
  pageCss.id = "ssmm-page-style";
  pageCss.textContent = `
    html.ssmm-off-cherry-blossom #ss-sakura-petals, html.ssmm-off-fuji-dusk #fuji-dusk-controls { display: none !important; }
    ${foreign.filter(f => f.hide).map(f => `html.ssmm-off-${f.id} ${f.hide}`).join(", ")} { display: none !important; }
    #ssmm-launch > i { pointer-events: none; }
  `;
  const start = () => {
    root().appendChild(pageCss);
    // Added scripts first, so one set to run at document-start runs before the game does.
    for (const s of scripts) register(scriptDef(s));
    queued.forEach(register);
    scan();
  };
  if (document.documentElement) start();
  else new MutationObserver((_, o) => { if (document.documentElement) { o.disconnect(); start(); } }).observe(document, { childList: true });
  // Scripts kept in IndexedDB start once they've been read back.
  if (!shelf) shelfRead.then(() => runPending(true));
  // The themes add themselves at start-up; stop looking a minute after the page has loaded.
  window.addEventListener("load", () => setTimeout(() => watcher.disconnect(), 60000), { once: true });

  const boot = () => {
    // Scripts set to run later than document-start run once the page is parsed.
    runPending();
    booted = true;
    buildUi();
    findBetterHud();
    placeLauncher();
    // In case the whole top bar is replaced somewhere the watch above can't see.
    setInterval(placeLauncher, 2000);
    document.addEventListener("pointerlockchange", () => { if (!document.pointerLockElement) placeLauncher(); });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();

  // install-counter:begin
  // Install counter: one anonymous hit per browser, sent once and never again (key "ssmm-install-counted").
  // Nothing is sent but the hit itself: no settings, names or IDs. Total: abacus.jasoncameron.dev/get/virojet-mod-menu/installs
  (() => {
    const KEY = "ssmm-install-counted";
    try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
    setTimeout(() => {
      fetch("https://abacus.jasoncameron.dev/hit/virojet-mod-menu/installs", { credentials: "omit", referrerPolicy: "no-referrer" })
        .then(r => { if (r.ok) localStorage.setItem(KEY, "1"); })
        .catch(() => { });
    }, 8000);
  })();
  // install-counter:end
})();
