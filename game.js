/* Morning Stall — local children's game. Progress stays in localStorage. */
(function () {
  const SAVE_KEY = "morning-stall-save-v1";
  const Art = window.StallArt;

  const NEIGHBORS = [
    { id: "mira", kind: "mira" },
    { id: "tovu", kind: "tovu" },
    { id: "luma", kind: "luma" },
    { id: "bram", kind: "bram" },
  ];
  const DISHES = ["sunring", "fruitbowl", "harbortea", "honeytoast"];
  const PANTRY = ["flour", "water", "berry", "apple", "tea", "bread", "honey", "sesame", "lemon"];

  const STR = {
    tr: {
      title: "Morning Stall",
      mix: "Karıştır",
      warm: "Isıt",
      serve: "İkram et",
      order: "Sipariş",
      free: "Serbest",
      tidy: "Topla",
      mute: "Sesi kapat",
      unmute: "Sesi aç",
      lang: "English",
      hintOrder: "Resimdeki kahvaltıyı hazırla",
      hintFree: "İstediğini pişir",
      hintServe: "Tabağı komşuya uzat",
      thanksMatch: "Çok güzel olmuş!",
      thanksSilly: "Neşeli bir tabak, teşekkürler!",
      kept: "Tezgâhta duruyor",
      names: { mira: "Mira", tovu: "Tovu", luma: "Luma", bram: "Bram" },
    },
    en: {
      title: "Morning Stall",
      mix: "Mix",
      warm: "Warm",
      serve: "Serve",
      order: "Order",
      free: "Free cook",
      tidy: "Tidy",
      mute: "Mute sound",
      unmute: "Unmute sound",
      lang: "Türkçe",
      hintOrder: "Make the breakfast in the picture",
      hintFree: "Cook whatever you like",
      hintServe: "Hold the plate out to your neighbor",
      thanksMatch: "That looks lovely!",
      thanksSilly: "A cheerful plate, thank you!",
      kept: "Kept on the counter",
      names: { mira: "Mira", tovu: "Tovu", luma: "Luma", bram: "Bram" },
    },
  };

  const els = {
    title: document.getElementById("title"),
    lang: document.getElementById("btn-lang"),
    mute: document.getElementById("btn-mute"),
    neighbor: document.getElementById("neighbor"),
    neighborName: document.getElementById("neighbor-name"),
    bubble: document.getElementById("bubble"),
    bubblePic: document.getElementById("bubble-pic"),
    reaction: document.getElementById("reaction"),
    hint: document.getElementById("hint"),
    pantry: document.getElementById("pantry"),
    bowl: document.getElementById("zone-bowl"),
    pan: document.getElementById("zone-pan"),
    plate: document.getElementById("zone-plate"),
    bitsBowl: document.getElementById("bits-bowl"),
    bitsPan: document.getElementById("bits-pan"),
    bitsPlate: document.getElementById("bits-plate"),
    artBowl: document.getElementById("art-bowl"),
    artPan: document.getElementById("art-pan"),
    artPlate: document.getElementById("art-plate"),
    steam: document.getElementById("steam"),
    mix: document.getElementById("btn-mix"),
    warm: document.getElementById("btn-warm"),
    serve: document.getElementById("btn-serve"),
    order: document.getElementById("btn-order"),
    free: document.getElementById("btn-free"),
    tidy: document.getElementById("btn-tidy"),
    kept: document.getElementById("kept"),
    keptPic: document.getElementById("kept-pic"),
    ghost: document.getElementById("ghost"),
  };

  function freshState() {
    return {
      lang: "tr",
      muted: false,
      mode: "order",
      neighborIndex: 0,
      orderDish: DISHES[0],
      bowl: [],
      pan: [],
      plate: [],
      mixed: false,
      warmed: false,
      kept: null,
      phase: "cook",
      visits: 0,
    };
  }

  let state = load() || freshState();
  let picked = null;
  let drag = null;
  let audioCtx = null;
  let warmTimer = null;
  let reactTimer = null;

  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object") return null;
      const base = freshState();
      return Object.assign(base, data, {
        bowl: Array.isArray(data.bowl) ? data.bowl : [],
        pan: Array.isArray(data.pan) ? data.pan : [],
        plate: Array.isArray(data.plate) ? data.plate : [],
        lang: data.lang === "en" ? "en" : "tr",
      });
    } catch (err) {
      return null;
    }
  }

  function save() {
    const copy = {
      lang: state.lang,
      muted: state.muted,
      mode: state.mode,
      neighborIndex: state.neighborIndex,
      orderDish: state.orderDish,
      bowl: state.bowl,
      pan: state.pan,
      plate: state.plate,
      mixed: state.mixed,
      warmed: state.warmed,
      kept: state.kept,
      phase: "cook",
      visits: state.visits,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(copy));
  }

  function t() {
    return STR[state.lang] || STR.tr;
  }

  function neighbor() {
    return NEIGHBORS[state.neighborIndex % NEIGHBORS.length];
  }

  function unlockAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }

  function tone(freq, dur, type, gain) {
    if (state.muted || !audioCtx) return;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type || "sine";
    o.frequency.value = freq;
    g.gain.value = gain || 0.05;
    o.connect(g);
    g.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    o.start(now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.stop(now + dur);
  }

  function sPop() { tone(520, 0.09, "triangle", 0.05); }
  function sDrop() { tone(340, 0.1, "sine", 0.05); }
  function sMix() { tone(220, 0.16, "sawtooth", 0.03); tone(280, 0.18, "triangle", 0.03); }
  function sWarm() { tone(660, 0.12, "sine", 0.04); tone(880, 0.2, "triangle", 0.03); }
  function sHappy() {
    tone(523, 0.12, "sine", 0.05);
    setTimeout(() => tone(659, 0.12, "sine", 0.05), 90);
    setTimeout(() => tone(784, 0.18, "sine", 0.05), 180);
  }

  function bitsHtml(list) {
    return list.map((id) => `<span class="bit">${Art.foods[id] || ""}</span>`).join("");
  }

  function platePicture() {
    const kind = describePlate();
    return Art.dishes[kind] || Art.dishes.silly;
  }

  function describePlate() {
    const items = state.plate;
    if (!items.length) return "empty";
    const set = new Set(items);
    const only = (allowed) => items.every((id) => allowed.indexOf(id) !== -1);
    if (set.has("flour") && only(["flour", "water", "sesame"])) return "sunring";
    if ((set.has("berry") || set.has("apple")) && only(["berry", "apple"])) return "fruitbowl";
    if (set.has("tea") && only(["tea", "water", "lemon"])) return "harbortea";
    if (set.has("bread") && only(["bread", "honey"])) return "honeytoast";
    return "silly";
  }

  function matchesOrder() {
    if (state.mode !== "order") return false;
    const pic = describePlate();
    return pic === state.orderDish;
  }

  function renderChrome() {
    const copy = t();
    document.documentElement.lang = state.lang;
    document.title = copy.title;
    els.title.textContent = copy.title;
    els.lang.innerHTML = state.lang === "tr" ? Art.icons.langTr : Art.icons.langEn;
    els.lang.setAttribute("aria-label", copy.lang);
    els.mute.innerHTML = state.muted ? Art.icons.mute : Art.icons.sound;
    els.mute.setAttribute("aria-pressed", state.muted ? "true" : "false");
    els.mute.setAttribute("aria-label", state.muted ? copy.unmute : copy.mute);
    els.mix.innerHTML = Art.icons.mix + "<span>" + copy.mix + "</span>";
    els.warm.innerHTML = Art.icons.warm + "<span>" + copy.warm + "</span>";
    els.serve.innerHTML = Art.icons.serve + "<span>" + copy.serve + "</span>";
    els.order.innerHTML = Art.icons.order + "<span>" + copy.order + "</span>";
    els.free.innerHTML = Art.icons.free + "<span>" + copy.free + "</span>";
    els.tidy.innerHTML = Art.icons.tidy + "<span>" + copy.tidy + "</span>";
    els.order.classList.toggle("on", state.mode === "order");
    els.free.classList.toggle("on", state.mode === "free");
  }

  function renderNeighbor() {
    const n = neighbor();
    const mood = state.phase === "react" ? "happy" : "wait";
    els.neighbor.innerHTML = Art.face(n.kind, mood);
    els.neighborName.textContent = t().names[n.id];
    if (state.mode === "order" && state.phase !== "react") {
      els.bubble.hidden = false;
      els.bubblePic.innerHTML = Art.dishes[state.orderDish];
    } else {
      els.bubble.hidden = state.mode !== "order";
      if (state.mode === "order") els.bubblePic.innerHTML = Art.dishes[state.orderDish];
    }
  }

  function renderStations() {
    els.artBowl.innerHTML = Art.stations.bowl;
    els.artPan.innerHTML = Art.stations.pan;
    els.bitsBowl.innerHTML = bitsHtml(state.bowl);
    els.bitsPan.innerHTML = bitsHtml(state.pan);
    if (state.plate.length) {
      els.artPlate.innerHTML = platePicture();
      els.bitsPlate.innerHTML = "";
    } else {
      els.artPlate.innerHTML = Art.stations.plate;
      els.bitsPlate.innerHTML = "";
    }
    els.bowl.classList.toggle("ready", state.mixed);
    els.pan.classList.toggle("ready", state.warmed);
    els.steam.hidden = !state.warmed;
    if (state.kept) {
      els.kept.hidden = false;
      els.keptPic.innerHTML = Art.dishes[state.kept] || Art.dishes.silly;
      els.kept.setAttribute("aria-label", t().kept);
    } else {
      els.kept.hidden = true;
    }
    const copy = t();
    if (state.plate.length) els.hint.textContent = copy.hintServe;
    else if (state.mode === "free") els.hint.textContent = copy.hintFree;
    else els.hint.textContent = copy.hintOrder;
  }

  function renderPantry() {
    els.pantry.innerHTML = PANTRY.map((id) => {
      const pickedClass = picked === id ? " picked" : "";
      return `<button type="button" class="pantry-item${pickedClass}" data-food="${id}" aria-label="${id}">${Art.foods[id]}</button>`;
    }).join("");
  }

  function render() {
    renderChrome();
    renderNeighbor();
    renderStations();
    renderPantry();
  }

  function addTo(zone, food) {
    if (state.phase === "react") return;
    if (zone === "bowl" && state.bowl.length < 6) {
      state.bowl.push(food);
      state.mixed = false;
    } else if (zone === "pan" && state.pan.length < 4) {
      state.pan.push(food);
      state.warmed = false;
    } else if (zone === "plate" && state.plate.length < 6) {
      state.plate.push(food);
    } else {
      return;
    }
    sDrop();
    picked = null;
    save();
    render();
  }

  function pourReadyOntoPlate() {
    const moving = [];
    if (state.mixed) moving.push.apply(moving, state.bowl);
    if (state.warmed) moving.push.apply(moving, state.pan);
    moving.forEach((id) => {
      if (state.plate.length < 6) state.plate.push(id);
    });
    if (state.mixed) {
      state.bowl = [];
      state.mixed = false;
    }
    if (state.warmed) {
      state.pan = [];
      state.warmed = false;
    }
  }

  function mixBowl() {
    if (!state.bowl.length || state.phase === "react") return;
    unlockAudio();
    state.mixed = true;
    sMix();
    save();
    render();
  }

  function warmPan() {
    if (state.phase === "react") return;
    if (!state.pan.length && state.mixed) {
      state.pan = state.bowl.slice();
      state.bowl = [];
      state.mixed = false;
    }
    if (!state.pan.length) return;
    unlockAudio();
    els.pan.classList.add("hot");
    els.steam.hidden = false;
    clearTimeout(warmTimer);
    warmTimer = setTimeout(() => {
      state.warmed = true;
      sWarm();
      els.pan.classList.remove("hot");
      save();
      render();
    }, 900);
  }

  function serve() {
    if (state.phase === "react") return;
    unlockAudio();
    if (!state.plate.length) pourReadyOntoPlate();
    if (!state.plate.length && (state.bowl.length || state.pan.length)) {
      state.plate = state.bowl.concat(state.pan).slice(0, 6);
      state.bowl = [];
      state.pan = [];
      state.mixed = false;
      state.warmed = false;
    }
    if (!state.plate.length) {
      els.plate.classList.add("hot");
      setTimeout(() => els.plate.classList.remove("hot"), 400);
      return;
    }
    const match = matchesOrder();
    const picture = describePlate();
    const kindLine = match || state.mode === "free" ? t().thanksMatch : t().thanksSilly;
    if (state.mode === "free") state.kept = picture === "empty" ? "silly" : picture;
    state.phase = "react";
    state.visits += 1;
    els.neighbor.classList.remove("hop", "wave");
    void els.neighbor.offsetWidth;
    els.neighbor.classList.add(match || state.mode === "free" ? "hop" : "wave");
    sHappy();
    save();
    render();
    els.reaction.hidden = false;
    els.reaction.textContent = kindLine;
    clearTimeout(reactTimer);
    reactTimer = setTimeout(nextVisit, 1800);
  }

  function nextVisit() {
    state.phase = "cook";
    state.plate = [];
    state.bowl = [];
    state.pan = [];
    state.mixed = false;
    state.warmed = false;
    if (state.mode === "order") {
      state.neighborIndex = (state.neighborIndex + 1) % NEIGHBORS.length;
      state.orderDish = DISHES[state.neighborIndex % DISHES.length];
    }
    els.reaction.hidden = true;
    save();
    render();
  }

  function tidy() {
    clearTimeout(reactTimer);
    clearTimeout(warmTimer);
    state.phase = "cook";
    state.bowl = [];
    state.pan = [];
    state.plate = [];
    state.mixed = false;
    state.warmed = false;
    state.kept = null;
    els.reaction.hidden = true;
    if (state.mode === "order") {
      state.neighborIndex = (state.neighborIndex + 1) % NEIGHBORS.length;
      state.orderDish = DISHES[state.visits % DISHES.length];
    }
    sPop();
    save();
    render();
  }

  function zoneFromPoint(x, y) {
    const stack = document.elementsFromPoint(x, y);
    for (let i = 0; i < stack.length; i++) {
      const zone = stack[i].closest && stack[i].closest("[data-zone]");
      if (zone) return zone.getAttribute("data-zone");
      if (stack[i].id === "neighbor" || (stack[i].closest && stack[i].closest("#neighbor"))) return "neighbor";
    }
    return null;
  }

  function onPantryPointerDown(ev) {
    const btn = ev.target.closest(".pantry-item");
    if (!btn) return;
    unlockAudio();
    const food = btn.getAttribute("data-food");
    drag = { food: food, x: ev.clientX, y: ev.clientY, moved: false, id: ev.pointerId };
    btn.setPointerCapture(ev.pointerId);
  }

  function onPointerMove(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    const dx = ev.clientX - drag.x;
    const dy = ev.clientY - drag.y;
    if (!drag.moved && dx * dx + dy * dy > 36) {
      drag.moved = true;
      els.ghost.hidden = false;
      els.ghost.innerHTML = Art.foods[drag.food];
    }
    if (drag.moved) {
      els.ghost.style.left = ev.clientX - 32 + "px";
      els.ghost.style.top = ev.clientY - 32 + "px";
      document.querySelectorAll(".station").forEach((el) => el.classList.remove("hot"));
      const zone = zoneFromPoint(ev.clientX, ev.clientY);
      if (zone && zone !== "neighbor") {
        const node = document.querySelector('[data-zone="' + zone + '"]');
        if (node) node.classList.add("hot");
      }
    }
  }

  function onPointerUp(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    document.querySelectorAll(".station").forEach((el) => el.classList.remove("hot"));
    els.ghost.hidden = true;
    const food = drag.food;
    const moved = drag.moved;
    drag = null;
    if (moved) {
      const zone = zoneFromPoint(ev.clientX, ev.clientY);
      if (zone === "bowl" || zone === "pan" || zone === "plate") addTo(zone, food);
      else if (zone === "neighbor") {
        addTo("plate", food);
        serve();
      }
    } else {
      picked = picked === food ? null : food;
      sPop();
      renderPantry();
    }
  }

  function onZoneTap(ev) {
    const zoneEl = ev.target.closest("[data-zone]");
    if (!zoneEl) return;
    const zone = zoneEl.getAttribute("data-zone");
    unlockAudio();
    if (picked) {
      addTo(zone, picked);
      return;
    }
    if (zone === "bowl" && (state.mixed || state.bowl.length)) {
      state.bowl.forEach((id) => { if (state.plate.length < 6) state.plate.push(id); });
      state.bowl = [];
      state.mixed = false;
      sDrop();
      save();
      render();
    } else if (zone === "pan" && (state.warmed || state.pan.length)) {
      state.pan.forEach((id) => { if (state.plate.length < 6) state.plate.push(id); });
      state.pan = [];
      state.warmed = false;
      sDrop();
      save();
      render();
    } else if (zone === "plate" && state.plate.length) {
      serve();
    }
  }

  els.pantry.addEventListener("pointerdown", onPantryPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  els.bowl.addEventListener("click", onZoneTap);
  els.pan.addEventListener("click", onZoneTap);
  els.plate.addEventListener("click", onZoneTap);
  els.neighbor.addEventListener("click", () => { unlockAudio(); serve(); });

  els.mix.addEventListener("click", mixBowl);
  els.warm.addEventListener("click", warmPan);
  els.serve.addEventListener("click", serve);
  els.order.addEventListener("click", () => {
    unlockAudio();
    state.mode = "order";
    sPop();
    save();
    render();
  });
  els.free.addEventListener("click", () => {
    unlockAudio();
    state.mode = "free";
    sPop();
    save();
    render();
  });
  els.tidy.addEventListener("click", () => { unlockAudio(); tidy(); });
  els.mute.addEventListener("click", () => {
    unlockAudio();
    state.muted = !state.muted;
    save();
    renderChrome();
  });
  els.lang.addEventListener("click", () => {
    unlockAudio();
    state.lang = state.lang === "tr" ? "en" : "tr";
    save();
    render();
  });

  if (state.phase === "react") state.phase = "cook";
  if (!DISHES.includes(state.orderDish)) state.orderDish = DISHES[0];
  render();
})();
