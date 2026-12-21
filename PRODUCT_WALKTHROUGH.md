# Swiggy Campus Pod — Product Overview & Walkthrough

This guide walks through the **Swiggy Campus Pod** concept from first principles: why the opportunity exists, how the product works for students, restaurants, and delivery partners, and how to demonstrate the interactive prototype end-to-end.

---

## 1. The Core Story (30-Second Summary)

College hostelers order food frequently because of mess fatigue and late-night cravings, but standard on-demand delivery breaks on campus:
- **Small tickets (≤ ₹300)** get hit with **₹40–₹60** in delivery and platform fees, causing **85.3%** of surveyed students to abandon or skip orders.
- **Group ordering** happens weekly or more for **51.6%** of students, yet **67.4%** struggle with coordinating tastes, managing one cart, and chasing friends for money.
- **Delivery riders** are often blocked at campus gates, causing delays and cancellations.

**Swiggy Campus Pod** turns these exact constraints into an advantage:
1. **Batching by Hostel Gate & Time Slot** cuts delivery fees to **₹0–₹9** while letting 1 rider drop 6–12 orders in a single gate trip.
2. **Itemized Squad Carts with Pre-Checkout UPI Split** let friends add their own items from their own phones and pay **only for what they ordered**—converting ₹180 solo orders into ₹540–₹720+ consolidated orders.
3. **AI Campus Concierge (powered by Swiggy MCP)** finds budget, high-protein, and late-night options across restaurants, local campus stalls, and Instamart in seconds.

---

## 2. Key Numbers to Keep Handy (`n = 95` Campus Survey)

- **77.9%** live in college hostels; **94.6%** of them eat at the college mess.
- **56.8%** primarily use Zomato vs. **27.4%** Swiggy—yet **85.2% of Zomato's own users** also skip orders because of extra fees.
- **75.8%** spend **≤ ₹300 per order** (**40.0%** ₹100–₹200; **34.7%** ₹201–₹300).
- **71.6%** order most frequently at **Dinner (50.5%)** or **Late Night after 10 PM (21.1%)**.
- **67.4%** order because of **lack of mess alternatives (33.7%)** or **food cravings (33.7%)**.
- **49.5%** of respondents are **1st-year students**—winning them early locks in multi-year retention.

---

## 3. Step-by-Step Prototype Walkthrough

Open [prototype/index.html](prototype/index.html) (or serve `prototype/` locally) and follow this flow:

### Step 1: Campus-Native Discovery & Batch Drop Slots
- Point out the familiar Swiggy interface localized to **Hostel Gate 2 (Ittigatti Road, near Sattur Colony, Dharwad)** with **"Ayush, what's on your mind?"** category filters and local Dharwad/Sattur outlets.
- Highlight the **Campus Batch Drop Slots** bar:
  - **8:30 PM Dinner (₹0 Delivery)** — Mess-breaker window.
  - **11:00 PM Late-Night (₹5 Delivery)** — Live countdown timer (`18:24 left`) and live batch fill (`9/12 in Pod`).
  - **1:00 AM Night-Owl (₹9 Delivery)** — Combines local stalls and Swiggy Instamart.
- Click a slot to show the batch fee updating across the app.

### Step 2: AI Campus Concierge (Swiggy MCP)
- Click **AI Concierge (MCP)** in the top bar.
- Run a natural-language prompt such as *"4 friends, ₹700 max, high-protein non-veg + 1 veg, open 11 PM"* or *"1 AM snacks + boiled eggs + protein shake under ₹220"*.
- Show how the AI queries live menus/Instamart and builds an itemized plan under budget, then click **Load into Squad Cart →**.
- *(Optional)* Click the **Swiggy MCP Trace** pill in the bottom-right corner to show the live `swiggy_food`, `swiggy_campus`, `swiggy_instamart`, and `swiggy_payments` tool calls.

### Step 3: Solo Order vs. Multi-Device Itemized Squad Split
- Open **Pod Cart** on the right:
  - **Solo Order:** Show that a single student can order just for themselves using the ₹0–₹9 batch slot with `+`/`−` quantity controls and immediate checkout.
  - **Squad Split (UPI):** Switch to **Squad Split (UPI)** and click **`+ Demo 4 Friends`** (or add friends by name).
  - Highlight the **Active Device View** switcher (`Ayush`, `Rohan`, `Kabir`, `Meera`):
    - Switch to **Kabir**, add an extra item from the main page (`+ ADD`), and show Kabir's itemized subtotal updating automatically while Ayush's, Rohan's, and Meera's totals stay strictly tied to **their own items**.
    - Show that the ₹5 batch delivery fee is split only among active orderers (**₹1.25/person**).
    - Click **`Pay Your Stuff`** on each friend's device view to settle their individual UPI share.

### Step 4: Single-Point Hostel Gate Pickup
- Once all active shares are paid, click **Lock & Place Squad Pod →**.
- The **Gate OTP** modal displays **Thermal Bag #04** and **Pickup OTP 4829** at **Hostel Gate 2**, along with the consolidated AOV lift (e.g., **₹180 solo baseline → ₹618+ Squad AOV**) and **₹1.25 delivery per student**.

---

## 4. Common Questions & Clear Answers

- **Why wouldn't ₹0–₹9 delivery lose money for Swiggy?**
  Because orders are batched by time slot and hostel gate. Instead of 1 rider delivering 1 × ₹180 order and waiting 15 minutes at a restricted gate, 1 rider delivers 6–12 orders in one trip to a single external drop bay, cutting per-order delivery cost by ~60–70% while Squad Carts lift AOV 3–4×.
- **What if one friend in a Squad takes too long to pay their UPI share?**
  A 5-minute payment timer runs before the slot cutoff; if a friend doesn't pay in time, their unpaid items are automatically dropped (or the host can override) so the rest of the Squad never misses the batch window.
- **What if restaurants are closed after midnight?**
  The AI Concierge and the **1:00 AM Night-Owl** slot automatically surface **Swiggy Instamart** dark-store items (boiled eggs, protein shakes, instant snacks) and onboarded **Campus Local** night stalls inside the same batch drop.
- **How does this fit Swiggy's existing ecosystem?**
  It reuses Swiggy Food, Swiggy Instamart, Swiggy Student Rewards (campus ID verification), and Swiggy's existing delivery fleet—requiring no unrelated business lines.
