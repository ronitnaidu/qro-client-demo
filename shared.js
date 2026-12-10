/* ================================================================
   QROrder — shared data + live sync engine
   One file, four restaurant identities, zero backend.
   Customer app + admin panel stay in sync via
   localStorage + BroadcastChannel (cross-tab, real-time, offline).
   ================================================================ */
"use strict";

/* ---------------- 4 identities, 1 engine ---------------- */
window.RESTOS = {
  "spice-garden": {
    name: "Spice Garden",
    tag: "Fusion Kitchen & Café",
    logo: "🌶️",
    vibe: "playful",
    upiId: "spicegarden@ybl",
    upiName: "Spice Garden",
    categories: [
      { id: "starters", label: "Starters", ico: "🔥", cta: "cta-flame" },
      { id: "mains",    label: "Mains",    ico: "🍳", cta: "cta-wok"   },
      { id: "drinks",   label: "Drinks",   ico: "🥤", cta: "cta-cup"   },
      { id: "sweets",   label: "Desserts", ico: "🍦", cta: "cta-cone"  },
    ],
    dishes: [
      { id: "paneer-tikka",   cat: "starters", name: "Paneer Tikka",     desc: "Charred cubes, mint chutney",   price: 220, emoji: "🧀", tags: ["veg"] },
      { id: "chilli-chicken", cat: "starters", name: "Chilli Chicken",   desc: "Crispy, soy & fiery pepper",    price: 260, emoji: "🍗", tags: ["nonveg"] },
      { id: "aloo-samosa",    cat: "starters", name: "Aloo Samosa",      desc: "Hot, spiced potato · 2 pcs",    price: 90,  emoji: "🥟", tags: ["veg"] },
      { id: "spring-roll",    cat: "starters", name: "Crispy Spring Roll",desc:"Shrimp, glass wrap, dip",       price: 140, emoji: "🌯", tags: ["nonveg"] },
      { id: "fried-rice",     cat: "mains",    name: "Crispy Fried Rice",desc: "Wok-tossed, egg & scallion",    price: 240, emoji: "🍚", tags: ["nonveg"] },
      { id: "biryani",        cat: "mains",    name: "Hyderabadi Biryani",desc:"Dum-cooked · 40 min, worth it", price: 320, emoji: "🍛", tags: ["nonveg"] },
      { id: "butter-chicken", cat: "mains",    name: "Butter Chicken",   desc: "Silky makhani · with rotis",    price: 340, emoji: "🍲", tags: ["nonveg"] },
      { id: "veg-thali",      cat: "mains",    name: "Special Veg Thali",desc: "5 curries · salad · rice",      price: 260, emoji: "🍱", tags: ["veg"] },
      { id: "masala-chaas",   cat: "drinks",   name: "Masala Chaas",     desc: "Spicy buttermilk, pomegranate", price: 80,  emoji: "🥛", tags: ["veg"] },
      { id: "fresh-lime",     cat: "drinks",   name: "Fresh Lime",       desc: "Juiced to order, chaat masala", price: 90,  emoji: "🍋", tags: ["veg"] },
      { id: "cold-coffee",    cat: "drinks",   name: "Cold Coffee",      desc: "Chai-spiced, whipped cream",    price: 160, emoji: "☕", tags: ["veg"] },
      { id: "gulab-jamun",    cat: "sweets",   name: "Gulab Jamun",      desc: "Warm, cardamom syrup",          price: 120, emoji: "🍮", tags: ["veg"] },
      { id: "kulfi-falooda",  cat: "sweets",   name: "Kulfi Falooda",   desc: "Malai kulfi, basil seeds",      price: 150, emoji: "🍨", tags: ["veg"] },
      { id: "choco-lava",     cat: "sweets",   name: "Choco Lava Cake",  desc: "Molten center, vanilla scoop",  price: 180, emoji: "🍫", tags: ["veg"] },
      { id: "brownie-sundae", cat: "sweets",   name: "Brownie Sundae",  desc: "Walnut brownie, hot fudge",     price: 200, emoji: "🥣", tags: ["veg"] },
    ],
  },

  "noir-cafe": {
    name: "Noir Café",
    tag: "Specialty coffee · pastries",
    logo: "☕",
    vibe: "noir",
    upiId: "noircafe@oksbi",
    upiName: "Noir Cafe",
    categories: [
      { id: "brews",  label: "Brews",  ico: "☕", cta: "cta-cup"   },
      { id: "bites",  label: "Bites",  ico: "🥐", cta: "cta-flame" },
      { id: "sweets", label: "Sweets", ico: "🍰", cta: "cta-cone"  },
    ],
    dishes: [
      { id: "v60",         cat: "brews",  name: "V60 · Ethiopia",    desc: "Jasmine, apricot · slow pour", price: 220, emoji: "☕", tags: [] },
      { id: "flat-white",  cat: "brews",  name: "Flat White",        desc: "Double ristretto, silky",     price: 240, emoji: "☕", tags: [] },
      { id: "nitro",       cat: "brews",  name: "Nitro Cold Brew",   desc: "Nitrogenated, 18h steep",      price: 280, emoji: "🧋", tags: [] },
      { id: "matcha",      cat: "brews",  name: "Matcha Latte",      desc: "Ceremonial grade · oat ok",   price: 260, emoji: "🍵", tags: [] },
      { id: "croissant",   cat: "bites",  name: "Butter Croissant",  desc: "Laminated in-house, 27 layers", price: 180, emoji: "🥐", tags: [] },
      { id: "avo-toast",   cat: "bites",  name: "Avocado Toast",     desc: "Sourdough, chili oil, seeds",  price: 260, emoji: "🥑", tags: [] },
      { id: "truffle-mac", cat: "bites",  name: "Truffle Mac",       desc: "Parmesan crisp, black truffle", price: 340, emoji: "🍝", tags: [] },
      { id: "basque",      cat: "sweets", name: "Basque Cheesecake", desc: "Burnt top, cold cream",        price: 320, emoji: "🍰", tags: [] },
      { id: "tiramisu",    cat: "sweets", name: "Dark Tiramisu",     desc: "70% cacao, espresso soak",     price: 340, emoji: "🍫", tags: [] },
      { id: "panna-cotta", cat: "sweets", name: "Panna Cotta",       desc: "Vanilla bean, fig compote",    price: 280, emoji: "🍮", tags: [] },
    ],
  },

  "neon-burger": {
    name: "Neon Burger Co.",
    tag: "Smash · street · after-dark",
    logo: "🍔",
    vibe: "neon",
    upiId: "neonburger@paytm",
    upiName: "Neon Burger Co",
    categories: [
      { id: "burgers", label: "Burgers", ico: "🍔", cta: "cta-flame" },
      { id: "sides",   label: "Sides",   ico: "🍟", cta: "cta-wok"   },
      { id: "shakes",  label: "Shakes",  ico: "🥤", cta: "cta-cup"   },
      { id: "combos",  label: "Combos",  ico: "⚡", cta: "cta-cone"  },
    ],
    dishes: [
      { id: "classic-smash", cat: "burgers", name: "Classic Smash",    desc: "Double patty, American cheese, secret sauce", price: 220, emoji: "🍔", tags: ["nonveg"] },
      { id: "bbq-crispy",    cat: "burgers", name: "BBQ Crispy",       desc: "Crisp chicken, smoky glaze, slaw",          price: 240, emoji: "🍔", tags: ["nonveg"] },
      { id: "truffle-veg",   cat: "burgers", name: "Truffle Veg Patty",desc: "Black truffle, charred aubergine, brie",    price: 210, emoji: "🍞", tags: ["veg"] },
      { id: "fire-vegan",    cat: "burgers", name: "Fire Vegan",       desc: "Soy bean patty, fire sauce, pickles",       price: 190, emoji: "🌶️", tags: ["veg"] },
      { id: "triple-fries",  cat: "sides",    name: "Triple Fries",     desc: "Sea-salt, hand-cut · big",                 price: 120, emoji: "🍟", tags: ["veg"] },
      { id: "onion-rings",   cat: "sides",    name: "Onion Rings",      desc: "Crisp, with smoky dip",                     price: 110, emoji: "🧅", tags: ["veg"] },
      { id: "loaded-fries",  cat: "sides",    name: "Loaded Fries",     desc: "Cheese, jalapeño, bacon bit",             price: 160, emoji: "🧀", tags: ["nonveg"] },
      { id: "choc-shake",    cat: "shakes",   name: "Chocolate Shake",  desc: "Thick, malted, whipped",                  price: 150, emoji: "🥤", tags: ["veg"] },
      { id: "straw-shake",   cat: "shakes",   name: "Strawberry Shake", desc: "Real fruit, extra cream",                 price: 150, emoji: "🍓", tags: ["veg"] },
      { id: "smash-combo",   cat: "combos",   name: "Smash Combo",     desc: "Burger + fries + shake",                  price: 390, emoji: "⚡", tags: ["nonveg"] },
      { id: "family-box",    cat: "combos",   name: "Family Box",      desc: "4 burgers, fries, 4 shakes",              price: 1190, emoji: "📦", tags: ["nonveg"] },
    ],
  },

  "frost-bowl": {
    name: "Frost Bowl",
    tag: "Dessert & frozen · cool-down",
    logo: "🍧",
    vibe: "frost",
    upiId: "frostbowl@icici",
    upiName: "Frost Bowl",
    categories: [
      { id: "bowls",   label: "Frost Bowls", ico: "🍨", cta: "cta-cone" },
      { id: "shakes",  label: "Shakes",       ico: "🥤", cta: "cta-cup"  },
      { id: "bites",   label: "Chill Bites",  ico: "🍡", cta: "cta-wok"  },
    ],
    dishes: [
      { id: "choc-frost",   cat: "bowls",  name: "Chocolate Frost Bowl", desc: "Choc ice, nut crunch, hot fudge", price: 190, emoji: "🍨", tags: ["veg"] },
      { id: "mango-kulfi",  cat: "bowls",  name: "Mango Kulfi",        desc: "Alphonso, saffron, pistachio",    price: 160, emoji: "🥭", tags: ["veg"] },
      { id: "matcha-bowl",  cat: "bowls",  name: "Matcha Frost Bowl",  desc: "Green tea, white choc, mochi",    price: 210, emoji: "🍵", tags: ["veg"] },
      { id: "biscoff",      cat: "bowls",  name: "Biscoff Sundae",     desc: "Cookie crunch, custard, cream",   price: 220, emoji: "🥮", tags: ["veg"] },
      { id: "banana-shake", cat: "shakes",  name: "Banana Cream Shake", desc: "Thick, classic, vanilla",         price: 140, emoji: "🍌", tags: ["veg"] },
      { id: "pista-milk",   cat: "shakes",  name: "Pista Kulfi Shake", desc: "Pistachio kulfi, milkshake",       price: 180, emoji: "🥜", tags: ["veg"] },
      { id: "choco-brownie",cat: "bites",  name: "Choco Chunk Brownie",desc: "Warm, molten center",             price: 150, emoji: "🍫", tags: ["veg"] },
      { id: "frappe",       cat: "bites",  name: "Coffee Frappé",      desc: "Frothed, espresso, cold foam",     price: 200, emoji: "☕", tags: ["veg"] },
    ],
  },
};

