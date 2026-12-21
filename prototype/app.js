const categories = [
  { id: "all", label: "All Picks", emoji: "🍽️", bg: "#FFF3E8" },
  { id: "protein", label: "High-Protein", emoji: "🍗", bg: "#FEF2F2" },
  { id: "biryani", label: "Biryani", emoji: "🍛", bg: "#FEFCE8" },
  { id: "pizzas", label: "Pizzas", emoji: "🍕", bg: "#FFF7ED" },
  { id: "local", label: "Night Stalls", emoji: "🌯", bg: "#F0FDF4" },
  { id: "burgers", label: "Burgers", emoji: "🍔", bg: "#FFFBEB" },
  { id: "instamart", label: "Instamart 1 AM", emoji: "🥚", bg: "#EFF6FF" },
];

const restaurants = [
  {
    id: "r1", name: "Donne Biryani House", rating: "4.3", eta: "11:00 PM Pod",
    cuisines: "Biryani, Kebabs, High-Protein", area: "Malmaddi • 1.8 km",
    offer: "ITEMS AT ₹169", topTag: "Mess-Breaker",
    dish: "Chicken Donne Biryani + Egg", price: 169,
    cats: ["all", "biryani", "protein", "under180"],
    grad: "linear-gradient(135deg, #2d3a1f 0%, #6b7b3c 100%)", icon: "🍛"
  },
  {
    id: "r2", name: "Sattur Gate 2 Night Stall", rating: "4.4", eta: "11:00 PM Pod",
    cuisines: "Egg Rolls, Chai, Fast Food", area: "Sattur Colony • 0.3 km",
    offer: "LOCAL STALL • ₹110", topTag: "Campus Local",
    dish: "2x Double Egg Roll + Chai", price: 110,
    cats: ["all", "local", "under180", "protein"],
    grad: "linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)", icon: "🌯"
  },
  {
    id: "r3", name: "KFC — Squad Bucket", rating: "4.3", eta: "11:00 PM Pod",
    cuisines: "Burgers, Rolls, Crispy Chicken", area: "Maratha Colony • 2.1 km",
    offer: "₹5 BATCH DROP", topTag: "Squad Favorite",
    dish: "2x Chicken Zinger + Rice Bowl", price: 180,
    cats: ["all", "burgers", "protein", "under180"],
    grad: "linear-gradient(135deg, #991b1b 0%, #dc2626 100%)", icon: "🍗"
  },
  {
    id: "r4", name: "Pizza Hut — Hostel Combo", rating: "4.3", eta: "11:00 PM Pod",
    cuisines: "Pizzas, Garlic Bread, Veg", area: "Shivanandnagar • 2.0 km",
    offer: "ITEMS AT ₹159", topTag: "Veg Friendly",
    dish: "Personal Paneer Makhani Pizza", price: 159,
    cats: ["all", "pizzas", "under180"],
    grad: "linear-gradient(135deg, #431407 0%, #b45309 100%)", icon: "🍕"
  },
  {
    id: "r5", name: "S Jail — Protein & Mughlai", rating: "4.0", eta: "11:00 PM Pod",
    cuisines: "Mughlai, Chinese, Non-Veg", area: "Vidyagiri • 1.5 km",
    offer: "30G PROTEIN • ₹175", topTag: "High Protein",
    dish: "Tandoori Chicken Half + Roti", price: 175,
    cats: ["all", "protein", "under180"],
    grad: "linear-gradient(135deg, #374151 0%, #1f2937 100%)", icon: "🍖"
  },
  {
    id: "r6", name: "Swiggy Instamart Night-Owl", rating: "4.8", eta: "1:00 AM Pod",
    cuisines: "Boiled Eggs, Whey Shake, Snacks", area: "Sattur Dark Store • 0.9 km",
    offer: "1 AM INSTAMART", topTag: "Instamart 1 AM",
    dish: "6 Boiled Eggs + Protein Shake", price: 175,
    cats: ["all", "instamart", "protein", "under180"],
    grad: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)", icon: "🥚"
  },
  {
    id: "r7", name: "Vidyagiri Paneer & Bowl Co.", rating: "4.2", eta: "8:30 PM Pod",
    cuisines: "Healthy Bowls, Paneer, Dal", area: "Vidyagiri • 1.4 km",
    offer: "₹0 DINNER DROP", topTag: "Under ₹180",
    dish: "Paneer Tikka Rice Bowl", price: 155,
    cats: ["all", "protein", "under180"],
    grad: "linear-gradient(135deg, #065f46 0%, #10b981 100%)", icon: "🥗"
  },
  {
    id: "r8", name: "Campus Maggi & Bun Maska", rating: "4.5", eta: "1:00 AM Pod",
    cuisines: "Late-Night Snacks, Maggi, Coffee", area: "Ittigatti Road • 0.4 km",
    offer: "ITEMS AT ₹85", topTag: "Campus Local",
    dish: "Cheese Egg Maggi + Cold Coffee", price: 85,
    cats: ["all", "local", "under180"],
    grad: "linear-gradient(135deg, #713f12 0%, #ca8a04 100%)", icon: "🍜"
  }
];

