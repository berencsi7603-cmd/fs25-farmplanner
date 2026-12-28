# 🚜 FS25_FarmPlanner (Public Beta)

All-in-one, mobile-friendly single-window planner for **Farming Simulator 25** — combining production chain profitability, realistic tractor-to-implement matching, crop rotation planning, and direct FS25 savegame XML synchronization.

👉 Live WebApp: https://https://github.com/berencsi7603-cmd/fs25-farmplanner

---

## ✨ Key Features

* **1. Production Profit & Supply Range (`ProfitHUD` + `SupplyInfo`)**
  * Calculates net profit per 1,000 L after raw material costs and monthly upkeep.
  * Tracks current stock duration in months and in-game hours.
  * Computes exact field acreage (ha) required based on your yield bonus (`+0%` to `+100%`).
* **2. Realistic Tractor & Implement Matcher (`TractorMatchShop`)**
  * Uses real-world power formulas (`1.25x` shop HP requirement, `1.12x` minimum threshold, `440 HP` semi-truck rule) adjusted for terrain slope.
  * Recommends tractor characteristics (agile/compact, heavy/front weight, balanced, or semi-truck).
* **3. Farm Fields & Crop Rotation + Savegame XML Import**
  * One-click import of `farmland.xml`, `placeables.xml`, and `vehicles.xml` from your FS25 savegame folder.
  * Calculates crop rotation bonuses (`+10%` good rotation vs. `-15%` monoculture) and sowing/harvest windows.
* **Multi-language UI:** Supports **English, German, Polish, French, and Hungarian**.

---

## 📂 How to Import Your FS25 Savegame

1. Open your Farming Simulator 25 savegame folder (usually `Documents\My Games\FarmingSimulator2025\savegame1\`).
2. Click **📂 XML Import** in the top bar of the app.
3. Select `farmland.xml` (your owned fields), `placeables.xml` (your factories), or `vehicles.xml` (your fleet).

---

## ⭐ Roadmap & PRO Version

This project is currently in **Public Beta**. Use the **PRO Waitlist** button inside the app to vote on upcoming features (bulk multi-file XML sync, complex production chains, livestock & greenhouse calculators, and multi-year rotation planning).