/* theme preview meta (used by showcase + admin switcher) */
window.VIBEMETA = {
  playful: { label: "Playful",  colors: ["#FFF6EC", "#FF4D2E", "#FFB020"] },
  noir:    { label: "Premium Minimal", colors: ["#F4F0E8", "#191712", "#9A7B2F"] },
  neon:    { label: "Neon Street", colors: ["#0E0E1A", "#FF2D78", "#00E5FF"] },
  frost:   { label: "Frost Pastel", colors: ["#EAF6FB", "#2AB7A9", "#7FB8D8"] },
};

/* ================================================================
   Live sync store — localStorage (source of truth) +
   BroadcastChannel (instant cross-tab) + storage event (fallback).
   No server. Works offline. This is the seam that becomes a
   real backend in production.
   ================================================================ */
(function () {
  var bc = ("BroadcastChannel" in window) ? new BroadcastChannel("qro-sync") : null;
  var listeners = [];
  var K = {
    orders:   function (r) { return "qro.orders." + r; },
    menu:     function (r) { return "qro.menu." + r; },
    settings: function (r) { return "qro.settings." + r; },
  };
  function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function write(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
    if (bc) { try { bc.postMessage({ ch: key }); } catch (e) {} }
  }

  var store = {
    /* ---- orders ---- */
    orders: function (r) { return read(K.orders(r)) || []; },
    addOrder: function (o) {
      o.createdAt = Date.now();
      o.status = o.status || "received";
      var a = store.orders(o.resto);
      a.unshift(o);
      if (a.length > 80) a.length = 80;
      write(K.orders(o.resto), a);
      store.emit(o.resto, "orders");
      return o;
    },
    setOrderStatus: function (resto, id, status, extra) {
      var a = store.orders(resto), o = null;
      for (var i = 0; i < a.length; i++) if (a[i].id === id) o = a[i];
      if (!o) return;
      o.status = status;
      o.updatedAt = Date.now();
      if (extra) for (var k in extra) o[k] = extra[k];
      write(K.orders(resto), a);
      store.emit(resto, "orders");
    },
    /* ---- menu state: { live:true, oos:{dishId:true} } ---- */
    menu: function (r) { return read(K.menu(r)) || { live: true, oos: {} }; },
    setMenuLive: function (resto, live) { var m = store.menu(resto); m.live = live; write(K.menu(resto), m); store.emit(resto, "menu"); },
    setDishOOS: function (resto, dishId, oos) {
      var m = store.menu(resto);
      if (oos) m.oos[dishId] = true; else delete m.oos[dishId];
      write(K.menu(resto), m); store.emit(resto, "menu");
    },
    /* ---- settings: { upi, tables } ---- */
    settings: function (r) { return read(K.settings(r)) || {}; },
    saveSettings: function (resto, patch) {
      var s = Object.assign({}, store.settings(resto), patch);
      write(K.settings(resto), s); store.emit(resto, "settings");
    },
    upiOf: function (resto) { var s = store.settings(resto); return s.upi || (window.RESTOS[resto] && window.RESTOS[resto].upiId) || ""; },

    emit: function (resto, ch) { for (var i = 0; i < listeners.length; i++) listeners[i]({ resto: resto, ch: ch }); },
    subscribe: function (fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (x) { return x !== fn; }); }; },
  };

  if (bc) bc.onmessage = function () { for (var i = 0; i < listeners.length; i++) listeners[i]({ crossTab: true }); };
  window.addEventListener("storage", function (e) {
    if (e.key && e.key.indexOf("qro.") === 0) for (var i = 0; i < listeners.length; i++) listeners[i]({ crossTab: true });
  });

  window.store = store;
  window.qroK = K;
})();
