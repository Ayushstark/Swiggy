# Swiggy Campus Pod

**Swiggy Campus Pod** is a campus-native ordering and delivery experience designed around how Indian college hostel students actually eat, group-order, and pay. Grounded in primary survey research (**n = 95** college students), it solves fee-driven cart abandonment, campus gate restrictions, group-ordering payment friction, and late-night/high-protein mess gaps—while turning low-ticket solo orders into profitable, high-density hostel batches.

---

## 1. The Problem & Primary Research (`n = 95`)

Based on [College Student Food & Dining Habits Survey.csv](College%20Student%20Food%20%26%20Dining%20Habits%20Survey.csv):

- **Captive Hostel & Mess Base:** **77.9%** (74/95) live in college hostels, and **94.6%** (70/74) of hostelers rely on the college mess.
- **Swiggy's 2:1 Campus Gap:** **56.8%** (54) use Zomato as their primary platform vs. **27.4%** (26) for Swiggy—even though **49.5%** of respondents are 1st-year students forming multi-year habits.
- **Fee-Induced Abandonment:** **75.8%** (72/95) spend **≤ ₹300/order**. Standard ₹40–₹60 delivery and platform fees cause **85.3%** (81/95) to skip ordering (*33.7% Frequently, 51.6% Sometimes*)—including **85.2%** (46/54) of Zomato's own primary users.
- **Mess Fatigue & Peak Windows:** **67.4%** (64/95) order due to lack of mess alternatives (33.7%) or cravings (33.7%), concentrated at **Dinner (50.5%)** and **Late Night >10 PM (21.1%)**.
- **Group Ordering Friction:** **51.6%** (49/95) order with friends weekly+ (**94.7%** overall), yet **67.4%** hit friction: coordinating tastes (20.0%), collecting money (13.7%), managing carts (11.6%), picking a restaurant (11.6%), and splitting delivery fees (6.3%).
- **Last-Mile & Supply Gaps (Open-Ended Q16):** Campus gate bans on delivery riders, missing nearby small food stalls/night canteens, and protein/non-veg deficits in mess menus.

---

## 2. The Solution: 3 Integrated Pillars

1. **Hostel-Gate Batch Drops ("Campus Drop Slots")**
   - Scheduled delivery windows aligned to campus peaks (**8:30 PM Dinner**, **11:00 PM Late-Night**, **1:00 AM Night-Owl**) to a verified **Hostel Gate Drop Bay**.
   - Batching 6–12 orders per rider trip lowers student delivery fees to **₹0–₹9** and eliminates rider gate-entry delays.
2. **Solo & Itemized Squad Cart + UPI Auto-Split**
   - **Solo Mode:** Order for yourself in any Batch Drop slot with ₹0 platform fee and ₹0–₹9 batch delivery.
   - **Squad Split Mode:** Multi-device shared cart where each friend adds their own items, sees their exact itemized food total + split batch fee share, and pays **only for their own items via UPI** before checkout.
3. **AI Campus Concierge (Swiggy MCP) + Campus Local**
   - Natural-language discovery powered by **Swiggy MCP** (*"4 friends, ₹700 max, high-protein non-veg + 1 veg, open 11 PM"*) across live restaurants, onboarded **Campus Local** stalls/night canteens, and **Swiggy Instamart** (1 AM protein/snack fallback).

---

## 3. System Architecture & Diagrams

### High-Level Architecture