const SYNC_KEY = "swiggy_campus_pod_shared_v1";
const channel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("swiggy_campus_pod_sync") : null;

const state = {
  mode: "solo", // "solo" | "squad"
  activeCategory: "all",
  activeFilter: "all",
  slot: "11:00 PM Late-Night",
  batchFee: 5,
  mcpCount: 0,
  activeMemberId: "s1", // Which friend's device this tab is viewing/ordering as
  soloItems: [
    { id: "r1", name: "Chicken Donne Biryani + Egg", outlet: "Donne Biryani House", price: 169, qty: 1 }
  ],
  squad: [
    {
      id: "s1",
      name: "Ayush",
      items: [{ id: "r1", name: "Chicken Donne Biryani + Egg", price: 169, qty: 1 }],
      paid: false
    }
  ]
};

function broadcastSquad() {
  const payload = { squad: state.squad, slot: state.slot, batchFee: state.batchFee };
  try { localStorage.setItem(SYNC_KEY, JSON.stringify(payload)); } catch (_) {}
  if (channel) channel.postMessage(payload);
}

if (channel) {
  channel.onmessage = (ev) => {
    if (ev.data && Array.isArray(ev.data.squad)) {
      state.squad = ev.data.squad;
      state.slot = ev.data.slot;
      state.batchFee = ev.data.batchFee;
      renderCart();
    }
  };
}

function logMCP(tool, params, summary) {
  state.mcpCount += 1;
  document.getElementById("mcp-count").textContent = `(${state.mcpCount})`;
  const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const entry = `[${ts}] → ${tool}\n  params: ${JSON.stringify(params)}\n  ✓ ${summary}\n\n`;
  const el = document.getElementById("mcp-log");
  el.textContent = entry + el.textContent;
}

function renderCategories() {
  const strip = document.getElementById("mind-strip");
  strip.innerHTML = categories.map(c => `
    <button class="mind-card ${state.activeCategory === c.id ? "active" : ""}" data-cat="${c.id}">
      <div class="mind-plate" style="background: radial-gradient(circle at 35% 30%, #fff 0%, ${c.bg} 100%); font-size: 44px;">
        ${c.emoji}
      </div>
      <span class="mind-label">${c.label}</span>
    </button>
  `).join("");

  strip.querySelectorAll(".mind-card").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.cat;
      renderCategories();
      renderGrid();
      logMCP("swiggy_food.filter_category", { category: state.activeCategory, location: "Sattur, Dharwad" }, "Filtered campus restaurants");
    });
  });
}

