# 2048.exe 🎮

> A playful NeoBrutalist take on the classic 2048 sliding tile puzzle — built with pure HTML, CSS & JavaScript. No libraries, no frameworks, just vibes.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Play%20Now-FF6B6B?style=for-the-badge)](https://instai4.github.io/PORT-FOLIO/)
[![Built by](https://img.shields.io/badge/Built%20by-Anurag%20Rajput-4D96FF?style=for-the-badge)](https://instai4.github.io/PORT-FOLIO/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 🎯 What Is This?

2048 is a single-player sliding tile puzzle game. The goal is simple — **merge tiles of the same number until you reach the 2048 tile**. Every move slides all tiles in one direction, and two tiles with the same value merge into one. A new tile (2 or 4) spawns after every valid move.

This version is built from scratch with a custom NeoBrutalist design system — thick ink borders, hard box shadows, springy animations, and a warm cream/dark color palette with dark mode support.

---

## ✨ Features

- 🎨 **NeoBrutalist design** — warm cream light mode + deep navy dark mode, `Boogaloo` display font, thick ink shadows
- 🌙 **Dark mode toggle** — persists across sessions via `localStorage`
- ↩️ **Undo** — go back one move when you make a mistake
- 🏆 **Best score** — saved to `localStorage` and survives page refresh
- ⌨️ **Keyboard controls** — Arrow keys and WASD both work
- 👆 **Touch / Swipe** — full mobile swipe support
- 🎬 **Entry screen** — animated intro before the game starts
- 📊 **Status bar** — live move count, tile count, and best tile tracker
- 🪄 **Tile animations** — spawn bounce, merge pulse, and win celebration
- ✅ **Arrow key bug fixed** — correct rotation math so Up = Up and Down = Down

---

## 🕹️ How to Play

| Action | Control |
|--------|---------|
| Move tiles Up | `↑` or `W` |
| Move tiles Down | `↓` or `S` |
| Move tiles Left | `←` or `A` |
| Move tiles Right | `→` or `D` |
| Swipe (mobile) | Swipe in any direction |
| Undo last move | Click **Undo** button |
| New game | Click **New Game** button |

**Rules:**
1. All tiles slide as far as possible in the chosen direction
2. Two tiles with the same number merge into their sum
3. Each merge earns you points equal to the merged tile value
4. A new 2 (90% chance) or 4 (10% chance) spawns after every move
5. Game over when no moves remain
6. You win when you reach **2048** (you can keep playing after!)

---

## 🧠 Game Logic

The core engine uses a mathematically correct rotation approach to handle all four directions cleanly:

```
LEFT  → slide rows left directly
RIGHT → rotate 180° → slide left → rotate 180°
UP    → rotate CW 90° → slide left → rotate CCW 90°
DOWN  → rotate CCW 90° → slide left → rotate CW 90°
```

This ensures identical merge behavior regardless of direction and fixes the common up/down swap bug found in naive implementations.

---



---



## 🎨 Design System

| Token | Value |
|-------|-------|
| Font (Display) | Boogaloo |
| Font (Body) | Nunito |
| Font (Mono) | Space Mono |
| Primary Accent | `#FF6B6B` (coral red) |
| Secondary | `#FFD93D` (yellow) |
| Background (light) | `#FFF5E6` (warm cream) |
| Background (dark) | `#1A1A2E` (deep navy) |
| Border | 3px solid `#1A1A2E` |
| Shadow | `5px 5px 0 #1A1A2E` |

---

## 📱 Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Mobile browsers | ✅ Full (swipe) |

---

## 👨‍💻 Author

**Anurag Rajput**
- 🎓 B.Tech Data Science Student @ Dev Bhoomi Uttarakhand University
- 🌐 Portfolio: [instai4.github.io/PORT-FOLIO](https://instai4.github.io/PORT-FOLIO/)
- 💼 LinkedIn: [linkedin.com/in/anurag-singh-43230a380](https://www.linkedin.com/in/anurag-singh-43230a380/)
- 🐙 GitHub: [github.com/instai4](https://github.com/instai4)
- 📧 Email: 4444readerrajput@gmail.com

---

## 📄 License

MIT License — free to use, modify, and distribute with attribution.

---

<p align="center">Built with ❤️ and way too much CSS by <a href="https://instai4.github.io/PORT-FOLIO/">Anurag Rajput</a></p>