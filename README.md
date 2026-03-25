# Evently — Featured Events Page

A responsive, single-page event discovery website built for the **Dynamics 360 Web Development Intern Case Study**.

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure |
| **CSS3** | Custom properties, Flexbox, Grid, animations |
| **Vanilla JavaScript** | Dynamic rendering, search filtering, UI interactions |
| **Google Fonts** | Playfair Display (headings) + DM Sans (body) |

> No frameworks, libraries, or build tools required.

---

## 📁 Project Structure

```
/
├── index.html     # Page structure and markup
├── styles.css     # All styling and responsive layout
├── script.js      # Event data, rendering, search, interactions
└── README.md
```

---

## 🚀 How to Run

### Option 1 — Open directly
Download all files into the same folder and open `index.html` in any modern browser. No server or installation needed.

### Option 2 — Live Server (VS Code)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

### Option 3 — Deploy for free

**GitHub Pages:**
1. Push the project folder to a GitHub repository
2. Go to **Settings → Pages**
3. Select `main` branch → Save
4. Your site goes live at `https://<username>.github.io/<repo-name>`

**Netlify:**
- Drag and drop the project folder at [app.netlify.com/drop](https://app.netlify.com/drop) — instant live URL.

**Vercel:**
```bash
npx vercel
```

---

## ✨ Features

### Core Requirements
- ✅ Fixed top navigation bar — logo + Home / Events / Contact links
- ✅ Hero section with heading: *"Discover Events Near You"*
- ✅ Featured Events section with **5 event cards**
- ✅ Each card includes: event name, date & time, location, description, Register button
- ✅ Fully responsive — mobile, tablet, and desktop layouts

### Bonus Features
- ✅ **Live search bar** — filters events by name in real time as you type
- ✅ **Dynamic rendering** — events defined as a JS data array (simulating a JSON fetch), rendered via DOM manipulation
- ✅ **Register button feedback** — shows "✓ Registered!" confirmation state on click, resets after 2.5s
- ✅ **Animated cards** — staggered fade-up entrance animations
- ✅ **Mobile hamburger menu** — animated open/close for small screens

---

## 🎨 Design Notes

- Dark theme with a yellow (`#f5c842`) accent palette for a modern, editorial feel
- Each event card has a unique category color for quick visual scanning
- Grid layout auto-adapts from 3 columns → 2 columns → 1 column based on viewport width