function renderGrid() {
  const grid = document.getElementById("restaurant-grid");
  const list = restaurants.filter(r => {
    const matchCat = state.activeCategory === "all" || r.cats.includes(state.activeCategory);
    const matchFilter = state.activeFilter === "all" || r.cats.includes(state.activeFilter);
    return matchCat && matchFilter;
  });

  grid.innerHTML = list.map(r => `
    <article class="rest-card">
      <div class="rest-media" style="background: ${r.grad};">
        <span style="font-size: 62px; filter: drop-shadow(0 8px 14px rgba(0,0,0,0.35));">${r.icon}</span>
        <div class="rest-media-scrim"></div>
        <span class="rest-tag-top">${r.topTag}</span>
        <div class="rest-offer">${r.offer}</div>
      </div>
      <div class="rest-body">
        <div class="rest-name">${r.name}</div>
        <div class="rest-rating-row">
          <span class="star-circle">★</span>
          <span>${r.rating} • ${r.eta}</span>
        </div>
        <div class="rest-cuisines">${r.cuisines}</div>
        <div class="rest-area">${r.area}</div>
        <div class="rest-footer">
          <span class="rest-price">${r.dish.split(" ")[0]} • ₹${r.price}</span>
          <button class="btn-add-squad" onclick="addToCart('${r.id}')">+ ADD</button>
        </div>
      </div>
    </article>
  `).join("");
}

window.addToCart = function(id) {
  const r = restaurants.find(x => x.id === id);
  if (!r) return;
  if (state.mode === "solo") {
    const existing = state.soloItems.find(i => i.id === r.id);
    if (existing) existing.qty += 1;
    else state.soloItems.push({ id: r.id, name: r.dish, outlet: r.name, price: r.price, qty: 1 });
  } else {
    let me = state.squad.find(m => m.id === state.activeMemberId) || state.squad[0];
    const existing = me.items.find(i => i.id === r.id);
    if (existing) existing.qty += 1;
    else me.items.push({ id: r.id, name: r.dish, price: r.price, qty: 1 });
    me.paid = false; // Reset payment when adding new item
    broadcastSquad();
  }
  renderCart();
  openDrawer();
  logMCP("swiggy_food.add_to_pod_cart", { mode: state.mode, member: state.activeMemberId, dish: r.dish, price: r.price }, "Synced across all Squad devices");
};

window.changeSoloQty = function(id, delta) {
  const idx = state.soloItems.findIndex(i => i.id === id);
  if (idx === -1) return;
  state.soloItems[idx].qty += delta;
  if (state.soloItems[idx].qty <= 0) state.soloItems.splice(idx, 1);
  renderCart();
};

window.changeSquadItemQty = function(memberId, itemId, delta) {
  const m = state.squad.find(x => x.id === memberId);
  if (!m) return;
  const idx = m.items.findIndex(i => i.id === itemId);
  if (idx === -1) return;
  m.items[idx].qty += delta;
  if (m.items[idx].qty <= 0) m.items.splice(idx, 1);
  m.paid = false;
  broadcastSquad();
  renderCart();
};

window.switchDevice = function(memberId) {
  state.activeMemberId = memberId;
  renderCart();
  const m = state.squad.find(x => x.id === memberId);
  if (m) logMCP("swiggy_campus.switch_device_view", { device: m.name }, `Now viewing ${m.name}'s phone`);
};

window.removeFriend = function(id) {
  state.squad = state.squad.filter(m => m.id !== id);
  if (state.activeMemberId === id && state.squad.length) state.activeMemberId = state.squad[0].id;
  broadcastSquad();
  renderCart();
};

window.payShare = function(id) {
  const m = state.squad.find(x => x.id === id);
  if (!m) return;
  const { feeShare } = computeSquadTotals();
  const myFood = m.items.reduce((s, i) => s + i.price * i.qty, 0);
  if (myFood === 0) return;
  m.paid = true;
  broadcastSquad();
  renderCart();
  logMCP("swiggy_payments.settle_upi_split", { member: m.name, food: myFood, batch_fee_share: feeShare, total_paid: +(myFood + feeShare).toFixed(2) }, "Paid only for own items + fee share");
};

function computeSquadTotals() {
  const activeMembers = state.squad.filter(m => m.items.reduce((s, i) => s + i.price * i.qty, 0) > 0);
  const feeShare = activeMembers.length > 0 ? +(state.batchFee / activeMembers.length).toFixed(2) : 0;
  const foodTotal = state.squad.reduce((sum, m) => sum + m.items.reduce((s, i) => s + i.price * i.qty, 0), 0);
  const totalItems = state.squad.reduce((sum, m) => sum + m.items.reduce((s, i) => s + i.qty, 0), 0);
  return { activeMembers, feeShare, foodTotal, totalItems };
}

