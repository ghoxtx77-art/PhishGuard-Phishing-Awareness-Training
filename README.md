# ⬡ PhishGuard — Phishing Awareness Training

A gamified, interactive phishing awareness training website built for non-technical employees. Covers phishing emails, fake websites, social engineering tactics, and best practices — with quizzes, XP rewards, and badges.

## 🚀 Live Demo

Deploy to GitHub Pages: `Settings → Pages → Deploy from main branch → / (root)`

Your site will be live at: `https://yourusername.github.io/phishing-awareness/`

## 📁 Structure

```
phishing-awareness/
├── index.html          ← Landing page / hub
├── module1.html        ← Phishing Emails
├── module2.html        ← Fake Websites
├── module3.html        ← Social Engineering
├── module4.html        ← Best Practices
├── results.html        ← Score, badges & certificate
├── css/
│   └── style.css       ← All styles (cyber-arcade theme)
└── js/
    └── game.js         ← XP system, progress, badges, quiz engine
```

## 🎮 Features

- **XP System** — Earn 100 XP per module + 5 XP per correct quiz answer (500 XP max)
- **Badge System** — 5 unlockable badges including "PhishGuard Elite"
- **Simulated Phishing Emails** — Annotated with interactive red flags
- **Fake Browser UI** — Simulated URL bars showing spoofed sites
- **Per-module Quizzes** — Instant feedback, correct answer reveal
- **Progress Persistence** — localStorage tracks your progress across sessions
- **Completion Certificate** — Printable certificate on 100% completion
- **Responsive** — Works on mobile and desktop

## 🛡️ Topics Covered

1. Anatomy of phishing emails (sender spoofing, urgency, fake links)
2. Fake website detection (HTTPS myths, URL tricks, homograph attacks)
3. Social engineering tactics (vishing, pretexting, baiting, OSINT)
4. Best practices (MFA, password managers, incident response)

## 🚀 Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit: PhishGuard awareness training"
git branch -M main
git remote add origin https://github.com/yourusername/phishing-awareness.git
git push -u origin main
```

Then: `Settings → Pages → Source: Deploy from a branch → main / (root) → Save`

## 📄 License

Built for internship/educational use. Free to use and adapt.
