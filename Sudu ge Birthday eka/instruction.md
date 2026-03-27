# Project: "Our Love Story" - Birthday Surprise Web App
**Target Date:** March 28
**Designed for:** Mobile (Responsive)
**Tech Stack:** HTML5, Tailwind CSS, JavaScript, Dexie.js, Canvas Confetti API

---

## 1. Concept & Theme
* **Theme:** Romantic, Minimalist, and Emotional.
* **Colors:** Rose Gold (#E11D48), Soft Pink (#FCE7F3), and Deep White.
* **Main Goal:** A digital journey of your relationship leading to the birthday wish.

---

## 2. Page Structure (The Journey)
The app will be a long-scrolling single page (or multi-tab) optimized for mobile:

1.  **The Locked Entry:** A screen that asks for a "Special Date" (e.g., the day you met) to unlock the site.
2.  **Countdown Timer:** A live countdown to March 28th.
3.  **The Timeline (Our Story):** * "How we started"
    * "The hurdles we crossed" (Apita apu karadara)
    * "Our favorite moments"
4.  **Photo Gallery:** A masonry grid of your best photos.
5.  **The Message Board:** A long, heartfelt letter from you to her.
6.  **The Big Surprise (The Birthday Reveal):** On March 28th, a virtual cake appears with a "Blow the Candle" interaction.

---

## 3. Database Schema (Dexie.js)
We will use Dexie.js to store "Love Notes" or "Reason Why I Love You" so she can read a new one every time she opens the app.

* **Table: `memories`** -> `++id, title, description, date, category(happy/struggle)`
* **Table: `wishes`** -> `++id, message, timestamp`

---

## 4. Technical Requirements & Setup

### A. External Libraries (CDNs)
Add these to your `<head>`:
* **Tailwind CSS:** `<script src="https://cdn.tailwindcss.com"></script>`
* **Dexie.js:** `<script src="https://unpkg.com/dexie/dist/dexie.js"></script>`
* **Confetti:** `<script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js"></script>`
* **Google Fonts:** 'Poppins' or 'Dancing Script' for a romantic feel.

### B. Directory Structure
```text
birthday-surprise/
├── index.html          # Main structure & Countdown
├── js/
│   ├── app.js          # Main logic & Interactions
│   ├── database.js     # Dexie.js config
│   └── effects.js      # Confetti & Animations
├── css/
│   └── custom.css      # Custom animations (Heartbeat, Float)
└── assets/             # Photos & Music