function renderCart() {
  const isSolo = state.mode === "solo";
  document.getElementById("mode-solo-btn").classList.toggle("active", isSolo);
  document.getElementById("mode-squad-btn").classList.toggle("active", !isSolo);
  document.getElementById("squad-controls").style.display = isSolo ? "none" : "block";
  document.getElementById("drawer-title").textContent = isSolo ? "Your Solo Pod Order" : "Squad Cart — Live Multi-Device";

  document.getElementById("drawer-slot-banner").innerHTML = `
    <span>Selected Slot: <strong>${state.slot}</strong></span>
    <span class="fee-tag">₹${state.batchFee} Batch Fee</span>
  `;

  const listEl = document.getElementById("squad-list");
  const billEl = document.getElementById("bill-card");
  const btn = document.getElementById("place-pod-btn");

  if (isSolo) {
    if (state.soloItems.length === 0) {
      listEl.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-muted); font-size:13px;">Your Pod Cart is empty. Click <strong>+ ADD</strong> on any dish!</div>`;
      billEl.innerHTML = "";
      btn.disabled = true;
      btn.textContent = "Add items to continue";
      document.getElementById("nav-cart-count").textContent = "0";
      return;
    }

    listEl.innerHTML = state.soloItems.map(i => `
      <div class="squad-row">
        <div>
          <div class="sq-name">${i.name}</div>
          <div class="sq-item">${i.outlet} • ₹${i.price} each</div>
        </div>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="changeSoloQty('${i.id}', -1)">−</button>
          <span>${i.qty}</span>
          <button class="qty-btn" onclick="changeSoloQty('${i.id}', 1)">+</button>
        </div>
      </div>
    `).join("");

    const foodTotal = state.soloItems.reduce((a, b) => a + b.price * b.qty, 0);
    const totalQty = state.soloItems.reduce((a, b) => a + b.qty, 0);
    const grandTotal = foodTotal + state.batchFee;

    billEl.innerHTML = `
      <div class="b-row"><span>Item Total (${totalQty} item${totalQty > 1 ? "s" : ""})</span><span>₹${foodTotal}</span></div>
      <div class="b-row"><span>Hostel Gate Batch Delivery</span><span>₹${state.batchFee}</span></div>
      <div class="b-row"><span>Platform Fee (Student Rewards)</span><span class="green">₹0</span></div>
      <div class="b-row total"><span>To Pay (UPI / COD)</span><span>₹${grandTotal}</span></div>
    `;

    btn.disabled = false;
    btn.textContent = `Pay ₹${grandTotal} & Place Solo Pod Order →`;
    document.getElementById("nav-cart-count").textContent = totalQty;
    document.getElementById("otp-aov").textContent = `₹${grandTotal}`;
    document.getElementById("otp-fee").textContent = `₹${state.batchFee}`;
  } else {
    // Device Switcher Chips
    document.getElementById("device-chips").innerHTML = state.squad.map(m => `
      <button class="device-chip ${m.id === state.activeMemberId ? "active" : ""}" onclick="switchDevice('${m.id}')">
        ${m.name}
      </button>
    `).join("");

    const { activeMembers, feeShare, foodTotal, totalItems } = computeSquadTotals();
    const grandTotal = foodTotal + (activeMembers.length > 0 ? state.batchFee : 0);

    listEl.innerHTML = state.squad.map((m, idx) => {
      const isMe = m.id === state.activeMemberId;
      const myFood = m.items.reduce((s, i) => s + i.price * i.qty, 0);
      const myFee = myFood > 0 ? feeShare : 0;
      const myTotal = +(myFood + myFee).toFixed(2);

      return `
        <div class="squad-card ${isMe ? "is-me" : ""}">
          <div class="squad-card-top">
            <span class="sq-name">${m.name} ${isMe ? "(This Device)" : ""}</span>
            <div>
              ${myFood === 0
                ? `<span style="font-size:11px; color:var(--text-muted);">No items yet</span>`
                : m.paid
                  ? `<span class="paid-pill">Paid ₹${myTotal} ✓</span>`
                  : isMe
                    ? `<button class="btn-upi" onclick="payShare('${m.id}')">Pay Your Stuff ₹${myTotal}</button>`
                    : `<span style="font-size:11.5px; color:#d97706; font-weight:700;">Pending ₹${myTotal}</span>`
              }
              ${idx > 0 ? `<button class="btn-remove-sm" onclick="removeFriend('${m.id}')" title="Remove">✕</button>` : ""}
            </div>
          </div>

          <div class="squad-item-list">
            ${m.items.length === 0
              ? `<div style="font-size:11.5px; color:var(--text-muted);">Select this device above and click + ADD on any dish.</div>`
              : m.items.map(it => `
                <div class="squad-item-row">
                  <span>${it.name} (₹${it.price})</span>
                  ${isMe
                    ? `<div class="qty-ctrl">
                        <button class="qty-btn" onclick="changeSquadItemQty('${m.id}','${it.id}',-1)">−</button>
                        <span>${it.qty}</span>
                        <button class="qty-btn" onclick="changeSquadItemQty('${m.id}','${it.id}',1)">+</button>
                      </div>`
                    : `<span>×${it.qty} = ₹${it.price * it.qty}</span>`
                  }
                </div>
              `).join("")
            }
          </div>

          <div class="squad-card-foot">
            <span style="color:var(--text-muted);">Food: ₹${myFood} + Batch Share: ₹${myFee}</span>
            <strong>Owes: ₹${myTotal}</strong>
          </div>
        </div>
      `;
    }).join("");

    const paidCount = activeMembers.filter(m => m.paid).length;
    billEl.innerHTML = `
      <div class="b-row"><span>Squad Food Subtotal (${totalItems} items)</span><span>₹${foodTotal}</span></div>
      <div class="b-row"><span>Hostel Gate Batch Fee (split ${activeMembers.length || 1} ways)</span><span>₹${state.batchFee} (₹${feeShare}/person)</span></div>
      <div class="b-row"><span>Platform Fee (Student Rewards)</span><span class="green">₹0</span></div>
      <div class="b-row total"><span>Consolidated Pod AOV</span><span>₹${grandTotal}</span></div>
    `;

    if (activeMembers.length > 0 && paidCount === activeMembers.length) {
      btn.disabled = false;
      btn.textContent = `Lock & Place Squad Pod (₹${grandTotal}) →`;
    } else {
      btn.disabled = true;
      btn.textContent = activeMembers.length === 0
        ? "Add items to continue"
        : `Waiting for Individual UPI Shares (${paidCount}/${activeMembers.length} Paid)...`;
    }
    document.getElementById("nav-cart-count").textContent = totalItems;
    document.getElementById("otp-aov").textContent = `₹${grandTotal}`;
    document.getElementById("otp-fee").textContent = `₹${feeShare}`;
  }
  document.getElementById("otp-slot-time").textContent = state.slot.split(" ")[0] + " " + state.slot.split(" ")[1];
}

