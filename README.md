# Yuva — a move-in planner

Yuva began with a couple setting up a home in Seattle. It became a design exercise for the **AI-First Design Workshop (UXPA Seattle)**

**Yuva** means “nest” or “home” in Turkish. It helps you turn a move into a room-by-room checklist: what you still need, what you already have, and what you can afford. In the full versions, the isometric house fills with furniture as you check off items.

[![Yuva — Make it home. Plan every room. Track every purchase.](./review/yuva-banner.png)](https://hilalys.github.io/yuva/?v=primary)

[Open Yuva](https://hilalys.github.io/yuva/) · [Compare the designs and watch the demos](https://hilalys.github.io/yuva/review/)

## What Yuva can do

- Build a room-by-room move-in checklist, including whole-home essentials.
- Personalize the list for the household and rooms moving in.
- Track To buy, Bought, and Have it status for every item.
- Set quantities, prices, priorities, subcategories, notes, stores, and product links.
- Favorite items and filter or sort by status, room, priority, price, and search.
- Select multiple items for bulk edits and see progress as the house fills in.
- Set a total budget and see bought, remaining, over-budget, room, and priority totals.
- Import JSON or CSV files and export JSON, CSV, PDF, Excel, or Markdown.
- Switch between light and dark themes.
- Save progress automatically in the current browser, with no account required.

## Getting started with Primary

```mermaid
flowchart LR
    A["Start a list"] --> B["Personalize your home or add basic essentials"]
    B --> C["Choose a room and edit items"]
    C --> D["Add prices and update status"]
    D --> E["Review your budget"]
    E --> F["Export a backup"]
```

1. **Build your list.** Select **Personalize** to describe your home, **Add basic essentials** for a starter list, or **Add item** to create your own.
2. **Explore by room.** Select a room on the house or a category chip to filter the list. Search by name, notes, or store; use the status, priority, favorite, and price filters to narrow it further.
3. **Make it yours.** Edit an item to add a quantity, price per unit, product link, store, notes, priority, or favorite. Select items to apply bulk actions.
4. **Track progress.** Change each item's status as you go. The list and the house update to show what's checked off.
5. **Plan spending.** Set a total budget and review planned, bought, and remaining amounts by room and priority.

### How the budget works

```mermaid
flowchart LR
    A["Unit price × quantity"] --> B{"Item status"}
    B -->|"To buy"| C["Still to buy"]
    B -->|"Bought"| D["Bought so far"]
    B -->|"Have it"| E["Excluded from spending"]
    C --> F["Planned total"]
    D --> F
    F --> G["Compare with your budget"]
```

Items without prices are shown separately and aren't included in the planned total until you enter a price. **Have it** means you already own the item, so it doesn't count as spending.

## Saving your list and entering prices

The Primary list is saved in this browser, not synced between devices. Clearing browser data can remove it. To keep a portable copy, choose **Export → JSON backup**. On another device, open **Export → Import** and choose the file. Select **Replace the whole list** to restore its saved budget as well as its items; this removes items not in the backup. The backup does not include your home profile, layout, or uploaded floor plan.

**Find products and prices** creates store-search links; it does not fetch prices automatically. Open a link, then enter the price in the item's price field. Yuva includes entered prices in the budget.

```mermaid
flowchart LR
    A["Find products and prices"] --> B["Add store-search links"]
    B --> C["Open a link and check the price"]
    C --> D["Enter the price on your item"]
    D --> E["See the updated budget"]
```

## Four ways to plan a move

| Version | What to try | Silent demo |
| --- | --- | --- |
| [**Primary**](https://hilalys.github.io/yuva/?v=primary) | Use the full room planner: personalize the home, add essentials, filter and edit items, manage links and favorites, set a budget, and import or export the list. | [Watch Primary](https://hilalys.github.io/yuva/review/demos/yuva-primary.mp4) |
| [**Modern**](https://hilalys.github.io/yuva/?v=modern) | Explore a quieter architectural workspace with the room list, budget, and interactive house. | [Watch Modern](https://hilalys.github.io/yuva/review/demos/yuva-modern.mp4) |
| [**Basic**](https://hilalys.github.io/yuva/?v=basic) | Choose a home size, household size, and whether kids or pets are moving in. Yuva generates a practical starter checklist. | [Watch Basic](https://hilalys.github.io/yuva/review/demos/yuva-basic.mp4) |
| [**Classic**](https://hilalys.github.io/yuva/?v=classic) | Use the original cut-paper visual version and see its bold room colors, house plan, and grouped checklist. | [Open Classic](https://hilalys.github.io/yuva/?v=classic) |

Use the version picker or the `[` and `]` keys to switch. Each version saves its progress separately in the current browser. No accounts or server are needed. Starter prices are estimates, not live quotes; “Have it” items do not count as spending. Primary and Modern include the fixed floor plan.

## About the workshop

This is a design exercise for the **AI-First Design Workshop (UXPA Seattle)**: how 

The project used a design system and a prompt playbook to turn one brief into three working prototypes. Primary follows the original cut-paper style; Modern explores a different visual hierarchy without dropping the core tools; Basic tests what can be removed entirely. The comparison page lets you try the same kitchen checklist task across all three.

## Run locally

Yuva uses plain HTML, CSS, JavaScript modules, and SVG. No dependencies or build step are needed. From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the app](http://127.0.0.1:8000/) or [the comparison page](http://127.0.0.1:8000/review/). Shared starter items, budget calculations, and browser persistence live in [`model.js`](./model.js); the three versions live under [`labs/`](./labs/).

## License

Yuva is available under the [MIT License](./LICENSE).


