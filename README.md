# 📖 Silly Story Generator

A fun, interactive web app that generates hilarious random stories using your name and a chosen unit system. Inspired by the [MDN Silly Story Generator](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps/Silly_story_generator) exercise, rebuilt with a modern glassmorphism UI.

![Screenshot](./assets/screenshot.png)

## ✨ Features

- **Custom name input** — defaults to "Bob" if left blank
- **Random story generation** — 10,000+ unique combinations from story arrays
- **UK / US unit toggle** — Stone & Celsius vs Pounds & Fahrenheit
- **Emoji-rich stories** — every story is packed with personality
- **Glassmorphism card UI** — blur, gradients, and smooth animations
- **1-second loading animation** before each story appears
- **Fade-in animation** when a new story is displayed
- **Random background gradient** on every generation
- **Copy Story** button — one-click clipboard copy
- **Generate Another** button — instant re-roll
- **Duplicate prevention** — avoids showing the same story twice in a row
- **Fully responsive** — works on mobile, tablet, and desktop

## 🛠 Technologies Used

- HTML5
- CSS3 (Glassmorphism, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- [Google Fonts — Poppins](https://fonts.google.com/specimen/Poppins)

## 📦 Installation

No build step or dependencies required.

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/silly-story-generator.git
   cd silly-story-generator
   ```

2. Open `index.html` in any modern browser:
   - Double-click the file, or
   - Use a local server (optional): `npx serve .`

That's it — the app runs entirely in the browser.

## 📁 Project Structure

```
silly-story-generator/
├── index.html          # Main HTML structure
├── style.css           # Glassmorphism styles & animations
├── script.js           # Story logic & interactivity
├── README.md           # Project documentation
└── assets/
    └── screenshot.png  # App screenshot for README (optional)
```

## 🌐 Live Demo

🔗 **[View Live Demo](https://YOUR_VERCEL_URL.vercel.app)**

## 📂 GitHub Repository

🔗 **[github.com/YOUR_USERNAME/silly-story-generator](https://github.com/YOUR_USERNAME/silly-story-generator)**

## 🚀 Deploy to Vercel

1. Push this project to GitHub.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import the repository.
4. Leave defaults (Framework: **Other**, no build command).
5. Click **Deploy**.

Or use the CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

## 📄 License

MIT — feel free to use and modify.