// Mode Switchers
document.getElementById("mode-solo-btn").addEventListener("click", () => { state.mode = "solo"; renderCart(); });
document.getElementById("mode-squad-btn").addEventListener("click", () => { state.mode = "squad"; renderCart(); });

// Dynamic Add Friend & Demo 4 Friends (with different items!)
document.getElementById("add-friend-btn").addEventListener("click", () => {
  const inp = document.getElementById("new-friend-name");
  const name = inp.value.trim();
  if (!name) return;
  const newId = "f" + Date.now();
  state.squad.push({ id: newId, name, items: [], paid: false });
  state.activeMemberId = newId;
  inp.value = "";
  broadcastSquad();
  renderCart();
  logMCP("swiggy_campus.invite_squad_member", { member: name }, "Friend joined live Squad Pod");
});

document.getElementById("sim-friends-btn").addEventListener("click", () => {
  state.squad = [
    { id: "s1", name: "Ayush", items: [{ id: "r1", name: "Chicken Donne Biryani + Egg", price: 169, qty: 1 }], paid: false },
    { id: "s2", name: "Rohan", items: [{ id: "r4", name: "Personal Paneer Makhani Pizza", price: 159, qty: 1 }], paid: false },
    { id: "s3", name: "Kabir", items: [{ id: "r3", name: "2x Chicken Zinger + Rice Bowl", price: 180, qty: 1 }, { id: "r8", name: "Cheese Egg Maggi + Cold Coffee", price: 85, qty: 1 }], paid: false },
    { id: "s4", name: "Meera", items: [{ id: "r2", name: "2x Double Egg Roll + Chai", price: 110, qty: 2 }], paid: false },
  ];
  state.activeMemberId = "s1";
  broadcastSquad();
  renderCart();
  logMCP("swiggy_campus.sync_squad_cart", { devices: 4 }, "4 friends synced with different itemized carts");
});

