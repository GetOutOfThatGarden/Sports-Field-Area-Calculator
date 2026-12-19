# How Many Fields? 🏟️

**🌐 Live Demo: [https://getoutofthatgarden.github.io/Sports-Field-Area-Calculator/](https://getoutofthatgarden.github.io/Sports-Field-Area-Calculator/)**

A fun, interactive web application that helps you visualize large areas by converting square meters into relatable sports venues. 

Ever wondered what 100,000 square meters actually looks like? Instead of trying to imagine abstract numbers, this app tells you exactly how many American Football fields, NBA Basketball courts, or Olympic Swimming pools that equates to—complete with a dynamic visual grid!

## ✨ Features

* **📏 Instant Area Conversion:** Enter any area in square meters and instantly see its equivalent in sports venues.
* **🏀 14 Global Sports:** Choose from a wide variety of sports including American Football, Soccer, Rugby, Australian Rules Football, Cricket, Baseball, Polo, Basketball, Ice Hockey, Lacrosse, and Olympic Swimming.
* **🎨 Pure CSS Visualizations:** The playing fields are generated entirely from scratch using HTML and Tailwind CSS. No SVGs, image files, or external icon libraries are used, keeping the app incredibly lightweight.
* **✨ Smart Terminology:** The app automatically uses the correct terminology for each sport (e.g., "Courts" for Basketball, "Rinks" for Ice Hockey, "Ovals" for AFL).
* **🌗 Fractional Rendering:** Accurately visualizes partial fields (e.g., 0.75 of a pitch) by dynamically adjusting the fill height of the CSS shapes.

## 🛠️ Tech Stack

* **Frontend Framework:** React 19
* **Language:** TypeScript
* **Styling:** Tailwind CSS v4
* **Animations:** Framer Motion
* **Icons:** Lucide React
* **Build Tool:** Vite

## 💡 How the CSS Visualizations Work

One of the unique aspects of this project is how the sports venues are rendered without images:
1. **The Base Shape:** Each field is a standard HTML `<div>`.
2. **Dynamic Shapes:** By adjusting the CSS `border-radius`, the `<div>` morphs into different shapes:
   * `50%` radius creates **Ovals** (Cricket, AFL).
   * `8px` radius creates rounded **Rinks** (Ice Hockey).
   * `0px` radius creates sharp rectangular **Pools** (Olympic Swimming).
3. **The Markings:** Inner borders, center lines, and center circles are created by layering empty, absolutely-positioned `<div>` elements inside the base shape.

## 🚀 Getting Started

To run this project locally:

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the local URL provided by Vite (usually `http://localhost:3000` or `http://localhost:5173`).

## 📄 License

SPDX-License-Identifier: Apache-2.0

---

## Support

If this helped you, a ⭐ on the repo helps others find it - and sponsoring
keeps it maintained and fixed.

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/GetOutOfThatGarden)

Free and open source either way - thank you.
