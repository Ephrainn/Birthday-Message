# 🎂 Birthday Surprise

A fun, animated birthday message web app that lets you create personalized birthday cards and share them as a single link — no backend required.

## ✨ Features

- **Animated gift box** — recipient taps to unwrap their surprise
- **Personalized messages** — set a sender name, recipient name, and custom birthday wish
- **Shareable link** — the full card is encoded into the URL, so anyone with the link sees their surprise
- **Confetti engine** — canvas-based confetti fires on key moments
- **Floating balloons** — colorful balloons drift up in the background
- **Multi-stage reveal** — landing → gift box → card front → message → celebration screen
- **3D tilt effect** — the card tilts with mouse movement on desktop
- **Fully responsive** — works on mobile and desktop

## 🗂️ Project Structure

```
birthday/
├── index.html      # App markup and all view states
├── index.css       # Styling, animations, and responsive layout
├── index.js        # App logic, URL encoding, confetti engine
├── giftbox.css     # Gift box and bow CSS animations
└── README.md
```

## 🚀 Getting Started

No build step needed. Just open `index.html` in a browser or serve it from any static host (e.g. XAMPP, GitHub Pages, Netlify).

**Local (XAMPP):**
```
http://localhost/birthday/
```

## 🎁 How to Use

1. Open the app — you land on the **Birthday Surprise** welcome screen.
2. Click **Let's Celebrate!** to open the card creator.
3. Fill in your name, the birthday person's name, and a custom wish.
4. Click **Copy Link 🔗** — the shareable URL is copied to your clipboard.
5. Send the link to the birthday person. When they open it, they see an animated gift box waiting for them to tap.

## 🛠️ Tech Stack

- **Vanilla HTML / CSS / JavaScript** — zero dependencies, zero frameworks
- Google Fonts: Outfit, Nunito, Great Vibes
- CSS animations for balloons, confetti, gift box bounce and shake
- `URL.searchParams` + `JSON.stringify` for stateless link sharing

## 📄 License

MIT — free to use and modify.