// Drawer & Modal Controls
const squadDrawer = document.getElementById("squad-drawer");
const squadBackdrop = document.getElementById("squad-backdrop");
function openDrawer() { squadDrawer.classList.add("open"); squadBackdrop.classList.add("open"); }
function closeDrawer() { squadDrawer.classList.remove("open"); squadBackdrop.classList.remove("open"); }

document.getElementById("open-squad-btn").addEventListener("click", openDrawer);
document.getElementById("close-squad-btn").addEventListener("click", closeDrawer);
squadBackdrop.addEventListener("click", closeDrawer);

document.getElementById("place-pod-btn").addEventListener("click", () => {
  closeDrawer();
  document.getElementById("otp-modal").classList.add("open");
  logMCP("swiggy_campus.confirm_pod_order", { mode: state.mode, gate: "Hostel Gate 2", slot: state.slot, bag: "#04", otp: "4829" }, "Order locked into Hostel Gate batch");
});

document.getElementById("open-ai-btn").addEventListener("click", () => document.getElementById("ai-modal").classList.add("open"));
document.getElementById("close-ai-btn").addEventListener("click", () => document.getElementById("ai-modal").classList.remove("open"));
document.getElementById("open-otp-btn").addEventListener("click", () => document.getElementById("otp-modal").classList.add("open"));
document.getElementById("close-otp-btn").addEventListener("click", () => document.getElementById("otp-modal").classList.remove("open"));

// Batch Slot Pills
document.querySelectorAll(".slot-pill-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".slot-pill-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.slot = btn.dataset.slot;
    state.batchFee = Number(btn.dataset.fee);
    broadcastSquad();
    renderCart();
    logMCP("swiggy_campus.select_batch_slot", { gate: "Hostel Gate 2", slot: state.slot, fee: state.batchFee }, "Batch drop window updated");
  });
});

// Filter Chips
document.querySelectorAll(".f-chip").forEach(ch => {
  ch.addEventListener("click", () => {
    document.querySelectorAll(".f-chip").forEach(c => c.classList.remove("active"));
    ch.classList.add("active");
    state.activeFilter = ch.dataset.filter;
    renderGrid();
  });
});

document.getElementById("cat-prev").addEventListener("click", () => document.getElementById("mind-strip").scrollBy({ left: -260, behavior: "smooth" }));
document.getElementById("cat-next").addEventListener("click", () => document.getElementById("mind-strip").scrollBy({ left: 260, behavior: "smooth" }));

// AI Concierge (Swiggy MCP)
const aiScenarios = {
  squad_protein: {
    mode: "squad",
    tool: "swiggy_food.search_menus + swiggy_campus.optimize_squad_cart",
    params: { friends: 4, max_budget: 700, city: "Dharwad", open_after: "22:30" },
    title: "AI Squad Plan — ₹618 total (Itemized per friend)",
    items: [
      { who: "Ayush", name: "Chicken Donne Biryani + Egg", price: 169 },
      { who: "Rohan", name: "Personal Paneer Makhani Pizza (Veg)", price: 159 },
      { who: "Kabir", name: "2x Chicken Zinger + Rice Bowl", price: 180 },
      { who: "Meera", name: "2x Double Egg Roll + Chai (Sattur Local)", price: 110 },
    ],
    summary: "Built 4-person itemized cart under ₹700 across Dharwad & Sattur outlets"
  },
  solo_budget: {
    mode: "solo",
    tool: "swiggy_food.search_menus",
    params: { max_price: 160, dietary: "high-protein", gate: "Hostel Gate 2" },
    title: "Best Solo Mess-Breaker Under ₹160",
    items: [
      { who: "Vidyagiri Bowl Co.", name: "Paneer Tikka Rice Bowl (28g protein)", price: 155 }
    ],
    summary: "High-protein solo pick ≤ ₹160 with Hostel Gate batch delivery"
  },
  instamart_late: {
    mode: "solo",
    tool: "swiggy_instamart.search_items",
    params: { max_budget: 220, slot: "1:00 AM Night-Owl", store: "Sattur Dark Store" },
    title: "1 AM Instamart Night-Owl Bundle — ₹175",
    items: [
      { who: "Swiggy Instamart", name: "6 Boiled Eggs + Protein Shake", price: 175 }
    ],
    summary: "Instamart dark-store open; batched into 1:00 AM Gate 2 Pod"
  }
};