```mermaid
flowchart LR
    subgraph StudentDevices["Student Devices (1 to N Phones)"]
        UI["Swiggy Campus Pod Webapp"]
        Sync["Real-Time State Sync (BroadcastChannel + localStorage)"]
    end

    subgraph SwiggyMCP["Swiggy MCP & Intelligence Layer"]
        Concierge["AI Campus Concierge"]
        MCPFood["swiggy_food (search_menus, filter_category)"]
        MCPCampus["swiggy_campus (select_batch_slot, sync_squad_cart, confirm_pod_order)"]
        MCPInstamart["swiggy_instamart (search_items)"]
        MCPPay["swiggy_payments (settle_upi_split)"]
    end

    subgraph Fulfillment["Fulfillment & Campus Ecosystem"]
        Outlets["Dharwad Restaurants & Campus Local Stalls"]
        DarkStore["Instamart Dark Store (Late-Night)"]
        Rider["1 Rider -> 6-12 Batched Orders -> Hostel Gate Drop Bay"]
    end

    UI <--> Sync
    UI --> Concierge
    Concierge --> MCPFood
    Concierge --> MCPInstamart
    UI --> MCPCampus
    UI --> MCPPay
    MCPFood --> Outlets
    MCPInstamart --> DarkStore
    MCPCampus --> Rider
```

### End-to-End Squad Order & UPI Auto-Split Sequence

```mermaid
sequenceDiagram
    participant A as "Ayush (Host Device)"
    participant R as "Roommates (Rohan, Kabir, Meera)"
    participant MCP as "Swiggy MCP & Campus Pod"
    participant Pay as "UPI Auto-Split"
    participant Gate as "Hostel Gate 2 Drop Bay"

    A->>MCP: "Select 11:00 PM Batch Slot (Rs 5 fee)"
    A->>MCP: "Ask AI Concierge or add dishes to Squad"
    A->>R: "Share Squad Pod link (swiggy.com/pod/hg2-849)"
    R->>MCP: "Each friend adds own items from their device"
    MCP-->>A: "BroadcastChannel syncs itemized totals across all 4 phones"
    MCP-->>R: "Each phone shows Food + Split Fee (Rs 1.25/person)"
    A->>Pay: "Pays own items + Rs 1.25"
    R->>Pay: "Each pays only their own items + Rs 1.25"
    Pay->>MCP: "All active shares settled -> Lock Pod Order"
    MCP->>Gate: "Rider drops Bag #04 (10-order batch) with OTP 4829"
```

---

## 4. Repository Structure

| File | Description |
| :--- | :--- |
| [prototype/index.html](prototype/index.html) | Swiggy.com-themed interactive webapp (sticky navbar, Dharwad & Sattur picks, Batch Slots, Solo/Squad drawer, AI Concierge modal, Gate OTP modal, Live MCP Trace dock) |
| [prototype/styles.css](prototype/styles.css) | Swiggy visual design tokens (`#FC8019`, `#02060C`, `#1BA672`), spring-eased slide-over drawer, responsive 4-column card grid |
| [prototype/app.js](prototype/app.js) | Interactive Solo & itemized Squad Cart engine, `BroadcastChannel` multi-device sync, AI Concierge scenarios, and live Swiggy MCP tool logger |
| [Swiggy_Campus_Pod_5_Slide_Deck.md](Swiggy_Campus_Pod_5_Slide_Deck.md) | 5-slide business case narrative backed by exact `n = 95` survey metrics |
| [Swiggy_Campus_Pod_5_Slide_Deck.pptx](Swiggy_Campus_Pod_5_Slide_Deck.pptx) | Exported 16:9 PowerPoint presentation with native charts and tables |
| [PRODUCT_WALKTHROUGH.md](PRODUCT_WALKTHROUGH.md) | Step-by-step product narrative and live demo script |
| [College Student Food & Dining Habits Survey.csv](College%20Student%20Food%20%26%20Dining%20Habits%20Survey.csv) | Primary campus survey dataset (95 student responses) |

---

## 5. Running the Prototype Locally

1. **Quickest:** Open [prototype/index.html](prototype/index.html) directly in Chrome/Edge.
2. **Multi-Tab Real-Time Sync:** Serve the `prototype/` folder over HTTP (so `BroadcastChannel` and `localStorage` share origin across tabs):
   ```powershell
   npx serve prototype
   ```
   Open `http://localhost:3000` in two or more browser windows side-by-side, switch **Pod Cart** to **Squad Split (UPI)**, and watch itemized selections and UPI payments sync live across windows.