function runAI(key) {
  const sc = aiScenarios[key] || aiScenarios.squad_protein;
  const total = sc.items.reduce((a, b) => a + b.price, 0);
  document.getElementById("ai-output").innerHTML = `
    <div class="ai-plan-box">
      <h4>${sc.title}</h4>
      ${sc.items.map(i => `<div class="ai-item-line"><span><strong>${i.who}:</strong> ${i.name}</span><strong>₹${i.price}</strong></div>`).join("")}
      <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:12.5px; color:rgba(2,6,12,0.7);">Food: <strong>₹${total}</strong> + ₹${state.batchFee} Batch Fee</span>
        <button class="btn-swiggy" id="load-ai-btn">Load into ${sc.mode === "solo" ? "Solo" : "Squad"} Cart →</button>
      </div>
    </div>
  `;
  document.getElementById("load-ai-btn").addEventListener("click", () => {
    state.mode = sc.mode;
    if (sc.mode === "solo") {
      state.soloItems = sc.items.map((i, idx) => ({ id: "ai" + idx, name: i.name, outlet: i.who, price: i.price, qty: 1 }));
    } else {
      state.squad = sc.items.map((i, idx) => ({
        id: "s" + (idx + 1),
        name: i.who,
        items: [{ id: "ai" + idx, name: i.name, price: i.price, qty: 1 }],
        paid: false
      }));
      state.activeMemberId = "s1";
      broadcastSquad();
    }
    renderCart();
    document.getElementById("ai-modal").classList.remove("open");
    openDrawer();
    logMCP("swiggy_campus.load_ai_cart", { mode: sc.mode, items: sc.items.length, total }, "AI plan synced to Pod Cart");
  });
  logMCP(sc.tool, sc.params, sc.summary);
}

document.querySelectorAll(".preset-btn").forEach(b => {
  b.addEventListener("click", () => {
    document.getElementById("ai-prompt-input").value = b.textContent;
    runAI(b.dataset.prompt);
  });
});
document.getElementById("run-ai-btn").addEventListener("click", () => {
  const v = document.getElementById("ai-prompt-input").value.toLowerCase();
  if (v.includes("instamart") || v.includes("1 am") || v.includes("egg")) runAI("instamart_late");
  else if (v.includes("solo") || v.includes("160")) runAI("solo_budget");
  else runAI("squad_protein");
});

document.getElementById("toggle-mcp-btn").addEventListener("click", () => document.getElementById("mcp-drawer").classList.toggle("open"));
document.getElementById("close-mcp-btn").addEventListener("click", () => document.getElementById("mcp-drawer").classList.remove("open"));
document.getElementById("copy-link-btn").addEventListener("click", (e) => {
  e.target.textContent = "Copied ✓";
  setTimeout(() => (e.target.textContent = "Copy"), 1500);
});

let secLeft = 18 * 60 + 24;
setInterval(() => {
  if (secLeft > 0) secLeft -= 1;
  const m = String(Math.floor(secLeft / 60)).padStart(2, "0");
  const s = String(secLeft % 60).padStart(2, "0");
  const el = document.getElementById("countdown-timer");
  if (el) el.textContent = `${m}:${s}`;
}, 1000);

renderCategories();
renderGrid();
renderCart();
runAI("squad_protein");
